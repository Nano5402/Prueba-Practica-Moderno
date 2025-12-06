// Aqui ponemos los imports de las funciones que realicemos para que se puedan ejecutar
import { validarAsistencia, calcularInventario, calcularPromedio, ordenarProductos, validarUsuario, calcularSalarioBase, calcularDeducciones, calcularNeto,
 registrarProductos, buscarCursos, procesarPagos, fusionarUsuarios, generarResumen, seleccionarPaciente, analizarGastos, filtrarActivos, contarParticipantes, 
 evaluarProyecto, generarInforme, generarRecomendaciones, analizarUsuarios} from "./modulos/index.js";

// Función que ejecuta la lógica del Ejercicio 1
function ejercicio1() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 1: Inventario inicial...";

  // Declaramos una constante con un Array de estudiantes
  const estudiantes = ["Fernando", "Geraldo", "Ana", "Nicolle", "Manuel", "Wilmer", "Dario", "Jhon", "Sebastian", "Santiago", "Paulo"];

  // Creamos un prompt para que el usuario pueda ingresar el nombre del aprendiz que desea validar
  const nombreBuscado = prompt("Ingrese el nombre del aprendiz:");

  // Llamamos a la función validarAsistencia pasando el array de estudiantes y el nombre ingresado
  const resultado = validarAsistencia(estudiantes, nombreBuscado);

  // Mostramos el resultado en la consola para pruebas
  console.log(resultado);

  // Mostramos el resultado en pantalla con un alert para que el usuario lo vea directamente
  alert(resultado);
}

// Conexión del botón con la función
document.getElementById("btn1").addEventListener("click", ejercicio1);

// Función que ejecuta la lógica del Ejercicio 2
function ejercicio2() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 2: Inventario con validación persistente...";

  // Creamos un arreglo vacío para almacenar los productos
  const inventario = [];

  // Pedimos al usuario la cantidad de productos que desea registrar
  const cantidad = parseInt(prompt("¿Cuántos productos desea registrar?"));

  // Usamos un ciclo for para pedir los datos de cada producto
  for (let i = 0; i < cantidad; i++) {
    let nombre;
    let cantidadProducto;

    // Validación persistente: repetimos hasta que el usuario ingrese un nombre válido
    do {
      nombre = prompt(`Ingrese el nombre del producto #${i + 1}:`);
    } while (!nombre || nombre.trim() === "");

    // Validación persistente: repetimos hasta que el usuario ingrese una cantidad válida
    do {
      cantidadProducto = parseInt(prompt(`Ingrese la cantidad del producto "${nombre}":`));
    } while (isNaN(cantidadProducto) || cantidadProducto < 0);

    // Agregamos el producto al inventario
    inventario.push({ nombre, cantidad: cantidadProducto });
  }

  // Mostramos el inventario en consola para pruebas
  console.log("Inventario registrado:", inventario);

  // Mostramos el inventario en pantalla con un alert para que el usuario lo vea directamente
  alert("Inventario registrado:\n" + inventario.map(p => `${p.nombre}: ${p.cantidad}`).join("\n"));
}

// Conexión del botón con la función
document.getElementById("btn2").addEventListener("click", ejercicio2);



// Función que ejecuta la lógica del Ejercicio 3
function ejercicio3() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 3: Promedio de notas...";

  // Pedimos al usuario la cantidad de notas que desea ingresar
  const cantidad = parseInt(prompt("¿Cuántas notas desea ingresar?"));

  // Creamos un arreglo vacío para almacenar las notas
  const notas = [];

  // Usamos un ciclo for para pedir cada nota al usuario
  for (let i = 0; i < cantidad; i++) {
    const nota = parseFloat(prompt("Ingrese la nota " + (i + 1) + ":"));
    notas.push(nota);
  }

  // Llamamos a la función calcularPromedio con el arreglo de notas
  const resultado = calcularPromedio(notas);

  // Mostramos el resultado en pantalla con alert
  alert(`Su promedio final es: ${resultado.promedio.toFixed(1)}\nRendimiento: ${resultado.rendimiento}`);

  // También mostramos el resultado en consola para pruebas
  console.log(`Su promedio final es: ${resultado.promedio.toFixed(1)}\nRendimiento: ${resultado.rendimiento}`);
}

// Conexión del botón con la función
document.getElementById("btn3").addEventListener("click", ejercicio3);


