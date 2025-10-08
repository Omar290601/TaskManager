// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListadoTareas from "./components/ListadoTareas";
import AgregarTarea from "./components/AgregarTarea"; // si ya la tienes
import EditarTarea from "./components/EditarTarea";   // si ya la tienes

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ListadoTareas />} />
        <Route path="/agregar" element={<AgregarTarea />} />
        <Route path="/editar/:id" element={<EditarTarea />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
