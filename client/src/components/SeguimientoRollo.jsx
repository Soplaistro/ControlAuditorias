import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function SeguimientoRollo() {
  const { lote } = useParams();
  const navigate = useNavigate();
  const [observaciones, setObservaciones] = useState("");
  const handleObservaciones = (e) => setObservaciones(e.target.value);

  // Simulación de datos empresariales
  const [infoRollo] = useState({
    areaDestino: "Producción",
    partes: 3,
    usos: ["Pieza lateral del  carro", "Soporte estructura", "Muestra de laboratorio"],
    historial: [
      { fecha: "2025-07-25 08:22", movimiento: "Recibido en almacén", usuario: "juan.perez" },
      { fecha: "2025-07-26 11:37", movimiento: "Movido a Producción", usuario: "ana.gomez" }
    ],
    observaciones: "Ninguna",
    estado: "En producción",
    piezas: [
      { nombre: "Chasis lateral A", numeroSerie: "CHAS-20250726-001" },
      { nombre: "Chasis lateral B", numeroSerie: "CHAS-20250726-002" },
      { nombre: "Soporte central", numeroSerie: "SUP-20250726-003" }
    ],
    documentos: [
      { nombre: "Orden de Producción #1234", url: "/docs/orden-1234.pdf" }
    ]
  });

  const guardarObservaciones = () => {
    if (observaciones.trim() === "") {
      alert("Debes ingresar alguna observación antes de guardar.");
      return;
    }
    alert(" Observaciones guardadas: " + observaciones);
    setObservaciones("");
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-primary">
        Seguimiento del Rollo: <span className="text-dark">{lote}</span>
      </h2>
      <div className="mb-3">
        <span className="badge bg-info me-2">Estado: {infoRollo.estado}</span>
        <span className="badge bg-secondary">Destino: {infoRollo.areaDestino}</span>
      </div>

      <div className="row g-3">
        {/* Partes y Usos */}
        <div className="col-md-6">
          <div className="card border-warning h-100">
            <div className="card-body">
              <h5 className="card-title"> Partes / Usos</h5>
              <ul>
                {infoRollo.usos.map((uso, idx) => (
                  <li key={idx}>{uso}</li>
                ))}
              </ul>
              <p className="mt-2"><b>Total partes:</b> {infoRollo.partes}</p>
            </div>
          </div>
        </div>
        {/* Piezas generadas */}
        <div className="col-md-6">
          <div className="card border-success h-100">
            <div className="card-body">
              <h5 className="card-title">Piezas Fabricadas</h5>
              <ul>
                {infoRollo.piezas.map((pieza, idx) => (
                  <li key={idx}>{pieza.nombre} <span className="text-muted">[{pieza.numeroSerie}]</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* Documentación */}
        <div className="col-md-6">
          <div className="card border-primary h-100">
            <div className="card-body">
              <h5 className="card-title"> Documentos Relacionados</h5>
              <ul>
                {infoRollo.documentos.map((doc, idx) => (
                  <li key={idx}><a href={doc.url} target="_blank" rel="noopener noreferrer">{doc.nombre}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* Historial */}
        <div className="col-md-6">
          <div className="card border-secondary h-100">
            <div className="card-body">
              <h5 className="card-title">Historial de movimientos completos</h5>
              <ul>
                {infoRollo.historial.map((item, idx) => (
                  <li key={idx}>
                    <b>{item.fecha}:</b> {item.movimiento} <span className="text-muted">({item.usuario})</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* Observaciones */}
        <div className="col-12">
          <div className="card border-primary">
            <div className="card-body">
              <h5 className="card-title">Observaciones realizadas</h5>
              <textarea
                className="form-control mb-3"
                value={observaciones}
                onChange={handleObservaciones}
                placeholder="Agrega observaciones sobre este rollo..."
                rows={3}
              />
              <button className="btn btn-success me-2" onClick={guardarObservaciones}>
                Guardar las observaciones
              </button>
              <button className="btn btn-outline-secondary" onClick={() => navigate("/rollos")}>
                Volver al inventario
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeguimientoRollo;