// Declaramos una constante con un Array de estudiantes
const estudiantes = ["Fernando", "Geraldo", "Ana", "Nicolle", "Manuel", "Wilmer", "Dario", "Jhon", "Sebastian", "Santiago", "Paulo"];

// Creamos una función llamada validarAsistencia donde tenemos como parámetros la lista y el nombre
// Dentro de la función usamos el método includes para verificar si el nombre está en el arreglo
// Si está, retornamos un mensaje indicando que el aprendiz está en la lista
// Si no está, retornamos un mensaje indicando que el aprendiz no está en la lista
function validarAsistencia(lista, nombre) {
  return lista.includes(nombre) ? `El aprendiz "${nombre}" está en la lista.` : `El aprendiz "${nombre}" no está en la lista.`;
}

// Aquí creamos un prompt para que el usuario pueda ingresar el nombre del aprendiz que desea validar
const nombreBuscado = prompt("Ingrese el nombre del aprendiz:");

// Llamamos a la función validarAsistencia pasando el array de estudiantes y el nombre ingresado
const resultado = validarAsistencia(estudiantes, nombreBuscado);

// Mostramos el resultado en la consola para pruebas
console.log(resultado);

// Mostramos el resultado en pantalla con un alert para que el usuario lo vea directamente
alert(resultado);
