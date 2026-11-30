# Leonida Guide

Guide de fans non officiel pour GTA 6 : réglages (HDR, conduite, visée…), à faire et à éviter par chapitre, carte interactive schématique, easter eggs et astuces.

Site statique, sans dépendance : ouvrir `index.html` (français) ou `en/index.html` (anglais), ou publier avec GitHub Pages.

## Mettre à jour le contenu

Les données sont dans `data/src/*.json`. Après toute modification (données, `js/` ou `css/`), lancer ce script : il régénère les données et change le numéro de version des fichiers pour que les navigateurs ne gardent pas l'ancienne version en cache.

```sh
./tools/build-data.sh
```

## Deux langues : français et anglais

Le site français est à la racine (`index.html`), le site anglais dans `en/` (`en/index.html`). Le bouton « FR | EN » de l'en-tête passe de l'un à l'autre en gardant la page ouverte, et les cases cochées sont communes aux deux langues.

- **Données en français** : `data/src/*.json` (la référence), converties en `data/*.js`.
- **Données en anglais** : `data/src/en/*.json`, converties en `data/en/*.js`. Un fichier absent est remplacé par sa version française, et le script le signale. Dans ces fichiers, le champ `_k` garde le nom français d'origine : il sert d'identifiant commun pour les cases cochées, ne pas le modifier.
- **Textes de l'interface** (menus, titres, boutons, messages) : écrits en français dans `js/app.js` à travers la fonction `t('…')`, et traduits dans `js/i18n.js`, un dictionnaire « texte français → texte anglais ». Un texte absent du dictionnaire s'affiche en français sur le site anglais.
- **Page anglaise** : `en/index.html` est générée à partir de `index.html` (langue, titre, description, chemins en `../`, données de `data/en/`). Ne pas la modifier à la main : changer `index.html`, ou le titre et la description en anglais dans `tools/build-data.sh`.
- **Adresses** : `#/reglages`, `#/arsenal/armes`… en français, `#/settings`, `#/garage/weapons`… en anglais. Les deux jeux d'adresses fonctionnent sur les deux sites.

`./tools/build-data.sh` reconstruit les deux sites d'un coup : données françaises et anglaises, `en/index.html` et numéro de version des fichiers.

## Crédits

Fond de la carte interactive (`tiles/`) : « GTA VI Map Tiles (CC BY 4.0) — https://map.gtadb.org », atlas communautaire de gtadb.org et de ses contributeurs, recadré à la zone de la carte. Bâtiments et lieux nommés (`data/landmarks.js`) : « GTA VI Landmarks Data (CC BY 4.0) — https://map.gtadb.org », filtrés aux lieux portant un nom. Licence : https://creativecommons.org/licenses/by/4.0/

Sans lien avec Rockstar Games ni Take-Two Interactive.

## Référencement et mentions légales

- L'adresse publique du site est définie une seule fois, dans `tools/build-data.sh` (`SITE_URL`). À changer si le site passe sur son propre nom de domaine.
- `tools/seo.py`, appelé par le script de construction, écrit les balises de partage et les adresses canoniques des deux pages, ainsi que `sitemap.xml`, `robots.txt` et `404.html`.
- L'image de partage `og.png` se régénère avec `rsvg-convert -w 1200 -h 630 tools/og.svg -o og.png`.
- Le texte des mentions légales est dans `js/app.js` (fonction `renderLegal`) et sa traduction dans `js/i18n.js`.
