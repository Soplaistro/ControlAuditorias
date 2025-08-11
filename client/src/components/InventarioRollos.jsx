import { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';
import { useNavigate } from "react-router-dom";

function InventarioRollos() {
  const [rollos, setRollos] = useState([]);
  const [form, setForm] = useState({ lote: "", peso: "", proveedor: "", estado: "Nuevo", ubicacion: "Almacén", destino: "" });
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getRollos();
  }, []);


  const getRollos = () => {
    axios.get("http://localhost:3001/rollos")
      .then(res => setRollos(res.data))
      .catch(err => console.error("Error al traer rollos:", err));
  };

  const addRollo = () => {
    axios.post("http://localhost:3001/rollos/create", form)
      .then(() => {
        getRollos();
        setForm({ lote: "", peso: "", proveedor: "", estado: "Nuevo", ubicacion: "Almacén", destino: "" });
        Swal.fire({title: "Registro exitoso", text: "Rollo registrado", icon: "success", timer: 2000});
      });
  };

  const verSeguimiento = (id) => {
    navigate(`/seguimiento/${id}`);
  };

  const exportToExcel = () => {
    const dataParaExportar = rollos
      .filter(r => r.lote?.toLowerCase().includes(search.toLowerCase()) || r.proveedor?.toLowerCase().includes(search.toLowerCase()))
      .map(r => ({
        "Lote": r.lote,
        "Peso": r.peso,
        "Proveedor": r.proveedor,
        "Estado": r.estado,
        "Ubicación": r.ubicacion,
        "Destino": r.destino
      }));
    const worksheet = XLSX.utils.json_to_sheet(dataParaExportar);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Rollos");
    XLSX.writeFile(workbook, 'Inventario_RollosAcero.xlsx');
  };

  return (
    <div className="container">
      <h2>Seguimiento de Rollos de Acero</h2>
      <div className="input-group mb-2">
        <input type="text" className="form-control" placeholder="Buscar lote o proveedor"
          value={search} onChange={e => setSearch(e.target.value)} />
          
        <button className="btn btn-outline-success ms-2" onClick={exportToExcel}>Exportar a Excel</button>
          <button className="btn btn-outline-danger ms-2" onClick={() => navigate("/")}>✓</button>
      </div>
      <div className="card p-3 mb-3">
        <h4>Registrar rollo</h4>
        <input placeholder="Lote" value={form.lote} onChange={e => setForm({...form, lote: e.target.value})} className="form-control mb-2" />
        <input placeholder="Peso (kg)" value={form.peso} onChange={e => setForm({...form, peso: e.target.value})} className="form-control mb-2" />
        <input placeholder="Proveedor" value={form.proveedor} onChange={e => setForm({...form, proveedor: e.target.value})} className="form-control mb-2" />
        <input placeholder="Destino Producto/Proceso" value={form.destino} onChange={e => setForm({...form, destino: e.target.value})} className="form-control mb-2" />
        <button className="btn btn-primary btn-sm" onClick={addRollo}>Registrar</button>
      </div>
      <table className="table table-striped table-hover table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Lote</th>
            <th>Peso</th>
            <th>Proveedor</th>
            <th>Estado</th>
            <th>Ubicación</th>
            <th>Destino</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rollos
            .filter(r => r.lote?.toLowerCase().includes(search.toLowerCase()) || r.proveedor?.toLowerCase().includes(search.toLowerCase()))
            .map(r => (
              <tr key={r.lote}>
                <td>{r.lote}</td>
                <td>{r.peso}</td>
                <td>{r.proveedor}</td>
                <td>{r.estado}</td>
                <td>{r.ubicacion}</td>
                <td>{r.destino}</td>
                <td>
                  <button
                    className="btn btn-sm btn-info"
                    onClick={() => verSeguimiento(r.lote)}>
                    Mover a Producción
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default InventarioRollos;