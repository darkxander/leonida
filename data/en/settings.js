window.GTA6 = window.GTA6 || {};
window.GTA6.settings = {
 "categories": [
  {
   "id": "hdr",
   "title": "HDR, Console, and TV",
   "intro": "Key point: according to HDTVTest (Vincent Teoh), GTA 6 ignores the HDR calibration saved at the PS5 and Xbox system level; only the game's three sliders (Max Brightness, Black Levels, Paper White) matter, and they have no real unit: at 1,000, the sun only comes out at around 600 nits. Lowering Paper White darkens the whole image and also reduces the peak, hence the rule \"Max Brightness = about twice the TV's actual peak.\" Guides published before or right at launch (\"set Max Brightness to the TV's actual peak\") are contradicted by these measurements. The values below are starting points for a dark room; many players (ResetEra) find 35/20 too dark and raise Paper White to 40-50.",
   "settings": [
    {
     "name": "HDR (PS5 / PS5 Pro)",
     "path": "PS5: Settings > Screen and Video > Video Output > HDR",
     "recommended": "On When Supported",
     "default": null,
     "why": "Only outputs HDR when the content calls for it; \"Always On\" also converts SDR menus and apps. Beebom instead recommends \"Always On,\" a minority view.",
     "platform": "PS5",
     "confidence": "high",
     "sources": [
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://beebom.com/gta-6-best-ps5-settings/"
     ]
    },
    {
     "name": "Adjust HDR (PS5 console calibration)",
     "path": "PS5: Settings > Screen and Video > Video Output > Adjust HDR",
     "recommended": "Do it once for other games; no measured effect on GTA 6",
     "default": null,
     "why": "Almost every guide recommends it, but HDTVTest says GTA 6 doesn't read these values. Do it anyway (useful elsewhere), without expecting any change in this game.",
     "platform": "PS5",
     "confidence": "medium",
     "sources": [
      "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
      "https://www.pushsquare.com/guides/gta-6-hdr-settings",
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings"
     ],
     "_k": "Ajuster le HDR (calibrage console PS5)"
    },
    {
     "name": "Resolution, VRR, ALLM, 120 Hz Output, Deep Color, RGB Range",
     "path": "PS5: Settings > Screen and Video > Video Output",
     "recommended": "Everything on Automatic",
     "default": "Automatic",
     "why": "The game is locked at 30 fps: VRR and 120 Hz do nothing here but don't hurt. One French guide suggests turning off 120 Hz only if you see screen tearing.",
     "platform": "PS5",
     "confidence": "high",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://beebom.com/gta-6-best-ps5-settings/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Résolution, VRR, ALLM, Sortie 120 Hz, Deep Color, Plage RVB"
    },
    {
     "name": "Allow HDR10 / Allow 4K / ALLM / VRR",
     "path": "Xbox: Settings > General > TV & display options > Video modes",
     "recommended": "Everything on; 4K UHD resolution (Series X), 120 Hz if available",
     "default": null,
     "why": "Basic settings so the console sends a low-latency 4K HDR signal. VRR changes nothing at 30 fps.",
     "platform": "Xbox",
     "confidence": "high",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://pixelnitro.com/gta-6-brightness-and-contrast-calibration-best-hdr-settings-for-ps5-and-xbox-2026-guide/"
     ]
    },
    {
     "name": "Calibrate HDR for games (Xbox)",
     "path": "Xbox: Settings > General > TV & display options > Calibrate HDR for games",
     "recommended": "Do it once; no measured effect on GTA 6",
     "default": null,
     "why": "Same finding as on PS5: according to HDTVTest, the game only uses its own sliders.",
     "platform": "Xbox",
     "confidence": "medium",
     "sources": [
      "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
      "https://www.purexbox.com/news/2026/11/hdr-expert-shares-their-three-recommended-display-settings-for-gta-6",
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/"
     ],
     "_k": "Étalonner le HDR pour les jeux (Xbox)"
    },
    {
     "name": "Dolby Vision for Gaming (Xbox)",
     "path": "Xbox: Settings > General > TV & display options > Video modes",
     "recommended": "Unverified: stick with HDR10 by default, compare if your TV supports it",
     "default": null,
     "why": "Sources contradict each other: PowerUpGaming and zero1 say to turn it on or test it, while another guide claims (wrongly for the console in general) that the Xbox has no Dolby Vision output. No reliable measurements for GTA 6; turn it off if you capture or stream.",
     "platform": "Xbox",
     "confidence": "low",
     "sources": [
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.rosenberryrooms.com/best-xbox-settings-for-gta-6-graphics-resolution-and-hdr/"
     ]
    },
    {
     "name": "TV picture mode",
     "path": "TV: Picture > Mode",
     "recommended": "Game Mode",
     "default": null,
     "why": "Reduces display latency; guides are unanimous.",
     "platform": "TV",
     "confidence": "high",
     "sources": [
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Mode d'image du téléviseur"
    },
    {
     "name": "TV HDR tone mapping",
     "path": "TV: Game Mode HDR settings",
     "recommended": "HGiG on, Dynamic Tone Mapping off (Sony: \"Gradation Preferred\")",
     "default": null,
     "why": "Avoids double tone mapping; recommended by the Rockstar support page cited by TechTimes and by HDTVTest. Some LG OLED players find HGiG too dark with 35/20 and switch back to DTM: it's better to raise Paper White.",
     "platform": "TV",
     "confidence": "high",
     "sources": [
      "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://playfront.de/en/gta-6-hdr-kalibrierung-fehlerhaft-diese-werte-muesst-ihr-einstellen/",
      "https://www.resetera.com/threads/hdtvtest-gta-6s-hdr-calibration-is-broken-heres-what-to-do-instead.1693016/"
     ],
     "_k": "Tone mapping HDR du téléviseur"
    },
    {
     "name": "TV picture processing",
     "path": "TV: Picture > Advanced Settings",
     "recommended": "Motion smoothing, dynamic contrast, noise reduction, power saving: off; neutral sharpness; Warm color temperature",
     "default": null,
     "why": "These processing features add latency or distort the HDR image. On mini-LED, set local dimming to Medium or High.",
     "platform": "TV",
     "confidence": "high",
     "sources": [
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://pixelnitro.com/gta-6-brightness-and-contrast-calibration-best-hdr-settings-for-ps5-and-xbox-2026-guide/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
     ],
     "_k": "Traitements d'image du téléviseur"
    },
    {
     "name": "HDR (in-game)",
     "path": "Pause > Settings > Display > HDR",
     "recommended": "On for a decent HDR TV; Off for an entry-level HDR display (~300-400 nits)",
     "default": "On",
     "why": "HDR is on by default. On very dim panels, players see no benefit; SDR may then be preferable.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-hdr-calibration-display-settings/",
      "https://www.pushsquare.com/guides/gta-6-hdr-settings",
      "https://pixelnitro.com/gta-6-brightness-and-contrast-calibration-best-hdr-settings-for-ps5-and-xbox-2026-guide/"
     ],
     "_k": "HDR (en jeu)"
    },
    {
     "name": "HDR Calibration: default values",
     "path": "Pause > Settings > Display > HDR Calibration",
     "recommended": "Change it (see the following rows)",
     "default": "Max Brightness 600 / Black Levels 50 / Paper White 50",
     "why": "At default, HDTVTest measures midtones around 350 nits (target 203 nits): a washed-out image in a dark room. R1 cycles through the test images, Triangle hides the interface.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://allthings.how/gta-6-hdr-calibration-display-settings/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
      "https://playfront.de/en/gta-6-hdr-kalibrierung-fehlerhaft-diese-werte-muesst-ihr-einstellen/"
     ],
     "_k": "HDR Calibration : valeurs par défaut"
    },
    {
     "name": "HDR Calibration: TVs of 1,000 nits and up (mini-LED, QD-OLED, high-end OLED)",
     "path": "Pause > Settings > Display > HDR Calibration",
     "recommended": "Max Brightness 2000 / Black Levels 20 / Paper White 35 (dark room)",
     "default": "600 / 50 / 50",
     "why": "HDTVTest reference values, echoed by Push Square, Pure Xbox, zero1, and PlayFront. On mini-LED or in a bright room, several players prefer Paper White 45-50 and Black Levels 40-50 (PowerUpGaming gives 1000-2000 / 40-60 / 45-55 for LED and mini-LED).",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
      "https://www.pushsquare.com/guides/gta-6-hdr-settings",
      "https://www.purexbox.com/news/2026/11/hdr-expert-shares-their-three-recommended-display-settings-for-gta-6",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://playfront.de/en/gta-6-hdr-kalibrierung-fehlerhaft-diese-werte-muesst-ihr-einstellen/",
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://www.resetera.com/threads/hdtvtest-gta-6s-hdr-calibration-is-broken-heres-what-to-do-instead.1693016/"
     ],
     "_k": "HDR Calibration : TV de 1 000 nits et plus (mini-LED, QD-OLED, OLED haut de gamme)"
    },
    {
     "name": "HDR Calibration: OLEDs of about 700-900 nits",
     "path": "Pause > Settings > Display > HDR Calibration",
     "recommended": "Max Brightness 1300-1600 (up to 1800) / Black Levels 20 / Paper White 35",
     "default": "600 / 50 / 50",
     "why": "\"Twice the actual peak\" rule (PlayFront: 1400-1600 on a 760-nit Sony A83J; community calculator: 1200 for an LG B4). Disagreement: PowerUpGaming suggests 800-1400 / 15-30 / 40-50, and a Push Square reader on an LG OLED uses 1800 / 40 / 40 because shadows get crushed below 40. Raise Black Levels if night scenes are unreadable.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://playfront.de/en/gta-6-hdr-kalibrierung-fehlerhaft-diese-werte-muesst-ihr-einstellen/",
      "https://gtavihdrsettings.xyz/",
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://www.pushsquare.com/guides/gta-6-hdr-settings",
      "https://www.resetera.com/threads/hdtvtest-gta-6s-hdr-calibration-is-broken-heres-what-to-do-instead.1693016/"
     ],
     "_k": "HDR Calibration : OLED d'environ 700-900 nits"
    },
    {
     "name": "HDR Calibration: LED TVs of about 600 nits",
     "path": "Pause > Settings > Display > HDR Calibration",
     "recommended": "Max Brightness 1200 / Black Levels 20-40 / Paper White 35-45; otherwise keep 600 / 50 / 50",
     "default": "600 / 50 / 50",
     "why": "Doubling rule given by Pure Xbox for displays under 1,000 nits. Poorly verified: the author sees little difference on a 600-nit TV, and one reader (~700-nit TV) reports banding and darker shadows. On LCD, don't lower Black Levels too much.",
     "platform": "all",
     "confidence": "low",
     "sources": [
      "https://www.purexbox.com/news/2026/11/hdr-expert-shares-their-three-recommended-display-settings-for-gta-6",
      "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
      "https://www.pushsquare.com/guides/gta-6-hdr-settings"
     ],
     "_k": "HDR Calibration : LED d'environ 600 nits"
    },
    {
     "name": "Black Levels: how to set it",
     "path": "Pause > Settings > Display > HDR Calibration",
     "recommended": "With the lights off, start at 0 and raise it until the checkerboard is just barely visible (often ~20 on OLED)",
     "default": "50",
     "why": "HDTVTest method. The slider only really does anything below 50; 50 suits a bright room or an LCD. Note: the prologue scene reportedly has a different black level from the rest of the game (forum comment, unverified).",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
      "https://playfront.de/en/gta-6-hdr-kalibrierung-fehlerhaft-diese-werte-muesst-ihr-einstellen/",
      "https://www.resetera.com/threads/hdtvtest-gta-6s-hdr-calibration-is-broken-heres-what-to-do-instead.1693016/"
     ],
     "_k": "Black Levels : méthode de réglage"
    },
    {
     "name": "Paper White: how the slider works",
     "path": "Pause > Settings > Display > HDR Calibration",
     "recommended": "35 in a dark room, 40-45 in moderate light, 50 in a bright room",
     "default": "50",
     "why": "Acts as overall brightness: every 5-point drop darkens the image by about 17% and also lowers the peak, hence the higher Max Brightness. Disagreement: pre-launch guides talk about 100-200 nits (PixelNitro, jeuxvideo.com forum 120-150), whereas the actual slider runs from about 25 to 55 with no unit.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
      "https://gtavihdrsettings.xyz/",
      "https://pixelnitro.com/gta-6-brightness-and-contrast-calibration-best-hdr-settings-for-ps5-and-xbox-2026-guide/",
      "https://www.jeuxvideo.com/forums/42-3010011-77541869-1-0-1-0-quels-reglages-graphiques.htm"
     ],
     "_k": "Paper White : logique du curseur"
    },
    {
     "name": "Brightness Calibration (SDR display or HDR off)",
     "path": "Pause > Settings > Display > HDR set to Off > Brightness Calibration",
     "recommended": "Brightness Level set so the Rockstar logo is barely visible",
     "default": "15",
     "why": "With HDR off, the HDR Calibration row is replaced by this standard calibration. Single source for the default value.",
     "platform": "all",
     "confidence": "low",
     "sources": [
      "https://www.theclick.gg/gta-6-brightness-settings/",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/"
     ],
     "_k": "Brightness Calibration (écran SDR ou HDR coupé)"
    },
    {
     "name": "Safe Zone",
     "path": "Pause > Settings > Display > Safe Zone",
     "recommended": "Adjust only if the minimap or cash is cut off by the edges",
     "default": null,
     "why": "Corrects overscan on some TVs; also turn off overscan on the TV itself.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://allthings.how/gta-6-hdr-calibration-display-settings/"
     ]
    }
   ]
  },
  {
   "id": "graphismes",
   "title": "Graphics Modes and Visual Effects",
   "intro": "Verified: there is no Performance/Quality mode on console. Digital Foundry confirms 30 fps on PS5, PS5 Pro, Series X, and Series S, with no 40 or 60 fps mode; about 1440p internal on PS5 and Series X, about 720p on Series S, and on PS5 Pro an image close to 4K via PSSR with ray-traced shadows, all applied automatically. The only visual settings are in Display > Visual Effects. No slider for field of view (FOV), film grain, chromatic aberration, or depth of field.",
   "settings": [
    {
     "name": "Graphics mode / frame rate",
     "path": "No menu",
     "recommended": "Nothing to set: locked at 30 fps on all consoles",
     "default": "30 fps",
     "why": "Articles that mention a 60 fps mode or a Performance mode are wrong. The PS5 Pro holds 30 fps better (dips to around 24 fps only in explosion stress tests), while the base PS5 has frequent small drops.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://gta-vi.io/news/gta6-digital-foundry-30fps-all-consoles",
      "https://www.tweaktown.com/news/114763/gta-6-deemed-the-single-most-visually-striking-game-of-the-generation-by-tech-experts/index.html",
      "https://guides-factory.com/guides/gta-6-performance",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
     ],
     "_k": "Mode graphique / fréquence d'images"
    },
    {
     "name": "PS5 Pro enhancements (PSSR, ray-traced shadows)",
     "path": "No menu",
     "recommended": "Automatic; leave the PS5 resolution on Automatic",
     "default": "On",
     "why": "No in-game option controls them.",
     "platform": "PS5",
     "confidence": "high",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://www.tweaktown.com/news/114763/gta-6-deemed-the-single-most-visually-striking-game-of-the-generation-by-tech-experts/index.html"
     ],
     "_k": "Améliorations PS5 Pro (PSSR, ombres ray tracing)"
    },
    {
     "name": "Motion Blur Strength",
     "path": "Pause > Settings > Display > Visual Effects > Motion Blur Strength",
     "recommended": "0 for the sharpest image; 1 or 2 if 30 fps feels choppy",
     "default": "3 (scale up to 10)",
     "why": "The most-cited setting, including on TikTok. Disagreement: 0 (KeenGamer, Red Bull, TheGamer, TikTok) versus 1-2 (zero1, gta6france) because a little blur hides the judder; one lone article suggests 7 (little corroboration). One options list gives a range of 3 to 10, contradicted by Engadget and the others, who confirm that 0 turns the effect off.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.engadget.com/2321944/gta-6-how-to-adjust-turn-off-blur-motion/",
      "https://www.makeuseof.com/gta-6-settings-worth-changing/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.tiktok.com/@unholymac/video/7709491058454908192",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes",
      "https://fr.gamegpu.com/news/igry/gta-vi-pozvolyaet-uluchshit-vizualnoe-vospriyatie-30-fps-odnoj-nastrojkoj",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ],
     "_k": "Motion Blur Strength (Flou de mouvement)"
    },
    {
     "name": "Hit Effects Intensity",
     "path": "Pause > Settings > Display > Visual Effects",
     "recommended": "3 or 4",
     "default": "5 (maximum)",
     "why": "Reduces flashes and distortion during shootouts without removing them.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-hdr-calibration-display-settings/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Hit Effects Intensity (Effets d'impact)"
    },
    {
     "name": "Player Status Effects Intensity",
     "path": "Pause > Settings > Display > Visual Effects",
     "recommended": "3 or 4",
     "default": "5 (maximum)",
     "why": "Tones down the screen filters when health is low.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://allthings.how/gta-6-hdr-calibration-display-settings/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Player Status Effects Intensity (Effets d'état du joueur)"
    },
    {
     "name": "Awareness Effects Intensity",
     "path": "Pause > Settings > Display > Visual Effects",
     "recommended": "Leave at 5, or 3-4 depending on preference",
     "default": "5",
     "why": "These are the screen-edge alerts (police, off-screen threats): useful, so don't lower them too much.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://allthings.how/gta-6-accessibility-options/"
     ]
    },
    {
     "name": "Brightness Reduction",
     "path": "Pause > Settings > Display > Visual Effects",
     "recommended": "Off; On only if headlights and flashes dazzle you",
     "default": "Off",
     "why": "Dims bright light sources; doesn't fix a bad calibration. Disagreement: zero1 says Off, Red Bull says On.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://allthings.how/gta-6-hdr-calibration-display-settings/",
      "https://www.theclick.gg/gta-6-brightness-settings/"
     ]
    },
    {
     "name": "Flashbang",
     "path": "Pause > Settings > Display > Visual Effects",
     "recommended": "Toned-down version if the white flash bothers you",
     "default": "Bright",
     "why": "Eye-comfort option, especially on OLED in the dark.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-hdr-calibration-display-settings/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings"
     ]
    },
    {
     "name": "High Contrast Shaders",
     "path": "Pause > Settings > Display",
     "recommended": "Off, unless needed for accessibility",
     "default": "Off",
     "why": "Strongly colors characters and interactive objects: very readable but distorts the image. Disagreement: KeenGamer and Red Bull recommend On, zero1 Off unless needed.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "High Contrast Shaders (Shaders à contraste élevé)"
    },
    {
     "name": "Blood & Gore Intensity / Dismemberment",
     "path": "Pause > Settings > Display > Visual Effects",
     "recommended": "Depending on preference",
     "default": "High / On",
     "why": "No performance impact; lower it for a less violent look.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://allthings.how/gta-6-hdr-calibration-display-settings/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings"
     ]
    },
    {
     "name": "Field of view (FOV), film grain, chromatic aberration",
     "path": "No menu",
     "recommended": "Unavailable on console",
     "default": null,
     "why": "None of these sliders exist in the console version.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://cryptogames.gg/gta-6-camera-settings-height-follow-speed-fov/"
     ],
     "_k": "Champ de vision (FOV), grain, aberration chromatique"
    }
   ]
  },
  {
   "id": "conduite",
   "title": "Driving: Camera, Steering, Controller",
   "intro": "Driving settings are spread across four tabs (Camera, Controller, Gameplay, Audio). There is no driving aid like traction control, and no dedicated steering sensitivity: steering is adjusted only through the left stick deadzone. No official cockpit view either. Deadzone values are the main point of disagreement between guides.",
   "settings": [
    {
     "name": "Height (All Vehicles) (vehicle camera height)",
     "path": "Pause > Settings > Camera > Land & Water Vehicles > Height (All Vehicles)",
     "recommended": "High",
     "default": "Medium (2 out of 3)",
     "why": "Raises the camera so the back of the car hides less of the road and traffic. Also applies to aircraft.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://space4games.com/en/games-en/gta-6-driving-camera-steering-settings/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ],
     "_k": "Height (All Vehicles) (Hauteur de caméra en véhicule)"
    },
    {
     "name": "Follow Delay (Driver)",
     "path": "Pause > Settings > Camera > Land & Water Vehicles",
     "recommended": "0",
     "default": "0",
     "why": "The camera returns behind the car as soon as you release the right stick. Already at 0 by default: just check it.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://space4games.com/en/games-en/gta-6-driving-camera-steering-settings/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://cryptogames.gg/gta-6-camera-settings-height-follow-speed-fov/"
     ]
    },
    {
     "name": "Horizontal / Vertical Follow Speed (Driver)",
     "path": "Pause > Settings > Camera > Land & Water Vehicles",
     "recommended": "10 (fast return); drop to 6-8 if the recentering bothers you",
     "default": "10 / 10",
     "why": "Sets the speed of automatic recentering. Disagreement: a viral post on X recommends setting everything to 0 to remove automatic recentering (fully manual camera); guides recommend keeping a fast return. A matter of taste.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://space4games.com/en/games-en/gta-6-driving-camera-steering-settings/",
      "https://allthings.how/gta-6-driving-settings-explained/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://x.com/techdroider/status/2124215151083860015",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ]
    },
    {
     "name": "Follow Speed / Follow Delay (Passenger)",
     "path": "Pause > Settings > Camera > Land & Water Vehicles",
     "recommended": "Leave at default",
     "default": "4 / 4 / delay 10",
     "why": "Only applies when you're a passenger.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-driving-settings-explained/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/"
     ]
    },
    {
     "name": "Cinematic Vehicle Crash Frequency (cinematic crash camera)",
     "path": "Pause > Settings > Camera > Cinematic",
     "recommended": "Lowest value (0 or 1 depending on the source)",
     "default": "3",
     "why": "Removes the slow-motion shots that interrupt driving at every impact, especially in chases. The exact scale is disputed (1-5 according to one options list, 0 cited elsewhere).",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ],
     "_k": "Cinematic Vehicle Crash Frequency (Caméra d'accident cinématique)"
    },
    {
     "name": "Camera Shake",
     "path": "Pause > Settings > Camera > Comfort > Camera Shake",
     "recommended": "Off",
     "default": "On",
     "why": "Removes shaking during impacts and explosions; steadier image at 30 fps.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.thegamer.com/grand-theft-auto-6-gta-best-settings-to-change/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/"
     ],
     "_k": "Camera Shake (Tremblements de caméra)"
    },
    {
     "name": "Deadzone (Left Stick)",
     "path": "Pause > Settings > Controller > DualSense Wireless Controller Features (Xbox: controller features section)",
     "recommended": "Two schools of thought: 1-2 for snappier steering; 6-7 if the car overreacts to the slightest movement",
     "default": "4",
     "why": "This is the only steering setting. Clear disagreement: GamesFuze (0-2) and Dexerto (2) lower it, MakeUseOf and TheGamer raise it to 7 to limit oversteer. Both are defensible: test on the same road, changing one notch at a time. Default value is 4 according to most sources, 5 according to one options list.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://gamesfuze.com/guides/gta-6-how-to-improve-driving-best-settings/",
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://www.makeuseof.com/gta-6-settings-worth-changing/",
      "https://www.thegamer.com/grand-theft-auto-6-gta-best-settings-to-change/",
      "https://space4games.com/en/games-en/gta-6-driving-camera-steering-settings/",
      "https://allthings.how/gta-6-driving-settings-explained/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ],
     "_k": "Deadzone (Left Stick) (Zone morte du stick gauche)"
    },
    {
     "name": "Adaptive Speed Limiter",
     "path": "Pause > Settings > Controller > DualSense Wireless Controller Features > Adaptive Speed Limiter",
     "recommended": "Off for spirited driving; On to drive without attracting the police",
     "default": "On",
     "why": "Creates a resistance point on R2 that holds the car at a speed suited to the road; you have to push through it to accelerate fully. DualSense feature, not confirmed on Xbox.",
     "platform": "PS5",
     "confidence": "high",
     "sources": [
      "https://allthings.how/how-to-turn-off-the-adaptive-speed-limiter-in-gta-6-and-what-it-does/",
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://gamesfuze.com/guides/gta-6-how-to-improve-driving-best-settings/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes",
      "https://www.makeuseof.com/gta-6-settings-worth-changing/"
     ],
     "_k": "Adaptive Speed Limiter (Limiteur de vitesse adaptatif)"
    },
    {
     "name": "Adaptive Triggers Resistance",
     "path": "Pause > Settings > Controller > DualSense Wireless Controller Features",
     "recommended": "Off if you get fatigued or drive for long stretches; On for immersion",
     "default": "On",
     "why": "Disagreement: Dexerto turns everything off, GamesFuze and gta6france keep it on for the feel. You can also lower the intensity at the console level (PS5: Settings > Accessories > Controllers).",
     "platform": "PS5",
     "confidence": "medium",
     "sources": [
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://gamesfuze.com/guides/gta-6-how-to-improve-driving-best-settings/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
     ],
     "_k": "Adaptive Triggers Resistance (Gâchettes adaptatives)"
    },
    {
     "name": "Adaptive Triggers Vibration",
     "path": "Pause > Settings > Controller > DualSense Wireless Controller Features",
     "recommended": "Off if the trigger buzzing bothers you",
     "default": "On",
     "why": "Separate setting from resistance; purely a matter of comfort.",
     "platform": "PS5",
     "confidence": "medium",
     "sources": [
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://allthings.how/how-to-turn-off-the-adaptive-speed-limiter-in-gta-6-and-what-it-does/",
      "https://gamesfuze.com/guides/gta-6-how-to-improve-driving-best-settings/"
     ]
    },
    {
     "name": "Vibration & Haptics Strength",
     "path": "Pause > Settings > Controller",
     "recommended": "5 to 8",
     "default": "10 (0-10 scale)",
     "why": "Keeps the road feedback without tiring your hands. On Xbox, vibration can also be turned off in the console's accessibility settings.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
      "https://thedroidguy.com/gta-6-turn-off-vibration-adaptive-triggers-1293293"
     ]
    },
    {
     "name": "Handbrake and driving controls",
     "path": "Pause > Settings > Control Scheme (page Land / Water Vehicles)",
     "recommended": "Good to know: handbrake on Cross / A, shooting from the car on R1 / RB",
     "default": "Default scheme",
     "why": "A change from GTA 5 (handbrake on R1). No free remapping: only three schemes (Default, Classic, Left-Handed). The driving buttons for the Classic scheme are not documented.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://allthings.how/gta-6-how-to-handbrake-drift/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.makeuseof.com/gta-6-settings-worth-changing/"
     ],
     "_k": "Frein à main et commandes de conduite"
    },
    {
     "name": "Nitrous",
     "path": "Pause > Settings > Gameplay > Nitrous",
     "recommended": "Press (single tap) if holding L3 is uncomfortable",
     "default": "Hold",
     "why": "Nitrous shares L3 with the horn; press mode saves you from holding the stick down mid-corner.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-driving-settings-explained/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
     ]
    },
    {
     "name": "Reduced Vehicle Damage",
     "path": "Pause > Settings > Gameplay > Reduced Vehicle Damage",
     "recommended": "Off for the intended experience; On if cars break down too quickly for your taste",
     "default": "Off",
     "why": "Vehicles take more punishment before breaking down. The game warns that this significantly changes the balance. MakeUseOf turns it on; Red Bull and Space4Games recommend starting without it.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.makeuseof.com/gta-6-settings-worth-changing/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://allthings.how/gta-6-driving-settings-explained/"
     ]
    },
    {
     "name": "Auto Drive",
     "path": "Pause > Settings > Gameplay > Auto Drive",
     "recommended": "Restricted (default)",
     "default": "Restricted",
     "why": "Automatic driving to the GPS waypoint, only in cinematic camera; Restricted allows it only in safe situations.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-driving-settings-explained/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/"
     ]
    },
    {
     "name": "Auto Equip Helmet",
     "path": "Pause > Settings > Gameplay > Auto Equip Helmet",
     "recommended": "On if you often ride motorcycles",
     "default": "Off",
     "why": "Automatically puts on the helmet on motorcycles and bicycles.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-driving-settings-explained/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
     ]
    },
    {
     "name": "Drive-By Assist (in-vehicle shooting aid)",
     "path": "Pause > Settings > Gameplay > Combat > Drive-By Assist",
     "recommended": "On",
     "default": "On",
     "why": "Automatically aims at the nearest target when you shoot while driving.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-best-aim-settings/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Drive-By Assist (Aide au tir en voiture)"
    },
    {
     "name": "First-person view in vehicles",
     "path": "No menu (D-pad down held: three camera distances)",
     "recommended": "Officially unavailable",
     "default": null,
     "why": "No cockpit view or full first-person mode. Only the phone view (D-pad up, Camera > Comfort > Phone Display option) switches to first person; a bug that lets you keep it is making the rounds, not guaranteed to survive updates.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.pushsquare.com/guides/gta-6-how-to-go-first-person",
      "https://www.g2a.com/news/gta-6-news/gta-6-first-person-mode/",
      "https://cryptogames.gg/gta-6-camera-settings-height-follow-speed-fov/"
     ],
     "_k": "Vue à la première personne en véhicule"
    },
    {
     "name": "Vehicle Radio",
     "path": "Pause > Settings > Audio > Setup > Vehicle Radio",
     "recommended": "Default, or Off if you want to choose yourself",
     "default": "Default",
     "why": "Default: the radio plays only if the previous driver was listening to it; On: starts every time you enter a vehicle; Off: silence.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-audio-settings",
      "https://allthings.how/gta-6-driving-settings-explained/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ]
    },
    {
     "name": "GPS Voice",
     "path": "Pause > Settings > Audio > Setup > GPS Voice",
     "recommended": "Tones or Voice to keep your eyes on the road",
     "default": "Off",
     "why": "GPS audio guidance (options On, Tones, Voice, Off), off by default.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-audio-settings",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
      "https://allthings.how/gta-6-driving-settings-explained/"
     ]
    }
   ]
  },
  {
   "id": "visee",
   "title": "Aiming and On-Foot Controls",
   "intro": "Sensitivities range from 0 to 14 and all default to 7. There is no consensus on values: some guides lower aim sensitivity (5-6) for precision, others raise it (9-12) because the camera feels slow at 30 fps. Targeting mode and movement speed, on the other hand, are widely shared changes.",
   "settings": [
    {
     "name": "Targeting (aiming mode)",
     "path": "Pause > Settings > Gameplay > Combat > Targeting",
     "recommended": "Partial for most players; Lock-On for easy combat; Free Aim to aim manually",
     "default": "Partial",
     "why": "Disagreement: Red Bull, Space4Games, KeenGamer, and the French sites keep Partial; AllThings.how and MakeUseOf switch to Lock-On (locks onto the nearest target). Lock-On unlocks Lock-On Time and Lock-On Target Switch.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-best-aim-settings/",
      "https://www.makeuseof.com/gta-6-settings-worth-changing/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Targeting (Mode de visée / Ciblage)"
    },
    {
     "name": "Aim Assist Strength",
     "path": "Pause > Settings > Gameplay > Combat > Aim Assist Strength",
     "recommended": "4; 0 for raw aiming",
     "default": "4 (0-4 scale)",
     "why": "At 4, the reticle slows down over targets. Leave as is except in Free Aim.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://allthings.how/gta-6-best-aim-settings/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Aim Assist Strength (Force de l'aide à la visée)"
    },
    {
     "name": "Lock-On Target Switch / Lock-On Time",
     "path": "Pause > Settings > Gameplay > Combat (visible if Targeting = Lock-On)",
     "recommended": "Target Switch set to On; Lock-On Time raised by one or two notches",
     "default": "Off / 4",
     "why": "Lets you switch targets with a flick of the right stick and keeps the lock longer on moving targets.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.makeuseof.com/gta-6-settings-worth-changing/",
      "https://allthings.how/gta-6-best-aim-settings/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
     ]
    },
    {
     "name": "Shooting Assist / Quick Draw",
     "path": "Pause > Settings > Gameplay > Combat",
     "recommended": "Both On (Shooting Assist Off for 100% manual aiming)",
     "default": "On / On",
     "why": "Shooting Assist snaps to nearby targets even in Free Aim; Quick Draw pulls out your last weapon with a trigger press.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-best-aim-settings/",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/"
     ]
    },
    {
     "name": "Horizontal / Vertical Aim Sensitivity",
     "path": "Pause > Settings > Controller > Aim & Look Sensitivity",
     "recommended": "5-6 for precision, or 9-10 if aiming feels slow",
     "default": "7 (0-14 scale)",
     "why": "Major disagreement: Red Bull, Space4Games, and Dexerto lower it to 5-6 for small corrections; Insider Gaming and gtasix.fr raise it to 9-10. The first option is the most cited; change one notch at a time.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://insider-gaming.com/gta-6-best-aim-controller-settings/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
      "https://allthings.how/gta-6-best-aim-settings/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ],
     "_k": "Horizontal / Vertical Aim Sensitivity (Sensibilité de visée)"
    },
    {
     "name": "Horizontal / Vertical Look Sensitivity (camera sensitivity)",
     "path": "Pause > Settings > Controller > Aim & Look Sensitivity",
     "recommended": "7-8 (up to 11-12 for fast players)",
     "default": "7 (0-14 scale)",
     "why": "Camera speed when not aiming. Dexerto: 8 horizontal / 7 vertical; Insider Gaming: 11-12; Red Bull: 7 or higher.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://insider-gaming.com/gta-6-best-aim-controller-settings/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://allthings.how/gta-6-camera-settings-camera-shake/"
     ],
     "_k": "Horizontal / Vertical Look Sensitivity (Sensibilité de caméra)"
    },
    {
     "name": "Look Acceleration / Aim Acceleration",
     "path": "Pause > Settings > Controller > Aim & Look Sensitivity",
     "recommended": "Look 6-7, Aim 4-7; raise acceleration rather than sensitivity if the camera is slow to get moving",
     "default": "7",
     "why": "Disagreement: Dexerto lowers it (6 / 4), Insider Gaming and gtasix.fr raise it, and a viral post on X sets it to 14, claiming that 14 is the same as turning acceleration off (unverified).",
     "platform": "all",
     "confidence": "low",
     "sources": [
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://insider-gaming.com/gta-6-best-aim-controller-settings/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controller-settings",
      "https://x.com/techdroider/status/2124215151083860015"
     ]
    },
    {
     "name": "Aim Response Curve",
     "path": "Pause > Settings > Controller > Aim & Look Sensitivity > Aim Response Curve",
     "recommended": "Standard to start; Linear for a direct response",
     "default": "Standard",
     "why": "Four curves: Standard, Linear, Precision (slow at the start of the stick's travel), Aggressive (always fast). Red Bull, Dexerto, and Space4Games stick with Standard; gtasix.fr and the viral post prefer Linear.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controller-settings",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ],
     "_k": "Aim Response Curve (Courbe de réponse)"
    },
    {
     "name": "Deadzone (Right Stick)",
     "path": "Pause > Settings > Controller > DualSense Wireless Controller Features",
     "recommended": "2 if your controller doesn't drift; raise it one notch at a time as long as the camera moves on its own",
     "default": "4",
     "why": "A smaller deadzone makes aiming more responsive. Method: set the controller down, watch the camera for a few seconds, and increase by 1 if it drifts.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://gamesfuze.com/guides/gta-6-how-to-improve-driving-best-settings/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://allthings.how/gta-6-best-aim-settings/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ],
     "_k": "Deadzone (Right Stick) (Zone morte du stick droit)"
    },
    {
     "name": "Control Scheme",
     "path": "Pause > Settings > Control Scheme",
     "recommended": "Classic if you're coming from GTA 5; Default otherwise",
     "default": "Default",
     "why": "Default puts running on L3; Classic moves it back to Cross / A with jump on Square. Disagreement: AllThings.how, MakeUseOf, and gtasix.fr recommend Classic, Dexerto advises staying on Default. Left-Handed swaps the sticks and triggers.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://www.makeuseof.com/gta-6-settings-worth-changing/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox"
     ],
     "_k": "Control Scheme (Schéma de commandes)"
    },
    {
     "name": "Movement Speed",
     "path": "Pause > Settings > Gameplay > Movement > Movement Speed",
     "recommended": "Jog",
     "default": "Walk",
     "why": "The default walk is considered very slow; Jog saves you from constantly clicking L3. Options: Walk, Fast Walk, Jog, Run (gtasix.fr goes all the way to Run).",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.makeuseof.com/gta-6-settings-worth-changing/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://insider-gaming.com/gta-6-best-aim-controller-settings/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Movement Speed (Vitesse de déplacement)"
    },
    {
     "name": "Combat Movement Speed",
     "path": "Pause > Settings > Gameplay > Movement > Combat Movement Speed",
     "recommended": "Run (or leave Fast Walk)",
     "default": "Fast Walk",
     "why": "Faster movement in shootouts. Default value disputed: Fast Walk according to AllThings.how, Walk according to Insider Gaming.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.makeuseof.com/gta-6-settings-worth-changing/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://insider-gaming.com/gta-6-best-aim-controller-settings/"
     ]
    },
    {
     "name": "Stand & Sprint",
     "path": "Pause > Settings > Gameplay > Movement > Stand & Sprint",
     "recommended": "Off",
     "default": "Off",
     "why": "Leave as is; poorly documented.",
     "platform": "all",
     "confidence": "low",
     "sources": [
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
     ]
    },
    {
     "name": "Cover Selection",
     "path": "Pause > Settings > Gameplay > Combat > Cover Selection",
     "recommended": "Camera & Movement (default)",
     "default": "Camera & Movement",
     "why": "Cover (R1) is chosen based on the camera and movement direction; no guide recommends changing it.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-best-aim-settings/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://insider-gaming.com/gta-6-best-aim-controller-settings/"
     ],
     "_k": "Cover Selection (Couverture)"
    },
    {
     "name": "Weapon Sway",
     "path": "Pause > Settings > Camera > Comfort > Weapon Sway",
     "recommended": "Off if the floating reticle bothers you; otherwise On",
     "default": "On",
     "why": "Removes weapon drift while aiming; helps with motion sickness. gtasix.fr recommends leaving it on.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://allthings.how/gta-6-best-aim-settings/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Weapon Sway (Balancement de l'arme)"
    },
    {
     "name": "Touch Pad Button / View Button",
     "path": "Pause > Settings > Controller",
     "recommended": "Map",
     "default": "Map",
     "why": "Opens the map with one press; the other choice is Camera.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ]
    },
    {
     "name": "Projectile Arc",
     "path": "Pause > Settings > UI > Reticle > Projectile Arc",
     "recommended": "Always shown",
     "default": "Off (on demand via R3)",
     "why": "Shows the grenade arc without pressing R3 while aiming.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
      "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
      "https://allthings.how/gta-6-best-aim-settings/"
     ],
     "_k": "Projectile Arc (Trajectoire des projectiles)"
    },
    {
     "name": "Persistent Center Dot",
     "path": "Pause > Settings > UI > Reticle > Persistent Center Dot",
     "recommended": "On",
     "default": "Off",
     "why": "A permanent center dot helps you aim before drawing and reduces motion sickness.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://allthings.how/gta-6-best-aim-settings/"
     ]
    }
   ]
  },
  {
   "id": "camera",
   "title": "Camera and Comfort",
   "intro": "The Camera tab has 24 rows split across On Foot, Land & Water Vehicles, Comfort, Aircraft, Underwater, and Cinematic. The comfort settings are the most useful at 30 fps.",
   "settings": [
    {
     "name": "Camera Bob",
     "path": "Pause > Settings > Camera > Comfort > Camera Bob",
     "recommended": "3 to 5; minimum if you get nauseous",
     "default": "10 (maximum)",
     "why": "Reduces the bobbing when walking, running, and swimming. Disagreement: Red Bull and Space4Games 3-5, zero1 0-3, TheGamer and gtasix.fr turn it off completely.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.thegamer.com/grand-theft-auto-6-gta-best-settings-to-change/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Camera Bob (Balancement de caméra)"
    },
    {
     "name": "Height (On Foot) (on-foot camera height)",
     "path": "Pause > Settings > Camera > On Foot > Height (On Foot)",
     "recommended": "Medium, or High for a wider view in the city",
     "default": "Medium",
     "why": "A matter of taste; gtasix.fr prefers High.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
      "https://cryptogames.gg/gta-6-camera-settings-height-follow-speed-fov/"
     ],
     "_k": "Height (On Foot) (Hauteur de caméra à pied)"
    },
    {
     "name": "Horizontal / Vertical Follow Speed (On Foot)",
     "path": "Pause > Settings > Camera > On Foot",
     "recommended": "Leave at 10",
     "default": "10 / 10",
     "why": "A viral post recommends 0 for a fully manual camera; not recommended by guides.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://x.com/techdroider/status/2124215151083860015"
     ]
    },
    {
     "name": "Camera Preferences",
     "path": "Pause > Settings > Camera > Comfort > Camera Preferences",
     "recommended": "On",
     "default": "On",
     "why": "The game remembers the view chosen for each situation (on foot, in a vehicle).",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/"
     ]
    },
    {
     "name": "Cinematic Kill Shot Frequency",
     "path": "Pause > Settings > Camera > Cinematic",
     "recommended": "1 or 2; keep 3 for the cinematic effect",
     "default": "3",
     "why": "Fewer slow-motion shots interrupting shootouts.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ]
    },
    {
     "name": "Idle Camera",
     "path": "Pause > Settings > Camera > Cinematic > Idle Camera",
     "recommended": "Off if the automatic shots when standing still annoy you",
     "default": "On",
     "why": "Turns off the cinematic views that kick in when you stop touching the controller.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-camera-settings-camera-shake/"
     ]
    },
    {
     "name": "Follow Roll (aircraft)",
     "path": "Pause > Settings > Camera > Aircraft > Follow Roll",
     "recommended": "Off if you feel discomfort when flying",
     "default": "On",
     "why": "The camera no longer tilts with the aircraft.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ],
     "_k": "Follow Roll (aéronefs)"
    },
    {
     "name": "Phone Display",
     "path": "Pause > Settings > Camera > Comfort > Phone Display",
     "recommended": "Default",
     "default": "Default",
     "why": "The other choice, First Person, shows the phone in first-person view.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://cryptogames.gg/gta-6-camera-settings-height-follow-speed-fov/"
     ]
    }
   ]
  },
  {
   "id": "hud",
   "title": "Interface, Minimap, and Subtitles",
   "intro": "The UI tab has about 70 rows. The useful changes involve navigation, subtitles (voices are in English only), and units.",
   "settings": [
    {
     "name": "Minimap / Navigation Experience",
     "path": "First launch: Navigation Experience; afterward Pause > Settings > UI > Navigation > Minimap",
     "recommended": "Minimap Always On (Minimap = On) while you learn the map",
     "default": "Depends on the initial choice (Dynamic offered first)",
     "why": "In dynamic mode, the minimap disappears during quiet moments. Disagreement: AllThings.how, Red Bull, and Space4Games want it always on; KeenGamer and gta6france prefer dynamic mode for immersion.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ],
     "_k": "Minimap / Navigation Experience (Mini-carte)"
    },
    {
     "name": "Compass",
     "path": "Pause > Settings > UI > Navigation > Compass",
     "recommended": "Dynamic",
     "default": "Off",
     "why": "Appears only when driving, when you're wanted, or when you press the D-pad.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ],
     "_k": "Compass (Boussole)"
    },
    {
     "name": "GPS Route / GPS Turn Indicators / In-World Markers / Interaction Markers",
     "path": "Pause > Settings > UI > Navigation",
     "recommended": "Everything On",
     "default": "On",
     "why": "Guidance aids worth keeping, at least for the first few hours.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://allthings.how/gta-6-hud-settings-minimap-street-names/"
     ]
    },
    {
     "name": "Street Names",
     "path": "Pause > Settings > UI > HUD Notifications > Street Names",
     "recommended": "On",
     "default": "Off",
     "why": "Helps you get your bearings on a very large map.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Street Names (Noms de rues)"
    },
    {
     "name": "Subtitles",
     "path": "Pause > Settings > UI > Subtitles & Captions > Subtitles",
     "recommended": "On",
     "default": "Mission Only (or Off depending on your first-launch choice)",
     "why": "Also shows dialogue outside missions; essential because there is no French dub.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ],
     "_k": "Subtitles (Sous-titres)"
    },
    {
     "name": "Subtitles Size / Background / Speaker Names",
     "path": "Pause > Settings > UI > Subtitles & Captions",
     "recommended": "Medium or Large; Background Transparent or Solid; Speaker Names On",
     "default": "Depends on the initial choice / Off / Off",
     "why": "Readability from the couch and in bright scenes; the name shows who is speaking.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ]
    },
    {
     "name": "Closed Captions",
     "path": "Pause > Settings > UI > Subtitles & Captions > Closed Captions",
     "recommended": "Off, or Non-Speech if you play at low volume",
     "default": "Off",
     "why": "Adds sound descriptions (options Off, Non-Speech, Environment, On).",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ]
    },
    {
     "name": "UI Text Size",
     "path": "Pause > Settings > UI > Scaling & Readability > UI Text Size",
     "recommended": "Medium or Large",
     "default": "Small",
     "why": "The default text is small on a TV viewed from a distance (choices: Small, Medium, Large, X Large).",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
     ],
     "_k": "UI Text Size (Taille du texte)"
    },
    {
     "name": "Map Blip Size / Minimap Blip Size",
     "path": "Pause > Settings > UI > Scaling & Readability",
     "recommended": "Large",
     "default": "Default",
     "why": "More readable icons while you learn the map.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ]
    },
    {
     "name": "Units of Measurement",
     "path": "Pause > Settings > UI > Units of Measurement",
     "recommended": "Metric, Kilograms, Celsius, 24-hour clock",
     "default": "Imperial, Pounds, Fahrenheit (screenshots)",
     "why": "Distances in kilometers and meters, more natural for a French player. Default value taken from English-language screenshots; it may depend on region.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ],
     "_k": "Units of Measurement (Unités)"
    },
    {
     "name": "Help Text / Reminder Tips (hints and tutorials)",
     "path": "Pause > Settings > UI > HUD Notifications",
     "recommended": "On at first; Reminder Tips set to Off once you've got the controls down",
     "default": "On",
     "why": "The game warns that turning off Help Text can make some sections harder; the text remains available in the Brief.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ],
     "_k": "Help Text / Reminder Tips (aides et tutoriels)"
    },
    {
     "name": "Progress Notifications",
     "path": "Pause > Settings > UI > Progress Notifications",
     "recommended": "Turn off the categories that clutter the screen (Stunts, Basketball...) later in the game",
     "default": "On (Weapons, Vehicles, Animals, Challenges set to Off)",
     "why": "Declutters the HUD once you've gotten the hang of the game.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/"
     ]
    },
    {
     "name": "Mini Game UI",
     "path": "Pause > Settings > UI > Prompts > Mini Game UI",
     "recommended": "Leave On",
     "default": "On",
     "why": "Turning it off makes mini-games harder (warning shown by the game).",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
     ]
    },
    {
     "name": "Phone Notifications",
     "path": "Pause > Settings > UI > HUD Notifications > Phone Notifications",
     "recommended": "On",
     "default": "On",
     "why": "No guide recommends turning them off; disable only for a minimal HUD.",
     "platform": "all",
     "confidence": "low",
     "sources": [
      "https://allthings.how/gta-6-hud-settings-minimap-street-names/"
     ]
    }
   ]
  },
  {
   "id": "audio",
   "title": "Audio",
   "intro": "The Audio tab is short (15 rows: Setup, Volume, Narration). Verified: there is no dynamic range setting, no \"dialogue boost\" option, and no in-game audio output choice; balancing is done with the volume sliders and the console's settings.",
   "settings": [
    {
     "name": "Dialogue (volume)",
     "path": "Pause > Settings > Audio > Volume > Dialogue",
     "recommended": "10",
     "default": "10 (1-10 scale)",
     "why": "Keep dialogue at maximum and lower the rest rather than turning up the TV volume.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ]
    },
    {
     "name": "Music / SFX (volume)",
     "path": "Pause > Settings > Audio > Volume",
     "recommended": "7 or 8 if dialogue gets drowned out",
     "default": "10",
     "why": "Rebalances the mix in favor of voices.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ]
    },
    {
     "name": "Media (radio)",
     "path": "Pause > Settings > Audio > Volume > Media",
     "recommended": "5 or 6 with headphones",
     "default": "10",
     "why": "The radio is considered too loud, especially with headphones. Single source for the value.",
     "platform": "all",
     "confidence": "low",
     "sources": [
      "https://www.makeuseof.com/gta-6-settings-worth-changing/"
     ]
    },
    {
     "name": "Tinnitus Reduction",
     "path": "Pause > Settings > Audio > Setup > Tinnitus Reduction",
     "recommended": "On",
     "default": "Off",
     "why": "Dampens the high-pitched ringing after explosions, especially with headphones.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Tinnitus Reduction (Réduction des acouphènes)"
    },
    {
     "name": "Mute Licensed Music",
     "path": "Pause > Settings > Audio > Setup > Mute Licensed Music",
     "recommended": "On only for streaming or recording",
     "default": "Off",
     "why": "Mutes licensed tracks on the radio stations; doesn't guarantee you won't get copyright claims.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://www.makeuseof.com/gta-6-settings-worth-changing/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-audio-settings"
     ]
    },
    {
     "name": "Mono Audio",
     "path": "Pause > Settings > Audio > Setup > Mono Audio",
     "recommended": "Off, unless you listen with one ear",
     "default": "Off",
     "why": "Mixes both channels; useful with a single earbud.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
     ]
    },
    {
     "name": "Controller Speaker / Controller Cop Scanner",
     "path": "Pause > Settings > Audio > Setup",
     "recommended": "Speaker depending on preference; Cop Scanner set to On for immersion",
     "default": "On / Off",
     "why": "Sends the phone, GPS, and police radio to the DualSense speaker; inactive with headphones.",
     "platform": "PS5",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-driving-settings-explained/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://www.gta6map.net/wiki/gta-6/guides/gta-6-audio-settings"
     ]
    },
    {
     "name": "3D Audio (PS5) / Dolby Atmos or Windows Sonic (Xbox)",
     "path": "PS5: Settings > Sound > 3D Audio; Xbox: Settings > General > Volume & audio output",
     "recommended": "On and calibrated with headphones",
     "default": null,
     "why": "Better sound positioning; a console setting, not in-game.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://beebom.com/gta-6-best-ps5-settings/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ],
     "_k": "Audio 3D (PS5) / Dolby Atmos ou Windows Sonic (Xbox)"
    },
    {
     "name": "Screen Narration / Audio Descriptions",
     "path": "Pause > Settings > Audio > Narration",
     "recommended": "Off (unless needed)",
     "default": "Off",
     "why": "If a voice reads the menus aloud, it's this option, offered right from the first screen. English only.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
      "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
     ]
    }
   ]
  },
  {
   "id": "accessibilite",
   "title": "Accessibility and Gameplay Options",
   "intro": "There is no Accessibility tab: the options are in the Accessibility group of the Gameplay tab and scattered across UI, Display, Camera, and Audio. No source consulted describes an adjustable autosave option: unverified.",
   "settings": [
    {
     "name": "Tap Assist",
     "path": "Pause > Settings > Gameplay > Accessibility > Tap Assist",
     "recommended": "On if button mashing wears you out",
     "default": "Off",
     "why": "One press counts as several, or becomes a hold (5 choices).",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
     ]
    },
    {
     "name": "Hold Assist / Hold Delay",
     "path": "Pause > Settings > Gameplay > Accessibility",
     "recommended": "As needed",
     "default": "Off / Off",
     "why": "Shortens or removes long presses.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://allthings.how/gta-6-accessibility-options/"
     ]
    },
    {
     "name": "Aiming / Interact / Loadout / Directional Button Actions",
     "path": "Pause > Settings > Gameplay > Accessibility",
     "recommended": "Toggle for Aiming if holding L2 is tiring",
     "default": "Hold",
     "why": "Turns holds into toggles, action by action.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-accessibility-options/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/"
     ]
    },
    {
     "name": "Simplified Mini Games",
     "path": "Pause > Settings > Gameplay > Simplified Mini Games",
     "recommended": "On if basketball, weightlifting, or hot-wiring are giving you trouble",
     "default": "Off",
     "why": "Reduces the inputs required in mini-games.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://allthings.how/gta-6-accessibility-options/"
     ]
    },
    {
     "name": "Fishing",
     "path": "Pause > Settings > Gameplay > Fishing",
     "recommended": "Hold",
     "default": "Rotate",
     "why": "Avoids repeated stick rotations while fishing.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
     ]
    },
    {
     "name": "Accessible Combat",
     "path": "Pause > Settings > Gameplay > Accessible Combat",
     "recommended": "Off to start",
     "default": "Off",
     "why": "Reduces enemy health and damage taken: changes the balance, best reserved for those who need it.",
     "platform": "all",
     "confidence": "high",
     "sources": [
      "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
      "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
      "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
     ]
    },
    {
     "name": "Focus",
     "path": "Pause > Settings > Gameplay > Accessibility > Focus",
     "recommended": "L3 + R3 (default)",
     "default": "L3 + R3",
     "why": "Two control choices; nothing to change unless you have physical discomfort.",
     "platform": "all",
     "confidence": "low",
     "sources": [
      "https://allthings.how/gta-6-accessibility-options/"
     ]
    },
    {
     "name": "Focus Trail Colorblind Mode / Color Adjustments",
     "path": "Pause > Settings > Display (Focus Trail) and UI > Scaling & Readability (Color Adjustments)",
     "recommended": "Turn on only if you're colorblind",
     "default": "Off / Off",
     "why": "Boosts the colors of Focus trails and offers color filters.",
     "platform": "all",
     "confidence": "medium",
     "sources": [
      "https://allthings.how/gta-6-hdr-calibration-display-settings/",
      "https://allthings.how/gta-6-accessibility-options/",
      "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
     ]
    },
    {
     "name": "Holster in Vehicle",
     "path": "Pause > Settings > Gameplay > Combat > Holster in Vehicle",
     "recommended": "Automatic (default)",
     "default": "Automatic",
     "why": "Holsters your weapon when you enter a vehicle; no guide recommends changing it.",
     "platform": "all",
     "confidence": "low",
     "sources": [
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
      "https://insider-gaming.com/gta-6-best-aim-controller-settings/"
     ]
    },
    {
     "name": "GTA+ Boosts",
     "path": "Pause > Settings > Account > GTA+ Boosts",
     "recommended": "Not applicable without a GTA+ membership",
     "default": "On",
     "why": "Only applies to GTA+ members; single source.",
     "platform": "all",
     "confidence": "low",
     "sources": [
      "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
     ]
    },
    {
     "name": "Restore Default / Restore All",
     "path": "In each tab: Square (row) or Triangle (entire tab)",
     "recommended": "Use it to roll back after a test",
     "default": null,
     "why": "Lets you experiment risk-free: Square resets the selected row, Triangle the whole tab.",
     "platform": "PS5",
     "confidence": "high",
     "sources": [
      "https://allthings.how/gta-6-hdr-calibration-display-settings/",
      "https://allthings.how/gta-6-camera-settings-camera-shake/",
      "https://allthings.how/gta-6-driving-settings-explained/"
     ]
    }
   ]
  }
 ]
};
