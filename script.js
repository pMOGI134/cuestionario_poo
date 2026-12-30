"use strict";

const LETRAS = ["A", "B", "C", "D", "E", "F"];
const SIMBOLOS_ALGEBRA = ["π", "σ", "ρ", "⋈", "∪", "∩", "−", "÷", "∧", "→", "(", ")", "=", "∈"];
const ASIGNATURAS = [
  {
    id: "poo",
    nombre: "POO",
    descripcion: "Programación Orientada a Objetos",
    tests: [
      {
        id: "temas-1-3",
        nombre: "Test Tema 1-3",
        descripcion: "POO, Java, herencia y polimorfismo",
        archivo: "preguntas.json",
      },
      {
        id: "temas-4-6",
        nombre: "TEMAS 4,5,6",
        descripcion: "Excepciones, archivos, JavaFX, colecciones y genéricos",
        archivo: "preguntas_poo_temas4_6.json",
      },
    ],
  },
  {
    id: 'aic',
    nombre: 'AIC',
    descripcion: 'Arquitectura e Ingenieria de Computadores',
    tests: [
      {
        id: 'tema-1',
        nombre: 'Test Tema 1',
        descripcion: 'Cuestionario de AIC - Tema 1',
        archivo: 'preguntas_aic_tema1.json',
      },
      {
        id: 'temas-6-7',
        nombre: 'Temas 6-7 (Trakata Asalto al Boyberry)',
        descripcion: 'Cuestionario de AIC - Temas 6 y 7',
        archivo: 'preguntas_aic_temas6_7.json',
      },
    ],
  },
  {
    id: 'bases-datos',
    nombre: 'Bases de datos',
    descripcion: 'Bases de datos relacionales',
    tests: [
      {
        id: 'relacional',
        nombre: 'Bases de datos relacionales',
        descripcion: 'Cuestionario de bases de datos relacionales',
        archivo: 'preguntas_bd_relacional.json',
      },
      {
        id: 'sql-tema-8',
        nombre: 'SQL · Tema 8 avanzado',
        descripcion: 'SQL avanzado con explicaciones detalladas y preguntas de examen',
        archivo: 'preguntas_bd_tema8_sql.json',
      },
      {
        id: 'sql-en-vivo',
        nombre: 'SQL en vivo',
        descripcion: 'Practica SQL con una base de datos interactiva',
        url: 'sql-en-vivo.html',
      },
    ],
  },
  {
    id: 'fundamentos-web',
    nombre: 'Fundamentos web',
    descripcion: 'Fundamentos web, JavaScript y Node.js',
    tests: [
      {
        id: 'javascript-node',
        nombre: 'JavaScript y Node.js',
        descripcion: 'Cuestionario de Fundamentos web',
        archivo: 'preguntas_fw_js_node.json',
      },
      {
        id: 'bases-datos-mongodb',
        nombre: 'Bases de datos y MongoDB',
        descripcion: 'Cuestionario de Fundamentos web - Temas 6 y 7',
        archivo: 'preguntas_fw_bd_mongodb.json',
      },
      {
        id: 'temas-4-5',
        nombre: 'Temas 4 y 5',
        descripcion: 'DOM, BOM, JavaScript en navegador y Web semántica',
        archivo: 'preguntas_fw_temas4_5.json',
      },
    ],
  },
];
const TIPOS = {
  test: "Concepto",
  vf: "Verdadero o falso",
  multiple: "Respuesta múltiple",
  caso_practico: "Caso práctico",
  comparacion: "Comparación",
  concepto: "Concepto",
  codigo: "Código",
  analisis: "Análisis",
  analisis_codigo: "Análisis de código",
  razonamiento: "Razonamiento",
  verdadero_falso: "Verdadero o falso",
  diseno: "Diseño / UML",
  estructura: "Estructura de Java",
  sintaxis: "Sintaxis y operadores",
  algebra: "Álgebra relacional",
  algebra_abierta: "Álgebra relacional · respuesta abierta",
};
const TEMAS = {
  1: "Tema 1 · POO",
  2: "Tema 2 · Java",
  3: "Tema 3 · Herencia y polimorfismo",
  4: "Tema 4 · Excepciones",
  5: "Tema 5 · Archivos",
  6: "Tema 6 · Colecciones y genéricos",
};

const CLAVE_HISTORIAL_LOCAL = "cuestionario_historial_intentos_v1";
let banco = [];
let preguntas = [];
let asignaturaActual = null;
let testActual = null;
let modoTest = "estudio";
let totalPreguntas = 30;
let indice = 0;
let respuestas = []; // Letra elegida o texto escrito, o null si está sin responder.
let evaluacionesManuales = [];
let respondida = false;

const $ = (id) => document.getElementById(id);

/* ---------- utilidades ---------- */

