import React, { useState, useEffect } from "react";
import axios from "axios";
import "./marco.css";
import Swal from "sweetalert2";

const temasDefault = [
  { nombre: "PROCEDIMIENTOS DEL ÁREA", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "SPC", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Tolerancias Geométricas", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "PPAP", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Norma IATF 16949:2016.", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "AMEF y Plan de Control", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "NPQP", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "MSA", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Administración de Campo. ILU", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Requisitos legales  aplicables.", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Norma ISO 14001:2015.", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Requisitos especificos del cliente", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Segregación de residuos.", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Planes de contingencias.", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Uso manejo y almacenamiento de sustancias químicas.", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Procedimiento de Liderazgo y planificación estratégica", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Pensamiento basado en riesgos", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Identificación y evaluación de aspectos e impactos ambientales", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Control de derrames", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Especificaciónes de materiales (Aceros)", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Mejora continua", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Reglas de IATF", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Metrología Básica y dimensional", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Caracteristicas especiales", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Cambios de 4m", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Manual del SGC", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Aplicación de partes", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "APQP", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "I-DEAS", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Uso y manejo de extintores", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "HOE de pruebas con ácido muriático", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Hoja técnica", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Enfoque a procesos", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Principios de auditorias y métodos ISO 19011:2018", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
  { nombre: "Manejo de anomalías", subtemas: ["DNC-C", "DNC-CH", "FECHA DE CAPACITACION"] },
];

function getInitialState(temas) {
  return {
    datosEmpleado: { nombre: "", nomina: "", puesto: "" },
    temas: temas.map(tema => ({
      nombre: tema.nombre,
      subtemas: tema.subtemas.map(sub => ({
        nombre: sub,
        calificado: false,
        fechaCapacitacion: "",
        comentario: "",
        competencia: ""
      }))
    }))
  };
}

function organizarEvaluaciones(evaluaciones) {
  const mapa = {};
  evaluaciones.forEach(ev => {
    if (!mapa[ev.nomina]) {
      mapa[ev.nomina] = {
        nombre: ev.nombre_usuario,
        puesto: ev.puesto,
        temas: {},
      };
    }
    if (!mapa[ev.nomina].temas[ev.tema]) {
      mapa[ev.nomina].temas[ev.tema] = { subtemas: [] };
    }
    mapa[ev.nomina].temas[ev.tema].subtemas.push({
      ...ev,
    });
  });
  return mapa;
}

export default function FernandoView({ temasProp, nominaEmpleadoSeleccionado }) {
  const [state, setState] = useState(getInitialState(temasProp || temasDefault));
  const [evaluaciones, setEvaluaciones] = useState([]);
  const [showHistorial, setShowHistorial] = useState(false);
  const [loadingHistorial, setLoadingHistorial] = useState(false);
  const [capacitacionesProgramadas, setCapacitacionesProgramadas] = useState({});
  const [capacitacionesRegistradas, setCapacitacionesRegistradas] = useState([]);
  const [busquedaNomina, setBusquedaNomina] = useState("");

  const handleProgramacionChange = (tema, field, value) => {
    setCapacitacionesProgramadas(prev => ({
      ...prev,
      [tema]: {
        ...(prev[tema] || {}),
        [field]: value,
      },
    }));
  };

  useEffect(() => {
    if (nominaEmpleadoSeleccionado) {
      fetchEvaluaciones(nominaEmpleadoSeleccionado);
    }
    fetchCapacitacionesRegistradas();
    // eslint-disable-next-line
  }, [nominaEmpleadoSeleccionado]);

  const guardarTodasLasCapacitaciones = async () => {
    const pendientes = Object.entries(capacitacionesProgramadas).filter(
      ([tema, datos]) => datos.fecha && datos.instructor
    );

    if (pendientes.length === 0) {
      Swal.fire({ icon: "info", title: "Nada por guardar", text: "No hay capacitaciones completas para guardar." });
      return;
    }

    let errores = 0;

    for (const [tema, { fecha, instructor }] of pendientes) {
      try {
        await axios.post("http://localhost:3001/capacitacion/programada", {
          tema,
          fecha,
          instructor,
          nomina: nominaEmpleadoSeleccionado || busquedaNomina || state.datosEmpleado.nomina
        });
      } catch (err) {
        errores++;
      }
    }

    if (errores === 0) {
      Swal.fire({ icon: "success", title: "Todo guardado", text: "Todas las capacitaciones fueron guardadas." });
    } else {
      Swal.fire({
        icon: "warning",
        title: "Guardado parcial",
        text: `${pendientes.length - errores} guardadas correctamente. ${errores} con error.`,
      });
    }

    fetchCapacitacionesRegistradas();
  };

  const handleBusquedaNomina = async () => {
    if (!busquedaNomina.trim()) return;
    setShowHistorial(true);
    await fetchEvaluaciones(busquedaNomina);
  };

  const fetchCapacitacionesRegistradas = async () => {
    try {

      const nomina = nominaEmpleadoSeleccionado || busquedaNomina || state.datosEmpleado.nomina;
      if (!nomina) return; // Si no hay nómina, no consultes
      const res = await axios.get("http://localhost:3001/capacitacion/programada", {
        params: { nomina }
      });
      setCapacitacionesRegistradas(res.data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al cargar capacitaciones",
        text: error.response?.data?.error || error.message
      });
    }
  };

  async function fetchEvaluaciones(nomina) {
    setLoadingHistorial(true);
    try {
      if (!nomina) {
        setEvaluaciones([]);
        setLoadingHistorial(false);
        return;
      }
      const res = await axios.get(`http://localhost:3001/evaluaciones?nomina=${nomina}`);
      setEvaluaciones(res.data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error cargando historial",
        text: error.response?.data?.error || error.message
      });
    }
    setLoadingHistorial(false);
  }

  const handleEmpleadoChange = e => {
    const { name, value } = e.target;
    setState(prev => ({
      ...prev,
      datosEmpleado: { ...prev.datosEmpleado, [name]: value }
    }));
  };

  const handleCheckbox = (temaIdx, subIdx) => {
    setState(prev => {
      const temasNew = prev.temas.map((tema, tIdx) => {
        if (tIdx !== temaIdx) return tema;
        return {
          ...tema,
          subtemas: tema.subtemas.map((sub, sIdx) =>
            sIdx === subIdx ? { ...sub, calificado: !sub.calificado } : sub
          )
        };
      });
      return { ...prev, temas: temasNew };
    });
  };

  const handleFecha = (temaIdx, subIdx, value) => {
    const dateValue = value ? value.substring(0, 10) : "";
    setState(prev => {
      const temasNew = prev.temas.map((tema, tIdx) => {
        if (tIdx !== temaIdx) return tema;
        return {
          ...tema,
          subtemas: tema.subtemas.map((sub, sIdx) =>
            sIdx === subIdx ? { ...sub, fechaCapacitacion: dateValue } : sub
          )
        };
      });
      return { ...prev, temas: temasNew };
    });
  };

  const eliminarProgramacion = async (tema) => {
    const confirm = await Swal.fire({
      title: `¿Eliminar programación de "${tema}"?`,
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    });
    if (!confirm.isConfirmed) return;
    try {
      await axios.delete(`http://localhost:3001/capacitacion/programada/${encodeURIComponent(tema)}`);
      Swal.fire({ icon: "success", title: "Eliminado", text: "Capacitación eliminada" });
      fetchCapacitacionesRegistradas();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.error || error.message
      });
    }
  };

  const handleComentario = (temaIdx, subIdx, value) => {
    setState(prev => {
      const temasNew = prev.temas.map((tema, tIdx) => {
        if (tIdx !== temaIdx) return tema;
        return {
          ...tema,
          subtemas: tema.subtemas.map((sub, sIdx) =>
            sIdx === subIdx ? { ...sub, comentario: value } : sub
          )
        };
      });
      return { ...prev, temas: temasNew };
    });
  };

  const handleCompetencia = (temaIdx, subIdx, value) => {
    setState(prev => {
      const temasNew = prev.temas.map((tema, tIdx) => {
        if (tIdx !== temaIdx) return tema;
        return {
          ...tema,
          subtemas: tema.subtemas.map((sub, sIdx) =>
            sIdx === subIdx ? { ...sub, competencia: value } : sub
          )
        };
      });
      return { ...prev, temas: temasNew };
    });
  };

  const eliminarEvaluacion = async (nomina, tema) => {
    const confirm = await Swal.fire({
      title: "¿Eliminar evaluación?",
      text: `¿Eliminar toda la evaluación del tema "${tema}" para la nómina ${nomina}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    });
    if (confirm.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3001/evaluacion/${nomina}/${encodeURIComponent(tema)}`);
        Swal.fire({
          icon: "success",
          title: "Eliminado",
          text: "La evaluación fue eliminada correctamente."
        });
        fetchEvaluaciones(nominaEmpleadoSeleccionado);
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error al eliminar",
          text: error.response?.data?.error || error.message
        });
      }
    }
  };

  const actualizarEvaluacion = (nomina, tema, mapaHistorial) => {
    const datos = mapaHistorial[nomina];
    if (!datos) return;
    const datosEmpleado = {
      nombre: datos.nombre,
      nomina: nomina,
      puesto: datos.puesto || "",
    };
    const temasUpdate = (temasProp || temasDefault).map(t => {
      if (!datos.temas[t.nombre]) {
        return {
          nombre: t.nombre,
          subtemas: t.subtemas.map(s => ({
            nombre: s,
            calificado: false,
            fechaCapacitacion: "",
            comentario: "",
            competencia: ""
          }))
        };
      }
      const subtemasEvaluados = datos.temas[t.nombre].subtemas;
      return {
        nombre: t.nombre,
        subtemas: t.subtemas.map(s => {
          const encontrado = subtemasEvaluados.find(ev => ev.subtema === s);
          return encontrado
            ? {
              nombre: s,
              calificado: !!encontrado.calificado,
              fechaCapacitacion: encontrado.fecha_capacitacion
                ? encontrado.fecha_capacitacion.substring(0, 10)
                : "",
              comentario: encontrado.comentario || "",
              competencia: encontrado.competencia || ""
            }
            : {
              nombre: s,
              calificado: false,
              fechaCapacitacion: "",
              comentario: "",
              competencia: ""
            };
        })
      };
    });
    setState({
      datosEmpleado,
      temas: temasUpdate,
    });
    Swal.fire({
      icon: "info",
      title: "Formulario cargado",
      text: `Se cargó la evaluación de ${datosEmpleado.nombre} (${tema}) para editar/actualizar.`
    });
  };

  const handleGuardar = async () => {
    try {
      await axios.post("http://localhost:3001/evaluacion", state, { headers: { "Content-Type": "application/json" } });
      await Swal.fire({
        icon: "success",
        title: "¡Guardado!",
        text: "Evaluación guardada correctamente"
      });
      setState(getInitialState(temasDefault));
      fetchEvaluaciones(nominaEmpleadoSeleccionado);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al guardar",
        text: error.response?.data?.error || error.message
      });
    }
  };

  function obtenerTemasNoContestados(temasAll, temasContestados) {
    return temasAll.filter(t => !temasContestados.includes(t));
  }

  const historialEstructurado = organizarEvaluaciones(evaluaciones);

  const refreshCapacitacionesRegistradas = async () => {
    const nomina = nominaEmpleadoSeleccionado || busquedaNomina || state.datosEmpleado.nomina;
    if (!nomina) return;
    try {
      const res = await axios.get("http://localhost:3001/capacitacion/programada", {
        params: { nomina }
      });
      setCapacitacionesRegistradas(res.data);
      Swal.fire({ icon: "success", title: "Datos actualizados", text: "Fechas e instructores refrescados." });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al refrescar",
        text: error.response?.data?.error || error.message
      });
    }
  };

  return (
    <div className="detalle-empleado" style={{
      color: "white",
      maxWidth: 900,
      margin: "40px auto",
      background: "#203239",
      padding: 32,
      borderRadius: 16
    }}>
      <h2 style={{ textAlign: "center", color: "#53a8b6", marginBottom: 32 }}>
        MATRIZ DNC Y PROGRAMA DE CAPACITACIÓN
        
          Nomina: 585
        
      </h2>

      <button
        onClick={async () => {
          // Determina la nómina actual (según tu lógica)
          const nomina = nominaEmpleadoSeleccionado || busquedaNomina || state.datosEmpleado.nomina;
          if (!nomina) {
            Swal.fire({ icon: "info", title: "Nómina requerida", text: "Selecciona o busca una nómina." });
            return;
          }

          try {
            const response = await fetch(`http://localhost:3001/exportar-excel?nomina=${nomina}`);
            if (!response.ok) throw new Error("No se pudo exportar el Excel");
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `evaluaciones_${nomina}.xlsx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            a.remove();
          } catch (error) {
            Swal.fire({ icon: "error", title: "Error", text: error.message });
          }
        }}
        style={{
          background: "#53a8b6",
          color: "white",
          border: "none",
          borderRadius: 8,
          padding: "10px 24px",
          fontSize: 18,
          cursor: "pointer",
          marginBottom: 24,
          marginRight: 12
        }}
      >
        Exportar a Excel
      </button>

      <div style={{ marginBottom: 32, background: "#2c4251", padding: 16, borderRadius: 10 }}>
        <h3 style={{ color: "#53a8b6", marginBottom: 8 }}>Buscar historial por nómina</h3>
        <input
          type="text"
          placeholder="Ingresa número de nómina"
          value={busquedaNomina}
          onChange={(e) => setBusquedaNomina(e.target.value)}
          style={{ padding: 8, borderRadius: 6, marginRight: 12 }}
        />
        <button
          onClick={handleBusquedaNomina}
          style={{
            background: "#53a8b6",
            color: "white",
            padding: "8px 16px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer"
          }}
        >
          Buscar
        </button>
      </div>

      <form onSubmit={e => { e.preventDefault(); handleGuardar(); }}>
        <div style={{ marginBottom: 24 }}>
          <label>
            Nombre
            <input type="text" name="nombre" value={state.datosEmpleado.nombre} onChange={handleEmpleadoChange} style={{ marginLeft: 8, marginBottom: 8 }} required placeholder="Nombre completo" autoFocus />
          </label>
          <label>
            Nomina <input type="number" name="nomina" value={state.datosEmpleado.nomina} onChange={handleEmpleadoChange} style={{ marginLeft: 8, marginBottom: 8 }} required placeholder="Número de nómina" />
          </label>
          <label>
            Puesto <input type="text" name="puesto" value={state.datosEmpleado.puesto} onChange={handleEmpleadoChange} style={{ marginLeft: 8, marginBottom: 8 }} required placeholder="Puesto" />
          </label>
        </div>

        {/* Matriz de temas/subtemas */}
        {temasDefault.map((tema, temaIdx) => (
          <div key={temaIdx} style={{ marginBottom: 32 }}>
            <h3 style={{ color: "#53a8b6" }}>{tema.nombre}</h3>
            <table className="table table-striped"
              style={{ width: "100%", background: "#2c4251", color: "white" }}>
              <thead>
                <tr>
                  <th>Subtema</th>
                  <th>Tipo de DNC</th>
                  <th>Fecha de capacitación</th>
                  <th>Comentario</th>
                </tr>
              </thead>
              <tbody>
                {tema.subtemas.map((subtema, subIdx) => (
                  <tr key={subIdx}>
                    <td>{subtema}</td>
                    <td>
                      {["DNC-C", "DNC-CH"].includes(subtema) ? (
                        <input type="checkbox"
                          checked={state.temas[temaIdx]?.subtemas[subIdx]?.calificado || false}
                          onChange={() => handleCheckbox(temaIdx, subIdx)}
                          aria-label={`Tipo de DNC - ${subtema}`} />
                      ) : null}
                    </td>
                    <td>
                      {subtema === "FECHA DE CAPACITACION" ? (
                        <input type="date"
                          value={state.temas[temaIdx]?.subtemas[subIdx]?.fechaCapacitacion || ""}
                          onChange={e => handleFecha(temaIdx, subIdx, e.target.value)}
                          aria-label={`Fecha para ${subtema}`}
                          style={{ minWidth: 120 }} />
                      ) : null}
                    </td>
                    <td>
                      {subtema === "FECHA DE CAPACITACION" ? (
                        <input type="text" value={state.temas[temaIdx]?.subtemas[subIdx]?.comentario || ""}
                          onChange={e => handleComentario(temaIdx, subIdx, e.target.value)}
                          aria-label={`Comentario para ${subtema}`}
                          style={{ minWidth: 120 }}
                          placeholder="Comentario"
                          maxLength={100} />
                      ) : null}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 12, padding: 10, background: "#2c4251", borderRadius: 8, color: "white" }}>
              <span style={{ marginRight: 16, fontWeight: "bold" }}>Competencia:</span>
              {tema.subtemas.map((subtema, subIdx) =>
                subtema === "FECHA DE CAPACITACION" ? (
                  <span key={subIdx} style={{ marginRight: 24 }}>

                    <select
                      value={state.temas[temaIdx]?.subtemas[subIdx]?.competencia || ""}
                      onChange={e => handleCompetencia(temaIdx, subIdx, e.target.value)}
                      style={{ minWidth: 110, marginLeft: 2 }}
                      aria-label={`Competencia para ${subtema}`}>
                      <option value="">Ninguna</option>
                      <option value="experiencia">Por experiencia</option>
                      <option value="educacion">Por educación</option>
                    </select>

                  </span>
                ) : null
              )}
            </div>
          </div>
        ))}

        <div style={{ textAlign: "center", marginTop: 32 }}>
          <button type="submit" style={{
            background: "#53a8b6",
            color: "white",
            border: "none",
            borderRadius: 8,
            padding: "10px 24px",
            fontSize: 18,
            cursor: "pointer"
          }}>
            Guardar
          </button>
        </div>
      </form>
      <div style={{ marginTop: 50, textAlign: "center" }}>
        <button onClick={() => setShowHistorial(true)} style={{
          background: "#53a8b6",
          color: "white",
          border: "none",
          borderRadius: 8,
          padding: "10px 24px",
          fontSize: 18,
          cursor: "pointer"
        }}>
          Ver historial de evaluaciones
        </button>
      </div>
      {showHistorial && (
        <div className="historial-panel" style={{
          position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
          background: "rgba(0,0,0,0.7)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{
            background: "#203239", color: "white", borderRadius: 16, padding: 32,
            maxHeight: "90vh", overflowY: "auto", width: "90vw", maxWidth: 1100, position: "relative"
          }}>
            <button style={{
              position: "absolute", right: 18, top: 18, background: "#53a8b6", color: "#fff",
              border: "none", borderRadius: 16, padding: "4px 18px", fontSize: 18, cursor: "pointer"
            }}
              onClick={() => setShowHistorial(false)}>
              Cerrar
            </button>
            <h2 style={{ color: "#53a8b6" }}>Historial de evaluaciones</h2>
            {loadingHistorial ? (
              <div>Cargando...</div>
            ) : (
              Object.keys(historialEstructurado).length === 0 ?
                <div style={{ margin: 32 }}>No hay evaluaciones registradas.</div>
                : (
                  Object.entries(historialEstructurado).map(([nomina, datos]) => (
                    <div key={nomina} style={{ marginBottom: 32, borderBottom: "1px solid #36506e", paddingBottom: 20 }}>
                      <h3 style={{ color: "#6edcd9" }}>
                        {datos.nombre} (Nómina: {nomina}) {datos.puesto && <span> - {datos.puesto}</span>}
                      </h3>
                      {/* Temas contestados */}
                      {Object.keys(datos.temas).map(tema => (
                        <div key={tema} style={{ marginBottom: 18, background: "#2c4251", borderRadius: 8, padding: 10 }}>
                          <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
                            <span style={{ fontWeight: "bold", fontSize: 17, color: "#ffb300" }}>{tema}</span>

                            <button onClick={() => eliminarEvaluacion(nomina, tema)} style={{
                              marginLeft: 20, background: "#e57373", color: "white",
                              border: "none", borderRadius: 6, padding: "2px 12px", cursor: "pointer"
                            }}>
                              Eliminar
                            </button>

                            <button onClick={() => actualizarEvaluacion(nomina, tema, historialEstructurado)} style={{
                              marginLeft: 10, background: "#53a8b6", color: "white",
                              border: "none", borderRadius: 6, padding: "2px 12px", cursor: "pointer"
                            }}>
                              Actualizar
                            </button>

                          </div>
                          <table className="table table-striped" style={{ width: "100%", background: "#2c4251", color: "white" }}>
                            <thead>
                              <tr>
                                <th>Subtema</th>
                                <th>DNC-C/CH</th>
                                <th>Fecha capacitación</th>
                                <th>Comentario</th>
                                <th>Competencia</th>
                              </tr>
                            </thead>
                            <tbody>
                              {datos.temas[tema].subtemas.map((sub, idx) => (
                                <tr key={idx}>
                                  <td>{sub.subtema}</td>
                                  <td>{sub.calificado ? "Sí" : "No"}</td>
                                  <td>{sub.fecha_capacitacion ? sub.fecha_capacitacion.substring(0, 10) : ""}</td>
                                  <td>{sub.comentario || ""}</td>
                                  <td>{sub.competencia || ""}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ))}

                      {(() => {
                        const temasContestados = Object.keys(datos.temas);
                        const temasNo = obtenerTemasNoContestados(
                          (temasProp || temasDefault).map(t => t.nombre),
                          temasContestados
                        );
                        return temasNo.length > 0 ? (
                          <div style={{ marginTop: 8, marginBottom: 18 }}>
                            <div style={{ fontWeight: "bold", color: "#e57373", marginBottom: 4 }}>
                              Temas pendientes de capacitacion:
                              <button
                                className="btn-tabla"
                                onClick={refreshCapacitacionesRegistradas}
                                type="button"
                                style={{ marginBottom: 12, background: "#1976d2", color: "#fff"
                                  
                                 }}
                              >
                                ⟳
                              </button>
                            </div>
                            <table className="tabla-programacion-cap">
                              <thead>
                                <tr>
                                  <th>Tema pendiente</th>
                                  <th>Fecha programada</th>
                                  <th>Instructor</th>
                                  <th></th>
                                </tr>
                              </thead>
                              <tbody>
                                {temasNo.map(t => {
                                  const registro = capacitacionesRegistradas.find(
                                    r => r.tema.trim().toUpperCase() === t.trim().toUpperCase()
                                  );
                                  return (
                                    <tr key={t}>
                                      <td>{t}</td>
                                      <td>
                                        <input
                                          type="date"
                                          value={capacitacionesProgramadas?.[t]?.fecha || ""}
                                          onChange={e => handleProgramacionChange(t, "fecha", e.target.value)}
                                          className="input-tabla"
                                        />
                                        {registro?.fecha_programada && (
                                          <span
                                            style={{
                                              display: "block",
                                              marginTop: 5,
                                              color: "#ffb300",
                                              background: "#23394d",
                                              borderRadius: 5,
                                              padding: "1px 8px",
                                              fontSize: 13
                                            }}
                                          >
                                            <b>Registrado:</b> {registro.fecha_programada.substring(0, 10)}
                                          </span>
                                        )}
                                      </td>
                                      <td>
                                        <input
                                          type="text"
                                          value={capacitacionesProgramadas?.[t]?.instructor || ""}
                                          onChange={e => handleProgramacionChange(t, "instructor", e.target.value)}
                                          className="input-tabla"
                                          placeholder="Instructor"
                                        />
                                        {registro?.instructor && (
                                          <span
                                            style={{
                                              display: "block",
                                              marginTop: 5,
                                              color: "#ffb300",
                                              background: "#23394d",
                                              borderRadius: 5,
                                              padding: "1px 8px",
                                              fontSize: 13
                                            }}
                                          >
                                            <b>Registrado:</b> {registro.instructor}
                                          </span>
                                        )}
                                      </td>
                                      <td>
                                        <button
                                          className="btn-tabla"
                                          onClick={() => eliminarProgramacion(t)}
                                          type="button"
                                        >
                                          Eliminar
                                        </button>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                            <button
                              className="btn-tabla"
                              onClick={guardarTodasLasCapacitaciones}
                              type="button"
                            >
                              Guardar todas las capacitaciones pendientes
                            </button>
                          </div>
                        ) : null;
                      })()}
                    </div>
                  ))
                )
            )}
          </div>
        </div>
      )}
    </div>
  );
}