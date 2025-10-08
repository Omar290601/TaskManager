// Formatear fecha para mostrar en la UI
export const formatearFecha = (fecha) => {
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
    console.error("Error al formatear fecha:", error);
    return "-";
  }
};

// Convertir fecha del backend al formato datetime-local para inputs
export const fechaParaInput = (fecha) => {
  if (!fecha) return "";
  
  try {
    const date = new Date(fecha);
    if (isNaN(date.getTime())) return "";
    
    // Ajustar por zona horaria
    const fechaLocal = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return fechaLocal.toISOString().slice(0, 16);
  } catch (error) {
    console.error("Error al convertir fecha para input:", error);
    return "";
  }
};

// Verificar si una tarea está vencida
export const estaVencida = (fechaVencimiento, estado) => {
  if (!fechaVencimiento || estado === "COMPLETADA") return false;
  
  try {
    const fechaVenc = new Date(fechaVencimiento);
    const ahora = new Date();
    return fechaVenc < ahora;
  } catch (error) {
    return false;
  }
};

// Obtener días restantes hasta vencimiento
export const diasRestantes = (fechaVencimiento) => {
  if (!fechaVencimiento) return null;
  
  try {
    const fechaVenc = new Date(fechaVencimiento);
    const ahora = new Date();
    const diferencia = fechaVenc - ahora;
    const dias = Math.ceil(diferencia / (1000 * 60 * 60 * 24));
    
    return dias;
  } catch (error) {
    return null;
  }
};

// Obtener color según prioridad
export const getColorPrioridad = (prioridad) => {
  const colores = {
    ALTA: "danger",
    MEDIA: "warning", 
    BAJA: "success"
  };
  return colores[prioridad] || "secondary";
};

// Obtener color según estado
export const getColorEstado = (estado) => {
  const colores = {
    PENDIENTE: "secondary",
    EN_PROGRESO: "primary",
    COMPLETADA: "success"
  };
  return colores[estado] || "secondary";
};

// Obtener badge de estado traducido
export const getEstadoTexto = (estado) => {
  const textos = {
    PENDIENTE: "Pendiente",
    EN_PROGRESO: "En Progreso",
    COMPLETADA: "Completada"
  };
  return textos[estado] || estado;
};