function barajar(lista) {
  const r = lista.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

// Mezcla las opciones, las reetiqueta A–D y recalcula cuál es la correcta.
function prepararPregunta(q) {
  const correctas = new Set(q.respuestas_correctas || []);
  const mezcladas = barajar(q.opciones || []);
  const opciones = mezcladas.map((o, i) => ({
    letra: LETRAS[i],
    texto: o.texto,
    correcta: correctas.has(o.letra),
  }));
  return {
    ...q,
    opciones,
    respuestas_correctas: opciones.filter((o) => o.correcta).map((o) => o.letra),
  };
}

function mostrar(id) {
  ["pantalla-asignaturas", "pantalla-tests", "pantalla-perfil", "pantalla-test", "pantalla-revision-examen", "pantalla-autoevaluacion-examen", "pantalla-resultados"].forEach((p) => {
    $(p).hidden = p !== id;
  });
  $("novedades").hidden = id !== "pantalla-asignaturas";
  actualizarBotonModo();
  window.scrollTo({ top: 0 });
}

function actualizarBotonModo() {
  const boton = $("btn-modo-test");
  if (!boton) return;
  const examen = modoTest === "examen";
  const nombre = examen ? "Examen" : "Estudio";
  const descripcion = examen
    ? "−⅓ por fallo · respuestas al final"
    : "Sin penalización · corrección inmediata";
  $("nombre-modo-test").textContent = `Modo: ${nombre}`;
  $("descripcion-modo-test").textContent = descripcion;
  boton.setAttribute("aria-label", `Modo actual: ${nombre}. ${descripcion}. Cambiar a modo ${examen ? "estudio" : "examen"}.`);
  boton.title = `Modo ${nombre}: ${descripcion}. Pulsa para cambiar.`;
  const duranteTest = !$("pantalla-test").hidden || !$("pantalla-revision-examen").hidden || !$("pantalla-autoevaluacion-examen").hidden;
  boton.disabled = duranteTest;
  $("btn-menu").disabled = duranteTest;
}

function nombreTema(tema) {
  if (asignaturaActual && asignaturaActual.id === "poo") return TEMAS[tema] || `Tema ${tema} · POO`;
  return `Tema ${tema} · ${asignaturaActual ? asignaturaActual.nombre : ""}`;
}

function formatoNota(n) {
  return n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* ---------- historial local ---------- */

function leerHistorialLocal() {
  const contenido = localStorage.getItem(CLAVE_HISTORIAL_LOCAL);
  if (contenido === null) return [];

  const historial = JSON.parse(contenido);
  if (!Array.isArray(historial) || historial.some((intento) => (
    !intento
    || typeof intento.fecha !== "string"
    || typeof intento.asignaturaNombre !== "string"
    || typeof intento.testNombre !== "string"
    || !Number.isFinite(intento.nota)
    || !Number.isFinite(intento.aciertos)
    || !Number.isFinite(intento.total)
  ))) {
    throw new Error("El historial local tiene un formato no válido.");
  }
  return historial;
}

function guardarIntentoLocal(intento) {
  try {
    const historial = leerHistorialLocal();
    historial.unshift({ ...intento, fecha: new Date().toISOString() });
    localStorage.setItem(CLAVE_HISTORIAL_LOCAL, JSON.stringify(historial));
    return true;
  } catch (error) {
    console.error("No se pudo guardar la nota en el almacenamiento local.", error);
    return false;
  }
}

function pintarPerfil() {
  const estado = $("estado-historial");
  const resumen = $("resumen-progreso");
  const historialElementos = $("historial-tests");
  const tituloHistorial = $("titulo-historial");
  resumen.innerHTML = "";
  historialElementos.innerHTML = "";
  resumen.hidden = true;
  tituloHistorial.hidden = true;

  let historial;
  try {
    historial = leerHistorialLocal();
  } catch (error) {
    console.error("No se pudo leer el historial local.", error);
    estado.textContent = "No se pudo leer el historial guardado en este navegador.";
    return;
  }

  if (!historial.length) {
    estado.textContent = "Aún no has completado ningún test en este navegador.";
    return;
  }

  const media = historial.reduce((total, intento) => total + intento.nota, 0) / historial.length;
  const mejor = historial.reduce((maxima, intento) => Math.max(maxima, intento.nota), 0);
  [
    { etiqueta: "Tests completados", valor: String(historial.length) },
    { etiqueta: "Nota media", valor: `${formatoNota(media)}/10` },
    { etiqueta: "Mejor nota", valor: `${formatoNota(mejor)}/10` },
  ].forEach(({ etiqueta, valor }) => {
    const dato = document.createElement("div");
    dato.className = "dato";
    const numero = document.createElement("strong");
    numero.className = "valor";
    numero.textContent = valor;
    const texto = document.createElement("span");
    texto.className = "etiqueta";
    texto.textContent = etiqueta;
    dato.append(numero, texto);
    resumen.append(dato);
  });

  historial.forEach((intento) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "intento-reciente";
    const nombre = document.createElement("strong");
    nombre.textContent = `${intento.asignaturaNombre} - ${intento.testNombre}`;
    const nota = document.createElement("span");
    nota.className = "nota-intento";
    nota.textContent = `${formatoNota(intento.nota)}/10`;
    const detalles = document.createElement("span");
    detalles.className = "etiquetas-intento";
    const fecha = new Date(intento.fecha);
    const fechaTexto = Number.isNaN(fecha.getTime()) ? "Fecha desconocida" : fecha.toLocaleString("es-ES");
    detalles.textContent = `${fechaTexto} · ${intento.aciertos}/${intento.total} aciertos · ${intento.modo === "examen" ? "Examen" : "Estudio"}`;
    tarjeta.append(nombre, nota, detalles);
    historialElementos.append(tarjeta);
  });

  estado.textContent = "Este historial solo está disponible en este navegador.";
  resumen.hidden = false;
  tituloHistorial.hidden = false;
}

/* ---------- carga ---------- */

async function cargarBanco(test) {
  try {
    const resp = await fetch(test.archivo, { cache: "no-cache" });
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    const datos = await resp.json();
    if (testActual !== test) return false;
    if (!Array.isArray(datos) || !datos.length) throw new Error("El banco de preguntas está vacío o no es válido");
    banco = datos;
    document.querySelectorAll(".modo-cantidad").forEach((btn) => {
      const total = Number(btn.dataset.total);
      btn.disabled = banco.length < total;
    });
    $("estado-banco").textContent = banco.length < 30
      ? `Banco cargado: ${banco.length} preguntas. Los modos superiores a esa cantidad no están disponibles.`
      : `Banco cargado: ${banco.length} preguntas. Elige un modo.`;
    return true;
  } catch (e) {
    if (testActual !== test) return false;
    $("estado-banco").textContent = `No se pudo cargar ${test.archivo} (${e.message}). Abre la página desde un servidor local.`;
    document.querySelectorAll(".modo-cantidad").forEach((btn) => { btn.disabled = true; });
    return false;
  }
}

function renderizarAsignaturas() {
  const lista = $("lista-asignaturas");
  lista.innerHTML = "";
  ASIGNATURAS.forEach((asignatura) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "tarjeta-seleccion tema-disponible";
    const estado = document.createElement("span");
    estado.className = "tema-estado";
    estado.textContent = "Disponible";
    const nombre = document.createElement("strong");
    nombre.textContent = asignatura.nombre;
    const descripcion = document.createElement("span");
    descripcion.textContent = asignatura.descripcion;
    boton.append(estado, nombre, descripcion);
    boton.addEventListener("click", () => abrirAsignatura(asignatura));
    lista.append(boton);
  });
}

function abrirAsignatura(asignatura) {
  asignaturaActual = asignatura;
  testActual = null;
  $("nombre-asignatura-tests").textContent = asignatura.nombre;
  pintarTests();
  mostrar("pantalla-tests");
}

function pintarTests() {
  const lista = $("lista-tests");
  lista.innerHTML = "";
  $("selector-modo").hidden = true;
  lista.hidden = false;
  (asignaturaActual ? asignaturaActual.tests : []).forEach((test) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "tarjeta-seleccion tema-disponible";
    const estado = document.createElement("span");
    estado.className = "tema-estado";
    estado.textContent = test.url ? "Abrir aplicación" : "Elegir test";
    const nombre = document.createElement("strong");
    nombre.textContent = test.nombre;
    const descripcion = document.createElement("span");
    descripcion.textContent = test.descripcion;
    boton.append(estado, nombre, descripcion);
    boton.addEventListener("click", () => abrirTest(test));
    lista.append(boton);
  });
}

async function abrirTest(test) {
  if (test.url) {
    window.location.assign(test.url);
    return;
  }

  testActual = test;
  $("modos-dificultad").hidden = false;
  $("estado-banco").hidden = false;
  $("intro-aic").hidden = true;
  $("texto-modo-ayuda").hidden = false;
  banco = [];
  $("nombre-test-modo").textContent = test.nombre;
  $("lista-tests").hidden = true;
  $("selector-modo").hidden = false;
  document.querySelectorAll(".modo-cantidad").forEach((opcion) => { opcion.disabled = true; });
  $("estado-banco").textContent = "Cargando preguntas…";
  const bancoCargado = await cargarBanco(test);
  if (bancoCargado && asignaturaActual && asignaturaActual.id === "aic") {
    totalPreguntas = Math.min(30, banco.length);
    $("modos-dificultad").hidden = true;
    $("estado-banco").hidden = true;
    $("intro-aic").hidden = false;
    $("texto-modo-ayuda").hidden = true;
  }
}

function renderizarMenu() {
  const lista = $("menu-asignaturas");
  lista.innerHTML = "";
  ASIGNATURAS.forEach((asignatura) => {
    const grupo = document.createElement("details");
    grupo.className = "menu-asignatura";
    const titulo = document.createElement("summary");
    titulo.textContent = asignatura.nombre;
    grupo.append(titulo);
    asignatura.tests.forEach((test) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "enlace-menu-test";
      boton.textContent = test.nombre;
      boton.addEventListener("click", async () => {
        cerrarMenu();
        abrirAsignatura(asignatura);
        await abrirTest(test);
      });
      grupo.append(boton);
    });
    lista.append(grupo);
  });
}

