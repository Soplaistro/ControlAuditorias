import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

function CertificadosPanel({ empleado, onClose }) {
  const [certificados, setCertificados] = useState([]);
  const [nuevoCert, setNuevoCert] = useState({
    nombre_certificado: "",
    fecha: ""
  });

  useEffect(() => {
    if (empleado) {
      axios.get(`http://192.168.137.34:3001/certificados/${empleado.nomina}`)
        .then(res => setCertificados(res.data))
        .catch(() => setCertificados([]));
    }
  }, [empleado]);

  const agregarCertificado = () => {
    if (!nuevoCert.nombre_certificado || !nuevoCert.fecha) {
      Swal.fire({ icon: "warning", title: "Completa todos los campos del certificado" });
      return;
    }
    axios.post('http://192.168.137.34:3001/certificados', {
      nomina: empleado.nomina,
      ...nuevoCert
    }).then(() => {
      setNuevoCert({ nombre_certificado: '', fecha: '' });
      axios.get(`http://192.168.137.34:3001/certificados/${empleado.nomina}`)
        .then(res => setCertificados(res.data));
      Swal.fire({ icon: "success", title: "Certificado agregado" });
    });
  };

  const eliminarCert = (nomina) => {
    axios.delete(`http://l192.168.137.34:3001/certificados/${nomina}`)
      .then(() => {
        setCertificados(certificados.filter(c => c.nomina !== nomina));
        Swal.fire({ icon: "success", title: "Certificado eliminado" });
      });
  };

  if (!empleado) return null;

  return (
    <div className="modal fade show" style={{ display: "block", background: "rgba(0,0,0,0.3)" }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Certificados de <strong>{empleado.nomina}</strong></h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <table className="table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Fecha</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {certificados.length === 0
                  ? <tr><td colSpan="3" className="text-center">Sin certificados</td></tr>
                  : certificados.map(c => (
                      <tr key={c.nomina}>
                        <td>{c.nombre_certificado}</td>
                        <td>{c.fecha}</td>
                        <td>
                          <button className="btn btn-danger btn-sm" onClick={() => eliminarCert(c.nomina)}>Eliminar</button>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
            <hr />
            <div>
              <h6>Agregar certificado</h6>
              <input type="text" className="form-control mb-2" placeholder="Nombre del certificado" value={nuevoCert.nombre_certificado} onChange={e => setNuevoCert({ ...nuevoCert, nombre_certificado: e.target.value })} />
              <input type="date" className="form-control mb-2" placeholder="Fecha" value={nuevoCert.fecha} onChange={e => setNuevoCert({ ...nuevoCert, fecha: e.target.value })} />
              <button className="btn btn-success w-100" onClick={agregarCertificado}>Agregar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CertificadosPanel;