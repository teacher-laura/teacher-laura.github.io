# Juegos interactivos de Laura

Web pública con los juegos interactivos (en inglés, para Infantil y Primaria, pensados para la pizarra digital) de una profe de primaria. Se publica con GitHub Pages.

- Web: https://teacher-laura.github.io
- Repositorio: `teacher-laura/teacher-laura.github.io` (rama `main`). Cada push a `main` publica la web en uno o dos minutos.
- La herramienta `gh` no está en el PATH: usa `~/.local/bin/gh`.

## Cómo hablar con la usuaria

- Escribe en español, con palabras sencillas: no es programadora y está empezando con GitHub.
- Explica qué has hecho y qué verá ella, no los detalles técnicos.

## Commits y push

- Decide tú cuándo hacer commit y push, sin pedir permiso: la usuaria lo ha autorizado para este proyecto.
- Haz commit y push cuando un cambio esté terminado y comprobado (por ejemplo, un juego nuevo añadido y su tarjeta funcionando), no a medias.
- Mensajes de commit en español, cortos y claros.
- Después de hacer push, comprueba que la web se ha publicado (`~/.local/bin/gh api repos/teacher-laura/teacher-laura.github.io/pages --jq .status` debe dar `built`) y que las páginas cambiadas cargan.

## Estructura

- `datos.js`: la lista de la web. `SECCIONES` son las carpetas de la portada (etapa, curso, asignatura, dibujo y color) y `JUEGOS` son los juegos (sección, unidad, texto, extras y fecha). La pizarra de la portada enseña los juegos en el orden de `JUEGOS`.
- `index.html`: la página que pinta todo a partir de `datos.js`: la portada, una página por sección con los juegos agrupados por unidad (`#id-de-la-seccion`), el buscador, "Novedades" y la página `#como-usar`. Normalmente no hace falta tocarla.
- `juegos/`: un archivo HTML por juego, autocontenido.
- `img/juegos/`: una captura por juego (`mismo-nombre.jpg`, 960x540). Se usa en la pizarra, en las carpetas y en las tarjetas. Si falta, la tarjeta sale sin imagen.
- `img/compartir.jpg`: la imagen de vista previa al compartir el enlace (WhatsApp, etc.). `favicon.svg`: el icono de la pestaña.
- `herramientas/captura.sh`: hace la captura de un juego con Chrome sin ventana.
- `.nojekyll`: hace que GitHub Pages sirva los archivos tal cual.

## Diseño

La idea es un aula: una pared amarilla (`#FFD43B`) con una cenefa de ondas, una pizarra digital que va enseñando los juegos de verdad, y una carpeta de color por asignatura con las capturas asomando. Las asignaturas tienen color fijo: English rojo `#CF4128`, Natural Science verde `#1E8449`, Ciencias Sociales azul `#2A66C8` y Festividades morado `#7B3FA8` (todos con contraste suficiente para texto blanco). Letras: Fredoka (títulos), Nunito (texto) y Playpen Sans solo en el pósit. La usuaria quiere una web visual y dinámica pero que no sea cargante: nada de adornos que no informen, y como mucho un movimiento suave por cosa.

Para probar el móvil usa el navegador del panel con el tamaño "mobile": Chrome sin ventana no baja de 500 px de ancho y da capturas engañosas.

## Qué da la usuaria

Es profe de inglés en Infantil. En 1º de Primaria da Natural Science (en inglés), Ciencias Sociales (en español) e Inglés. También da Robótica y Atención Educativa en 5º, pero para esas no hace juegos (no tienen sección). Puede cambiar de curso otros años: en ese caso se añaden secciones nuevas en `SECCIONES`.

Los juegos de fiestas (Halloween, Navidad, Carnaval…) van en la carpeta `festividades` (grupo «Todo el año»). Su `unidad` es el nombre de la fiesta tal como sale en `FIESTAS` (`datos.js`) y llevan `para` con el curso («Infantil», «1º de Primaria»…). En los meses de cada fiesta, sus juegos salen los primeros en la pizarra de la portada y en la carpeta. Si un juego de fiesta también es de una unidad de una asignatura, `seccion` puede llevar las dos: `["festividades", "1-english"]`. Si sale una fiesta nueva, añádela a `FIESTAS` con sus meses.

## Añadir un juego nuevo

1. Mueve el archivo a `juegos/` con un nombre en minúsculas, con guiones y sin espacios, tildes ni signos (por ejemplo, `Dino World!.html` → `juegos/dino-world.html`).
2. Haz su captura con `bash herramientas/captura.sh nombre-del-juego` y mírala. Si la pantalla de inicio sale vacía o rara, dilo.
3. Añade su línea en `JUEGOS` dentro de `datos.js`, con la fecha de hoy. Si no sabes a qué curso, asignatura o unidad pertenece, pregúntaselo. Escribe una descripción breve basada en lo que hace el juego y pon en `extras` solo lo que el juego tenga de verdad (botón PROFE, lista de clase, voz).
4. Comprueba con un servidor local (no con `file://`, que no carga `datos.js`) que la tarjeta aparece y que el juego se abre. Después, haz commit y push.

No cambies el contenido de los juegos salvo que ella lo pida.
