import axios from "axios";
import { useNavigate } from "react-router-dom";

function Carrito({ carrito, setCarrito }) {

  const navigate = useNavigate();

  const eliminarProducto = (index) => {
    const nuevoCarrito = carrito.filter((_, i) => i !== index);
    setCarrito(nuevoCarrito);
  };

  const total = carrito.reduce((acc, prod) => acc + Number(prod.precio), 0);

  const finalizarCompra = async () => {
    try {
      await axios.post("http://localhost:3001/pedido", {
        carrito: carrito
      });

      alert("Pedido realizado con éxito ✅");

      setCarrito([]); // vacía carrito
      navigate("/cliente"); // vuelve a cliente

    } catch (error) {
      console.log(error);
      alert("Error al procesar el pedido ❌");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Carrito</h1>

      {carrito.length === 0 ? (
        <p>No hay productos en el carrito</p>
      ) : (
        <>
          {carrito.map((prod, index) => (
            <div
              key={index}
              style={{
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
                boxShadow: "0 5px 10px rgba(0,0,0,0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div>
                <h3>{prod.nombre}</h3>
                <p>${prod.precio}</p>
              </div>

              <button
                onClick={() => eliminarProducto(index)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "none",
                  background: "red",
                  color: "white",
                  cursor: "pointer"
                }}
              >
                Eliminar
              </button>
            </div>
          ))}

          <h2>Total: ${total}</h2>

          <button
            onClick={finalizarCompra}
            style={{
              marginTop: "20px",
              padding: "12px 20px",
              borderRadius: "10px",
              border: "none",
              background: "green",
              color: "white",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Finalizar compra
          </button>
        </>
      )}
    </div>
  );
}

export default Carrito;