import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      const res = await axios.post("http://localhost:3001/login", {
        email,
        password,
      });

      const usuario = res.data.usuario;

      setTimeout(() => {
        if (usuario.rol === "admin") {
          navigate("/admin");
        } else {
          navigate("/realizar-venta");
        }
      }, 800);

    } catch (error) {
      alert("Credenciales incorrectas");
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-overlay"></div>

      <div className="login-card">

        <h1 className="login-logo">☕ Cafetería</h1>
        <p className="login-subtitle">Bienvenido de nuevo</p>

        <div className="input-group">
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Contraseña"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button 
          className="login-btn" 
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? <div className="spinner"></div> : "Ingresar"}
        </button>

        <button 
          className="cliente-btn"
          onClick={() => navigate("/cliente")}
        >
          Ver Carta como Cliente
        </button>

      </div>
    </div>
  );
}

export default Login;