// Función que ejecuta la lógica del Ejercicio 4
function ejercicio4() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 4: Ordenamiento de precios...";

  // Pedimos al usuario la cantidad de productos
  const cantidad = parseInt(prompt("¿Cuántos productos desea ingresar?"));

  // Creamos un arreglo vacío para almacenar los objetos
  const productos = [];

  // Usamos un ciclo for para pedir cada producto y su precio
  for (let i = 0; i < cantidad; i++) {
    const nombre = prompt(`Ingrese el nombre del producto #${i + 1}:`);
    const precio = parseFloat(prompt(`Ingrese el precio del producto "${nombre}":`));

    // Creamos un objeto y lo agregamos al arreglo
    productos.push({ nombre, precio });
  }

  // Llamamos a la función ordenarProductos con el arreglo de objetos
  const resultado = ordenarProductos(productos);

  // Mostramos los resultados en pantalla con alert
  alert(
    `Productos ordenados (mayor a menor por precio):\n` +
    resultado.ordenados.map(p => `${p.nombre}: $${p.precio}`).join("\n") +
    `\n\nProducto más caro: ${resultado.productoMaximo.nombre} ($${resultado.productoMaximo.precio})` +
    `\nProducto más barato: ${resultado.productoMinimo.nombre} ($${resultado.productoMinimo.precio})`
  );

  // También mostramos los resultados en consola para pruebas
  console.log("Productos originales:", productos);
  console.log("Productos ordenados (mayor a menor por precio):", resultado.ordenados);
  console.log("Producto más caro:", resultado.productoMaximo);
  console.log("Producto más barato:", resultado.productoMinimo);
}

// Conexión del botón con la función
document.getElementById("btn4").addEventListener("click", ejercicio4);


/// Función que ejecuta la lógica del Ejercicio 5
function ejercicio5() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 5: Validación de usuario y permisos...";

  // Pedimos los datos del usuario
  const nombre = prompt("Ingrese el nombre del usuario:");
  const estado = prompt("Ingrese el estado del usuario (activo/inactivo):");
  const rol = prompt("Ingrese el rol del usuario (admin/editor/lector):");

  // Creamos el objeto usuario
  const usuario = { nombre, estado, rol };

  // Validamos el usuario llamando a la función importar desde ejercicio5.js
  const resultado = validarUsuario(usuario);

  // Mostramos el resultado en pantalla con alert
  alert(`${resultado.acceso}\n${resultado.permisos}`);

  // También mostramos el resultado en consola para pruebas
  console.log(resultado.acceso);
  console.log(resultado.permisos);
}

// Conexión del botón con la función
document.getElementById("btn5").addEventListener("click", ejercicio5);


// Función que ejecuta la lógica del Ejercicio 6
function ejercicio6() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 6: Cálculo de nómina...";

  // Pedimos al usuario los datos
  const valorHora = parseFloat(prompt("Ingrese el valor de la hora: "));
  const horasTrabajadas = parseInt(prompt("Ingrese la cantidad de horas trabajadas: "));

  // Usamos las funciones exportadas desde ejercicio6.js
  const salarioBase = calcularSalarioBase(valorHora, horasTrabajadas);
  const deducciones = calcularDeducciones(salarioBase);
  const salarioNeto = calcularNeto(salarioBase, deducciones);

  // Mostramos los resultados en pantalla con alert
  alert(
    `Salario base: $${salarioBase}\n` +
    `Deducciones: $${deducciones}\n` +
    `Salario neto: $${salarioNeto}`
  );

  // También mostramos los resultados en consola para pruebas
  console.log(`Salario base: $${salarioBase}`);
  console.log(`Deducciones: $${deducciones}`);
  console.log(`Salario neto: $${salarioNeto}`);
}

// Conexión del botón con la función
document.getElementById("btn6").addEventListener("click", ejercicio6);


// Función que ejecuta la lógica del Ejercicio 7
function ejercicio7() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 7: Registro de productos sin duplicados...";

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

  // Mostramos la lista final sin duplicados en pantalla con alert
  alert(`Lista final de productos sin duplicados:\n${listaFinal.join(", ")}`);

  // También mostramos la lista final en consola para pruebas
  console.log("Lista final de productos sin duplicados:", listaFinal);
}

