#!/bin/sh
# Construit les deux sites : français (racine) et anglais (en/).
#   data/src/NOM.json      -> data/NOM.js      (français)
#   data/src/en/NOM.json   -> data/en/NOM.js   (anglais ; à défaut de traduction, le fichier français est repris)
#   index.html             -> en/index.html    (page anglaise générée : ne pas la modifier à la main)
cd "$(dirname "$0")/.." || exit 1
# Adresse publique du site, avec le / final : à changer ici si le site passe sur son propre nom de domaine
SITE_URL="https://darkxander.github.io/GTA6_website/"
NAMES="settings chapters map eastereggs tips controls vehicles weapons trophies"
mkdir -p data/en en

# Écrit un fichier de données chargeable sans serveur : js_data SOURCE.json NOM SORTIE.js
js_data() {
  python3 -c "import json,sys; json.load(open(sys.argv[1], encoding='utf-8'))" "$1" || { echo "JSON invalide: $1"; exit 1; }
  { printf 'window.GTA6 = window.GTA6 || {};\nwindow.GTA6.%s = ' "$2"; cat "$1"; printf ';\n'; } > "$3"
}

MISSING=""
for f in $NAMES; do
  js_data "data/src/$f.json" "$f" "data/$f.js"
  if [ -f "data/src/en/$f.json" ]; then
    js_data "data/src/en/$f.json" "$f" "data/en/$f.js"
  else
    js_data "data/src/$f.json" "$f" "data/en/$f.js"
    MISSING="$MISSING $f"
  fi
done
[ -n "$MISSING" ] && echo "Pas encore traduit (texte français repris sur le site anglais) :$MISSING"

# Date de construction, affichée en bas de page
printf 'window.GTA6_BUILD = { date: "%s", stamp: "%s" };\n' "$(date +%Y-%m-%d)" "$(date +%Y%m%d-%H%M)" > data/build.js

# Numéro de version sur les fichiers, pour que les navigateurs rechargent le site après une mise à jour
V=$(date +%Y%m%d%H%M%S)
sed -i.bak -E "s/\\?v=[0-9]+\"/?v=$V\"/g" index.html && rm -f index.html.bak

# Page anglaise : copie de index.html (donc avec le même numéro de version) dont on change
# la langue, le titre, la description, les chemins (préfixe ../) et les fichiers de données (data/en/)
NAMES="$NAMES" python3 - <<'PY' || { echo "en/index.html : échec"; exit 1; }
import os, re, sys

TITLE = 'Leonida Guide — GTA 6 tips, settings, map and secrets'
DESCRIPTION = 'Unofficial GTA 6 guide: HDR and driving settings, what to do and what to avoid in each chapter, interactive map, Easter eggs and tips.'
names = os.environ['NAMES'].split()

html = open('index.html', encoding='utf-8').read()

def sub(pattern, repl, count=1):
    """Remplace et vérifie que le motif a bien été trouvé le nombre de fois attendu (sinon index.html a changé)."""
    global html
    html, n = re.subn(pattern, repl, html)
    if n != count:
        sys.exit('en/index.html : motif trouvé %d fois au lieu de %d : %s' % (n, count, pattern))

sub(r'<!DOCTYPE html>\n', '<!DOCTYPE html>\n<!-- Page générée par tools/build-data.sh à partir de index.html : ne pas la modifier à la main. -->\n')
sub(r'<html lang="fr">', '<html lang="en">')
sub(r'<title>.*?</title>', lambda m: '<title>' + TITLE + '</title>')
sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + DESCRIPTION + m.group(2))
sub(r"window\.GTA6_LANG = 'fr'; window\.GTA6_BASE = '';", "window.GTA6_LANG = 'en'; window.GTA6_BASE = '../';")
# données traduites, puis tous les autres fichiers du site un dossier plus haut
sub(r'src="data/(%s)\.js' % '|'.join(names), r'src="data/en/\1.js', len(names))
html, n = re.subn(r'\b(href|src)="(css|js|data)/', r'\1="../\2/', html)
# dictionnaire de l'interface, chargé avant app.js sur la page anglaise seulement
sub(r'( *)<script src="\.\./js/app\.js(\?v=\d+)?"></script>', lambda m: '%s<script src="../js/i18n.js%s"></script>\n%s' % (m.group(1), m.group(2) or '', m.group(0)))

if re.search(r'\b(?:href|src)="(?!\.\./|\./|https?:|#)', html):
    sys.exit('en/index.html : il reste un chemin relatif non converti')
open('en/index.html', 'w', encoding='utf-8').write(html)
PY
# Référencement : balises de partage et adresses canoniques des deux pages, sitemap.xml, robots.txt, 404.html
python3 tools/seo.py "$SITE_URL" || { echo "référencement : échec"; exit 1; }
echo "ok"
