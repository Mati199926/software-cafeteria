import { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";

export default function BalanceAdmin() {

  const [balance, setBalance] = useState(null);
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");

  const cargarBalance = () => {
    axios.get("http://localhost:3001/admin/balance", {
      params: { desde, hasta }
    })
      .then(res => setBalance(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    cargarBalance();
  }, []);

  if (!balance) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loading}>Cargando dashboard...</p>
      </div>
    );
  }

  const ventasData = {
    labels: balance.por_dia.map(d => d.fecha),
    datasets: [
      {
        label: "Ventas",
        data: balance.por_dia.map(d => d.total),
        borderColor: "#b30000",
        backgroundColor: "rgba(179, 0, 0, 0.2)",
        tension: 0.3
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#333",
          font: { weight: "bold" }
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "#555" }
      },
      y: {
        ticks: { color: "#555" }
      }
    }
  };

  return (
    <div style={styles.background}>
      <div style={styles.card}>

        <h2 style={styles.title}>📊 Dashboard Financiero</h2>

        {/* Filtros */}
        <div style={styles.filtros}>
          <input
            type="date"
            value={desde}
            onChange={e => setDesde(e.target.value)}
            style={styles.input}
          />
          <input
            type="date"
            value={hasta}
            onChange={e => setHasta(e.target.value)}
            style={styles.input}
          />
          <button onClick={cargarBalance} style={styles.primaryButton}>
            Filtrar
          </button>
        </div>

        {/* Card Total */}
        <div style={styles.totalCard}>
          <h3>Total del período</h3>
          <p style={styles.totalNumber}>${balance.total_general}</p>
        </div>

        {/* Gráfico */}
        <div style={styles.chartContainer}>
          <Line data={ventasData} options={options} />
        </div>

        {/* Exportar */}
        <button
          style={styles.exportButton}
          onClick={() => window.open("http://localhost:3001/admin/exportar")}
        >
          Exportar Excel
        </button>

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
    maxWidth: "1100px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)"
  },
  title: {
    marginBottom: "30px",
    color: "#b30000"
  },
  filtros: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "30px"
  },
  input: {
    padding: "10px 15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "15px"
  },
  primaryButton: {
    backgroundColor: "#b30000",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  totalCard: {
    backgroundColor: "#fafafa",
    padding: "25px",
    borderRadius: "15px",
    marginBottom: "30px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
  },
  totalNumber: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#b30000",
    marginTop: "10px"
  },
  chartContainer: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
    marginBottom: "30px"
  },
  exportButton: {
    backgroundColor: "#222",
    color: "white",
    border: "none",
    padding: "12px 25px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  loadingContainer: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #b30000, #ff4d4d)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  loading: {
    color: "white",
    fontSize: "20px"
  }
};