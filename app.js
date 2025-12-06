// Aqui ponemos los imports de las funciones que realicemos para que se puedan ejecutar
import { validarAsistencia, calcularInventario, calcularPromedio, ordenarProductos, validarUsuario, calcularSalarioBase, calcularDeducciones, calcularNeto,
 registrarProductos, buscarCursos, procesarPagos, fusionarUsuarios, generarResumen, seleccionarPaciente, analizarGastos, filtrarActivos, contarParticipantes, 
 evaluarProyecto, generarInforme, } from "./modulos/index.js";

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

// // Ejercicio 7

// // Pedimos al usuario cuántos productos quiere ingresar
// const cantidad = parseInt(prompt("¿Cuántos productos desea registrar?"));

// // Creamos un arreglo vacío para almacenar los productos
// const productos = [];

// // Usamos un ciclo for para pedir cada producto
// for (let i = 0; i < cantidad; i++) {
//   const producto = prompt(`Ingrese el nombre del producto #${i + 1}:`);
//   productos.push(producto);
// }

// // Registramos los productos usando la función con parámetros rest
// const listaFinal = registrarProductos(...productos);

// // Mostramos la lista final sin duplicados
// alert(`Lista final de productos sin duplicados:\n${listaFinal.join(", ")}`);
// console.log("Lista final de productos sin duplicados:", listaFinal);

// // Ejercicio 8

// // Pedimos al usuario la cantidad de cursos
// const cantidad = parseInt(prompt("¿Cuántos cursos desea registrar?"));

// // Creamos un arreglo vacío para almacenar los cursos
// const catalogo = [];

// // Usamos un ciclo for para pedir los datos de cada curso
// for (let i = 0; i < cantidad; i++) {
//   const nombre = prompt(`Ingrese el nombre del curso #${i + 1}:`);
//   const categoria = prompt(`Ingrese la categoría del curso "${nombre}":`);
//   const duracion = parseInt(prompt(`Ingrese la duración en horas del curso "${nombre}":`));

//   // Creamos un objeto curso y lo agregamos al catálogo
//   catalogo.push({ nombre, categoria, duracion });
// }

// // Ejemplo de criterios de búsqueda usando callbacks
// // Buscar por categoría
// const categoriaBuscada = prompt("Ingrese la categoría que desea filtrar:");
// const cursosPorCategoria = buscarCursos(catalogo, curso => curso.categoria.toLowerCase() === categoriaBuscada.toLowerCase());

// // Buscar por duración mínima
// const duracionMinima = parseInt(prompt("Ingrese la duración mínima en horas para filtrar:"));
// const cursosPorDuracion = buscarCursos(catalogo, curso => curso.duracion >= duracionMinima);

// // Buscar por coincidencia en el nombre
// const nombreCoincidencia = prompt("Ingrese una palabra clave para buscar en nombres:");
// const cursosPorNombre = buscarCursos(catalogo, curso => curso.nombre.toLowerCase().includes(nombreCoincidencia.toLowerCase()));

// // Mostramos los resultados
// alert(
//   `Cursos por categoría (${categoriaBuscada}):\n${cursosPorCategoria.map(c => c.nombre).join(", ") || "Ninguno"}\n\n` +
//   `Cursos con duración >= ${duracionMinima} horas:\n${cursosPorDuracion.map(c => c.nombre).join(", ") || "Ninguno"}\n\n` +
//   `Cursos que contienen "${nombreCoincidencia}" en el nombre:\n${cursosPorNombre.map(c => c.nombre).join(", ") || "Ninguno"}`
// );

// console.log("Cursos por categoría:", cursosPorCategoria);
// console.log("Cursos por duración mínima:", cursosPorDuracion);
// console.log("Cursos por coincidencia en nombre:", cursosPorNombre);

// // Ejercicio 9

// // Pedimos al usuario la cantidad de pagos
// const cantidad = parseInt(prompt("¿Cuántos pagos desea registrar?"));

