import { useNavigate } from "react-router-dom";
import "./Admin.css";

export default function Admin() {

  const navigate = useNavigate();

  return (
    <div className="admin-container">

      <div className="admin-card">

        <h1 className="admin-title">🔴 Panel de Administrador</h1>
        <p className="admin-subtitle">Gestión general del sistema</p>

        <div className="admin-buttons">

          <button onClick={() => navigate("/realizar-venta")}>
            🛒 Realizar venta
          </button>

          <button onClick={() => navigate("/historial")}>
            📋 Ver historial
          </button>

          <button onClick={() => navigate("/modificar-productos")}>
            ✏️ Modificar productos
          </button>

          <button onClick={() => navigate("/balance")}>
            📊 Ver balance
          </button>

          <button 
            className="logout-btn"
            onClick={() => navigate("/")}
          >
            🔙 Cerrar sesión
          </button>

        </div>

      </div>

    </div>
  );
}