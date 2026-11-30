window.GTA6 = window.GTA6 || {};
window.GTA6.map = {
 "geography": {
  "description": "Leonida is a single large landmass, taller than it is wide (roughly a 2:3 frame), bordered by the Gulf of Leonida to the west, the Atlantic to the east and Leonida Bay / the Leonida Straits to the south. In the north, the wooded mountains of Mount Kalaga National Park (Lummox County) and a jagged coastline dotted with islets. In the north-center, Lake Leonida with Ambrosia on its southwest shore; Belville and Waning Sands southeast of the lake. On the west coast, Port Gellhorn (with Draper Island), then Capri farther south. On the east coast, about halfway up, Vice City: downtown on the bay, the airport to the southwest, and the barrier island of Vice Beach (Ocean Beach, Washington Beach) separated by a bay dotted with islands (Starfish, Waxman, Vespucci, Rialto, Leaf Links, Dalton). Between the two coasts, swamps (Buckskin Swamp) and farmland. In the south, Hamlet and the penitentiary, then the Grassrivers swamps down to Watson Bay in the southwest. Finally the Leonida Keys: Key Lento is just south of Hamlet (Lento Causeway), then the chain heads west-southwest over the Seven Mile Bridge to Southwind, Goose Key (Mile Zero base) and the Riquezas Keys. GRID: x=0 west, x=100 east, y=0 north, y=100 south; the grid covers about 12.2 x 18.1 km if the third-party map's units are meters (unverified), so draw it in a frame with a width/height ratio of about 0.67. The official poster indicates 1 cm for about 0.32 km (a sheet of about 15.7 x 21.4 km, ocean margins included). SOURCES AND RELIABILITY: place positions are converted from the coordinates of a third-party interactive map (gta6-maps.net); coastlines, region polygons and road routes are inferred from the distribution of markers and from text descriptions, without consulting the official image: treat them as schematic. Requested names: Washington Island and Bay Harbor exist (north of Vice Beach), Belville, Manifest Canyon and Cottonmouth Lake are confirmed; Gambit Bay is mentioned without a reliable position; Gullet Marsh doesn't appear in any source consulted (the name probably comes from pre-release leaks).",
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
    "description": "East coast metropolis (Vice-Dale County): a downtown of skyscrapers on the bay, working-class neighborhoods to the west, VCIA airport to the southwest, and the barrier island of Vice Beach to the east, across the bay.",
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
    "description": "String of islands in the south, linked by Route 1A and long bridges. Key Lento (where the game starts) is south of Hamlet; the chain then runs west-southwest to Goose Key and the Riquezas Keys.",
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
    "description": "Large wetland in the south of the mainland (Mariana County), between Watson Bay to the west, Hamlet to the east and the south coast. Mangroves, alligators, fishing shacks, airboats.",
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
    "description": "Faded beach resort town on the west coast (Gulf of Leonida, Kelly County). The area includes Draper Island to the northwest, the Gellhorn International Raceway track to the south and, farther down the coast, the affluent town of Capri (which some guides place in Mariana County).",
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
    "description": "Agricultural and industrial heartland of the north-center: sugarcane fields, the Allied Crystal refinery, bikers. The town is on the southwest shore of Lake Leonida.",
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
    "description": "Mountainous national park on the northern edge (Lummox County): forests, rivers, the MacAlister gold mine, and the villages of Grayson, Redhill, Moreau and Bonanza.",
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
    "description": "Barrier island east of Vice City (the Miami Beach equivalent): Ocean Beach in the south, Washington Beach in the center, Washington Island / Bay Harbor in the north.",
    "confidence": "medium"
   },
   {
    "id": "county-vice-dale",
    "name": "Vice-Dale County",
    "type": "region",
    "x": 68,
    "y": 50,
    "polygon": null,
    "description": "Southeastern county: Vice City, Vice Beach and the bay islands.",
    "confidence": "medium"
   },
   {
    "id": "county-mariana",
    "name": "Mariana County",
    "type": "region",
    "x": 38,
    "y": 74,
    "polygon": null,
    "description": "Southwestern county: Grassrivers, Watson Bay, Hamlet, Pelican Valley and the Keys.",
    "confidence": "medium"
   },
   {
    "id": "county-kelly",
    "name": "Kelly County",
    "type": "region",
    "x": 30,
    "y": 36,
    "polygon": null,
    "description": "Western and central county: Port Gellhorn, the state prison, Emerald Springs.",
    "confidence": "medium"
   },
   {
    "id": "county-leonard",
    "name": "Leonard County",
    "type": "region",
    "x": 66,
    "y": 31,
    "polygon": null,
    "description": "Eastern county, north of Vice City, around Lake Leonida: Belville, Waning Sands.",
    "confidence": "medium"
   },
   {
    "id": "county-lummox",
    "name": "Lummox County",
    "type": "region",
    "x": 48,
    "y": 11,
    "polygon": null,
    "description": "Northern county: Mount Kalaga, Grayson, Bonanza, Millport and the offshore islands.",
    "confidence": "medium"
   },
   {
    "id": "downtown",
    "name": "Downtown",
    "type": "district",
    "x": 69,
    "y": 53,
    "polygon": null,
    "description": "High-rise business district on the bay.",
    "confidence": "high"
   },
   {
    "id": "little-cuba",
    "name": "Little Cuba",
    "type": "district",
    "x": 64,
    "y": 52,
    "polygon": null,
    "description": "Cuban neighborhood, just west of Downtown.",
    "confidence": "high"
   },
   {
    "id": "rockridge",
    "name": "Rockridge",
    "type": "district",
    "x": 63.5,
    "y": 47.5,
    "polygon": null,
    "description": "Northwest of downtown; Vice City hospital and Fleeca Field stadium.",
    "confidence": "medium"
   },
   {
    "id": "crosstown",
    "name": "Crosstown",
    "type": "district",
    "x": 68,
    "y": 47.5,
    "polygon": null,
    "description": "Between Downtown and La Perle; impound lot, clubs.",
    "confidence": "medium"
   },
   {
    "id": "bayside",
    "name": "Bayside",
    "type": "district",
    "x": 71.5,
    "y": 45.5,
    "polygon": null,
    "description": "Bayfront north of Downtown; Chapter 3 apartment.",
    "confidence": "medium"
   },
   {
    "id": "la-perle",
    "name": "La Perle",
    "type": "district",
    "x": 67,
    "y": 44,
    "polygon": null,
    "description": "Northern neighborhood, next to Stockyard and Bayside.",
    "confidence": "medium"
   },
   {
    "id": "stockyard",
    "name": "Stockyard",
    "type": "district",
    "x": 71,
    "y": 42.5,
    "polygon": null,
    "description": "Warehouse and street art district in the north (Wynwood-style).",
    "confidence": "medium"
   },
   {
    "id": "decor-district",
    "name": "Decor District",
    "type": "district",
    "x": 71.5,
    "y": 40.5,
    "polygon": null,
    "description": "Luxury boutiques at the northern end of the city.",
    "confidence": "medium"
   },
   {
    "id": "balsero",
    "name": "Balsero",
    "type": "district",
    "x": 56,
    "y": 48.5,
    "polygon": null,
    "description": "West side of the city; Tisha-Wocka flea market on its edge.",
    "confidence": "medium"
   },
   {
    "id": "salton",
    "name": "Salton",
    "type": "district",
    "x": 60,
    "y": 54,
    "polygon": null,
    "description": "Between the airport and downtown.",
    "confidence": "medium"
   },
   {
    "id": "tequesta",
    "name": "Tequesta",
    "type": "district",
    "x": 66,
    "y": 58.5,
    "polygon": null,
    "description": "Financial district south of Downtown.",
    "confidence": "medium"
   },
   {
    "id": "tequesta-retreat",
    "name": "Tequesta Retreat",
    "type": "district",
    "x": 73.5,
    "y": 57.5,
    "polygon": null,
    "description": "Upscale residential point (Pegassi Residences).",
    "confidence": "medium"
   },
   {
    "id": "peacock-bay",
    "name": "Peacock Bay",
    "type": "district",
    "x": 64,
    "y": 62.5,
    "polygon": null,
    "description": "Upscale southern neighborhood, marina.",
    "confidence": "medium"
   },
   {
    "id": "southside",
    "name": "Southside",
    "type": "district",
    "x": 59.5,
    "y": 64,
    "polygon": null,
    "description": "South side of the city; PTT Youngin$ turf.",
    "confidence": "medium"
   },
   {
    "id": "shoreline",
    "name": "Shoreline",
    "type": "district",
    "x": 73,
    "y": 52.5,
    "polygon": null,
    "description": "Downtown's boardwalk and piers, Dock Ring Ferris wheel.",
    "confidence": "medium"
   },
   {
    "id": "port-vice-city",
    "name": "Port Vice City",
    "type": "district",
    "x": 80.6,
    "y": 54.9,
    "polygon": null,
    "description": "Cruise and container port on an island east of Downtown.",
    "confidence": "medium"
   },
   {
    "id": "vcia",
    "name": "Vice City International Airport",
    "type": "landmark",
    "x": 56,
    "y": 56.5,
    "polygon": null,
    "description": "International airport southwest of the city (restricted area).",
    "confidence": "high"
   },
   {
    "id": "ocean-beach",
    "name": "Ocean Beach",
    "type": "district",
    "x": 88.5,
    "y": 49,
    "polygon": null,
    "description": "South end of Vice Beach: Art Deco hotels, Shore Drive, beach.",
    "confidence": "high"
   },
   {
    "id": "washington-beach",
    "name": "Washington Beach",
    "type": "district",
    "x": 89.5,
    "y": 43.5,
    "polygon": null,
    "description": "Just north of Ocean Beach; Y Vice City hotel.",
    "confidence": "medium"
   },
   {
    "id": "washington-island",
    "name": "Washington Island / Bay Harbor",
    "type": "district",
    "x": 86,
    "y": 40.5,
    "polygon": null,
    "description": "North end of Vice Beach on the bay side; Bay Harbor is the neighborhood with the Bonita Court garage.",
    "confidence": "low"
   },
   {
    "id": "starfish-island",
    "name": "Starfish Island",
    "type": "landmark",
    "x": 79.5,
    "y": 51,
    "polygon": null,
    "description": "Gated residential island in the bay, linked by the Star Island Bridge.",
    "confidence": "medium"
   },
   {
    "id": "waxman-island",
    "name": "Waxman Island",
    "type": "landmark",
    "x": 76.5,
    "y": 51,
    "polygon": null,
    "description": "Bay island between Downtown and Starfish Island; ferry terminal.",
    "confidence": "medium"
   },
   {
    "id": "vespucci-island",
    "name": "Vespucci Island",
    "type": "landmark",
    "x": 78,
    "y": 46,
    "polygon": null,
    "description": "Bay island with the Vespucci Mansion.",
    "confidence": "medium"
   },
   {
    "id": "rialto-islands",
    "name": "Rialto Islands",
    "type": "landmark",
    "x": 81,
    "y": 46,
    "polygon": null,
    "description": "Bridge islands between the city and Vice Beach.",
    "confidence": "low"
   },
   {
    "id": "dalton-island",
    "name": "Dalton Island",
    "type": "landmark",
    "x": 88.5,
    "y": 58.5,
    "polygon": null,
    "description": "Posh island south of Vice Beach, reachable by ferry.",
    "confidence": "medium"
   },
   {
    "id": "leaf-links",
    "name": "Leaf Links",
    "type": "landmark",
    "x": 79,
    "y": 39.5,
    "polygon": null,
    "description": "Golf island in the north of the bay.",
    "confidence": "medium"
   },
   {
    "id": "catalan-key",
    "name": "Catalan Key",
    "type": "landmark",
    "x": 71,
    "y": 64,
    "polygon": null,
    "description": "Island south of Downtown; Courtland Park stadium, lighthouse at the southern tip.",
    "confidence": "medium"
   },
   {
    "id": "gloriana-key",
    "name": "Gloriana Key",
    "type": "landmark",
    "x": 77.5,
    "y": 62.5,
    "polygon": null,
    "description": "Neighboring island to the east; Oceanarium, Aqua Stadium, marina.",
    "confidence": "medium"
   },
   {
    "id": "hamlet",
    "name": "Hamlet",
    "type": "city",
    "x": 53,
    "y": 71,
    "polygon": null,
    "description": "Last real town before the swamp, southwest of Vice City; penitentiary just to the north.",
    "confidence": "high"
   },
   {
    "id": "watson-bay",
    "name": "Watson Bay",
    "type": "city",
    "x": 33,
    "y": 70.5,
    "polygon": null,
    "description": "Small coastal town in the southwest, on Leonida Bay.",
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
    "description": "First large island of the Keys; Jason's house and Brian's boatyard.",
    "confidence": "high"
   },
   {
    "id": "maroon-key",
    "name": "Maroon Key",
    "type": "landmark",
    "x": 37.5,
    "y": 90.5,
    "polygon": null,
    "description": "In-between island after the Seven Mile Bridge.",
    "confidence": "medium"
   },
   {
    "id": "permit-keys",
    "name": "Permit Keys",
    "type": "landmark",
    "x": 27,
    "y": 91,
    "polygon": null,
    "description": "Islets linked by the Permit Causeway and the Saltrock Bridge.",
    "confidence": "low"
   },
   {
    "id": "southwind",
    "name": "Southwind",
    "type": "city",
    "x": 21.5,
    "y": 88,
    "polygon": null,
    "description": "Small town at the end of Route 1A, on Goose Key.",
    "confidence": "medium"
   },
   {
    "id": "goose-key",
    "name": "Goose Key",
    "type": "landmark",
    "x": 17,
    "y": 88,
    "polygon": null,
    "description": "Island home to the Mile Zero Air Station naval air base.",
    "confidence": "high"
   },
   {
    "id": "riquezas-keys",
    "name": "Riquezas Keys",
    "type": "landmark",
    "x": 7.5,
    "y": 85.5,
    "polygon": null,
    "description": "Last islands to the west, with a radome.",
    "confidence": "medium"
   },
   {
    "id": "port-gellhorn-town",
    "name": "Port Gellhorn (town)",
    "type": "city",
    "x": 20.5,
    "y": 32,
    "polygon": null,
    "description": "Waterfront, motels, train station, fun fair.",
    "confidence": "high",
    "_k": "Port Gellhorn (ville)"
   },
   {
    "id": "draper-island",
    "name": "Draper Island",
    "type": "landmark",
    "x": 12.5,
    "y": 25,
    "polygon": null,
    "description": "Island northwest of Port Gellhorn (train station, NOOSE base), linked by the Bocamar Bridge.",
    "confidence": "medium"
   },
   {
    "id": "wild-hog-point",
    "name": "Wild Hog Point",
    "type": "landmark",
    "x": 12.5,
    "y": 34.5,
    "polygon": null,
    "description": "Point west of Port Gellhorn: airfield and radar base.",
    "confidence": "medium"
   },
   {
    "id": "capri",
    "name": "Capri",
    "type": "city",
    "x": 17.5,
    "y": 51,
    "polygon": null,
    "description": "Affluent town on the west coast, south of Port Gellhorn.",
    "confidence": "high"
   },
   {
    "id": "belpoint",
    "name": "Belpoint",
    "type": "landmark",
    "x": 8.5,
    "y": 55.5,
    "polygon": null,
    "description": "Southwestern point with a lighthouse, facing Capri Sound.",
    "confidence": "medium"
   },
   {
    "id": "bobcat-key",
    "name": "Bobcat Key",
    "type": "landmark",
    "x": 20.5,
    "y": 65,
    "polygon": null,
    "description": "Wild peninsula/island between Capri and Watson Bay.",
    "confidence": "medium"
   },
   {
    "id": "ambrosia-town",
    "name": "Ambrosia (town)",
    "type": "city",
    "x": 50.5,
    "y": 28.5,
    "polygon": null,
    "description": "Factory town southwest of the lake.",
    "confidence": "high",
    "_k": "Ambrosia (ville)"
   },
   {
    "id": "belville",
    "name": "Belville",
    "type": "city",
    "x": 63,
    "y": 37,
    "polygon": null,
    "description": "Suburban town northwest of Vice City, south of the lake.",
    "confidence": "high"
   },
   {
    "id": "waning-sands",
    "name": "Waning Sands",
    "type": "city",
    "x": 72,
    "y": 30.5,
    "polygon": null,
    "description": "Coastal town in the east with the Evergreen Mall; Sundown just to the west.",
    "confidence": "high"
   },
   {
    "id": "millport",
    "name": "Millport",
    "type": "city",
    "x": 64.5,
    "y": 17,
    "polygon": null,
    "description": "Northeastern port at the foot of the mountains.",
    "confidence": "high"
   },
   {
    "id": "grayson",
    "name": "Grayson",
    "type": "city",
    "x": 27.5,
    "y": 15.5,
    "polygon": null,
    "description": "Northwestern village (train station, red canyon).",
    "confidence": "medium"
   },
   {
    "id": "redhill",
    "name": "Redhill",
    "type": "city",
    "x": 42,
    "y": 12.3,
    "polygon": null,
    "description": "Railroad hamlet near the Lawton paper mill.",
    "confidence": "medium"
   },
   {
    "id": "moreau",
    "name": "Moreau",
    "type": "city",
    "x": 45,
    "y": 8.5,
    "polygon": null,
    "description": "Mining village in the north.",
    "confidence": "medium"
   },
   {
    "id": "bonanza",
    "name": "Bonanza",
    "type": "city",
    "x": 40.5,
    "y": 6.5,
    "polygon": null,
    "description": "Village on the north coast (Bonanza Giant statue).",
    "confidence": "medium"
   },
   {
    "id": "emerald-springs",
    "name": "Emerald Springs",
    "type": "city",
    "x": 43.5,
    "y": 39,
    "polygon": null,
    "description": "Rural crossroads in the center of the state.",
    "confidence": "medium"
   },
   {
    "id": "frogswater",
    "name": "Frogswater",
    "type": "city",
    "x": 45,
    "y": 25,
    "polygon": null,
    "description": "Locality west of Ambrosia, near the Thrillbilly Mud Club.",
    "confidence": "low"
   },
   {
    "id": "pelican-valley",
    "name": "Pelican Valley",
    "type": "landmark",
    "x": 45,
    "y": 79,
    "polygon": null,
    "description": "Wild area on the south coast of the Grassrivers.",
    "confidence": "medium"
   },
   {
    "id": "big-pine",
    "name": "Big Pine",
    "type": "landmark",
    "x": 32.7,
    "y": 62,
    "polygon": null,
    "description": "Pine forest north of Watson Bay.",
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
    "description": "Large inland lake ringed by locks, between Ambrosia (southwest) and Mount Kalaga (north).",
    "confidence": "medium"
   },
   {
    "id": "lake-tallaloko",
    "name": "Lake Tallaloko",
    "type": "water",
    "x": 58,
    "y": 13.8,
    "polygon": null,
    "description": "Small mountain lake in the northeast of the park.",
    "confidence": "medium"
   },
   {
    "id": "lake-bonner",
    "name": "Lake Bonner",
    "type": "water",
    "x": 74,
    "y": 34,
    "polygon": null,
    "description": "Lake under construction south of Waning Sands.",
    "confidence": "medium"
   },
   {
    "id": "three-toe-lake",
    "name": "Three Toe Lake",
    "type": "water",
    "x": 48,
    "y": 56,
    "polygon": null,
    "description": "Lake west of the airport, near the giant Vice City sign.",
    "confidence": "low"
   },
   {
    "id": "cottonmouth-lake",
    "name": "Cottonmouth Lake",
    "type": "water",
    "x": 42,
    "y": 80,
    "polygon": null,
    "description": "Body of water in the southern Grassrivers (trailer with a safe).",
    "confidence": "medium"
   },
   {
    "id": "buckskin-swamp",
    "name": "Buckskin Swamp",
    "type": "water",
    "x": 40,
    "y": 46,
    "polygon": null,
    "description": "Swamp in the west-center, between the state prison and Vice City.",
    "confidence": "medium"
   },
   {
    "id": "leonida-bay",
    "name": "Leonida Bay",
    "type": "water",
    "x": 26,
    "y": 74,
    "polygon": null,
    "description": "Bay in the southwest, off Watson Bay.",
    "confidence": "low"
   },
   {
    "id": "gambit-bay",
    "name": "Gambit Bay",
    "type": "water",
    "x": 33,
    "y": 76,
    "polygon": null,
    "description": "Bay mentioned on the map in the southwest; exact position unconfirmed.",
    "confidence": "low"
   },
   {
    "id": "capri-sound",
    "name": "Capri Sound / Belpoint Strait",
    "type": "water",
    "x": 10.5,
    "y": 56,
    "polygon": null,
    "description": "Inlet off Capri and Belpoint (Kenton's wrecks).",
    "confidence": "medium"
   },
   {
    "id": "borrachero-sound",
    "name": "Borrachero Sound",
    "type": "water",
    "x": 14,
    "y": 44,
    "polygon": null,
    "description": "Inlet between Port Gellhorn and Capri.",
    "confidence": "low"
   },
   {
    "id": "gulf",
    "name": "Gulf of Leonida",
    "type": "water",
    "x": 3,
    "y": 40,
    "polygon": null,
    "description": "Sea to the west.",
    "confidence": "high"
   },
   {
    "id": "atlantic",
    "name": "Atlantic Ocean",
    "type": "water",
    "x": 96,
    "y": 30,
    "polygon": null,
    "description": "Ocean to the east.",
    "confidence": "high"
   },
   {
    "id": "straits",
    "name": "Leonida Straits",
    "type": "water",
    "x": 60,
    "y": 95,
    "polygon": null,
    "description": "Sea south of the Keys.",
    "confidence": "medium"
   },
   {
    "id": "manifest-canyon",
    "name": "Manifest Canyon",
    "type": "landmark",
    "x": 30,
    "y": 24.5,
    "polygon": null,
    "description": "Red rock canyon northeast of Port Gellhorn (Providence Canyon just to the north).",
    "confidence": "medium"
   },
   {
    "id": "macalister-mine",
    "name": "MacAlister Gold Mine",
    "type": "landmark",
    "x": 44,
    "y": 10,
    "polygon": null,
    "description": "Old gold mine in the north of the park.",
    "confidence": "medium"
   },
   {
    "id": "breakwater-quarry",
    "name": "Breakwater Quarry",
    "type": "landmark",
    "x": 38,
    "y": 58.5,
    "polygon": null,
    "description": "Large quarry (Goliath Global) southwest of the center.",
    "confidence": "medium"
   },
   {
    "id": "zephyr-islands",
    "name": "Zephyr Islands",
    "type": "landmark",
    "x": 20,
    "y": 19,
    "polygon": null,
    "description": "Islets off the northwest coast.",
    "confidence": "low"
   },
   {
    "id": "hyde-island",
    "name": "Hyde Island",
    "type": "landmark",
    "x": 53,
    "y": 5.5,
    "polygon": null,
    "description": "Island off the north coast.",
    "confidence": "low"
   },
   {
    "id": "little-hardin",
    "name": "Little Hardin Island",
    "type": "landmark",
    "x": 79,
    "y": 18.7,
    "polygon": null,
    "description": "Islet on the northeast coast, near the St. Lucia lighthouse.",
    "confidence": "medium"
   },
   {
    "id": "trash-island",
    "name": "Trash Island",
    "type": "landmark",
    "x": 7.7,
    "y": 28.8,
    "polygon": null,
    "description": "Garbage dump island off Port Gellhorn.",
    "confidence": "medium"
   },
   {
    "id": "sandbars",
    "name": "Sandbars",
    "type": "landmark",
    "x": 2.5,
    "y": 46.5,
    "polygon": null,
    "description": "Sandbars far to the west (meditation spot).",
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
    "name": "Interstate 97 (Vice City - north)",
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
    "confidence": "low",
    "_k": "Interstate 97 (Vice City - nord)"
   },
   {
    "name": "US Route 35 (north - Ambrosia - Hamlet)",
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
    "confidence": "low",
    "_k": "US Route 35 (nord - Ambrosia - Hamlet)"
   },
   {
    "name": "Route 628 (Port Gellhorn - Starlet Motel - inland)",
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
    "confidence": "low",
    "_k": "Route 628 (Port Gellhorn - Starlet Motel - intérieur)"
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
    "name": "Atlantic Causeway (north of the bay)",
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
    "confidence": "medium",
    "_k": "Atlantic Causeway (nord de la baie)"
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
    "name": "Railroad (statewide loop)",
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
    "confidence": "low",
    "_k": "Voie ferrée (boucle de l'État)"
   }
  ],
  "rivers": [
   {
    "name": "Saputka River (Lake Leonida - Gulf)",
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
    ],
    "_k": "Saputka River (lac Leonida - golfe)"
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
   "description": "Jason's stilt house, the Chapter 1 safehouse: wardrobe, cash stash under the floorboards, punching bag, fishing dock.",
   "tip": "Stash your cash under the floorboards before risky missions until BuckMe is open.",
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
   "description": "Motel on Route 628, east of town: Jason and Lucia's safehouse in Chapter 2.",
   "tip": "The motel sign is visible from far away; the Mitchell Auto Center garage is next door.",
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
   "description": "Chapter 3 apartment, on Catalan Boulevard, in a building owned by Boobie.",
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
   "description": "Chapter 4 hotel suite; gym and vehicle rentals on site.",
   "tip": "The Y Hotel Fitness Club membership is a one-time payment (about $1,200).",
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
   "description": "Luxury residence obtained in Chapter 5, with a 3-car garage. Some guides count it as a garage rather than a safehouse.",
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
   "region": "Kelly County, east of Port Gellhorn",
   "x": 29.1,
   "y": 32.6,
   "description": "1-car garage for sale ($4,000) through the Vice City Real Estate app.",
   "tip": "The app unlocks after the Daily Driver mission (Chapter 2). Prices vary slightly between guides.",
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
   "description": "1-car garage for sale ($7,600) through the Vice City Real Estate app.",
   "tip": "The app unlocks after the Daily Driver mission (Chapter 2). Prices vary slightly between guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "7th Avenue Garage",
   "category": "safehouse",
   "region": "Vice City, east of VCIA",
   "x": 62.3,
   "y": 56.3,
   "description": "1-car garage for sale ($12,000) through the Vice City Real Estate app.",
   "tip": "The app unlocks after the Daily Driver mission (Chapter 2). Prices vary slightly between guides.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://stealthygaming.com/gta-6-safehouses-garages/"
   ]
  },
  {
   "name": "Store n' Bolt",
   "category": "safehouse",
   "region": "North Ambrosia",
   "x": 49.9,
   "y": 29.2,
   "description": "1-car garage for sale ($16,800) through the Vice City Real Estate app.",
   "tip": "The app unlocks after the Daily Driver mission (Chapter 2). Prices vary slightly between guides.",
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
   "description": "1-car garage for sale ($21,600) through the Vice City Real Estate app.",
   "tip": "The app unlocks after the Daily Driver mission (Chapter 2). Prices vary slightly between guides.",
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
   "description": "1-car garage for sale ($24,000) through the Vice City Real Estate app.",
   "tip": "The app unlocks after the Daily Driver mission (Chapter 2). Prices vary slightly between guides.",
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
   "description": "1-car garage for sale ($34,000) through the Vice City Real Estate app.",
   "tip": "The app unlocks after the Daily Driver mission (Chapter 2). Prices vary slightly between guides.",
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
   "description": "1-car garage for sale ($40,000) through the Vice City Real Estate app.",
   "tip": "The app unlocks after the Daily Driver mission (Chapter 2). Prices vary slightly between guides.",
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
   "description": "Free garage given by the story (Daily Driver mission, Chapter 2), near the train station.",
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
   "description": "Free 2-car garage, unlocked by the Company Cars mission (Chapter 4).",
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
   "description": "Free 2-car garage, unlocked in Chapter 5 (Operation Savage Glory).",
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
   "description": "Garage exclusive to the Ultimate Edition.",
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
   "description": "Pre-order bonus garage (Vintage Vice City Pack).",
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
   "region": "South Vice-Dale (near Southside)",
   "x": 58.9,
   "y": 66.1,
   "description": "Gun store with the widest stock (LMGs, sniper rifles, grenade launchers, rocket launchers) and two exclusive weapons: Star Spangled 556 and Honky Tonk Mustang .357.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Port Gellhorn's gun store; the only shop that sells the Basher Gorse 425 pump shotgun.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Weapons and fishing gear, right near Jason's house: the first useful gun store in the game.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Gun store at the far end of the Keys.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Watson Bay's gun store.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Gun store in north Hamlet (Big Shots is also in town).",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Gun store in the financial district.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "The only gun store on the barrier island.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Gun store west of Ambrosia.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Belville's gun store.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Capri's gun store; the unique Woodhatch Longshot weapon is nearby.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Gas station and general store that also sells weapons, the only resupply point in the park.",
   "tip": "Body armor is sold at gun stores (starting at about $250) and has to be equipped manually.",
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
   "description": "Artist streetwear; shop only open with the Ultimate Edition.",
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
   "description": "Ready-to-wear chain with locations in several neighborhoods (Southside, Peacock Bay, Tequesta, Decor District, Ocean Beach).",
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
   "description": "Italian luxury; other stores in Capri, Decor District and Waning Sands.",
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
   "description": "High-end boutique in downtown Capri.",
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
   "description": "Shopping mall with several clothing stores and jewelry stores.",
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
   "description": "Cheap thrift store, handy early in the game.",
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
   "description": "Beach shop in the Keys.",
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
   "description": "Barber with creative cuts; no makeup or nails.",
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
   "description": "Full-service salon (hair, beard, makeup, nails) exclusive to the Ultimate Edition.",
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
   "description": "Ultimate Edition tattoo parlor: more than 50 exclusive designs.",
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
   "description": "Tattoo artist in the Keys.",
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
   "description": "Downtown tattoo artist.",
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
   "description": "Tuner specializing in luxury cars: Pro Builds kits, exclusive paint jobs and parts.",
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
   "description": "Off-road shop in north Port Gellhorn.",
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
   "description": "Tuning shop, with vehicle rentals.",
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
   "description": "All-purpose shop on the west side of the city.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Coastal Auto Care",
   "category": "shop-mods",
   "region": "Key Lento (southwest)",
   "x": 48.5,
   "y": 89,
   "description": "The only shop in the Keys.",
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
   "description": "Shop focused on classic cars.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "One-Eyed Willie's Auto Shop",
   "category": "shop-mods",
   "region": "north of Lake Leonida",
   "x": 58.6,
   "y": 21.2,
   "description": "Rural shop north of the lake.",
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
   "description": "Motorcycle shop in the northwest.",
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
   "description": "Quick paint job to lose a wanted level (19 Pay 'n' Spray locations in the state).",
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
   "description": "Track south of town: intro lap, the Keep it PG amateur series then 11 races, plus timed events (circuit and drag).",
   "tip": "A win more than covers the entry fee and the rental.",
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
   "description": "Motocross and mud club: Billy's side story starting in Chapter 2, eight races, bike rentals.",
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
   "description": "Stock car oval: two demolition races and a time trial.",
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
   "region": "Hamlet (west)",
   "x": 48,
   "y": 71.5,
   "description": "Small oval with Oval and Figure 8 races.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Hit 'N' Run VC (street races)",
   "category": "activity",
   "region": "Vice City (Salton)",
   "x": 63,
   "y": 55,
   "description": "Starting point for several city races (Airport Run, Freeway Run, Shoreline).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ],
   "_k": "Hit 'N' Run VC (courses de rue)"
  },
  {
   "name": "Leaf Links Golf Club",
   "category": "activity",
   "region": "Vice City bay",
   "x": 78.5,
   "y": 38.7,
   "description": "Guarded private golf course: you have to get past security to play. Putting trains Concentration.",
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
   "description": "West coast golf course.",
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
   "region": "northeast of Lake Leonida",
   "x": 64.6,
   "y": 23.3,
   "description": "Golf course between the lake and Millport.",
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
   "description": "Dinosaur-themed mini golf (three mini golf courses in the game).",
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
   "region": "northwest of Vice City",
   "x": 54.8,
   "y": 45.6,
   "description": "Shooting range complex (8 courses) with medals.",
   "tip": "A $5 waiver is required at the entrance; 42 gold medals in total across the two complexes.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Rodgers Ranch & Shooting Range",
   "category": "activity",
   "region": "northeast of Port Gellhorn",
   "x": 24.9,
   "y": 27.3,
   "description": "Second shooting complex (7 themed courses: saloon, zombies, aliens...).",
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
   "description": "The most expensive of the game's nine gyms ($1,800, one-time payment good for both Jason and Lucia). Weight training increases Health.",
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
   "description": "Open-air gym on the beach, next to the beach volleyball courts.",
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
   "description": "Strip club open from Chapter 1.",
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
   "description": "Nightclub; scanning the red poster at the entrance unlocks a hidden radio station.",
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
   "description": "Story-related club.",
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
   "description": "Cabaret with a pool table: a regular there is one of the opponents required for 100%.",
   "tip": "Beat him before the end of Chapter 2, otherwise you have to wait for the reopening.",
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
   "description": "Bar in the Keys, setting for several Chapter 1 missions, pool table.",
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
   "description": "Tavern with a pool opponent.",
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
   "region": "west of Vice City (Balsero)",
   "x": 50.5,
   "y": 48.5,
   "description": "Flea market: pool, stalls, drone racing.",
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
   "description": "Bret Vogel's cabin: starting point for hunts (Jason, from Chapter 2) and game fence.",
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
   "description": "Northern hunting area; a legendary deer roams farther west.",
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
   "description": "Swamp hunting area (albino alligators in the vicinity).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  },
  {
   "name": "Fishing: Jason's dock",
   "category": "activity",
   "region": "Key Lento",
   "x": 54.6,
   "y": 83.4,
   "description": "First fishing spot in the game; 35 species and 36 'hotspot' areas spread across the whole map.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ],
   "_k": "Pêche : ponton de Jason"
  },
  {
   "name": "Fishing: Largemouth Bass (Lake Tallaloko)",
   "category": "activity",
   "region": "Mount Kalaga National Park",
   "x": 60,
   "y": 13,
   "description": "Freshwater hotspot in the mountains.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ],
   "_k": "Pêche : Largemouth Bass (Lake Tallaloko)"
  },
  {
   "name": "Top Fun Drones - Manifest Canyon",
   "category": "activity",
   "region": "Kelly County",
   "x": 27.8,
   "y": 24.6,
   "description": "One of the 14 drone racing sites (3 courses each).",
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
   "description": "Beach sports courts; whether tennis is playable is still debated between guides.",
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
   "description": "Outdoor movie theater, with a stunt jump next to the snack bar.",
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
   "description": "Downtown movie theater.",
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
   "region": "Southwest Grassrivers",
   "x": 37,
   "y": 77,
   "description": "Gang hideout recommended as a first target: cash, a safe and drugs to resell.",
   "tip": "About $1,000 to $2,000 per run according to guides.",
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
   "description": "Two safes: the one in the office has to be cracked (about $2,500), the one in the dock warehouse opens with 6769 (about $5,000).",
   "tip": "The code is written on a notepad in the office.",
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
   "description": "Small safe to crack (about $900).",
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
   "description": "Safe under the microwave, code 1819 (email on the kitchen computer).",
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
   "description": "Garage safe, code 7777 painted on the wall.",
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
   "description": "Two safes (code 6823 for the upstairs one) and a wall map giving the codes for other hideouts.",
   "tip": "Do this one first in Port Gellhorn.",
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
   "description": "Kolt & Associates hideout: the lieutenant's safe (code 6969) and the unique Scrapper VF5C suppressed SMG.",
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
   "description": "Office safe, code 0300.",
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
   "region": "north coast (Bonanza)",
   "x": 42,
   "y": 5.1,
   "description": "Big safe (about $14,000); the code changes depending on your save, so read the green sticky note or use a sticky bomb.",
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
   "description": "Office safe, code 5800, about $9,000.",
   "tip": "Get in through the section of fence without barbed wire, near the Pay 'n' Spray.",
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
   "description": "Pawnshop and Smash 'n' Grab target (from mid-Chapter 2): $4,500 to $12,000.",
   "tip": "Also open the safe in the back room to complete the robbery.",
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
   "description": "Fence and Smash 'n' Grab target (36 jewelry stores/pawnshops in the game).",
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
   "description": "Diner where the robbery spree in the Breakfast Run mission starts; small stores don't pay much (a few hundred dollars).",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Kenton (treasure dives)",
   "category": "money",
   "region": "Key Lento",
   "x": 57.4,
   "y": 84,
   "description": "Gives out the underwater treasure hunts: safe money early in the game.",
   "tip": "First wreck around $1,400 according to one guide.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ],
   "_k": "Kenton (plongées au trésor)"
  },
  {
   "name": "Urca de Cinco Torres (wreck)",
   "category": "money",
   "region": "south of Key Lento",
   "x": 53,
   "y": 90,
   "description": "Galleon wreck with six of Kenton's treasures.",
   "tip": "Grab some diving gear near Jason's house.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ],
   "_k": "Urca de Cinco Torres (épave)"
  },
  {
   "name": "Moses (car resale)",
   "category": "money",
   "region": "Port Gellhorn",
   "x": 21,
   "y": 34.3,
   "description": "Chapter 2 vehicle fence: $1,000 to $5,000 per car in good condition.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ],
   "_k": "Moses (revente de voitures)"
  },
  {
   "name": "Randy - Leonida Auto World",
   "category": "money",
   "region": "west of Vice City",
   "x": 52.2,
   "y": 47.8,
   "description": "List of cars to steal (Chapter 3): more than $30,000 per delivery according to guides.",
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
   "description": "Jewelry fence: $10,000 to $25,000 per job in Chapter 3.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ]
  },
  {
   "name": "Towable ATMs (Key Lento)",
   "category": "money",
   "region": "Key Lento",
   "x": 55,
   "y": 83.4,
   "description": "127 towable ATMs in the state; three in Key Lento.",
   "tip": "You need a vehicle with a winch or a hook.",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtaboom.com/how-to-make-money-fast-and-early-in-gta-6-725c"
   ],
   "_k": "ATM remorquables (Key Lento)"
  },
  {
   "name": "Mile Zero Air Station",
   "category": "vehicle",
   "region": "Goose Key (Keys)",
   "x": 16.8,
   "y": 87.9,
   "description": "Naval air base: P-996 Lazer jets (and a Rhino tank according to one site) accessible from Chapter 1.",
   "tip": "Force the main gate; expect a high wanted level.",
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
   "description": "Free 1996 Pegassi Infernus on the 7th floor of the impound lot; it's also on Randy's list.",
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
   "description": "Unique Thrax hypercar in a garage on the island.",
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
   "description": "Airfield where you'll find the Blazing Mallard, a unique plane with a flame paint job.",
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
   "description": "Black and white Impaler police car to steal from the impound lot (Billy side mission).",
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
   "description": "Dealership: nothing to buy in story mode, but the Pfister Growler from Randy's list is on display there starting in Chapter 3.",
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
   "description": "Dominator GT convertibles to take in front of the dealership (cloned key required).",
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
   "description": "Dirt bike rentals (Manchez, Sanchez).",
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
   "description": "One of the 273 'standout' vehicles (unique collectible versions).",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Grenade launcher + body armor",
   "category": "weapon",
   "region": "Port Gellhorn (west)",
   "x": 18,
   "y": 31,
   "description": "Stash containing a grenade launcher and free body armor.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ],
   "_k": "Lance-grenades + gilet pare-balles"
  },
  {
   "name": "SM69 sniper rifle (early game)",
   "category": "weapon",
   "region": "Key Lento",
   "x": 52,
   "y": 86,
   "description": "Sniper rifle you can get very early in the Keys.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ],
   "_k": "Fusil de sniper SM69 (début de partie)"
  },
  {
   "name": "Rocket launcher (wreck)",
   "category": "weapon",
   "region": "northwest coast",
   "x": 31,
   "y": 8,
   "description": "Rocket launcher and diving suit in a wreck.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ],
   "_k": "Lance-roquettes (épave)"
  },
  {
   "name": "Sticky bombs",
   "category": "weapon",
   "region": "south of Vice City",
   "x": 59,
   "y": 68,
   "description": "Crate of sticky bombs (useful for safes without a code), with a .50 pistol nearby.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ],
   "_k": "Bombes collantes"
  },
  {
   "name": "Laird 350 rifle (watchtower)",
   "category": "weapon",
   "region": "Grassrivers",
   "x": 32,
   "y": 66,
   "description": "Precision rifle at the top of a tower.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ],
   "_k": "Fusil Laird 350 (tour de guet)"
  },
  {
   "name": "Body armor in police trunks",
   "category": "weapon",
   "region": "Vice City",
   "x": 67,
   "y": 48,
   "description": "Patrol car trunks often contain body armor; the slim jim (Chapter 2) lets you open them quietly. No classic health pickups reported: you heal with food and items.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/",
    "https://beebom.com/gta-6-body-armor/"
   ],
   "_k": "Gilets dans les coffres de police"
  },
  {
   "name": "Dock Ring (WAiNK Landmark)",
   "category": "collectible",
   "region": "Vice City (Shoreline)",
   "x": 74,
   "y": 51.8,
   "description": "Ferris wheel to scan from the end of Downtown's east pier.",
   "tip": "Back up until the whole wheel is in frame.",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Vice City Sign (WAiNK Landmark)",
   "category": "collectible",
   "region": "west of VCIA",
   "x": 42.9,
   "y": 55,
   "description": "Giant letters between Three Toe Lake and the airport.",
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
   "description": "Meditation spot at the top of the Mount Kalaga climb.",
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
   "description": "Meditation on the balcony of Jason's house.",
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
   "description": "First of the 7 book swap boxes.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "name": "Albany Hotel (style magazine)",
   "category": "collectible",
   "region": "Vice Beach (Washington Beach)",
   "x": 89.9,
   "y": 42.5,
   "description": "Lucia's Pixie Cut magazine on the rooftop terrace, near the hot tub.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ],
   "_k": "Albany Hotel (magazine de style)"
  },
  {
   "name": "Atlantis Hotel (Silver Lalo Velasco card)",
   "category": "collectible",
   "region": "Vice Beach (Ocean Beach)",
   "x": 89.5,
   "y": 50.4,
   "description": "Card from the Liberty City Swingers set on the 2nd-level walkway.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/",
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ],
   "_k": "Atlantis Hotel (carte Silver Lalo Velasco)"
  },
  {
   "name": "Bobcat Dive Site",
   "category": "collectible",
   "region": "off Bobcat Key",
   "x": 15,
   "y": 66.5,
   "description": "Kenton wreck site with six treasures.",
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
   "description": "Main airport; off-limits runway (instant 3 stars for crossing a barrier). Train station and Metro Mover to the east.",
   "tip": "No click-to-fast-travel: you skip trips by taxi (Paradise Taxi, +$100) or RydeMe.",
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
   "description": "Transit hub: train, metro and Metro Mover.",
   "tip": "Buses and trains run on schedules; hold Down on the D-pad to see nearby stops.",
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
   "description": "West coast train station (25 stations across the five counties according to one guide).",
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
   "description": "Ambrosia's train station.",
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
   "description": "Northeastern train station.",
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
   "description": "Capri's train station.",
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
   "description": "Waxman Island - Dalton Island ferry (about $50).",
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
   "description": "Brian Heder's boatyard, base for the Chapter 1 missions.",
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
   "region": "Vice Beach (south)",
   "x": 84.9,
   "y": 53.1,
   "description": "Main marina on the barrier island (19 marinas in total).",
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
   "description": "Wild Hog Point's airfield.",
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
   "description": "Grass airstrip in the Grassrivers (Pilot Pete's deliveries in Chapter 4).",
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
   "description": "Private airfield.",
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
   "description": "Main hospital; setting for the Discharge Time mission.",
   "tip": "",
   "confidence": "high",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Vice Beach Hospital",
   "category": "service",
   "region": "Vice Beach (north)",
   "x": 82.3,
   "y": 40.8,
   "description": "Hospital on the barrier island.",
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
   "description": "Hospital in the center of the state.",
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
   "description": "Belville's hospital.",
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
   "description": "Respawn point for the Keys.",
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
   "description": "Police headquarters (21 police and sheriff stations in the state).",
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
   "description": "Police station, impound lot next door.",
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
   "description": "Police station in the Keys.",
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
   "description": "State prison north of Buckskin Swamp.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Leonida Penitentiary",
   "category": "service",
   "region": "Hamlet (north)",
   "x": 51.8,
   "y": 68.8,
   "description": "Penitentiary Lucia is released from at the start of the game.",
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
   "description": "National park lookout (WAiNK Landmark).",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Hoffman Observatory",
   "category": "viewpoint",
   "region": "south of the park",
   "x": 37.5,
   "y": 22.9,
   "description": "Hilltop observatory, with a view over the state's interior.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "St. Lucia Lighthouse",
   "category": "viewpoint",
   "region": "northeast coast",
   "x": 79.3,
   "y": 17.5,
   "description": "Lighthouse east of Millport.",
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
   "description": "Lighthouse on the southwestern point.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Catalan Key Lighthouse",
   "category": "viewpoint",
   "region": "Catalan Key",
   "x": 70.5,
   "y": 68.2,
   "description": "Lighthouse at the southern tip of the island, with a view of the skyline.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ],
   "_k": "Phare de Catalan Key"
  },
  {
   "name": "Seven Mile Bridge",
   "category": "viewpoint",
   "region": "Leonida Keys",
   "x": 43.2,
   "y": 91.3,
   "description": "Long, iconic bridge on Route 1A.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Isolated Lighthouses",
   "category": "viewpoint",
   "region": "far south",
   "x": 55.2,
   "y": 98.5,
   "description": "Isolated lighthouses out at sea south of Key Lento.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Allied Crystal (refinery)",
   "category": "viewpoint",
   "region": "Ambrosia",
   "x": 51,
   "y": 30.5,
   "description": "Sugar refinery that towers over Ambrosia.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ],
   "_k": "Allied Crystal (raffinerie)"
  },
  {
   "name": "Sahara Arena",
   "category": "viewpoint",
   "region": "Vice City (Downtown)",
   "x": 71.3,
   "y": 50.1,
   "description": "Large arena on the bay (WAiNK Landmark).",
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
   "description": "Baseball stadium.",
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
   "description": "Rooftop bar overlooking Shore Drive; having a cocktail there unlocks a trophy.",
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
   "description": "Marine park southeast of downtown.",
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
   "description": "Waterfront fun fair.",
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
   "description": "Giant statue on the north coast.",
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
   "description": "Red canyon with jumps, BASE jumping and the Red Rocks meditation.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Trash Island",
   "category": "viewpoint",
   "region": "off Port Gellhorn",
   "x": 7.7,
   "y": 28.8,
   "description": "Isolated garbage dump island.",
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
   "description": "Roadside attraction and souvenir shop.",
   "tip": "",
   "confidence": "medium",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "name": "Wildland Zoo",
   "category": "viewpoint",
   "region": "Vice City bay",
   "x": 75.7,
   "y": 49.9,
   "description": "Zoo near the docks.",
   "tip": "",
   "confidence": "low",
   "sources": [
    "https://gta6-maps.net/"
   ]
  }
 ],
 "collectibles": [
  {
   "type": "Trading cards",
   "count": 480,
   "reward": "18 sets; 15 complete sets required for 100% (IGN counts 481).",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://sixthstarguides.com/gta-6-collectibles/"
   ]
  },
  {
   "type": "Cocaine Flamingos",
   "count": 125,
   "reward": "100 required; each flamingo destroyed drops a package of cocaine you can sell.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://gameboost.com/blog/gta-6-collectibles-guide"
   ]
  },
  {
   "type": "WAiNK scans (Landmarks 31, Curiosities 35, Sculptures 23 + others)",
   "count": 89,
   "reward": "About 100 scans required; the total is debated between guides (89 to 112).",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://sixthstarguides.com/gta-6-collectibles/"
   ]
  },
  {
   "type": "Underwater discoveries (Kenton's treasures)",
   "count": 33,
   "reward": "7 sets of wrecks; all 33 count toward 100%; treasures to sell.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Magazines, books, comics + Book Swaps",
   "count": 34,
   "reward": "27 titles + 7 book swap boxes; 30 required.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "type": "Meditations",
   "count": 18,
   "reward": "18 meditations across 10 locations (8 count for each protagonist); 15 required.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Styles discovered (style magazines, tattoos, luxury watches)",
   "count": 79,
   "reward": "70 required; they unlock haircuts, makeup and tattoos.",
   "sources": [
    "https://gtadb.net/articles/gta-6-collectibles-guide/"
   ]
  },
  {
   "type": "Stunt jumps",
   "count": 397,
   "reward": "300 required (figure from a single guide; the third-party map consulted lists only 130).",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Basketball hoops",
   "count": 100,
   "reward": "90 required.",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Animals",
   "count": 255,
   "reward": "100 required.",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide"
   ]
  },
  {
   "type": "Vehicle models",
   "count": 277,
   "reward": "200 required.",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide"
   ]
  },
  {
   "type": "Unique playlists / hidden radio stations",
   "count": 2,
   "reward": "2 required (The Vault Radio, The Sniper of La Perle).",
   "sources": [
    "https://gameboost.com/blog/gta-6-collectibles-guide",
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Knife flights",
   "count": 40,
   "reward": "Count toward the Cunning Stunts trophy.",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Classic car parts",
   "count": 15,
   "reward": "4 cars to rebuild ('67 Transgressor, '70 Riata, '64 Mamba GT, Reynolds Kit Car).",
   "sources": [
    "https://gta6-maps.net/"
   ]
  },
  {
   "type": "Fishing spots (hotspots)",
   "count": 36,
   "reward": "35 species to catch.",
   "sources": [
    "https://gta6-maps.net/",
    "https://www.gtabase.com/gta-6/activities/"
   ]
  }
 ]
};
