# Leonida Guide

Guide de fans non officiel pour GTA 6 : réglages (HDR, conduite, visée…), à faire et à éviter par chapitre, carte interactive schématique, easter eggs et astuces.

Site statique, sans dépendance : ouvrir `index.html` ou publier avec GitHub Pages.

## Mettre à jour le contenu

Les données sont dans `data/src/*.json`. Après toute modification (données, `js/` ou `css/`), lancer ce script : il régénère les données et change le numéro de version des fichiers pour que les navigateurs ne gardent pas l'ancienne version en cache.

```sh
./tools/build-data.sh
```

## Crédits

Fond de la carte interactive (`tiles/`) : « GTA VI Map Tiles (CC BY 4.0) — https://map.gtadb.org », atlas communautaire de gtadb.org et de ses contributeurs, recadré à la zone de la carte. Bâtiments et lieux nommés (`data/landmarks.js`) : « GTA VI Landmarks Data (CC BY 4.0) — https://map.gtadb.org », filtrés aux lieux portant un nom. Licence : https://creativecommons.org/licenses/by/4.0/

Sans lien avec Rockstar Games ni Take-Two Interactive.
