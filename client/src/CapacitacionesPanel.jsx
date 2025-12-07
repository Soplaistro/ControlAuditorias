import { useState, useEffect } from "react";
import axios from "axios";
import Swal from 'sweetalert2';
import "./CapacitacionesPanel.css";

function CapacitacionesPanel({ empleado, onClose }) {
  const [capacitaciones, setCapacitaciones] = useState([]);
  const [nuevaCap, setNuevaCap] = useState({
    nombre: "",
    puesto: "",
    calificacion: "",
    dnc: "",
    tema: "",
    nombre_capacitacion: "",
    instructor: "",
    fecha: ""
  });
  const [capacitacionSeleccionada, setCapacitacionSeleccionada] = useState(null);
  const [editando, setEditando] = useState(false);
  const [capEdit, setCapEdit] = useState({});
  // Estado y función para la barra de búsqueda
  const [busqueda, setBusqueda] = useState("");
  const [capacitacionesFiltradas, setCapacitacionesFiltradas] = useState([]);

  const obtenerCapacitaciones = (nomina) => {
    axios.get(`http://192.168.137.34:3001/capacitaciones/${nomina}`)
      .then(res => setCapacitaciones(res.data))
      .catch(() => setCapacitaciones([]));
  };

  useEffect(() => {
    if (empleado && empleado.nomina) {
      obtenerCapacitaciones(empleado.nomina);
      setCapacitacionSeleccionada(null);
      setEditando(false);
    }
  }, [empleado]);

  // Filtrar capacitaciones por búsqueda
  useEffect(() => {
    if (busqueda.trim() === "") {
      setCapacitacionesFiltradas(capacitaciones);
    } else {
      const busq = busqueda.toLowerCase();
      setCapacitacionesFiltradas(
        capacitaciones.filter(c =>
          (c.capacitacion || c.nombre_capacitacion || "").toLowerCase().includes(busq)
        )
      );
    }
  }, [busqueda, capacitaciones]);

  const agregarCapacitacion = () => {
    if (!nuevaCap.nombre_capacitacion || !nuevaCap.fecha) {
      Swal.fire({ icon: "warning", title: "Completa todos los campos de la capacitación" });
      return;
    }
    axios.post('http://192.168.137.34:3001/capacitaciones', {
      nomina: empleado.nomina,
      ...nuevaCap
    }).then(() => {
      setNuevaCap({
        nombre: "",
        puesto: "",
        calificacion: "",
        dnc: "",
        tema: "",
        nombre_capacitacion: "",
        instructor: "",
        fecha: ""
      });
      obtenerCapacitaciones(empleado.nomina);
      Swal.fire({ icon: "success", title: "Capacitación agregada" });
    });
  };

  const eliminarCap = (id) => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "¿Seguro que deseas eliminar esta capacitación?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://192.168.137.34:3001/capacitaciones/${id}`)
          .then(() => {
            setCapacitaciones(capacitaciones.filter(c => c.id !== id));
            if (capacitacionSeleccionada && capacitacionSeleccionada.id === id) {
              setCapacitacionSeleccionada(null);
              setEditando(false);
            }
            Swal.fire({ icon: "success", title: "Capacitación eliminada" });
          });
      }
    });
  };

  const iniciarEdicion = () => {
    setCapEdit({ ...capacitacionSeleccionada });
    setEditando(true);
  };

  const cancelarEdicion = () => {
    setEditando(false);
  };

  const guardarEdicion = () => {
    axios.put(`http://192.168.137.34:3001/capacitaciones/${capEdit.id}`, {
      ...capEdit,
      nomina: empleado.nomina
    }).then(() => {
      obtenerCapacitaciones(empleado.nomina);
      setCapacitacionSeleccionada(capEdit);
      setEditando(false);
      Swal.fire({ icon: "success", title: "Capacitación actualizada" });
    });
  };

  if (!empleado) return null;

  const sliderClass = capacitacionSeleccionada ? "slider-container show-detail" : "slider-container";

  return (
    <div className="modal fade show" style={{ display: "block", background: "rgba(0,0,0,0.3)" }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content" style={{ overflow: "hidden" }}>
          <div className="modal-header">
            <h5 className="modal-title">
              Capacitaciones de <strong>{empleado.nomina}</strong>
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body" style={{ overflow: "hidden" }}>
            <div className={sliderClass}>
              {/* Panel de registro */}
              <div className="panel panel-registro">
                <div className="mb-2 d-flex align-items-center justify-content-between">
                  <div>
                    <b>Total de capacitaciones: </b>{capacitaciones.length}
                  </div>
                  {/* Barra de Búsqueda */}
                  <input
                    type="text"
                    className="form-control ms-3"
                    style={{ maxWidth: 260 }}
                    placeholder="Buscar capacitación..."
                    value={busqueda}
                    onChange={e => setBusqueda(e.target.value)}
                  />
                </div>
                <table className="table table-bordered align-middle">
                  <thead className="table-dark table " >
                    <tr>
                      <th>Nombre de la capacitación</th>
                      <th>Fecha</th>
                      <th>Instructor</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {capacitacionesFiltradas.length === 0
                      ? <tr><td colSpan="4" className="text-center">Sin capacitaciones</td></tr>
                      : capacitacionesFiltradas.map(c => (
                        <tr key={c.id}>
                          <td>{c.capacitacion || c.nombre_capacitacion}</td>
                          <td>{c.fecha}</td>
                          <td>{c.instructor}</td>
                          <td>
                            <button className="btn btn-info btn-sm me-2" onClick={() => { setCapacitacionSeleccionada(c); setEditando(false); }}>
                              Ver
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => eliminarCap(c.id)}>
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
                <hr />
                <div>
                  <h6>Agregar capacitación</h6>
                  <input type="text" className="form-control mb-2" placeholder="Nombre" value={nuevaCap.nombre} onChange={e => setNuevaCap({ ...nuevaCap, nombre: e.target.value })} />
                  <input type="text" className="form-control mb-2" placeholder="Puesto" value={nuevaCap.puesto} onChange={e => setNuevaCap({ ...nuevaCap, puesto: e.target.value })} />
                  <input type="text" className="form-control mb-2" placeholder="Calificación" value={nuevaCap.calificacion} onChange={e => setNuevaCap({ ...nuevaCap, calificacion: e.target.value })} />
                  <input type="text" className="form-control mb-2" placeholder="DNC" value={nuevaCap.dnc} onChange={e => setNuevaCap({ ...nuevaCap, dnc: e.target.value })} />
                  <input type="text" className="form-control mb-2" placeholder="Objetivo de la capacitacion" value={nuevaCap.tema} onChange={e => setNuevaCap({ ...nuevaCap, tema: e.target.value })} />
                  <input type="text" className="form-control mb-2" placeholder="Nombre de la capacitación" value={nuevaCap.nombre_capacitacion} onChange={e => setNuevaCap({ ...nuevaCap, nombre_capacitacion: e.target.value })} />
                  <input type="text" className="form-control mb-2" placeholder="Instructor" value={nuevaCap.instructor} onChange={e => setNuevaCap({ ...nuevaCap, instructor: e.target.value })} />
                  <input type="date" className="form-control mb-2" placeholder="Fecha" value={nuevaCap.fecha} onChange={e => setNuevaCap({ ...nuevaCap, fecha: e.target.value })} />
                  <button className="btn btn-success w-100" onClick={agregarCapacitacion}>Agregar</button>
                </div>
              </div>

              <div className="panel panel-detalle">
                {!capacitacionSeleccionada ? (
                  <div className="h-100 d-flex flex-column justify-content-center align-items-center text-secondary">
                    <i className="bi bi-card-list" style={{ fontSize: "3rem" }}></i>
                    <div>Selecciona una capacitación para ver los detalles</div>
                  </div>
                ) : !editando ? (
                  <div>
                    <h6>Detalles de la capacitación</h6>
                    <ul className="list-group mb-3 shadow-sm rounded">
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <strong>Nombre:</strong> <span>{capacitacionSeleccionada.nombre}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <strong>Puesto:</strong> <span>{capacitacionSeleccionada.puesto}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <strong>Calificación:</strong> <span>{capacitacionSeleccionada.calificacion}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <strong>DNC:</strong> <span>{capacitacionSeleccionada.dnc}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <strong>Objetivo:</strong> <span>{capacitacionSeleccionada.tema}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <strong>Capacitación:</strong> <span>{capacitacionSeleccionada.capacitacion || capacitacionSeleccionada.nombre_capacitacion}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <strong>Instructor:</strong> <span>{capacitacionSeleccionada.instructor}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <strong>Fecha:</strong> <span>{capacitacionSeleccionada.fecha}</span>
                      </li>
                    </ul>
                    <div className="d-flex gap-2 mt-3">
                      <button className="btn btn-sm btn-primary" onClick={iniciarEdicion}>
                        Editar
                      </button>
                      <button className="btn btn-secondary btn-sm" onClick={() => setCapacitacionSeleccionada(null)}>
                        Cerrar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h6>Editar capacitación</h6>
                    <input type="text" className="form-control mb-2" placeholder="Nombre" value={capEdit.nombre || ""} onChange={e => setCapEdit({ ...capEdit, nombre: e.target.value })} />
                    <input type="text" className="form-control mb-2" placeholder="Puesto" value={capEdit.puesto || ""} onChange={e => setCapEdit({ ...capEdit, puesto: e.target.value })} />
                    <input type="text" className="form-control mb-2" placeholder="Calificación" value={capEdit.calificacion || ""} onChange={e => setCapEdit({ ...capEdit, calificacion: e.target.value })} />
                    <input type="text" className="form-control mb-2" placeholder="DNC" value={capEdit.dnc || ""} onChange={e => setCapEdit({ ...capEdit, dnc: e.target.value })} />
                    <input type="text" className="form-control mb-2" placeholder="Objetivo de la capacitacion" value={capEdit.tema || ""} onChange={e => setCapEdit({ ...capEdit, tema: e.target.value })} />
                    <input type="text" className="form-control mb-2" placeholder="Nombre de la capacitación" value={capEdit.nombre_capacitacion || ""} onChange={e => setCapEdit({ ...capEdit, nombre_capacitacion: e.target.value })} />
                    <input type="text" className="form-control mb-2" placeholder="Instructor" value={capEdit.instructor || ""} onChange={e => setCapEdit({ ...capEdit, instructor: e.target.value })} />
                    <input type="date" className="form-control mb-2" placeholder="Fecha" value={capEdit.fecha || ""} onChange={e => setCapEdit({ ...capEdit, fecha: e.target.value })} />
                    <div className="d-flex gap-2 mt-3">
                      <button className="btn btn-success btn-sm" onClick={guardarEdicion}>
                        Guardar
                      </button>
                      <button className="btn btn-secondary btn-sm" onClick={cancelarEdicion}>
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CapacitacionesPanel;