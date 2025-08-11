import { useState, useEffect } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2'
import * as XLSX from 'xlsx';
import { useNavigate } from "react-router-dom";
import AuditoresPanelProdu from "./AuditoresPanelProdu";

function AuditoresProducto() {
  const [nomina, setNomina] = useState("");
  const [nombre, setNombre] = useState("");
  const [certificado, setCertificado] = useState("");
  const [estandar, setEstandar] = useState("");
  const [principios, setPrincipios] = useState("");
  const [metrologia, setMetrologia] = useState("");
  const [mmc, setMMC] = useState("");
  const [normas, setNormas] = useState("");
  const [especiales, setEspeciales] = useState("");
  const [conforme, setConforme] = useState("");
  const [editar, setEditar] = useState(false);
  const [empleadosList, setEmpleados] = useState([]);
  const [search, setSearch] = useState("");
  const [empleadoCapPanel, setEmpleadoCapPanel] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    getEmpleados();
  }, []);

  const getEmpleados = () => {
    axios.get("http://localhost:3001/producto")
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
        "Metrología Básica": emp.metrologia,
        "Uso de MMC": emp.mmc,
        "Interpretacion de normas y dibujos": emp.normas,
        "Caracteristicas especiales": emp.especiales,
        "Control de producto no conforme": emp.conforme
      }));
    const worksheet = XLSX.utils.json_to_sheet(dataParaExportar);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Auditores");
    XLSX.writeFile(workbook, 'Registro_AuditoresProducto.xlsx');
  };

  const add = () => {
    axios.post("http://localhost:3001/producto/create", {
      nomina, nombre, certificado, estandar, principios, metrologia, mmc, normas, especiales, conforme
    }).then(() => {
      getEmpleados();
      limpiarCampos();
      setEditar(false);
      Swal.fire({
        title: "Registro exitoso",
        html: `El empleado con nomina <strong>${nomina}</strong> fue agregado con exito`,
        icon: "success",
        timer: 3000
      });
    });
  };

  const update = () => {
    axios.put("http://localhost:3001/producto/update", {
      nomina, nombre, certificado, estandar, principios, metrologia, mmc, normas, especiales, conforme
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
        axios.delete(`http://localhost:3001/producto/delete/${val.nomina}`)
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
    setMetrologia("");
    setMMC("");
    setNormas("");
    setEspeciales("");
    setConforme("");
    setEditar(false);
  };

  const editarEmpleado = (val) => {
    setEditar(true);
    setNomina(val.nomina);
    setNombre(val.nombre);
    setCertificado(val.certificado);
    setEstandar(val.iatf);
    setPrincipios(val.iso19011);
    setMetrologia(val.metrologia);
    setMMC(val.mmc);
    setNormas(val.normas);
    setEspeciales(val.especiales);
    setConforme(val.conforme);
  };

  return (
    <div className="container">
     
      <div className="card text-center">
        <div className="card-header">
          Auditores de Producto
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
            <input type="text"
              onChange={(e) => setNombre(e.target.value)}
              value={nombre}
              className="form-control" placeholder="Agrega un Nombre" aria-label="Username" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Certificados</span>
            <input type="text"
              onChange={(e) => setCertificado(e.target.value)}
              value={certificado}
              className="form-control" placeholder="Certificados" aria-label="Username" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Estandar IATF 1694:2016</span>
            <input type="text"
              onChange={(e) => setEstandar(e.target.value)}
              value={estandar}
              className="form-control" placeholder="Agrega fecha" aria-label="Username" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Principios de auditorias y metodos (ISO 19011:2018 AI)</span>
            <input type="text"
              onChange={(e) => setPrincipios(e.target.value)}
              value={principios}
              className="form-control" placeholder="Agrega fecha" aria-label="Username" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Metrologia Basica</span>
            <input type="text"
              onChange={(e) => setMetrologia(e.target.value)}
              value={metrologia}
              className="form-control" placeholder="Agrega fecha" aria-label="Username" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Uso de MMC</span>
            <input type="text"
              onChange={(e) => setMMC(e.target.value)}
              value={mmc}
              className="form-control" placeholder="Agrega fecha" aria-label="Pensamiento" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Defectos</span>
            <input type="text"
              onChange={(e) => setNormas(e.target.value)}
              value={normas}
              className="form-control" placeholder="Agrega fecha" aria-label="Metrologia" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Carcateristicas especiales</span>
            <input type="text"
              onChange={(e) => setEspeciales(e.target.value)}
              value={especiales}
              className="form-control" placeholder="Agrega fecha" aria-label="CSRs" aria-describedby="basic-addon1" />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text" id="basic-addon1">Control de producto no conforme</span>
            <input type="text"
              onChange={(e) => setConforme(e.target.value)}
              value={conforme}
              className="form-control" placeholder="Agrega fecha" aria-label="FMA" aria-describedby="basic-addon1" />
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
      <div className="d-flex justify-content-end mb-3 flex-wrap" style={{gap: "0.5rem"}}>
        <button className="btn btn-secondary" onClick={() => navigate("/")}>
          Auditores SGC
        </button>
        <button className="btn btn-secondary" onClick={() => navigate("/segunda-parte")}>
          Auditores Segunda Parte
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
              <th scope="col">Nómina</th>
              <th scope="col">Nombre</th>
              <th scope="col">Certificados</th>
              <th scope="col">Capacitaciones</th>
              <th scope="col">Estandar IATF 1694:2016</th>
              <th scope="col">Principios de auditorias y métodos (ISO 19011:2018 AI)</th>
              <th scope="col">Metrologia Basica</th>
              <th scope="col">Uso de MMC</th>
              <th scope="col">Defectos</th>
              <th scope="col">Caracteristicas especiales</th>
              <th scope="col">Control de producto no conforme</th>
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
                    <td>{val.nomina}</td>
                    <td>{val.nombre}</td>
                    <td>{val.certificado}</td>
                    {/* Botón "Ver capacitaciones" después de certificados */}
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
                    <td>{val.metrologia}</td>
                    <td>{val.mmc}</td>
                    <td>{val.normas}</td>
                    <td>{val.especiales}</td>
                    <td>{val.conforme}</td>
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
        <AuditoresPanelProdu
          empleado={empleadoCapPanel}
          onClose={() => setEmpleadoCapPanel(null)}
        />
      )}
    </div>
  );
}

export default AuditoresProducto;