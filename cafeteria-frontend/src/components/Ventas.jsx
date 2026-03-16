import { useEffect, useState } from "react";
import axios from "axios";

function Ventas() {

  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [metodoPago, setMetodoPago] = useState("efectivo");

  useEffect(() => {
    axios.get("http://localhost:3001/categorias")
      .then(res => setCategorias(res.data))
      .catch(err => console.log(err));
  }, []);

  const cargarProductos = (id_categoria) => {
    setCategoriaSeleccionada(id_categoria);

    axios.get(`http://localhost:3001/productos/${id_categoria}`)
      .then(res => setProductos(res.data))
      .catch(err => console.log(err));
  };

  const agregarAlCarrito = (producto) => {
    const existe = carrito.find(p => p.id === producto.id);

    if (existe) {
      setCarrito(carrito.map(p =>
        p.id === producto.id
          ? { ...p, cantidad: p.cantidad + 1 }
          : p
      ));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const facturar = async () => {
    if (carrito.length === 0) {
      alert("El carrito está vacío");
      return;
    }

    try {
      await axios.post("http://localhost:3001/ventas", {
        carrito,
        total,
        metodo_pago: metodoPago,
        id_usuario: 1 // luego lo hacemos dinámico
      });

      alert("Venta realizada correctamente");
      setCarrito([]);

    } catch (error) {
      console.log(error);
      alert("Error al guardar la venta");
    }
  };

  return (
    <div style={{ display: "flex", padding: "40px", gap: "40px" }}>

      {/* IZQUIERDA */}
      <div style={{ flex: 2 }}>
        <h2>Ventas</h2>

        <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
          {categorias.map(cat => (
            <button
              key={cat.id}
              onClick={() => cargarProductos(cat.id)}
              style={{
                padding: "8px 15px",
                borderRadius: "8px",
                border: "none",
                background: "#333",
                color: "white",
                cursor: "pointer"
              }}
            >
              {cat.nombre}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px" }}>
          {productos.map(prod => (
            <div
              key={prod.id}
              style={{
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
              }}
            >
              <h4>{prod.nombre}</h4>
              <p>${prod.precio}</p>
              <button onClick={() => agregarAlCarrito(prod)}>
                Agregar
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* DERECHA */}
      <div style={{ flex: 1, background: "#f5f5f5", padding: "20px", borderRadius: "10px" }}>
        <h3>Carrito</h3>

        {carrito.map(item => (
          <div key={item.id}>
            {item.nombre} x {item.cantidad}
          </div>
        ))}

        <hr />
        <h3>Total: ${total}</h3>

        <select
          value={metodoPago}
          onChange={(e) => setMetodoPago(e.target.value)}
        >
          <option value="efectivo">Efectivo</option>
          <option value="mp">Mercado Pago</option>
          <option value="transferencia">Transferencia</option>
        </select>

        <br /><br />

        <button onClick={facturar}>
          Facturar
        </button>
      </div>

    </div>
  );
}

export default Ventas;