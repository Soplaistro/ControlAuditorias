import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Swal from "sweetalert2";

function SeguimientoRollo() {
  const { lote } = useParams();
  const navigate = useNavigate();

  // Datos simulados, en empresa esto vendría de una API
  const [infoRollo] = useState({
    areaDestino: "Producción",
    fechaIngreso: "2025-07-24",
    estado: "En producción",
    tipoMaterial: "Acero inoxidable 304",
    peso: "2,340 kg",
    largo: "120 m",
    partes: 3,
    usos: ["Pieza lateral del carro", "Soporte estructura", "Muestra de laboratorio"],
    piezas: [
      { nombre: "Chasis lateral A", numeroSerie: "CHAS-20250726-001" },
      { nombre: "Chasis lateral B", numeroSerie: "CHAS-20250726-002" },
      { nombre: "Soporte central", numeroSerie: "SUP-20250726-003" }
    ],
    documentos: [
      { nombre: "Orden de Producción #1234", url: "/docs/orden-1234.pdf", fecha: "2025-07-22" },
      { nombre: "Certificado de calidad", url: "/docs/certificado-calidad.pdf", fecha: "2025-07-23" }
    ],
    historial: [
      { fecha: "2025-07-25 08:22", movimiento: "Recibido en almacén", usuario: "juan.perez" },
      { fecha: "2025-07-26 11:37", movimiento: "Movido a Producción", usuario: "ana.gomez" }
    ]
  });

  // Observaciones (simuladas, simula backend)
  const [observaciones, setObservaciones] = useState([
    { id: 1, texto: "Rollo sin daños visibles.", usuario: "ana.gomez", fecha: "2025-07-26 13:02" },
    { id: 2, texto: "Se detecta leve oxidación en borde, se notifica a calidad.", usuario: "juan.perez", fecha: "2025-07-26 13:45" }
  ]);
  const [nuevaObs, setNuevaObs] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [obsEditada, setObsEditada] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [adjuntos, setAdjuntos] = useState([]);
  const [nuevoAdjunto, setNuevoAdjunto] = useState(null);
  const [showHistorialCompleto, setShowHistorialCompleto] = useState(false);

  // Filtrado de historial
  const [filtroHistorial, setFiltroHistorial] = useState("");
  const [filtroObs, setFiltroObs] = useState("");

  // Funciones de observaciones
  const agregarObservacion = () => {
    if (nuevaObs.trim() === "") return;
    const nueva = {
      id: Date.now(),
      texto: nuevaObs,
      usuario: "usuario.demo", // Aquí iría el usuario real (ideal: context de auth)
      fecha: new Date().toISOString().slice(0, 16).replace("T", " ")
    };
    setObservaciones([nueva, ...observaciones]);
    setNuevaObs("");
    setMensaje("Observación agregada.");
    setTimeout(() => setMensaje(""), 2000);
  };

  const eliminarObservacion = (id) => {
    Swal.fire({
      title: "¿Eliminar observación?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar"
    }).then((result) => {
      if (result.isConfirmed) {
        setObservaciones(observaciones.filter((o) => o.id !== id));
        setMensaje("Observación eliminada.");
        setTimeout(() => setMensaje(""), 2000);
      }
    });
  };

  const iniciarEdicion = (id, texto) => {
    setEditandoId(id);
    setObsEditada(texto);
  };

  const guardarEdicion = (id) => {
    setObservaciones(
      observaciones.map((o) => (o.id === id ? { ...o, texto: obsEditada } : o))
    );
    setEditandoId(null);
    setObsEditada("");
    setMensaje("Observación editada.");
    setTimeout(() => setMensaje(""), 2000);
  };

  // Adjuntos
  const handleAdjuntoChange = (e) => {
    if (e.target.files.length > 0) {
      setNuevoAdjunto(e.target.files[0]);
    }
  };
  const subirAdjunto = () => {
    if (!nuevoAdjunto) return;
    setAdjuntos([
      ...adjuntos,
      {
        nombre: nuevoAdjunto.name,
        url: "#", // Simulación, usaría URL real de backend o almacenamiento
        fecha: new Date().toISOString().slice(0, 10)
      }
    ]);
    setMensaje("Adjunto agregado.");
    setNuevoAdjunto(null);
    setTimeout(() => setMensaje(""), 2000);
  };

  // Historial filtrado
  const historialFiltrado = infoRollo.historial.filter(
    (h) =>
      h.movimiento.toLowerCase().includes(filtroHistorial.toLowerCase()) ||
      h.usuario.toLowerCase().includes(filtroHistorial.toLowerCase())
  );

  // Observaciones filtradas
  const obsFiltradas = observaciones.filter(
    (obs) =>
      obs.texto.toLowerCase().includes(filtroObs.toLowerCase()) ||
      obs.usuario.toLowerCase().includes(filtroObs.toLowerCase())
  );

  // Avances y dashboard (simulado)
  const avance = 2; // ejemplo: piezas entregadas
  const total = infoRollo.partes || 3;
  const porcentaje = Math.round((avance / total) * 100);

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-primary">
        Seguimiento del Rollo: <span className="text-dark">{lote}</span>
      </h2>

      {/* Resumen y dashboard */}
      <div className="row mb-4">
        <div className="col-lg-10">
          <div className="card shadow-sm border-0">
            <div className="card-body d-flex flex-wrap align-items-center justify-content-between gap-2">
              <div>
                <span className="badge bg-info me-2">Estado: {infoRollo.estado}</span>
                <span className="badge bg-secondary me-2">Destino: {infoRollo.areaDestino}</span>
                <span className="badge bg-dark">{infoRollo.tipoMaterial}</span>
              </div>
              <div>
                <b>Ingreso:</b> {infoRollo.fechaIngreso}
              </div>
              <div>
                <b>Peso:</b> {infoRollo.peso}
              </div>
              <div>
                <b>Largo:</b> {infoRollo.largo}
              </div>
              <div>
                <b>Partes:</b> {infoRollo.partes}
              </div>
              <div className="ms-auto">
                <div className="text-muted" style={{ fontSize: "0.9em" }}>
                  <b>Avance fabricación:</b>
                  <div className="progress mt-1" style={{ height: 18, width: 160 }}>
                    <div
                      className="progress-bar bg-success"
                      style={{ width: `${porcentaje}%` }}
                      role="progressbar"
                      aria-valuenow={porcentaje}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      {porcentaje}%
                    </div>
                  </div>
                  <span style={{ fontSize: "0.9em" }}>
                    {avance} / {total} piezas terminadas
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-2 d-flex align-items-center justify-content-end">
          <button className="btn btn-outline-secondary" onClick={() => navigate("/rollos")}>
            <i className="bi bi-arrow-left"></i> Volver al inventario
          </button>
        </div>
      </div>

      <div className="row g-3">
        {/* Usos y piezas */}
        <div className="col-md-6">
          <div className="card border-warning h-100">
            <div className="card-body">
              <h5 className="card-title">Usos y piezas fabricadas</h5>
              <ul>
                {infoRollo.usos.map((uso, idx) => (
                  <li key={idx}>{uso}</li>
                ))}
              </ul>
              <hr />
              <ul>
                {infoRollo.piezas.map((pieza, idx) => (
                  <li key={idx}>
                    {pieza.nombre} <span className="text-muted">[{pieza.numeroSerie}]</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* Documentos y adjuntos */}
        <div className="col-md-6">
          <div className="card border-primary h-100">
            <div className="card-body">
              <h5 className="card-title">Documentos relacionados</h5>
              <table className="table table-sm">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Fecha</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {infoRollo.documentos.map((doc, idx) => (
                    <tr key={idx}>
                      <td>{doc.nombre}</td>
                      <td>{doc.fecha}</td>
                      <td>
                        <a href={doc.url} className="btn btn-outline-primary btn-sm" download target="_blank" rel="noopener noreferrer">
                          Descargar
                        </a>
                      </td>
                    </tr>
                  ))}
                  {adjuntos.map((adj, idx) => (
                    <tr key={`adj-${idx}`}>
                      <td>{adj.nombre}</td>
                      <td>{adj.fecha}</td>
                      <td>
                        <a href={adj.url} className="btn btn-outline-secondary btn-sm" target="_blank" rel="noopener noreferrer">
                          Ver
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-2">
                <label>
                  <b>Adjuntar nuevo documento:</b>
                  <input
                    type="file"
                    className="form-control form-control-sm mt-1"
                    style={{ maxWidth: 320 }}
                    onChange={handleAdjuntoChange}
                  />
                </label>
                <button
                  className="btn btn-sm btn-outline-success mt-2 ms-2"
                  onClick={subirAdjunto}
                  disabled={!nuevoAdjunto}
                >
                  Subir
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Historial */}
        <div className="col-md-12">
          <div className="card border-secondary h-100">
            <div className="card-body">
              <div className="d-flex align-items-center mb-2">
                <h5 className="card-title mb-0">Historial de movimientos</h5>
                <input
                  className="form-control ms-3"
                  style={{ maxWidth: 300 }}
                  placeholder="Filtrar por usuario o movimiento..."
                  value={filtroHistorial}
                  onChange={e => setFiltroHistorial(e.target.value)}
                />
                <button className="btn btn-sm btn-outline-info ms-auto"
                  onClick={() => setShowHistorialCompleto(!showHistorialCompleto)}
                >
                  {showHistorialCompleto ? "Ocultar todos" : "Ver todos"}
                </button>
              </div>
              <table className="table table-striped table-sm">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Movimiento</th>
                    <th>Responsable</th>
                  </tr>
                </thead>
                <tbody>
                  {(showHistorialCompleto ? infoRollo.historial : historialFiltrado).length === 0
                    ? <tr><td colSpan={3}><i>No hay movimientos que coincidan.</i></td></tr>
                    : (showHistorialCompleto ? infoRollo.historial : historialFiltrado).map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.fecha}</td>
                        <td>{item.movimiento}</td>
                        <td>{item.usuario}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* Observaciones */}
        <div className="col-12">
          <div className="card border-primary">
            <div className="card-body">
              <div className="d-flex align-items-center mb-2">
                <h5 className="card-title mb-0">Observaciones</h5>
                <input
                  className="form-control ms-3"
                  style={{ maxWidth: 300 }}
                  placeholder="Buscar en observaciones..."
                  value={filtroObs}
                  onChange={e => setFiltroObs(e.target.value)}
                />
              </div>
              {/* Nueva observación */}
              <div className="d-flex mb-3">
                <textarea
                  className="form-control me-2"
                  value={nuevaObs}
                  onChange={e => setNuevaObs(e.target.value)}
                  placeholder="Agrega una nueva observación..."
                  rows={2}
                  style={{ maxWidth: 400 }}
                />
                <button
                  className="btn btn-success"
                  onClick={agregarObservacion}
                  disabled={nuevaObs.trim() === ""}
                >
                  Agregar
                </button>
              </div>
              {/* Historial de observaciones */}
              <ul className="list-group">
                {obsFiltradas.length === 0
                  ? <li className="list-group-item text-muted"><i>No hay observaciones que coincidan.</i></li>
                  : obsFiltradas.map(obs => (
                    <li className="list-group-item d-flex align-items-center justify-content-between" key={obs.id}>
                      <div>
                        <b>{obs.usuario}</b> <span className="text-muted">({obs.fecha})</span>
                        <br />
                        {editandoId === obs.id ? (
                          <textarea
                            className="form-control my-1"
                            value={obsEditada}
                            onChange={e => setObsEditada(e.target.value)}
                            rows={2}
                          />
                        ) : (
                          <span>{obs.texto}</span>
                        )}
                      </div>
                      <div>
                        {editandoId === obs.id ? (
                          <>
                            <button className="btn btn-sm btn-primary me-2"
                              onClick={() => guardarEdicion(obs.id)}
                              disabled={obsEditada.trim() === ""}
                            >Guardar</button>
                            <button className="btn btn-sm btn-secondary"
                              onClick={() => setEditandoId(null)}
                            >Cancelar</button>
                          </>
                        ) : (
                          <>
                            <button className="btn btn-sm btn-outline-secondary me-2"
                              onClick={() => iniciarEdicion(obs.id, obs.texto)}
                            >Editar</button>
                            <button className="btn btn-sm btn-outline-danger"
                              onClick={() => eliminarObservacion(obs.id)}
                            >Eliminar</button>
                          </>
                        )}
                      </div>
                    </li>
                  ))}
              </ul>
              {mensaje && <div className="alert alert-success mt-3 py-1">{mensaje}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeguimientoRollo;