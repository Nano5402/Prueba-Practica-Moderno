// Función principal generarRecomendaciones
// Recibe un arreglo de cursos y un callback que define la lógica de recomendación
// El callback retorna un número de prioridad (0 = no recomendado)
// La función filtra cursos con prioridad > 0, los ordena y retorna la lista final
function generarRecomendaciones(cursos, callback) {
  // Aplicamos el callback a cada curso y añadimos la prioridad
  const cursosConPrioridad = cursos.map(curso => {
    const prioridad = callback(curso);
    return { ...curso, prioridad };
  });

  // Filtramos solo los cursos con prioridad mayor a 0
  const recomendados = cursosConPrioridad.filter(curso => curso.prioridad > 0);

  // Ordenamos de mayor a menor prioridad
  recomendados.sort((a, b) => b.prioridad - a.prioridad);

  return recomendados;
}

// Exportamos la función
export { generarRecomendaciones };
