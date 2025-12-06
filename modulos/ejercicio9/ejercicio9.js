// Creamos una función llamada procesarPagos
// Recibe un arreglo de pagos y un callback que define la regla de aprobación
// Cada pago se marca como aprobado o rechazado según el callback
function procesarPagos(pagos, callback) {
  return pagos.map(pago => {
    const aprobado = callback(pago);
    return {
      ...pago,
      estado: aprobado ? "Aprobado" : "Rechazado"
    };
  });
}

// Exportamos la función
export { procesarPagos };
