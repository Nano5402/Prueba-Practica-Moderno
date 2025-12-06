// Creamos una función llamada fusionarUsuarios
// Recibe dos arreglos de usuarios (sistemaA y sistemaB)
// Usa el operador spread para fusionar ambas listas
// Valida duplicados por documento y conserva el usuario con mayor información
function fusionarUsuarios(sistemaA, sistemaB) {
  // Fusionamos ambas listas con spread
  const fusionados = [...sistemaA, ...sistemaB];

  // Creamos un objeto auxiliar para validar duplicados por documento
  const usuariosMap = {};

  for (const usuario of fusionados) {
    const doc = usuario.documento;

    // Si el documento no existe aún, lo agregamos
    if (!usuariosMap[doc]) {
      usuariosMap[doc] = usuario;
    } else {
      // Si ya existe, conservamos el que tenga más información (más atributos)
      const actual = usuariosMap[doc];
      const nuevo = usuario;

      // Comparamos cantidad de claves (atributos)
      if (Object.keys(nuevo).length > Object.keys(actual).length) {
        usuariosMap[doc] = nuevo;
      }
    }
  }

  // Retornamos la lista depurada
  return Object.values(usuariosMap);
}

// Exportamos la función
export { fusionarUsuarios };