// Conexión del botón con la función
document.getElementById("btn7").addEventListener("click", ejercicio7);


// Función que ejecuta la lógica del Ejercicio 8
function ejercicio8() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 8: Búsqueda de cursos con callbacks...";

  // Ejercicio 8

  // Pedimos al usuario la cantidad de cursos
  const cantidad = parseInt(prompt("¿Cuántos cursos desea registrar?"));

  // Creamos un arreglo vacío para almacenar los cursos
  const catalogo = [];

  // Usamos un ciclo for para pedir los datos de cada curso
  for (let i = 0; i < cantidad; i++) {
    const nombre = prompt(`Ingrese el nombre del curso #${i + 1}:`);
    const categoria = prompt(`Ingrese la categoría del curso "${nombre}":`);
    const duracion = parseInt(prompt(`Ingrese la duración en horas del curso "${nombre}":`));

    // Creamos un objeto curso y lo agregamos al catálogo
    catalogo.push({ nombre, categoria, duracion });
  }

  // Ejemplo de criterios de búsqueda usando callbacks
  // Buscar por categoría
  const categoriaBuscada = prompt("Ingrese la categoría que desea filtrar:");
  const cursosPorCategoria = buscarCursos(
    catalogo,
    curso => curso.categoria.toLowerCase() === categoriaBuscada.toLowerCase()
  );

  // Buscar por duración mínima
  const duracionMinima = parseInt(prompt("Ingrese la duración mínima en horas para filtrar:"));
  const cursosPorDuracion = buscarCursos(catalogo, curso => curso.duracion >= duracionMinima);

  // Buscar por coincidencia en el nombre
  const nombreCoincidencia = prompt("Ingrese una palabra clave para buscar en nombres:");
  const cursosPorNombre = buscarCursos(
    catalogo,
    curso => curso.nombre.toLowerCase().includes(nombreCoincidencia.toLowerCase())
  );

  // Mostramos los resultados
  alert(
    `Cursos por categoría (${categoriaBuscada}):\n${cursosPorCategoria.map(c => c.nombre).join(", ") || "Ninguno"}\n\n` +
    `Cursos con duración >= ${duracionMinima} horas:\n${cursosPorDuracion.map(c => c.nombre).join(", ") || "Ninguno"}\n\n` +
    `Cursos que contienen "${nombreCoincidencia}" en el nombre:\n${cursosPorNombre.map(c => c.nombre).join(", ") || "Ninguno"}`
  );

  console.log("Cursos por categoría:", cursosPorCategoria);
  console.log("Cursos por duración mínima:", cursosPorDuracion);
  console.log("Cursos por coincidencia en nombre:", cursosPorNombre);
}

// Conexión del botón con la función
document.getElementById("btn8").addEventListener("click", ejercicio8);

// Función que ejecuta la lógica del Ejercicio 9
function ejercicio9() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 9: Procesamiento de pagos con callback...";

  // Ejercicio 9

  // Pedimos al usuario la cantidad de pagos
  const cantidad = parseInt(prompt("¿Cuántos pagos desea registrar?"));

  // Creamos un arreglo vacío para almacenar los pagos
  const pagos = [];

  // Usamos un ciclo for para pedir los datos de cada pago
  for (let i = 0; i < cantidad; i++) {
    const id = i + 1;
    const monto = parseFloat(prompt(`Ingrese el monto del pago #${id}:`));
    const metodo = prompt(`Ingrese el método de pago del pago #${id} (ej: tarjeta, efectivo, transferencia):`);

    // Creamos un objeto pago y lo agregamos al arreglo
    pagos.push({ id, monto, metodo });
  }

  // Definimos una regla de aprobación mediante callback
  // Ejemplo: aprobar pagos con monto >= 100 y método distinto de "efectivo"
  const resultado = procesarPagos(
    pagos,
    pago => pago.monto >= 100 && pago.metodo.toLowerCase() !== "efectivo"
  );

  // Separamos pagos aprobados y rechazados
  const aprobados = resultado.filter(p => p.estado === "Aprobado");
  const rechazados = resultado.filter(p => p.estado === "Rechazado");

  // Mostramos los resultados
  alert(
    `Pagos aprobados:\n${aprobados.map(p => `ID ${p.id} - $${p.monto} (${p.metodo})`).join("\n") || "Ninguno"}\n\n` +
    `Pagos rechazados:\n${rechazados.map(p => `ID ${p.id} - $${p.monto} (${p.metodo})`).join("\n") || "Ninguno"}`
  );

  console.log("Pagos aprobados:", aprobados);
  console.log("Pagos rechazados:", rechazados);
}

