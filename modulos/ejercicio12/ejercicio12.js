// Creamos una función llamada seleccionarPaciente
// Recibe un arreglo de pacientes con { nombre, edad, prioridad }
// Busca el paciente con mayor prioridad y, en caso de empate, el de mayor edad
function seleccionarPaciente(pacientes) {
  // Ordenamos primero por prioridad descendente y luego por edad descendente
  pacientes.sort((a, b) => {
    if (b.prioridad === a.prioridad) {
      return b.edad - a.edad; // Si la prioridad es igual, gana el mayor en edad
    }
    return b.prioridad - a.prioridad; // Si no, gana el de mayor prioridad
  });

  // El primero del arreglo ya es el paciente seleccionado
  return pacientes[0];
}

// Exportamos la función
export { seleccionarPaciente };