// // Creamos un arreglo vacío para almacenar los pagos
// const pagos = [];

// // Usamos un ciclo for para pedir los datos de cada pago
// for (let i = 0; i < cantidad; i++) {
//   const id = i + 1;
//   const monto = parseFloat(prompt(`Ingrese el monto del pago #${id}:`));
//   const metodo = prompt(`Ingrese el método de pago del pago #${id} (ej: tarjeta, efectivo, transferencia):`);

//   // Creamos un objeto pago y lo agregamos al arreglo
//   pagos.push({ id, monto, metodo });
// }

// // Definimos una regla de aprobación mediante callback
// // Ejemplo: aprobar pagos con monto >= 100 y método distinto de "efectivo"
// const resultado = procesarPagos(pagos, pago => pago.monto >= 100 && pago.metodo.toLowerCase() !== "efectivo");

// // Separamos pagos aprobados y rechazados
// const aprobados = resultado.filter(p => p.estado === "Aprobado");
// const rechazados = resultado.filter(p => p.estado === "Rechazado");

// // Mostramos los resultados
// alert(
//   `Pagos aprobados:\n${aprobados.map(p => `ID ${p.id} - $${p.monto} (${p.metodo})`).join("\n") || "Ninguno"}\n\n` +
//   `Pagos rechazados:\n${rechazados.map(p => `ID ${p.id} - $${p.monto} (${p.metodo})`).join("\n") || "Ninguno"}`
// );

// console.log("Pagos aprobados:", aprobados);
// console.log("Pagos rechazados:", rechazados);

// // Ejercicio 10

// // Pedimos al usuario la cantidad de usuarios del sistema A
// const cantidadA = parseInt(prompt("¿Cuántos usuarios tiene el sistema A?"));
// const sistemaA = [];

// for (let i = 0; i < cantidadA; i++) {
//   const documento = prompt(`Ingrese el documento del usuario A#${i + 1}:`);
//   const nombre = prompt(`Ingrese el nombre del usuario A#${i + 1}:`);
//   sistemaA.push({ documento, nombre });
// }

// // Pedimos al usuario la cantidad de usuarios del sistema B
// const cantidadB = parseInt(prompt("¿Cuántos usuarios tiene el sistema B?"));
// const sistemaB = [];

// for (let i = 0; i < cantidadB; i++) {
//   const documento = prompt(`Ingrese el documento del usuario B#${i + 1}:`);
//   const nombre = prompt(`Ingrese el nombre del usuario B#${i + 1}:`);
//   const correo = prompt(`Ingrese el correo del usuario B#${i + 1}:`);
//   sistemaB.push({ documento, nombre, correo });
// }

// // Fusionamos los usuarios con la función
// const listaFinal = fusionarUsuarios(sistemaA, sistemaB);

// // Mostramos la lista final depurada
// alert(
//   "Lista final de usuarios:\n" +
//   listaFinal.map(u => JSON.stringify(u)).join("\n")
// );

// console.log("Lista final de usuarios:", listaFinal);

// // Ejercicio 11

// // Pedimos los datos completos del mensaje
// const remitente = prompt("Ingrese el remitente del mensaje:");
// const contenido = prompt("Ingrese el contenido del mensaje:");
// const fecha = prompt("Ingrese la fecha del mensaje (ej: 2025-12-05):");

// // Creamos el objeto mensaje
// const mensaje = { remitente, contenido, fecha };

// // Generamos el resumen usando la función
// const resumen = generarResumen(mensaje);

// // Mostramos el resumen
// alert(
//   `Resumen del mensaje:\n` +
//   `Remitente: ${resumen.remitente}\n` +
//   `Contenido breve: ${resumen.contenidoBreve}\n` +
//   `Fecha: ${resumen.fecha}`
// );

// console.log("Resumen del mensaje:", resumen);

// // Ejercicio 12