function cerrarMenu() {
  $("fondo-menu").hidden = true;
  $("menu-navegacion").setAttribute("aria-hidden", "true");
  $("btn-menu").setAttribute("aria-expanded", "false");
}

function abrirMenu() {
  $("fondo-menu").hidden = false;
  $("menu-navegacion").setAttribute("aria-hidden", "false");
  $("btn-menu").setAttribute("aria-expanded", "true");
  $("btn-cerrar-menu").focus();
}

/* ---------- test ---------- */

function empezar() {
  const abiertas = banco.filter((q) => q.formato === "abierta");
  const cerradas = banco.filter((q) => q.formato !== "abierta");
  const totalAbiertas = Math.min(abiertas.length, Math.ceil(totalPreguntas * 0.2));
  preguntas = [
    ...barajar(abiertas).slice(0, totalAbiertas),
    ...barajar(cerradas).slice(0, totalPreguntas - totalAbiertas),
  ].map(prepararPregunta);
  preguntas = barajar(preguntas);
  respuestas = new Array(totalPreguntas).fill(null);
  evaluacionesManuales = new Array(totalPreguntas).fill(null);
  indice = 0;
  actualizarBotonModo();
  mostrar("pantalla-test");
  pintarPregunta();
}

function aciertosHastaAhora() {
  return preguntas.reduce((n, q, i) => n + (esAbierta(q)
    ? evaluacionesManuales[i] === true ? 1 : 0
    : respuestas[i] && q.respuestas_correctas.includes(respuestas[i]) ? 1 : 0), 0);
}

function fallosHastaAhora() {
  return preguntas.reduce((n, q, i) => n + (esAbierta(q)
    ? evaluacionesManuales[i] === false ? 1 : 0
    : respuestas[i] && !q.respuestas_correctas.includes(respuestas[i]) ? 1 : 0), 0);
}

function esAbierta(q) {
  return q.formato === "abierta";
}

function esCorrecta(i, q) {
  return esAbierta(q)
    ? evaluacionesManuales[i] === true
    : respuestas[i] !== null && q.respuestas_correctas.includes(respuestas[i]);
}

function respondidasHastaAhora() {
  return respuestas.filter((respuesta) => respuesta !== null).length;
}

function pintarPregunta() {
  const q = preguntas[indice];
  const seleccionGuardada = respuestas[indice];
  respondida = seleccionGuardada !== null;
  const abierta = esAbierta(q);

  $("contador").textContent = `Pregunta ${indice + 1} de ${totalPreguntas}`;
  $("marcador").textContent = modoTest === "examen"
    ? `Respondidas: ${respondidasHastaAhora()} de ${totalPreguntas}`
    : `Aciertos: ${aciertosHastaAhora()}`;
  $("progreso-barra").style.width = `${(indice / totalPreguntas) * 100}%`;
  $("progreso").setAttribute("aria-valuemax", String(totalPreguntas));
  $("progreso").setAttribute("aria-valuenow", String(indice));
  $("btn-anterior").disabled = indice === 0;

  const et = $("etiquetas");
  et.innerHTML = "";
  const bTema = document.createElement("span");
  bTema.className = "badge badge-tema";
  bTema.textContent = nombreTema(q.tema);
  const bTipo = document.createElement("span");
  bTipo.className = "badge badge-tipo";
  bTipo.textContent = TIPOS[q.tipo] || q.tipo;
  et.append(bTema, bTipo);

  $("enunciado").textContent = q.pregunta;

  const bloque = $("bloque-codigo");
  if (q.codigo) {
    $("codigo").textContent = q.codigo;
    bloque.hidden = false;
  } else {
    bloque.hidden = true;
  }

  const caja = $("opciones");
  caja.innerHTML = "";
  caja.hidden = abierta;
  $("respuesta-abierta").hidden = !abierta;
  if (abierta) {
    $("texto-respuesta-abierta").value = seleccionGuardada || "";
    $("texto-respuesta-abierta").disabled = respondida && modoTest === "estudio";
    $("btn-enviar-abierta").hidden = respondida && modoTest === "estudio";
    $("btn-enviar-abierta").textContent = respondida ? "Actualizar respuesta" : "Guardar respuesta";
    $("btn-enviar-abierta").disabled = false;
  } else {
    q.opciones.forEach((o) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opcion";
      b.dataset.letra = o.letra;
      const l = document.createElement("span");
      l.className = "letra";
      l.textContent = o.letra;
      const t = document.createElement("span");
      t.className = "texto";
      t.textContent = o.texto;
      b.append(l, t);
      if (respondida) {
        b.disabled = modoTest === "estudio";
        if (modoTest === "examen") {
          if (o.letra === seleccionGuardada) b.classList.add("seleccionada");
        } else if (q.respuestas_correctas.includes(o.letra)) b.classList.add("correcta");
        else if (o.letra === seleccionGuardada) b.classList.add("incorrecta");
        else b.classList.add("apagada");
      }
      b.addEventListener("click", () => responder(o.letra));
      caja.append(b);
    });
  }

  const explicacion = $("explicacion");
  const revisionAbierta = $("revision-abierta");
  const siguiente = $("btn-siguiente");
  const saltar = $("btn-saltar");
  revisionAbierta.hidden = true;
  if (respondida) {
    saltar.hidden = true;
    if (abierta && modoTest === "estudio") {
      $("veredicto").textContent = evaluacionesManuales[indice] === null
        ? "Compara tu respuesta con la solución modelo"
        : evaluacionesManuales[indice] ? "✔ Marcada como correcta" : "✘ Marcada para repasar";
      $("texto-explicacion").textContent = q.explicacion || "";
      $("respuesta-modelo").textContent = q.respuesta_modelo;
      revisionAbierta.hidden = false;
      $("btn-autoevaluar-ok").hidden = evaluacionesManuales[indice] !== null;
      $("btn-autoevaluar-ko").hidden = evaluacionesManuales[indice] !== null;
      $("btn-autoevaluar-ok").onclick = () => autoevaluarRespuesta(true);
      $("btn-autoevaluar-ko").onclick = () => autoevaluarRespuesta(false);
      explicacion.className = "explicacion " + (evaluacionesManuales[indice] === false ? "ko" : evaluacionesManuales[indice] === true ? "ok" : "");
      explicacion.hidden = false;
    } else if (modoTest === "examen") {
      $("veredicto").textContent = "Respuesta guardada";
      $("texto-explicacion").textContent = "La corrección se mostrará al terminar el examen.";
      explicacion.className = "explicacion";
      explicacion.hidden = false;
    } else {
      const acierto = q.respuestas_correctas.includes(seleccionGuardada);
      explicacion.className = "explicacion " + (acierto ? "ok" : "ko");
      $("veredicto").textContent = acierto ? "✔ Correcto" : `✘ Incorrecto · la respuesta correcta era la ${q.respuestas_correctas.join(", ")}`;
      $("texto-explicacion").textContent = q.explicacion || "";
      explicacion.hidden = false;
    }
    siguiente.textContent = indice === totalPreguntas - 1
      ? modoTest === "examen" ? "Terminar y revisar" : "Ver resultado"
      : "Siguiente";
    siguiente.hidden = abierta && modoTest === "estudio" && evaluacionesManuales[indice] === null;
  } else {
    explicacion.hidden = true;
    siguiente.hidden = true;
    saltar.hidden = false;
    saltar.textContent = indice === totalPreguntas - 1
      ? modoTest === "examen" ? "Saltar y revisar examen" : "Saltar y ver resultado"
      : "Saltar pregunta";
  }
}

function responder(letra) {
  if (respondida && modoTest === "estudio") return;
  respondida = true;
  const q = preguntas[indice];
  respuestas[indice] = letra;
  const acierto = q.respuestas_correctas.includes(letra);

  document.querySelectorAll("#opciones .opcion").forEach((b) => {
    b.classList.remove("correcta", "incorrecta", "apagada", "seleccionada");
    b.disabled = modoTest === "estudio";
    const l = b.dataset.letra;
    if (modoTest === "examen") {
      if (l === letra) b.classList.add("seleccionada");
    } else if (q.respuestas_correctas.includes(l)) b.classList.add("correcta");
    else if (l === letra) b.classList.add("incorrecta");
    else b.classList.add("apagada");
  });

  const ex = $("explicacion");
  if (modoTest === "examen") {
    ex.className = "explicacion";
    $("veredicto").textContent = "Respuesta guardada";
    $("texto-explicacion").textContent = "La corrección se mostrará al terminar el examen.";
  } else {
    ex.className = "explicacion " + (acierto ? "ok" : "ko");
    $("veredicto").textContent = acierto ? "✔ Correcto" : `✘ Incorrecto · la respuesta correcta era la ${q.respuestas_correctas.join(", ")}`;
    $("texto-explicacion").textContent = q.explicacion || "";
  }
  ex.hidden = false;

  $("marcador").textContent = modoTest === "examen"
    ? `Respondidas: ${respondidasHastaAhora()} de ${totalPreguntas}`
    : `Aciertos: ${aciertosHastaAhora()}`;
  const sig = $("btn-siguiente");
  sig.textContent = indice === totalPreguntas - 1
    ? modoTest === "examen" ? "Terminar y revisar" : "Ver resultado"
    : "Siguiente";
  sig.hidden = false;
  sig.focus({ preventScroll: true });
}

function guardarRespuestaAbierta() {
  if (respondida && modoTest === "estudio") return;
  const respuesta = $("texto-respuesta-abierta").value.trim();
  if (!respuesta) {
    $("texto-respuesta-abierta").setCustomValidity("Escribe una respuesta antes de continuar.");
    $("texto-respuesta-abierta").reportValidity();
    return;
  }
  $("texto-respuesta-abierta").setCustomValidity("");
  if (respuesta === respuestas[indice]) return;
  respuestas[indice] = respuesta;
  evaluacionesManuales[indice] = null;
  respondida = true;
  pintarPregunta();
  if (modoTest === "estudio") $("revision-abierta").scrollIntoView({ block: "nearest" });
}

