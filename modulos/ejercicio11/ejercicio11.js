// Creamos una función llamada generarResumen
// Recibe un objeto mensaje con varios datos
// Usamos destructuring para extraer remitente, contenido y fecha
// Retornamos un objeto resumen con la información puntual
function generarResumen(mensaje) {
  const { remitente, contenido, fecha } = mensaje;

  // Creamos un contenido breve (ejemplo: primeros 20 caracteres)
  const contenidoBreve = contenido.length > 20 
    ? contenido.substring(0, 20) + "..." 
    : contenido;

  return {
    remitente,
    contenidoBreve,
    fecha
  };
}

// Exportamos la función
export { generarResumen };