// Conexión del botón con la función
document.getElementById("btn9").addEventListener("click", ejercicio9);


// Función que ejecuta la lógica del Ejercicio 10
function ejercicio10() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 10: Fusión de usuarios entre sistemas...";

  // Pedimos al usuario la cantidad de usuarios del sistema A
  const cantidadA = parseInt(prompt("¿Cuántos usuarios tiene el sistema A?"));
  const sistemaA = [];

  for (let i = 0; i < cantidadA; i++) {
    const documento = prompt(`Ingrese el documento del usuario A#${i + 1}:`);
    const nombre = prompt(`Ingrese el nombre del usuario A#${i + 1}:`);
    sistemaA.push({ documento, nombre });
  }

  // Pedimos al usuario la cantidad de usuarios del sistema B
  const cantidadB = parseInt(prompt("¿Cuántos usuarios tiene el sistema B?"));
  const sistemaB = [];

  for (let i = 0; i < cantidadB; i++) {
    const documento = prompt(`Ingrese el documento del usuario B#${i + 1}:`);
    const nombre = prompt(`Ingrese el nombre del usuario B#${i + 1}:`);
    const correo = prompt(`Ingrese el correo del usuario B#${i + 1}:`);
    sistemaB.push({ documento, nombre, correo });
  }

  // Fusionamos los usuarios con la función auxiliar
  const listaFinal = fusionarUsuarios(sistemaA, sistemaB);

  // Mostramos la lista final depurada en pantalla con alert
  alert(
    "Lista final de usuarios:\n" +
    listaFinal.map(u => JSON.stringify(u)).join("\n")
  );

  // También mostramos la lista final en consola para pruebas
  console.log("Lista final de usuarios:", listaFinal);
}

// Conexión del botón con la función
document.getElementById("btn10").addEventListener("click", ejercicio10);


// Función que ejecuta la lógica del Ejercicio 11
function ejercicio11() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 11: Generar resumen de mensaje...";

  // Pedimos los datos completos del mensaje
  const remitente = prompt("Ingrese el remitente del mensaje:");
  const contenido = prompt("Ingrese el contenido del mensaje:");
  const fecha = prompt("Ingrese la fecha del mensaje (ej: 2025-12-05):");

  // Creamos el objeto mensaje
  const mensaje = { remitente, contenido, fecha };

  // Generamos el resumen usando la función auxiliar
  const resumen = generarResumen(mensaje);

  // Mostramos el resumen en pantalla con alert
  alert(
    `Resumen del mensaje:\n` +
    `Remitente: ${resumen.remitente}\n` +
    `Contenido breve: ${resumen.contenidoBreve}\n` +
    `Fecha: ${resumen.fecha}`
  );

  // También mostramos el resumen en consola para pruebas
  console.log("Resumen del mensaje:", resumen);
}

// Conexión del botón con la función
document.getElementById("btn11").addEventListener("click", ejercicio11);

/// Función que ejecuta la lógica del Ejercicio 12
function ejercicio12() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 12: Selección de paciente prioritario...";

  // Pedimos al usuario la cantidad de pacientes
  const cantidad = parseInt(prompt("¿Cuántos pacientes desea registrar?"));

  // Creamos un arreglo vacío para almacenar los pacientes
  const pacientes = [];

  // Usamos un ciclo for para pedir los datos de cada paciente
  for (let i = 0; i < cantidad; i++) {
    const nombre = prompt(`Ingrese el nombre del paciente #${i + 1}:`);
    const edad = parseInt(prompt(`Ingrese la edad del paciente "${nombre}":`));
    const prioridad = parseInt(prompt(`Ingrese la prioridad del paciente "${nombre}" (número entero, mayor = más urgente):`));

    pacientes.push({ nombre, edad, prioridad });
  }

  // Seleccionamos al paciente con mayor prioridad (y mayor edad en caso de empate)
  const pacienteSeleccionado = seleccionarPaciente(pacientes);

  // Mostramos el resultado en pantalla con alert
  alert(
    `Paciente seleccionado:\n` +
    `Nombre: ${pacienteSeleccionado.nombre}\n` +
    `Edad: ${pacienteSeleccionado.edad}\n` +
    `Prioridad: ${pacienteSeleccionado.prioridad}`
  );

  // También mostramos el resultado en consola para pruebas
  console.log("Paciente seleccionado:", pacienteSeleccionado);
}

