// src/components/ListadoTareas.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import tareaService from "../services/tareaService";

/**
 * Helper para formatear fechas recibidas del backend.
 * - Acepta ISO con T, o "yyyy-MM-dd HH:mm:ss.SSS" y devuelve "yyyy-MM-dd HH:mm"
 */
function formatDateShort(raw) {
  if (!raw) return "";
  // Normalizar: si viene con T -> cambiar por espacio
  let s = String(raw).replace("T", " ");
  // Eliminar parte fraccionaria si existe (nanosegundos)
  const dot = s.indexOf(".");
  if (dot !== -1) s = s.substring(0, dot);
  // Si incluye segundos "YYYY-MM-DD HH:mm:ss", cortar a minutos
  if (s.length >= 16) return s.substring(0, 16);
  return s;
}

export default function ListadoTareas() {
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const cargarTareas = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await tareaService.listar();
      setTareas(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error al cargar tareas:", err);
      setErrorMsg("No se pudo cargar las tareas. Revisa la consola.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarTareas();
  }, []);

  const handleEliminar = async (id) => {
    const ok = window.confirm("¿Eliminar esta tarea? Esta acción no se puede deshacer.");
    if (!ok) return;
    try {
      await tareaService.eliminar(id);
      // recargar lista
      await cargarTareas();
    } catch (err) {
      console.error("Error al eliminar:", err);
      alert("No se pudo eliminar la tarea. Revisa la consola.");
    }
  };

  return (
    <div className="container" style={{ margin: "24px auto" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Listado de Tareas</h3>
        <div>
          <Link to="/agregar" className="btn btn-primary">Agregar tarea</Link>
        </div>
      </div>

      {loading && <div>Cargando tareas...</div>}
      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

      {!loading && !errorMsg && (
        <>
          {tareas.length === 0 ? (
            <div className="alert alert-secondary">No hay tareas. Usa "Agregar tarea" para crear la primera.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>Título</th>
                    <th>Descripción</th>
                    <th>Estado</th>
                    <th>Prioridad</th>
                    <th>Creación</th>
                    <th>Vencimiento</th>
                    <th className="text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {tareas.map((t) => (
                    <tr key={t.id || t.idEmpleado || Math.random()}>
                      <td>{t.id ?? t.idEmpleado}</td>
                      <td>{t.titulo}</td>
                      <td style={{ maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {t.descripcion}
                      </td>
                      <td>{t.estado}</td>
                      <td>{t.prioridad}</td>
                      <td>{formatDateShort(t.fechaCreacion)}</td>
                      <td>{formatDateShort(t.fechaVencimiento)}</td>
                      <td className="text-center">
                        <Link to={`/editar/${t.id ?? t.idEmpleado}`} className="btn btn-sm btn-warning me-2">Editar</Link>
                        <button className="btn btn-sm btn-danger" onClick={() => handleEliminar(t.id ?? t.idEmpleado)}>Eliminar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
