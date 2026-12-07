// ============================================================
//  LISTA DE JUEGOS DE LA WEB
//  Para añadir un juego: pon su archivo en la carpeta "juegos"
//  y añade una línea en JUEGOS. Para un curso o asignatura
//  nueva, añade una línea en SECCIONES.
// ============================================================

// Cada sección es una "puerta" de la página principal.
// etapa: "Infantil" o "Primaria". curso: solo en Primaria.
// idioma: "EN" (en inglés) o "ES" (en español).
const SECCIONES = [
  { id: "infantil-english",    etapa: "Infantil", curso: "",               asignatura: "English",           icono: "🧸", color: "#ff8a5b", idioma: "EN" },
  { id: "1-natural-science",   etapa: "Primaria", curso: "1º de Primaria", asignatura: "Natural Science",   icono: "🌱", color: "#4fae62", idioma: "EN" },
  { id: "1-ciencias-sociales", etapa: "Primaria", curso: "1º de Primaria", asignatura: "Ciencias Sociales", icono: "🌍", color: "#3a9bd1", idioma: "ES" },
  { id: "1-english",           etapa: "Primaria", curso: "1º de Primaria", asignatura: "English",           icono: "💬", color: "#9a6fd6", idioma: "EN" },
];

// seccion: el id de una de las SECCIONES de arriba.
// unidad: el tema o unidad donde aparece dentro de su sección.
// extras: "profe" (panel del profe), "lista" (lista de clase), "voz" (lee en voz alta).
// fecha: el día en que se subió (año-mes-día). Los juegos de los
//   últimos 60 días salen en "Novedades" de la página principal
//   (los de la primera subida, el 2026-12-07, no cuentan como nuevos).
const JUEGOS = [
  { titulo: "Count and Tap!",  archivo: "juegos/count-and-tap.html",  seccion: "infantil-english",  unidad: "Numbers",      icono: "🔢", texto: "Cuenta los dibujos y toca el número correcto. Dos niveles.",          extras: ["profe"],               fecha: "2026-12-07" },
  { titulo: "Colour Hunt",     archivo: "juegos/colour-hunt.html",    seccion: "infantil-english",  unidad: "Colours",      icono: "🎨", texto: "Find something blue! Busca en el dibujo las cosas de cada color.",     extras: ["profe"],               fecha: "2026-12-07" },
  { titulo: "Dino World!",     archivo: "juegos/dino-world.html",     seccion: "infantil-english",  unidad: "Dinosaurs",    icono: "🦕", texto: "Conoce a los dinosaurios: cómo son, qué comen y cómo nacen.",          extras: ["profe", "voz"],        fecha: "2026-12-07" },
  { titulo: "My Body Games",   archivo: "juegos/my-body.html",        seccion: "1-natural-science", unidad: "My Body",      icono: "🧍", texto: "Head, trunk and limbs: coloca las partes del cuerpo.",                 extras: ["profe", "voz"],        fecha: "2026-12-07" },
  { titulo: "Inside My Body",  archivo: "juegos/inside-my-body.html", seccion: "1-natural-science", unidad: "My Body",      icono: "🦴", texto: "Bones, muscles and skin: lo que hay dentro del cuerpo.",               extras: ["lista", "voz"],        fecha: "2026-12-07" },
  { titulo: "My Five Senses",  archivo: "juegos/my-five-senses.html", seccion: "1-natural-science", unidad: "The Senses",   icono: "👀", texto: "See, hear, smell, taste and touch: los cinco sentidos.",               extras: ["voz"],                 fecha: "2026-12-07" },
  { titulo: "In, On, Under!",  archivo: "juegos/in-on-under.html",    seccion: "1-english",         unidad: "Prepositions", icono: "📦", texto: "Where is it? In, on or under, con turnos para toda la clase.",          extras: ["lista", "voz"],        fecha: "2026-12-07" },
];
