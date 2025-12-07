import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import './App.css';
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2'
import * as XLSX from 'xlsx';
import AuditoresSegundaParte from "./components/AuditoresSegundaParte.jsx";
import AuditoresProducto from "./components/AuditoresProducto.jsx";
import AuditoresProceso from "./components/AuditoresProceso.jsx";
import CapacitacionesPanel from "./CapacitacionesPanel";
import InventarioRollos from "./components/InventarioRollos.jsx";
import PrivateInventoryRoute from "./PrivateInventoryRoute";
import LoginInventario from "./components/LoginInventario";
import SeguimientoRollo from "./components/SeguimientoRollo.jsx";
import Inicio from "./componentC/inicio.jsx";
import MarcoView from "./componentC/marco.jsx";
import JoseView from "./componentC/jose.jsx";
import EulaliaView from "./componentC/eulalia.jsx";
import IsabelView from "./componentC/isabel.jsx";
import AlanView from "./componentC/alan.jsx";
import JuanView from "./componentC/juan.jsx";
import SarabiaView from "./componentC/sarabia.jsx";
import WendyView from "./componentC/wendy.jsx";
import BernalView from "./componentC/bernal.jsx";
import FernandoView from "./componentC/fernando.jsx";
import RocioView from "./componentC/rocio.jsx";
import NoeView from "./componentC/noe.jsx";
import MariaView from "./componentC/maria.jsx";
import BeatrizView from "./componentC/beatriz.jsx";

