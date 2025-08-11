import { useState, useEffect } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2'
import * as XLSX from 'xlsx';
import { useNavigate } from "react-router-dom";
import AuditoresPanelProce from "./AuditoresPanelProce";

function AuditoresProceso() {
  const [nomina, setNomina] = useState("");
  const [nombre, setNombre] = useState("");
  const [certificado, setCertificado] = useState("");
  const [estandar, setEstandar] = useState("");
  const [principios, setPrincipios] = useState("");
  const [enfoque, setEnfoque] = useState("");
  const [pensamiento, setPensamiento] = useState("");
  const [metrologia, setMetrologia] = useState("");
  const [csrs, setCSRs] = useState("");
  const [fma, setFMA] = useState("");
  const [inspeccion, setInspeccion] = useState("");
  const [ensamble, setEnsamble] = useState("");
  const [tuerca, setTuerca] = useState("");
  const [co2, setCO2] = useState("");
  const [trf, setTRF] = useState("");
  const [tdm, setTDM] = useState("");
  const [prg, setPRG] = useState("");
  const [especiales, setEspeciales] = useState("");
  const [editar, setEditar] = useState(false);
  const [empleadosList, setEmpleados] = useState([]);
  const [search, setSearch] = useState("");
  const [empleadoCapPanel, setEmpleadoCapPanel] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    getEmpleados();
  }, []);

  const getEmpleados = () => {
    axios.get("http://localhost:3001/proceso")
      .then((response) => setEmpleados(response.data))
      .catch(err => console.error("Error al traer empleados:", err));
  };

 const exportToExcel = () => {
    const dataParaExportar = empleadosList
      .filter(val => (
        val.nomina?.toString().toLowerCase().includes(search.toLowerCase()) ||
        val.nombre?.toLowerCase().includes(search.toLowerCase())
      ))
      .map(emp => ({
        "Nómina": emp.nomina,
        "Nombre": emp.nombre,
        "Certificado": emp.certificado,
        "IATF 16949": emp.iatf,
        "ISO 19011": emp.iso19011,
        "Enfoque basado en procesos": emp.procesos,
        "Pensamiento basado en riesgos": emp.riesgos,
        "Metrologia Basica": emp.metrologia,
        "CSRs (Manuales de cliente)": emp.csrs,
        "FMA & VDA PC": emp.fma,
        "Proceso de inspeccion": emp.inspeccion,
        "Proceso de ensamble de punto": emp.ensamble,
        "Proceso de ensamble de tuerca manual/alimentador": emp.tuerca,
        "Proceso de CO2": emp.co2,
        "Proceso de TRF": emp.trf,
        "Proceso de TDM": emp.tdm,
        "Proceso de PRG": emp.prg,
        "Caracteristicas especiales": emp.especiales
      }));
    const worksheet = XLSX.utils.json_to_sheet(dataParaExportar);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Auditores");
    XLSX.writeFile(workbook, 'Registro_AuditoresProceso.xlsx');
  };

  const add = () => {
    axios.post("http://localhost:3001/proceso/create", {
      nomina, nombre, certificado, estandar, principios, enfoque, pensamiento,
      metrologia, csrs, fma, inspeccion, ensamble, tuerca, co2, trf, tdm, prg, especiales
    }).then(() => {
      getEmpleados();
      limpiarCampos();
      setEditar(false);
      Swal.fire({
        title: "Registro existoso",
        html: `El empleado con nomina <strong>${nomina}</strong> fue agregado con exito`,
        icon: "success",
        timer: 3000
      });
    });
  };

  const update = () => {
    axios.put("http://localhost:3001/proceso/update", {
      nomina, nombre, certificado, estandar, principios, enfoque, pensamiento,
      metrologia, csrs, fma, inspeccion, ensamble, tuerca, co2, trf, tdm, prg, especiales
    }).then(() => {
      getEmpleados();
      limpiarCampos();
      setEditar(false);
      Swal.fire({
        title: "Actualizacion exitosa",
        html: `El empleado con nomina <strong>${nomina}</strong> fue actualizado con exito`,
        icon: "success",
        timer: 2000
      });
    });
  };

  const deleteEmple = (val) => {
    Swal.fire({
      title: "¿Estás seguro?",
      html: `¿Deseas eliminar al empleado con nómina <strong>${val.nomina}</strong>?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:3001/proceso/delete/${val.nomina}`)
          .then(() => {
            getEmpleados();
            limpiarCampos();
            setEditar(false);
            Swal.fire({
              title: "Eliminado",
              html: `El empleado con nómina <strong>${val.nomina}</strong> fue eliminado con éxito.`,
              icon: "success",
              showConfirmButton: false,
              timer: 2000
            });
          }).catch(function (error) {
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "No se logró eliminar el empleado!",
              footer: JSON.parse(JSON.stringify(error)).message === "Network Error" ? "Intente más tarde" : JSON.parse(JSON.stringify(error)).message
            });
          })
      }
    });
  };

  const limpiarCampos = () => {
    setNomina("");
    setNombre("");
    setCertificado("");
    setEstandar("");
    setPrincipios("");
    setEnfoque("");
    setPensamiento("");
    setMetrologia("");
    setCSRs("");
    setFMA("");
    setInspeccion("");
    setEnsamble("");
    setTuerca("");
    setCO2("");
    setTRF("");
    setTDM("");
    setPRG("");
    setEspeciales("");
    setEditar(false);
  };

  const editarEmpleado = (val) => {
    setEditar(true);
    setNomina(val.nomina);
    setNombre(val.nombre);
    setCertificado(val.certificado);
    setEstandar(val.iatf);
    setPrincipios(val.iso19011);
    setEnfoque(val.procesos);
    setPensamiento(val.riesgos);
    setMetrologia(val.metrologia);
    setCSRs(val.csrs);
    setFMA(val.fma);
    setInspeccion(val.inspeccion);
    setEnsamble(val.ensamble);
    setTuerca(val.tuerca);
    setCO2(val.co2);
    setTRF(val.trf);
    setTDM(val.tdm);
    setPRG(val.prg);
    setEspeciales(val.especiales);
  };

  return (
    <div className="container">
      
      <div className="card text-center">
        <div className="card-header">Auditores de Proceso</div>
 <div className="card-body">
          
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Nomina</span>
            <input type="number"
              onChange={(e) => setNomina(e.target.value)}
              value={nomina}
              className="form-control" placeholder="Ingresa nomina" aria-label="Nomina" aria-describedby="basic-addon1"/>
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Nombre</span>
            <input type="text"
              onChange={(e) => setNombre(e.target.value)}
              value={nombre}
              className="form-control" placeholder="Agrega un Nombre" aria-label="Username" aria-describedby="basic-addon1"/>
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Certificados</span>
            <input type="text"
              onChange={(e) => setCertificado(e.target.value)}
              value={certificado}
              className="form-control" placeholder="Certificados" aria-label="Username" aria-describedby="basic-addon1"/>
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Estandar IATF 1694:2016</span>
            <input type="text"
              onChange={(e) => setEstandar(e.target.value)}
              value={estandar}
              className="form-control" placeholder="Agrega fecha" aria-label="Username" aria-describedby="basic-addon1"/>
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Principios de auditorias y metodos (ISO 19011:2018 AI)</span>
            <input type="text"
              onChange={(e) => setPrincipios(e.target.value)}
              value={principios}
              className="form-control" placeholder="Agrega fecha" aria-label="Username" aria-describedby="basic-addon1"/>
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Enfoque basado en procesos</span>
            <input type="text"
              onChange={(e) => setEnfoque(e.target.value)}
              value={enfoque}
              className="form-control" placeholder="Agrega fecha" aria-label="Username" aria-describedby="basic-addon1"/>
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Pensamiento basado en riesgos</span>
            <input type="text"
              onChange={(e) => setPensamiento(e.target.value)}
              value={pensamiento}
              className="form-control" placeholder="Agrega fecha" aria-label="Pensamiento" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Metrologia Basica</span>
            <input type="text"
              onChange={(e) => setMetrologia(e.target.value)}
              value={metrologia}
              className="form-control" placeholder="Agrega fecha" aria-label="Metrologia" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">CSRs (Manuales de cliente)</span>
            <input type="text"
              onChange={(e) => setCSRs(e.target.value)}
              value={csrs}
              className="form-control" placeholder="Agrega fecha" aria-label="CSRs" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">FMA & VDA PC</span>
            <input type="text"
              onChange={(e) => setFMA(e.target.value)}
              value={fma}
              className="form-control" placeholder="Agrega fecha" aria-label="FMA" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Proceso de inspeccion</span>
            <input type="text"
              onChange={(e) => setInspeccion(e.target.value)}
              value={inspeccion}
              className="form-control" placeholder="Agrega fecha" aria-label="Inspeccion" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Proceso de ensamble de punto</span>
            <input type="text"
              onChange={(e) => setEnsamble(e.target.value)}
              value={ensamble}
              className="form-control" placeholder="Agrega fecha" aria-label="Ensamble" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Proceso de ensabl de Tuerca manual/alimentador</span>
            <input type="text"
              onChange={(e) => setTuerca(e.target.value)}
              value={tuerca}
              className="form-control" placeholder="Agrega fecha" aria-label="Tuerca" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Proceso de CO2</span>
            <input type="text"
              onChange={(e) => setCO2(e.target.value)}
              value={co2}
              className="form-control" placeholder="Agrega fecha" aria-label="CO2" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Proceso de TRF</span>
            <input type="text"
              onChange={(e) => setTRF(e.target.value)}
              value={trf}
              className="form-control" placeholder="Agrega fecha" aria-label="TRF" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Proceso de TDM</span>
            <input type="text"
              onChange={(e) => setTDM(e.target.value)}
              value={tdm}
              className="form-control" placeholder="Agrega fecha" aria-label="TDM" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Proceso de PRG</span>
            <input type="text"
              onChange={(e) => setPRG(e.target.value)}
              value={prg}
              className="form-control" placeholder="Agrega fecha" aria-label="PRG" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Carcateristicas EspeciLes</span>
            <input type="text"
              onChange={(e) => setEspeciales(e.target.value)}
              value={especiales}
              className="form-control" placeholder="Agrega fecha" aria-label="Especiales" aria-describedby="basic-addon1" />
          </div>
        </div>        <div className="card-footer text-muted">
          {editar ?
            <div>
              <button className='btn btn-warning m-2' onClick={update}>Actualizar</button>
              <button className='btn btn-info m-2' onClick={() => { limpiarCampos(); setEditar(false) }}>Cancelar</button>
            </div>
            : <button className="btn btn-success" onClick={add}>Registrar</button>
          }
        </div>
      </div>
      <div className="input-group mb-3">
        <span className="input-group-text" id="basic-addon1">Buscar nómina o nombre</span>
        <input
          type="text"
          className="form-control"
          placeholder="Buscar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Buscar nómina"
          aria-describedby="basic-addon1"
        />
      </div>
      {/* BOTONES DE NAVEGACIÓN Y EXPORTACIÓN */}
      <div className="d-flex justify-content-end mb-3 flex-wrap" style={{gap: "0.5rem"}}>
        <button className="btn btn-secondary" onClick={() => navigate("/")}>Auditores SGC</button>
        <button className="btn btn-secondary" onClick={() => navigate("/segunda-parte")}>Auditores Segunda Parte</button>
        <button className="btn btn-secondary" onClick={() => navigate("/producto")}>Auditores Producto</button>
        <button className="btn btn-outline-success" onClick={exportToExcel}>Descargar Excel</button>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th scope="col">Nómina</th>
              <th scope="col">Nombre</th>
              <th scope="col">Certificados</th>
              <th scope="col">Capacitaciones</th>
              <th scope="col">Estandar IATF 1694:2016</th>
              <th scope="col">Principios de auditorias y métodos (ISO 19011:2018 AI)</th>
              <th scope="col">Enfoque basado en procesos</th>
              <th scope="col">Pensamiento basado en riesgos</th>
              <th scope="col">Metrologia Basica</th>
              <th scope="col">CSRs (Manuales de cliente)</th>
              <th scope="col">FMA & VDA PC</th>
              <th scope="col">Proceso de inspeccion</th>
              <th scope="col">Proceso de ensamble de punto</th>
              <th scope="col">Proceso de ensamble de tuerca manual/alimentador</th>
              <th scope="col">Proceso de CO2</th>
              <th scope="col">Proceso de TRF</th>
              <th scope="col">Proceso de TDM</th>
              <th scope="col">Proceso de PRG</th>
              <th scope="col">Caracteristicas especiales</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {empleadosList
              .filter((val) =>
                val.nomina?.toString().toLowerCase().includes(search.toLowerCase()) ||
                val.nombre?.toLowerCase().includes(search.toLowerCase())
              )
              .map((val) => (
                <tr key={val.nomina}>
                  <td>{val.nomina}</td>
                  <td>{val.nombre}</td>
                  <td>{val.certificado}</td>
                  {/* Botón de capacitaciones después de certificados */}
                  <td>
                    <button
                      className="btn btn-outline-warning btn-sm"
                      onClick={() => setEmpleadoCapPanel(val)}>
                      Ver capacitaciones
                    </button>
                  </td>
                  <td>{val.iatf}</td>
                  <td>{val.iso19011}</td>
                  <td>{val.procesos}</td>
                  <td>{val.riesgos}</td>
                  <td>{val.metrologia}</td>
                  <td>{val.csrs}</td>
                  <td>{val.fma}</td>
                  <td>{val.inspeccion}</td>
                  <td>{val.ensamble}</td>
                  <td>{val.tuerca}</td>
                  <td>{val.co2}</td>
                  <td>{val.trf}</td>
                  <td>{val.tdm}</td>
                  <td>{val.prg}</td>
                  <td>{val.especiales}</td>
                  <td>
                    <div className="btn-group" role="group" aria-label="Basic example" style={{ gap: '0.5rem' }}>
                      <button type="button" className="btn btn-sm btn-primary" onClick={() => editarEmpleado(val)} style={{ minWidth: '80px' }}>Editar</button>
                      <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteEmple(val)} style={{ minWidth: '80px' }}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {/* Panel de capacitaciones */}
      {empleadoCapPanel && (
        <AuditoresPanelProce
          empleado={empleadoCapPanel}
          onClose={() => setEmpleadoCapPanel(null)}
        />
      )}
    </div>
  );
}

export default AuditoresProceso;