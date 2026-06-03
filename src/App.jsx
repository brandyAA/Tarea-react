import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Inicio from "./pages/Inicio";
import Sumadora from "./pages/Sumadora";
import Traductor from "./pages/Traductor";
import TablaMultiplicar from "./pages/TablaMultiplicar";
import Experiencia from "./pages/Experiencia";
import "./App.css";


function App() {
  return (
    <BrowserRouter>

<nav
  style={{
    backgroundColor: "#0d6efd",
    padding: "15px",
    display: "flex",
    justifyContent: "center",
    gap: "20px"
  }}
>
  <Link to="/" style={{ color: "white", textDecoration: "none" }}>
    Inicio
  </Link>

  <Link to="/sumadora" style={{ color: "white", textDecoration: "none" }}>
    Sumadora
  </Link>

  <Link to="/traductor" style={{ color: "white", textDecoration: "none" }}>
    Traductor
  </Link>

  <Link to="/tabla" style={{ color: "white", textDecoration: "none" }}>
    Tabla
  </Link>

  <Link to="/experiencia" style={{ color: "white", textDecoration: "none" }}>
    Experiencia
  </Link>
</nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/sumadora" element={<Sumadora />} />
        <Route path="/traductor" element={<Traductor />} />
        <Route path="/tabla" element={<TablaMultiplicar />} />
        <Route path="/experiencia" element={<Experiencia />} />
        
      </Routes>

    </BrowserRouter>
  );
}

export default App;
