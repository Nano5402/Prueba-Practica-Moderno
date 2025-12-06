// Creamos una función llamada registrarProductos
// Usamos parámetros rest (...productos) para recibir un número indefinido de productos
// Validamos duplicados usando un Set (estructura que no permite valores repetidos)
// Retornamos la lista final de productos sin duplicados
function registrarProductos(...productos) {
  // Creamos un Set para eliminar duplicados automáticamente
  const productosUnicos = new Set(productos);

  // Convertimos el Set nuevamente a un arreglo
  return Array.from(productosUnicos);
}

// Exportamos la función para usarla en otros archivos
export { registrarProductos };