// Conexión del botón con la función
document.getElementById("btn12").addEventListener("click", ejercicio12);


// Función que ejecuta la lógica del Ejercicio 13
function ejercicio13() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 13: Análisis de gastos...";

  // Pedimos al usuario la cantidad de gastos
  const cantidad = parseInt(prompt("¿Cuántos gastos desea registrar?"));

  // Creamos un arreglo vacío para almacenar los gastos
  const gastos = [];

  // Usamos un ciclo for para pedir los datos de cada gasto
  for (let i = 0; i < cantidad; i++) {
    const categoria = prompt(`Ingrese la categoría del gasto #${i + 1}:`);
    const monto = parseFloat(prompt(`Ingrese el monto del gasto #${i + 1}:`));
    gastos.push({ categoria, monto });
  }

  // Analizamos los gastos con la función auxiliar
  const reporte = analizarGastos(gastos);

  // Mostramos el reporte financiero en pantalla con alert
  alert(
    `Total gastado: $${reporte.totalGastado}\n` +
    `Categoría más costosa: ${reporte.categoriaMasCostosa}\n` +
    `Alertas:\n${reporte.alertas.length > 0 ? reporte.alertas.join("\n") : "Ninguna"}`
  );

  // También mostramos el reporte en consola para pruebas
  console.log("Reporte financiero:", reporte);
}

// Conexión del botón con la función
document.getElementById("btn13").addEventListener("click", ejercicio13);


// Función que ejecuta la lógica del Ejercicio 14
function ejercicio14() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 14: Informe de proyectos...";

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

  // Mostramos el informe final en pantalla con alert
  alert(
    "Informe de proyectos activos:\n" +
    informe.map(p => `Proyecto: ${p.nombre}\nParticipantes: ${p.participantes}\nEstado final: ${p.estadoFinal}`).join("\n\n")
  );

  // También mostramos el informe en consola para pruebas
  console.log("Informe de proyectos activos:", informe);
}

// Conexión del botón con la función
document.getElementById("btn14").addEventListener("click", ejercicio14);


// Función que ejecuta la lógica del Ejercicio 15
function ejercicio15() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 15: Generar recomendaciones de cursos...";

  // Pedimos al usuario la cantidad de cursos
  const cantidad = parseInt(prompt("¿Cuántos cursos desea registrar?"));

  // Creamos un arreglo vacío para almacenar los cursos
  const cursos = [];

  // Usamos un ciclo for para pedir los datos de cada curso
  for (let i = 0; i < cantidad; i++) {
    const nombre = prompt(`Ingrese el nombre del curso #${i + 1}:`);
    const calificacion = parseFloat(prompt(`Ingrese la calificación final del curso "${nombre}":`));
    const horas = parseFloat(prompt(`Ingrese las horas dedicadas al curso "${nombre}":`));
    const intentos = parseInt(prompt(`Ingrese el número de intentos del curso "${nombre}":`));
    const finalizado = prompt(`¿El curso "${nombre}" está finalizado? (si/no):`).toLowerCase() === "si";

    cursos.push({ nombre, calificacion, horas, intentos, finalizado });
  }

  // Definimos un callback de recomendación
  // Ejemplo: recomendar cursos con calificación < 3 (refuerzo), o no finalizados
  const recomendaciones = generarRecomendaciones(cursos, curso => {
    if (!curso.finalizado) {
      return 3; // Alta prioridad: curso no finalizado
    } else if (curso.calificacion < 3) {
      return 2; // Media prioridad: curso con baja calificación
    } else if (curso.horas < 10 && curso.calificacion >= 4) {
      return 1; // Baja prioridad: buen resultado con pocas horas
    }
    return 0; // No recomendado
  });

  // Mostramos las recomendaciones en pantalla con alert
  alert(
    "Cursos recomendados:\n" +
    recomendaciones.map(c => 
      `Curso: ${c.nombre}\nCalificación: ${c.calificacion}\nHoras: ${c.horas}\nIntentos: ${c.intentos}\nFinalizado: ${c.finalizado ? "Sí" : "No"}\nPrioridad: ${c.prioridad}`
    ).join("\n\n")
  );

  // También mostramos las recomendaciones en consola para pruebas
  console.log("Cursos recomendados:", recomendaciones);
}