function Home({
  nomina, setNomina,
  nombre, setNombre,
  certificado, setCertificado,
  estandar, setEstandar,
  principios, setPrincipios,
  enfoque, setEnfoque,
  pensamiento, setPensamiento,
  anpqp, setANPQP,
  npqp, setNPQP,
  csrs, setCSRs,
  requisitos, setRequisitos,
  apqp, setAPQP,
  ppap, setPPAP,
  fma, setFMA,
  spc, setSPC,
  msa, setMSA,
  reglas, setReglas,
  auditor, setAuditor,
  editar, setEditar,
  empleadosList, setEmpleados,
  empleados, setEmployee,
  search, setSearch,
  add, update, deleteEmple, limpiarCampos,
  editarEmpleado, exportToExcel
}) {
  const navigate = useNavigate();
  const [empleadoCapPanel, setEmpleadoCapPanel] = useState(null);
  const handleClickInventario = () => {
    navigate("/login-inventario");
  };
  return (
    <div className="container ">
      <div className="card text-center">
        <div className="card-header">
          Auditores de SGC
        </div>
        <div className="card-body">

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Nomina</span>
            <input type="number"
              onChange={(e) => setNomina(e.target.value)}
              value={nomina}
              className="form-control" placeholder="Ingresa nomina" aria-label="Username" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Nombre</span>
            <input
              type="text"
              onChange={(e) => {
                const soloLetras = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
                setNombre(soloLetras);
              }}
              value={nombre}
              className="form-control"
              placeholder="Agrega un Nombre"
              aria-label="Username"
              aria-describedby="basic-addon1"
            />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Certificados</span>
            <input type="text"
              onChange={(e) => setCertificado(e.target.value)}
              value={certificado}
              className="form-control" placeholder="Agrega un Certificado" aria-label="Username" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Estandar IATF 1694:2016</span>
            <input type="text"
              onChange={(e) => setEstandar(e.target.value)}
              value={estandar}
              className="form-control" placeholder="Agrega especificaciones" aria-label="Username" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Principios de auditorias y metodos (ISO 19011:2018 AI)</span>
            <input type="text"
              onChange={(e) => setPrincipios(e.target.value)}
              value={principios}
              className="form-control" placeholder="Agrega especificaciones" aria-label="Username" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Enfoque basado en procesos</span>
            <input type="text"
              onChange={(e) => setEnfoque(e.target.value)}
              value={enfoque}
              className="form-control" placeholder="Agrega especificaciones" aria-label="Username" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Pensamiento basado en riesgos</span>
            <input type="text"
              onChange={(e) => setPensamiento(e.target.value)}
              value={pensamiento}
              className="form-control" placeholder="Agrega especificaciones" aria-label="Pensamiento" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">ANPQP 3.2</span>
            <input type="text"
              onChange={(e) => setANPQP(e.target.value)}
              value={anpqp}
              className="form-control" placeholder="Agrega especificaciones" aria-label="ANPQP" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">NPQP v1.0</span>
            <input type="text"
              onChange={(e) => setNPQP(e.target.value)}
              value={npqp}
              className="form-control" placeholder="Agrega especificaciones" aria-label="NPQP" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">CSRs (Manuales de cliente)</span>
            <input type="text"
              onChange={(e) => setCSRs(e.target.value)}
              value={csrs}
              className="form-control" placeholder="Agrega especificaciones" aria-label="CSRs" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Requisitos legales y reglamentarios</span>
            <input type="text"
              onChange={(e) => setRequisitos(e.target.value)}
              value={requisitos}
              className="form-control" placeholder="Agrega especificaciones" aria-label="Requisitos" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">APQP</span>
            <input type="text"
              onChange={(e) => setAPQP(e.target.value)}
              value={apqp}
              className="form-control" placeholder="Agrega especificaciones" aria-label="APQP" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">PPAP</span>
            <input type="text"
              onChange={(e) => setPPAP(e.target.value)}
              value={ppap}
              className="form-control" placeholder="Agrega especificaciones" aria-label="PPAP" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">FMA & VDA PC</span>
            <input type="text"
              onChange={(e) => setFMA(e.target.value)}
              value={fma}
              className="form-control" placeholder="Agrega especificaciones" aria-label="FMA" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">SPC</span>
            <input type="text"
              onChange={(e) => setSPC(e.target.value)}
              value={spc}
              className="form-control" placeholder="Agrega especificaciones" aria-label="SPC" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">MSA</span>
            <input type="text"
              onChange={(e) => setMSA(e.target.value)}
              value={msa}
              className="form-control" placeholder="Agrega especificaciones" aria-label="MSA" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Reglas IATF 6 edición</span>
            <input type="text"
              onChange={(e) => setReglas(e.target.value)}
              value={reglas}
              className="form-control" placeholder="Agrega especificaciones" aria-label="Reglas" aria-describedby="basic-addon1" />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Auditor líder</span>
            <input type="text"
              onChange={(e) => setAuditor(e.target.value)}
              value={auditor}
              className="form-control" placeholder="Agrega especificaciones" aria-label="Auditor" aria-describedby="basic-addon1" />
          </div>

        </div>
        <div className="card-footer text-muted">
          {
            editar ?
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
      <div className="d-flex justify-content-end mb-3">
        <button className="btn btn-outline-secondary btn-sm me-2" onClick={handleClickInventario}>Ir a Inventario</button>
        <button className="btn btn-outline-secondary me-2 " onClick={() => navigate('/inicio')}> Registro de Capacitaciones</button>
      </div>
      <div className="d-flex justify-content mb-3">
        <button className="btn btn-secondary me-2" onClick={() => navigate('/segunda-parte')}>Auditores Segunda Parte</button>
        <button className="btn btn-secondary me-2" onClick={() => navigate('/producto')}>Auditores Producto</button>
        <button className="btn btn-secondary me-2" onClick={() => navigate('/proceso')}>Auditores Proceso</button>
        <button className="btn btn-outline-success" onClick={exportToExcel}>Descargar Excel</button>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="table table-striped table-hover table-bordered">
          <thead className="table-dark " >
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
              <th scope="col">Requisitos legales y reglamentarios</th>
              <th scope="col">APQP</th>
              <th scope="col">PPAP</th>
              <th scope="col">FMA & VDA PC</th>
              <th scope="col">SPC</th>
              <th scope="col">MSA</th>
              <th scope="col">Reglas IATF 6ª edición</th>
              <th scope="col">Auditor líder</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {
              empleadosList
                .filter((val) => {
                  const term = search.toLowerCase();
                  return val.nomina?.toString().toLowerCase().includes(term) ||
                    val.nombre?.toLowerCase().includes(term);
                })
                .map((val, key) => {
                  return (
                    <tr key={val.nomina}>
                      <th>{val.nomina}</th>
                      <td>{val.nomina}</td>
                      <td>{val.nombre}</td>
                      <td>{val.certificado}</td>
                      <td>
                        <button
                          className="btn btn-outline-warning btn-sm"
                          onClick={() => setEmpleadoCapPanel(val)}>Ver capacitaciones</button>
                      </td>
                      <td>{val.iatf}</td>
                      <td>{val.iso19011}</td>
                      <td>{val.procesos}</td>
                      <td>{val.riesgos}</td>
                      <td>{val.anpqp}</td>
                      <td>{val.npqp}</td>
                      <td>{val.csrs}</td>
                      <td>{val.legales}</td>
                      <td>{val.apqp}</td>
                      <td>{val.ppap}</td>
                      <td>{val.fma}</td>
                      <td>{val.spc}</td>
                      <td>{val.msa}</td>
                      <td>{val.reglas}</td>
                      <td>{val.auditor}</td>
                      <td>
                        <div className="btn-group" role="group" aria-label="Basic example" style={{ gap: '0.5rem' }}>
                          <button type="button" className="btn btn-sm btn-primary" onClick={() => editarEmpleado(val)} style={{ minWidth: '80px' }}> Editar </button>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteEmple(val)} style={{ minWidth: '80px' }}> Eliminar</button>
                        </div>
                      </td>
                    </tr>
                  );
                })
            }
          </tbody>
        </table>
      </div>

      {empleadoCapPanel && (
        <CapacitacionesPanel
          empleado={empleadoCapPanel}
          onClose={() => setEmpleadoCapPanel(null)}
        />
      )}
    </div>
  );
}

