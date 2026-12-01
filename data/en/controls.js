window.GTA6 = window.GTA6 || {};
window.GTA6.controls = {
 "intro": "All controls by situation, based on guides that reproduce the game's \"Control Scheme\" screen. Three schemes exist (Default, Classic, Left-Handed), with no free remapping. The Xbox buttons are largely inferred from the PS5 layout: check in-game if in doubt.",
 "schemes": [
  {
   "name": "Default",
   "description": "Original layout: run on L3 / LS (one click, no mashing), jump on Cross / A, crouch on Circle / B, melee on Square / X, cover on R1 / RB. In vehicles, handbrake on Cross / A and shooting on R1 / RB.",
   "_k": "Par défaut (Default)"
  },
  {
   "name": "Classic",
   "description": "Brings back GTA V habits on foot: run on Cross / A, jump on Square / X, melee on Circle / B, crouch on L3 / LS (disputed between sources). In vehicles, only headlights and melee are swapped; the handbrake stays on Cross / A.",
   "_k": "Classique (Classic)"
  },
  {
   "name": "Left-Handed",
   "description": "Swaps the sticks (movement on the right, camera on the left) as well as the triggers and bumpers: aim on R2 / RT, shoot on L2 / LT, loadout wheel on R1 / RB, cover on L1 / LB. The face buttons stay the same.",
   "_k": "Gaucher (Left-Handed)"
  },
  {
   "name": "Differences from GTA V",
   "description": "Handbrake moved from R1 / RB to Cross / A; sprint by clicking L3 instead of repeatedly tapping Cross; jump on Cross instead of Square; aircraft yaw on Square / Circle instead of L1 / R1; map directly on the Touchpad / View; character switch via D-pad right held + R1 instead of down held; cinematic camera and view change moved to the quick navigation menu (down held); turn signals, the vehicle menu, and Focus mode are new. The GTA V mappings are recalled from memory, since the sources consulted don't detail them.",
   "_k": "Différences avec GTA V"
  }
 ],
 "groups": [
  {
   "id": "a-pied",
   "title": "On Foot",
   "controls": [
    {
     "action": "Move",
     "ps5": "Left stick",
     "xbox": "Left stick",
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
     "action": "Look / rotate the camera",
     "ps5": "Right stick",
     "xbox": "Right stick",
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
     "action": "Run",
     "ps5": "L3",
     "xbox": "LS",
     "note": "One click of the stick is enough: no more mashing Cross / A like in GTA V. Beebom lists \"B (hold)\" on Xbox, alone against the other sources.",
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
     "action": "Jump / climb",
     "ps5": "Cross",
     "xbox": "A",
     "note": "Pressing again right after a climb chains into a second jump.",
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
     "action": "Crouch (stealth)",
     "ps5": "Circle",
     "xbox": "B",
     "note": "The \"Stand & Sprint\" option automatically stands the character up when they start running.",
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
     "action": "Rest / lean / sit",
     "ps5": "Circle (hold)",
     "xbox": "B (hold)",
     "note": "Near a wall, car, dock, or chair; with nothing to lean on, the character strikes a relaxed pose.",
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
     "action": "Lean on a railing",
     "ps5": "L3",
     "xbox": "LS",
     "note": "Sources disagree: L3 (Presse-citron / Vice Central), L3 held (TheGamer), R3 (Beebom), Circle held (KeenGamer). Check in-game.",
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
     "action": "Take cover / leave cover",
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
     "action": "Round a corner in cover",
     "ps5": "Cross",
     "xbox": "A",
     "note": "Only when the character is in cover.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Interact (doors, objects, entering a vehicle)",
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
     "action": "Interact with an NPC (greet, antagonize, disarm...)",
     "ps5": "L2 (hold)",
     "xbox": "LT (hold)",
     "note": "While looking at the person, weapon holstered; dialogue options then appear on screen (choice buttons not documented by the sources).",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Whistle to lure an enemy",
     "ps5": "L2 (hold)",
     "xbox": "LT (hold)",
     "note": "While looking at an enemy who hasn't spotted you.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Melee",
     "ps5": "Square",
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
     "action": "Grab an enemy from behind",
     "ps5": "R2 (hold)",
     "xbox": "RT (hold)",
     "note": "By sneaking up behind them.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Stealth takedown",
     "ps5": "R2 (hold) + Square",
     "xbox": "RT (hold) + X",
     "note": "Quick tap of Square / X once the enemy is grabbed.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Slide across a car hood",
     "ps5": "Cross",
     "xbox": "A",
     "note": "While running toward the vehicle. Beebom lists Square / X; GTABase, TheGamer, and KeenGamer list Cross / A.",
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
     "action": "Look behind you",
     "ps5": "R3 (hold)",
     "xbox": "RS (hold)",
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
     "action": "Focus mode (slow motion, highlights threats and noises)",
     "ps5": "L3 + R3",
     "xbox": "LS + RS",
     "note": "Can be reassigned to the Touchpad / View button in the Gameplay tab of the settings.",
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
     "action": "Inspect your surroundings in first person",
     "ps5": "L2 (hold) + R3",
     "xbox": "LT (hold) + RS",
     "note": "Unarmed; the character can't walk. Holding R2 / RT zooms, R3 / RS exits. There is no true full first-person view.",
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
     "action": "Flip off a passerby",
     "ps5": "L2 (hold) + R1",
     "xbox": "LT (hold) + RB",
     "note": "Unarmed, while targeting someone.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Switch hands for a held item (drink...)",
     "ps5": "D-pad left",
     "xbox": "D-pad left",
     "note": "When the character is holding a drink or an item.",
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
     "action": "Flick away your cigarette",
     "ps5": "R2 (hold)",
     "xbox": "RT (hold)",
     "note": "While smoking; if you're aiming at someone or a gasoline trail, the cigarette flies in that direction. Beebom lists L2 then R2.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Push a vehicle",
     "ps5": "Left stick",
     "xbox": "Left stick",
     "note": "By walking against the front or rear of the vehicle.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Push hard / flip a vehicle back onto its wheels",
     "ps5": "Square (hold)",
     "xbox": "X (hold)",
     "note": "Also works on boats. TheGamer simply mentions walking against the side; Beebom adds an L3 press first.",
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
     "action": "Check the engine",
     "ps5": "L1",
     "xbox": "LB",
     "note": "In front of a vehicle's hood.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Empty a vehicle's trunk",
     "ps5": "Square (hold)",
     "xbox": "X (hold)",
     "note": "On a vehicle that doesn't belong to you.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Hold the door for your partner",
     "ps5": "Triangle (hold)",
     "xbox": "Y (hold)",
     "note": "Outside, on the passenger side, until your partner gets in.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Hold your partner's hand",
     "ps5": "R2 (hold)",
     "xbox": "RT (hold)",
     "note": "On foot, next to your partner, when the prompt appears; keep holding while walking (about 15 s to raise the relationship). Bumping into something lets go.",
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
   "title": "Aiming and Weapons",
   "controls": [
    {
     "action": "Aim",
     "ps5": "L2 (hold)",
     "xbox": "LT (hold)",
     "note": "Hold / toggle mode is set in the Gameplay tab.",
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
     "action": "Shoot",
     "ps5": "R2",
     "xbox": "RT",
     "note": "Without aiming, the character fires the pistol one-handed.",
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
     "action": "Reload",
     "ps5": "Square",
     "xbox": "X",
     "note": "Missing from the game's controls screen (Square is listed there as melee); only reloads if rounds have been fired. GMTreks lists R1 / RB while aiming: disagreement.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.pcgamesn.com/grand-theft-auto-vi/reload-guns",
      "https://howtovideogame.com/gta-6-reload/",
      "https://gmtreks.com/gta6/page/01M7Q151GBRJN5KGXY7SSC5RVB"
     ]
    },
    {
     "action": "Holster / draw weapon",
     "ps5": "L1",
     "xbox": "LB",
     "note": "Quick tap.",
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
     "action": "Loadout wheel (weapons, items, armor)",
     "ps5": "L1 (hold)",
     "xbox": "LB (hold)",
     "note": "Select with the right stick. Adjustable: hold, or hold-and-release to open then press to close.",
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
     "action": "Switch between the Weapons / Items tabs in the wheel",
     "ps5": "L1 (hold) + R1",
     "xbox": "LB (hold) + RB",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-how-the-weapon-wheel-and-inventory-work/",
      "https://grandtheftauto6wiki.org/gameplay/body-armor"
     ]
    },
    {
     "action": "Quick weapon swap",
     "ps5": "Triangle",
     "xbox": "Y",
     "note": "While aiming: switches to the previous weapon without opening the wheel.",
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
     "action": "Zoom / aim down the scope",
     "ps5": "R3",
     "xbox": "RS",
     "note": "While aiming; requires a weapon fitted with a sight. With an explosive, shows the throw trajectory (\"Projectile Arc\" option).",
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
     "action": "Scope zoom in / out",
     "ps5": "D-pad up / down",
     "xbox": "D-pad up / down",
     "note": "While aiming with a compatible scope.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Switch shoulders",
     "ps5": "D-pad left",
     "xbox": "D-pad left",
     "note": "While aiming. TheGamer mentions left or right, but right is used for detonation.",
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
     "action": "Detonate placed charges",
     "ps5": "D-pad right",
     "xbox": "D-pad right",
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
     "action": "Quick-throw the last explosive",
     "ps5": "R1 (hold)",
     "xbox": "RB (hold)",
     "note": "While aiming.",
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
     "action": "Aim with a grenade / explosive",
     "ps5": "L2 (hold)",
     "xbox": "LT (hold)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Throw an item / grenade",
     "ps5": "R2",
     "xbox": "RT",
     "note": "Holding R2 / RT pulls the pin and cooks it before the throw.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Crouch while aiming",
     "ps5": "Circle",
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
     "action": "Run while aiming",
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
     "action": "Combat roll / dodge",
     "ps5": "L2 (hold) + Left stick + Cross",
     "xbox": "LT (hold) + Left stick + A",
     "note": "Dodges in the direction of the stick.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Pick up a weapon from the ground",
     "ps5": "L1",
     "xbox": "LB",
     "note": "Pre-launch information, not reconfirmed.",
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
   "title": "Melee Combat",
   "controls": [
    {
     "action": "Lock onto opponent / circle around",
     "ps5": "L2 (hold)",
     "xbox": "LT (hold)",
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
     "action": "Punch / kick",
     "ps5": "Square",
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
     "action": "Heavy attack",
     "ps5": "Square (hold)",
     "xbox": "X (hold)",
     "note": null,
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Block",
     "ps5": "Cross (hold)",
     "xbox": "A (hold)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Counter / dodge",
     "ps5": "Cross",
     "xbox": "A",
     "note": "Press just before impact.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Grapple the opponent",
     "ps5": "R2 (hold)",
     "xbox": "RT (hold)",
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
     "action": "Follow-up strike during the grapple",
     "ps5": "R2 (hold) + Square",
     "xbox": "RT (hold) + X",
     "note": "Holding Square / X puts the opponent in a vulnerable position.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Choke",
     "ps5": "R2 (hold) + Square (hold)",
     "xbox": "RT (hold) + X (hold)",
     "note": "Details differ: repeated taps of Square (Beebom) or Square held then D-pad (TheGamer).",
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
   "title": "Cars and Motorcycles",
   "controls": [
    {
     "action": "Accelerate",
     "ps5": "R2",
     "xbox": "RT",
     "note": "On DualSense, the adaptive trigger also acts as a speed limiter (\"Adaptive Speed Limiter\" option).",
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
     "action": "Brake / reverse",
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
     "action": "Steer",
     "ps5": "Left stick",
     "xbox": "Left stick",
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
     "action": "Handbrake / drift",
     "ps5": "Cross",
     "xbox": "A",
     "note": "Hold while turning at high speed to drift or pull a U-turn. Major change: it was R1 / RB in GTA V. Same in the Classic scheme.",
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
     "action": "Horn / nitrous",
     "ps5": "L3",
     "xbox": "LS",
     "note": "Same button for both; hold or press mode can be set for nitrous.",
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
     "action": "Siren (emergency vehicles)",
     "ps5": "L3",
     "xbox": "LS",
     "note": "TheGamer also describes left stick up, and L3 held + stick up to change the tone: unconfirmed.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Headlights",
     "ps5": "Circle",
     "xbox": "B",
     "note": "Quick tap. Kotaku instead lists a double tap that cycles off / high beams / low beams: disagreement.",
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
     "action": "Duck behind the wheel",
     "ps5": "Circle (hold)",
     "xbox": "B (hold)",
     "note": "To dodge bullets or hide from the police.",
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
     "action": "Left / right turn signal",
     "ps5": "D-pad left / right",
     "xbox": "D-pad left / right",
     "note": "Quick tap; press the same side again to turn it off.",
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
     "action": "Vehicle menu (radio, windows, hazard lights, trunk, roof, engine)",
     "ps5": "D-pad left (hold) + Right stick",
     "xbox": "D-pad left (hold) + Right stick",
     "note": "Pushing the right stick up opens the advanced controls; options depend on the vehicle (roof on convertibles). Lets you shut off the engine when stopped.",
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
     "action": "Turn the radio off / back on",
     "ps5": "D-pad left (double tap)",
     "xbox": "D-pad left (double tap)",
     "note": "Without opening the menu; a tip shared on Reddit, according to Kotaku.",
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
     "action": "Exit the vehicle",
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
     "action": "Come to a full stop then exit",
     "ps5": "Triangle (hold)",
     "xbox": "Y (hold)",
     "note": null,
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://allthings.how/gta-6-how-to-handbrake-drift/"
     ]
    },
    {
     "action": "Exit with the engine running / bail out while moving",
     "ps5": "Triangle (double tap)",
     "xbox": "Y (double tap)",
     "note": "When stopped: engine, headlights, and radio stay on. While moving: the character bails out and the vehicle keeps going.",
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
     "action": "Shoot from the vehicle (drive-by)",
     "ps5": "R1",
     "xbox": "RB",
     "note": "Shooting moves to R1 / RB in vehicles (R2 / RT on foot).",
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
     "action": "Draw your handgun",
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
     "action": "Choose a weapon / item in a vehicle",
     "ps5": "L1 (hold)",
     "xbox": "LB (hold)",
     "note": "Opens the wheel; also lets you light a cigarette behind the wheel.",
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
     "action": "Door slam / motorcycle kick",
     "ps5": "Square",
     "xbox": "X",
     "note": "In a car, flings the door open to hit someone; on a motorcycle or scooter, a side kick.",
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
     "action": "Flip off other drivers",
     "ps5": "R1",
     "xbox": "RB",
     "note": "In a vehicle, unarmed.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.presse-citron.net/gta-6-ces-13-commandes-cachees-vont-rendre-votre-experience-encore-plus-realiste-oui-cest-possible/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Insult drivers and pedestrians",
     "ps5": "R3",
     "xbox": "RS",
     "note": "Quick tap near another vehicle (the \"road rage button\").",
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
     "action": "Look behind",
     "ps5": "R3 (hold)",
     "xbox": "RS (hold)",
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
     "action": "Talk / interact from the vehicle",
     "ps5": "D-pad up (hold)",
     "xbox": "D-pad up (hold)",
     "note": "Calls out to a nearby character without getting out.",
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
     "action": "Phone in a vehicle",
     "ps5": "D-pad up",
     "xbox": "D-pad up",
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
     "action": "Vehicle info / objective on the HUD",
     "ps5": "D-pad down",
     "xbox": "D-pad down",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Change camera height",
     "ps5": "D-pad down (hold) + Square",
     "xbox": "D-pad down (hold) + X",
     "note": "The quick navigation menu offers three cameras. Sources differ on the confirm button; the Touchpad / View can also be set to change the view.",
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
     "action": "Cinematic camera",
     "ps5": "D-pad down (hold) + Options",
     "xbox": "D-pad down (hold) + Menu",
     "note": "Hold down again to exit. In GTA V, it was Circle / B.",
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
     "action": "Auto-drive to the GPS waypoint",
     "ps5": "D-pad down (hold) + Options, then Circle (hold)",
     "xbox": "D-pad down (hold) + Menu, then B (hold)",
     "note": "A waypoint must be set first; L2 / R2 adjust the pace. \"Auto Drive\" setting in the Gameplay tab.",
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
     "action": "Hand the wheel to your partner",
     "ps5": "D-pad right (hold) + Cross",
     "xbox": "D-pad right (hold) + A",
     "note": "Both characters must be near the vehicle.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Lean the motorcycle",
     "ps5": "Left stick",
     "xbox": "Left stick",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Wheelie on a motorcycle",
     "ps5": "Left stick down + R2",
     "xbox": "Left stick down + RT",
     "note": null,
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Stoppie on a motorcycle",
     "ps5": "Left stick up + L2",
     "xbox": "Left stick up + LT",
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
   "title": "Bicycle",
   "controls": [
    {
     "action": "Pedal / move forward",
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
     "action": "Sprint",
     "ps5": "Cross",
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
     "action": "Brake / back up",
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
     "action": "Turn / lean",
     "ps5": "Left stick",
     "xbox": "Left stick",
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
     "ps5": "Circle",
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
     "action": "Bell",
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
     "action": "Kick",
     "ps5": "Square",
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
     "action": "Get off the bike",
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
   "title": "Boats and Jet Skis",
   "controls": [
    {
     "action": "Accelerate / brake-reverse / steer",
     "ps5": "R2 / L2 / Left stick",
     "xbox": "RT / LT / Left stick",
     "note": "Watercraft share the land vehicle layout; no source lists controls specific to jet skis.",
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
     "action": "Sharp turn (handbrake)",
     "ps5": "Cross",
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
     "action": "Leave the helm while the boat keeps moving",
     "ps5": "Triangle (double tap)",
     "xbox": "Y (double tap)",
     "note": "The boat keeps going in a straight line while you walk on the deck (handy for gearing up before a dive).",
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
     "action": "Relaunch a beached jet ski or boat",
     "ps5": "L1 (hold)",
     "xbox": "LB (hold)",
     "note": "When the prompt appears. Beebom lists R1 / RB behind the jet ski: disagreement.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Shoot from the boat",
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
   "title": "Planes and Helicopters",
   "controls": [
    {
     "action": "Plane: throttle up",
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
     "action": "Plane: throttle down",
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
     "action": "Pitch and roll",
     "ps5": "Left stick",
     "xbox": "Left stick",
     "note": "Pitch inversion is set in the Controller tab.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Yaw left / right",
     "ps5": "Square / Circle",
     "xbox": "X / B",
     "note": "In GTA V, yaw was on L1 / R1.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Landing gear",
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
     "action": "Helicopter: ascend",
     "ps5": "R2",
     "xbox": "RT",
     "note": "The aircraft hovers when you release the controls.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/"
     ]
    },
    {
     "action": "Helicopter: descend",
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
     "action": "Helicopter: rotate left / right",
     "ps5": "Square / Circle",
     "xbox": "X / B",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Fire (armed aircraft)",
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
     "action": "Select the aircraft's weapon",
     "ps5": "L1 (hold)",
     "xbox": "LB (hold)",
     "note": null,
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Aircraft radio / menu",
     "ps5": "D-pad left (hold)",
     "xbox": "D-pad left (hold)",
     "note": "Quick tap: radio controls.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Look behind",
     "ps5": "R3 (hold)",
     "xbox": "RS (hold)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Exit the aircraft",
     "ps5": "Triangle",
     "xbox": "Y",
     "note": "In flight, the character jumps out (parachute if equipped).",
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
     "action": "Open the parachute",
     "ps5": "Cross",
     "xbox": "A",
     "note": "The parachute must be equipped; it reportedly shares its slot with body armor (unconfirmed).",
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
     "action": "Steer",
     "ps5": "Left stick",
     "xbox": "Left stick",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Left brake / right brake",
     "ps5": "L2 / R2",
     "xbox": "LT / RT",
     "note": "Hold one side for a sharp turn; both to slow down.",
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
     "action": "Shoot under canopy",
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
     "action": "Cut away the parachute",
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
   "title": "Swimming and Diving",
   "controls": [
    {
     "action": "Swim",
     "ps5": "Left stick",
     "xbox": "Left stick",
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
     "action": "Swim faster",
     "ps5": "L3",
     "xbox": "LS",
     "note": "Tap or hold.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Dive / go deeper",
     "ps5": "R1 (hold)",
     "xbox": "RB (hold)",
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
     "action": "Surface",
     "ps5": "Cross",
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
     "action": "Aim / strafe underwater",
     "ps5": "L2 (hold)",
     "xbox": "LT (hold)",
     "note": "Also lets you swim backward.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Shoot / melee in the water",
     "ps5": "R2 / Square",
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
     "action": "Dive from the shore",
     "ps5": "Cross",
     "xbox": "A",
     "note": "At the edge of the water or a dock.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"
     ]
    },
    {
     "action": "Acrobatic dive",
     "ps5": "Cross (hold)",
     "xbox": "A (hold)",
     "note": "At the water's edge.",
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
   "title": "Phone",
   "controls": [
    {
     "action": "Take out the phone",
     "ps5": "D-pad up",
     "xbox": "D-pad up",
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
     "action": "Open the WAiNK app directly",
     "ps5": "D-pad up (hold)",
     "xbox": "D-pad up (hold)",
     "note": "On foot or while parachuting; skips the home screen.",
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
     "action": "Scan a vehicle (WAiNK)",
     "ps5": "R1 (hold)",
     "xbox": "RB (hold)",
     "note": "With WAiNK open; shows the vehicle's trackers, security, and condition.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Navigate between apps",
     "ps5": "D-pad",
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
     "action": "Open an app / confirm",
     "ps5": "Cross",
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
     "action": "Back / put away the phone",
     "ps5": "Circle",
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
     "action": "Answer a call",
     "ps5": "D-pad up",
     "xbox": "D-pad up",
     "note": "One guide simply says to open the phone while it's ringing, which amounts to the same button.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://beebom.com/gta-6-phone-guide/",
      "https://bo3.gg/games/articles/how-to-use-the-phone-in-gta-6-controls-calls-texts-and-shortcuts"
     ]
    },
    {
     "action": "Decline a call",
     "ps5": "Circle",
     "xbox": "B",
     "note": "Quick tap when the call comes in.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://beebom.com/gta-6-secret-controls/"
     ]
    },
    {
     "action": "Hang up during a call",
     "ps5": "Circle (hold)",
     "xbox": "B (hold)",
     "note": null,
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/",
      "https://beebom.com/gta-6-phone-guide/"
     ]
    },
    {
     "action": "Take a photo (Camera app)",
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
     "action": "Switch front / rear camera (selfie)",
     "ps5": "R3",
     "xbox": "RS",
     "note": "The \"Selfie\" option is also available in the camera interface.",
     "hidden": false,
     "confidence": "low",
     "sources": [
      "https://techwiser.com/gta-6-phone-camera-photos-selfies/",
      "https://gamerant.com/gta-6-photo-mode-selfie-camera/"
     ]
    },
    {
     "action": "Selfie: change pose / expression",
     "ps5": "D-pad up-down / left-right",
     "xbox": "D-pad up-down / left-right",
     "note": "Six poses and seven expressions for Jason, according to GameRant.",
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
   "title": "Map, Menus, and Character Switching",
   "controls": [
    {
     "action": "Open the map",
     "ps5": "Touchpad",
     "xbox": "View",
     "note": "In GTA V, the map was accessed through the pause menu. The Touchpad can be set to change the camera view instead.",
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
     "action": "Pause menu",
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
     "action": "Show the objective, HUD, and minimap",
     "ps5": "D-pad down",
     "xbox": "D-pad down",
     "note": "Brings back hidden HUD elements.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Quick navigation (GPS without opening the map)",
     "ps5": "D-pad down (hold)",
     "xbox": "D-pad down (hold)",
     "note": "List of nearby destinations and access to cameras; sets a route without going through the map.",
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
     "action": "Partner menu (talk, give orders)",
     "ps5": "D-pad right (hold)",
     "xbox": "D-pad right (hold)",
     "note": "Serves as the interaction menu: there is no GTA Online-style interaction menu in story mode.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout",
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Switch characters (Jason / Lucia)",
     "ps5": "D-pad right (hold) + R1",
     "xbox": "D-pad right (hold) + RB",
     "note": "Unlocked in Chapter 2 (\"Coffee Break\" mission according to Dalil Games); unavailable during some missions. TechWiser cites L1 / LB, alone in doing so. In GTA V: D-pad down held.",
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
     "action": "Call your partner over",
     "ps5": "D-pad right (hold) + Triangle",
     "xbox": "D-pad right (hold) + Y",
     "note": "From the partner menu, instead of switching characters.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://www.theclick.gg/switch-characters-in-gta-6/",
      "https://gmtreks.com/gta6/page/01M7SFG4KS9VPCZYAADSNJ95G6"
     ]
    },
    {
     "action": "Radio menu on foot",
     "ps5": "D-pad left (hold)",
     "xbox": "D-pad left (hold)",
     "note": "On foot, swimming, or parachuting; you need to equip earbuds via the item wheel to listen to the radio on foot.",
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
     "action": "Skip a cutscene",
     "ps5": "Cross (hold)",
     "xbox": "A (hold)",
     "note": "A quick tap isn't enough; some scenes can't be skipped.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://www.gamespot.com/articles/can-you-skip-cutscenes-in-gta-6/",
      "https://techwiser.com/gta-6-skip-cutscenes/"
     ]
    },
    {
     "action": "Save",
     "ps5": "Options > Game tab > Save",
     "xbox": "Menu > Game tab > Save",
     "note": "No quick save: everything goes through the pause menu (15 slots, unavailable during missions). Separate autosave.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gtabase.com/gta-6/articles/how-to-save-your-game-in-gta-6",
      "https://gmtreks.com/gta6/page/01M7SF7ZYJF86ZSC3H4356ZX41"
     ]
    },
    {
     "action": "Photo mode (Photo Studio)",
     "ps5": "Options, then Square",
     "xbox": "Menu, then X",
     "note": "Shortcut from the pause menu; Cross / A takes the shot, saved to the phone's gallery.",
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
     "action": "Settings: switch tabs",
     "ps5": "L1 / R1",
     "xbox": "LB / RB",
     "note": "The control scheme is chosen in Settings > Control Scheme.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Settings: restore defaults",
     "ps5": "Square",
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
   "title": "Items, Healing, and Armor",
   "controls": [
    {
     "action": "Use a healing item from the wheel",
     "ps5": "L1 (hold) + Square",
     "xbox": "LB (hold) + X",
     "note": "Direct shortcut without selecting the slot; food and drinks with a heart icon also heal.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://outputlag.com/guides/gta-6-how-to-heal/",
      "https://allthings.how/gta-6-how-the-weapon-wheel-and-inventory-work/"
     ]
    },
    {
     "action": "Use an adrenaline item from the wheel",
     "ps5": "L1 (hold) + Triangle",
     "xbox": "LB (hold) + Y",
     "note": "Pre-launch information, poorly corroborated.",
     "hidden": true,
     "confidence": "low",
     "sources": [
      "https://allthings.how/gta-6-how-the-weapon-wheel-and-inventory-work/"
     ]
    },
    {
     "action": "Put on / take off body armor",
     "ps5": "L1 (hold) + R1, then Cross",
     "xbox": "LB (hold) + RB, then A",
     "note": "Items tab of the wheel; another guide mentions L2 / R2 to cycle through armor. Purchased armor doesn't activate on its own.",
     "hidden": true,
     "confidence": "medium",
     "sources": [
      "https://grandtheftauto6wiki.org/gameplay/body-armor",
      "https://games.gg/grand-theft-auto-vi/guides/how-to-get-and-equip-body-armor-in-gta-6/"
     ]
    },
    {
     "action": "Smoke / eat / put in earbuds",
     "ps5": "L1 (hold) + R1",
     "xbox": "LB (hold) + RB",
     "note": "Everything goes through the Items tab of the loadout wheel.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta6-controls-combat-driving-guide/",
      "https://www.keengamer.com/articles/guides/gta-6-all-hidden-controls-and-features-ps5-xbox/"
     ]
    },
    {
     "action": "Change how the cap is worn / remove hat and glasses",
     "ps5": "L1 (hold) + R1",
     "xbox": "LB (hold) + RB",
     "note": "Items tab, style option. Changing your cap or glasses clears the physical-description clue, but not the outfit one: for that, change clothes.",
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
   "title": "Classic Scheme: What Changes",
   "controls": [
    {
     "action": "Run",
     "ps5": "Cross",
     "xbox": "A",
     "note": "Return of the GTA V layout. Default: L3 / LS.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Jump / climb",
     "ps5": "Square",
     "xbox": "X",
     "note": "Default: Cross / A.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Melee",
     "ps5": "Circle",
     "xbox": "B",
     "note": "Default: Square / X.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Crouch",
     "ps5": "L3",
     "xbox": "LS",
     "note": "Insider Gaming and gta6.fr give L3; gta6map.net says crouching disappears from the on-foot layout and that L3 held is used to rest. GTABase sums it up as a Run / Crouch swap.",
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
     "action": "Block / dodge (melee)",
     "ps5": "Square",
     "xbox": "X",
     "note": "Default: Cross / A.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/"
     ]
    },
    {
     "action": "Headlights / duck in a vehicle",
     "ps5": "Square",
     "xbox": "X",
     "note": "Default: Circle / B; in-vehicle melee moves to Circle / B.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Handbrake",
     "ps5": "Cross",
     "xbox": "A",
     "note": "Unchanged: no scheme puts the handbrake back on R1 / RB.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Bicycle: pedal / sprint",
     "ps5": "Cross",
     "xbox": "A",
     "note": "L2 = rear brake, R2 = front brake; bunny hop on Square / X.",
     "hidden": false,
     "confidence": "medium",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Swimming: swim fast / surface",
     "ps5": "Cross / Square",
     "xbox": "A / X",
     "note": "Default: L3 / Cross.",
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
   "title": "Left-Handed Scheme: What Changes",
   "controls": [
    {
     "action": "Move / look",
     "ps5": "Right stick / Left stick",
     "xbox": "Right stick / Left stick",
     "note": "Sticks swapped; face buttons don't change.",
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Aim / shoot",
     "ps5": "R2 (hold) / L2",
     "xbox": "RT (hold) / LT",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Loadout wheel / cover",
     "ps5": "R1 (hold) / L1",
     "xbox": "RB (hold) / LB",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6.fr/guide/commandes-ps5.html"
     ]
    },
    {
     "action": "Run / look behind",
     "ps5": "R3 / L3 (hold)",
     "xbox": "RS / LS (hold)",
     "note": null,
     "hidden": false,
     "confidence": "high",
     "sources": [
      "https://insider-gaming.com/gta-6-control-settings/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controls"
     ]
    },
    {
     "action": "Vehicle: accelerate / brake",
     "ps5": "L2 / R2",
     "xbox": "LT / RT",
     "note": "Shooting on L1 / LB, horn on R3 / RS, steering on the right stick.",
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
