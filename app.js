// Aqui ponemos los imports de las funciones que realicemos para que se puedan ejecutar
import { validarAsistencia, calcularInventario, calcularPromedio, ordenarProductos, validarUsuario, calcularSalarioBase, calcularDeducciones, calcularNeto,
 registrarProductos, } from "./modulos/index.js";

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


// // Ejercicio 4
// // Pedimos al usuario la cantidad de productos
// const cantidad = parseInt(prompt("¿Cuántos productos desea ingresar?"));

// // Creamos un arreglo vacío para almacenar los objetos
// const productos = [];

// // Usamos un ciclo for para pedir cada producto y su precio
// for (let i = 0; i < cantidad; i++) {
//   const nombre = prompt(`Ingrese el nombre del producto #${i + 1}:`);
//   const precio = parseFloat(prompt(`Ingrese el precio del producto "${nombre}":`));

//   // Creamos un objeto y lo agregamos al arreglo
//   productos.push({ nombre, precio });
// }

// // Llamamos a la función ordenarProductos con el arreglo de objetos
// const resultado = ordenarProductos(productos);

// // Mostramos los resultados
// alert(
//   `Productos ordenados (mayor a menor por precio):\n` +
//   resultado.ordenados.map(p => `${p.nombre}: $${p.precio}`).join("\n") +
//   `\n\nProducto más caro: ${resultado.productoMaximo.nombre} ($${resultado.productoMaximo.precio})` +
//   `\nProducto más barato: ${resultado.productoMinimo.nombre} ($${resultado.productoMinimo.precio})`
// );

// console.log("Productos originales:", productos);
// console.log("Productos ordenados (mayor a menor por precio):", resultado.ordenados);
// console.log("Producto más caro:", resultado.productoMaximo);
// console.log("Producto más barato:", resultado.productoMinimo);

// // Ejercicio 5
// // Pedimos los datos del usuario
// const nombre = prompt("Ingrese el nombre del usuario:");
// const estado = prompt("Ingrese el estado del usuario (activo/inactivo):");
// const rol = prompt("Ingrese el rol del usuario (admin/editor/lector):");

// // Creamos el objeto usuario
// const usuario = { nombre, estado, rol };

// // Validamos el usuario
// const resultado = validarUsuario(usuario);

// // Mostramos el resultado
// alert(`${resultado.acceso}\n${resultado.permisos}`);
// console.log(resultado.acceso);
// console.log(resultado.permisos);

// // Ejercicio 6
// // Pedimos al usuario los datos
// const valorHora = parseFloat(prompt("Ingrese el valor de la hora: "));
// const horasTrabajadas = parseInt(prompt("Ingrese la cantidad de horas trabajadas: "));

// // Usamos las funciones exportadas
// const salarioBase = calcularSalarioBase(valorHora, horasTrabajadas);
// const deducciones = calcularDeducciones(salarioBase);
// const salarioNeto = calcularNeto(salarioBase, deducciones);

// // Mostramos los resultados
// console.log(`Salario base: $${salarioBase}`);
// console.log(`Deducciones: $${deducciones}`);
// console.log(`Salario neto: $${salarioNeto}`);

// Ejercicio 7

// Pedimos al usuario cuántos productos quiere ingresar
const cantidad = parseInt(prompt("¿Cuántos productos desea registrar?"));

// Creamos un arreglo vacío para almacenar los productos
const productos = [];

// Usamos un ciclo for para pedir cada producto
for (let i = 0; i < cantidad; i++) {
  const producto = prompt(`Ingrese el nombre del producto #${i + 1}:`);
  productos.push(producto);
}

// Registramos los productos usando la función con parámetros rest
const listaFinal = registrarProductos(...productos);

// Mostramos la lista final sin duplicados
alert(`Lista final de productos sin duplicados:\n${listaFinal.join(", ")}`);
console.log("Lista final de productos sin duplicados:", listaFinal);