function autoevaluarRespuesta(correcta) {
  if (!esAbierta(preguntas[indice]) || respuestas[indice] === null) return;
  evaluacionesManuales[indice] = correcta;
  pintarPregunta();
  $("marcador").textContent = `Aciertos: ${aciertosHastaAhora()}`;
}

function iniciarRevisionExamen() {
  const lista = $("lista-preguntas-examen");
  lista.innerHTML = "";
  preguntas.forEach((q, i) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-revision-abierta";
    const enunciado = document.createElement("h3");
    enunciado.textContent = `Pregunta ${i + 1}: ${q.pregunta}`;
    const respuesta = document.createElement("p");
    respuesta.textContent = respuestas[i] === null
      ? "Estado: sin responder (no suma ni resta)."
      : `Tu respuesta: ${textoRespuesta(q, respuestas[i])}`;
    const editar = document.createElement("button");
    editar.type = "button";
    editar.className = "btn btn-secundario";
    editar.textContent = respuestas[i] === null ? "Responder ahora" : "Cambiar respuesta";
    editar.addEventListener("click", () => {
      indice = i;
      mostrar("pantalla-test");
      pintarPregunta();
    });
    tarjeta.append(enunciado, respuesta, editar);
    lista.append(tarjeta);
  });
  const sinResponder = respuestas.filter((respuesta) => respuesta === null).length;
  $("estado-revision-examen").textContent = sinResponder
    ? `${sinResponder} pregunta${sinResponder === 1 ? "" : "s"} sin responder; no suman ni restan.`
    : "Todas las preguntas tienen respuesta.";
  mostrar("pantalla-revision-examen");
}

function iniciarAutoevaluacionExamen() {
  const abiertasRespondidas = preguntas
    .map((q, i) => ({ q, i }))
    .filter(({ q, i }) => esAbierta(q) && respuestas[i] !== null);
  if (!abiertasRespondidas.length) {
    terminar();
    return;
  }
  const lista = $("lista-revision-abierta");
  lista.innerHTML = "";
  abiertasRespondidas.forEach(({ q, i }) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-revision-abierta";
    const enunciado = document.createElement("h3");
    enunciado.textContent = `Pregunta ${i + 1}: ${q.pregunta}`;
    const tuRespuesta = document.createElement("p");
    tuRespuesta.textContent = `Tu respuesta: ${respuestas[i]}`;
    const modeloTitulo = document.createElement("strong");
    modeloTitulo.textContent = "Una posible solución";
    const modelo = document.createElement("pre");
    modelo.textContent = q.respuesta_modelo;
    const explicacion = document.createElement("p");
    explicacion.textContent = q.explicacion || "";
    const acciones = document.createElement("div");
    acciones.className = "acciones";
    [true, false].forEach((correcta) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "btn btn-secundario";
      boton.textContent = correcta ? "La considero correcta" : "Necesito repasarla";
      boton.disabled = evaluacionesManuales[i] !== null;
      if (evaluacionesManuales[i] === correcta) boton.classList.add("autoevaluacion-seleccionada");
      boton.addEventListener("click", () => {
        evaluacionesManuales[i] = correcta;
        pintarEstadoRevisionExamen();
        boton.parentElement.querySelectorAll("button").forEach((opcion) => {
          opcion.disabled = true;
          if (opcion === boton) opcion.classList.add("autoevaluacion-seleccionada");
        });
      });
      acciones.append(boton);
    });
    tarjeta.append(enunciado, tuRespuesta, modeloTitulo, modelo, explicacion, acciones);
    lista.append(tarjeta);
  });
  pintarEstadoRevisionExamen();
  mostrar("pantalla-autoevaluacion-examen");
}

function pintarEstadoRevisionExamen() {
  const indicesAbiertos = preguntas
    .map((q, i) => esAbierta(q) && respuestas[i] !== null ? i : -1)
    .filter((i) => i >= 0);
  const evaluadas = indicesAbiertos.filter((i) => evaluacionesManuales[i] !== null).length;
  const completas = evaluadas === indicesAbiertos.length;
  $("estado-revision-abierta").textContent = completas
    ? "Has evaluado todas las respuestas abiertas contestadas."
    : `Evalúa las respuestas abiertas contestadas para continuar (${evaluadas}/${indicesAbiertos.length}).`;
  $("btn-finalizar-revision").disabled = !completas;
  $("btn-finalizar-revision").textContent = completas ? "Finalizar y ver nota" : "Evalúa las respuestas abiertas";
}

function siguiente() {
  if (!respondida) return;
  if (esAbierta(preguntas[indice]) && modoTest === "estudio" && evaluacionesManuales[indice] === null) return;
  if (indice < totalPreguntas - 1) {
    indice++;
    pintarPregunta();
  } else {
    if (modoTest === "examen") iniciarRevisionExamen();
    else terminar();
  }
}

