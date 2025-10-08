import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [estado, setEstado] = useState("PENDIENTE");
  const [prioridad, setPrioridad] = useState("MEDIA");
  const [fechaVencimiento, setFechaVencimiento] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editando, setEditando] = useState(null);
  const [filtroEstado, setFiltroEstado] = useState("TODOS");
  const [vistaActual, setVistaActual] = useState("table"); // 'table' o 'cards'

  useEffect(() => {
    obtenerTareas();
  }, []);

  const formatearFecha = (fecha) => {
    if (!fecha) return "-";
    try {
      const date = new Date(fecha);
      if (isNaN(date.getTime())) return "-";
      return date.toLocaleString("es-MX", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      return "-";
    }
  };

  const formatearFechaCorta = (fecha) => {
    if (!fecha) return "-";
    try {
      const date = new Date(fecha);
      if (isNaN(date.getTime())) return "-";
      return date.toLocaleDateString("es-MX", {
        month: "short",
        day: "numeric",
      });
    } catch (error) {
      return "-";
    }
  };

  const estaVencida = (fechaVencimiento, estado) => {
    if (!fechaVencimiento || estado === "COMPLETADA") return false;
    return new Date(fechaVencimiento) < new Date();
  };

  const obtenerTareas = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/tareas");
      if (!response.ok) throw new Error("Error al cargar tareas");
      const data = await response.json();
      setTareas(data);
      setError(null);
    } catch (error) {
      console.error("Error al obtener tareas:", error);
      setError("No se pudieron cargar las tareas. Verifica que el servidor esté activo.");
    } finally {
      setLoading(false);
    }
  };

  const limpiarFormulario = () => {
    setTitulo("");
    setDescripcion("");
    setEstado("PENDIENTE");
    setPrioridad("MEDIA");
    setFechaVencimiento("");
    setEditando(null);
  };

  const agregarTarea = async () => {
    if (!titulo.trim()) {
      alert("⚠️ Debes ingresar un título para la tarea");
      return;
    }

    if (!descripcion.trim()) {
      alert("⚠️ Debes ingresar una descripción para la tarea");
      return;
    }

    const tareaData = {
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      estado,
      prioridad,
      fechaVencimiento: fechaVencimiento ? fechaVencimiento.replace('T', ' ') : null,
    };

    setLoading(true);
    try {
      const url = editando 
        ? `http://localhost:8080/api/tareas/${editando}`
        : "http://localhost:8080/api/tareas";
      
      const method = editando ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tareaData),
      });

      if (!response.ok) throw new Error("Error al guardar tarea");

      const tareaGuardada = await response.json();

      if (editando) {
        setTareas(tareas.map(t => t.id === editando ? tareaGuardada : t));
      } else {
        setTareas([...tareas, tareaGuardada]);
      }

      limpiarFormulario();
      setError(null);
    } catch (error) {
      console.error("Error al guardar tarea:", error);
      setError(editando ? "Error al actualizar la tarea" : "Error al agregar la tarea");
    } finally {
      setLoading(false);
    }
  };

  const eliminarTarea = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar esta tarea?")) return;

    try {
      const response = await fetch(`http://localhost:8080/api/tareas/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setTareas(tareas.filter((tarea) => tarea.id !== id));
        setError(null);
      } else {
        throw new Error("Error al eliminar");
      }
    } catch (error) {
      console.error("Error al eliminar tarea:", error);
      setError("Error al eliminar la tarea");
    }
  };

  const editarTarea = (tarea) => {
    setTitulo(tarea.titulo);
    setDescripcion(tarea.descripcion);
    setEstado(tarea.estado);
    setPrioridad(tarea.prioridad);
    
    if (tarea.fechaVencimiento) {
      const fecha = new Date(tarea.fechaVencimiento);
      const fechaLocal = new Date(fecha.getTime() - fecha.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16);
      setFechaVencimiento(fechaLocal);
    } else {
      setFechaVencimiento("");
    }
    
    setEditando(tarea.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tareasFiltradas = filtroEstado === "TODOS" 
    ? tareas 
    : tareas.filter(t => t.estado === filtroEstado);

  const stats = {
    total: tareas.length,
    pendientes: tareas.filter(t => t.estado === "PENDIENTE").length,
    enProgreso: tareas.filter(t => t.estado === "EN_PROGRESO").length,
    completadas: tareas.filter(t => t.estado === "COMPLETADA").length,
    vencidas: tareas.filter(t => estaVencida(t.fechaVencimiento, t.estado)).length,
  };

  return (
    <div style={{ backgroundColor: '#1a1d2e', minHeight: '100vh' }}>
      <style>{`
        .bg-dark-custom { background-color: #22264b !important; }
        .bg-card { background-color: #2a2f4f !important; }
        .text-muted-custom { color: #9ca3af !important; }
        .border-custom { border-color: #374151 !important; }
        
        .badge-alta { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); }
        .badge-media { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); }
        .badge-baja { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
        
        .badge-pendiente { background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); }
        .badge-progreso { background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); }
        .badge-completada { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
        .badge-vencida { background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%); }
        
        .stat-card {
          background: linear-gradient(135deg, #2a2f4f 0%, #22264b 100%);
          border: 1px solid #374151;
          transition: all 0.3s ease;
        }
        
        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        }
        
        .task-row {
          background-color: #2a2f4f;
          border-bottom: 1px solid #374151;
          transition: all 0.2s ease;
        }
        
        .task-row:hover {
          background-color: #323751;
          transform: translateX(5px);
        }
        
        .task-card {
          background: linear-gradient(135deg, #2a2f4f 0%, #22264b 100%);
          border: 1px solid #374151;
          transition: all 0.3s ease;
        }
        
        .task-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
          border-color: #4f46e5;
        }
        
        .form-control, .form-select {
          background-color: #2a2f4f !important;
          border-color: #374151 !important;
          color: #e5e7eb !important;
        }
        
        .form-control:focus, .form-select:focus {
          background-color: #323751 !important;
          border-color: #6366f1 !important;
          color: #fff !important;
          box-shadow: 0 0 0 0.25rem rgba(99, 102, 241, 0.25) !important;
        }
        
        .btn-primary-custom {
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
          border: none;
          transition: all 0.3s ease;
        }
        
        .btn-primary-custom:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(99, 102, 241, 0.4);
        }
        
        .btn-success-custom {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          border: none;
        }
        
        .btn-danger-custom {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          border: none;
        }
        
        .priority-indicator {
          width: 4px;
          height: 100%;
          position: absolute;
          left: 0;
          top: 0;
          border-radius: 4px 0 0 4px;
        }
        
        .priority-alta { background: linear-gradient(to bottom, #ef4444, #dc2626); }
        .priority-media { background: linear-gradient(to bottom, #f59e0b, #d97706); }
        .priority-baja { background: linear-gradient(to bottom, #10b981, #059669); }
      `}</style>

      <div className="container-fluid py-4">
        {/* Header */}
        <div className="row mb-4">
          <div className="col">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="text-white mb-1" style={{ fontSize: '2rem', fontWeight: '700' }}>
                  📋 Task Manager
                </h1>
                <p className="text-muted-custom mb-0">Sistema de Gestión de Tareas</p>
              </div>
              <div className="d-flex gap-2">
                <button
                  className={`btn ${vistaActual === 'table' ? 'btn-primary-custom' : 'btn-outline-light'}`}
                  onClick={() => setVistaActual('table')}
                >
                  📊 Tabla
                </button>
                <button
                  className={`btn ${vistaActual === 'cards' ? 'btn-primary-custom' : 'btn-outline-light'}`}
                  onClick={() => setVistaActual('cards')}
                >
                  🗂️ Tarjetas
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="row mb-4 g-3">
          <div className="col-6 col-md">
            <div className="stat-card rounded-3 p-3 text-center">
              <div className="fs-2 fw-bold text-white">{stats.total}</div>
              <div className="text-muted-custom small">Total</div>
            </div>
          </div>
          <div className="col-6 col-md">
            <div className="stat-card rounded-3 p-3 text-center">
              <div className="fs-2 fw-bold" style={{ color: '#6366f1' }}>{stats.pendientes}</div>
              <div className="text-muted-custom small">Pendientes</div>
            </div>
          </div>
          <div className="col-6 col-md">
            <div className="stat-card rounded-3 p-3 text-center">
              <div className="fs-2 fw-bold" style={{ color: '#8b5cf6' }}>{stats.enProgreso}</div>
              <div className="text-muted-custom small">En Progreso</div>
            </div>
          </div>
          <div className="col-6 col-md">
            <div className="stat-card rounded-3 p-3 text-center">
              <div className="fs-2 fw-bold" style={{ color: '#10b981' }}>{stats.completadas}</div>
              <div className="text-muted-custom small">Completadas</div>
            </div>
          </div>
          <div className="col-6 col-md">
            <div className="stat-card rounded-3 p-3 text-center">
              <div className="fs-2 fw-bold" style={{ color: '#ef4444' }}>{stats.vencidas}</div>
              <div className="text-muted-custom small">Vencidas</div>
            </div>
          </div>
        </div>

        {/* Mensajes de error */}
        {error && (
          <div className="alert alert-danger alert-dismissible fade show">
            <strong>⚠️ Error:</strong> {error}
            <button type="button" className="btn-close" onClick={() => setError(null)}></button>
          </div>
        )}

        {/* Formulario */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="bg-card rounded-3 p-4 border border-custom">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="text-white mb-0">
                  {editando ? "✏️ Editar Tarea" : "➕ Nueva Tarea"}
                </h4>
                {editando && (
                  <button className="btn btn-sm btn-outline-light" onClick={limpiarFormulario}>
                    ✕ Cancelar
                  </button>
                )}
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label text-white fw-semibold">
                    Título <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    placeholder="Ej: Completar informe mensual"
                    disabled={loading}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label text-white fw-semibold">
                    Descripción <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder="Describe los detalles..."
                    disabled={loading}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label text-white fw-semibold">Estado</label>
                  <select className="form-select" value={estado} onChange={(e) => setEstado(e.target.value)} disabled={loading}>
                    <option value="PENDIENTE">Pendiente</option>
                    <option value="EN_PROGRESO">En Progreso</option>
                    <option value="COMPLETADA">Completada</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label text-white fw-semibold">Prioridad</label>
                  <select className="form-select" value={prioridad} onChange={(e) => setPrioridad(e.target.value)} disabled={loading}>
                    <option value="BAJA">🟢 Baja</option>
                    <option value="MEDIA">🟡 Media</option>
                    <option value="ALTA">🔴 Alta</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label text-white fw-semibold">Fecha Vencimiento</label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    value={fechaVencimiento}
                    onChange={(e) => setFechaVencimiento(e.target.value)}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="mt-3">
                <button className="btn btn-primary-custom text-white fw-semibold px-4" onClick={agregarTarea} disabled={loading}>
                  {loading ? (
                    <><span className="spinner-border spinner-border-sm me-2"></span>Guardando...</>
                  ) : (
                    <>{editando ? "💾 Actualizar Tarea" : "➕ Agregar Tarea"}</>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="row mb-3">
          <div className="col-12">
            <div className="bg-card rounded-3 p-3 border border-custom">
              <div className="row align-items-center g-3">
                <div className="col-auto">
                  <span className="text-white fw-semibold">🔍 Filtrar:</span>
                </div>
                <div className="col-md-3">
                  <select className="form-select" value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
                    <option value="TODOS">Todas las tareas</option>
                    <option value="PENDIENTE">Pendientes</option>
                    <option value="EN_PROGRESO">En Progreso</option>
                    <option value="COMPLETADA">Completadas</option>
                  </select>
                </div>
                <div className="col-auto ms-auto">
                  <span className="badge badge-pendiente px-3 py-2">{tareasFiltradas.length} tareas</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vista de Tabla */}
        {vistaActual === 'table' && (
          <div className="row">
            <div className="col-12">
              <div className="bg-card rounded-3 border border-custom overflow-hidden">
                <div className="table-responsive">
                  <table className="table table-dark table-hover mb-0">
                    <thead style={{ backgroundColor: '#1a1d2e' }}>
                      <tr>
                        <th className="text-white fw-semibold">ID</th>
                        <th className="text-white fw-semibold">Título</th>
                        <th className="text-white fw-semibold">Descripción</th>
                        <th className="text-white fw-semibold">Estado</th>
                        <th className="text-white fw-semibold">Prioridad</th>
                        <th className="text-white fw-semibold">Creación</th>
                        <th className="text-white fw-semibold">Vencimiento</th>
                        <th className="text-white fw-semibold">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tareasFiltradas.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="text-center py-5">
                            <div className="text-muted-custom">
                              {tareas.length === 0 ? "No hay tareas registradas" : "No hay tareas con este filtro"}
                            </div>
                          </td>
                        </tr>
                      ) : (
                        tareasFiltradas.map((tarea) => {
                          const vencida = estaVencida(tarea.fechaVencimiento, tarea.estado);
                          return (
                            <tr key={tarea.id} className="task-row" style={{ position: 'relative' }}>
                              <div
                                className={`priority-indicator priority-${tarea.prioridad.toLowerCase()}`}
                              ></div>
                              <td className="text-white fw-bold">{tarea.id}</td>
                              <td>
                                <div className="text-white fw-semibold">{tarea.titulo}</div>
                                {vencida && <span className="badge badge-vencida mt-1">¡Vencida!</span>}
                              </td>
                              <td className="text-muted-custom small">{tarea.descripcion}</td>
                              <td>
                                <span className={`badge badge-${tarea.estado === 'PENDIENTE' ? 'pendiente' : tarea.estado === 'EN_PROGRESO' ? 'progreso' : 'completada'}`}>
                                  {tarea.estado.replace('_', ' ')}
                                </span>
                              </td>
                              <td>
                                <span className={`badge badge-${tarea.prioridad.toLowerCase()}`}>
                                  {tarea.prioridad}
                                </span>
                              </td>
                              <td className="text-muted-custom small">{formatearFechaCorta(tarea.fechaCreacion)}</td>
                              <td className={vencida ? "text-danger fw-bold small" : "text-muted-custom small"}>
                                {formatearFechaCorta(tarea.fechaVencimiento)}
                              </td>
                              <td>
                                <div className="d-flex gap-1">
                                  <button
                                    className="btn btn-sm btn-primary-custom"
                                    onClick={() => editarTarea(tarea)}
                                    title="Editar"
                                  >
                                    ✏️
                                  </button>
                                  <button
                                    className="btn btn-sm btn-danger-custom"
                                    onClick={() => eliminarTarea(tarea.id)}
                                    title="Eliminar"
                                  >
                                    🗑️
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Vista de Tarjetas */}
        {vistaActual === 'cards' && (
          <div className="row g-3">
            {tareasFiltradas.length === 0 ? (
              <div className="col-12">
                <div className="text-center py-5">
                  <div className="text-muted-custom">
                    {tareas.length === 0 ? "No hay tareas registradas" : "No hay tareas con este filtro"}
                  </div>
                </div>
              </div>
            ) : (
              tareasFiltradas.map((tarea) => {
                const vencida = estaVencida(tarea.fechaVencimiento, tarea.estado);
                return (
                  <div key={tarea.id} className="col-md-6 col-lg-4">
                    <div className="task-card rounded-3 p-3" style={{ position: 'relative' }}>
                      <div className={`priority-indicator priority-${tarea.prioridad.toLowerCase()}`}></div>
                      
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <h5 className="text-white mb-1">{tarea.titulo}</h5>
                          <p className="text-muted-custom small mb-0">{tarea.descripcion}</p>
                        </div>
                        <span className="badge badge-pendiente">{tarea.id}</span>
                      </div>

                      <div className="d-flex gap-2 mb-3 flex-wrap">
                        <span className={`badge badge-${tarea.estado === 'PENDIENTE' ? 'pendiente' : tarea.estado === 'EN_PROGRESO' ? 'progreso' : 'completada'}`}>
                          {tarea.estado.replace('_', ' ')}
                        </span>
                        <span className={`badge badge-${tarea.prioridad.toLowerCase()}`}>
                          {tarea.prioridad}
                        </span>
                        {vencida && <span className="badge badge-vencida">¡Vencida!</span>}
                      </div>

                      <div className="border-top border-custom pt-2 mb-2">
                        <div className="d-flex justify-content-between text-muted-custom small">
                          <div>
                            <div>📅 Creación</div>
                            <div className="text-white">{formatearFechaCorta(tarea.fechaCreacion)}</div>
                          </div>
                          <div className="text-end">
                            <div>⏰ Vencimiento</div>
                            <div className={vencida ? "text-danger fw-bold" : "text-white"}>
                              {formatearFechaCorta(tarea.fechaVencimiento)}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-primary-custom flex-grow-1"
                          onClick={() => editarTarea(tarea)}
                        >
                          ✏️ Editar
                        </button>
                        <button
                          className="btn btn-sm btn-danger-custom"
                          onClick={() => eliminarTarea(tarea.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;