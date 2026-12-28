# Leonida Guide

Guide de fans non officiel pour GTA 6 : réglages (HDR, conduite, visée…), à faire et à éviter par chapitre, carte interactive schématique, easter eggs et astuces.

Site statique, sans dépendance, publié avec GitHub Pages. Chaque onglet a sa propre page et sa propre adresse (voir « Pages et adresses »).

## Voir le site sur son ordinateur

Le site ne s'ouvre plus en double-cliquant sur `index.html` : les onglets sont des pages dans des dossiers (`/reglages/`, `/en/settings/`…), il faut donc un petit serveur local, lancé à la racine du projet :

```sh
python3 -m http.server 8765
```

puis ouvrir http://localhost:8765/ (français) ou http://localhost:8765/en/ (anglais). Dans Claude Code, `.claude/launch.json` contient déjà cette commande (configuration « site »).

## Mettre à jour le contenu

Les données sont dans `data/src/*.json`. Après toute modification (données, `js/`, `css/`, `index.html` ou `tools/pages.json`), lancer ce script : il régénère les données et toutes les pages, et change le numéro de version des fichiers pour que les navigateurs ne gardent pas l'ancienne version en cache.

```sh
./tools/build-data.sh
```

Tous les fichiers générés sont à publier avec le reste (GitHub Pages sert le dépôt tel quel).

## Pages et adresses

| Onglet | Français | Anglais |
| --- | --- | --- |
| Accueil | `/` | `/en/` |
| Réglages | `/reglages/` | `/en/settings/` |
| Manette | `/manette/` | `/en/controller/` |
| Chapitres | `/chapitres/` | `/en/chapters/` |
| Véhicules et armes | `/arsenal/` | `/en/garage/` |
| Trophées | `/trophees/` | `/en/trophies/` |
| Carte | `/carte/` | `/en/map/` |
| Easter eggs | `/secrets/` | `/en/secrets/` |
| Astuces | `/astuces/` | `/en/tips/` |
| Sources | `/sources/` | `/en/sources/` |
| Mentions légales | `/mentions/` | `/en/legal/` |

- **Sous-pages** : elles sont dans la partie de l'adresse après `#`, sans barre oblique : `/reglages/#conduite`, `/chapitres/#3`, `/carte/#p0`, `/arsenal/#armes`, `/en/garage/#weapons`.
- **Anciennes adresses** : les liens de la forme `/#/reglages/conduite` ou `/en/#/garage/weapons` continuent de fonctionner, ils sont remplacés par la nouvelle adresse à l'ouverture. Les noms français et anglais sont acceptés sur les deux sites.
- **Illustrations des véhicules et des armes** : `js/art.js` dessine une silhouette par type (berline, moto, bateau, pistolet, fusil à pompe…), choisie d'après la classe ou la catégorie, et parfois le nom (char, camion, bus, couteau). Exception : 7 fiches « ★ À retenir » (Cheetah '95, Squalo, Dominator Buggy '67, Stanier '55, Ganado '70, Girardi ES9, Klose K17) affichent une capture officielle de la page Médias de Rockstar (rockstargames.com/VI/media, proposée au téléchargement et au partage), réduite à 800 px dans `img/arsenal/`, avec la mention « © Rockstar Games » ; la liste est dans `PHOTO` de `js/art.js`. N'ajouter que des images officielles ou vos propres captures, jamais celles d'autres sites de fans (GTABase interdit la copie). Le pré-rendu les retire, la page les redessine au chargement.
- **Changement d'onglet** : une fois une page ouverte, passer d'un onglet à l'autre ne recharge pas la page (`js/app.js` change l'adresse et redessine le contenu). Le passage FR | EN, lui, charge la page de l'autre langue.

### Comment les pages sont générées

`index.html` est le seul fichier modifié à la main : c'est le modèle de toutes les pages, et aussi la page d'accueil française. `./tools/build-data.sh` en tire les 21 autres pages (`reglages/index.html`, `en/index.html`, `en/settings/index.html`…), qui portent la mention « page générée » : ne pas les modifier à la main. La construction se fait en deux temps.

1. `tools/seo.py` écrit chaque page d'après `tools/pages.json` : langue, chemins des fichiers selon la profondeur du dossier, données de `data/en/` pour l'anglais, titre et description propres à l'onglet, adresse canonique, liens entre la page française et la page anglaise, balises de partage. Il écrit aussi `sitemap.xml` (les 22 adresses), `robots.txt` et `404.html`.
2. `tools/prerender.js` exécute `js/app.js` avec Node, hors navigateur, et écrit dans chaque page le contenu de son onglet (dans `<main>`, le menu et le choix de langue), pour que les moteurs de recherche lisent du vrai texte. Pour les réglages, les chapitres et les véhicules et armes, toutes les sous-pages sont écrites à la suite ; pour la carte, seulement le texte. Au chargement, `js/app.js` remplace ce contenu par la page interactive. Dans `index.html`, le contenu de `<main>`, du menu et du choix de langue est donc lui aussi réécrit à chaque construction.