function App() {
  const [nomina, setNomina] = useState("");
  const [nombre, setNombre] = useState("");
  const [certificado, setCertificado] = useState("");
  const [estandar, setEstandar] = useState("");
  const [principios, setPrincipios] = useState("");
  const [enfoque, setEnfoque] = useState("");
  const [pensamiento, setPensamiento] = useState("");
  const [anpqp, setANPQP] = useState("");
  const [npqp, setNPQP] = useState("");
  const [csrs, setCSRs] = useState("");
  const [requisitos, setRequisitos] = useState("");
  const [apqp, setAPQP] = useState("");
  const [ppap, setPPAP] = useState("");
  const [fma, setFMA] = useState("");
  const [spc, setSPC] = useState("");
  const [msa, setMSA] = useState("");
  const [reglas, setReglas] = useState("");
  const [auditor, setAuditor] = useState("");
  const [editar, setEditar] = useState(false);
  const [empleadosList, setEmpleados] = useState([]);
  const [empleados, setEmployee] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://192.168.137.34:3001/empleados")
      .then(res => setEmpleados(res.data))
      .catch(err => console.error("Error al traer empleados:", err));
  }, []);

  const exportToExcel = () => {
    const dataParaExportar = empleadosList
      .filter((val) => {
        const term = search.toLowerCase();
        return val.nomina?.toString().toLowerCase().includes(term) ||
          val.nombre?.toLowerCase().includes(term);
      })
      .map(emp => ({
        "Nómina": emp.nomina,
        "Nombre": emp.nombre,
        "Certificado": emp.certificado,
        "IATF 16949": emp.iatf,
        "ISO 19011": emp.iso19011,
        "Enfoque basado en procesos": emp.procesos,
        "Pensamiento basado en riesgos": emp.riesgos,
        "ANPQP 3.2": emp.anpqp,
        "NPQP v1.0": emp.npqp,
        "CSRs (Manuales de cliente)": emp.csrs,
        "Requisitos Legales y Reglamentarios": emp.legales,
        "APQP": emp.apqp,
        "PPAP": emp.ppap,
        "FMA & VDA PC": emp.fma,
        "SPC": emp.spc,
        "MSA": emp.msa,
        "Reglas IATF 6ª Edición": emp.reglas,
        "Auditor líder": emp.auditor
      }));
    const worksheet = XLSX.utils.json_to_sheet(dataParaExportar);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Auditores");
    XLSX.writeFile(workbook, 'Registro_AuditoresSGC.xlsx');
  };

  const add = () => {
    axios.post("http://192.168.137.34:3001/empleados/create", {
      nomina: nomina,
      nombre: nombre,
      certificado: certificado,
      estandar: estandar,
      principios: principios,
      enfoque: enfoque,
      pensamiento: pensamiento,
      anpqp: anpqp,
      npqp: npqp,
      csrs: csrs,
      requisitos: requisitos,
      apqp: apqp,
      ppap: ppap,
      fma: fma,
      spc: spc,
      msa: msa,
      reglas: reglas,
      auditor: auditor
    }).then(() => {
      getEmpleados();
      limpiarCampos();
      setEditar(false);
      Swal.fire({
        title: "Registro existoso",
        html: "El empleado con nomina <strong>" + nomina + "</strong> fue agregado con exito",
        icon: "success",
        timer: 3000
      })
    });
  }

  const update = () => {
    axios.put("http://192.168.137.34:3001/empleados/update", {
      nomina: nomina,
      nombre: nombre,
      certificado: certificado,
      estandar: estandar,
      principios: principios,
      enfoque: enfoque,
      pensamiento: pensamiento,
      anpqp: anpqp,
      npqp: npqp,
      csrs: csrs,
      requisitos: requisitos,
      apqp: apqp,
      ppap: ppap,
      fma: fma,
      spc: spc,
      msa: msa,
      reglas: reglas,
      auditor: auditor
    }).then(() => {
      getEmpleados();
      limpiarCampos();
      setEditar(false);
      Swal.fire({
        title: "Actualizacion exitosa",
        html: "El empleado con nomina <strong>" + nomina + "</strong> fue actualizado con exito",
        icon: "success",
        timer: 2000
      })
    });
  }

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
        axios.delete(`http://192.168.137.34:3001/empleados/delete/${val.nomina}`)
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
              text: "No se logro eliminar el empleado!",
              footer: JSON.parse(JSON.stringify(error)).message === "Network Error" ? "Intente mas tarde" : JSON.parse(JSON.stringify(error)).message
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
    setANPQP("");
    setNPQP("");
    setCSRs("");
    setRequisitos("");
    setAPQP("");
    setPPAP("");
    setFMA("");
    setSPC("");
    setMSA("");
    setReglas("");
    setAuditor("");
    setEditar(false)
  }

  const editarEmpleado = (val) => {
    setEditar(true);
    setNomina(val.nomina);
    setNombre(val.nombre);
    setCertificado("");
    setEstandar(val.iatf);
    setPrincipios(val.iso19011);
    setEnfoque(val.procesos);
    setPensamiento(val.riesgos);
    setANPQP(val.anpqp);
    setNPQP(val.npqp);
    setCSRs(val.csrs);
    setRequisitos(val.legales);
    setAPQP(val.apqp);
    setPPAP(val.ppap);
    setFMA(val.fma);
    setSPC(val.spc);
    setMSA(val.msa);
    setReglas(val.reglas);
    setAuditor(val.auditor);
  }

  const getEmpleados = () => {
    axios.get("http://192.168.137.34:3001/empleados").then((response) => {
      setEmpleados(response.data);
    })
  }

  useEffect(() => { getEmpleados(); }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              nomina={nomina} setNomina={setNomina}
              nombre={nombre} setNombre={setNombre}
              certificado={certificado} setCertificado={setCertificado}
              estandar={estandar} setEstandar={setEstandar}
              principios={principios} setPrincipios={setPrincipios}
              enfoque={enfoque} setEnfoque={setEnfoque}
              pensamiento={pensamiento} setPensamiento={setPensamiento}
              anpqp={anpqp} setANPQP={setANPQP}
              npqp={npqp} setNPQP={setNPQP}
              csrs={csrs} setCSRs={setCSRs}
              requisitos={requisitos} setRequisitos={setRequisitos}
              apqp={apqp} setAPQP={setAPQP}
              ppap={ppap} setPPAP={setPPAP}
              fma={fma} setFMA={setFMA}
              spc={spc} setSPC={setSPC}
              msa={msa} setMSA={setMSA}
              reglas={reglas} setReglas={setReglas}
              auditor={auditor} setAuditor={setAuditor}
              editar={editar} setEditar={setEditar}
              empleadosList={empleadosList} setEmpleados={setEmpleados}
              empleados={empleados} setEmployee={setEmployee}
              search={search} setSearch={setSearch}
              add={add} update={update} deleteEmple={deleteEmple}
              limpiarCampos={limpiarCampos} editarEmpleado={editarEmpleado}
              exportToExcel={exportToExcel} />
          } />

        <Route path="/segunda-parte" element={<AuditoresSegundaParte />} />
        <Route path="/producto" element={<AuditoresProducto />} />
        <Route path="/proceso" element={<AuditoresProceso />} />
        <Route path="/login-inventario" element={<LoginInventario />} />
        <Route path="/inventario" element={<InventarioRollos />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/rollos" element={
          <PrivateInventoryRoute>
            <InventarioRollos />
          </PrivateInventoryRoute>
        } />
        <Route path="/seguimiento/:id" element={<SeguimientoRollo />} />
        <Route path="/marco" element={<MarcoView />} />
        <Route path="/jose" element={<JoseView />} />
        <Route path="/eulalia" element={<EulaliaView />} />
        <Route path="/isabel" element={<IsabelView />} />
        <Route path="/alan" element={<AlanView />} />
        <Route path="/juan" element={<JuanView />} />
        <Route path="/sarabia" element={<SarabiaView />} />
        <Route path="/wendy" element={<WendyView />} />
        <Route path="/bernal" element={<BernalView />} />
        <Route path="/fernando" element={<FernandoView />} />
        <Route path="/rocio" element={<RocioView />} />
        <Route path="/noe" element={<NoeView />} />
        <Route path="/maria" element={<MariaView />} />
        <Route path="/beatriz" element={<BeatrizView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;