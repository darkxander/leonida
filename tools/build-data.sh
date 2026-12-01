#!/bin/sh
# Construit les deux sites : français (racine) et anglais (en/).
#   data/src/NOM.json      -> data/NOM.js      (français)
#   data/src/en/NOM.json   -> data/en/NOM.js   (anglais ; à défaut de traduction, le fichier français est repris)
#   index.html             -> une page par onglet et par langue : reglages/index.html, en/index.html, en/settings/index.html…
#                             (pages générées par tools/seo.py d'après tools/pages.json : ne pas les modifier à la main)
#   tools/prerender.js     -> écrit dans chaque page le contenu affiché par js/app.js (facultatif : il faut node)
cd "$(dirname "$0")/.." || exit 1
# Adresse publique du site, avec le / final : à changer ici si le site passe sur son propre nom de domaine
SITE_URL="https://darkxander.github.io/leonida/"
NAMES="settings chapters map eastereggs tips controls vehicles weapons trophies updates"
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

# Pages et référencement : une page par onglet et par langue à partir de index.html (titre, description, chemins,
# balises de partage, adresses canoniques), puis sitemap.xml, robots.txt et 404.html
python3 tools/seo.py "$SITE_URL" || { echo "pages et référencement : échec"; exit 1; }

# Pré-rendu : le contenu de chaque page est écrit dans son HTML, pour les moteurs de recherche.
# Sans node, ou si le pré-rendu échoue, les pages restent valables : leur contenu est alors affiché par JavaScript seulement.
if command -v node >/dev/null 2>&1; then
  node tools/prerender.js || echo "ATTENTION : le pré-rendu a échoué (voir le message ci-dessus). Les pages sont construites SANS contenu pré-rendu : le site fonctionne, mais les moteurs de recherche ne liront pas son texte."
else
  echo "ATTENTION : node est introuvable. Les pages sont construites SANS contenu pré-rendu : le site fonctionne, mais les moteurs de recherche ne liront pas son texte. Installer Node.js puis relancer ce script."
fi
echo "ok"
