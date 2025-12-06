// Creamos una función llamada analizarGastos
// Recibe un arreglo de objetos con { categoria, monto }
// Calcula el total gastado, la categoría más costosa y alertas de desbalance financiero
function analizarGastos(gastos) {
  // Objeto para acumular montos por categoría
  const resumenCategorias = {};

  // Sumar montos por categoría
  for (const gasto of gastos) {
    if (!resumenCategorias[gasto.categoria]) {
      resumenCategorias[gasto.categoria] = 0;
    }
    resumenCategorias[gasto.categoria] += gasto.monto;
  }

  // Calcular el total gastado
  const totalGastado = Object.values(resumenCategorias).reduce((acc, val) => acc + val, 0);

  // Encontrar la categoría más costosa
  let categoriaMasCostosa = null;
  let maxMonto = 0;
  for (const [categoria, monto] of Object.entries(resumenCategorias)) {
    if (monto > maxMonto) {
      maxMonto = monto;
      categoriaMasCostosa = categoria;
    }
  }

  // Verificar si alguna categoría supera el 40% del gasto total
  const alertas = [];
  for (const [categoria, monto] of Object.entries(resumenCategorias)) {
    const porcentaje = (monto / totalGastado) * 100;
    if (porcentaje > 40) {
      alertas.push(`La categoría "${categoria}" supera el 40% del gasto total (${porcentaje.toFixed(1)}%).`);
    }
  }

  // Retornar el reporte financiero
  return {
    totalGastado,
    categoriaMasCostosa,
    alertas
  };
}

// Exportamos la función
export { analizarGastos };
