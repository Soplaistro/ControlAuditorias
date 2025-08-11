import React, { useState } from "react";
import "./CapacitacionesProgramadas.css";

export default function CapacitacionesProgramadas({ registros }) {
  const [seleccionado, setSeleccionado] = useState(null);

  return (
    <>
      <h3 style={{ marginTop: 32 }}>Capacitaciones Programadas</h3>
      <table className="tabla-programacion-cap">
        <thead>
          <tr>
            <th>Tema</th>
            <th>Fecha programada</th>
            <th>Instructor</th>
            <th>Ver</th>
            <th>Fecha registro</th>
          </tr>
        </thead>
        <tbody>
          {registros.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: "center", color: "#ccc" }}>
                Sin registros programados
              </td>
            </tr>
          )}
          {registros.map((reg) => (
            <tr key={reg.id}>
              <td>{reg.tema}</td>
              <td>{reg.fecha_programada}</td>
              <td>{reg.instructor}</td>
              <td>
                <button
                  className="btn-tabla"
                  style={{ padding: "2px 12px", fontWeight: "bold" }}
                  onClick={() => setSeleccionado(reg)}
                  type="button">
                  Ver
                </button>
              </td>
              <td>{new Date(reg.fecha_registro).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {seleccionado && (
        <div className="panel-fondo" onClick={() => setSeleccionado(null)}>
          <div
            className="panel-detalle"
            onClick={e => e.stopPropagation()}
            tabIndex={-1}
          >
            <h2 style={{ color: "#53a8b6", marginBottom: 12 }}>
              {seleccionado.tema}
            </h2>
            <hr />
            <p>
              <strong>Fecha programada:</strong> {seleccionado.fecha_programada}
            </p>
            <p>
              <strong>Instructor:</strong> {seleccionado.instructor}
            </p>
            <p>
              <strong>Fecha de registro:</strong>{" "}
              {new Date(seleccionado.fecha_registro).toLocaleString()}
            </p>
            <button
              className="btn-tabla"
              style={{ marginTop: 18 }}
              onClick={() => setSeleccionado(null)}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </>
  );
}