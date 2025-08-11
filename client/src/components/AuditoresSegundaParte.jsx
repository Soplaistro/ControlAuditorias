import { useState, useEffect } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2'
import * as XLSX from 'xlsx';
import { useNavigate } from "react-router-dom";
import AuditoresPanelSeg from "./AuditoresPanelSeg";

function AuditoresSegundaParte() {
  const [nomina, setNomina] = useState("");
  const [nombre, setNombre] = useState("");
  const [certificado, setCertificado] = useState("");
  const [capacitaciones, setCapacitaciones] = useState("");
  const [estandar, setEstandar] = useState("");
  const [principios, setPrincipios] = useState("");
  const [enfoque, setEnfoque] = useState("");
  const [pensamiento, setPensamiento] = useState("");
  const [anpqp, setANPQP] = useState("");
  const [npqp, setNPQP] = useState("");
  const [csrs, setCSRs] = useState("");
  const [apqp, setAPQP] = useState("");
  const [ppap, setPPAP] = useState("");
  const [fma, setFMA] = useState("");
  const [spc, setSPC] = useState("");
  const [msa, setMSA] = useState("");
  const [sliter, setSliter] = useState("");
  const [tornilleria, setTornilleria] = useState("");
  const [editar, setEditar] = useState(false);
  const [empleadosList, setEmpleados] = useState([]);
  const [search, setSearch] = useState("");
  const [empleadoCapPanel, setEmpleadoCapPanel] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getEmpleados();
  }, []);

  const getEmpleados = () => {
    axios.get("http://localhost:3001/auditores-segunda")
      .then((response) => setEmpleados(response.data))
      .catch(err => console.error("Error al traer empleados:", err));
  };

  const exportToExcel = () => {
    const dataParaExportar = empleadosList.map(emp => ({
      "Nómina": emp.nomina,
      "Nombre": emp.nombre,
      "Certificado": emp.certificado,
      "Capacitaciones": emp.capacitaciones || "",
      "IATF 16949": emp.iatf,
      "ISO 19011": emp.iso19011,
      "Enfoque basado en procesos": emp.procesos,
      "Pensamiento basado en riesgos": emp.riesgos,
      "ANPQP 3.2": emp.anpqp,
      "NPQP v1.0": emp.npqp,
      "CSRs (Manuales de cliente)": emp.csrs,
      "APQP": emp.apqp,
      "PPAP": emp.ppap,
      "FMA & VDA PC": emp.fma,
      "SPC": emp.spc,
      "MSA": emp.msa,
      "Proceso de sliter": emp.sliter,
      "Proceso de recibo, identificacion y embarque de tornilleria": emp.tornilleria
    }));
    const worksheet = XLSX.utils.json_to_sheet(dataParaExportar);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Auditores");
    XLSX.writeFile(workbook, 'Registro_AuditoresSegundaParte.xlsx');
  };

  const add = () => {
    axios.post("http://localhost:3001/auditores-segunda/create", {
      nomina, nombre, certificado, capacitaciones, estandar, principios, enfoque, pensamiento,
      anpqp, npqp, csrs, apqp, ppap, fma, spc, msa, sliter, tornilleria
    }).then(() => {
      getEmpleados();
      limpiarCampos();
      setEditar(false);
      Swal.fire({
        title: "Registro existoso",
        html: "El empleado con nomina <strong>" + nomina + "</strong> fue agregado con exito",
        icon: "success",
        timer: 3000
      });
    });
  };

  const update = () => {
    axios.put("http://localhost:3001/auditores-segunda/update", {
      nomina, nombre, certificado, capacitaciones, estandar, principios, enfoque, pensamiento,
      anpqp, npqp, csrs, apqp, ppap, fma, spc, msa, sliter, tornilleria
    }).then(() => {
      getEmpleados();
      limpiarCampos();
      setEditar(false);
      Swal.fire({
        title: "Actualizacion exitosa",
        html: "El empleado con nomina <strong>" + nomina + "</strong> fue actualizado con exito",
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
        axios.delete(`http://localhost:3001/auditores-segunda/delete/${val.nomina}`)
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
          }).catch(function(error){
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "No se logro eliminar el empleado!",
              footer: JSON.parse(JSON.stringify(error)).message === "Network Error" ? "Intente mas tarde" : JSON.parse(JSON.stringify(error)).message
            });
          });
      }
    });
  };

  const limpiarCampos = () => {
    setNomina("");
    setNombre("");
    setCertificado("");
    setCapacitaciones("");
    setEstandar("");
    setPrincipios("");
    setEnfoque("");
    setPensamiento("");
    setANPQP("");
    setNPQP("");
    setCSRs("");
    setAPQP("");
    setPPAP("");
    setFMA("");
    setSPC("");
    setMSA("");
    setSliter("");
    setTornilleria("");
    setEditar(false);
  };

  const editarEmpleado = (val) => {
    setEditar(true);
    setNomina(val.nomina);
    setNombre(val.nombre);
    setCertificado(val.certificado);
    setCapacitaciones(val.capacitaciones || "");
    setEstandar(val.iatf);
    setPrincipios(val.iso19011);
    setEnfoque(val.procesos);
    setPensamiento(val.riesgos);
    setANPQP(val.anpqp);
    setNPQP(val.npqp);
    setCSRs(val.csrs);
    setAPQP(val.apqp);
    setPPAP(val.ppap);
    setFMA(val.fma);
    setSPC(val.spc);
    setMSA(val.msa);
    setSliter(val.sliter);
    setTornilleria(val.tornilleria);
  };

  return (
    <div className="container">

      <div className="card text-center">
        <div className="card-header">
          Auditores de Segunda Parte
        </div>
        <div className="card-body">
          {/* ...Inputs aquí igual que antes... */}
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
              className="form-control" placeholder="Agrega un Nombre" aria-label="Nombre" aria-describedby="basic-addon1"/>
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Certificados</span>
            <input type="text"
              onChange={(e) => setCertificado(e.target.value)}
              value={certificado}
              className="form-control" placeholder="Certificados" aria-label="Certificados" aria-describedby="basic-addon1"/>
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Capacitaciones</span>
            <input type="text"
              onChange={(e) => setCapacitaciones(e.target.value)}
              value={capacitaciones}
              className="form-control" placeholder="Capacitaciones" aria-label="Capacitaciones" aria-describedby="basic-addon1"/>
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Estandar IATF 1694:2016</span>
            <input type="text"
              onChange={(e) => setEstandar(e.target.value)}
              value={estandar}
              className="form-control" placeholder="Agrega fecha" aria-label="Estandar" aria-describedby="basic-addon1"/>
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Principios de auditorias y metodos (ISO 19011:2018 AI)</span>
            <input type="text"
              onChange={(e) => setPrincipios(e.target.value)}
              value={principios}
              className="form-control" placeholder="Agrega fecha" aria-label="Principios" aria-describedby="basic-addon1"/>
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Enfoque basado en procesos</span>
            <input type="text"
              onChange={(e) => setEnfoque(e.target.value)}
              value={enfoque}
              className="form-control" placeholder="Agrega fecha" aria-label="Enfoque" aria-describedby="basic-addon1"/>
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Pensamiento basado en riesgos</span>
            <input type="text"
              onChange={(e) => setPensamiento(e.target.value)}
              value={pensamiento}
              className="form-control" placeholder="Agrega fecha" aria-label="Pensamiento" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">ANPQP 3.2</span>
            <input type="text"
              onChange={(e) => setANPQP(e.target.value)}
              value={anpqp}
              className="form-control" placeholder="Agrega fecha" aria-label="ANPQP" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">NPQP v1.0</span>
            <input type="text"
              onChange={(e) => setNPQP(e.target.value)}
              value={npqp}
              className="form-control" placeholder="Agrega fecha" aria-label="NPQP" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">CSRs (Manuales de cliente)</span>
            <input type="text"
              onChange={(e) => setCSRs(e.target.value)}
              value={csrs}
              className="form-control" placeholder="Agrega fecha" aria-label="CSRs" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">APQP</span>
            <input type="text"
              onChange={(e) => setAPQP(e.target.value)}
              value={apqp}
              className="form-control" placeholder="Agrega fecha" aria-label="APQP" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">PPAP</span>
            <input type="text"
              onChange={(e) => setPPAP(e.target.value)}
              value={ppap}
              className="form-control" placeholder="Agrega fecha" aria-label="PPAP" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">FMA & VDA PC</span>
            <input type="text"
              onChange={(e) => setFMA(e.target.value)}
              value={fma}
              className="form-control" placeholder="Agrega fecha" aria-label="FMA" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">SPC</span>
            <input type="text"
              onChange={(e) => setSPC(e.target.value)}
              value={spc}
              className="form-control" placeholder="Agrega fecha" aria-label="SPC" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">MSA</span>
            <input type="text"
              onChange={(e) => setMSA(e.target.value)}
              value={msa}
              className="form-control" placeholder="Agrega fecha" aria-label="MSA" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">PROCESO DE SLITER</span>
            <input type="text"
              onChange={(e) => setSliter(e.target.value)}
              value={sliter}
              className="form-control" placeholder="Agrega fecha" aria-label="Sliter" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">PROCESO DE RECIBO, IDENTIFICACION Y EMBARQUE DE TORNILLERIA</span>
            <input type="text"  
              onChange={(e) => setTornilleria(e.target.value)}
              value={tornilleria}
              className="form-control" placeholder="Agrega fecha" aria-label="Tornilleria" aria-describedby="basic-addon1" />
          </div>

        </div>
        <div className="card-footer text-muted">
          {
            editar ?
            <div>
              <button className='btn btn-warning m-2' onClick={update}>Actualizar</button> 
              <button className='btn btn-info m-2' onClick={() => {limpiarCampos(); setEditar(false)}}>Cancelar</button>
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
        {/* BOTONES DE NAVEGACIÓN */}
      <div className="d-flex justify-content-end mb-3 flex-wrap" style={{gap: "0.5rem"}}>
        <button className="btn btn-secondary" onClick={() => navigate("/")}>
          Auditores SGC
        </button>
        <button className="btn btn-secondary" onClick={() => navigate("/producto")}>
          Auditores Producto
        </button>
        <button className="btn btn-secondary" onClick={() => navigate("/proceso")}>
          Auditores Proceso
        </button>
        <button className="btn btn-outline-success" onClick={exportToExcel}>
          Descargar Excel
        </button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th scope="col">id</th>
              <th scope="col">Nómina</th>
              <th scope="col">Nombre</th>
              <th scope="col">Certificados</th>
              <th scope="col">Capacitaciones</th>
              <th scope="col">Estandar IATF 1694:2016</th>
              <th scope="col">Principios de auditorias y métodos (ISO 19011:2018 AI)</th>
              <th scope="col">Enfoque basado en procesos</th>
              <th scope="col">Pensamiento basado en riesgos</th>
              <th scope="col">ANPQP 3.2</th>
              <th scope="col">NPQP v1.0</th>
              <th scope="col">CSRs (Manuales de cliente)</th>
              <th scope="col">APQP</th>
              <th scope="col">PPAP</th>
              <th scope="col">FMA & VDA PC</th>
              <th scope="col">SPC</th>
              <th scope="col">MSA</th>
              <th scope="col">PROCESO DE SLITER</th>
              <th scope="col">PROCESO DE RECIBO, IDENTIFICACION Y EMBARQUE DE TORNILLERIA</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {
              empleadosList
                .filter((val) =>
                  val.nomina?.toString().toLowerCase().includes(search.toLowerCase()) ||
                  val.nombre?.toLowerCase().includes(search.toLowerCase())
                )
                .map((val) => (
                  <tr key={val.nomina}>
                    <th>{val.nomina}</th>
                    <td>{val.nomina}</td>
                    <td>{val.nombre}</td>
                    <td>{val.certificado}</td>
                    <td>
                      <button
                        className="btn btn-outline-warning btn-sm"
                        onClick={() => setEmpleadoCapPanel(val)}
                      >
                        Ver capacitaciones
                      </button>
                    </td>
                    <td>{val.iatf}</td>
                    <td>{val.iso19011}</td>
                    <td>{val.procesos}</td>
                    <td>{val.riesgos}</td>
                    <td>{val.anpqp}</td>
                    <td>{val.npqp}</td>
                    <td>{val.csrs}</td>
                    <td>{val.apqp}</td>
                    <td>{val.ppap}</td>
                    <td>{val.fma}</td>
                    <td>{val.spc}</td>
                    <td>{val.msa}</td>
                    <td>{val.sliter}</td>
                    <td>{val.tornilleria}</td>
                    <td>
                      <div className="btn-group" role="group" aria-label="Basic example" style={{ gap: '0.5rem' }}>
                        <button type="button" className="btn btn-sm btn-primary" onClick={() => editarEmpleado(val)} style={{ minWidth: '80px' }}> Editar </button>
                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteEmple(val)} style={{ minWidth: '80px' }}> Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))
            }
          </tbody>
        </table>
      </div>
      {/* Panel de capacitaciones */}
      {empleadoCapPanel && (
        <AuditoresPanelSeg
          empleado={empleadoCapPanel}
          onClose={() => setEmpleadoCapPanel(null)}
        />
      )}
    </div>
  );
}

export default AuditoresSegundaParte;