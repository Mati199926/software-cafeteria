import { useEffect, useState } from "react";
import axios from "axios";

export default function ModificarProductos() {

  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");

  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoPrecio, setNuevoPrecio] = useState("");

  const obtenerCategorias = async () => {
    const res = await axios.get("http://localhost:3001/categorias");
    setCategorias(res.data);
  };

  const obtenerProductos = async () => {
    const res = await axios.get("http://localhost:3001/admin/productos");
    setProductos(res.data);
  };

  useEffect(() => {
    obtenerCategorias();
    obtenerProductos();
  }, []);

  const agregarProducto = async () => {
    if (!nuevoNombre || !nuevoPrecio || !categoriaSeleccionada) {
      alert("Completa todos los campos");
      return;
    }

    await axios.post("http://localhost:3001/admin/productos", {
      nombre: nuevoNombre,
      precio: nuevoPrecio,
      id_categoria: categoriaSeleccionada
    });

    setNuevoNombre("");
    setNuevoPrecio("");
    obtenerProductos();
  };

  const editarProducto = async (producto) => {
    await axios.put(
      `http://localhost:3001/admin/productos/${producto.id}`,
      {
        nombre: producto.nombre,
        precio: producto.precio,
        id_categoria: producto.id_categoria
      }
    );

    obtenerProductos();
  };

  const eliminarProducto = async (id) => {
    await axios.delete(`http://localhost:3001/admin/productos/${id}`);
    obtenerProductos();
  };

  const productosFiltrados = productos.filter(
    (p) => p.id_categoria === Number(categoriaSeleccionada)
  );

  return (
    <div style={styles.background}>
      <div style={styles.card}>

        <h1 style={styles.title}>✏️ Modificar Productos</h1>

        {/* SELECTOR */}
        <div style={styles.section}>
          <h3>Seleccionar categoría</h3>

          <select
            style={styles.select}
            value={categoriaSeleccionada}
            onChange={(e) => setCategoriaSeleccionada(e.target.value)}
          >
            <option value="">Seleccionar categoría</option>
            {categorias.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>
        </div>

        {categoriaSeleccionada && (
          <>
            {/* AGREGAR PRODUCTO */}
            <div style={styles.section}>
              <h3>Agregar producto</h3>

              <div style={styles.inputGroup}>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Nombre"
                  value={nuevoNombre}
                  onChange={(e) => setNuevoNombre(e.target.value)}
                />

                <input
                  style={styles.input}
                  type="number"
                  placeholder="Precio"
                  value={nuevoPrecio}
                  onChange={(e) => setNuevoPrecio(e.target.value)}
                />

                <button style={styles.primaryButton} onClick={agregarProducto}>
                  Agregar
                </button>
              </div>
            </div>

            {/* LISTA PRODUCTOS */}
            <div style={styles.section}>
              <h3>Productos</h3>

              {productosFiltrados.length === 0 && (
                <p style={{ color: "#777" }}>
                  No hay productos en esta categoría
                </p>
              )}

              {productosFiltrados.map((producto) => (
                <div key={producto.id} style={styles.productCard}>

                  <input
                    style={styles.input}
                    value={producto.nombre}
                    onChange={(e) =>
                      setProductos(productos.map(p =>
                        p.id === producto.id
                          ? { ...p, nombre: e.target.value }
                          : p
                      ))
                    }
                  />

                  <input
                    style={styles.input}
                    type="number"
                    value={producto.precio}
                    onChange={(e) =>
                      setProductos(productos.map(p =>
                        p.id === producto.id
                          ? { ...p, precio: e.target.value }
                          : p
                      ))
                    }
                  />

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      style={styles.saveButton}
                      onClick={() => editarProducto(producto)}
                    >
                      Guardar
                    </button>

                    <button
                      style={styles.deleteButton}
                      onClick={() => eliminarProducto(producto.id)}
                    >
                      Desactivar
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </>
        )}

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
    marginBottom: "30px",
    color: "#b30000"
  },
  section: {
    marginBottom: "35px"
  },
  select: {
    padding: "10px 15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "15px",
    minWidth: "250px"
  },
  inputGroup: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    marginTop: "10px"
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
    fontWeight: "bold",
    transition: "0.3s"
  },
  saveButton: {
    backgroundColor: "#b30000",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  deleteButton: {
    backgroundColor: "#222",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  productCard: {
    backgroundColor: "#fafafa",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px",
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
  }
};