function saltarPregunta() {
  if (respondida) return;
  if (indice < totalPreguntas - 1) {
    indice++;
    pintarPregunta();
  } else if (modoTest === "examen") {
    iniciarRevisionExamen();
  } else {
    terminar();
  }
}

function insertarSimbolo(simbolo) {
  const campo = $("texto-respuesta-abierta");
  if (campo.disabled) return;
  const inicio = campo.selectionStart;
  const fin = campo.selectionEnd;
  campo.setRangeText(simbolo, inicio, fin, "end");
  campo.focus();
}

function renderizarPaletaAlgebra() {
  const paleta = $("paleta-algebra");
  paleta.innerHTML = "";
  SIMBOLOS_ALGEBRA.forEach((simbolo) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "simbolo-algebra";
    boton.textContent = simbolo;
    boton.setAttribute("aria-label", `Insertar ${simbolo}`);
    boton.addEventListener("mousedown", (e) => e.preventDefault());
    boton.addEventListener("click", () => insertarSimbolo(simbolo));
    paleta.append(boton);
  });
}

function enviarRespuestaAbierta() {
  guardarRespuestaAbierta();
}

function abandonar() {
  if (confirm("¿Abandonar el test? No se guardará ninguna nota.")) {
    pintarTests();
    mostrar("pantalla-tests");
  }
}

/* ---------- resultados ---------- */

function filaDesglose(nombre, ok, total) {
  const f = document.createElement("div");
  f.className = "fila-desglose";
  const n = document.createElement("span");
  n.textContent = nombre;
  const barra = document.createElement("div");
  barra.className = "barra";
  const relleno = document.createElement("span");
  relleno.style.width = total ? `${(ok / total) * 100}%` : "0%";
  barra.append(relleno);
  const c = document.createElement("span");
  c.className = "cifras";
  c.textContent = `${ok}/${total}`;
  f.append(n, barra, c);
  return f;
}

function desglosar(destino, clave, etiquetas) {
  const acum = {};
  preguntas.forEach((q, i) => {
    const k = q[clave];
    acum[k] = acum[k] || { ok: 0, total: 0 };
    acum[k].total++;
    if (esCorrecta(i, q)) acum[k].ok++;
  });
  destino.innerHTML = "";
  Object.keys(acum)
    .sort()
    .forEach((k) => {
      const etiqueta = clave === "tema" ? nombreTema(k) : etiquetas[k] || String(k);
      destino.append(filaDesglose(etiqueta, acum[k].ok, acum[k].total));
    });
}

function textoOpcion(q, letra) {
  const o = q.opciones.find((x) => x.letra === letra);
  return o ? `${o.letra}) ${o.texto}` : "(sin responder)";
}

function textoRespuesta(q, respuesta) {
  if (esAbierta(q)) return respuesta || "(sin respuesta)";
  return textoOpcion(q, respuesta);
}

function terminar() {
  const aciertos = aciertosHastaAhora();
  const fallos = fallosHastaAhora();
  const sinResponder = respuestas.filter((respuesta) => respuesta === null).length;
  const penalizacion = modoTest === "examen" ? (fallos / 3) : 0;
  const nota = Math.max(0, ((aciertos - penalizacion) / totalPreguntas) * 10);

  $("titulo-resultado").textContent = `${asignaturaActual.nombre} - ${testActual.nombre}`;
  $("progreso-barra").style.width = "100%";
  $("nota-numero").textContent = formatoNota(nota);
  $("nota-detalle").textContent = modoTest === "examen"
    ? `Modo examen: ${aciertos} aciertos, ${fallos} fallos y ${sinResponder} sin responder. Penalización: ${formatoNota((penalizacion / totalPreguntas) * 10)} puntos.`
    : `${aciertos} aciertos, ${fallos} fallos y ${sinResponder} sin responder de ${totalPreguntas} preguntas.`;

  $("nota-historica").textContent = "Guardando nota en este navegador…";

  desglosar($("desglose-tipo"), "tipo", TIPOS);
  desglosar($("desglose-tema"), "tema", TEMAS);

  const lista = $("lista-falladas");
  lista.innerHTML = "";
  const falladas = preguntas.map((q, i) => ({ q, i })).filter(({ q, i }) => respuestas[i] !== null && !esCorrecta(i, q));
  const pendientes = preguntas.map((q, i) => ({ q, i })).filter(({ i }) => respuestas[i] === null);
  const revision = modoTest === "examen" ? preguntas.map((q, i) => ({ q, i })) : [...falladas, ...pendientes];
  $("titulo-falladas").textContent = modoTest === "examen"
    ? `Revisión del examen (${revision.length} preguntas)`
    : revision.length ? `Falladas o sin responder (${revision.length})` : "Preguntas falladas";
  if (!revision.length) {
    const p = document.createElement("p");
    p.textContent = "¡Has acertado todas las preguntas contestadas!";
    lista.append(p);
  }
  revision.forEach(({ q, i }) => {
    const d = document.createElement("details");
    const s = document.createElement("summary");
    s.textContent = `${i + 1}. ${q.pregunta}`;
    d.append(s);
    const cont = document.createElement("div");
    cont.className = "detalle";
    if (q.codigo) {
      const pre = document.createElement("pre");
      pre.className = "codigo";
      const code = document.createElement("code");
      code.textContent = q.codigo;
      pre.append(code);
      cont.append(pre);
    }
    const tu = document.createElement("p");
    tu.className = "tu";
    tu.textContent = "Tu respuesta: " + textoRespuesta(q, respuestas[i]);
    const ok = document.createElement("p");
    ok.className = "ok";
    ok.textContent = esAbierta(q)
      ? "Una posible solución: " + q.respuesta_modelo
      : "Correcta: " + q.respuestas_correctas.map((l) => textoOpcion(q, l)).join(" · ");
    const ex = document.createElement("p");
    ex.textContent = q.explicacion || "";
    cont.append(tu, ok, ex);
    d.append(cont);
    lista.append(d);
  });

  const guardado = guardarIntentoLocal({
    asignaturaNombre: asignaturaActual.nombre,
    testNombre: testActual.nombre,
    aciertos,
    total: totalPreguntas,
    nota,
    modo: modoTest,
  });
  $("nota-historica").textContent = guardado
    ? "Nota guardada en este navegador."
    : "No se pudo guardar la nota localmente. Comprueba el almacenamiento del navegador.";

  mostrar("pantalla-resultados");
}