// Conexión del botón con la función
document.getElementById("btn15").addEventListener("click", ejercicio15);


// Función que ejecuta la lógica del Ejercicio 16
function ejercicio16() {
  // Mostramos un mensaje inicial en pantalla
  document.getElementById("resultado").innerText = "Ejecutando Ejercicio 16: Análisis de riesgo de usuarios...";

  // Pedimos al usuario la cantidad de usuarios
  const cantidad = parseInt(prompt("¿Cuántos usuarios desea registrar?"));

  // Creamos un arreglo vacío para almacenar los usuarios
  const usuarios = [];

  // Usamos un ciclo for para pedir los datos de cada usuario
  for (let i = 0; i < cantidad; i++) {
    const id = i + 1;
    const nombre = prompt(`Ingrese el nombre del usuario #${id}:`);
    const fechaRegistro = new Date(prompt(`Ingrese la fecha de registro del usuario "${nombre}" (YYYY-MM-DD):`));
    const estado = prompt(`Ingrese el estado del usuario "${nombre}" (activo/inactivo):`);

    // Pedimos publicaciones
    const numPublicaciones = parseInt(prompt(`Ingrese el número de publicaciones del usuario "${nombre}":`));
    const publicaciones = [];
    for (let j = 0; j < numPublicaciones; j++) {
      const contenido = prompt(`Ingrese el contenido de la publicación #${j + 1}:`);
      const inapropiada = prompt(`¿La publicación #${j + 1} es inapropiada? (si/no):`).toLowerCase() === "si";
      publicaciones.push({ contenido, inapropiada });
    }

    // Pedimos reportes
    const numReportes = parseInt(prompt(`Ingrese el número de reportes del usuario "${nombre}":`));
    const reportes = [];
    for (let k = 0; k < numReportes; k++) {
      const motivo = prompt(`Ingrese el motivo del reporte #${k + 1}:`);
      reportes.push(motivo);
    }

    usuarios.push({ id, nombre, publicaciones, reportes, fechaRegistro, estado });
  }

  // Definimos el callback de análisis de riesgo
  const resultado = analizarUsuarios(usuarios, usuario => {
    let nivel = 0;
    let motivo = "Sin problemas detectados";

    // Regla 1: más de 5 reportes → nivel mínimo 3
    if (usuario.reportes.length > 5) {
      nivel = Math.max(nivel, 3);
      motivo = "Acumula más de 5 reportes";
    }

    // Regla 2: publicaciones inapropiadas → aumenta riesgo
    if (usuario.publicaciones.some(pub => pub.inapropiada)) {
      nivel = Math.max(nivel, 4);
      motivo = "Tiene publicaciones inapropiadas";
    }

    // Regla 3: usuario nuevo (<30 días) con reportes → aumenta aún más
    const diasDesdeRegistro = (new Date() - usuario.fechaRegistro) / (1000 * 60 * 60 * 24);
    if (diasDesdeRegistro < 30 && usuario.reportes.length > 0) {
      nivel = Math.max(nivel, 5);
      motivo = "Usuario nuevo con reportes acumulados";
    }

    const sospechoso = nivel > 0;
    return { sospechoso, nivel, motivo };
  });

  // Mostramos el informe en pantalla con alert
  alert(
    "Informe de riesgo:\n\n" +
    "Bajo riesgo:\n" + resultado.informe.bajoRiesgo.map(u => `${u.nombre} - Motivo: ${u.motivo}`).join("\n") + "\n\n" +
    "Medio riesgo:\n" + resultado.informe.medioRiesgo.map(u => `${u.nombre} - Motivo: ${u.motivo}`).join("\n") + "\n\n" +
    "Alto riesgo:\n" + resultado.informe.altoRiesgo.map(u => `${u.nombre} - Motivo: ${u.motivo}`).join("\n")
  );

  // También mostramos el informe completo en consola para pruebas
  console.log("Informe completo:", resultado);
}

// Conexión del botón con la función
document.getElementById("btn16").addEventListener("click", ejercicio16);
