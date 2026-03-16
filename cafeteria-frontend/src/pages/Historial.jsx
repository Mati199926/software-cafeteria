import { useEffect, useState } from "react";
import axios from "axios";

function Historial() {
  const [ventas, setVentas] = useState([]);
  const [fecha, setFecha] = useState("");

  const cargarHistorial = () => {
    let url = "http://localhost:3001/historial";

    if (fecha) {
      url += `?fecha=${fecha}`;
    }

    axios.get(url)
      .then(res => setVentas(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    cargarHistorial();
  }, []);

  return (
    <div style={styles.background}>
      <div style={styles.card}>
        <h2 style={styles.title}>📋 Historial de Ventas</h2>

        <div style={styles.filtroContainer}>
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            style={styles.input}
          />

          <button onClick={cargarHistorial} style={styles.button}>
            Filtrar
          </button>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Fecha</th>
                <th style={styles.th}>Total</th>
                <th style={styles.th}>Método</th>
                <th style={styles.th}>Usuario</th>
              </tr>
            </thead>
            <tbody>
              {ventas.map(v => (
                <tr key={v.id} style={styles.tr}>
                  <td style={styles.td}>{new Date(v.fecha).toLocaleString()}</td>
                  <td style={styles.td}>${v.total}</td>
                  <td style={styles.td}>{v.metodo_pago}</td>
                  <td style={styles.td}>{v.usuario}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

const styles = {
  background: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #b30000, #ff4d4d)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px"
  },
  card: {
    backgroundColor: "white",
    borderRadius: "20px",
    padding: "40px",
    width: "100%",
    maxWidth: "1000px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)"
  },
  title: {
    marginBottom: "25px",
    color: "#b30000"
  },
  filtroContainer: {
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
    alignItems: "center",
    flexWrap: "wrap"
  },
  input: {
    padding: "10px 15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "15px"
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#b30000",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    backgroundColor: "#b30000",
    color: "white",
    padding: "12px",
    textAlign: "left"
  },
  tr: {
    transition: "0.2s"
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #eee"
  }
};

export default Historial;