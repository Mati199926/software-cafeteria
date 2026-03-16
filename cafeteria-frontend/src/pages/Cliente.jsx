import { useEffect, useState } from "react";
import axios from "axios";
import "./VentaAdmin.css";

export default function VentaAdmin() {

  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [mostrarPago, setMostrarPago] = useState(false);
  const [metodoPago, setMetodoPago] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3001/categorias")
      .then(res => setCategorias(res.data));
  }, []);

  const cargarProductos = (idCategoria) => {
    setCategoriaSeleccionada(idCategoria);
    axios.get(`http://localhost:3001/productos/${idCategoria}`)
      .then(res => setProductos(res.data));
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

  const quitarDelCarrito = (id) => {
    setCarrito(carrito.filter(p => p.id !== id));
  };

  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  const confirmarPago = async () => {
    if (!metodoPago) {
      alert("Selecciona un método de pago");
      return;
    }

    await axios.post("http://localhost:3001/ventas", {
      carrito,
      total,
      metodo_pago: metodoPago,
      id_usuario: 1
    });

    alert("Venta realizada correctamente ✅");

    setCarrito([]);
    setMetodoPago("");
    setMostrarPago(false);
  };

  return (
    <div className="venta-container">

      <h1 className="venta-title">🛒 Realizar Venta</h1>

      <div className="venta-layout">

        {/* IZQUIERDA */}
        <div className="venta-productos">

          <h2>Categorías</h2>
          <div className="categorias">
            {categorias.map(cat => (
              <button
                key={cat.id}
                className={`categoria-btn ${categoriaSeleccionada === cat.id ? "activa" : ""}`}
                onClick={() => cargarProductos(cat.id)}
              >
                {cat.nombre}
              </button>
            ))}
          </div>

          <h2>Productos</h2>
          <div className="productos-grid">
            {productos.map(prod => (
              <div key={prod.id} className="producto-card">
                <h4>{prod.nombre}</h4>
                <p>${prod.precio}</p>
                <button onClick={() => agregarAlCarrito(prod)}>
                  Agregar
                </button>
              </div>
            ))}
          </div>

        </div>

        {/* DERECHA - CARRITO */}
        <div className="venta-carrito">
          <h2>🧾 Carrito</h2>

          {carrito.length === 0 && <p>No hay productos</p>}

          {carrito.map(item => (
            <div key={item.id} className="carrito-item">
              <div>
                {item.nombre} x{item.cantidad}
              </div>
              <div>
                ${item.precio * item.cantidad}
                <button onClick={() => quitarDelCarrito(item.id)}>X</button>
              </div>
            </div>
          ))}

          <h3>Total: ${total}</h3>

          {carrito.length > 0 && (
            <button className="pagar-btn" onClick={() => setMostrarPago(true)}>
              Pagar
            </button>
          )}
        </div>

      </div>

      {/* MODAL PAGO */}
      {mostrarPago && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Seleccionar método de pago</h3>

            <select
              value={metodoPago}
              onChange={(e) => setMetodoPago(e.target.value)}
            >
              <option value="">Seleccionar</option>
              <option value="Efectivo">Efectivo</option>
              <option value="MercadoPago">MercadoPago</option>
              <option value="Transferencia">Transferencia</option>
            </select>

            <div className="modal-buttons">
              <button onClick={confirmarPago}>Confirmar</button>
              <button onClick={() => setMostrarPago(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}