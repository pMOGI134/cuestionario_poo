# Banco de Tests Universitarios

Aplicación web para practicar con **tests tipo examen**, organizada por asignaturas. Eliges una asignatura, accedes a sus tests y la app genera un cuestionario aleatorio, lo corrige al momento y calcula tu nota.

---

##  Funciones

### Selección de asignatura
- Pantalla inicial con las asignaturas disponibles.
- Al elegir una asignatura se accede a la lista de **tests** de esa asignatura.
- Actualmente disponible:
-  **POO (Programación Orientada a Objetos)**.
-  **AIC (Arquitectura e Ingeniería de Computadores)**
-  **F.WEB (Fundamentos de la WEB)**
-  **Bases de datos**

### Tests
- Cada test tiene su propio banco de preguntas en un archivo `.json`.
- En cada intento puedes elegir **10 preguntas (fácil), 20 (medio) o 30 (completo)**; las preguntas se seleccionan al azar del banco.
- Selector de modo disponible para todos los tests: **Estudio**, con corrección inmediata y sin penalización, o **Examen**, con un tercio del valor de cada respuesta incorrecta descontado y las soluciones ocultas hasta el final. Las preguntas en blanco no penalizan y la nota mínima es 0.
- Menú lateral con acceso a **Mi progreso**, que muestra el número de tests completados, la nota media, la mejor nota y el historial de intentos. Las notas se guardan en el almacenamiento local del navegador y no se sincronizan entre dispositivos.
- El test de Bases de datos incluye ejercicios abiertos de álgebra relacional: escribe tu expresión y compárala con una solución modelo. En modo Estudio te autoevalúas al responder; en modo Examen, al terminar y antes de calcular la nota.
- En Bases de datos también puedes abrir **SQL en vivo**, una aplicación interactiva para practicar consultas SQL.
- Puedes saltar preguntas y volver a ellas antes de terminar. En modo Examen hay una revisión previa a la entrega; las preguntas en blanco no suman ni restan. Los ejercicios abiertos incluyen botones para insertar símbolos de álgebra relacional en el cursor.
- Las **opciones se mezclan** en cada pregunta.
- Barra de progreso y contador ajustados al modo elegido (`Pregunta X de N`).
- **Corrección inmediata**: la respuesta correcta se marca en verde y la incorrecta en rojo.
- Preguntas con **fragmentos de código** para analizar, y compatibilidad con imágenes.
- **Nota final sobre 10** y número de aciertos al terminar.
- Botón para **repetir el test** con una nueva selección de preguntas.
- Diseño adaptable a móvil.

El historial permanece en el navegador donde se completan los tests. Si se borran los datos del sitio o se cambia de navegador/dispositivo, el historial no estará disponible.

# Bancos de preguntas disponibles

Cada asignatura tiene su propio archivo JSON, con el mismo formato 

| Asignatura | Archivo | Preguntas |
|---|---|---:|
| POO (Temas 1–3) | `preguntas.json` | 200 |
| POO (Temas 4–6) | `preguntas_poo_temas4_6.json` | 271 |
| FW · JavaScript y Node (Temas 1–5) | `preguntas_fw_js_node.json` | 261 |
| FW · Temas 4 y 5 (navegador y Web semántica) | `preguntas_fw_temas4_5.json` | 104 |
| FW · Bases de datos y MongoDB (Temas 6–7) | `preguntas_fw_bd_mongodb.json` | 62 |
| Bases de datos relacionales (Temas 6–7) | `preguntas_bd_relacional.json` | 325 |
| Bases de datos · SQL avanzado (Tema 8) | `preguntas_bd_tema8_sql.json` | 99 |
| AIC · Arquitectura e Ingeniería de Computadores (Tema 1) | `preguntas_aic_tema1.json` | 50 |
| AIC · Temas 6–7 · Trakata Asalto al Boyberry | `preguntas_aic_temas6_7.json` | 82 |

---

## POO (Temas 1–3)

Banco de 200 preguntas de dificultad media-alta basadas en los temas de la asignatura.

| Tema | Contenido |
|---|---|
| 1 | Introducción a la POO (abstracción, encapsulación, jerarquías, modularidad, tipado, UML…) |
| 2 | Introducción al lenguaje Java (tipos, control de flujo, clases, arrays, paquetes…) |
| 3 | Herencia y polimorfismo (herencia, sobrescritura, clases abstractas, interfaces…) |

### Tipos de pregunta

- **Test conceptual:** teoría y definiciones.
- **Análisis de código:** ¿qué imprime?, ¿compila?, ¿qué excepción se lanza? Las preguntas de código se han comprobado compilándolas y ejecutándolas con Java 21.
- **Estructura de Java:** sintaxis, modificadores, paquetes y arrays.
- **Diseño y UML.**

---

## FW · Fundamentos de la Web: JavaScript y Node (Temas 1–5)

Banco de 261 preguntas basadas en el Bloque III de la asignatura (tecnologías de servidor web), con un reparto de 72 fáciles, 142 medias y 47 difíciles.

