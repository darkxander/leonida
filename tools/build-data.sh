#!/bin/sh
# Transforme data/src/*.json en data/*.js (chargeables sans serveur).
cd "$(dirname "$0")/.." || exit 1
for f in settings chapters map eastereggs tips controls vehicles weapons; do
  python3 -c "import json,sys; json.load(open('data/src/$f.json'))" || { echo "JSON invalide: $f"; exit 1; }
  { printf 'window.GTA6 = window.GTA6 || {};\nwindow.GTA6.%s = ' "$f"; cat "data/src/$f.json"; printf ';\n'; } > "data/$f.js"
done
# Numéro de version sur les fichiers, pour que les navigateurs rechargent le site après une mise à jour
V=$(date +%Y%m%d%H%M%S)
sed -i.bak -E "s/\\?v=[0-9]+\"/?v=$V\"/g" index.html && rm -f index.html.bak
echo "ok"
