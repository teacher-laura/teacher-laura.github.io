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

- `datos.js`: la lista de la web. `SECCIONES` son las "puertas" de la portada (etapa, curso y asignatura) y `JUEGOS` son los juegos (sección, unidad, icono, texto, extras y fecha).
- `index.html`: la página que pinta todo a partir de `datos.js`: la portada por etapas (Infantil / Primaria → curso → asignatura), una página por sección con los juegos agrupados por unidad (`#id-de-la-seccion`), el buscador, "Novedades" y la página `#como-usar`. Normalmente no hace falta tocarla.
- `juegos/`: un archivo HTML por juego, autocontenido.

## Qué da la usuaria

Es profe de inglés en Infantil. En 1º de Primaria da Natural Science (en inglés), Ciencias Sociales (en español) e Inglés. También da Robótica y Atención Educativa en 5º, pero para esas no hace juegos (no tienen sección). Puede cambiar de curso otros años: en ese caso se añaden secciones nuevas en `SECCIONES`.

## Añadir un juego nuevo

1. Mueve el archivo a `juegos/` con un nombre en minúsculas, con guiones y sin espacios, tildes ni signos (por ejemplo, `Dino World!.html` → `juegos/dino-world.html`).
2. Añade su línea en `JUEGOS` dentro de `datos.js`, con la fecha de hoy. Si no sabes a qué curso, asignatura o unidad pertenece, pregúntaselo. Escribe una descripción breve basada en lo que hace el juego y pon en `extras` solo lo que el juego tenga de verdad (botón PROFE, lista de clase, voz).
3. Comprueba con un servidor local (no con `file://`, que no carga `datos.js`) que la tarjeta aparece y que el juego se abre. Después, haz commit y push.

No cambies el contenido de los juegos salvo que ella lo pida.
