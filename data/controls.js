window.GTA6 = window.GTA6 || {};
window.GTA6.controls = {
 "intro": "Toutes les commandes par situation, d'après les guides qui reprennent l'écran « Schéma de commandes » du jeu. Trois schémas existent (Par défaut, Classique, Gaucher), sans remappage libre. Les touches Xbox sont en grande partie déduites de la disposition PS5 : à vérifier en jeu en cas de doute.",
 "schemes": [
  {
   "name": "Par défaut (Default)",
   "description": "Disposition d'origine : courir sur L3 / LS (un clic, sans marteler), sauter sur Croix / A, s'accroupir sur Rond / B, corps à corps sur Carré / X, couverture sur R1 / RB. En véhicule, frein à main sur Croix / A et tir sur R1 / RB."
  },
  {
   "name": "Classique (Classic)",
   "description": "Reprend les habitudes de GTA V à pied : courir sur Croix / A, sauter sur Carré / X, corps à corps sur Rond / B, s'accroupir sur L3 / LS (point contesté entre sources). En véhicule, seuls phares et corps à corps sont intervertis ; le frein à main reste sur Croix / A."
  },
  {
   "name": "Gaucher (Left-Handed)",
   "description": "Inverse les sticks (déplacement à droite, caméra à gauche) ainsi que les gâchettes et boutons de tranche : viser sur R2 / RT, tirer sur L2 / LT, roue d'équipement sur R1 / RB, couverture sur L1 / LB. Les boutons de façade restent identiques."
  },
  {
   "name": "Différences avec GTA V",
   "description": "Frein à main déplacé de R1 / RB vers Croix / A ; sprint par clic de L3 au lieu d'appuis répétés sur Croix ; saut sur Croix au lieu de Carré ; lacet des avions sur Carré / Rond au lieu de L1 / R1 ; carte directement sur le pavé tactile / View ; changement de personnage via Croix directionnelle droite maintenue + R1 au lieu de bas maintenue ; caméra cinématique et changement de vue déplacés dans le menu de navigation rapide (bas maintenu) ; clignotants, menu du véhicule et mode Focus sont nouveaux. Les correspondances GTA V sont rappelées de mémoire, les sources consultées ne les détaillant pas."
  }
 ],
 "groups": [
  {
   "id": "a-pied",
   "title": "À pied",
   "controls": [
    {
     "action": "Se déplacer",
     "ps5": "Stick gauche",
     "xbox": "Stick gauche",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Regarder / tourner la caméra",
     "ps5": "Stick droit",
     "xbox": "Stick droit",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Courir",
     "ps5": "L3",
     "xbox": "LS",
     "note": "Un clic du stick suffit : il n'y a plus besoin de marteler Croix / A comme dans GTA V. Beebom indique « B (maintenir) » sur Xbox, isolé face aux autres sources.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Sauter / escalader",
     "ps5": "Croix",
     "xbox": "A",
     "note": "Rappuyer juste après une escalade enchaîne un second saut.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "S'accroupir (discrétion)",
     "ps5": "Rond",
     "xbox": "B",
     "note": "L'option « Stand & Sprint » relève automatiquement le personnage quand il se met à courir.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Se reposer / s'adosser / s'asseoir",
     "ps5": "Rond (maintenir)",
     "xbox": "B (maintenir)",
     "note": "Près d'un mur, d'une voiture, d'un ponton ou d'une chaise ; sans support, le personnage prend une pose décontractée.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/"
     ]
    },
    {
     "action": "S'accouder à une rambarde",
     "ps5": "L3",
     "xbox": "LS",
     "note": "Sources en désaccord : L3 (Presse-citron / Vice Central), L3 maintenu (TheGamer), R3 (Beebom), Rond maintenu (KeenGamer). À vérifier en jeu.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Se mettre à couvert / quitter le couvert",
     "ps5": "R1",
     "xbox": "RB",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Contourner un angle à couvert",
     "ps5": "Croix",
     "xbox": "A",
     "note": "Uniquement lorsque le personnage est à couvert.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Interagir (portes, objets, monter dans un véhicule)",
     "ps5": "Triangle",
     "xbox": "Y",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Interagir avec un PNJ (saluer, provoquer, désarmer...)",
     "ps5": "L2 (maintenir)",
     "xbox": "LT (maintenir)",
     "note": "En regardant la personne, arme rangée ; les options de dialogue s'affichent ensuite à l'écran (boutons de choix non documentés par les sources).",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Siffler pour attirer un ennemi",
     "ps5": "L2 (maintenir)",
     "xbox": "LT (maintenir)",
     "note": "En regardant un ennemi qui ne vous a pas repéré.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Corps à corps",
     "ps5": "Carré",
     "xbox": "X",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Saisir un ennemi par-derrière",
     "ps5": "R2 (maintenir)",
     "xbox": "RT (maintenir)",
     "note": "En approchant discrètement dans son dos.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Élimination furtive",
     "ps5": "R2 (maintenir) + Carré",
     "xbox": "RT (maintenir) + X",
     "note": "Appui bref sur Carré / X une fois l'ennemi saisi.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Glisser sur le capot d'une voiture",
     "ps5": "Croix",
     "xbox": "A",
     "note": "En courant vers le véhicule. Beebom indique Carré / X ; GTABase, TheGamer et KeenGamer indiquent Croix / A.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Regarder derrière soi",
     "ps5": "R3 (maintenir)",
     "xbox": "RS (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Mode Focus (ralenti, surbrillance des menaces et des bruits)",
     "ps5": "L3 + R3",
     "xbox": "LS + RS",
     "note": "Peut être réaffecté au pavé tactile / bouton View dans l'onglet Gameplay des paramètres.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Inspecter les environs en vue subjective",
     "ps5": "L2 (maintenir) + R3",
     "xbox": "LT (maintenir) + RS",
     "note": "Désarmé ; le personnage ne peut pas marcher. R2 / RT maintenu zoome, R3 / RS quitte. Il n'existe pas de vraie vue à la première personne complète.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://www.engadget.com/2321960/gta-6-how-to-switch-camera-views/"
     ]
    },
    {
     "action": "Faire un doigt d'honneur à un passant",
     "ps5": "L2 (maintenir) + R1",
     "xbox": "LT (maintenir) + RB",
     "note": "Désarmé, en ciblant quelqu'un.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Changer de main l'objet tenu (boisson...)",
     "ps5": "Croix directionnelle gauche",
     "xbox": "D-pad gauche",
     "note": "Quand le personnage tient une boisson ou un objet.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Jeter sa cigarette",
     "ps5": "R2 (maintenir)",
     "xbox": "RT (maintenir)",
     "note": "En fumant ; en visant quelqu'un ou une traînée d'essence, la cigarette part dans cette direction. Beebom indique L2 puis R2.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Pousser un véhicule",
     "ps5": "Stick gauche",
     "xbox": "Stick gauche",
     "note": "En marchant contre l'avant ou l'arrière du véhicule.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Pousser fort / remettre un véhicule sur ses roues",
     "ps5": "Carré (maintenir)",
     "xbox": "X (maintenir)",
     "note": "Fonctionne aussi sur les bateaux. TheGamer évoque simplement le fait de marcher contre le flanc ; Beebom ajoute un appui L3 avant.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://allthings.how/gta-6-how-to-handbrake-drift/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Vérifier le moteur",
     "ps5": "L1",
     "xbox": "LB",
     "note": "Devant le capot d'un véhicule.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Vider le coffre d'un véhicule",
     "ps5": "Carré (maintenir)",
     "xbox": "X (maintenir)",
     "note": "Sur un véhicule qui ne vous appartient pas.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Tenir la portière pour son partenaire",
     "ps5": "Triangle (maintenir)",
     "xbox": "Y (maintenir)",
     "note": "À l'extérieur, côté passager, jusqu'à ce que le partenaire monte.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Tenir la main de son partenaire",
     "ps5": "R2 (maintenir)",
     "xbox": "RT (maintenir)",
     "note": "À pied, à côté du partenaire, quand l'invite apparaît ; maintenir en marchant (environ 15 s pour faire progresser la relation). Se cogner à un obstacle lâche la main.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.vice.com/en/article/how-to-get-hot-together-in-gta-6/",
      "https://allthings.how/gta-6-how-to-hold-hands-as-jason-and-lucia/"
     ]
    }
   ]
  },
  {
   "id": "visee-armes",
   "title": "Visée et armes",
   "controls": [
    {
     "action": "Viser",
     "ps5": "L2 (maintenir)",
     "xbox": "LT (maintenir)",
     "note": "Le mode maintenir / appuyer se règle dans l'onglet Gameplay.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Tirer",
     "ps5": "R2",
     "xbox": "RT",
     "note": "Sans viser, le personnage tire au pistolet d'une seule main.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Recharger",
     "ps5": "Carré",
     "xbox": "X",
     "note": "Absent de l'écran des commandes du jeu (Carré y figure comme corps à corps) ; ne recharge que si des balles ont été tirées. GMTreks indique R1 / RB en visant : désaccord.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.pcgamesn.com/grand-theft-auto-vi/reload-guns",
      "https://howtovideogame.com/gta-6-reload/",
      "https://gmtreks.com/gta6/page/01M7Q151GBRJN5KGXY7SSC5RVB"
     ]
    },
    {
     "action": "Ranger / sortir l'arme",
     "ps5": "L1",
     "xbox": "LB",
     "note": "Appui bref.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Roue d'équipement (armes, objets, armure)",
     "ps5": "L1 (maintenir)",
     "xbox": "LB (maintenir)",
     "note": "Sélection au stick droit. Réglage possible : maintenir, ou maintenir-relâcher pour ouvrir puis appuyer pour fermer.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Changer d'onglet Armes / Objets dans la roue",
     "ps5": "L1 (maintenir) + R1",
     "xbox": "LB (maintenir) + RB",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-how-the-weapon-wheel-and-inventory-work/",
      "https://grandtheftauto6wiki.org/gameplay/body-armor"
     ]
    },
    {
     "action": "Changement rapide d'arme",
     "ps5": "Triangle",
     "xbox": "Y",
     "note": "En visant : bascule sur l'arme précédente sans ouvrir la roue.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Zoom / visée dans l'optique",
     "ps5": "R3",
     "xbox": "RS",
     "note": "En visant ; nécessite une arme équipée d'un viseur. Avec un explosif, affiche la trajectoire du lancer (option « Projectile Arc »).",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Zoom de lunette avant / arrière",
     "ps5": "Croix directionnelle haut / bas",
     "xbox": "D-pad haut / bas",
     "note": "En visant avec une lunette compatible.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Changer d'épaule",
     "ps5": "Croix directionnelle gauche",
     "xbox": "D-pad gauche",
     "note": "En visant. TheGamer mentionne gauche ou droite, mais droite sert à la détonation.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Faire exploser les charges posées",
     "ps5": "Croix directionnelle droite",
     "xbox": "D-pad droite",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Lancer rapide du dernier explosif",
     "ps5": "R1 (maintenir)",
     "xbox": "RB (maintenir)",
     "note": "En visant.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Viser avec une grenade / un explosif",
     "ps5": "L2 (maintenir)",
     "xbox": "LT (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Lancer un objet / une grenade",
     "ps5": "R2",
     "xbox": "RT",
     "note": "Maintenir R2 / RT dégoupille et amorce avant le lancer.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "S'accroupir en visant",
     "ps5": "Rond",
     "xbox": "B",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Courir en visant",
     "ps5": "L3",
     "xbox": "LS",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Roulade / esquive de combat",
     "ps5": "L2 (maintenir) + Stick gauche + Croix",
     "xbox": "LT (maintenir) + Stick gauche + A",
     "note": "Esquive dans la direction donnée au stick.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Ramasser une arme au sol",
     "ps5": "L1",
     "xbox": "LB",
     "note": "Information d'avant-sortie, non reconfirmée.",
     "hidden": false,
     "confidence": "low",
     "sources": [
      "https://allthings.how/gta-6-how-the-weapon-wheel-and-inventory-work/"
     ]
    }
   ]
  },
  {
   "id": "corps-a-corps",
   "title": "Combat au corps à corps",
   "controls": [
    {
     "action": "Verrouiller l'adversaire / tourner autour",
     "ps5": "L2 (maintenir)",
     "xbox": "LT (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Coup de poing / coup de pied",
     "ps5": "Carré",
     "xbox": "X",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Attaque lourde",
     "ps5": "Carré (maintenir)",
     "xbox": "X (maintenir)",
     "note": null,
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Parer",
     "ps5": "Croix (maintenir)",
     "xbox": "A (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Contre / esquive",
     "ps5": "Croix",
     "xbox": "A",
     "note": "Appuyer juste avant l'impact.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Empoigner l'adversaire",
     "ps5": "R2 (maintenir)",
     "xbox": "RT (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://x.com/TheGameVerse/status/2124852889130823689"
     ]
    },
    {
     "action": "Coup enchaîné pendant l'empoignade",
     "ps5": "R2 (maintenir) + Carré",
     "xbox": "RT (maintenir) + X",
     "note": "Maintenir Carré / X place l'adversaire en position vulnérable.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Étranglement",
     "ps5": "R2 (maintenir) + Carré (maintenir)",
     "xbox": "RT (maintenir) + X (maintenir)",
     "note": "Détail divergent : appuis répétés sur Carré (Beebom) ou Carré maintenu puis croix directionnelle (TheGamer).",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    }
   ]
  },
  {
   "id": "voitures-motos",
   "title": "Voitures et motos",
   "controls": [
    {
     "action": "Accélérer",
     "ps5": "R2",
     "xbox": "RT",
     "note": "Sur DualSense, la gâchette adaptative sert aussi de limiteur de vitesse (option « Adaptive Speed Limiter »).",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Freiner / marche arrière",
     "ps5": "L2",
     "xbox": "LT",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Diriger",
     "ps5": "Stick gauche",
     "xbox": "Stick gauche",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Frein à main / drift",
     "ps5": "Croix",
     "xbox": "A",
     "note": "Maintenir en tournant à vive allure pour déraper ou faire demi-tour. Changement majeur : c'était R1 / RB dans GTA V. Identique dans le schéma Classique.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls",
      "https://allthings.how/gta-6-how-to-handbrake-drift/"
     ]
    },
    {
     "action": "Klaxon / nitro",
     "ps5": "L3",
     "xbox": "LS",
     "note": "Même bouton pour les deux ; mode maintenir ou appuyer réglable pour la nitro.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Sirène (véhicules d'urgence)",
     "ps5": "L3",
     "xbox": "LS",
     "note": "TheGamer décrit aussi le stick gauche vers le haut et L3 maintenu + stick haut pour changer de tonalité : non confirmé.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Phares",
     "ps5": "Rond",
     "xbox": "B",
     "note": "Appui bref. Kotaku indique plutôt un double appui qui alterne éteint / pleins phares / feux de croisement : désaccord.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://kotaku.com/here-are-some-super-useful-control-shortcuts-gta-6-doesnt-tell-you-about-2000759100"
     ]
    },
    {
     "action": "Se baisser derrière le volant",
     "ps5": "Rond (maintenir)",
     "xbox": "B (maintenir)",
     "note": "Pour éviter les balles ou se cacher de la police.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Clignotant gauche / droit",
     "ps5": "Croix directionnelle gauche / droite",
     "xbox": "D-pad gauche / droite",
     "note": "Appui bref ; rappuyer du même côté pour l'éteindre.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Menu du véhicule (radio, vitres, feux de détresse, coffre, toit, moteur)",
     "ps5": "Croix directionnelle gauche (maintenir) + Stick droit",
     "xbox": "D-pad gauche (maintenir) + Stick droit",
     "note": "Pousser le stick droit vers le haut ouvre les commandes avancées ; les options dépendent du véhicule (toit sur les cabriolets). Permet de couper le moteur à l'arrêt.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Couper / rallumer la radio",
     "ps5": "Croix directionnelle gauche (double appui)",
     "xbox": "D-pad gauche (double appui)",
     "note": "Sans ouvrir le menu ; astuce relayée sur Reddit selon Kotaku.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://kotaku.com/here-are-some-super-useful-control-shortcuts-gta-6-doesnt-tell-you-about-2000759100",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Sortir du véhicule",
     "ps5": "Triangle",
     "xbox": "Y",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "S'arrêter complètement puis sortir",
     "ps5": "Triangle (maintenir)",
     "xbox": "Y (maintenir)",
     "note": null,
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://allthings.how/gta-6-how-to-handbrake-drift/"
     ]
    },
    {
     "action": "Sortir en laissant le moteur allumé / sauter en marche",
     "ps5": "Triangle (double appui)",
     "xbox": "Y (double appui)",
     "note": "À l'arrêt : moteur, phares et radio restent allumés. En roulant : le personnage saute et le véhicule continue.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://kotaku.com/here-are-some-super-useful-control-shortcuts-gta-6-doesnt-tell-you-about-2000759100",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://allthings.how/gta-6-how-to-handbrake-drift/",
      "https://x.com/TheGameVerse/status/2124852889130823689"
     ]
    },
    {
     "action": "Tirer depuis le véhicule (drive-by)",
     "ps5": "R1",
     "xbox": "RB",
     "note": "Le tir passe sur R1 / RB en véhicule (R2 / RT à pied).",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Sortir l'arme de poing",
     "ps5": "L1",
     "xbox": "LB",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Choisir une arme / un objet en véhicule",
     "ps5": "L1 (maintenir)",
     "xbox": "LB (maintenir)",
     "note": "Ouvre la roue ; permet aussi d'allumer une cigarette au volant.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Coup de portière / coup de pied à moto",
     "ps5": "Carré",
     "xbox": "X",
     "note": "En voiture, ouvre brusquement la portière pour heurter quelqu'un ; à moto ou scooter, coup de pied latéral.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://x.com/TheGameVerse/status/2124852889130823689"
     ]
    },
    {
     "action": "Doigt d'honneur aux autres conducteurs",
     "ps5": "R1",
     "xbox": "RB",
     "note": "En véhicule, désarmé.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Insulter les conducteurs et piétons",
     "ps5": "R3",
     "xbox": "RS",
     "note": "Appui bref près d'un autre véhicule (le « bouton road rage »).",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://kotaku.com/here-are-some-super-useful-control-shortcuts-gta-6-doesnt-tell-you-about-2000759100",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Regarder derrière",
     "ps5": "R3 (maintenir)",
     "xbox": "RS (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Parler / interagir depuis le véhicule",
     "ps5": "Croix directionnelle haut (maintenir)",
     "xbox": "D-pad haut (maintenir)",
     "note": "Interpelle un personnage proche sans descendre.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Téléphone en véhicule",
     "ps5": "Croix directionnelle haut",
     "xbox": "D-pad haut",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Infos du véhicule / objectif sur le HUD",
     "ps5": "Croix directionnelle bas",
     "xbox": "D-pad bas",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Changer la hauteur de caméra",
     "ps5": "Croix directionnelle bas (maintenir) + Carré",
     "xbox": "D-pad bas (maintenir) + X",
     "note": "Le menu de navigation rapide propose trois caméras. Les sources divergent sur le bouton de validation ; le pavé tactile / View peut aussi être réglé pour changer de vue.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.engadget.com/2321960/gta-6-how-to-switch-camera-views/",
      "https://howtovideogame.com/gta-6-change-camera-view/",
      "https://game8.co/games/GTA-6/archives/638527",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Caméra cinématique",
     "ps5": "Croix directionnelle bas (maintenir) + Options",
     "xbox": "D-pad bas (maintenir) + Menu",
     "note": "Maintenir de nouveau bas pour en sortir. Dans GTA V, c'était Rond / B.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://www.engadget.com/2321960/gta-6-how-to-switch-camera-views/",
      "https://game8.co/games/GTA-6/archives/638696"
     ]
    },
    {
     "action": "Conduite automatique vers le repère GPS",
     "ps5": "Croix directionnelle bas (maintenir) + Options, puis Rond (maintenir)",
     "xbox": "D-pad bas (maintenir) + Menu, puis B (maintenir)",
     "note": "Un repère doit être posé au préalable ; L2 / R2 ajustent l'allure. Réglage « Auto Drive » dans l'onglet Gameplay.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://game8.co/games/GTA-6/archives/638696"
     ]
    },
    {
     "action": "Passer le volant au partenaire",
     "ps5": "Croix directionnelle droite (maintenir) + Croix",
     "xbox": "D-pad droite (maintenir) + A",
     "note": "Les deux personnages doivent être près du véhicule.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Pencher la moto",
     "ps5": "Stick gauche",
     "xbox": "Stick gauche",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Roue arrière (wheelie) à moto",
     "ps5": "Stick gauche bas + R2",
     "xbox": "Stick gauche bas + RT",
     "note": null,
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Roue avant (stoppie) à moto",
     "ps5": "Stick gauche haut + L2",
     "xbox": "Stick gauche haut + LT",
     "note": null,
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    }
   ]
  },
  {
   "id": "velo",
   "title": "Vélo",
   "controls": [
    {
     "action": "Pédaler / avancer",
     "ps5": "R2",
     "xbox": "RT",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Sprinter",
     "ps5": "Croix",
     "xbox": "A",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Freiner / reculer",
     "ps5": "L2",
     "xbox": "LT",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Tourner / se pencher",
     "ps5": "Stick gauche",
     "xbox": "Stick gauche",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Bunny hop",
     "ps5": "Rond",
     "xbox": "B",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Sonnette",
     "ps5": "L3",
     "xbox": "LS",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Coup de pied",
     "ps5": "Carré",
     "xbox": "X",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Descendre du vélo",
     "ps5": "Triangle",
     "xbox": "Y",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    }
   ]
  },
  {
   "id": "bateaux-jetskis",
   "title": "Bateaux et jet-skis",
   "controls": [
    {
     "action": "Accélérer / freiner-reculer / diriger",
     "ps5": "R2 / L2 / Stick gauche",
     "xbox": "RT / LT / Stick gauche",
     "note": "Les véhicules nautiques partagent la disposition des véhicules terrestres ; aucune source ne liste de commandes propres aux jet-skis.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://allthings.how/gta-6-how-to-handbrake-drift/"
     ]
    },
    {
     "action": "Virage serré (frein à main)",
     "ps5": "Croix",
     "xbox": "A",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://allthings.how/gta-6-how-to-handbrake-drift/"
     ]
    },
    {
     "action": "Quitter la barre en laissant le bateau avancer",
     "ps5": "Triangle (double appui)",
     "xbox": "Y (double appui)",
     "note": "Le bateau continue en ligne droite pendant que l'on marche sur le pont (pratique pour s'équiper avant une plongée).",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://kotaku.com/here-are-some-super-useful-control-shortcuts-gta-6-doesnt-tell-you-about-2000759100",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Remettre à l'eau un jet-ski ou un bateau échoué",
     "ps5": "L1 (maintenir)",
     "xbox": "LB (maintenir)",
     "note": "Quand l'invite s'affiche. Beebom indique R1 / RB derrière le jet-ski : désaccord.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Tirer depuis le bateau",
     "ps5": "R1",
     "xbox": "RB",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    }
   ]
  },
  {
   "id": "avions-helicos",
   "title": "Avions et hélicoptères",
   "controls": [
    {
     "action": "Avion : mettre les gaz",
     "ps5": "R2",
     "xbox": "RT",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Avion : réduire les gaz",
     "ps5": "L2",
     "xbox": "LT",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Tangage et roulis",
     "ps5": "Stick gauche",
     "xbox": "Stick gauche",
     "note": "L'inversion du tangage se règle dans l'onglet Manette.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Lacet gauche / droite",
     "ps5": "Carré / Rond",
     "xbox": "X / B",
     "note": "Dans GTA V, le lacet était sur L1 / R1.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Train d'atterrissage",
     "ps5": "L3",
     "xbox": "LS",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Hélicoptère : monter",
     "ps5": "R2",
     "xbox": "RT",
     "note": "L'appareil se met en vol stationnaire quand on relâche les commandes.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Hélicoptère : descendre",
     "ps5": "L2",
     "xbox": "LT",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Hélicoptère : pivoter gauche / droite",
     "ps5": "Carré / Rond",
     "xbox": "X / B",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Tirer (appareil armé)",
     "ps5": "R1",
     "xbox": "RB",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Choisir l'arme de l'appareil",
     "ps5": "L1 (maintenir)",
     "xbox": "LB (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Radio / menu de l'appareil",
     "ps5": "Croix directionnelle gauche (maintenir)",
     "xbox": "D-pad gauche (maintenir)",
     "note": "Appui bref : commandes radio.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Regarder derrière",
     "ps5": "R3 (maintenir)",
     "xbox": "RS (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Quitter l'appareil",
     "ps5": "Triangle",
     "xbox": "Y",
     "note": "En vol, le personnage saute (parachute si équipé).",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    }
   ]
  },
  {
   "id": "parachute",
   "title": "Parachute",
   "controls": [
    {
     "action": "Ouvrir le parachute",
     "ps5": "Croix",
     "xbox": "A",
     "note": "Le parachute doit être équipé ; il partagerait son emplacement avec le gilet pare-balles (non confirmé).",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://grandtheftauto6wiki.org/gameplay/body-armor"
     ]
    },
    {
     "action": "Se diriger",
     "ps5": "Stick gauche",
     "xbox": "Stick gauche",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Frein gauche / frein droit",
     "ps5": "L2 / R2",
     "xbox": "LT / RT",
     "note": "Maintenir un seul côté pour un virage serré ; les deux pour ralentir.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Tirer sous voile",
     "ps5": "R1",
     "xbox": "RB",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Décrocher le parachute",
     "ps5": "Triangle",
     "xbox": "Y",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    }
   ]
  },
  {
   "id": "nage-plongee",
   "title": "Nage et plongée",
   "controls": [
    {
     "action": "Nager",
     "ps5": "Stick gauche",
     "xbox": "Stick gauche",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Nager plus vite",
     "ps5": "L3",
     "xbox": "LS",
     "note": "Appui ou maintien.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Plonger / descendre plus profond",
     "ps5": "R1 (maintenir)",
     "xbox": "RB (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Remonter à la surface",
     "ps5": "Croix",
     "xbox": "A",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Viser / se décaler sous l'eau",
     "ps5": "L2 (maintenir)",
     "xbox": "LT (maintenir)",
     "note": "Permet aussi de nager à reculons.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Tirer / corps à corps dans l'eau",
     "ps5": "R2 / Carré",
     "xbox": "RT / X",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Plonger depuis la berge",
     "ps5": "Croix",
     "xbox": "A",
     "note": "Au bord de l'eau ou d'un ponton.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Plongeon acrobatique",
     "ps5": "Croix (maintenir)",
     "xbox": "A (maintenir)",
     "note": "Au bord de l'eau.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    }
   ]
  },
  {
   "id": "telephone",
   "title": "Téléphone",
   "controls": [
    {
     "action": "Sortir le téléphone",
     "ps5": "Croix directionnelle haut",
     "xbox": "D-pad haut",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://beebom.com/gta-6-phone-guide/"
     ]
    },
    {
     "action": "Ouvrir directement l'appli WAiNK",
     "ps5": "Croix directionnelle haut (maintenir)",
     "xbox": "D-pad haut (maintenir)",
     "note": "À pied ou en parachute ; saute l'écran d'accueil.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Scanner un véhicule (WAiNK)",
     "ps5": "R1 (maintenir)",
     "xbox": "RB (maintenir)",
     "note": "WAiNK ouverte ; affiche traceurs, sécurité et état du véhicule.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Naviguer entre les applis",
     "ps5": "Croix directionnelle",
     "xbox": "D-pad",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://beebom.com/gta-6-phone-guide/",
      "https://bo3.gg/games/articles/how-to-use-the-phone-in-gta-6-controls-calls-texts-and-shortcuts"
     ]
    },
    {
     "action": "Ouvrir une appli / valider",
     "ps5": "Croix",
     "xbox": "A",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://beebom.com/gta-6-phone-guide/",
      "https://bo3.gg/games/articles/how-to-use-the-phone-in-gta-6-controls-calls-texts-and-shortcuts"
     ]
    },
    {
     "action": "Retour / ranger le téléphone",
     "ps5": "Rond",
     "xbox": "B",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://beebom.com/gta-6-phone-guide/",
      "https://bo3.gg/games/articles/how-to-use-the-phone-in-gta-6-controls-calls-texts-and-shortcuts"
     ]
    },
    {
     "action": "Répondre à un appel",
     "ps5": "Croix directionnelle haut",
     "xbox": "D-pad haut",
     "note": "Un guide parle simplement d'ouvrir le téléphone pendant la sonnerie, ce qui revient au même bouton.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://beebom.com/gta-6-phone-guide/",
      "https://bo3.gg/games/articles/how-to-use-the-phone-in-gta-6-controls-calls-texts-and-shortcuts"
     ]
    },
    {
     "action": "Refuser un appel",
     "ps5": "Rond",
     "xbox": "B",
     "note": "Appui bref quand l'appel arrive.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Raccrocher en cours d'appel",
     "ps5": "Rond (maintenir)",
     "xbox": "B (maintenir)",
     "note": null,
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-phone-guide/"
     ]
    },
    {
     "action": "Prendre une photo (appli Appareil photo)",
     "ps5": "R2",
     "xbox": "RT",
     "note": null,
     "hidden": false,
     "confidence": "low",
     "sources": [
      "https://techwiser.com/gta-6-phone-camera-photos-selfies/",
      "https://gamerant.com/gta-6-photo-mode-selfie-camera/"
     ]
    },
    {
     "action": "Basculer caméra avant / arrière (selfie)",
     "ps5": "R3",
     "xbox": "RS",
     "note": "L'option « Selfie » existe aussi dans l'interface de l'appareil photo.",
     "hidden": false,
     "confidence": "low",
     "sources": [
      "https://techwiser.com/gta-6-phone-camera-photos-selfies/",
      "https://gamerant.com/gta-6-photo-mode-selfie-camera/"
     ]
    },
    {
     "action": "Selfie : changer de pose / d'expression",
     "ps5": "Croix directionnelle haut-bas / gauche-droite",
     "xbox": "D-pad haut-bas / gauche-droite",
     "note": "Six poses et sept expressions pour Jason selon GameRant.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://techwiser.com/gta-6-phone-camera-photos-selfies/",
      "https://gamerant.com/gta-6-photo-mode-selfie-camera/"
     ]
    }
   ]
  },
  {
   "id": "menus-navigation",
   "title": "Carte, menus et changement de personnage",
   "controls": [
    {
     "action": "Ouvrir la carte",
     "ps5": "Pavé tactile",
     "xbox": "View",
     "note": "Dans GTA V, la carte passait par le menu pause. Le pavé tactile peut être réglé pour changer de vue caméra à la place.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Menu pause",
     "ps5": "Options",
     "xbox": "Menu",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Afficher l'objectif, le HUD et la mini-carte",
     "ps5": "Croix directionnelle bas",
     "xbox": "D-pad bas",
     "note": "Fait réapparaître les éléments de HUD masqués.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Navigation rapide (GPS sans ouvrir la carte)",
     "ps5": "Croix directionnelle bas (maintenir)",
     "xbox": "D-pad bas (maintenir)",
     "note": "Liste des destinations proches et accès aux caméras ; définit un itinéraire sans passer par la carte.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Menu partenaire (parler, donner des consignes)",
     "ps5": "Croix directionnelle droite (maintenir)",
     "xbox": "D-pad droite (maintenir)",
     "note": "Tient lieu de menu d'interaction : il n'y a pas de menu d'interaction façon GTA Online dans le mode histoire.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Changer de personnage (Jason / Lucia)",
     "ps5": "Croix directionnelle droite (maintenir) + R1",
     "xbox": "D-pad droite (maintenir) + RB",
     "note": "Débloqué au chapitre 2 (mission « Coffee Break » selon Dalil Games) ; indisponible pendant certaines missions. TechWiser cite L1 / LB, isolé. Dans GTA V : Croix directionnelle bas maintenue.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.vice.com/en/article/how-to-switch-characters-in-gta-6/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://dalilgames.com/en/guides/gta-6-how-to-switch-characters/",
      "https://techwiser.com/gta-6-switch-characters/",
      "https://www.gamesradar.com/games/grand-theft-auto/gta-6-switch-characters-command/"
     ]
    },
    {
     "action": "Appeler son partenaire à soi",
     "ps5": "Croix directionnelle droite (maintenir) + Triangle",
     "xbox": "D-pad droite (maintenir) + Y",
     "note": "Depuis le menu partenaire, au lieu de changer de personnage.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.theclick.gg/switch-characters-in-gta-6/",
      "https://gmtreks.com/gta6/page/01M7SFG4KS9VPCZYAADSNJ95G6"
     ]
    },
    {
     "action": "Menu radio à pied",
     "ps5": "Croix directionnelle gauche (maintenir)",
     "xbox": "D-pad gauche (maintenir)",
     "note": "À pied, à la nage ou en parachute ; il faut équiper des écouteurs via la roue d'objets pour écouter la radio à pied.",
     "hidden": true,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Passer une cinématique",
     "ps5": "Croix (maintenir)",
     "xbox": "A (maintenir)",
     "note": "Un appui bref ne suffit pas ; certaines scènes ne sont pas passables.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gamespot.com/articles/can-you-skip-cutscenes-in-gta-6/",
      "https://techwiser.com/gta-6-skip-cutscenes/"
     ]
    },
    {
     "action": "Sauvegarder",
     "ps5": "Options > onglet Jeu > Sauvegarder",
     "xbox": "Menu > onglet Jeu > Sauvegarder",
     "note": "Pas de sauvegarde rapide : tout passe par le menu pause (15 emplacements, indisponible en mission). Sauvegarde automatique séparée.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/gta-6/articles/how-to-save-your-game-in-gta-6",
      "https://gmtreks.com/gta6/page/01M7SF7ZYJF86ZSC3H4356ZX41"
     ]
    },
    {
     "action": "Mode photo (Photo Studio)",
     "ps5": "Options, puis Carré",
     "xbox": "Menu, puis X",
     "note": "Raccourci depuis le menu pause ; Croix / A prend le cliché, enregistré dans la galerie du téléphone.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://gamerant.com/gta-6-photo-mode-selfie-camera/",
      "https://howtovideogame.com/gta-6-photo-mode/",
      "https://beebom.com/gta-6-photo-mode/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Paramètres : changer d'onglet",
     "ps5": "L1 / R1",
     "xbox": "LB / RB",
     "note": "Le schéma de commandes se choisit dans Paramètres > Schéma de commandes.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Paramètres : rétablir la configuration par défaut",
     "ps5": "Carré",
     "xbox": "X",
     "note": null,
     "hidden": false,
     "confidence": "low",
     "sources": [
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    }
   ]
  },
  {
   "id": "objets-soins",
   "title": "Objets, soins et armure",
   "controls": [
    {
     "action": "Utiliser un objet de soin depuis la roue",
     "ps5": "L1 (maintenir) + Carré",
     "xbox": "LB (maintenir) + X",
     "note": "Raccourci direct sans sélectionner l'emplacement ; nourriture et boissons à icône cœur soignent aussi.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://outputlag.com/guides/gta-6-how-to-heal/",
      "https://allthings.how/gta-6-how-the-weapon-wheel-and-inventory-work/"
     ]
    },
    {
     "action": "Utiliser un objet d'adrénaline depuis la roue",
     "ps5": "L1 (maintenir) + Triangle",
     "xbox": "LB (maintenir) + Y",
     "note": "Information d'avant-sortie, peu recoupée.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://allthings.how/gta-6-how-the-weapon-wheel-and-inventory-work/"
     ]
    },
    {
     "action": "Enfiler / retirer le gilet pare-balles",
     "ps5": "L1 (maintenir) + R1, puis Croix",
     "xbox": "LB (maintenir) + RB, puis A",
     "note": "Onglet Objets de la roue ; un autre guide évoque L2 / R2 pour faire défiler les armures. L'armure achetée ne s'active pas toute seule.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://grandtheftauto6wiki.org/gameplay/body-armor",
      "https://games.gg/grand-theft-auto-vi/guides/how-to-get-and-equip-body-armor-in-gta-6/"
     ]
    },
    {
     "action": "Fumer / manger / mettre des écouteurs",
     "ps5": "L1 (maintenir) + R1",
     "xbox": "LB (maintenir) + RB",
     "note": "Tout passe par l'onglet Objets de la roue d'équipement.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Changer le port de la casquette / retirer chapeau et lunettes",
     "ps5": "L1 (maintenir) + R1",
     "xbox": "LB (maintenir) + RB",
     "note": "Onglet Objets, option de style. Changer de casquette ou de lunettes efface l'indice de signalement physique, mais pas celui de la tenue : pour lui, il faut changer de vêtements.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://gtaculture.com/guides/gta-6-wanted-system"
     ]
    }
   ]
  },
  {
   "id": "schema-classique",
   "title": "Schéma Classique : ce qui change",
   "controls": [
    {
     "action": "Courir",
     "ps5": "Croix",
     "xbox": "A",
     "note": "Retour de la disposition GTA V. Par défaut : L3 / LS.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Sauter / escalader",
     "ps5": "Carré",
     "xbox": "X",
     "note": "Par défaut : Croix / A.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Corps à corps",
     "ps5": "Rond",
     "xbox": "B",
     "note": "Par défaut : Carré / X.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "S'accroupir",
     "ps5": "L3",
     "xbox": "LS",
     "note": "Insider Gaming et gta6.fr donnent L3 ; gta6map.net indique que s'accroupir disparaît de la disposition à pied et que L3 maintenu sert à se reposer. GTABase résume par un échange Courir / S'accroupir.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls",
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Parer / esquiver (corps à corps)",
     "ps5": "Carré",
     "xbox": "X",
     "note": "Par défaut : Croix / A.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Phares / se baisser en véhicule",
     "ps5": "Carré",
     "xbox": "X",
     "note": "Par défaut : Rond / B ; le corps à corps en véhicule passe sur Rond / B.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Frein à main",
     "ps5": "Croix",
     "xbox": "A",
     "note": "Inchangé : aucun schéma ne remet le frein à main sur R1 / RB.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Vélo : pédaler / sprinter",
     "ps5": "Croix",
     "xbox": "A",
     "note": "L2 = frein arrière, R2 = frein avant ; bunny hop sur Carré / X.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Nage : nager vite / remonter",
     "ps5": "Croix / Carré",
     "xbox": "A / X",
     "note": "Par défaut : L3 / Croix.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    }
   ]
  },
  {
   "id": "schema-gaucher",
   "title": "Schéma Gaucher : ce qui change",
   "controls": [
    {
     "action": "Se déplacer / regarder",
     "ps5": "Stick droit / Stick gauche",
     "xbox": "Stick droit / Stick gauche",
     "note": "Sticks inversés ; les boutons de façade ne changent pas.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Viser / tirer",
     "ps5": "R2 (maintenir) / L2",
     "xbox": "RT (maintenir) / LT",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Roue d'équipement / couverture",
     "ps5": "R1 (maintenir) / L1",
     "xbox": "RB (maintenir) / LB",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Courir / regarder derrière",
     "ps5": "R3 / L3 (maintenir)",
     "xbox": "RS / LS (maintenir)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Véhicule : accélérer / freiner",
     "ps5": "L2 / R2",
     "xbox": "LT / RT",
     "note": "Tir sur L1 / LB, klaxon sur R3 / RS, direction au stick droit.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    }
   ]
  }
 ]
};
