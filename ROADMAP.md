# Roadmap

État au 18 décembre 2026 (version 1.13.3). Le site est en ligne sur https://darkxander.github.io/leonida/, en français et en anglais.

## Déjà fait

- Onglet Trophées avec cases à cocher (sans PSN).
- Version anglaise sous `/en/`, une vraie page par onglet dans chaque langue (22 pages, contenu pré-rendu).
- Numéro de version en bas de page, monté à chaque mise en ligne (historique dans le README).
- Export et import de l'avancement, bandeau qui rappelle de sauvegarder.
- Comptes et synchronisation de l'avancement (Supabase, connexion par lien e-mail, suppression du compte).
- Mentions légales et confidentialité, balises de référencement et de partage, plan du site, page 404.
- Compteur de visites GoatCounter, sans cookies.
- Bouton de retours par e-mail.
- Dons : Tipeee sur le site français, Ko-fi sur le site anglais.
- Affichage adapté au téléphone.
- Onglet Mises à jour : notes des patchs du jeu traduites, ce qu'elles changent pour le joueur, historique depuis la sortie (à compléter à chaque patch).
- Tier list des véhicules et des armes (classement du guide sourcé, et classement personnel).
- Spoilers masquables, recherche tolérante aux fautes, lien « Signaler une erreur » sur chaque fiche.
- Illustrations des véhicules et des armes : silhouettes, et photos officielles de Rockstar pour 7 des 80 « À retenir ».

## À faire

### 1. Relire le contenu « non vérifié »
Première relecture faite le 1er décembre (version 1.9.2) : 31 points revus, dont une vingtaine confirmés ou corrigés (astuce 60 i/s sur Xbox corrigée par le patch, « Lucia vous quitte » démentie, vitesses venues de GTA Online…). Restent ouverts, faute de source sérieuse : Ring the Bell! après Swamped, la boîte de cigares, Pipework, le serpent de Belville, la foudre sur le Monument, la taille de la carte, le Dolby Vision sur Xbox, la vitesse des bateaux, la tenue complète avec L2 et la réouverture des magasins. À refaire après chaque patch du jeu.

### 2. Vérifier la politique de Rockstar et Take-Two sur les dons
Les boutons de dons sont déjà en ligne. Leur politique sur les contenus de fans tolère en général l'usage non commercial ; recevoir de l'argent peut sortir de ce cadre. À vérifier dans leur politique en vigueur, et formuler les dons comme une participation aux frais, sans contrepartie. En France, des dons réguliers sont un revenu à déclarer.

### 3. Compléter les photos des « À retenir »
73 véhicules et armes « À retenir » n'ont qu'une silhouette. Seules des images officielles de Rockstar ou des captures faites soi-même dans le jeu peuvent être utilisées, jamais celles d'autres sites de fans.

### 4. Nom de domaine
Remplacer `darkxander.github.io/leonida` par un domaine à soi (environ 10 € par an), à acheter par le propriétaire du site, puis mettre à jour GitHub Pages, GoatCounter, Supabase et la Search Console.

### 5. Dépôt GitHub public ou privé
À décider. Public : transparence et corrections proposées par les lecteurs. Privé : rien ne change.

### 6. Liaison PSN et Xbox (déconseillée pour l'instant)
Sony ne fournit pas d'API publique pour les trophées. Il faudrait un serveur et une bibliothèque non officielle, liée à un jeton de compte PSN, qui peut casser à tout moment et sort des conditions d'utilisation de Sony. Même chose côté Xbox via un service tiers. Les cases à cocher suffisent.

### 7. Idées venues de l'appli GTACity
- Missions pas à pas : une fiche par mission (objectifs, conseils pour la médaille d'or, pièges).
- Collectibles et véhicules « À retenir » sur la carte, avec une case « trouvé ».
- Vue liste compacte dans Véhicules et armes.
- Votes sur la tier list (table Supabase, un vote par compte), quand le trafic le justifiera.
- Onglet Personnages, sans spoilers.

## À faire par le propriétaire du site

- Ajouter l'IBAN sur Tipeee.
- Passer la devise de Ko-fi en euros.
- Tester la suppression d'un compte.
- Publier dans les groupes Facebook (principale source de visiteurs).
- Revoir le plan du site dans la Search Console.

## Ordre conseillé

1. Relecture du contenu « non vérifié ».
2. Politique de Rockstar sur les dons.
3. Photos des « À retenir », au fil des captures.
4. Nom de domaine et dépôt public, quand le site aura trouvé son public.
5. PSN et Xbox seulement si une API officielle apparaît.
