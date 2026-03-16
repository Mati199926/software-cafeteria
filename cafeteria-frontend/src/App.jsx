import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Empleado from "./pages/Empleado";
import Cliente from "./pages/Cliente";
import Historial from "./pages/Historial";
import Carrito from "./pages/Carrito";
import ModificarProductos from "./pages/ModificarProductos"; // 👈 NUEVO
import BalanceAdmin from "./pages/BalanceAdmin";

function App() {

  // 🛒 Estado global del carrito
  const [carrito, setCarrito] = useState([]);

  // ➕ Agregar producto
  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* 👇 PANEL ADMIN */}
        <Route path="/admin" element={<Admin />} />

        <Route path="/empleado" element={<Empleado />} />

        {/* 👇 Realizar venta */}
        <Route 
          path="/realizar-venta" 
          element={<Cliente agregarAlCarrito={agregarAlCarrito} />} 
        />

        {/* 👇 Carrito */}
        <Route 
          path="/carrito" 
          element={<Carrito carrito={carrito} setCarrito={setCarrito} />} 
        />

        {/* 👇 Historial */}
        <Route path="/historial" element={<Historial />} />

        {/* 👇 Modificar productos */}
        <Route path="/modificar-productos" element={<ModificarProductos />} />
        
        <Route path="/balance" element={<BalanceAdmin />} />
        <Route 
  path="/cliente" 
  element={<Cliente />} 
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;