| Tema | Contenido | Preguntas |
|---|---|---:|
| 1 | Introducción a JavaScript y Node.js (ECMAScript, navegador frente a runtime, V8, NPM, LTS, modelo no bloqueante…) | 27 |
| 2 | Lenguaje JavaScript (tipado dinámico, arrays, valores falsos, funciones, closures, arrow functions, objetos, clases, excepciones…) | 106 |
| 3 | Estructuras de datos (`Array`, `Set` y `Map`, recorridos, ordenación, búsqueda, eficiencia…) | 65 |
| 4 | Módulos ESM (`export`, `import`, `export default`, `import * as`, módulos en navegador y en Node…) | 31 |
| 5 | Módulos en Node (módulos incluidos, `fs`, NPM, `package.json`, CommonJS frente a ESM, lodash…) | 32 |

### Tipos de pregunta

- **Teoría (158):** definiciones y características del lenguaje y de Node.
- **Análisis de código (51):** ¿qué muestra por consola? Incluye programas de varios archivos con módulos.
- **Encontrar el error (52):** qué falla en un fragmento de código y por qué.

Todas las preguntas de análisis de código y de errores se han comprobado ejecutándolas con Node.js 22.

---

## FW · Bases de datos y MongoDB (Temas 6–7)

Banco de 62 preguntas sobre bases de datos en aplicaciones web y MongoDB: 19 fáciles, 29 medias y 14 difíciles.

| Tema | Contenido | Preguntas |
|---|---|---:|
| 6 | Bases de datos en aplicaciones web | 23 |
| 7 | MongoDB | 39 |

## SQL en vivo

Disponible desde la asignatura **Bases de datos**. Incluye teoría, retos y un banco SQL interactivo con bases de datos de ejemplo.

---

## AIC · Arquitectura e Ingeniería de Computadores (Tema 1)

Banco de 50 preguntas del Tema 1 de la asignatura, con 18 fáciles, 19 medias y 13 difíciles.

| Tema | Contenido |
|---|---|
| 1 | Introducción a la arquitectura e ingeniería de computadores (arquitectura frente a organización, repertorio de instrucciones, von Neumann y Harvard, RISC y CISC, rendimiento, jerarquía de memoria, ley de Moore…) |

### Tipos de pregunta

- **Test conceptual:** clasificar decisiones de diseño como cuestiones de arquitectura o de organización, y teoría del tema.
- **Cálculo:** tiempo de CPU (`T = N · CPI / f`) y ley de Amdahl.

---

## Cómo añadir un banco nuevo

1. Crea un archivo JSON con el formato anterior (4 opciones por pregunta y una sola respuesta correcta).
2. Usa un `asignatura` propio y numera los temas desde 1.
3. Para las preguntas con código, rellena el campo `codigo` y, si es posible, ejecútalas antes para comprobar la respuesta.
4. Reparte las respuestas correctas entre A, B, C y D y evita que la correcta sea siempre la opción más larga.
##  Estructura del proyecto

Esto es secreto

## Cómo usarla

La app carga las preguntas con `fetch`, por lo que **no funciona abriendo `index.html` con doble clic** (`file://`). Hay que servirla con un servidor local:

```bash
# Con Python
python3 -m http.server 8000

# o con Node
npx serve .
```

Después abre `http://localhost:8000` en el navegador.

También puede publicarse tal cual en **GitHub Pages**.

---

##  Formato de las preguntas

Cada pregunta del archivo JSON sigue esta estructura:

```json
{
  "id": 1,
  "tema": 3,
  "tipo": "codigo",
  "diapositiva": "T3-S27",
  "pregunta": "¿Qué imprime el siguiente programa?",
  "imagen": "",
  "codigo": "public class Main { ... }",
  "opciones": [
    { "letra": "A", "texto": "..." },
    { "letra": "B", "texto": "..." },
    { "letra": "C", "texto": "..." },
    { "letra": "D", "texto": "..." }
  ],
  "respuestas_correctas": ["B"],
  "explicacion": "Por qué esta es la respuesta correcta."
}
```

| Campo | Descripción |
|-------|-------------|
| `pregunta` | Enunciado. |
| `codigo` | Fragmento de código opcional (cadena vacía si no hay). |
| `imagen` | Ruta de imagen opcional. |
| `opciones` | Lista de opciones con `letra` y `texto`. |
| `respuestas_correctas` | Letra(s) de la opción correcta. |
| `tema`, `tipo`, `diapositiva`, `explicacion` | Metadatos para clasificar y revisar. |

---

##  Cómo añadir un nuevo test o asignatura

Te jodes, las creo yo, no me toquéis la base de datos. 

## Próximas actualizaciones

- [ ] Nuevos tests de **POO** (por temas o por bloques).
- [ ] Modo Aitor donde todas las preguntas vienen ya con la respuesta
- [ ] Modo Nuzlocke: Pues eliges a tu inicial (Preferiblemente mudkid) y te aventuras a la 3 gen. Los primeros gym caen fácil pero un puto Azumarill mata a la mitad de tu equipo antes del 3 gym.
- [ ] Añadiremos un emulador de consolas de nintendo por que no
- [ ] Función tinder.
- [ ] Gooner mode requested by Aitork
- [ ] Emulador de GTA VI (Work in progress)



## Tecnologías

HTML5 · CSS3 · JavaScript (vanilla) · JSON

## Licencia
Me da igual lo que hagáis con esto la verdad solo es un proyecto personal.