/* ---------- eventos ---------- */

document.addEventListener("keydown", (e) => {
  if ($("pantalla-test").hidden) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;
  const k = e.key.toUpperCase();
  if (!respondida || modoTest === "examen") {
    let letra = null;
    if (/^[A-D]$/.test(k)) letra = k;
    else if (/^[1-4]$/.test(k)) letra = LETRAS[Number(k) - 1];
    if (letra && preguntas[indice].opciones.some((o) => o.letra === letra)) responder(letra);
  } else if (e.key === "Enter" || e.key === "ArrowRight") {
    e.preventDefault();
    siguiente();
  }
});

document.querySelectorAll(".modo-cantidad").forEach((btn) => btn.addEventListener("click", () => {
  totalPreguntas = Number(btn.dataset.total);
  if (asignaturaActual && asignaturaActual.id === "aic") {
    $("modos-dificultad").hidden = true;
    $("estado-banco").hidden = true;
    $("intro-aic").hidden = false;
    $("texto-modo-ayuda").hidden = true;
  } else {
    empezar();
  }
}));
$("btn-comenzar-aic").addEventListener("click", empezar);
$("btn-cambiar-cantidad-aic").addEventListener("click", () => {
  $("intro-aic").hidden = true;
  $("texto-modo-ayuda").hidden = false;
  $("modos-dificultad").hidden = false;
  $("estado-banco").hidden = false;
});
$("btn-siguiente").addEventListener("click", siguiente);
$("btn-saltar").addEventListener("click", saltarPregunta);
$("btn-enviar-abierta").addEventListener("click", enviarRespuestaAbierta);
$("btn-volver-examen").addEventListener("click", () => {
  indice = 0;
  mostrar("pantalla-test");
  pintarPregunta();
});
$("btn-entregar-examen").addEventListener("click", iniciarAutoevaluacionExamen);
$("btn-finalizar-revision").addEventListener("click", terminar);
$("btn-menu").addEventListener("click", abrirMenu);
$("btn-cerrar-menu").addEventListener("click", cerrarMenu);
$("cerrar-menu-fondo").addEventListener("click", cerrarMenu);
$("btn-menu-perfil").addEventListener("click", () => {
  cerrarMenu();
  mostrar("pantalla-perfil");
  pintarPerfil();
});
$("btn-menu-asignaturas").addEventListener("click", () => {
  cerrarMenu();
  mostrar("pantalla-asignaturas");
});
$("btn-perfil-asignaturas").addEventListener("click", () => {
  mostrar("pantalla-asignaturas");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("fondo-menu").hidden) {
    cerrarMenu();
    $("btn-menu").focus();
  }
});
$("btn-modo-test").addEventListener("click", () => {
  if (!$("pantalla-test").hidden) return;
  modoTest = modoTest === "estudio" ? "examen" : "estudio";
  actualizarBotonModo();
});
$("btn-anterior").addEventListener("click", () => {
  if (indice > 0) {
    indice--;
    pintarPregunta();
  }
});
$("btn-abandonar").addEventListener("click", abandonar);
$("btn-repetir").addEventListener("click", empezar);
$("btn-inicio").addEventListener("click", () => {
  pintarTests();
  mostrar("pantalla-tests");
});

$("btn-abrir-sql-novedades").addEventListener("click", () => {
  window.location.assign("sql-en-vivo.html");
});
$("btn-volver-asignaturas").addEventListener("click", () => mostrar("pantalla-asignaturas"));
$("btn-volver-lista-tests").addEventListener("click", () => pintarTests());

renderizarAsignaturas();
renderizarMenu();
renderizarPaletaAlgebra();
mostrar("pantalla-asignaturas");
