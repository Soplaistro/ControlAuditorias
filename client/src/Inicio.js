import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Inicio from "./components/Inicio";
import Auditorias from "./components/Auditorias";
import Capacitaciones from "./components/Capacitaciones";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/auditorias" element={<Auditorias />} />
        <Route path="/capacitaciones" element={<Capacitaciones />} />
      </Routes>
    </Router>
  );
}


export default App;
