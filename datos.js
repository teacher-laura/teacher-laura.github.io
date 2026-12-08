// ============================================================
//  LISTA DE JUEGOS DE LA WEB
//  Para añadir un juego:
//   1. pon su archivo en la carpeta "juegos" (por ejemplo juegos/mi-juego.html),
//   2. pon su captura en "img/juegos" con el mismo nombre (img/juegos/mi-juego.jpg, 960x540),
//   3. añade una línea en JUEGOS.
//  Para un curso o asignatura nueva, añade una línea en SECCIONES.
// ============================================================

// Cada sección es una carpeta de la página principal.
// etapa: "Infantil" o "Primaria". curso: solo en Primaria.
// idioma: "EN" (en inglés) o "ES" (en español). La de Festividades no lleva: tiene de los dos.
// dibujo: el dibujo de la carpeta: "ingles", "ciencias", "sociales" o "fiestas".
// color: el color de la carpeta. Tiene que ser oscuro para que el texto blanco se lea bien.
const SECCIONES = [
  { id: "infantil-english",    etapa: "Infantil", curso: "",               asignatura: "English",           dibujo: "ingles",   color: "#CF4128", idioma: "EN" },
  { id: "1-natural-science",   etapa: "Primaria", curso: "1º de Primaria", asignatura: "Natural Science",   dibujo: "ciencias", color: "#1E8449", idioma: "EN" },
  { id: "1-ciencias-sociales", etapa: "Primaria", curso: "1º de Primaria", asignatura: "Ciencias Sociales", dibujo: "sociales", color: "#2A66C8", idioma: "ES" },
  { id: "1-english",           etapa: "Primaria", curso: "1º de Primaria", asignatura: "English",           dibujo: "ingles",   color: "#CF4128", idioma: "EN" },
  { id: "festividades",        etapa: "Todo el año", curso: "",            asignatura: "Festividades",      dibujo: "fiestas",  color: "#7B3FA8", idioma: "" },
];

// Las fiestas del curso, en orden. Los juegos de la carpeta Festividades
// llevan como "unidad" uno de estos nombres.
// meses: los meses en que la portada enseña primero los juegos de esa fiesta
//   (1 = enero ... 12 = diciembre). Fuera de esos meses salen al final.
const FIESTAS = [
  { nombre: "Halloween",         meses: [10] },
  { nombre: "Christmas",         meses: [12] },
  { nombre: "Día de la Paz",     meses: [1] },
  { nombre: "Carnival",          meses: [2] },
  { nombre: "St. Patrick's Day", meses: [3] },
  { nombre: "Easter",            meses: [3, 4] },
  { nombre: "Día del Libro",     meses: [4] },
];

// seccion: el id de una de las SECCIONES de arriba. Si un juego va en dos
//   carpetas, pon las dos así: seccion: ["festividades", "1-english"].
// para: solo en los juegos de Festividades: para quién es,
//   por ejemplo "Infantil", "1º de Primaria" o "Infantil y 1º de Primaria".
// unidad: el tema o unidad donde aparece dentro de su sección.
// extras: "profe" (panel del profe), "lista" (lista de clase), "voz" (dice las palabras en voz alta).
// fecha: el día en que se subió (año-mes-día). Los juegos de los
//   últimos 60 días salen en "Novedades" de la página principal
//   (los de la primera subida, el 2026-12-07, no cuentan como nuevos).
// La pizarra de la portada enseña los juegos en este mismo orden.
const JUEGOS = [
  { titulo: "Dino World!",    archivo: "juegos/dino-world.html",     seccion: "infantil-english",  unidad: "Dinosaurs",    texto: "Meet, read, feed and hatch: cuatro juegos con dinosaurios.",                     extras: ["profe", "voz"],  fecha: "2026-12-07" },
  { titulo: "Colour Hunt",    archivo: "juegos/colour-hunt.html",    seccion: "infantil-english",  unidad: "Colours",      texto: "Find something blue! Busca cosas de cada color en el parque, la playa o el cuarto de juguetes.", extras: ["profe"], fecha: "2026-12-07" },
  { titulo: "Count and Tap!", archivo: "juegos/count-and-tap.html",  seccion: "infantil-english",  unidad: "Numbers",      texto: "Cuenta los dibujos y toca el número. Del 1 al 10 para 3 años y del 1 al 20 para 4 y 5 años.", extras: ["profe"], fecha: "2026-12-07" },
  { titulo: "My Body Games",  archivo: "juegos/my-body.html",        seccion: "1-natural-science", unidad: "My Body",      texto: "Head, trunk and limbs: arrastra, escucha, colorea y juega a Simon says.",       extras: ["profe", "voz"],  fecha: "2026-12-07" },
  { titulo: "Inside My Body", archivo: "juegos/inside-my-body.html", seccion: "1-natural-science", unidad: "My Body",      texto: "Bones, muscles or skin? Y una lupa de rayos X para mirar por dentro.",            extras: ["profe", "voz"],  fecha: "2026-12-07" },
  { titulo: "My Five Senses", archivo: "juegos/my-five-senses.html", seccion: "1-natural-science", unidad: "The Senses",   texto: "See, hear, smell, taste and touch: ¿qué sentidos usamos?",                       extras: ["voz"],           fecha: "2026-12-07" },
  { titulo: "Así son nuestras casas", archivo: "juegos/asi-son-nuestras-casas.html", seccion: "1-ciencias-sociales", unidad: "Nuestras casas", texto: "¿Casa o bloque? ¿Antigua o moderna? Construye tu casa, amuéblala y conoce a los trabajadores que la hacen.", extras: ["profe", "lista", "voz"], fecha: "2026-12-08" },
  { titulo: "In, On, Under!", archivo: "juegos/in-on-under.html",    seccion: "1-english",         unidad: "Prepositions", texto: "Where is it? Arrastra, elige y escucha, con un turno para cada niño.",            extras: ["lista", "voz"],  fecha: "2026-12-07" },
  { titulo: "She has... He has...", archivo: "juegos/she-has-he-has.html", seccion: "1-english", unidad: "Describing people", texto: "Look at the child: escribe la frase o ordena las palabras para decir cómo es su pelo y sus ojos.", extras: ["profe", "voz"], fecha: "2026-12-08" },
  { titulo: "Christmas Tree", archivo: "juegos/christmas-tree.html", seccion: "festividades", unidad: "Christmas", para: "Infantil", texto: "Listen and decorate! Decora el árbol de Navidad y busca los adornos que se nombran.", extras: ["profe", "voz"], fecha: "2026-12-08" },
];
