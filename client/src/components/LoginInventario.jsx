import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginInventory } from "../routes/auth";
import Swal from "sweetalert2";
import styled from "styled-components";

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
        timer: 500,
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
    <StyledWrapper>
      <div className="form">
        <div className="tabs">
          <button
            className={`tab-btn ${tab === "login" ? "active" : ""}`}
            onClick={() => setTab("login")}
          >Login</button>
          <button
            className={`tab-btn ${tab === "registro" ? "active" : ""}`}
            onClick={() => setTab("registro")}
          >Registro</button>
        </div>

        {tab === "login" && (
          <>
            <p id="heading">Login</p>
            <form onSubmit={handleLogin}>
              <div className="field">
                <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" viewBox="0 0 16 16">
                  <path d="M13.106 7.222c0-2.967-2.249-5.032-5.482-5.032-3.35 0-5.646 2.318-5.646 5.702 0 3.493 2.235 5.708 5.762 5.708.862 0 1.689-.123 2.304-.335v-.862c-.43.199-1.354.328-2.29.328-2.926 0-4.813-1.88-4.813-4.798 0-2.844 1.921-4.881 4.594-4.881 2.735 0 4.608 1.688 4.608 4.156 0 1.682-.554 2.769-1.416 2.769-.492 0-.772-.28-.772-.76V5.206H8.923v.834h-.11c-.266-.595-.881-.964-1.6-.964-1.4 0-2.378 1.162-2.378 2.823 0 1.737.957 2.906 2.379 2.906.8 0 1.415-.39 1.709-1.087h.11c.081.67.703 1.148 1.503 1.148 1.572 0 2.57-1.415 2.57-3.643zm-7.177.704c0-1.197.54-1.907 1.456-1.907.93 0 1.524.738 1.524 1.907S8.308 9.84 7.371 9.84c-.895 0-1.442-.725-1.442-1.914z" />
                </svg>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Usuario"
                  value={usuario}
                  onChange={e => setUsuario(e.target.value)}
                  autoFocus
                  autoComplete="off"
                />
              </div>
              <div className="field">
                <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                </svg>
                <input
                  className="input-field"
                  type="password"
                  placeholder="Contraseña"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
              <div className="btn">
                <button className="button1" type="submit">Entrar</button>
                <button className="button2" type="button" onClick={() => navigate('/')}>Salir</button>
              </div>
            </form>
          </>
        )}

        {tab === "registro" && (
          <>
            <p id="heading">Registro</p>
            <form onSubmit={handleRegistro}>
              <div className="field">
                <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" viewBox="0 0 16 16">
                  <path d="M13.106 7.222c0-2.967-2.249-5.032-5.482-5.032-3.35 0-5.646 2.318-5.646 5.702 0 3.493 2.235 5.708 5.762 5.708.862 0 1.689-.123 2.304-.335v-.862c-.43.199-1.354.328-2.29.328-2.926 0-4.813-1.88-4.813-4.798 0-2.844 1.921-4.881 4.594-4.881 2.735 0 4.608 1.688 4.608 4.156 0 1.682-.554 2.769-1.416 2.769-.492 0-.772-.28-.772-.76V5.206H8.923v.834h-.11c-.266-.595-.881-.964-1.6-.964-1.4 0-2.378 1.162-2.378 2.823 0 1.737.957 2.906 2.379 2.906.8 0 1.415-.39 1.709-1.087h.11c.081.67.703 1.148 1.503 1.148 1.572 0 2.57-1.415 2.57-3.643zm-7.177.704c0-1.197.54-1.907 1.456-1.907.93 0 1.524.738 1.524 1.907S8.308 9.84 7.371 9.84c-.895 0-1.442-.725-1.442-1.914z" />
                </svg>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Usuario"
                  value={regUsuario}
                  onChange={e => setRegUsuario(e.target.value)}
                  autoFocus
                  autoComplete="off"
                />
              </div>
              <div className="field">
                <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                </svg>
                <input
                  className="input-field"
                  type="password"
                  placeholder="Contraseña"
                  value={regPassword}
                  onChange={e => setRegPassword(e.target.value)}
                />
              </div>
              <div className="field">
                <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                </svg>
                <input
                  className="input-field"
                  type="password"
                  placeholder="Confirmar contraseña"
                  value={regConfirm}
                  onChange={e => setRegConfirm(e.target.value)}
                />
              </div>
              <div className="btn">
                <button className="button1" type="submit">Registrar y usar</button>
              </div>
            </form>
          </>
        )}

        {error && <div className="alerta">{error}</div>}
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  min-height: 100vh;
  background: #f5f5f7ff;
  display: flex;
  justify-content: center;
  align-items: center;

  .form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-left: 2em;
    padding-right: 2em;
    padding-bottom: 0.4em;
    background-color: #536164ff;
    border-radius: 25px;
    transition: .4s ease-in-out;
    min-width: 350px;
    min-height: 400px;
    box-shadow: 0 3px 24px 2px rgba(65, 71, 102, 0.67);
    position: relative;
  }

  .form:hover {
    transform: scale(1.03);
    border: 1px solid #222;
  }

  .tabs {
    display: flex;
    justify-content: center;
    gap: 2em;
    margin: 1em 0 0.5em 0;
  }

  .tab-btn {
    background: none;
    border: none;
    color: #d3d3d3;
    font-size: 1.1em;
    padding-bottom: 0.3em;
    border-bottom: 2px solid transparent;
    cursor: pointer;
    transition: border .2s, color .2s;
  }
  .tab-btn.active {
    color: #fff;
    font-weight: bold;
    border-bottom: 2px solid #fff;
  }

  #heading {
    text-align: center;
    margin: 1em 0 1em 0;
    color: rgb(255, 255, 255);
    font-size: 1.2em;
  }

  .field {
    display: flex;
    align-items: center;
    gap: 0.5em;
    border-radius: 25px;
    padding: 0.6em;
    border: none;
    outline: none;
    color: white;
    background-color: #191919;
    box-shadow: inset 2px 5px 10px rgb(5, 5, 5);
    margin-bottom: 0.7em;
  }

  .input-icon {
    height: 1.3em;
    width: 1.3em;
    fill: white;
  }

  .input-field {
    background: none;
    border: none;
    outline: none;
    width: 100%;
    color: #d3d3d3;
    font-size: 1em;
  }

  .form .btn {
    display: flex;
    justify-content: center;
    flex-direction: row;
    margin-top: 2.2em;
    gap: 0.7em;
  }

  .button1 {
    padding: 0.5em 1.5em;
    border-radius: 5px;
    border: none;
    outline: none;
    transition: .4s ease-in-out;
    background-color: #252525;
    color: white;
    font-size: 1em;
    font-weight: 600;
    cursor: pointer;
  }

  .button1:hover {
    background-color: #111;
    color: #fff;
  }

  .button2 {
    padding: 0.5em 1.5em;
    border-radius: 5px;
    border: none;
    outline: none;
    transition: .4s ease-in-out;
    background-color: #252525;
    color: white;
    font-size: 1em;
    font-weight: 600;
    cursor: pointer;
  }

  .button2:hover {
    background-color: #222;
    color: #fff;
  }

  .alerta {
    margin: 1.2em 0 0.7em 0;
    padding: 0.7em 1em;
    color: #fff;
    background: #6581a4ff;
    border-radius: 7px;
    text-align: center;
    font-size: 1em;
    font-weight: 500;
    letter-spacing: .01em;
  }
`;

export default LoginInventario;