**Sans Node** (ou si le pré-rendu échoue), la construction va quand même au bout et affiche un avertissement : les pages sont valables mais vides tant que JavaScript n'a pas démarré, donc moins bien lues par les moteurs de recherche. Installer Node.js et relancer le script.

Pour vérifier les pages et les adresses sans navigateur (les 22 pages, les liens, les anciennes adresses, le choix de langue) :

```sh
node tools/check-pages.js
```

### Ajouter un onglet

1. `js/app.js` : écrire la fonction `renderMonOnglet`, l'ajouter à `ROUTES` (nom français de l'onglet), à `SLUG_EN` (nom anglais de son adresse), à `TABS` pour qu'il apparaisse dans le menu, et à la page d'accueil (`renderHome`) si besoin. Pour la recherche globale, ajouter ses fiches à `index`.
2. `js/i18n.js` : traduire les nouveaux textes de l'interface.
3. `tools/pages.json` : ajouter une entrée avec le même nom d'onglet, les deux noms de dossier (les mêmes que dans `ROUTES` et `SLUG_EN`), le titre et la description dans les deux langues.
4. Lancer `./tools/build-data.sh` : les dossiers `mon-onglet/` et `en/my-tab/` sont créés, et le pré-rendu signale une erreur si `tools/pages.json` et `js/app.js` ne nomment pas la page de la même façon. Puis `node tools/check-pages.js`.

Pour supprimer ou renommer un onglet, supprimer aussi à la main son ancien dossier : le script ne supprime rien.

## Deux langues : français et anglais

Le site français est à la racine, le site anglais dans `en/`. Le bouton « FR | EN » de l'en-tête passe de l'un à l'autre en gardant l'onglet et la sous-page ouverts, et les cases cochées sont communes aux deux langues.

- **Données en français** : `data/src/*.json` (la référence), converties en `data/*.js`.
- **Données en anglais** : `data/src/en/*.json`, converties en `data/en/*.js`. Un fichier absent est remplacé par sa version française, et le script le signale. Dans ces fichiers, le champ `_k` garde le nom français d'origine : il sert d'identifiant commun pour les cases cochées, ne pas le modifier.
- **Date d'ajout** : chaque nouvelle astuce (`tips.json`) et chaque nouvel easter egg (`eastereggs.json`) reçoit un champ `added` au format `AAAA-MM-JJ`, en français et en anglais. Il alimente le bloc « Nouveau cette semaine » de l'accueil et le badge « Nouveau » (7 jours avant le dernier ajout, tant que ce dernier a moins de 8 jours). Le contenu de la mise en ligne n'a pas de date.
- **Textes de l'interface** (menus, titres, boutons, messages) : écrits en français dans `js/app.js` à travers la fonction `t('…')`, et traduits dans `js/i18n.js`, un dictionnaire « texte français → texte anglais ». Un texte absent du dictionnaire s'affiche en français sur le site anglais.
- **Pages anglaises** : générées à partir de `index.html`, comme les pages françaises (voir « Comment les pages sont générées »). Les titres et descriptions des deux langues sont dans `tools/pages.json`.

`./tools/build-data.sh` reconstruit les deux sites d'un coup : données françaises et anglaises, toutes les pages et numéro de version des fichiers.

## Crédits

Fond de la carte interactive (`tiles/`) : « GTA VI Map Tiles (CC BY 4.0) — https://map.gtadb.org », atlas communautaire de gtadb.org et de ses contributeurs, recadré à la zone de la carte. Bâtiments et lieux nommés (`data/landmarks.js`) : « GTA VI Landmarks Data (CC BY 4.0) — https://map.gtadb.org », filtrés aux lieux portant un nom. Licence : https://creativecommons.org/licenses/by/4.0/

Sans lien avec Rockstar Games ni Take-Two Interactive.

## Référencement et mentions légales

- L'adresse publique du site est définie une seule fois, dans `tools/build-data.sh` (`SITE_URL`). À changer si le site passe sur son propre nom de domaine.
- Le titre et la description de chaque page (ceux que montrent les moteurs de recherche) sont dans `tools/pages.json`, en français et en anglais. Le titre de l'onglet du navigateur est le même.
- `tools/seo.py`, appelé par le script de construction, écrit pour chaque page les balises de partage, l'adresse canonique et les liens vers la page équivalente dans l'autre langue, ainsi que `sitemap.xml`, `robots.txt` et `404.html` (page « introuvable », avec un lien vers chaque accueil).
- L'image de partage `og.png` se régénère avec `rsvg-convert -w 1200 -h 630 tools/og.svg -o og.png`.
- Le texte des mentions légales est dans `js/app.js` (fonction `renderLegal`) et sa traduction dans `js/i18n.js`.

