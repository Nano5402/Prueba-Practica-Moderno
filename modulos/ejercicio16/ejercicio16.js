// Función principal analizarUsuarios
// Recibe un arreglo de usuarios y un callback de análisis
// El callback retorna { sospechoso, nivel, motivo }
// Clasifica usuarios por nivel de riesgo y genera un informe global
function analizarUsuarios(usuarios, callback) {
  // Aplicamos el callback a cada usuario
  const resultados = usuarios.map(usuario => {
    const analisis = callback(usuario);
    return { ...usuario, ...analisis };
  });

  // Clasificamos por nivel de riesgo
  const informe = {
    bajoRiesgo: resultados.filter(u => u.nivel >= 1 && u.nivel <= 2),
    medioRiesgo: resultados.filter(u => u.nivel === 3),
    altoRiesgo: resultados.filter(u => u.nivel >= 4),
  };

  return { resultados, informe };
}

// Exportamos la función
export { analizarUsuarios };
