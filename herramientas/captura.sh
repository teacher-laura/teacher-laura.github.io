#!/bin/bash
# Hace la captura de un juego para la web: img/juegos/NOMBRE.jpg (960x540).
# Uso: bash herramientas/captura.sh nombre-del-juego
# (el nombre es el del archivo de la carpeta "juegos", sin .html)
# Necesita Google Chrome instalado en /Applications.
set -e
CARPETA="$(cd "$(dirname "$0")/.." && pwd)"
NOMBRE="$1"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
if [ -z "$NOMBRE" ] || [ ! -f "$CARPETA/juegos/$NOMBRE.html" ]; then
  echo "No encuentro juegos/$NOMBRE.html"
  exit 1
fi
TMP="$(mktemp -d)"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --mute-audio --no-first-run \
  --user-data-dir="$TMP/perfil" --window-size=1600,900 --virtual-time-budget=6000 \
  --screenshot="$TMP/captura.png" "file://$CARPETA/juegos/$NOMBRE.html" >/dev/null 2>&1
sips -s format jpeg -s formatOptions 74 --resampleWidth 960 "$TMP/captura.png" --out "$CARPETA/img/juegos/$NOMBRE.jpg" >/dev/null
rm -rf "$TMP"
echo "Hecho: img/juegos/$NOMBRE.jpg"
