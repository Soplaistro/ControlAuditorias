import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginInventory } from "../routes/auth";
import Swal from "sweetalert2";
import "../Login.css";

function LoginInventario() {
  const [tab, setTab] = useState("login");
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [regUsuario, setRegUsuario] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // LOGIN: consulta el backend
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    if (!usuario || !password) return setError("Llena todos los campos");
    try {
      const res = await fetch("http://localhost:3001/inventario/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, password }),
      });
      if (res.status === 401) return setError("Usuario o contraseña incorrectos");
      if (!res.ok) throw new Error("Error en el login");
      loginInventory(usuario);

      Swal.fire({
        title: `¡Bienvenido, ${usuario}!`,
        icon: "success",
        draggable: true,
        showConfirmButton: false,
        timer: 800,
        didClose: () => {
          navigate('/rollos');
        },
      });
    } catch (err) {
      setError("Error en el login");
    }
  };

  // REGISTRO: consulta el backend
  const handleRegistro = async (e) => {
    e.preventDefault();
    setError("");
    if (!regUsuario || !regPassword) return setError("Llena todos los campos");
    if (regPassword !== regConfirm) return setError("Las contraseñas no coinciden");
    try {
      const res = await fetch("http://localhost:3001/inventario/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario: regUsuario, password: regPassword })
      });
      if (res.status === 409) return setError("El usuario ya existe");
      if (!res.ok) throw new Error("Error en el registro");
      setTab("login");
      setUsuario(regUsuario);
      setPassword("");
      setRegUsuario("");
      setRegPassword("");
      setRegConfirm("");
      Swal.fire({
        icon: 'success',
        title: 'Registro exitoso',
        text: 'Ahora puedes iniciar sesión',
        confirmButtonText: 'OK'
      });
    } catch (err) {
      setError("Error en el registro");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="login-panel p-4 bg-white rounded shadow-lg">
        <div className="d-flex justify-content-between mb-3">
          <button
            className={`btn btn-link ${tab === "login" ? "fw-bold" : ""}`}
            onClick={() => setTab("login")}
          >Login</button>
          <button
            className={`btn btn-link ${tab === "registro" ? "fw-bold" : ""}`}
            onClick={() => setTab("registro")}
          >Registro</button>
        </div>

        {tab === "login" && (
          <>
            <h3 className="text-center mb-4">Login</h3>
            <form onSubmit={handleLogin}>
              <input
                className="form-control mb-3"
                type="text"
                placeholder="Usuario"
                value={usuario}
                onChange={e => setUsuario(e.target.value)}
                autoFocus
              />
              <input
                className="form-control mb-4"
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button className="btn btn-primary w-100" type="submit">Entrar</button>
              <button className="btn btn-primary w-100" type="button" onClick={() => navigate('/')}>Salir</button>
            </form>
          </>
        )}

        {tab === "registro" && (
          <>
            <h3 className="text-center mb-4">Registro</h3>
            <form onSubmit={handleRegistro}>
              <input
                className="form-control mb-3"
                type="text"
                placeholder="Usuario"
                value={regUsuario}
                onChange={e => setRegUsuario(e.target.value)}
                autoFocus
              />
              <input
                className="form-control mb-3"
                type="password"
                placeholder="Contraseña"
                value={regPassword}
                onChange={e => setRegPassword(e.target.value)}
              />
              <input
                className="form-control mb-4"
                type="password"
                placeholder="Confirmar contraseña"
                value={regConfirm}
                onChange={e => setRegConfirm(e.target.value)}
              />
              <button className="btn btn-success w-100" type="submit">Registrar y usar</button>
            </form>
          </>
        )}

        {error && <div className="alert alert-danger mt-3">{error}</div>}

      </div>
    </div>
  );
}

export default LoginInventario;