// Función para filtrar proyectos activos
function filtrarActivos(proyectos) {
  return proyectos.filter(p => p.estado.toLowerCase() === "activo");
}

// Función para contar participantes de un proyecto
function contarParticipantes(proyecto) {
  return proyecto.participantes.length;
}

// Función para evaluar un proyecto según un callback
function evaluarProyecto(proyecto, callback) {
  return callback(proyecto);
}

// Función principal que integra las anteriores
function generarInforme(proyectos, callback) {
  const activos = filtrarActivos(proyectos);

  return activos.map(proyecto => {
    const numParticipantes = contarParticipantes(proyecto);
    const estadoFinal = evaluarProyecto(proyecto, callback);

    return {
      nombre: proyecto.nombre,
      participantes: numParticipantes,
      estadoFinal
    };
  });
}

// Exportamos las funciones
export { filtrarActivos, contarParticipantes, evaluarProyecto, generarInforme };
