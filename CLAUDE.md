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

- `index.html`: página principal. Los juegos se listan en el array `JUEGOS` del script (título, archivo, tema, icono y texto). Los temas están en `TEMAS`.
- `juegos/`: un archivo HTML por juego, autocontenido.

## Añadir un juego nuevo

1. Mueve el archivo a `juegos/` con un nombre en minúsculas, con guiones y sin espacios, tildes ni signos (por ejemplo, `Dino World!.html` → `juegos/dino-world.html`).
2. Añade su línea en `JUEGOS` dentro de `index.html`. Escribe una descripción breve basada en lo que hace el juego, y crea un tema nuevo en `TEMAS` si no encaja en ninguno.
3. Comprueba que la tarjeta aparece y que el juego se abre. Después, haz commit y push.

No cambies el contenido de los juegos salvo que ella lo pida.
