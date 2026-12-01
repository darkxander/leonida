# Roadmap

État au 30 novembre 2026. Déjà faits : onglet Trophées avec cases à cocher (sans PSN), version anglaise sous `/en/`, numéro de version en bas de page, bouton de retours par e-mail, export et import de l'avancement (pied de page), mentions légales et confidentialité, balises de référencement et de partage, plan du site, une vraie page par onglet dans chaque langue (22 pages, contenu pré-rendu), compteur de visites GoatCounter et connexion avec synchronisation de l'avancement (tous deux codés, à activer dans `js/config.js` une fois les comptes créés), bouton de dons (Tipeee sur le site français : fr.tipeee.com/leonidaguide ; Ko-fi sur le site anglais : ko-fi.com/leonidaguide). Le site est statique (GitHub Pages) : pas de serveur, pas de base de données. Deux des quatre points ci-dessous demandent d'en ajouter un.

## 1. Onglet Trophées

**Sans compte PSN (faisable tout de suite, site statique)**
- Liste des trophées (55 annoncés par les guides) : nom, rareté, condition, astuce, lien vers le chapitre ou le lieu sur la carte.
- Cases à cocher mémorisées dans le navigateur, comme pour les réglages et les chapitres.
- Signalement des trophées manquables.

**Avec le profil PSN (demande un serveur)**
- Sony ne fournit pas d'API publique pour les trophées. Les solutions existantes passent par des bibliothèques non officielles, qui exigent un jeton lié à un compte PSN, gardé côté serveur.
- Le joueur doit avoir un profil public ; on ne lui demande que son identifiant en ligne, jamais son mot de passe.
- Risques : l'accès peut casser à tout moment, et il n'est pas couvert par les conditions d'utilisation de Sony.
- Équivalent Xbox à prévoir (succès), via un service tiers.
- Dépend du point 3 (serveur).

## 2. Enregistrer son avancement avec un compte

Aujourd'hui, l'avancement est stocké dans le navigateur : il ne suit pas l'utilisateur d'un appareil à l'autre.

- **Étape légère, sans serveur** : exporter et importer son avancement (fichier ou code à copier).
- **Étape complète** : connexion et synchronisation, avec un service d'authentification et de base de données hébergé (Supabase ou Firebase, par exemple). Connexion par lien envoyé par e-mail ou par compte Google ou Discord, pour ne stocker aucun mot de passe.
- Obligations qui viennent avec les comptes : politique de confidentialité, suppression du compte et des données sur demande (RGPD), mentions légales.

## 3. Ouvrir au public

Le site est déjà accessible à toute personne qui a l'adresse. Reste à faire pour une vraie ouverture :
- Nom de domaine et page de mentions légales (éditeur, hébergeur, contact).
- Référencement : description, image de partage, plan du site.
- Mesure d'audience respectueuse de la vie privée, sans bandeau de cookies si possible.
- Moyen de signaler une erreur (formulaire ou lien vers les tickets GitHub), puisque le contenu vient de guides de fans.
- Relecture du contenu marqué « non vérifié » et mise à jour après chaque patch du jeu.
- Décider si le dépôt GitHub devient public lui aussi.

## 4. Dons

- Le plus simple : un bouton vers une page de dons externe (Ko-fi, Buy Me a Coffee, Liberapay ou PayPal). Aucun paiement ne transite par le site.
- **Point à trancher avant** : le site repose sur une marque et un univers qui appartiennent à Rockstar Games et Take-Two. Leur politique sur les contenus de fans tolère en général l'usage non commercial ; recevoir de l'argent peut sortir de ce cadre. À vérifier dans leur politique en vigueur avant d'activer les dons.
- Formuler les dons comme une participation aux frais d'hébergement, sans contrepartie ni contenu réservé.
- L'atlas de la carte (gtadb.org, CC BY 4.0) autorise l'usage commercial avec crédit : pas de blocage de ce côté.
- En France, des dons réguliers sont un revenu à déclarer.

## Ordre conseillé

1. Onglet Trophées avec cases à cocher (sans PSN).
2. Export et import de l'avancement.
3. Ouverture au public (domaine, mentions légales, signalement d'erreurs).
4. Comptes et synchronisation.
5. Liaison PSN et Xbox.
6. Dons, une fois la question des droits tranchée.
