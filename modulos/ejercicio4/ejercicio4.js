// Creamos una función llamada ordenarPrecios
// Esta función recibe un arreglo de precios
// Usamos el método sort() para ordenarlos de mayor a menor
// Luego identificamos el precio más alto y el más bajo
function ordenarPrecios(precios) {
  // Ordenamos de mayor a menor usando sort con función de comparación
  const ordenados = precios.sort((a, b) => b - a);

  // El precio más alto será el primer elemento
  const precioMaximo = ordenados[0];

  // El precio más bajo será el último elemento
  const precioMinimo = ordenados[ordenados.length - 1];

  // Retornamos un objeto con el arreglo ordenado y los valores extremos
  return {
    ordenados,
    precioMaximo,
    precioMinimo
  };
}

// Exportamos la función para usarla en otros archivos
export { ordenarPrecios };
