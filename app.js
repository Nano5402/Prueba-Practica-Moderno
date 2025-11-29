// Aqui ponemos los imports de las funciones que realicemos para que se puedan ejecutar
import { validarAsistencia, calcularInventario, } from "./modulos/index.js";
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
const cantidadInicial = parseInt(prompt("Ingrese la cantidad inicial del producto:"));
const cantidadVendida = parseInt(prompt("Ingrese la cantidad vendida:"));
const cantidadRecibida = parseInt(prompt("Ingrese la cantidad recibida en reposición:"));

// Llamamos a la función calcularInventario con los valores ingresados
const resultado = calcularInventario(cantidadInicial, cantidadVendida, cantidadRecibida);

// Mostramos el resultado en consola y en pantalla con alert
console.log(resultado);
alert(resultado);
