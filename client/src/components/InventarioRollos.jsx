import { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const emptyForm = {
  lote: "",
  peso: "",
  proveedor: "",
  tipoMaterial: "",
  fechaIngreso: "",
  estado: "Nuevo",
  ubicacion: "Almacén",
  destino: ""
};

function InventarioRollos() {
  const [rollos, setRollos] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [registrando, setRegistrando] = useState(false);
  const [selectedRollo, setSelectedRollo] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [historial, setHistorial] = useState([]);
  const [showHistorial, setShowHistorial] = useState(false);
  const [showDocs, setShowDocs] = useState(false);
  const [docAdjunto, setDocAdjunto] = useState(null);
  const [docPreview, setDocPreview] = useState(null);
  const [docUploadLoading, setDocUploadLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    getRollos();
  }, []);

  const getRollos = () => {
    setLoading(true);
    axios
      .get("http://localhost:3001/rollos")
      .then((res) => setRollos(res.data))
      .catch((err) => {
        Swal.fire("Error", "Error al traer rollos.", "error");
        console.error("Error al traer rollos:", err);
      })
      .finally(() => setLoading(false));
  };

  const validateForm = () => {
    const errors = {};
    if (!form.lote) errors.lote = "Lote obligatorio";
    if (!form.peso || isNaN(form.peso)) errors.peso = "Peso numérico obligatorio";
    if (!form.proveedor) errors.proveedor = "Proveedor obligatorio";
    if (!form.tipoMaterial) errors.tipoMaterial = "Tipo de material obligatorio";
    if (!form.fechaIngreso) errors.fechaIngreso = "Fecha de ingreso obligatoria";
    return errors;
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create or update rollo
  const saveRollo = () => {
    const errors = validateForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setRegistrando(true);
    if (editMode && selectedRollo) {
      // update
      axios
        .put(`http://localhost:3001/rollos/${selectedRollo.lote}`, form)
        .then(() => {
          getRollos();
          Swal.fire("Actualización exitosa", "Rollo actualizado", "success");
          setForm(emptyForm);
          setEditMode(false);
          setSelectedRollo(null);
        })
        .catch(() => Swal.fire("Error", "Error al actualizar el rollo.", "error"))
        .finally(() => setRegistrando(false));
    } else {
      // create
      axios
        .post("http://localhost:3001/rollos/create", form)
        .then(() => {
          getRollos();
          Swal.fire("Registro exitoso", "Rollo registrado", "success");
          setForm(emptyForm);
        })
        .catch(() => Swal.fire("Error", "Error al registrar el rollo.", "error"))
        .finally(() => setRegistrando(false));
    }
  };

  const editRollo = (rollo) => {
    setEditMode(true);
    setSelectedRollo(rollo);
    setForm({ ...rollo });
    setShowDocs(false);
    setShowHistorial(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteRollo = (lote) => {
    Swal.fire({
      title: "¿Eliminar rollo?",
      text: `¿Seguro que deseas eliminar el rollo ${lote}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar"
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:3001/rollos/${lote}`)
          .then(() => {
            getRollos();
            Swal.fire("Eliminado", "Rollo eliminado correctamente.", "success");
          })
          .catch(() => Swal.fire("Error", "No se pudo eliminar el rollo.", "error"));
      }
    });
  };

  const verSeguimiento = (lote) => {
    navigate(`/seguimiento/${lote}`);
  };

  // Historial simulado (debería venir de backend)
  const verHistorial = (lote) => {
    setHistorial([
      { fecha: "2025-08-01 09:41", movimiento: "Recibido en almacén", usuario: "ana.gomez" },
      { fecha: "2025-08-02 11:30", movimiento: "Inspeccionado por calidad", usuario: "juan.perez" },
      { fecha: "2025-08-03 08:02", movimiento: "Movido a Producción", usuario: "luis.fernandez" }
    ]);
    setShowDocs(false);
    setShowHistorial(true);
  };

  // Simulación de documentos adjuntos (debería venir de backend)
  const verDocs = (lote) => {
    setDocPreview([
      { nombre: "Certificado de calidad", url: "/docs/certificado-calidad.pdf", fecha: "2025-08-01" },
      { nombre: "Orden de compra", url: "/docs/orden-compra.pdf", fecha: "2025-07-30" }
    ]);
    setShowDocs(true);
    setShowHistorial(false);
  };

  const exportToExcel = () => {
    const dataParaExportar = rollos
      .filter(
        (r) =>
          r.lote?.toLowerCase().includes(search.toLowerCase()) ||
          r.proveedor?.toLowerCase().includes(search.toLowerCase())
      )
      .map((r) => ({
        Lote: r.lote,
        Peso: r.peso,
        Proveedor: r.proveedor,
        "Tipo Material": r.tipoMaterial,
        "Fecha Ingreso": r.fechaIngreso,
        Estado: r.estado,
        Ubicación: r.ubicacion,
        Destino: r.destino
      }));
    const worksheet = XLSX.utils.json_to_sheet(dataParaExportar);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Rollos");
    XLSX.writeFile(workbook, "Inventario_RollosAcero.xlsx");
  };

  // --- Adjuntar documento (simulado) ---
  const handleDocChange = (e) => {
    if (e.target.files.length > 0) {
      setDocAdjunto(e.target.files[0]);
    }
  };

  const subirDocumento = () => {
    if (!docAdjunto || !selectedRollo) return;
    setDocUploadLoading(true);
    setTimeout(() => {
      Swal.fire("Documento adjuntado", "Documento simulado subido.", "success");
      setDocUploadLoading(false);
      setDocAdjunto(null);
    }, 1500);
  };

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-0 text-primary">Inventario de Rollos de Acero</h2>
        <div>
          <button className="btn btn-outline-success me-2" onClick={exportToExcel} disabled={loading}>
            <i className="bi bi-file-earmark-excel"></i> Exportar a Excel
          </button>
          <button className="btn btn-outline-secondary" onClick={() => navigate("/")}>
            <i className="bi bi-house"></i> Menú
          </button>
        </div>
      </div>

      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar lote, proveedor, tipo material..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Formulario de registro/edición */}
      <div className="card p-3 mb-4 shadow-sm">
        <h4 className="mb-3">{editMode ? "Editar rollo" : "Registrar rollo"}</h4>
        <div className="row">
          <div className="col-md-2 mb-2">
            <input
              name="lote"
              placeholder="Lote"
              value={form.lote}
              onChange={handleFormChange}
              className={`form-control ${formErrors.lote ? "is-invalid" : ""}`}
              disabled={editMode}
            />
            {formErrors.lote && <div className="invalid-feedback">{formErrors.lote}</div>}
          </div>
          <div className="col-md-2 mb-2">
            <input
              name="peso"
              placeholder="Peso (kg)"
              value={form.peso}
              onChange={handleFormChange}
              className={`form-control ${formErrors.peso ? "is-invalid" : ""}`}
            />
            {formErrors.peso && <div className="invalid-feedback">{formErrors.peso}</div>}
          </div>
          <div className="col-md-2 mb-2">
            <input
              name="proveedor"
              placeholder="Proveedor"
              value={form.proveedor}
              onChange={handleFormChange}
              className={`form-control ${formErrors.proveedor ? "is-invalid" : ""}`}
            />
            {formErrors.proveedor && <div className="invalid-feedback">{formErrors.proveedor}</div>}
          </div>
          <div className="col-md-2 mb-2">
            <input
              type="date"
              name="fechaIngreso"
              placeholder="Fecha ingreso"
              value={form.fechaIngreso}
              onChange={handleFormChange}
              className={`form-control ${formErrors.fechaIngreso ? "is-invalid" : ""}`}
            />
            {formErrors.fechaIngreso && <div className="invalid-feedback">{formErrors.fechaIngreso}</div>}
          </div>
          <div className="col-md-2 mb-2">
            <input
              name="tipoMaterial"
              placeholder="Tipo de material"
              value={form.tipoMaterial}
              onChange={handleFormChange}
              className={`form-control ${formErrors.tipoMaterial ? "is-invalid" : ""}`}
            />
            {formErrors.tipoMaterial && <div className="invalid-feedback">{formErrors.tipoMaterial}</div>}
          </div>
          <div className="col-md-2 mb-2">
            <select
              name="estado"
              value={form.estado}
              onChange={handleFormChange}
              className="form-select"
            >
              <option value="Nuevo">Nuevo</option>
              <option value="En producción">En producción</option>
              <option value="Consumido">Consumido</option>
              <option value="Descartado">Descartado</option>
            </select>
          </div>
          <div className="col-md-2 mb-2">
            <select
              name="ubicacion"
              value={form.ubicacion}
              onChange={handleFormChange}
              className="form-select"
            >
              <option value="Almacén">Almacén</option>
              <option value="Producción">Producción</option>
              <option value="Calidad">Calidad</option>
              <option value="Chatarra">Chatarra</option>
            </select>
          </div>
          <div className="col-md-3 mb-2">
            <input
              name="destino"
              placeholder="Destino Producto/Proceso"
              value={form.destino}
              onChange={handleFormChange}
              className="form-control"
            />
          </div>
        </div>
        <div>
          <button
            className="btn btn-primary me-2"
            onClick={saveRollo}
            disabled={registrando}
          >
            {editMode ? "Actualizar" : "Registrar"}
          </button>
          {editMode && (
            <button
              className="btn btn-outline-secondary"
              onClick={() => {
                setForm(emptyForm);
                setEditMode(false);
                setSelectedRollo(null);
                setFormErrors({});
              }}
            >
              Cancelar
            </button>
          )}
        </div>
        {/* Adjuntar documento cuando está editando */}
        {editMode && (
          <div className="border-top mt-3 pt-3">
            <h6>Documentos adjuntos</h6>
            <div className="d-flex gap-2 align-items-center">
              <input type="file" onChange={handleDocChange} />
              <button
                className="btn btn-sm btn-outline-primary"
                disabled={!docAdjunto || docUploadLoading}
                onClick={subirDocumento}
              >
                {docUploadLoading ? "Subiendo..." : "Adjuntar"}
              </button>
              <button
                className="btn btn-sm btn-outline-info"
                onClick={() => verDocs(selectedRollo.lote)}
              >
                Ver documentos
              </button>
            </div>
            {/* Vista de documentos adjuntos */}
            {showDocs && docPreview && (
              <ul className="list-group mt-2">
                {docPreview.map((doc, idx) => (
                  <li className="list-group-item d-flex justify-content-between align-items-center" key={idx}>
                    <span>
                      <b>{doc.nombre}</b> <span className="text-muted">({doc.fecha})</span>
                    </span>
                    <a href={doc.url} className="btn btn-sm btn-outline-secondary" target="_blank" rel="noopener noreferrer">
                      Ver/Descargar
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>Lote</th>
              <th>Peso</th>
              <th>Proveedor</th>
              <th>Tipo Material</th>
              <th>Fecha Ingreso</th>
              <th>Estado</th>
              <th>Ubicación</th>
              <th>Destino</th>
              <th className="text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9} className="text-center">
                  <div className="spinner-border text-primary" role="status"></div>
                </td>
              </tr>
            ) : (
              rollos
                .filter(
                  (r) =>
                    r.lote?.toLowerCase().includes(search.toLowerCase()) ||
                    r.proveedor?.toLowerCase().includes(search.toLowerCase()) ||
                    r.tipoMaterial?.toLowerCase().includes(search.toLowerCase())
                )
                .map((r) => (
                  <tr key={r.lote}>
                    <td>{r.lote}</td>
                    <td>{r.peso}</td>
                    <td>{r.proveedor}</td>
                    <td>{r.tipoMaterial}</td>
                    <td>{r.fechaIngreso}</td>
                    <td>
                      <span className={`badge bg-${r.estado === "Nuevo" ? "info" : r.estado === "En producción" ? "warning" : r.estado === "Consumido" ? "success" : "secondary"}`}>
                        {r.estado}
                      </span>
                    </td>
                    <td>{r.ubicacion}</td>
                    <td>{r.destino}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-primary me-1"
                        onClick={() => verSeguimiento(r.lote)}
                        title="Ver seguimiento"
                      >
                        <i className="bi bi-eye"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-warning me-1"
                        onClick={() => editRollo(r)}
                        title="Editar"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-secondary me-1"
                        onClick={() => verHistorial(r.lote)}
                        title="Ver historial"
                      >
                        <i className="bi bi-clock-history"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteRollo(r.lote)}
                        title="Eliminar"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal o card de historial */}
      {showHistorial && (
        <div className="card mt-4 border-info">
          <div className="card-body">
            <h5 className="card-title">Historial de movimientos del rollo</h5>
            <ul className="list-group">
              {historial.map((h, idx) => (
                <li className="list-group-item" key={idx}>
                  <b>{h.fecha}</b> – {h.movimiento} <span className="text-muted">({h.usuario})</span>
                </li>
              ))}
            </ul>
            <button className="btn btn-sm btn-outline-secondary mt-2" onClick={() => setShowHistorial(false)}>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default InventarioRollos;