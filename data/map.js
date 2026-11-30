window.GTA6 = window.GTA6 || {};
window.GTA6.map = {
 "geography": {
  "description": "Leonida est une seule grande masse continentale, plus haute que large (cadre d'environ 2:3), bordée par le golfe de Leonida à l'ouest, l'Atlantique à l'est et Leonida Bay / les Leonida Straits au sud. Au nord, les montagnes boisées de Mount Kalaga National Park (comté de Lummox) et une côte découpée d'îlots. Au centre-nord, le lac Leonida avec Ambrosia sur sa rive sud-ouest ; Belville et Waning Sands au sud-est du lac. Sur la côte ouest, Port Gellhorn (avec Draper Island) puis Capri plus au sud. Sur la côte est, à mi-hauteur, Vice City : centre-ville au bord de la baie, aéroport au sud-ouest, et l'île-barrière de Vice Beach (Ocean Beach, Washington Beach) séparée par une baie parsemée d'îles (Starfish, Waxman, Vespucci, Rialto, Leaf Links, Dalton). Entre les deux côtes, des marais (Buckskin Swamp) et des terres agricoles. Au sud, Hamlet et le pénitencier, puis les marais des Grassrivers jusqu'à Watson Bay au sud-ouest. Enfin les Leonida Keys : Key Lento est juste au sud de Hamlet (Lento Causeway), puis la chaîne part vers l'ouest-sud-ouest par le Seven Mile Bridge jusqu'à Southwind, Goose Key (base Mile Zero) et les Riquezas Keys. GRILLE : x=0 ouest, x=100 est, y=0 nord, y=100 sud ; la grille couvre environ 12,2 x 18,1 km si les unités de la carte tierce sont des mètres (non vérifié), donc dessinez-la dans un cadre de rapport largeur/hauteur d'environ 0,67. L'affiche officielle indique 1 cm pour environ 0,32 km (feuille d'environ 15,7 x 21,4 km, marges océaniques comprises). SOURCES ET FIABILITÉ : les positions des lieux sont converties depuis les coordonnées d'une carte interactive tierce (gta6-maps.net) ; les contours de côte, polygones de régions et tracés de routes sont déduits de la répartition des marqueurs et de descriptions textuelles, sans consultation de l'image officielle : à considérer comme schématiques. Noms demandés : Washington Island et Bay Harbor existent (nord de Vice Beach), Belville, Manifest Canyon et Cottonmouth Lake sont confirmés ; Gambit Bay est cité sans position fiable ; Gullet Marsh n'apparaît dans aucune source consultée (nom probablement issu de fuites pré-sortie).",
  "gridReference": {
   "source": "https://gta6-maps.net/",
   "gameX_at_x0": -9000,
   "gameX_at_x100": 3200,
   "gameY_at_y0": 9500,
   "gameY_at_y100": -8600,
   "aspectRatioWidthOverHeight": 0.674
  },
  "land": [
   [
    25,
    16
   ],
   [
    31,
    8
   ],
   [
    40,
    5
   ],
   [
    55,
    6
   ],
   [
    66,
    12
   ],
   [
    79,
    17
   ],
   [
    78,
    27
   ],
   [
    77,
    36
   ],
   [
    74,
    45
   ],
   [
    74,
    55
   ],
   [
    70,
    68
   ],
   [
    63,
    74
   ],
   [
    60,
    79
   ],
   [
    47,
    82
   ],
   [
    37,
    79
   ],
   [
    28,
    72
   ],
   [
    20,
    65
   ],
   [
    9,
    56
   ],
   [
    14,
    48
   ],
   [
    15,
    42
   ],
   [
    12,
    34
   ],
   [
    17,
    27
   ],
   [
    21,
    22
   ]
  ],
  "regions": [
   {
    "id": "vice-city",
    "name": "Vice City",
    "type": "city",
    "x": 68,
    "y": 52,
    "polygon": [
     [
      50,
      45
     ],
     [
      70,
      39
     ],
     [
      77,
      38
     ],
     [
      86,
      35
     ],
     [
      92,
      43
     ],
     [
      92,
      52
     ],
     [
      90,
      61
     ],
     [
      80,
      65
     ],
     [
      70,
      69
     ],
     [
      60,
      68
     ],
     [
      54,
      60
     ],
     [
      50,
      52
     ]
    ],
    "description": "Métropole de la côte est (comté de Vice-Dale) : centre-ville de gratte-ciel au bord de la baie, quartiers populaires à l'ouest, aéroport VCIA au sud-ouest, et île-barrière de Vice Beach à l'est, de l'autre côté de la baie.",
    "confidence": "medium"
   },
   {
    "id": "leonida-keys",
    "name": "Leonida Keys",
    "type": "region",
    "x": 35,
    "y": 89,
    "polygon": [
     [
      6,
      84
     ],
     [
      22,
      85
     ],
     [
      45,
      87
     ],
     [
      55,
      79
     ],
     [
      60,
      82
     ],
     [
      56,
      88
     ],
     [
      45,
      93
     ],
     [
      30,
      95
     ],
     [
      7,
      89
     ]
    ],
    "description": "Chapelet d'îles au sud, relié par la Route 1A et de longs ponts. Key Lento (départ du jeu) est au sud de Hamlet ; la chaîne file ensuite vers l'ouest-sud-ouest jusqu'à Goose Key et aux Riquezas Keys.",
    "confidence": "medium"
   },
   {
    "id": "grassrivers",
    "name": "Grassrivers",
    "type": "region",
    "x": 43,
    "y": 72,
    "polygon": [
     [
      28,
      60
     ],
     [
      45,
      60
     ],
     [
      50,
      66
     ],
     [
      58,
      68
     ],
     [
      62,
      74
     ],
     [
      60,
      79
     ],
     [
      47,
      82
     ],
     [
      37,
      79
     ],
     [
      28,
      73
     ],
     [
      21,
      66
     ]
    ],
    "description": "Grande zone humide du sud du continent (comté de Mariana), entre Watson Bay à l'ouest, Hamlet à l'est et la côte sud. Mangroves, alligators, cabanes de pêche, airboats.",
    "confidence": "medium"
   },
   {
    "id": "port-gellhorn",
    "name": "Port Gellhorn",
    "type": "region",
    "x": 20.5,
    "y": 32,
    "polygon": [
     [
      10,
      24
     ],
     [
      22,
      22
     ],
     [
      33,
      27
     ],
     [
      34,
      40
     ],
     [
      30,
      48
     ],
     [
      24,
      57
     ],
     [
      9,
      57
     ],
     [
      13,
      46
     ],
     [
      11,
      34
     ]
    ],
    "description": "Station balnéaire défraîchie de la côte ouest (golfe de Leonida, comté de Kelly). La zone inclut Draper Island au nord-ouest, le circuit Gellhorn International Raceway au sud et, plus bas sur la côte, la ville aisée de Capri (que certains guides rattachent au comté de Mariana).",
    "confidence": "medium"
   },
   {
    "id": "ambrosia",
    "name": "Ambrosia",
    "type": "region",
    "x": 50.5,
    "y": 28.5,
    "polygon": [
     [
      34,
      28
     ],
     [
      47,
      22
     ],
     [
      63,
      21
     ],
     [
      70,
      25
     ],
     [
      69,
      34
     ],
     [
      60,
      40
     ],
     [
      48,
      42
     ],
     [
      36,
      44
     ],
     [
      34,
      36
     ]
    ],
    "description": "Coeur agricole et industriel du centre-nord : champs de canne, raffinerie Allied Crystal, bikers. La ville est sur la rive sud-ouest du lac Leonida.",
    "confidence": "medium"
   },
   {
    "id": "mount-kalaga",
    "name": "Mount Kalaga National Park",
    "type": "region",
    "x": 45.7,
    "y": 17.3,
    "polygon": [
     [
      25,
      16
     ],
     [
      33,
      7
     ],
     [
      55,
      6
     ],
     [
      62,
      10
     ],
     [
      60,
      20
     ],
     [
      47,
      22
     ],
     [
      34,
      27
     ],
     [
      27,
      24
     ]
    ],
    "description": "Parc national montagneux à la bordure nord (comté de Lummox) : forêts, rivières, mine d'or MacAlister, villages de Grayson, Redhill, Moreau et Bonanza.",
    "confidence": "medium"
   },
   {
    "id": "vice-beach",
    "name": "Vice Beach",
    "type": "district",
    "x": 88,
    "y": 46,
    "polygon": [
     [
      84,
      36
     ],
     [
      88,
      36
     ],
     [
      91,
      43
     ],
     [
      92,
      50
     ],
     [
      89,
      55
     ],
     [
      85,
      54
     ],
     [
      84,
      46
     ]
    ],
    "description": "Île-barrière à l'est de Vice City (équivalent de Miami Beach) : Ocean Beach au sud, Washington Beach au centre, Washington Island / Bay Harbor au nord.",
    "confidence": "medium"
   },
   {
    "id": "county-vice-dale",
    "name": "Vice-Dale County",
    "type": "region",
    "x": 68,
    "y": 50,
    "polygon": null,
    "description": "Comté du sud-est : Vice City, Vice Beach et les îles de la baie.",
    "confidence": "medium"
   },
   {
    "id": "county-mariana",
    "name": "Mariana County",
    "type": "region",
    "x": 38,
    "y": 74,
    "polygon": null,
    "description": "Comté du sud-ouest : Grassrivers, Watson Bay, Hamlet, Pelican Valley et les Keys.",
    "confidence": "medium"
   },
   {
    "id": "county-kelly",
    "name": "Kelly County",
    "type": "region",
    "x": 30,
    "y": 36,
    "polygon": null,
    "description": "Comté de l'ouest et du centre : Port Gellhorn, prison d'État, Emerald Springs.",
    "confidence": "medium"
   },
   {
    "id": "county-leonard",
    "name": "Leonard County",
    "type": "region",
    "x": 66,
    "y": 31,
    "polygon": null,
    "description": "Comté de l'est, au nord de Vice City, autour du lac Leonida : Belville, Waning Sands.",
    "confidence": "medium"
   },
   {
    "id": "county-lummox",
    "name": "Lummox County",
    "type": "region",
    "x": 48,
    "y": 11,
    "polygon": null,
    "description": "Comté du nord : Mount Kalaga, Grayson, Bonanza, Millport et les îles au large.",
    "confidence": "medium"
   },
   {
    "id": "downtown",
    "name": "Downtown",
    "type": "district",
    "x": 69,
    "y": 53,
    "polygon": null,
    "description": "Centre d'affaires vertical au bord de la baie.",
    "confidence": "high"
   },
   {
    "id": "little-cuba",
    "name": "Little Cuba",
    "type": "district",
    "x": 64,
    "y": 52,
    "polygon": null,
    "description": "Quartier cubain, juste à l'ouest de Downtown.",
    "confidence": "high"
   },
   {
    "id": "rockridge",
    "name": "Rockridge",
    "type": "district",
    "x": 63.5,
    "y": 47.5,
    "polygon": null,
    "description": "Nord-ouest du centre ; hôpital de Vice City et stade Fleeca Field.",
    "confidence": "medium"
   },
   {
    "id": "crosstown",
    "name": "Crosstown",
    "type": "district",
    "x": 68,
    "y": 47.5,
    "polygon": null,
    "description": "Entre Downtown et La Perle ; fourrière, clubs.",
    "confidence": "medium"
   },
   {
    "id": "bayside",
    "name": "Bayside",
    "type": "district",
    "x": 71.5,
    "y": 45.5,
    "polygon": null,
    "description": "Front de baie au nord de Downtown ; appartement du chapitre 3.",
    "confidence": "medium"
   },
   {
    "id": "la-perle",
    "name": "La Perle",
    "type": "district",
    "x": 67,
    "y": 44,
    "polygon": null,
    "description": "Quartier nord, voisin de Stockyard et Bayside.",
    "confidence": "medium"
   },
   {
    "id": "stockyard",
    "name": "Stockyard",
    "type": "district",
    "x": 71,
    "y": 42.5,
    "polygon": null,
    "description": "Quartier d'entrepôts et de street-art au nord (type Wynwood).",
    "confidence": "medium"
   },
   {
    "id": "decor-district",
    "name": "Decor District",
    "type": "district",
    "x": 71.5,
    "y": 40.5,
    "polygon": null,
    "description": "Boutiques de luxe à l'extrémité nord de la ville.",
    "confidence": "medium"
   },
   {
    "id": "balsero",
    "name": "Balsero",
    "type": "district",
    "x": 56,
    "y": 48.5,
    "polygon": null,
    "description": "Ouest de la ville ; marché aux puces Tisha-Wocka en lisière.",
    "confidence": "medium"
   },
   {
    "id": "salton",
    "name": "Salton",
    "type": "district",
    "x": 60,
    "y": 54,
    "polygon": null,
    "description": "Entre l'aéroport et le centre.",
    "confidence": "medium"
   },
   {
    "id": "tequesta",
    "name": "Tequesta",
    "type": "district",
    "x": 66,
    "y": 58.5,
    "polygon": null,
    "description": "Quartier financier au sud de Downtown.",
    "confidence": "medium"
   },
   {
    "id": "tequesta-retreat",
    "name": "Tequesta Retreat",
    "type": "district",
    "x": 73.5,
    "y": 57.5,
    "polygon": null,
    "description": "Pointe résidentielle de luxe (Pegassi Residences).",
    "confidence": "medium"
   },
   {
    "id": "peacock-bay",
    "name": "Peacock Bay",
    "type": "district",
    "x": 64,
    "y": 62.5,
    "polygon": null,
    "description": "Quartier chic du sud, marina.",
    "confidence": "medium"
   },
   {
    "id": "southside",
    "name": "Southside",
    "type": "district",
    "x": 59.5,
    "y": 64,
    "polygon": null,
    "description": "Sud de la ville ; fief des PTT Youngin$.",
    "confidence": "medium"
   },
   {
    "id": "shoreline",
    "name": "Shoreline",
    "type": "district",
    "x": 73,
    "y": 52.5,
    "polygon": null,
    "description": "Promenade et quais de Downtown, grande roue Dock Ring.",
    "confidence": "medium"
   },
   {
    "id": "port-vice-city",
    "name": "Port Vice City",
    "type": "district",
    "x": 80.6,
    "y": 54.9,
    "polygon": null,
    "description": "Port de croisière et de conteneurs sur une île à l'est de Downtown.",
    "confidence": "medium"
   },
   {
    "id": "vcia",
    "name": "Vice City International Airport",
    "type": "landmark",
    "x": 56,
    "y": 56.5,
    "polygon": null,
    "description": "Aéroport international au sud-ouest de la ville (zone réglementée).",
    "confidence": "high"
   },
   {
    "id": "ocean-beach",
    "name": "Ocean Beach",
    "type": "district",
    "x": 88.5,
    "y": 49,
    "polygon": null,
    "description": "Sud de Vice Beach : hôtels Art déco, Shore Drive, plage.",
    "confidence": "high"
   },
   {
    "id": "washington-beach",
    "name": "Washington Beach",
    "type": "district",
    "x": 89.5,
    "y": 43.5,
    "polygon": null,
    "description": "Juste au nord d'Ocean Beach ; hôtel Y Vice City.",
    "confidence": "medium"
   },
   {
    "id": "washington-island",
    "name": "Washington Island / Bay Harbor",
    "type": "district",
    "x": 86,
    "y": 40.5,
    "polygon": null,
    "description": "Nord de Vice Beach côté baie ; Bay Harbor est le quartier du garage Bonita Court.",
    "confidence": "low"
   },
   {
    "id": "starfish-island",
    "name": "Starfish Island",
    "type": "landmark",
    "x": 79.5,
    "y": 51,
    "polygon": null,
    "description": "Île résidentielle fermée dans la baie, reliée par le Star Island Bridge.",
    "confidence": "medium"
   },
   {
    "id": "waxman-island",
    "name": "Waxman Island",
    "type": "landmark",
    "x": 76.5,
    "y": 51,
    "polygon": null,
    "description": "Île de la baie entre Downtown et Starfish Island ; terminal du ferry.",
    "confidence": "medium"
   },
   {
    "id": "vespucci-island",
    "name": "Vespucci Island",
    "type": "landmark",
    "x": 78,
    "y": 46,
    "polygon": null,
    "description": "Île de la baie avec le Vespucci Mansion.",
    "confidence": "medium"
   },
   {
    "id": "rialto-islands",
    "name": "Rialto Islands",
    "type": "landmark",
    "x": 81,
    "y": 46,
    "polygon": null,
    "description": "Îles-ponts entre la ville et Vice Beach.",
    "confidence": "low"
   },
   {
    "id": "dalton-island",
    "name": "Dalton Island",
    "type": "landmark",
    "x": 88.5,
    "y": 58.5,
    "polygon": null,
    "description": "Île huppée au sud de Vice Beach, accessible en ferry.",
    "confidence": "medium"
   },
   {
    "id": "leaf-links",
    "name": "Leaf Links",
    "type": "landmark",
    "x": 79,
    "y": 39.5,
    "polygon": null,
    "description": "Île-golf dans le nord de la baie.",
    "confidence": "medium"
   },
   {
    "id": "catalan-key",
    "name": "Catalan Key",
    "type": "landmark",
    "x": 71,
    "y": 64,
    "polygon": null,
    "description": "Île au sud de Downtown ; stade Courtland Park, phare à la pointe sud.",
    "confidence": "medium"
   },
   {
    "id": "gloriana-key",
    "name": "Gloriana Key",
    "type": "landmark",
    "x": 77.5,
    "y": 62.5,
    "polygon": null,
    "description": "Île voisine à l'est ; Oceanarium, Aqua Stadium, marina.",
    "confidence": "medium"
   },
   {
    "id": "hamlet",
    "name": "Hamlet",
    "type": "city",
    "x": 53,
    "y": 71,
    "polygon": null,
    "description": "Dernière vraie ville avant le marais, au sud-ouest de Vice City ; pénitencier juste au nord.",
    "confidence": "high"
   },
   {
    "id": "watson-bay",
    "name": "Watson Bay",
    "type": "city",
    "x": 33,
    "y": 70.5,
    "polygon": null,
    "description": "Petite ville côtière du sud-ouest, au bord de Leonida Bay.",
    "confidence": "high"
   },
   {
    "id": "key-lento",
    "name": "Key Lento",
    "type": "city",
    "x": 54,
    "y": 84,
    "polygon": [
     [
      56,
      80
     ],
     [
      59,
      82
     ],
     [
      55,
      87
     ],
     [
      47,
      90
     ],
     [
      46,
      88
     ],
     [
      52,
      84
     ]
    ],
    "description": "Première grande île des Keys ; maison de Jason et chantier de Brian.",
    "confidence": "high"
   },
   {
    "id": "maroon-key",
    "name": "Maroon Key",
    "type": "landmark",
    "x": 37.5,
    "y": 90.5,
    "polygon": null,
    "description": "Île intermédiaire après le Seven Mile Bridge.",
    "confidence": "medium"
   },
   {
    "id": "permit-keys",
    "name": "Permit Keys",
    "type": "landmark",
    "x": 27,
    "y": 91,
    "polygon": null,
    "description": "Îlots reliés par le Permit Causeway et le Saltrock Bridge.",
    "confidence": "low"
   },
   {
    "id": "southwind",
    "name": "Southwind",
    "type": "city",
    "x": 21.5,
    "y": 88,
    "polygon": null,
    "description": "Bourg du bout de la Route 1A, sur Goose Key.",
    "confidence": "medium"
   },
   {
    "id": "goose-key",
    "name": "Goose Key",
    "type": "landmark",
    "x": 17,
    "y": 88,
    "polygon": null,
    "description": "Île de la base aéronavale Mile Zero Air Station.",
    "confidence": "high"
   },
   {
    "id": "riquezas-keys",
    "name": "Riquezas Keys",
    "type": "landmark",
    "x": 7.5,
    "y": 85.5,
    "polygon": null,
    "description": "Dernières îles à l'ouest, avec un radôme.",
    "confidence": "medium"
   },
   {
    "id": "port-gellhorn-town",
    "name": "Port Gellhorn (ville)",
    "type": "city",
    "x": 20.5,
    "y": 32,
    "polygon": null,
    "description": "Front de mer, motels, gare, fête foraine.",
    "confidence": "high"
   },
   {
    "id": "draper-island",
    "name": "Draper Island",
    "type": "landmark",
    "x": 12.5,
    "y": 25,
    "polygon": null,
    "description": "Île au nord-ouest de Port Gellhorn (gare, base NOOSE), reliée par le Bocamar Bridge.",
    "confidence": "medium"
   },
   {
    "id": "wild-hog-point",
    "name": "Wild Hog Point",
    "type": "landmark",
    "x": 12.5,
    "y": 34.5,
    "polygon": null,
    "description": "Pointe à l'ouest de Port Gellhorn : aérodrome et base radar.",
    "confidence": "medium"
   },
   {
    "id": "capri",
    "name": "Capri",
    "type": "city",
    "x": 17.5,
    "y": 51,
    "polygon": null,
    "description": "Ville aisée de la côte ouest, au sud de Port Gellhorn.",
    "confidence": "high"
   },
   {
    "id": "belpoint",
    "name": "Belpoint",
    "type": "landmark",
    "x": 8.5,
    "y": 55.5,
    "polygon": null,
    "description": "Pointe sud-ouest avec phare, face au Capri Sound.",
    "confidence": "medium"
   },
   {
    "id": "bobcat-key",
    "name": "Bobcat Key",
    "type": "landmark",
    "x": 20.5,
    "y": 65,
    "polygon": null,
    "description": "Presqu'île/île sauvage entre Capri et Watson Bay.",
    "confidence": "medium"
   },
   {
    "id": "ambrosia-town",
    "name": "Ambrosia (ville)",
    "type": "city",
    "x": 50.5,
    "y": 28.5,
    "polygon": null,
    "description": "Ville-usine au sud-ouest du lac.",
    "confidence": "high"
   },
   {
    "id": "belville",
    "name": "Belville",
    "type": "city",
    "x": 63,
    "y": 37,
    "polygon": null,
    "description": "Ville de banlieue au nord-ouest de Vice City, au sud du lac.",
    "confidence": "high"
   },
   {
    "id": "waning-sands",
    "name": "Waning Sands",
    "type": "city",
    "x": 72,
    "y": 30.5,
    "polygon": null,
    "description": "Ville côtière de l'est avec l'Evergreen Mall ; Sundown juste à l'ouest.",
    "confidence": "high"
   },
   {
    "id": "millport",
    "name": "Millport",
    "type": "city",
    "x": 64.5,
    "y": 17,
    "polygon": null,
    "description": "Port du nord-est, au pied des montagnes.",
    "confidence": "high"
   },
   {
    "id": "grayson",
    "name": "Grayson",
    "type": "city",
    "x": 27.5,
    "y": 15.5,
    "polygon": null,
    "description": "Village du nord-ouest (gare, canyon rouge).",
    "confidence": "medium"
   },
   {
    "id": "redhill",
    "name": "Redhill",
    "type": "city",
    "x": 42,
    "y": 12.3,
    "polygon": null,
    "description": "Hameau ferroviaire près de la papeterie Lawton.",
    "confidence": "medium"
   },
   {
    "id": "moreau",
    "name": "Moreau",
    "type": "city",
    "x": 45,
    "y": 8.5,
    "polygon": null,
    "description": "Village minier du nord.",
    "confidence": "medium"
   },
   {
    "id": "bonanza",
    "name": "Bonanza",
    "type": "city",
    "x": 40.5,
    "y": 6.5,
    "polygon": null,
    "description": "Village de la côte nord (statue Bonanza Giant).",
    "confidence": "medium"
   },
   {
    "id": "emerald-springs",
    "name": "Emerald Springs",
    "type": "city",
    "x": 43.5,
    "y": 39,
    "polygon": null,
    "description": "Carrefour rural au centre de l'État.",
    "confidence": "medium"
   },
   {
    "id": "frogswater",
    "name": "Frogswater",
    "type": "city",
    "x": 45,
    "y": 25,
    "polygon": null,
    "description": "Lieu-dit à l'ouest d'Ambrosia, près du Thrillbilly Mud Club.",
    "confidence": "low"
   },
   {
    "id": "pelican-valley",
    "name": "Pelican Valley",
    "type": "landmark",
    "x": 45,
    "y": 79,
    "polygon": null,
    "description": "Secteur sauvage de la côte sud des Grassrivers.",
    "confidence": "medium"
   },
   {
    "id": "big-pine",
    "name": "Big Pine",
    "type": "landmark",
    "x": 32.7,
    "y": 62,
    "polygon": null,
    "description": "Pinède au nord de Watson Bay.",
    "confidence": "medium"
   },
   {
    "id": "lake-leonida",
    "name": "Lake Leonida",
    "type": "water",
    "x": 57.5,
    "y": 26.5,
    "polygon": [
     [
      53,
      23
     ],
     [
      58,
      22
     ],
     [
      62.5,
      25
     ],
     [
      62,
      29
     ],
     [
      56,
      30.5
     ],
     [
      53,
      28
     ]
    ],
    "description": "Grand lac intérieur entouré d'écluses, entre Ambrosia (sud-ouest) et Mount Kalaga (nord).",
    "confidence": "medium"
   },
   {
    "id": "lake-tallaloko",
    "name": "Lake Tallaloko",
    "type": "water",
    "x": 58,
    "y": 13.8,
    "polygon": null,
    "description": "Petit lac de montagne au nord-est du parc.",
    "confidence": "medium"
   },
   {
    "id": "lake-bonner",
    "name": "Lake Bonner",
    "type": "water",
    "x": 74,
    "y": 34,
    "polygon": null,
    "description": "Lac en chantier au sud de Waning Sands.",
    "confidence": "medium"
   },
   {
    "id": "three-toe-lake",
    "name": "Three Toe Lake",
    "type": "water",
    "x": 48,
    "y": 56,
    "polygon": null,
    "description": "Lac à l'ouest de l'aéroport, près du panneau géant Vice City.",
    "confidence": "low"
   },
   {
    "id": "cottonmouth-lake",
    "name": "Cottonmouth Lake",
    "type": "water",
    "x": 42,
    "y": 80,
    "polygon": null,
    "description": "Plan d'eau des Grassrivers sud (caravane avec coffre).",
    "confidence": "medium"
   },
   {
    "id": "buckskin-swamp",
    "name": "Buckskin Swamp",
    "type": "water",
    "x": 40,
    "y": 46,
    "polygon": null,
    "description": "Marais du centre-ouest, entre la prison d'État et Vice City.",
    "confidence": "medium"
   },
   {
    "id": "leonida-bay",
    "name": "Leonida Bay",
    "type": "water",
    "x": 26,
    "y": 74,
    "polygon": null,
    "description": "Baie au sud-ouest, devant Watson Bay.",
    "confidence": "low"
   },
   {
    "id": "gambit-bay",
    "name": "Gambit Bay",
    "type": "water",
    "x": 33,
    "y": 76,
    "polygon": null,
    "description": "Baie citée sur la carte dans le sud-ouest ; position exacte non confirmée.",
    "confidence": "low"
   },
   {
    "id": "capri-sound",
    "name": "Capri Sound / Belpoint Strait",
    "type": "water",
    "x": 10.5,
    "y": 56,
    "polygon": null,
    "description": "Bras de mer devant Capri et Belpoint (épaves de Kenton).",
    "confidence": "medium"
   },
   {
    "id": "borrachero-sound",
    "name": "Borrachero Sound",
    "type": "water",
    "x": 14,
    "y": 44,
    "polygon": null,
    "description": "Bras de mer entre Port Gellhorn et Capri.",
    "confidence": "low"
   },
   {
    "id": "gulf",
    "name": "Gulf of Leonida",
    "type": "water",
    "x": 3,
    "y": 40,
    "polygon": null,
    "description": "Mer à l'ouest.",
    "confidence": "high"
   },
   {
    "id": "atlantic",
    "name": "Atlantic Ocean",
    "type": "water",
    "x": 96,
    "y": 30,
    "polygon": null,
    "description": "Océan à l'est.",
    "confidence": "high"
   },
   {
    "id": "straits",
    "name": "Leonida Straits",
    "type": "water",
    "x": 60,
    "y": 95,
    "polygon": null,
    "description": "Mer au sud des Keys.",
    "confidence": "medium"
   },
   {
    "id": "manifest-canyon",
    "name": "Manifest Canyon",
    "type": "landmark",
    "x": 30,
    "y": 24.5,
    "polygon": null,
    "description": "Canyon de roches rouges au nord-est de Port Gellhorn (Providence Canyon juste au nord).",
    "confidence": "medium"
   },
   {
    "id": "macalister-mine",
    "name": "MacAlister Gold Mine",
    "type": "landmark",
    "x": 44,
    "y": 10,
    "polygon": null,
    "description": "Ancienne mine d'or au nord du parc.",
    "confidence": "medium"
   },
   {
    "id": "breakwater-quarry",
    "name": "Breakwater Quarry",
    "type": "landmark",
    "x": 38,
    "y": 58.5,
    "polygon": null,
    "description": "Grande carrière (Goliath Global) au sud-ouest du centre.",
    "confidence": "medium"
   },
   {
    "id": "zephyr-islands",
    "name": "Zephyr Islands",
    "type": "landmark",
    "x": 20,
    "y": 19,
    "polygon": null,
    "description": "Îlots au large de la côte nord-ouest.",
    "confidence": "low"
   },
   {
    "id": "hyde-island",
    "name": "Hyde Island",
    "type": "landmark",
    "x": 53,
    "y": 5.5,
    "polygon": null,
    "description": "Île au large de la côte nord.",
    "confidence": "low"
   },
   {
    "id": "little-hardin",
    "name": "Little Hardin Island",
    "type": "landmark",
    "x": 79,
    "y": 18.7,
    "polygon": null,
    "description": "Îlot de la côte nord-est, près du phare St. Lucia.",
    "confidence": "medium"
   },
   {
    "id": "trash-island",
    "name": "Trash Island",
    "type": "landmark",
    "x": 7.7,
    "y": 28.8,
    "polygon": null,
    "description": "Île-dépotoir au large de Port Gellhorn.",
    "confidence": "medium"
   },
   {
    "id": "sandbars",
    "name": "Sandbars",
    "type": "landmark",
    "x": 2.5,
    "y": 46.5,
    "polygon": null,
    "description": "Bancs de sable loin à l'ouest (point de méditation).",
    "confidence": "low"
   }
  ],
  "roads": [
   {
    "name": "Route 1A (Hamlet - Keys - Southwind)",
    "points": [
     [
      54,
      72
     ],
     [
      55,
      79
     ],
     [
      55,
      83
     ],
     [
      50,
      88
     ],
     [
      43,
      91
     ],
     [
      37,
      90.5
     ],
     [
      33,
      92
     ],
     [
      26,
      91.5
     ],
     [
      21.5,
      88
     ],
     [
      17,
      88
     ]
    ],
    "confidence": "medium"
   },
   {
    "name": "Interstate 404 (Port Gellhorn - Capri - VCIA)",
    "points": [
     [
      21.6,
      32.6
     ],
     [
      22,
      40
     ],
     [
      21.5,
      50
     ],
     [
      21,
      54.5
     ],
     [
      33,
      52
     ],
     [
      45,
      51
     ],
     [
      52,
      50
     ],
     [
      58,
      53
     ],
     [
      66,
      54
     ]
    ],
    "confidence": "low"
   },
   {
    "name": "Interstate 97 (Vice City - nord)",
    "points": [
     [
      68,
      52
     ],
     [
      69.2,
      40.8
     ],
     [
      68,
      33
     ],
     [
      65,
      23
     ],
     [
      62,
      16
     ]
    ],
    "confidence": "low"
   },
   {
    "name": "US Route 35 (nord - Ambrosia - Hamlet)",
    "points": [
     [
      50,
      12
     ],
     [
      51,
      22
     ],
     [
      50.5,
      29
     ],
     [
      47,
      37
     ],
     [
      46,
      48
     ],
     [
      48,
      60
     ],
     [
      52,
      70
     ]
    ],
    "confidence": "low"
   },
   {
    "name": "Route 628 (Port Gellhorn - Starlet Motel - intérieur)",
    "points": [
     [
      21,
      33
     ],
     [
      30.7,
      33
     ],
     [
      40,
      30
     ],
     [
      50,
      29
     ]
    ],
    "confidence": "low"
   },
   {
    "name": "US Route 82 (Watson Bay - Vice City)",
    "points": [
     [
      33,
      71
     ],
     [
      37.8,
      63.6
     ],
     [
      48,
      62
     ],
     [
      58,
      62
     ]
    ],
    "confidence": "low"
   },
   {
    "name": "Macalister Causeway (Downtown - Vice Beach)",
    "points": [
     [
      73.6,
      49.6
     ],
     [
      79,
      48
     ],
     [
      85,
      46
     ]
    ],
    "confidence": "medium"
   },
   {
    "name": "Star Island Bridge (Waxman Island - Starfish Island)",
    "points": [
     [
      76.5,
      51
     ],
     [
      79.3,
      51.5
     ]
    ],
    "confidence": "medium"
   },
   {
    "name": "Atlantic Causeway (nord de la baie)",
    "points": [
     [
      74,
      37
     ],
     [
      76.8,
      35.9
     ],
     [
      84,
      36.5
     ]
    ],
    "confidence": "medium"
   },
   {
    "name": "Bocamar Bridge (Port Gellhorn - Draper Island)",
    "points": [
     [
      20,
      28.5
     ],
     [
      18.6,
      27.3
     ],
     [
      14,
      25.5
     ]
    ],
    "confidence": "medium"
   },
   {
    "name": "Lento Causeway",
    "points": [
     [
      54.5,
      74
     ],
     [
      54.9,
      78.7
     ],
     [
      55.5,
      81
     ]
    ],
    "confidence": "medium"
   },
   {
    "name": "Seven Mile Bridge / Keylime Causeway",
    "points": [
     [
      46.5,
      89.5
     ],
     [
      43.2,
      91.3
     ],
     [
      38,
      90.5
     ]
    ],
    "confidence": "medium"
   },
   {
    "name": "Saltrock Bridge / Permit Causeway",
    "points": [
     [
      32,
      93
     ],
     [
      28.5,
      92.5
     ],
     [
      24,
      91
     ],
     [
      22,
      89
     ]
    ],
    "confidence": "medium"
   },
   {
    "name": "Voie ferrée (boucle de l'État)",
    "points": [
     [
      61.4,
      53.7
     ],
     [
      54,
      44.3
     ],
     [
      70.7,
      35.8
     ],
     [
      73.6,
      30.8
     ],
     [
      67.7,
      18.2
     ],
     [
      42.1,
      12.3
     ],
     [
      28.8,
      15.1
     ],
     [
      13.9,
      25.6
     ],
     [
      19.6,
      32.6
     ],
     [
      20.3,
      49.7
     ]
    ],
    "confidence": "low"
   }
  ],
  "rivers": [
   {
    "name": "Saputka River (lac Leonida - golfe)",
    "points": [
     [
      52.5,
      26
     ],
     [
      43.7,
      24.2
     ],
     [
      32.5,
      27.4
     ],
     [
      25.4,
      25.6
     ],
     [
      22,
      25
     ]
    ]
   },
   {
    "name": "Kalaga River",
    "points": [
     [
      51.2,
      13.7
     ],
     [
      51.5,
      20.2
     ],
     [
      53,
      23.3
     ]
    ]
   },
   {
    "name": "Kelly River",
    "points": [
     [
      30.8,
      28.7
     ],
     [
      36.7,
      32.1
     ],
     [
      44.9,
      34.9
     ],
     [
      48.3,
      36.1
     ]
    ]
   },
   {
    "name": "Macalister River",
    "points": [
     [
      53.6,
      11.1
     ],
     [
      57.3,
      9.9
     ]
    ]
   },
   {
    "name": "Leith River",
    "points": [
     [
      73.9,
      24.4
     ],
     [
      75.6,
      29.1
     ],
     [
      76.3,
      30.1
     ]
    ]
   },
   {
    "name": "Belville Canal",
    "points": [
     [
      56,
      30.5
     ],
     [
      56.1,
      36.4
     ],
     [
      67.1,
      40.8
     ]
    ]
   }
  ],
  "sources": [
   "https://gta6-maps.net/",
   "https://allthings.how/gta-6-map-leonida-official/",
   "https://gta6streets.com/",
   "https://gtamapped.com/",
   "https://www.gtasixmap.com/guides/gta-6-map-regions",
   "https://leonidametro.com/",
   "https://leonidainteractive.com/wiki/locations/vice-city-districts/"
  ],
  "islands": [
   [
    [
     6,
     84
    ],
    [
     22,
     85
    ],
    [
     45,
     87
    ],
    [
     55,
     79
    ],
    [
     60,
     82
    ],
    [
     56,
     88
    ],
    [
     45,
     93
    ],
    [
     30,
     95
    ],
    [
     7,
     89
    ]
   ],
   [
    [
     84,
     36
    ],
    [
     88,
     36
    ],
    [
     91,
     43
    ],
    [
     92,
     50
    ],
    [
     89,
     55
    ],
    [
     85,
     54
    ],
    [
     84,
     46
    ]
   ]
  ]
 },
 "places": [
  {
   "name": "Jason's House",
   "category": "safehouse",
   "region": "Leonida Keys (Key Lento)",
   "x": 54.5,
   "y": 83.1,
   "description": "Maison sur pilotis de Jason, planque du chapitre 1 : garde-robe, cache d'argent sous le plancher, sac de frappe, ponton de pêche.",
   "tip": "Rangez votre liquide sous le plancher avant les missions risquées tant que BuckMe n'est pas ouvert.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/",
    "https://timesaver.gg/blog/gta-6-safehouses"
   ]
  },
  {
   "name": "Starlet Motel",
   "category": "safehouse",
   "region": "Port Gellhorn (Kelly County)",
   "x": 29.9,
   "y": 33.4,
   "description": "Motel sur la Route 628, à l'est de la ville : planque de Jason et Lucia au chapitre 2.",
   "tip": "L'enseigne du motel est visible de loin ; le garage Mitchell Auto Center est à côté.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/",
    "https://gta6streets.com/"
   ]
  },
  {
   "name": "Bayside Apartments, 201",
   "category": "safehouse",
   "region": "Vice City (Bayside)",
   "x": 69.9,
   "y": 45.8,
   "description": "Appartement du chapitre 3, sur Catalan Boulevard, dans un immeuble appartenant à Boobie.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Y Hotel, Room 701",
   "category": "safehouse",
   "region": "Vice Beach (Washington Beach)",
   "x": 90.0,
   "y": 43.7,
   "description": "Suite d'hôtel du chapitre 4 ; salle de sport et location de véhicules sur place.",
   "tip": "L'abonnement au Y Hotel Fitness Club se paie une seule fois (environ 1 200 $).",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Pegassi Residences",
   "category": "safehouse",
   "region": "Vice City (Tequesta Retreat)",
   "x": 73.6,
   "y": 57.6,
   "description": "Résidence de luxe obtenue au chapitre 5, avec un garage de 3 places. Certains guides la comptent comme garage plutôt que planque.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/",
    "https://timesaver.gg/blog/gta-6-safehouses"
   ]
  },
  {
   "name": "Mitchell Auto Center",
   "category": "safehouse",
   "region": "Kelly County, est de Port Gellhorn",
   "x": 29.1,
   "y": 32.6,
   "description": "Garage 1 place à acheter (4 000 $) via l'appli Vice City Real Estate.",
   "tip": "L'appli se débloque après la mission Daily Driver (chapitre 2). Les prix varient légèrement selon les guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Persistence Road Garage",
   "category": "safehouse",
   "region": "Belville",
   "x": 59.8,
   "y": 37.9,
   "description": "Garage 1 place à acheter (7 600 $) via l'appli Vice City Real Estate.",
   "tip": "L'appli se débloque après la mission Daily Driver (chapitre 2). Les prix varient légèrement selon les guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "7th Avenue Garage",
   "category": "safehouse",
   "region": "Vice City, est de VCIA",
   "x": 62.3,
   "y": 56.3,
   "description": "Garage 1 place à acheter (12 000 $) via l'appli Vice City Real Estate.",
   "tip": "L'appli se débloque après la mission Daily Driver (chapitre 2). Les prix varient légèrement selon les guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Store n' Bolt",
   "category": "safehouse",
   "region": "Ambrosia nord",
   "x": 49.9,
   "y": 29.2,
   "description": "Garage 1 place à acheter (16 800 $) via l'appli Vice City Real Estate.",
   "tip": "L'appli se débloque après la mission Daily Driver (chapitre 2). Les prix varient légèrement selon les guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Wyatt Motors",
   "category": "safehouse",
   "region": "Ambrosia",
   "x": 51.8,
   "y": 30.2,
   "description": "Garage 1 place à acheter (21 600 $) via l'appli Vice City Real Estate.",
   "tip": "L'appli se débloque après la mission Daily Driver (chapitre 2). Les prix varient légèrement selon les guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Vela Rota Drive Garage",
   "category": "safehouse",
   "region": "Capri",
   "x": 17.7,
   "y": 52.4,
   "description": "Garage 1 place à acheter (24 000 $) via l'appli Vice City Real Estate.",
   "tip": "L'appli se débloque après la mission Daily Driver (chapitre 2). Les prix varient légèrement selon les guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Bonita Court Garage",
   "category": "safehouse",
   "region": "Vice Beach (Bay Harbor, Washington Island)",
   "x": 86.2,
   "y": 41.1,
   "description": "Garage 1 place à acheter (34 000 $) via l'appli Vice City Real Estate.",
   "tip": "L'appli se débloque après la mission Daily Driver (chapitre 2). Les prix varient légèrement selon les guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Atlantic Court Garage",
   "category": "safehouse",
   "region": "Vice Beach (Ocean Beach)",
   "x": 88.8,
   "y": 46.9,
   "description": "Garage 1 place à acheter (40 000 $) via l'appli Vice City Real Estate.",
   "tip": "L'appli se débloque après la mission Daily Driver (chapitre 2). Les prix varient légèrement selon les guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Port Gellhorn Station Garage",
   "category": "safehouse",
   "region": "Port Gellhorn",
   "x": 19.4,
   "y": 32.3,
   "description": "Garage gratuit offert par l'histoire (mission Daily Driver, chapitre 2), près de la gare.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Thompson Court Garage",
   "category": "safehouse",
   "region": "Vice Beach (Ocean Beach)",
   "x": 87.4,
   "y": 50.0,
   "description": "Garage 2 places gratuit, débloqué par la mission Company Cars (chapitre 4).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "NE 15th Street Garage",
   "category": "safehouse",
   "region": "Vice City (Stockyard)",
   "x": 71.0,
   "y": 43.0,
   "description": "Garage 2 places gratuit, débloqué au chapitre 5 (Operation Savage Glory).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Paradise Garage",
   "category": "safehouse",
   "region": "Watson Bay / Grassrivers",
   "x": 40.6,
   "y": 67.6,
   "description": "Garage réservé à l'Ultimate Edition.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/",
    "https://gta6streets.com/"
   ]
  },
  {
   "name": "Shore Court Garage",
   "category": "safehouse",
   "region": "Vice Beach (Ocean Beach)",
   "x": 89.9,
   "y": 47.7,
   "description": "Garage bonus de précommande (Vintage Vice City Pack).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Phil's Ammu-Nation",
   "category": "shop-weapons",
   "region": "Vice-Dale sud (près de Southside)",
   "x": 58.9,
   "y": 66.1,
   "description": "Armurerie au stock le plus large (LMG, snipers, lance-grenades, lance-roquettes) et deux armes exclusives : Star Spangled 556 et Honky Tonk Mustang .357.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Pawn & Gun",
   "category": "shop-weapons",
   "region": "Port Gellhorn",
   "x": 21.7,
   "y": 33.9,
   "description": "Armurerie de Port Gellhorn ; seule boutique à vendre le fusil à pompe Basher Gorse 425.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Chuck's Tackle & Shot",
   "category": "shop-weapons",
   "region": "Key Lento",
   "x": 56.3,
   "y": 83.1,
   "description": "Armes et matériel de pêche, tout près de la maison de Jason : première armurerie utile du jeu.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Barrage Gun Supply",
   "category": "shop-weapons",
   "region": "Southwind (Keys)",
   "x": 21.1,
   "y": 87.6,
   "description": "Armurerie du bout des Keys.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Guns Aplenty!",
   "category": "shop-weapons",
   "region": "Watson Bay",
   "x": 34.1,
   "y": 71.1,
   "description": "Armurerie de Watson Bay.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Hamlet Traders",
   "category": "shop-weapons",
   "region": "Hamlet",
   "x": 52.7,
   "y": 69.3,
   "description": "Armurerie du nord de Hamlet (Big Shots est aussi en ville).",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Tequesta Guns & Ammo",
   "category": "shop-weapons",
   "region": "Vice City (Tequesta)",
   "x": 64.1,
   "y": 59.1,
   "description": "Armurerie du quartier financier.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Prestige Firearms",
   "category": "shop-weapons",
   "region": "Vice Beach (Ocean Beach)",
   "x": 87.6,
   "y": 44.9,
   "description": "Seule armurerie de l'île-barrière.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Biff's Gun Supply",
   "category": "shop-weapons",
   "region": "Ambrosia",
   "x": 46.8,
   "y": 29.0,
   "description": "Armurerie à l'ouest d'Ambrosia.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Tactical Outlet Guns",
   "category": "shop-weapons",
   "region": "Belville",
   "x": 57.3,
   "y": 36.9,
   "description": "Armurerie de Belville.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Woodhatch",
   "category": "shop-weapons",
   "region": "Capri",
   "x": 18.3,
   "y": 53.0,
   "description": "Armurerie de Capri ; arme unique Woodhatch Longshot à proximité.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Redshaw's Gas & General Store",
   "category": "shop-weapons",
   "region": "Lummox County",
   "x": 47.8,
   "y": 14.0,
   "description": "Station-épicerie qui vend aussi des armes, seul point de ravitaillement du parc.",
   "tip": "Les gilets pare-balles s'achètent en armurerie (à partir d'environ 250 $) et doivent être équipés manuellement.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Stock 305",
   "category": "shop-clothes",
   "region": "Vice City (Stockyard)",
   "x": 71.1,
   "y": 42.7,
   "description": "Streetwear d'artistes ; boutique ouverte uniquement avec l'Ultimate Edition.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Slinger - Downtown",
   "category": "shop-clothes",
   "region": "Vice City (Downtown)",
   "x": 68,
   "y": 54,
   "description": "Chaîne de prêt-à-porter présente dans plusieurs quartiers (Southside, Peacock Bay, Tequesta, Decor District, Ocean Beach).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Ferruccio Tucci - Ocean Beach",
   "category": "shop-clothes",
   "region": "Vice Beach",
   "x": 89,
   "y": 49,
   "description": "Luxe italien ; autres boutiques à Capri, Decor District et Waning Sands.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Nola - Capri",
   "category": "shop-clothes",
   "region": "Capri",
   "x": 17.3,
   "y": 51,
   "description": "Boutique haut de gamme du centre de Capri.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Evergreen Mall (Mid, This / That, Alpha Sports)",
   "category": "shop-clothes",
   "region": "Waning Sands",
   "x": 72,
   "y": 31,
   "description": "Centre commercial avec plusieurs enseignes de vêtements et bijouteries.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Hamlet Thrift",
   "category": "shop-clothes",
   "region": "Hamlet",
   "x": 52.4,
   "y": 72.3,
   "description": "Friperie bon marché, pratique en début de partie.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Key Lento Kahuna",
   "category": "shop-clothes",
   "region": "Key Lento",
   "x": 56,
   "y": 84.4,
   "description": "Boutique de plage des Keys.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Kurt's Barber Shop",
   "category": "shop-clothes",
   "region": "Hamlet (Route 61)",
   "x": 52.7,
   "y": 72.1,
   "description": "Barbier aux coupes créatives ; pas de maquillage ni d'ongles.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Sara's Unisex Salon",
   "category": "shop-clothes",
   "region": "Hamlet",
   "x": 52.8,
   "y": 71.4,
   "description": "Salon complet (coiffure, barbe, maquillage, ongles) réservé à l'Ultimate Edition.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Electric Fang Tattoo",
   "category": "shop-clothes",
   "region": "Vice City (Stockyard)",
   "x": 70.7,
   "y": 42.3,
   "description": "Salon de tatouage Ultimate Edition : plus de 50 motifs exclusifs.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "The Inked Mermaid",
   "category": "shop-clothes",
   "region": "Key Lento",
   "x": 56,
   "y": 83,
   "description": "Tatoueur des Keys.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Dominion Ink",
   "category": "shop-clothes",
   "region": "Vice City (Downtown)",
   "x": 67,
   "y": 54,
   "description": "Tatoueur du centre-ville.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Euroform Automotive",
   "category": "shop-mods",
   "region": "Vice City (Little Cuba)",
   "x": 64.3,
   "y": 53.2,
   "description": "Préparateur spécialisé voitures de luxe : kits Pro Builds, peintures et pièces exclusives.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Wasteland Off-Road",
   "category": "shop-mods",
   "region": "Port Gellhorn",
   "x": 22.2,
   "y": 29.1,
   "description": "Atelier tout-terrain du nord de Port Gellhorn.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Stockyard Speedshop",
   "category": "shop-mods",
   "region": "Vice City (Stockyard)",
   "x": 71.8,
   "y": 41.7,
   "description": "Atelier de tuning, avec location de véhicules.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Vice Auto Customs",
   "category": "shop-mods",
   "region": "Vice City (Salton/Rockridge)",
   "x": 60.6,
   "y": 50.3,
   "description": "Atelier généraliste de l'ouest de la ville.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Coastal Auto Care",
   "category": "shop-mods",
   "region": "Key Lento (sud-ouest)",
   "x": 48.5,
   "y": 89,
   "description": "Seul atelier des Keys.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Capri Classic",
   "category": "shop-mods",
   "region": "Capri",
   "x": 19.5,
   "y": 53.2,
   "description": "Atelier orienté voitures classiques.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "One-Eyed Willie's Auto Shop",
   "category": "shop-mods",
   "region": "nord du lac Leonida",
   "x": 58.6,
   "y": 21.2,
   "description": "Atelier rural au nord du lac.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Ledford Motorcycle Workshop",
   "category": "shop-mods",
   "region": "Grayson",
   "x": 28.6,
   "y": 14.1,
   "description": "Atelier moto du nord-ouest.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Pay 'n' Spray - Hamlet",
   "category": "shop-mods",
   "region": "Hamlet",
   "x": 49.5,
   "y": 71.5,
   "description": "Peinture express pour perdre un avis de recherche (19 Pay 'n' Spray dans l'État).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Gellhorn International Raceway",
   "category": "activity",
   "region": "Port Gellhorn",
   "x": 18.6,
   "y": 39.6,
   "description": "Circuit au sud de la ville : tour d'initiation, série amateur Keep it PG puis 11 courses, plus épreuves chronométrées (circuit et dragster).",
   "tip": "Une victoire rembourse largement l'inscription et la location.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Thrillbilly Mud Club",
   "category": "activity",
   "region": "Kelly County (Route 32)",
   "x": 40.9,
   "y": 26.2,
   "description": "Club de motocross et de boue : histoire annexe de Billy dès le chapitre 2, huit courses, location de motos.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Ambrosia Raceway Park",
   "category": "activity",
   "region": "Ambrosia",
   "x": 49.4,
   "y": 26.8,
   "description": "Ovale de stock-car : deux courses de démolition et un contre-la-montre.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Boone Speedway",
   "category": "activity",
   "region": "Hamlet (ouest)",
   "x": 48,
   "y": 71.5,
   "description": "Petit ovale avec courses Oval et Figure 8.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Hit 'N' Run VC (courses de rue)",
   "category": "activity",
   "region": "Vice City (Salton)",
   "x": 63,
   "y": 55,
   "description": "Point de départ de plusieurs courses urbaines (Airport Run, Freeway Run, Shoreline).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Leaf Links Golf Club",
   "category": "activity",
   "region": "baie de Vice City",
   "x": 78.5,
   "y": 38.7,
   "description": "Golf privé gardé : il faut déjouer la sécurité pour jouer. Le putting entraîne la Concentration.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Capri Country Club",
   "category": "activity",
   "region": "Capri",
   "x": 14.5,
   "y": 51.7,
   "description": "Parcours de golf de la côte ouest.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Mount Hailes Country Club",
   "category": "activity",
   "region": "nord-est du lac Leonida",
   "x": 64.6,
   "y": 23.3,
   "description": "Golf entre le lac et Millport.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Dino Golf Challenge",
   "category": "activity",
   "region": "Kelly County",
   "x": 36.9,
   "y": 31.3,
   "description": "Mini-golf à thème dinosaures (trois mini-golfs dans le jeu).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Griffin Shooting Range",
   "category": "activity",
   "region": "nord-ouest de Vice City",
   "x": 54.8,
   "y": 45.6,
   "description": "Complexe de stands de tir (8 parcours) avec médailles.",
   "tip": "Une décharge de 5 $ est demandée à l'entrée ; 42 médailles d'or au total sur les deux complexes.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Rodgers Ranch & Shooting Range",
   "category": "activity",
   "region": "nord-est de Port Gellhorn",
   "x": 24.9,
   "y": 27.3,
   "description": "Second complexe de tir (7 parcours à thème : saloon, zombies, aliens...).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Ajax Gym",
   "category": "activity",
   "region": "Vice Beach",
   "x": 85.4,
   "y": 42.7,
   "description": "La salle la plus chère des neuf du jeu (1 800 $, paiement unique valable pour Jason et Lucia). La musculation augmente la Santé.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Vice Beach Outdoor Gym",
   "category": "activity",
   "region": "Vice Beach (Ocean Beach)",
   "x": 90.4,
   "y": 50.3,
   "description": "Salle en plein air sur la plage, à côté du beach-volley.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "NINE1NINE",
   "category": "activity",
   "region": "Vice City (Downtown)",
   "x": 68.3,
   "y": 49.9,
   "description": "Club de strip-tease ouvert dès le chapitre 1.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "The Vault",
   "category": "activity",
   "region": "Vice City (Downtown)",
   "x": 67.4,
   "y": 49.9,
   "description": "Boîte de nuit ; scanner l'affiche rouge à l'entrée débloque une radio cachée.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Jack of Hearts",
   "category": "activity",
   "region": "Vice City (Crosstown/La Perle)",
   "x": 68.3,
   "y": 45.8,
   "description": "Club lié à l'histoire.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Delights",
   "category": "activity",
   "region": "Port Gellhorn (Interstate 404)",
   "x": 21.6,
   "y": 32.6,
   "description": "Cabaret avec billard : un habitué fait partie des adversaires requis pour le 100 %.",
   "tip": "Battez-le avant la fin du chapitre 2, sinon il faut attendre la réouverture.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "The Rusty Anchor",
   "category": "activity",
   "region": "Key Lento",
   "x": 55.2,
   "y": 81.5,
   "description": "Bar des Keys, lieu de plusieurs missions du chapitre 1, billard.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Jacob's Tavern Bar",
   "category": "activity",
   "region": "Millport",
   "x": 64.7,
   "y": 16.7,
   "description": "Taverne avec adversaire de billard.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Tisha-Wocka Flea Market",
   "category": "activity",
   "region": "ouest de Vice City (Balsero)",
   "x": 50.5,
   "y": 48.5,
   "description": "Marché aux puces : billard, stands, course de drones.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Killtelligence Provisions (Bret)",
   "category": "activity",
   "region": "Mount Kalaga",
   "x": 50.9,
   "y": 11.7,
   "description": "Cabane de Bret Vogel : point de départ des chasses (Jason, à partir du chapitre 2) et receleur de gibier.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Moreau Hunting Spot",
   "category": "activity",
   "region": "Mount Kalaga National Park",
   "x": 42.4,
   "y": 9.0,
   "description": "Zone de chasse du nord ; un cerf légendaire rôde plus à l'ouest.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Grassrivers Hunting Spot",
   "category": "activity",
   "region": "Grassrivers",
   "x": 39.4,
   "y": 67.2,
   "description": "Zone de chasse des marais (alligators albinos dans les environs).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Pêche : ponton de Jason",
   "category": "activity",
   "region": "Key Lento",
   "x": 54.6,
   "y": 83.4,
   "description": "Premier spot de pêche du jeu ; 35 espèces et 36 zones 'hotspot' réparties sur toute la carte.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Pêche : Largemouth Bass (Lake Tallaloko)",
   "category": "activity",
   "region": "Mount Kalaga National Park",
   "x": 60,
   "y": 13,
   "description": "Hotspot d'eau douce en montagne.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Top Fun Drones - Manifest Canyon",
   "category": "activity",
   "region": "Kelly County",
   "x": 27.8,
   "y": 24.6,
   "description": "Un des 14 sites de course de drones (3 parcours chacun).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Beach Volleyball / Tennis",
   "category": "activity",
   "region": "Vice Beach (Ocean Beach)",
   "x": 90.4,
   "y": 50.6,
   "description": "Terrains de sport de la plage ; le caractère jouable du tennis reste discuté selon les guides.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Gellhorn Drive-In Theatre",
   "category": "activity",
   "region": "Port Gellhorn",
   "x": 20.0,
   "y": 30.5,
   "description": "Cinéma en plein air, avec un saut acrobatique à côté de la buvette.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Melody Theater",
   "category": "activity",
   "region": "Vice City (Crosstown)",
   "x": 68.0,
   "y": 48.5,
   "description": "Cinéma du centre.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Fishing Shacks (Kingfishers)",
   "category": "money",
   "region": "Grassrivers sud-ouest",
   "x": 37,
   "y": 77,
   "description": "Repaire de gang conseillé comme première cible : liquide, coffre et drogue à revendre.",
   "tip": "Environ 1 000 à 2 000 $ par passage selon les guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Sunrise RV Park",
   "category": "money",
   "region": "Grassrivers",
   "x": 45.4,
   "y": 77.2,
   "description": "Deux coffres : celui du bureau se force (environ 2 500 $), celui de l'entrepôt du quai s'ouvre avec 6769 (environ 5 000 $).",
   "tip": "Le code est noté sur un bloc-notes dans le bureau.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Manatee Motel",
   "category": "money",
   "region": "Grassrivers",
   "x": 49.1,
   "y": 75.2,
   "description": "Petit coffre à forcer (environ 900 $).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Watson Bay Safe House (La Polilla Negra)",
   "category": "money",
   "region": "Watson Bay",
   "x": 36.3,
   "y": 68.7,
   "description": "Coffre sous le micro-ondes, code 1819 (e-mail sur l'ordinateur de la cuisine).",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Nova Auto Junkyard",
   "category": "money",
   "region": "Hamlet",
   "x": 53.4,
   "y": 71.3,
   "description": "Coffre du garage, code 7777 peint sur le mur.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Brooks Boatworks",
   "category": "money",
   "region": "Port Gellhorn",
   "x": 20.0,
   "y": 28.5,
   "description": "Deux coffres (code 6823 pour celui de l'étage) et carte murale donnant les codes d'autres repaires.",
   "tip": "À faire en premier à Port Gellhorn.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "La Cascara Motel",
   "category": "money",
   "region": "Port Gellhorn",
   "x": 17.5,
   "y": 30.6,
   "description": "Repaire Kolt & Associates : coffre du lieutenant (code 6969) et SMG silencieux unique Scrapper VF5C.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Kingpin Bowling",
   "category": "money",
   "region": "Port Gellhorn",
   "x": 21.6,
   "y": 34.7,
   "description": "Coffre du bureau, code 0300.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Carter Mining Boathouse",
   "category": "money",
   "region": "côte nord (Bonanza)",
   "x": 42,
   "y": 5.1,
   "description": "Gros coffre (environ 14 000 $) ; le code change selon la sauvegarde, lisez le post-it vert ou utilisez une bombe collante.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Chatfield Storage & Logistics",
   "category": "money",
   "region": "Vice City (Waxman Island)",
   "x": 74.8,
   "y": 50.5,
   "description": "Coffre du bureau, code 5800, environ 9 000 $.",
   "tip": "Entrez par la portion de clôture sans barbelés, près du Pay 'n' Spray.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Vice City Pawn",
   "category": "money",
   "region": "Vice City (Crosstown)",
   "x": 68.4,
   "y": 46.1,
   "description": "Prêteur sur gages et cible Smash 'n' Grab (dès le milieu du chapitre 2) : 4 500 à 12 000 $.",
   "tip": "Ouvrez aussi le coffre de l'arrière-boutique pour valider le braquage.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Hamlet Pawn",
   "category": "money",
   "region": "Hamlet",
   "x": 52.9,
   "y": 72.5,
   "description": "Receleur et cible Smash 'n' Grab (36 bijouteries/prêteurs dans le jeu).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Hank's Waffles",
   "category": "money",
   "region": "Port Gellhorn",
   "x": 23.1,
   "y": 27.5,
   "description": "Diner où démarre la série de braquages de la mission Breakfast Run ; les petits commerces rapportent peu (quelques centaines de dollars).",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Kenton (plongées au trésor)",
   "category": "money",
   "region": "Key Lento",
   "x": 57.4,
   "y": 84,
   "description": "Donneur des chasses au trésor sous-marines : argent sûr en début de partie.",
   "tip": "Première épave autour de 1 400 $ selon un guide.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Urca de Cinco Torres (épave)",
   "category": "money",
   "region": "sud de Key Lento",
   "x": 53,
   "y": 90,
   "description": "Épave de galion avec six trésors de Kenton.",
   "tip": "Prenez un équipement de plongée près de la maison de Jason.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Moses (revente de voitures)",
   "category": "money",
   "region": "Port Gellhorn",
   "x": 21,
   "y": 34.3,
   "description": "Receleur de véhicules du chapitre 2 : 1 000 à 5 000 $ par voiture en bon état.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Randy - Leonida Auto World",
   "category": "money",
   "region": "ouest de Vice City",
   "x": 52.2,
   "y": 47.8,
   "description": "Liste de voitures à voler (chapitre 3) : plus de 30 000 $ par livraison d'après les guides.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Yasmani",
   "category": "money",
   "region": "Vice City (Little Cuba)",
   "x": 63.9,
   "y": 52,
   "description": "Receleur des bijoux : 10 000 à 25 000 $ par coup au chapitre 3.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "ATM remorquables (Key Lento)",
   "category": "money",
   "region": "Key Lento",
   "x": 55,
   "y": 83.4,
   "description": "127 distributeurs remorquables dans l'État ; trois à Key Lento.",
   "tip": "Il faut un véhicule avec treuil ou crochet.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Mile Zero Air Station",
   "category": "vehicle",
   "region": "Goose Key (Keys)",
   "x": 16.8,
   "y": 87.9,
   "description": "Base aéronavale : jets P-996 Lazer (et char Rhino selon un site) accessibles dès le chapitre 1.",
   "tip": "Forcez le portail principal ; attendez-vous à un fort avis de recherche.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://gta6streets.com/"
   ]
  },
  {
   "name": "Crosstown Impound ('96 Infernus)",
   "category": "vehicle",
   "region": "Vice City (Crosstown)",
   "x": 67,
   "y": 48,
   "description": "Pegassi Infernus de 1996 gratuite au 7e étage de la fourrière ; figure aussi sur la liste de Randy.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://gta6streets.com/"
   ]
  },
  {
   "name": "Starfish Island Garage (Truffade Thrax)",
   "category": "vehicle",
   "region": "Starfish Island",
   "x": 80.5,
   "y": 50.5,
   "description": "Hypercar Thrax unique dans un garage de l'île.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://gta6streets.com/"
   ]
  },
  {
   "name": "Henry J Edwards Airport",
   "category": "vehicle",
   "region": "Watson Bay",
   "x": 25.4,
   "y": 66.1,
   "description": "Aérodrome où se trouve le Blazing Mallard, avion unique à flammes.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Ambrosia Police Department (Impaler)",
   "category": "vehicle",
   "region": "Ambrosia",
   "x": 50.5,
   "y": 28.9,
   "description": "Voiture de police Impaler noire et blanche à voler dans la fourrière (mission annexe de Billy).",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Marlin Motors",
   "category": "vehicle",
   "region": "Vice City (Southside)",
   "x": 60.4,
   "y": 62.2,
   "description": "Concession : rien à acheter en mode histoire, mais la Pfister Growler de la liste de Randy y est exposée dès le chapitre 3.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Vapid Dealership",
   "category": "vehicle",
   "region": "Vice City (Southside)",
   "x": 57.5,
   "y": 65.4,
   "description": "Dominator GT cabriolets à prendre devant la concession (clé clonée requise).",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Thrillbilly Mud Club Rentals",
   "category": "vehicle",
   "region": "Kelly County",
   "x": 41.1,
   "y": 25.7,
   "description": "Location de motos tout-terrain (Manchez, Sanchez).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Pegassi Gold Rope Infernus",
   "category": "vehicle",
   "region": "Ambrosia",
   "x": 51,
   "y": 27,
   "description": "Un des 273 véhicules 'standout' (versions uniques à collectionner).",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Lance-grenades + gilet pare-balles",
   "category": "weapon",
   "region": "Port Gellhorn (ouest)",
   "x": 18,
   "y": 31,
   "description": "Cache contenant un lance-grenades et un gilet gratuit.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Fusil de sniper SM69 (début de partie)",
   "category": "weapon",
   "region": "Key Lento",
   "x": 52,
   "y": 86,
   "description": "Sniper récupérable très tôt dans les Keys.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Lance-roquettes (épave)",
   "category": "weapon",
   "region": "côte nord-ouest",
   "x": 31,
   "y": 8,
   "description": "Lance-roquettes et tenue de plongée dans une épave.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Bombes collantes",
   "category": "weapon",
   "region": "sud de Vice City",
   "x": 59,
   "y": 68,
   "description": "Caisse de bombes collantes (utile pour les coffres sans code), avec pistolet .50 à proximité.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Fusil Laird 350 (tour de guet)",
   "category": "weapon",
   "region": "Grassrivers",
   "x": 32,
   "y": 66,
   "description": "Fusil de précision en haut d'une tour.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Gilets dans les coffres de police",
   "category": "weapon",
   "region": "Vice City",
   "x": 67,
   "y": 48,
   "description": "Les coffres des voitures de patrouille contiennent souvent un gilet ; le slim jim (chapitre 2) permet de les ouvrir discrètement. Pas de pickups de santé classiques signalés : on se soigne avec nourriture et objets.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ]
  },
  {
   "name": "Dock Ring (WAiNK Landmark)",
   "category": "collectible",
   "region": "Vice City (Shoreline)",
   "x": 74,
   "y": 51.8,
   "description": "Grande roue à scanner depuis le bout du quai est de Downtown.",
   "tip": "Reculez jusqu'à cadrer toute la roue.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Vice City Sign (WAiNK Landmark)",
   "category": "collectible",
   "region": "ouest de VCIA",
   "x": 42.9,
   "y": 55,
   "description": "Lettres géantes entre Three Toe Lake et l'aéroport.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Ascent Meditation",
   "category": "collectible",
   "region": "Mount Kalaga National Park",
   "x": 45.9,
   "y": 17.5,
   "description": "Point de méditation au sommet de la montée du mont Kalaga.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Jason's House Meditation",
   "category": "collectible",
   "region": "Key Lento",
   "x": 54.5,
   "y": 83.0,
   "description": "Méditation sur le balcon de la maison de Jason.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Book Swap 1",
   "category": "collectible",
   "region": "Key Lento",
   "x": 57.9,
   "y": 82.8,
   "description": "Première des 7 boîtes à livres.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Albany Hotel (magazine de style)",
   "category": "collectible",
   "region": "Vice Beach (Washington Beach)",
   "x": 89.9,
   "y": 42.5,
   "description": "Magazine Pixie Cut de Lucia sur le toit-terrasse, près du jacuzzi.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Atlantis Hotel (carte Silver Lalo Velasco)",
   "category": "collectible",
   "region": "Vice Beach (Ocean Beach)",
   "x": 89.5,
   "y": 50.4,
   "description": "Carte de la série Liberty City Swingers sur la coursive du 2e niveau.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Bobcat Dive Site",
   "category": "collectible",
   "region": "large de Bobcat Key",
   "x": 15,
   "y": 66.5,
   "description": "Site d'épave de Kenton avec six trésors.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Vice City International Airport (VCIA)",
   "category": "travel",
   "region": "Vice City",
   "x": 56.1,
   "y": 56.5,
   "description": "Aéroport principal ; piste interdite (3 étoiles immédiates en franchissant une barrière). Gare et Metro Mover à l'est.",
   "tip": "Pas de voyage rapide par clic : on saute les trajets en taxi (Paradise Taxi, +100 $) ou RydeMe.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "VCIA Train / Metro Station",
   "category": "travel",
   "region": "Vice City (Salton)",
   "x": 61.4,
   "y": 53.8,
   "description": "Noeud de transport : train, métro et Metro Mover.",
   "tip": "Bus et trains suivent des horaires ; maintenir bas sur la croix pour voir les arrêts proches.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Port Gellhorn Train Station",
   "category": "travel",
   "region": "Port Gellhorn",
   "x": 19.6,
   "y": 32.6,
   "description": "Gare de la côte ouest (25 gares dans les cinq comtés selon un guide).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Ambrosia Station",
   "category": "travel",
   "region": "Ambrosia",
   "x": 55.2,
   "y": 31.8,
   "description": "Gare d'Ambrosia.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Millport Train Station",
   "category": "travel",
   "region": "Millport",
   "x": 67.7,
   "y": 18.2,
   "description": "Gare du nord-est.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Capri Train Station",
   "category": "travel",
   "region": "Capri",
   "x": 20.3,
   "y": 49.7,
   "description": "Gare de Capri.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Dalton Island Ferry Terminal",
   "category": "travel",
   "region": "Dalton Island",
   "x": 88.7,
   "y": 57.6,
   "description": "Ferry Waxman Island - Dalton Island (environ 50 $).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Brian's Boat Works & Marina",
   "category": "travel",
   "region": "Key Lento",
   "x": 53,
   "y": 84.9,
   "description": "Chantier naval de Brian Heder, base des missions du chapitre 1.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Vice Beach Marina",
   "category": "travel",
   "region": "Vice Beach (sud)",
   "x": 84.9,
   "y": 53.1,
   "description": "Marina principale de l'île-barrière (19 marinas au total).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Wild Hog Airfield",
   "category": "travel",
   "region": "Port Gellhorn",
   "x": 13.6,
   "y": 34.5,
   "description": "Aérodrome de Wild Hog Point.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Southpoint Airfield",
   "category": "travel",
   "region": "Mariana County",
   "x": 51,
   "y": 76.9,
   "description": "Piste en herbe des Grassrivers (livraisons de Pilot Pete au chapitre 4).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Sundown Private Airfield",
   "category": "travel",
   "region": "Waning Sands",
   "x": 67.1,
   "y": 28.4,
   "description": "Aérodrome privé.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://dotesports.com/gta/guides/gta-6-fast-travel"
   ]
  },
  {
   "name": "Vice City Hospital",
   "category": "service",
   "region": "Vice City (Rockridge)",
   "x": 65.2,
   "y": 47.5,
   "description": "Hôpital principal ; décor de la mission Discharge Time.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Vice Beach Hospital",
   "category": "service",
   "region": "Vice Beach (nord)",
   "x": 82.3,
   "y": 40.8,
   "description": "Hôpital de l'île-barrière.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Ambrosia Hospital",
   "category": "service",
   "region": "Ambrosia",
   "x": 49.7,
   "y": 27.7,
   "description": "Hôpital du centre de l'État.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Belville Hospital",
   "category": "service",
   "region": "Belville",
   "x": 62.2,
   "y": 36.6,
   "description": "Hôpital de Belville.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Key Lento Medical Offices",
   "category": "service",
   "region": "Key Lento",
   "x": 51.5,
   "y": 86.3,
   "description": "Point de réapparition des Keys.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Vice-Dale Police Department",
   "category": "service",
   "region": "Vice City (Crosstown)",
   "x": 67,
   "y": 48,
   "description": "Commissariat central (21 postes de police et shérifs dans l'État).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Port Gellhorn Police Station",
   "category": "service",
   "region": "Port Gellhorn",
   "x": 23,
   "y": 36,
   "description": "Commissariat, fourrière voisine.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Key Lento Police Station",
   "category": "service",
   "region": "Key Lento",
   "x": 51,
   "y": 87,
   "description": "Poste des Keys.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Leonida State Prison",
   "category": "service",
   "region": "Kelly County",
   "x": 32.3,
   "y": 42.4,
   "description": "Prison d'État au nord du Buckskin Swamp.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Leonida Penitentiary",
   "category": "service",
   "region": "Hamlet (nord)",
   "x": 51.8,
   "y": 68.8,
   "description": "Pénitencier d'où sort Lucia au début du jeu.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Kalaga Lookout",
   "category": "viewpoint",
   "region": "Mount Kalaga National Park",
   "x": 40.1,
   "y": 17,
   "description": "Belvédère du parc national (WAiNK Landmark).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Hoffman Observatory",
   "category": "viewpoint",
   "region": "sud du parc",
   "x": 37.5,
   "y": 22.9,
   "description": "Observatoire perché, vue sur l'intérieur de l'État.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "St. Lucia Lighthouse",
   "category": "viewpoint",
   "region": "côte nord-est",
   "x": 79.3,
   "y": 17.5,
   "description": "Phare à l'est de Millport.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Belpoint Lighthouse",
   "category": "viewpoint",
   "region": "Belpoint",
   "x": 8.4,
   "y": 55.2,
   "description": "Phare de la pointe sud-ouest.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Phare de Catalan Key",
   "category": "viewpoint",
   "region": "Catalan Key",
   "x": 70.5,
   "y": 68.2,
   "description": "Phare à la pointe sud de l'île, vue sur la skyline.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Seven Mile Bridge",
   "category": "viewpoint",
   "region": "Leonida Keys",
   "x": 43.2,
   "y": 91.3,
   "description": "Long pont emblématique de la Route 1A.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Isolated Lighthouses",
   "category": "viewpoint",
   "region": "extrême sud",
   "x": 55.2,
   "y": 98.5,
   "description": "Phares isolés en pleine mer au sud de Key Lento.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Allied Crystal (raffinerie)",
   "category": "viewpoint",
   "region": "Ambrosia",
   "x": 51,
   "y": 30.5,
   "description": "Raffinerie de sucre qui domine Ambrosia.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Sahara Arena",
   "category": "viewpoint",
   "region": "Vice City (Downtown)",
   "x": 71.3,
   "y": 50.1,
   "description": "Grande salle au bord de la baie (WAiNK Landmark).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Fleeca Field",
   "category": "viewpoint",
   "region": "Vice City (Rockridge)",
   "x": 60.6,
   "y": 46.7,
   "description": "Stade de baseball.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Ocean View Hotel (rooftop bar)",
   "category": "viewpoint",
   "region": "Vice Beach (Ocean Beach)",
   "x": 89.8,
   "y": 49,
   "description": "Bar sur le toit avec vue sur Shore Drive ; y boire un cocktail débloque un trophée.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Vice City Oceanarium",
   "category": "viewpoint",
   "region": "Gloriana Key",
   "x": 74.4,
   "y": 62.2,
   "description": "Parc marin au sud-est du centre.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Gellhorn Fun Fair",
   "category": "viewpoint",
   "region": "Port Gellhorn",
   "x": 20.2,
   "y": 34.6,
   "description": "Fête foraine du front de mer.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Bonanza Giant",
   "category": "viewpoint",
   "region": "Bonanza",
   "x": 39.9,
   "y": 7.5,
   "description": "Statue géante de la côte nord.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Manifest Canyon",
   "category": "viewpoint",
   "region": "Kelly County",
   "x": 30,
   "y": 24.5,
   "description": "Canyon rouge avec sauts, base jump et méditation Red Rocks.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Trash Island",
   "category": "viewpoint",
   "region": "large de Port Gellhorn",
   "x": 7.7,
   "y": 28.8,
   "description": "Île-décharge isolée.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Wonder Whale",
   "category": "viewpoint",
   "region": "Key Lento (Route 1)",
   "x": 49.7,
   "y": 88.1,
   "description": "Attraction de bord de route et boutique de souvenirs.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Wildland Zoo",
   "category": "viewpoint",
   "region": "baie de Vice City",
   "x": 75.7,
   "y": 49.9,
   "description": "Zoo près des quais.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/"
   ]
  }
 ],
 "collectibles": [
  {
   "type": "Cartes à collectionner",
   "count": 480,
   "reward": "18 séries ; 15 séries complètes requises pour le 100 % (IGN en compte 481).",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://sixthstarguides.com/gta-6-collectibles/"
   ]
  },
  {
   "type": "Cocaine Flamingos",
   "count": 125,
   "reward": "100 requis ; chaque flamant détruit lâche un paquet de cocaïne revendable.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://gameboost.com/blog/gta-6-collectibles-guide"
   ]
  },
  {
   "type": "Scans WAiNK (Landmarks 31, Curiosities 35, Sculptures 23 + autres)",
   "count": 89,
   "reward": "Environ 100 scans requis ; total discuté selon les guides (89 à 112).",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://sixthstarguides.com/gta-6-collectibles/"
   ]
  },
  {
   "type": "Découvertes sous-marines (trésors de Kenton)",
   "count": 33,
   "reward": "7 séries d'épaves ; les 33 comptent pour le 100 % ; trésors à revendre.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Magazines, livres, comics + Book Swaps",
   "count": 34,
   "reward": "27 titres + 7 boîtes à livres ; 30 requis.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "type": "Méditations",
   "count": 18,
   "reward": "18 méditations sur 10 lieux (8 comptent pour chaque héros) ; 15 requises.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Styles découverts (magazines de style, tatouages, montres de luxe)",
   "count": 79,
   "reward": "70 requis ; débloquent coupes, maquillages et tatouages.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "type": "Sauts acrobatiques",
   "count": 397,
   "reward": "300 requis (chiffre d'un seul guide ; la carte tierce consultée n'en liste que 130).",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Paniers de basket",
   "count": 100,
   "reward": "90 requis.",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Animaux",
   "count": 255,
   "reward": "100 requis.",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide"
   ]
  },
  {
   "type": "Modèles de véhicules",
   "count": 277,
   "reward": "200 requis.",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide"
   ]
  },
  {
   "type": "Playlists uniques / radios cachées",
   "count": 2,
   "reward": "2 requises (The Vault Radio, The Sniper of La Perle).",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Knife flights",
   "count": 40,
   "reward": "Comptent pour le trophée Cunning Stunts.",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Pièces de voitures classiques",
   "count": 15,
   "reward": "4 voitures à reconstituer ('67 Transgressor, '70 Riata, '64 Mamba GT, Reynolds Kit Car).",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Points de pêche (hotspots)",
   "count": 36,
   "reward": "35 espèces à attraper.",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  }
 ]
};
