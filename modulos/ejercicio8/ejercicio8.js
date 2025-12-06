// Creamos una función llamada buscarCursos
// Recibe un catálogo (array de objetos) y un callback que define el criterio de búsqueda
// Usamos filter() con el callback para retornar los cursos encontrados
function buscarCursos(catalogo, callback) {
  return catalogo.filter(callback);
}

// Exportamos la función
export { buscarCursos };
