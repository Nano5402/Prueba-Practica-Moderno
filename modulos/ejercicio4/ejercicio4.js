// Creamos una función llamada ordenarProductos
// Esta función recibe un arreglo de objetos con { nombre, precio }
// Usamos sort() sobre una copia para no mutar el arreglo original
// Ordenamos de mayor a menor por el campo precio
// Luego identificamos el producto con el precio más alto y el más bajo
function ordenarProductos(productos) {
  // Creamos una copia para respetar la inmutabilidad
  const copia = [...productos];

  // Ordenamos de mayor a menor por precio
  const ordenados = copia.sort((a, b) => b.precio - a.precio);

  // El producto más caro será el primero
  const productoMaximo = ordenados[0];
  // El producto más barato será el último
  const productoMinimo = ordenados[ordenados.length - 1];

  // Retornamos un objeto con el arreglo ordenado y los extremos
  return {
    ordenados,
    productoMaximo,
    productoMinimo
  };
}

// Exportamos la función
export { ordenarProductos };