## Compteur de visites

Le site peut compter ses visites avec [GoatCounter](https://www.goatcounter.com) (sans cookie). Il est désactivé tant que `goatcounter` est vide dans `js/config.js`. Pour l'activer : créer un compte GoatCounter, mettre le nom choisi (la partie avant `.goatcounter.com`) dans `js/config.js`, puis relancer `./tools/build-data.sh` pour que la page de confidentialité mentionne le compteur. Rien n'est compté en local, pour les robots, ni pour les navigateurs qui demandent à ne pas être pistés.

## Comptes et synchronisation de l'avancement

Le site peut proposer une connexion par code reçu par e-mail (sans mot de passe) pour retrouver son avancement sur plusieurs appareils. La fonction est masquée tant que `supabaseUrl` et `supabaseKey` sont vides dans `js/config.js`.

Mise en place (les noms de menus de Supabase peuvent avoir changé) :

1. Créer un compte et un projet sur supabase.com, de préférence dans une région européenne.
2. Dans l'éditeur SQL du projet, coller le contenu de `tools/supabase.sql` et l'exécuter : il crée la table `progress`, ses règles de sécurité et la fonction de suppression de compte.
3. Les modèles d'e-mail ne sont modifiables qu'après avoir branché un service d'envoi (étape 5). Les modèles « Magic link or OTP » et « Confirm sign up » affichent alors le code de connexion avec `{{ .Token }}`, que le visiteur saisit sur le site. Sans service d'envoi, Supabase envoie un lien de connexion, que le site sait aussi gérer.
4. Dans Authentication > URL Configuration, mettre l'adresse du site comme « Site URL ». Ajouter aussi l'adresse du site suivie de `**` dans « Redirect URLs », pour que le lien de connexion puisse ramener sur la version anglaise.
5. Brancher un service d'envoi d'e-mails (SMTP) dans Authentication > Emails : l'envoi intégré à Supabase est limité à 2 e-mails par heure et ne permet pas de modifier les modèles. Le site utilise Gmail (`smtp.gmail.com`, port 465, compte `guideleonida@gmail.com`) : le mot de passe à saisir est un « mot de passe d'application » créé sur `myaccount.google.com/apppasswords`, ce qui exige la validation en deux étapes sur ce compte ; le mot de passe habituel du compte est refusé. Le plafond d'envoi se règle dans Authentication > Rate Limits (30 e-mails par heure au départ ; Gmail accepte environ 500 e-mails par jour).
6. Dans les réglages du projet, rubrique API, copier l'adresse du projet et la clé **publique** (« anon » ou « publishable ») dans `js/config.js`. Ne jamais y mettre la clé secrète (« service_role » ou « secret »).
7. Relancer `./tools/build-data.sh` (la page de confidentialité mentionne alors les comptes) et pousser.

Fonctionnement : à la première connexion, l'avancement du navigateur et celui du compte sont réunis. Ensuite, chaque case cochée est envoyée au compte, et à l'ouverture du site l'avancement du compte remplace celui du navigateur, sauf s'il reste des changements locaux non envoyés, auquel cas les deux sont réunis.

## Versions

Le numéro affiché en bas de page vient de `version` dans `js/config.js`. Changer le deuxième chiffre pour une nouveauté visible, le troisième pour une correction, puis lancer `./tools/build-data.sh`.

- **1.13.4** (28 décembre) : onglet Mises à jour : trois semaines sans patch, option « Réduire le vignettage » repérée dans les fichiers, pas d'événement de Noël officiel ; 3 nouvelles astuces (glitch de l'échelle en solo, char gardé et personnalisé, bugs que le patch du 8 décembre n'a pas corrigés avec la parade pour l'appel de Raul) ; 2 easter eggs de Noël (maison de Key Lento et hors-bord Rudolph, autres surprises à confirmer).
- **1.13.3** (18 décembre) : onglet Mises à jour : toujours pas de patch après le 8 décembre, mode en ligne pas avant l'été 2027 selon Kotaku ; 4 nouvelles astuces (cinq étoiles semées sous l'eau, bijouterie vidée au lisier, glitch du coffre de 10 places, entrepôt d'armes caché de Bluegrass) ; 1 easter egg à confirmer (cargo Platypus IV et indice Liberty City).
- **1.13.2** (14 décembre) : onglet Mises à jour : GTA VI jeu de l'année aux Game Awards (8 prix), bande originale de Justice sortie le 11 décembre, toujours pas de patch après le 8 décembre ; 4 nouvelles astuces (péage évité à confirmer, voiture-bélier sans conducteur, nouveau glitch du sac passé au partenaire, « mode dieu » de la course de drones) ; café contre la fatigue ajouté à l'astuce café et thé.
- **1.13.1** (9 décembre) : onglet Mises à jour : patch 01.003.001 du 8 décembre (13 correctifs, dont Fully Catered, Power Play et The Cartel Heist) ; nouvelle astuce sur ce patch ; glitch de duplication des sacs de butin marqué comme corrigé ; vol de distributeur au crochet de remorquage détaillé ; 2 easter eggs à confirmer (mystère des araignées de Red Dead Redemption 2, message caché de « Rhythm of the Night »).
- **1.13.0** (8 décembre) : bloc « Nouveau cette semaine » sur l'accueil (les 6 derniers ajouts, les autres dépliables), qui mène directement à la fiche ; badge « Nouveau » sur les astuces et easter eggs récents, placés en tête de leur thème ; date d'ajout sur chaque fiche ajoutée depuis la mise en ligne.
- **1.12.0** (8 décembre) : nouvelle organisation pour le téléphone. Astuces et Easter eggs repliés par thème avec une rangée de thèmes qui reste en haut de l'écran (pages environ 7 fois plus courtes) ; menu réordonné selon les pages les plus lues, avec un bouton « Plus » sur téléphone ; accueil avec des chiffres compacts, trois entrées « Par où commencer ? » et des rubriques sur deux colonnes.
- **1.11.3** (7 décembre) : 5 nouvelles astuces (statistiques d'une arme avant de la ramasser, friandises pour les chiens de garde, endurance boostée, trains attaquables à confirmer, sangles de chargement et bateaux troués), 1 easter egg à confirmer (petites voitures des anciens GTA), onglet Mises à jour : toujours pas de patch au 7 décembre.
- **1.11.2** (5 décembre) : 4 nouveaux easter eggs (Rita la voyante de Grayson, les chiens qui pleurent leur maître, le yacht UNDAUNTED, la voiture invisible), 6 nouvelles astuces (blocage de la garde-robe au chapitre 5, cinq faux tuyaux démentis), onglet Mises à jour : pas de nouveau patch au 5 décembre, Game Awards et bande originale à venir.
- **1.11.1** (3 décembre) : 14 nouvelles astuces (carburant et réparation à la pompe, Zombix, calmer un policier, fourrière, sifflet, courses, pièce secrète d'Evergreen Cabin, stéroïdes de Lucia, bugs et parades, changements discrets du patch du 30 novembre, faux communiqué « GTA VI Online en mars 2027 ») ; boucle d'Apollo Aggregates marquée comme corrigée.
- **1.11.0** (2 décembre) : tier list des véhicules et des armes (classement du guide tiré de la presse, avec sources, et « Mon classement » enregistré avec l'avancement), réglage « Masquer les spoilers » (chapitres, trophées cachés), recherche tolérante aux fautes de frappe, lien « Signaler une erreur » sur chaque fiche.
- **1.10.0** (1er décembre) : onglet « Mises à jour » (notes des patchs du jeu traduites, ce qu'elles changent, historique), nouveaux easter eggs (OVNI de Washington Beach, Big House Storage, baskets Eris), six étoiles, ouragans de Freddie, glitch des sacs et vue subjective mis à jour, filtres qui ne débordent plus sur téléphone.
- **1.9.2** (1er décembre) : relecture des points « non vérifié » (31 points revus, une dizaine encore ouverts), étiquettes « À retenir » qui ne débordent plus des fiches.
- **1.9.1** (1er décembre) : date du pied de page écrite « 1er décembre » et non « 1 décembre ».
- **1.9.0** (1er décembre) : illustration sur chaque fiche véhicule et arme, et captures officielles de Rockstar sur 7 fiches « À retenir ».
- **1.8.0** (1er décembre) : bandeau de sauvegarde sur les pages à cocher (Réglages, Chapitres, Trophées).
- **1.7.0** (1er décembre) : dons, Tipeee sur le site français et Ko-fi sur le site anglais.
- **1.6.0** (1er décembre) : affichage sur téléphone, en-tête sur deux lignes, compteur de visites activé.
- **1.5.0** (30 novembre) : comptes avec connexion par code reçu par e-mail et synchronisation de l'avancement.
- **1.4.0** (30 novembre) : compteur de visites GoatCounter, nouvelle adresse darkxander.github.io/leonida/.
- **1.3.0** (30 novembre) : une page par onglet dans chaque langue, contenu pré-rendu, plan du site.
- **1.2.0** (30 novembre) : ouverture au public, mentions légales et confidentialité, balises de partage, page 404.
- **1.1.0** (30 novembre) : export et import de l'avancement.
- **1.0.0** (30 novembre) : version anglaise, onglet Trophées, numéro de version, retours par e-mail.
