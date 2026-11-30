#!/bin/sh
# Transforme data/src/*.json en data/*.js (chargeables sans serveur).
cd "$(dirname "$0")/.." || exit 1
for f in settings chapters map eastereggs tips controls; do
  python3 -c "import json,sys; json.load(open('data/src/$f.json'))" || { echo "JSON invalide: $f"; exit 1; }
  { printf 'window.GTA6 = window.GTA6 || {};\nwindow.GTA6.%s = ' "$f"; cat "data/src/$f.json"; printf ';\n'; } > "data/$f.js"
done
echo "ok"
