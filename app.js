// Aqui ponemos los imports de las funciones que realicemos para que se puedan ejecutar
import { validarAsistencia, calcularInventario, calcularPromedio } from "./modulos/index.js";

// Ejercicio 1:
// // Declaramos una constante con un Array de estudiantes
// const estudiantes = ["Fernando", "Geraldo", "Ana", "Nicolle", "Manuel", "Wilmer", "Dario", "Jhon", "Sebastian", "Santiago", "Paulo"];

// // Lo siguiente que es la funcion esta en el archivo ejercicio1.js

// // Siguiendo los comentarios que tenía en el archivo de ejercicio1.js
// // Aquí creamos un prompt para que el usuario pueda ingresar el nombre del aprendiz que desea validar
// const nombreBuscado = prompt("Ingrese el nombre del aprendiz:");

// // Llamamos a la función validarAsistencia pasando el array de estudiantes y el nombre ingresado
// const resultado = validarAsistencia(estudiantes, nombreBuscado);

// // Mostramos el resultado en la consola para pruebas
// console.log(resultado);

// // Mostramos el resultado en pantalla con un alert para que el usuario lo vea directamente
// alert(resultado);


//Ejercicio 2:
// Aquí pedimos al usuario los valores con prompt
// const cantidadInicial = parseInt(prompt("Ingrese la cantidad inicial del producto:"));
// const cantidadVendida = parseInt(prompt("Ingrese la cantidad vendida:"));
// const cantidadRecibida = parseInt(prompt("Ingrese la cantidad recibida en reposición:"));

// // Llamamos a la función calcularInventario con los valores ingresados
// const resultado = calcularInventario(cantidadInicial, cantidadVendida, cantidadRecibida);

// // Mostramos el resultado en consola y en pantalla con alert
// console.log(resultado);
// alert(resultado);


// //Ejercicio 3
// // Pedimos al usuario la cantidad de notas que desea ingresar
// const cantidad = parseInt(prompt("¿Cuántas notas desea ingresar?"));

// // Creamos un arreglo vacío para almacenar las notas
// const notas = [];

// // Usamos un ciclo for para pedir cada nota al usuario
// for (let i = 0; i < cantidad; i++) {
//     const nota = parseFloat(prompt("Ingrese la nota " + (i + 1) + ":"));
//     notas.push(nota);
// }

// // Llamamos a la función calcularPromedio con el arreglo de notas
// const resultado = calcularPromedio(notas);

// // Mostramos el resultado en pantalla con alert
// alert(`Su promedio final es: ${resultado.promedio.toFixed(1)}\nRendimiento: ${resultado.rendimiento}`);

// // También mostramos el resultado en consola para pruebas
// console.log(`Su promedio final es: ${resultado.promedio.toFixed(1)}\nRendimiento: ${resultado.rendimiento}`);


// Ejercicio 4
// Pedimos al usuario la cantidad de precios
const cantidad = parseInt(prompt("¿Cuántos precios desea ingresar?"));

// Creamos un arreglo vacío para almacenar los precios
const precios = [];

// Usamos un ciclo for para pedir cada precio al usuario
for (let i = 0; i < cantidad; i++) {
  const precio = parseFloat(prompt("Ingrese el precio " + (i + 1) + ":"));
  precios.push(precio);
}

// Llamamos a la función ordenarPrecios con el arreglo de precios
const resultado = ordenarPrecios(precios);

// Mostramos el arreglo ordenado y los valores extremos
alert(`Precios ordenados (mayor a menor): ${resultado.ordenados.join(", ")}\nPrecio más alto: ${resultado.precioMaximo}\nPrecio más bajo: ${resultado.precioMinimo}`);

console.log("Precios ordenados (mayor a menor):", resultado.ordenados);
console.log("Precio más alto:", resultado.precioMaximo);
console.log("Precio más bajo:", resultado.precioMinimo);