// // Pedimos al usuario la cantidad de pacientes
// const cantidad = parseInt(prompt("¿Cuántos pacientes desea registrar?"));

// // Creamos un arreglo vacío para almacenar los pacientes
// const pacientes = [];

// // Usamos un ciclo for para pedir los datos de cada paciente
// for (let i = 0; i < cantidad; i++) {
//   const nombre = prompt(`Ingrese el nombre del paciente #${i + 1}:`);
//   const edad = parseInt(prompt(`Ingrese la edad del paciente "${nombre}":`));
//   const prioridad = parseInt(prompt(`Ingrese la prioridad del paciente "${nombre}" (número entero, mayor = más urgente):`));

//   pacientes.push({ nombre, edad, prioridad });
// }

// // Seleccionamos al paciente con mayor prioridad (y mayor edad en caso de empate)
// const pacienteSeleccionado = seleccionarPaciente(pacientes);

// // Mostramos el resultado
// alert(
//   `Paciente seleccionado:\n` +
//   `Nombre: ${pacienteSeleccionado.nombre}\n` +
//   `Edad: ${pacienteSeleccionado.edad}\n` +
//   `Prioridad: ${pacienteSeleccionado.prioridad}`
// );

// console.log("Paciente seleccionado:", pacienteSeleccionado);

// // Ejercicio 13

// // Pedimos al usuario la cantidad de gastos
// const cantidad = parseInt(prompt("¿Cuántos gastos desea registrar?"));

// // Creamos un arreglo vacío para almacenar los gastos
// const gastos = [];

// // Usamos un ciclo for para pedir los datos de cada gasto
// for (let i = 0; i < cantidad; i++) {
//   const categoria = prompt(`Ingrese la categoría del gasto #${i + 1}:`);
//   const monto = parseFloat(prompt(`Ingrese el monto del gasto #${i + 1}:`));
//   gastos.push({ categoria, monto });
// }

// // Analizamos los gastos con la función
// const reporte = analizarGastos(gastos);

// // Mostramos el reporte financiero
// alert(
//   `Total gastado: $${reporte.totalGastado}\n` +
//   `Categoría más costosa: ${reporte.categoriaMasCostosa}\n` +
//   `Alertas:\n${reporte.alertas.length > 0 ? reporte.alertas.join("\n") : "Ninguna"}`
// );

// console.log("Reporte financiero:", reporte);

// Ejercicio 14

// Pedimos al usuario la cantidad de proyectos
const cantidad = parseInt(prompt("¿Cuántos proyectos desea registrar?"));

// Creamos un arreglo vacío para almacenar los proyectos
const proyectos = [];

// Usamos un ciclo for para pedir los datos de cada proyecto
for (let i = 0; i < cantidad; i++) {
  const nombre = prompt(`Ingrese el nombre del proyecto #${i + 1}:`);
  const estado = prompt(`Ingrese el estado del proyecto "${nombre}" (activo/inactivo):`);
  const numParticipantes = parseInt(prompt(`Ingrese la cantidad de participantes del proyecto "${nombre}":`));

  // Creamos un arreglo de participantes (solo nombres)
  const participantes = [];
  for (let j = 0; j < numParticipantes; j++) {
    const participante = prompt(`Ingrese el nombre del participante #${j + 1} del proyecto "${nombre}":`);
    participantes.push(participante);
  }

  proyectos.push({ nombre, estado, participantes });
}

// Definimos una regla de evaluación mediante callback
// Ejemplo: un proyecto requiere refuerzo si tiene menos de 3 participantes
const informe = generarInforme(proyectos, proyecto => {
  return proyecto.participantes.length < 3 ? "Requiere refuerzo" : "Estable";
});

// Mostramos el informe final
alert(
  "Informe de proyectos activos:\n" +
  informe.map(p => `Proyecto: ${p.nombre}\nParticipantes: ${p.participantes}\nEstado final: ${p.estadoFinal}`).join("\n\n")
);

console.log("Informe de proyectos activos:", informe);
