window.GTA6 = window.GTA6 || {};
window.GTA6.settings = {
  "categories": [
    {
      "id": "hdr",
      "title": "HDR, console et téléviseur",
      "intro": "Point clé : d'après HDTVTest (Vincent Teoh), GTA 6 ignore le calibrage HDR enregistré au niveau de la PS5 et de la Xbox ; seuls les trois curseurs du jeu (Max Brightness, Black Levels, Paper White) comptent, et ils n'ont pas d'unité réelle : à 1 000, le soleil ne sort qu'à environ 600 nits. Baisser Paper White assombrit toute l'image et réduit aussi le pic, d'où la règle « Max Brightness = environ deux fois le pic réel du téléviseur ». Les guides publiés avant ou juste à la sortie (« réglez Max Brightness sur le pic réel du TV ») sont contredits par ces mesures. Les valeurs ci-dessous sont des points de départ pour une pièce sombre ; de nombreux joueurs (ResetEra) trouvent 35/20 trop sombre et remontent Paper White vers 40-50.",
      "settings": [
        {
          "name": "HDR (PS5 / PS5 Pro)",
          "path": "PS5 : Paramètres > Écran et vidéo > Sortie vidéo > HDR",
          "recommended": "Activé si pris en charge (On When Supported)",
          "default": null,
          "why": "N'envoie du HDR que lorsque le contenu le demande ; « Toujours activé » convertit aussi les menus et applis SDR. Beebom conseille au contraire « Always On », avis minoritaire.",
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
          "name": "Ajuster le HDR (calibrage console PS5)",
          "path": "PS5 : Paramètres > Écran et vidéo > Sortie vidéo > Ajuster le HDR",
          "recommended": "À faire une fois pour les autres jeux ; sans effet mesuré sur GTA 6",
          "default": null,
          "why": "Presque tous les guides le recommandent, mais HDTVTest indique que GTA 6 ne lit pas ces valeurs. À faire quand même (utile ailleurs), sans en attendre de changement dans ce jeu.",
          "platform": "PS5",
          "confidence": "medium",
          "sources": [
            "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
            "https://www.pushsquare.com/guides/gta-6-hdr-settings",
            "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings"
          ]
        },
        {
          "name": "Résolution, VRR, ALLM, Sortie 120 Hz, Deep Color, Plage RVB",
          "path": "PS5 : Paramètres > Écran et vidéo > Sortie vidéo",
          "recommended": "Tout sur Automatique",
          "default": "Automatique",
          "why": "Le jeu est verrouillé à 30 i/s : VRR et 120 Hz n'apportent rien ici mais ne gênent pas. Un guide français suggère de couper le 120 Hz seulement en cas de déchirement d'image.",
          "platform": "PS5",
          "confidence": "high",
          "sources": [
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://beebom.com/gta-6-best-ps5-settings/",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Allow HDR10 / Allow 4K / ALLM / VRR",
          "path": "Xbox : Paramètres > Général > Options TV et affichage > Modes vidéo",
          "recommended": "Tout activé ; résolution 4K UHD (Series X), 120 Hz si disponible",
          "default": null,
          "why": "Réglages de base pour que la console envoie un signal 4K HDR à faible latence. Le VRR ne change rien à 30 i/s.",
          "platform": "Xbox",
          "confidence": "high",
          "sources": [
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
            "https://pixelnitro.com/gta-6-brightness-and-contrast-calibration-best-hdr-settings-for-ps5-and-xbox-2026-guide/"
          ]
        },
        {
          "name": "Étalonner le HDR pour les jeux (Xbox)",
          "path": "Xbox : Paramètres > Général > Options TV et affichage > Étalonner le HDR pour les jeux",
          "recommended": "À faire une fois ; sans effet mesuré sur GTA 6",
          "default": null,
          "why": "Même constat que sur PS5 : d'après HDTVTest, le jeu n'utilise que ses propres curseurs.",
          "platform": "Xbox",
          "confidence": "medium",
          "sources": [
            "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
            "https://www.purexbox.com/news/2026/11/hdr-expert-shares-their-three-recommended-display-settings-for-gta-6",
            "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/"
          ]
        },
        {
          "name": "Dolby Vision for Gaming (Xbox)",
          "path": "Xbox : Paramètres > Général > Options TV et affichage > Modes vidéo",
          "recommended": "Non vérifié : rester en HDR10 par défaut, comparer si le TV est compatible",
          "default": null,
          "why": "Les sources se contredisent : PowerUpGaming et zero1 disent de l'activer ou de le tester, un autre guide affirme (à tort pour la console en général) que la Xbox n'a pas de sortie Dolby Vision. Aucune mesure fiable pour GTA 6 ; à couper si vous capturez ou diffusez.",
          "platform": "Xbox",
          "confidence": "low",
          "sources": [
            "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://www.rosenberryrooms.com/best-xbox-settings-for-gta-6-graphics-resolution-and-hdr/"
          ]
        },
        {
          "name": "Mode d'image du téléviseur",
          "path": "Téléviseur : Image > Mode",
          "recommended": "Mode Jeu (Game Mode)",
          "default": null,
          "why": "Réduit la latence d'affichage ; unanimité des guides.",
          "platform": "TV",
          "confidence": "high",
          "sources": [
            "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Tone mapping HDR du téléviseur",
          "path": "Téléviseur : réglages HDR du mode Jeu",
          "recommended": "HGiG activé, Dynamic Tone Mapping désactivé (Sony : « Priorité à la gradation »)",
          "default": null,
          "why": "Évite un double tone mapping ; recommandé par la page d'assistance Rockstar citée par TechTimes et par HDTVTest. Certains joueurs sur LG OLED trouvent HGiG trop sombre avec 35/20 et repassent en DTM : mieux vaut remonter Paper White.",
          "platform": "TV",
          "confidence": "high",
          "sources": [
            "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
            "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
            "https://playfront.de/en/gta-6-hdr-kalibrierung-fehlerhaft-diese-werte-muesst-ihr-einstellen/",
            "https://www.resetera.com/threads/hdtvtest-gta-6s-hdr-calibration-is-broken-heres-what-to-do-instead.1693016/"
          ]
        },
        {
          "name": "Traitements d'image du téléviseur",
          "path": "Téléviseur : Image > Réglages avancés",
          "recommended": "Lissage de mouvement, contraste dynamique, réduction de bruit, économie d'énergie : désactivés ; netteté neutre ; température Chaud",
          "default": null,
          "why": "Ces traitements ajoutent de la latence ou faussent l'image HDR. Sur mini-LED, local dimming sur Moyen ou Élevé.",
          "platform": "TV",
          "confidence": "high",
          "sources": [
            "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://pixelnitro.com/gta-6-brightness-and-contrast-calibration-best-hdr-settings-for-ps5-and-xbox-2026-guide/",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
          ]
        },
        {
          "name": "HDR (en jeu)",
          "path": "Pause > Settings > Display > HDR",
          "recommended": "On sur un téléviseur HDR correct ; Off sur un écran HDR d'entrée de gamme (~300-400 nits)",
          "default": "On",
          "why": "Le HDR est activé par défaut. Sur les dalles très peu lumineuses, des joueurs ne constatent aucun gain ; le SDR peut alors être préférable.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-hdr-calibration-display-settings/",
            "https://www.pushsquare.com/guides/gta-6-hdr-settings",
            "https://pixelnitro.com/gta-6-brightness-and-contrast-calibration-best-hdr-settings-for-ps5-and-xbox-2026-guide/"
          ]
        },
        {
          "name": "HDR Calibration : valeurs par défaut",
          "path": "Pause > Settings > Display > HDR Calibration",
          "recommended": "À modifier (voir lignes suivantes)",
          "default": "Max Brightness 600 / Black Levels 50 / Paper White 50",
          "why": "Par défaut, HDTVTest mesure des tons moyens vers 350 nits (cible 203 nits) : image délavée dans une pièce sombre. R1 fait défiler les images de test, Triangle masque l'interface.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://allthings.how/gta-6-hdr-calibration-display-settings/",
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
            "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
            "https://playfront.de/en/gta-6-hdr-kalibrierung-fehlerhaft-diese-werte-muesst-ihr-einstellen/"
          ]
        },
        {
          "name": "HDR Calibration : TV de 1 000 nits et plus (mini-LED, QD-OLED, OLED haut de gamme)",
          "path": "Pause > Settings > Display > HDR Calibration",
          "recommended": "Max Brightness 2000 / Black Levels 20 / Paper White 35 (pièce sombre)",
          "default": "600 / 50 / 50",
          "why": "Valeurs de référence HDTVTest, reprises par Push Square, Pure Xbox, zero1 et PlayFront. Sur mini-LED ou en pièce éclairée, plusieurs joueurs préfèrent Paper White 45-50 et Black Levels 40-50 (PowerUpGaming donne 1000-2000 / 40-60 / 45-55 pour LED et mini-LED).",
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
          ]
        },
        {
          "name": "HDR Calibration : OLED d'environ 700-900 nits",
          "path": "Pause > Settings > Display > HDR Calibration",
          "recommended": "Max Brightness 1300-1600 (jusqu'à 1800) / Black Levels 20 / Paper White 35",
          "default": "600 / 50 / 50",
          "why": "Règle « deux fois le pic réel » (PlayFront : 1400-1600 sur un Sony A83J de 760 nits ; calculateur communautaire : 1200 pour un LG B4). Désaccord : PowerUpGaming propose 800-1400 / 15-30 / 40-50, et un lecteur de Push Square sur LG OLED 1800 / 40 / 40 car en dessous de 40 les ombres se bouchent. Remonter Black Levels si les scènes de nuit sont illisibles.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://playfront.de/en/gta-6-hdr-kalibrierung-fehlerhaft-diese-werte-muesst-ihr-einstellen/",
            "https://gtavihdrsettings.xyz/",
            "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
            "https://www.pushsquare.com/guides/gta-6-hdr-settings",
            "https://www.resetera.com/threads/hdtvtest-gta-6s-hdr-calibration-is-broken-heres-what-to-do-instead.1693016/"
          ]
        },
        {
          "name": "HDR Calibration : LED d'environ 600 nits",
          "path": "Pause > Settings > Display > HDR Calibration",
          "recommended": "Max Brightness 1200 / Black Levels 20-40 / Paper White 35-45 ; sinon garder 600 / 50 / 50",
          "default": "600 / 50 / 50",
          "why": "Règle du double donnée par Pure Xbox pour les écrans sous 1 000 nits. Peu vérifié : l'auteur voit peu de différence sur un TV de 600 nits et un lecteur (TV ~700 nits) signale du banding et des ombres plus sombres. Sur LCD, ne pas trop baisser Black Levels.",
          "platform": "all",
          "confidence": "low",
          "sources": [
            "https://www.purexbox.com/news/2026/11/hdr-expert-shares-their-three-recommended-display-settings-for-gta-6",
            "https://powerupgaming.co.uk/2026/11/20/gta-6-best-hdr-settings-for-ps5-xbox-oled-led-tvs/",
            "https://www.pushsquare.com/guides/gta-6-hdr-settings"
          ]
        },
        {
          "name": "Black Levels : méthode de réglage",
          "path": "Pause > Settings > Display > HDR Calibration",
          "recommended": "Lumières éteintes, partir de 0 et monter jusqu'à ce que le damier soit tout juste visible (souvent ~20 sur OLED)",
          "default": "50",
          "why": "Méthode HDTVTest. Le curseur n'agit vraiment qu'en dessous de 50 ; 50 convient à une pièce éclairée ou à un LCD. Attention : la scène du prologue aurait un niveau de noir différent du reste du jeu (remarque de forum, non vérifiée).",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
            "https://playfront.de/en/gta-6-hdr-kalibrierung-fehlerhaft-diese-werte-muesst-ihr-einstellen/",
            "https://www.resetera.com/threads/hdtvtest-gta-6s-hdr-calibration-is-broken-heres-what-to-do-instead.1693016/"
          ]
        },
        {
          "name": "Paper White : logique du curseur",
          "path": "Pause > Settings > Display > HDR Calibration",
          "recommended": "35 en pièce sombre, 40-45 en lumière modérée, 50 en pièce éclairée",
          "default": "50",
          "why": "Sert de luminosité générale : chaque baisse de 5 points assombrit l'image d'environ 17 % et réduit aussi le pic, d'où la hausse de Max Brightness. Désaccord : des guides d'avant sortie parlent de 100-200 nits (PixelNitro, forum jeuxvideo.com 120-150) alors que le curseur réel va d'environ 25 à 55 sans unité.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://www.techtimes.com/articles/331195/20261120/gta-6-hdr-settings-game-ignores-ps5-setup-vincent-teoh-urges-2000-max-brightness-1000-nit-tvs.htm",
            "https://gtavihdrsettings.xyz/",
            "https://pixelnitro.com/gta-6-brightness-and-contrast-calibration-best-hdr-settings-for-ps5-and-xbox-2026-guide/",
            "https://www.jeuxvideo.com/forums/42-3010011-77541869-1-0-1-0-quels-reglages-graphiques.htm"
          ]
        },
        {
          "name": "Brightness Calibration (écran SDR ou HDR coupé)",
          "path": "Pause > Settings > Display > HDR sur Off > Brightness Calibration",
          "recommended": "Brightness Level réglé pour que le logo Rockstar soit à peine visible",
          "default": "15",
          "why": "Avec le HDR coupé, la ligne HDR Calibration est remplacée par ce calibrage classique. Source unique pour la valeur par défaut.",
          "platform": "all",
          "confidence": "low",
          "sources": [
            "https://www.theclick.gg/gta-6-brightness-settings/",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/"
          ]
        },
        {
          "name": "Safe Zone",
          "path": "Pause > Settings > Display > Safe Zone",
          "recommended": "Ajuster seulement si la mini-carte ou l'argent sont coupés par les bords",
          "default": null,
          "why": "Corrige l'overscan de certains téléviseurs ; désactiver aussi l'overscan côté TV.",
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
      "title": "Modes graphiques et effets visuels",
      "intro": "Vérification faite : il n'existe aucun mode Performance/Qualité sur console. Digital Foundry confirme 30 i/s sur PS5, PS5 Pro, Series X et Series S, sans mode 40 ou 60 i/s ; environ 1440p interne sur PS5 et Series X, environ 720p sur Series S, et sur PS5 Pro une image proche de la 4K via PSSR avec ombres en ray tracing, le tout appliqué automatiquement. Les seuls réglages visuels sont dans Display > Visual Effects. Pas de curseur de champ de vision (FOV), de grain, d'aberration chromatique ni de profondeur de champ.",
      "settings": [
        {
          "name": "Mode graphique / fréquence d'images",
          "path": "Aucun menu",
          "recommended": "Rien à régler : 30 i/s verrouillé sur toutes les consoles",
          "default": "30 i/s",
          "why": "Les articles qui parlent d'un mode 60 i/s ou d'un mode Performance sont erronés. La PS5 Pro tient mieux les 30 i/s (creux vers 24 i/s uniquement en test d'explosions), la PS5 standard a de petites baisses fréquentes.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://gta-vi.io/news/gta6-digital-foundry-30fps-all-consoles",
            "https://www.tweaktown.com/news/114763/gta-6-deemed-the-single-most-visually-striking-game-of-the-generation-by-tech-experts/index.html",
            "https://guides-factory.com/guides/gta-6-performance",
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
          ]
        },
        {
          "name": "Améliorations PS5 Pro (PSSR, ombres ray tracing)",
          "path": "Aucun menu",
          "recommended": "Automatique ; laisser la résolution PS5 sur Automatique",
          "default": "Activé",
          "why": "Aucune option en jeu ne les contrôle.",
          "platform": "PS5",
          "confidence": "high",
          "sources": [
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://www.tweaktown.com/news/114763/gta-6-deemed-the-single-most-visually-striking-game-of-the-generation-by-tech-experts/index.html"
          ]
        },
        {
          "name": "Motion Blur Strength (Flou de mouvement)",
          "path": "Pause > Settings > Display > Visual Effects > Motion Blur Strength",
          "recommended": "0 pour l'image la plus nette ; 1 ou 2 si les 30 i/s paraissent saccadées",
          "default": "3 (échelle jusqu'à 10)",
          "why": "Réglage le plus cité, y compris sur TikTok. Désaccord : 0 (KeenGamer, Red Bull, TheGamer, TikTok) contre 1-2 (zero1, gta6france) car un peu de flou masque les saccades ; un article isolé propose 7 (peu corroboré). Une liste d'options donne une plage de 3 à 10, contredite par Engadget et les autres qui confirment que 0 coupe l'effet.",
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
          ]
        },
        {
          "name": "Hit Effects Intensity (Effets d'impact)",
          "path": "Pause > Settings > Display > Visual Effects",
          "recommended": "3 ou 4",
          "default": "5 (maximum)",
          "why": "Réduit les flashs et distorsions pendant les fusillades sans les supprimer.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://allthings.how/gta-6-hdr-calibration-display-settings/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Player Status Effects Intensity (Effets d'état du joueur)",
          "path": "Pause > Settings > Display > Visual Effects",
          "recommended": "3 ou 4",
          "default": "5 (maximum)",
          "why": "Allège les filtres d'écran quand la santé est basse.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://allthings.how/gta-6-hdr-calibration-display-settings/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Awareness Effects Intensity",
          "path": "Pause > Settings > Display > Visual Effects",
          "recommended": "Laisser à 5, ou 3-4 selon préférence",
          "default": "5",
          "why": "Ce sont les alertes en bord d'écran (police, menaces hors champ) : utiles, à ne pas trop baisser.",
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
          "recommended": "Off ; On seulement si phares et flashs vous éblouissent",
          "default": "Off",
          "why": "Atténue les sources lumineuses vives, ne corrige pas un mauvais calibrage. Désaccord : zero1 dit Off, Red Bull dit On.",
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
          "recommended": "Version atténuée si l'éclair blanc vous gêne",
          "default": "Bright",
          "why": "Option de confort pour les yeux, surtout sur OLED dans le noir.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-hdr-calibration-display-settings/",
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings"
          ]
        },
        {
          "name": "High Contrast Shaders (Shaders à contraste élevé)",
          "path": "Pause > Settings > Display",
          "recommended": "Off, sauf besoin d'accessibilité",
          "default": "Off",
          "why": "Colore fortement personnages et objets interactifs : très lisible mais dénature l'image. Désaccord : KeenGamer et Red Bull conseillent On, zero1 Off sauf besoin.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Blood & Gore Intensity / Dismemberment",
          "path": "Pause > Settings > Display > Visual Effects",
          "recommended": "Selon préférence",
          "default": "High / On",
          "why": "Aucun impact sur les performances ; à baisser pour un rendu moins violent.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://allthings.how/gta-6-hdr-calibration-display-settings/",
            "https://allthings.how/gta-6-accessibility-options/",
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings"
          ]
        },
        {
          "name": "Champ de vision (FOV), grain, aberration chromatique",
          "path": "Aucun menu",
          "recommended": "Indisponible sur console",
          "default": null,
          "why": "Aucun de ces curseurs n'existe dans la version console.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://cryptogames.gg/gta-6-camera-settings-height-follow-speed-fov/"
          ]
        }
      ]
    },
    {
      "id": "conduite",
      "title": "Conduite : caméra, direction, manette",
      "intro": "Les réglages de conduite sont répartis sur quatre onglets (Camera, Controller, Gameplay, Audio). Il n'y a ni aide à la conduite de type contrôle de traction, ni sensibilité de direction dédiée : la direction se règle uniquement par la zone morte du stick gauche. Pas de vue cockpit officielle non plus. Les valeurs de zone morte sont le principal point de désaccord entre les guides.",
      "settings": [
        {
          "name": "Height (All Vehicles) (Hauteur de caméra en véhicule)",
          "path": "Pause > Settings > Camera > Land & Water Vehicles > Height (All Vehicles)",
          "recommended": "High",
          "default": "Medium (2 sur 3)",
          "why": "Relève la caméra pour que l'arrière de la voiture masque moins la route et le trafic. S'applique aussi aux aéronefs.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://space4games.com/en/games-en/gta-6-driving-camera-steering-settings/",
            "https://allthings.how/gta-6-camera-settings-camera-shake/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
            "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
          ]
        },
        {
          "name": "Follow Delay (Driver)",
          "path": "Pause > Settings > Camera > Land & Water Vehicles",
          "recommended": "0",
          "default": "0",
          "why": "La caméra revient derrière la voiture dès que vous lâchez le stick droit. Déjà à 0 par défaut : à vérifier simplement.",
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
          "recommended": "10 (retour rapide) ; descendre vers 6-8 si le recentrage vous gêne",
          "default": "10 / 10",
          "why": "Règle la vitesse du recentrage automatique. Désaccord : un post viral sur X conseille de tout mettre à 0 pour supprimer le recentrage automatique (caméra entièrement manuelle) ; les guides conseillent de garder un retour rapide. Affaire de goût.",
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
          "recommended": "Laisser par défaut",
          "default": "4 / 4 / délai 10",
          "why": "Ne concerne que les phases où vous êtes passager.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-driving-settings-explained/",
            "https://allthings.how/gta-6-camera-settings-camera-shake/"
          ]
        },
        {
          "name": "Cinematic Vehicle Crash Frequency (Caméra d'accident cinématique)",
          "path": "Pause > Settings > Camera > Cinematic",
          "recommended": "Valeur la plus basse (0 ou 1 selon les sources)",
          "default": "3",
          "why": "Supprime les ralentis qui coupent la conduite à chaque choc, surtout en poursuite. L'échelle exacte est contestée (1-5 selon une liste d'options, 0 cité ailleurs).",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://allthings.how/gta-6-camera-settings-camera-shake/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
            "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
          ]
        },
        {
          "name": "Camera Shake (Tremblements de caméra)",
          "path": "Pause > Settings > Camera > Comfort > Camera Shake",
          "recommended": "Off",
          "default": "On",
          "why": "Supprime les secousses lors des chocs et explosions ; image plus stable à 30 i/s.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://www.thegamer.com/grand-theft-auto-6-gta-best-settings-to-change/",
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://allthings.how/gta-6-camera-settings-camera-shake/"
          ]
        },
        {
          "name": "Deadzone (Left Stick) (Zone morte du stick gauche)",
          "path": "Pause > Settings > Controller > DualSense Wireless Controller Features (Xbox : section des fonctions de la manette)",
          "recommended": "Deux écoles : 1-2 pour une direction plus vive ; 6-7 si la voiture réagit trop au moindre mouvement",
          "default": "4",
          "why": "C'est le seul réglage de direction. Désaccord net : GamesFuze (0-2) et Dexerto (2) baissent, MakeUseOf et TheGamer montent à 7 pour limiter le survirage. Les deux sont défendables : tester sur la même route en changeant d'un cran. Valeur par défaut 4 selon la majorité, 5 selon une liste d'options.",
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
          ]
        },
        {
          "name": "Adaptive Speed Limiter (Limiteur de vitesse adaptatif)",
          "path": "Pause > Settings > Controller > DualSense Wireless Controller Features > Adaptive Speed Limiter",
          "recommended": "Off pour la conduite sportive ; On pour rouler sans attirer la police",
          "default": "On",
          "why": "Crée un point dur sur R2 qui maintient la voiture à une vitesse adaptée à la route ; il faut forcer pour accélérer à fond. Fonction DualSense, non confirmée sur Xbox.",
          "platform": "PS5",
          "confidence": "high",
          "sources": [
            "https://allthings.how/how-to-turn-off-the-adaptive-speed-limiter-in-gta-6-and-what-it-does/",
            "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
            "https://gamesfuze.com/guides/gta-6-how-to-improve-driving-best-settings/",
            "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes",
            "https://www.makeuseof.com/gta-6-settings-worth-changing/"
          ]
        },
        {
          "name": "Adaptive Triggers Resistance (Gâchettes adaptatives)",
          "path": "Pause > Settings > Controller > DualSense Wireless Controller Features",
          "recommended": "Off si fatigue ou conduite longue ; On pour l'immersion",
          "default": "On",
          "why": "Désaccord : Dexerto coupe tout, GamesFuze et gta6france gardent activé pour le ressenti. On peut aussi baisser l'intensité au niveau console (PS5 : Paramètres > Accessoires > Manettes).",
          "platform": "PS5",
          "confidence": "medium",
          "sources": [
            "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
            "https://gamesfuze.com/guides/gta-6-how-to-improve-driving-best-settings/",
            "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
          ]
        },
        {
          "name": "Adaptive Triggers Vibration",
          "path": "Pause > Settings > Controller > DualSense Wireless Controller Features",
          "recommended": "Off si le bourdonnement des gâchettes gêne",
          "default": "On",
          "why": "Réglage distinct de la résistance ; purement affaire de confort.",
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
          "recommended": "5 à 8",
          "default": "10 (échelle 0-10)",
          "why": "Garde le retour de la route sans fatiguer les mains. Sur Xbox, la vibration peut aussi se couper dans les réglages d'accessibilité de la console.",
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
          "name": "Frein à main et commandes de conduite",
          "path": "Pause > Settings > Control Scheme (page Land / Water Vehicles)",
          "recommended": "À connaître : frein à main sur Croix / A, tir depuis la voiture sur R1 / RB",
          "default": "Schéma Default",
          "why": "Changement par rapport à GTA 5 (frein à main sur R1). Pas de remappage libre : seulement trois schémas (Default, Classic, Left-Handed). Les touches de conduite du schéma Classic ne sont pas documentées.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://allthings.how/gta-6-how-to-handbrake-drift/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://www.makeuseof.com/gta-6-settings-worth-changing/"
          ]
        },
        {
          "name": "Nitrous",
          "path": "Pause > Settings > Gameplay > Nitrous",
          "recommended": "Press (appui simple) si maintenir L3 est inconfortable",
          "default": "Hold",
          "why": "Le nitro partage L3 avec le klaxon ; le mode appui évite de maintenir le stick enfoncé en plein virage.",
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
          "recommended": "Off pour l'expérience prévue ; On si les voitures cassent trop vite à votre goût",
          "default": "Off",
          "why": "Les véhicules encaissent davantage avant la panne. Le jeu prévient que cela modifie nettement l'équilibre. MakeUseOf l'active, Red Bull et Space4Games conseillent de commencer sans.",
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
          "recommended": "Restricted (défaut)",
          "default": "Restricted",
          "why": "Conduite automatique vers le point GPS, uniquement en caméra cinématique ; Restricted ne l'autorise que dans les situations sûres.",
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
          "recommended": "On si vous roulez souvent à moto",
          "default": "Off",
          "why": "Met automatiquement le casque sur moto et vélo.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-driving-settings-explained/",
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
          ]
        },
        {
          "name": "Drive-By Assist (Aide au tir en voiture)",
          "path": "Pause > Settings > Gameplay > Combat > Drive-By Assist",
          "recommended": "On",
          "default": "On",
          "why": "Vise automatiquement la cible la plus proche quand on tire en conduisant.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://allthings.how/gta-6-best-aim-settings/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Vue à la première personne en véhicule",
          "path": "Aucun menu (D-pad bas maintenu : trois distances de caméra)",
          "recommended": "Indisponible officiellement",
          "default": null,
          "why": "Pas de vue cockpit ni de mode première personne complet. Seule la vue du téléphone (D-pad haut, option Camera > Comfort > Phone Display) passe en vue subjective ; un bug permettant de la conserver circule, non garanti après les mises à jour.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://www.pushsquare.com/guides/gta-6-how-to-go-first-person",
            "https://www.g2a.com/news/gta-6-news/gta-6-first-person-mode/",
            "https://cryptogames.gg/gta-6-camera-settings-height-follow-speed-fov/"
          ]
        },
        {
          "name": "Vehicle Radio",
          "path": "Pause > Settings > Audio > Setup > Vehicle Radio",
          "recommended": "Default, ou Off si vous voulez choisir vous-même",
          "default": "Default",
          "why": "Default : la radio joue seulement si le conducteur précédent l'écoutait ; On : démarre à chaque entrée dans un véhicule ; Off : silence.",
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
          "recommended": "Tones ou Voice pour garder les yeux sur la route",
          "default": "Off",
          "why": "Guidage sonore du GPS (options On, Tones, Voice, Off), coupé par défaut.",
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
      "title": "Visée et commandes à pied",
      "intro": "Les sensibilités vont de 0 à 14 et sont toutes à 7 par défaut. Il n'y a pas de consensus sur les valeurs : une partie des guides baisse la visée (5-6) pour la précision, une autre la monte (9-12) parce que la caméra à 30 i/s paraît lente. Le mode de ciblage et la vitesse de déplacement sont en revanche des changements largement partagés.",
      "settings": [
        {
          "name": "Targeting (Mode de visée / Ciblage)",
          "path": "Pause > Settings > Gameplay > Combat > Targeting",
          "recommended": "Partial pour la plupart ; Lock-On pour des combats faciles ; Free Aim pour viser à la main",
          "default": "Partial",
          "why": "Désaccord : Red Bull, Space4Games, KeenGamer et les sites français gardent Partial ; AllThings.how et MakeUseOf passent en Lock-On (verrouillage sur la cible la plus proche). Lock-On débloque Lock-On Time et Lock-On Target Switch.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://allthings.how/gta-6-best-aim-settings/",
            "https://www.makeuseof.com/gta-6-settings-worth-changing/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Aim Assist Strength (Force de l'aide à la visée)",
          "path": "Pause > Settings > Gameplay > Combat > Aim Assist Strength",
          "recommended": "4 ; 0 pour une visée brute",
          "default": "4 (échelle 0-4)",
          "why": "À 4 le réticule ralentit sur les cibles. Laisser tel quel sauf en Free Aim.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://allthings.how/gta-6-best-aim-settings/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Lock-On Target Switch / Lock-On Time",
          "path": "Pause > Settings > Gameplay > Combat (visible si Targeting = Lock-On)",
          "recommended": "Target Switch sur On ; Lock-On Time augmenté d'un ou deux crans",
          "default": "Off / 4",
          "why": "Permet de changer de cible d'un coup de stick droit et garde le verrouillage plus longtemps sur les cibles mobiles.",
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
          "recommended": "On tous les deux (Shooting Assist sur Off en visée 100 % manuelle)",
          "default": "On / On",
          "why": "Shooting Assist accroche les cibles proches même en Free Aim ; Quick Draw ressort la dernière arme d'une pression de gâchette.",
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
          "name": "Horizontal / Vertical Aim Sensitivity (Sensibilité de visée)",
          "path": "Pause > Settings > Controller > Aim & Look Sensitivity",
          "recommended": "5-6 pour la précision, ou 9-10 si la visée paraît lente",
          "default": "7 (échelle 0-14)",
          "why": "Désaccord majeur : Red Bull, Space4Games et Dexerto baissent à 5-6 pour les petites corrections ; Insider Gaming et gtasix.fr montent à 9-10. La première option est la plus citée ; changer d'un cran à la fois.",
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
          ]
        },
        {
          "name": "Horizontal / Vertical Look Sensitivity (Sensibilité de caméra)",
          "path": "Pause > Settings > Controller > Aim & Look Sensitivity",
          "recommended": "7-8 (jusqu'à 11-12 pour les joueurs rapides)",
          "default": "7 (échelle 0-14)",
          "why": "Vitesse de caméra hors visée. Dexerto : 8 horizontal / 7 vertical ; Insider Gaming : 11-12 ; Red Bull : 7 ou plus.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
            "https://insider-gaming.com/gta-6-best-aim-controller-settings/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://allthings.how/gta-6-camera-settings-camera-shake/"
          ]
        },
        {
          "name": "Look Acceleration / Aim Acceleration",
          "path": "Pause > Settings > Controller > Aim & Look Sensitivity",
          "recommended": "Look 6-7, Aim 4-7 ; monter l'accélération plutôt que la sensibilité si la caméra démarre lentement",
          "default": "7",
          "why": "Désaccord : Dexerto baisse (6 / 4), Insider Gaming et gtasix.fr augmentent, et un post viral sur X règle sur 14 en affirmant que 14 revient à désactiver l'accélération (non vérifié).",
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
          "name": "Aim Response Curve (Courbe de réponse)",
          "path": "Pause > Settings > Controller > Aim & Look Sensitivity > Aim Response Curve",
          "recommended": "Standard pour commencer ; Linear pour une réponse directe",
          "default": "Standard",
          "why": "Quatre courbes : Standard, Linear, Precision (lente au début de course), Aggressive (toujours rapide). Red Bull, Dexerto et Space4Games restent sur Standard ; gtasix.fr et le post viral préfèrent Linear.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
            "https://www.gta6map.net/wiki/gta-6/guides/gta-6-controller-settings",
            "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
          ]
        },
        {
          "name": "Deadzone (Right Stick) (Zone morte du stick droit)",
          "path": "Pause > Settings > Controller > DualSense Wireless Controller Features",
          "recommended": "2 si la manette ne dérive pas ; remonter d'un cran tant que la caméra bouge seule",
          "default": "4",
          "why": "Une zone morte plus petite rend la visée plus réactive. Méthode : poser la manette, observer la caméra quelques secondes, augmenter de 1 si elle dérive.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
            "https://gamesfuze.com/guides/gta-6-how-to-improve-driving-best-settings/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://allthings.how/gta-6-best-aim-settings/",
            "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
          ]
        },
        {
          "name": "Control Scheme (Schéma de commandes)",
          "path": "Pause > Settings > Control Scheme",
          "recommended": "Classic si vous venez de GTA 5 ; Default sinon",
          "default": "Default",
          "why": "Default place la course sur L3 ; Classic la remet sur Croix / A avec le saut sur Carré. Désaccord : AllThings.how, MakeUseOf et gtasix.fr recommandent Classic, Dexerto conseille de rester sur Default. Left-Handed inverse sticks et gâchettes.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
            "https://www.makeuseof.com/gta-6-settings-worth-changing/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
            "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox"
          ]
        },
        {
          "name": "Movement Speed (Vitesse de déplacement)",
          "path": "Pause > Settings > Gameplay > Movement > Movement Speed",
          "recommended": "Jog",
          "default": "Walk",
          "why": "La marche par défaut est jugée très lente ; Jog évite de cliquer L3 sans arrêt. Options : Walk, Fast Walk, Jog, Run (gtasix.fr va jusqu'à Run).",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://www.makeuseof.com/gta-6-settings-worth-changing/",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://insider-gaming.com/gta-6-best-aim-controller-settings/",
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Combat Movement Speed",
          "path": "Pause > Settings > Gameplay > Movement > Combat Movement Speed",
          "recommended": "Run (ou laisser Fast Walk)",
          "default": "Fast Walk",
          "why": "Déplacement plus vif en fusillade. Valeur par défaut contestée : Fast Walk selon AllThings.how, Walk selon Insider Gaming.",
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
          "why": "À laisser tel quel ; peu documenté.",
          "platform": "all",
          "confidence": "low",
          "sources": [
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
          ]
        },
        {
          "name": "Cover Selection (Couverture)",
          "path": "Pause > Settings > Gameplay > Combat > Cover Selection",
          "recommended": "Camera & Movement (défaut)",
          "default": "Camera & Movement",
          "why": "La couverture (R1) est choisie selon la caméra et la direction du déplacement ; aucun guide ne recommande de changer.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-best-aim-settings/",
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
            "https://insider-gaming.com/gta-6-best-aim-controller-settings/"
          ]
        },
        {
          "name": "Weapon Sway (Balancement de l'arme)",
          "path": "Pause > Settings > Camera > Comfort > Weapon Sway",
          "recommended": "Off si le flottement du viseur gêne ; sinon On",
          "default": "On",
          "why": "Supprime la dérive de l'arme en visée ; utile contre le mal des transports. gtasix.fr conseille de le laisser activé.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-camera-settings-camera-shake/",
            "https://allthings.how/gta-6-best-aim-settings/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Touch Pad Button / View Button",
          "path": "Pause > Settings > Controller",
          "recommended": "Map",
          "default": "Map",
          "why": "Ouvre la carte d'une pression ; l'autre choix est Camera.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://www.dexerto.com/wikis/gta-6/best-controller-settings/",
            "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Projectile Arc (Trajectoire des projectiles)",
          "path": "Pause > Settings > UI > Reticle > Projectile Arc",
          "recommended": "Toujours affichée",
          "default": "Off (à la demande via R3)",
          "why": "Affiche l'arc des grenades sans appuyer sur R3 en visant.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
            "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
            "https://allthings.how/gta-6-best-aim-settings/"
          ]
        },
        {
          "name": "Persistent Center Dot",
          "path": "Pause > Settings > UI > Reticle > Persistent Center Dot",
          "recommended": "On",
          "default": "Off",
          "why": "Un point central permanent aide à viser avant de dégainer et réduit le mal des transports.",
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
      "title": "Caméra et confort",
      "intro": "L'onglet Camera compte 24 lignes réparties en On Foot, Land & Water Vehicles, Comfort, Aircraft, Underwater et Cinematic. Les réglages de confort sont les plus utiles à 30 i/s.",
      "settings": [
        {
          "name": "Camera Bob (Balancement de caméra)",
          "path": "Pause > Settings > Camera > Comfort > Camera Bob",
          "recommended": "3 à 5 ; minimum en cas de nausées",
          "default": "10 (maximum)",
          "why": "Réduit le balancement à la marche, à la course et à la nage. Désaccord : Red Bull et Space4Games 3-5, zero1 0-3, TheGamer et gtasix.fr le coupent complètement.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://zero1.gg/guides/gta-6-best-graphics-display-settings",
            "https://www.thegamer.com/grand-theft-auto-6-gta-best-settings-to-change/",
            "https://allthings.how/gta-6-camera-settings-camera-shake/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Height (On Foot) (Hauteur de caméra à pied)",
          "path": "Pause > Settings > Camera > On Foot > Height (On Foot)",
          "recommended": "Medium, ou High pour une vue plus large en ville",
          "default": "Medium",
          "why": "Affaire de goût ; gtasix.fr préfère High.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-camera-settings-camera-shake/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
            "https://cryptogames.gg/gta-6-camera-settings-height-follow-speed-fov/"
          ]
        },
        {
          "name": "Horizontal / Vertical Follow Speed (On Foot)",
          "path": "Pause > Settings > Camera > On Foot",
          "recommended": "Laisser à 10",
          "default": "10 / 10",
          "why": "Un post viral conseille 0 pour une caméra entièrement manuelle ; non recommandé par les guides.",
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
          "why": "Le jeu mémorise la vue choisie pour chaque situation (à pied, en véhicule).",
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
          "recommended": "1 ou 2 ; garder 3 pour l'effet cinéma",
          "default": "3",
          "why": "Moins de ralentis qui interrompent les fusillades.",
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
          "recommended": "Off si les plans automatiques à l'arrêt vous agacent",
          "default": "On",
          "why": "Coupe les vues cinématiques qui se lancent quand on ne touche plus la manette.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-camera-settings-camera-shake/"
          ]
        },
        {
          "name": "Follow Roll (aéronefs)",
          "path": "Pause > Settings > Camera > Aircraft > Follow Roll",
          "recommended": "Off en cas d'inconfort en vol",
          "default": "On",
          "why": "La caméra ne s'incline plus avec l'appareil.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-camera-settings-camera-shake/",
            "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
          ]
        },
        {
          "name": "Phone Display",
          "path": "Pause > Settings > Camera > Comfort > Phone Display",
          "recommended": "Default",
          "default": "Default",
          "why": "L'autre choix, First Person, affiche le téléphone en vue subjective.",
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
      "title": "Interface, mini-carte et sous-titres",
      "intro": "L'onglet UI compte environ 70 lignes. Les changements utiles concernent la navigation, les sous-titres (les voix sont en anglais uniquement) et les unités.",
      "settings": [
        {
          "name": "Minimap / Navigation Experience (Mini-carte)",
          "path": "Premier lancement : Navigation Experience ; ensuite Pause > Settings > UI > Navigation > Minimap",
          "recommended": "Minimap Always On (Minimap = On) le temps d'apprendre la carte",
          "default": "Selon le choix initial (Dynamic proposé en premier)",
          "why": "En mode dynamique, la mini-carte disparaît dans les moments calmes. Désaccord : AllThings.how, Red Bull et Space4Games veulent l'affichage permanent ; KeenGamer et gta6france préfèrent le mode dynamique pour l'immersion.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
            "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
          ]
        },
        {
          "name": "Compass (Boussole)",
          "path": "Pause > Settings > UI > Navigation > Compass",
          "recommended": "Dynamic",
          "default": "Off",
          "why": "N'apparaît qu'en conduite, quand on est recherché ou sur pression du D-pad.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
            "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
          ]
        },
        {
          "name": "GPS Route / GPS Turn Indicators / In-World Markers / Interaction Markers",
          "path": "Pause > Settings > UI > Navigation",
          "recommended": "Tout sur On",
          "default": "On",
          "why": "Aides de guidage à conserver, au moins pendant les premières heures.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://allthings.how/gta-6-hud-settings-minimap-street-names/"
          ]
        },
        {
          "name": "Street Names (Noms de rues)",
          "path": "Pause > Settings > UI > HUD Notifications > Street Names",
          "recommended": "On",
          "default": "Off",
          "why": "Aide à se repérer sur une carte très vaste.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Subtitles (Sous-titres)",
          "path": "Pause > Settings > UI > Subtitles & Captions > Subtitles",
          "recommended": "On",
          "default": "Mission Only (ou Off selon le choix au premier lancement)",
          "why": "Affiche aussi les dialogues hors mission ; indispensable car il n'y a pas de doublage français.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
            "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/",
            "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
          ]
        },
        {
          "name": "Subtitles Size / Background / Speaker Names",
          "path": "Pause > Settings > UI > Subtitles & Captions",
          "recommended": "Medium ou Large ; Background Transparent ou Solid ; Speaker Names On",
          "default": "Selon le choix initial / Off / Off",
          "why": "Lisibilité depuis un canapé et dans les scènes lumineuses ; le nom indique qui parle.",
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
          "recommended": "Off, ou Non-Speech si vous jouez à faible volume",
          "default": "Off",
          "why": "Ajoute la description des sons (options Off, Non-Speech, Environment, On).",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://allthings.how/gta-6-accessibility-options/",
            "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
          ]
        },
        {
          "name": "UI Text Size (Taille du texte)",
          "path": "Pause > Settings > UI > Scaling & Readability > UI Text Size",
          "recommended": "Medium ou Large",
          "default": "Small",
          "why": "Le texte par défaut est petit sur un téléviseur éloigné (choix : Small, Medium, Large, X Large).",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/",
            "https://allthings.how/gta-6-accessibility-options/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/"
          ]
        },
        {
          "name": "Map Blip Size / Minimap Blip Size",
          "path": "Pause > Settings > UI > Scaling & Readability",
          "recommended": "Large",
          "default": "Default",
          "why": "Icônes plus lisibles le temps d'apprendre la carte.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/",
            "https://allthings.how/gta-6-accessibility-options/",
            "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
          ]
        },
        {
          "name": "Units of Measurement (Unités)",
          "path": "Pause > Settings > UI > Units of Measurement",
          "recommended": "Metric, Kilograms, Celsius, horloge 24 heures",
          "default": "Imperial, Pounds, Fahrenheit (captures d'écran)",
          "why": "Distances en kilomètres et mètres, plus naturelles pour un joueur français. Valeur par défaut relevée sur des captures anglophones ; elle peut dépendre de la région.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://playday.one/2026/11/18/all-in-game-options-in-gta-6/"
          ]
        },
        {
          "name": "Help Text / Reminder Tips (aides et tutoriels)",
          "path": "Pause > Settings > UI > HUD Notifications",
          "recommended": "On au début ; Reminder Tips sur Off une fois les commandes acquises",
          "default": "On",
          "why": "Le jeu avertit que couper Help Text peut rendre certains passages plus difficiles ; les textes restent consultables dans le Brief.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-hud-settings-minimap-street-names/",
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://gta6france.fr/gta-6-meilleurs-reglages-ps5-xbox-manette-visee-graphismes"
          ]
        },
        {
          "name": "Progress Notifications",
          "path": "Pause > Settings > UI > Progress Notifications",
          "recommended": "Couper les catégories qui encombrent (Stunts, Basketball...) plus tard dans la partie",
          "default": "On (Weapons, Vehicles, Animals, Challenges sur Off)",
          "why": "Allège le HUD une fois le jeu pris en main.",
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
          "recommended": "Laisser sur On",
          "default": "On",
          "why": "Le désactiver complique les mini-jeux (avertissement affiché par le jeu).",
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
          "why": "Aucun guide ne recommande de les couper ; à désactiver seulement pour un HUD minimal.",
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
      "intro": "L'onglet Audio est court (15 lignes : Setup, Volume, Narration). Vérification faite : il n'existe ni réglage de plage dynamique, ni option « dialogue boost », ni choix de sortie audio en jeu ; l'équilibre se fait avec les curseurs de volume et les réglages de la console.",
      "settings": [
        {
          "name": "Dialogue (volume)",
          "path": "Pause > Settings > Audio > Volume > Dialogue",
          "recommended": "10",
          "default": "10 (échelle 1-10)",
          "why": "Garder les dialogues au maximum et baisser le reste plutôt que de monter le volume du téléviseur.",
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
          "recommended": "7 ou 8 si les dialogues sont couverts",
          "default": "10",
          "why": "Rééquilibre le mixage en faveur des voix.",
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
          "recommended": "5 ou 6 au casque",
          "default": "10",
          "why": "La radio est jugée trop forte, surtout au casque. Source unique pour la valeur.",
          "platform": "all",
          "confidence": "low",
          "sources": [
            "https://www.makeuseof.com/gta-6-settings-worth-changing/"
          ]
        },
        {
          "name": "Tinnitus Reduction (Réduction des acouphènes)",
          "path": "Pause > Settings > Audio > Setup > Tinnitus Reduction",
          "recommended": "On",
          "default": "Off",
          "why": "Atténue le sifflement aigu après les explosions, surtout au casque.",
          "platform": "all",
          "confidence": "high",
          "sources": [
            "https://www.redbull.com/us-en/gta-6-best-settings-ps5-xbox",
            "https://space4games.com/en/games-en/gta-6-best-settings-guide/",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://allthings.how/gta-6-accessibility-options/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Mute Licensed Music",
          "path": "Pause > Settings > Audio > Setup > Mute Licensed Music",
          "recommended": "On uniquement pour diffuser ou enregistrer",
          "default": "Off",
          "why": "Coupe les morceaux sous licence des radios ; ne garantit pas l'absence de réclamation de droits.",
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
          "recommended": "Off, sauf écoute sur une seule oreille",
          "default": "Off",
          "why": "Mélange les deux canaux ; utile avec un seul écouteur.",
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
          "recommended": "Speaker selon préférence ; Cop Scanner sur On pour l'immersion",
          "default": "On / Off",
          "why": "Envoie le téléphone, le GPS et la radio de police dans le haut-parleur de la DualSense ; inactif au casque.",
          "platform": "PS5",
          "confidence": "medium",
          "sources": [
            "https://allthings.how/gta-6-driving-settings-explained/",
            "https://allthings.how/gta-6-accessibility-options/",
            "https://www.gta6map.net/wiki/gta-6/guides/gta-6-audio-settings"
          ]
        },
        {
          "name": "Audio 3D (PS5) / Dolby Atmos ou Windows Sonic (Xbox)",
          "path": "PS5 : Paramètres > Son > Audio 3D ; Xbox : Paramètres > Général > Volume et sortie audio",
          "recommended": "Activé et calibré au casque",
          "default": null,
          "why": "Meilleure localisation des sons ; réglage console, pas dans le jeu.",
          "platform": "all",
          "confidence": "medium",
          "sources": [
            "https://beebom.com/gta-6-best-ps5-settings/",
            "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro/",
            "https://www.gtasix.fr/meilleurs-reglages-gta-6/"
          ]
        },
        {
          "name": "Screen Narration / Audio Descriptions",
          "path": "Pause > Settings > Audio > Narration",
          "recommended": "Off (sauf besoin)",
          "default": "Off",
          "why": "Si une voix lit les menus, c'est cette option, proposée dès le premier écran. En anglais uniquement.",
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
      "title": "Accessibilité et options de jeu",
      "intro": "Il n'y a pas d'onglet Accessibility : les options sont dans le groupe Accessibility de l'onglet Gameplay et dispersées dans UI, Display, Camera et Audio. Aucune source consultée ne décrit d'option de sauvegarde automatique réglable : point non vérifié.",
      "settings": [
        {
          "name": "Tap Assist",
          "path": "Pause > Settings > Gameplay > Accessibility > Tap Assist",
          "recommended": "Activé si le martelage de boutons fatigue",
          "default": "Off",
          "why": "Une pression compte pour plusieurs, ou devient un maintien (5 choix).",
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
          "recommended": "Selon besoin",
          "default": "Off / Off",
          "why": "Raccourcit ou supprime les appuis prolongés.",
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
          "recommended": "Toggle (bascule) pour Aiming si maintenir L2 fatigue",
          "default": "Hold",
          "why": "Transforme les maintiens en bascules, action par action.",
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
          "recommended": "On si basket, musculation ou démarrage au fil vous bloquent",
          "default": "Off",
          "why": "Réduit les entrées demandées dans les mini-jeux.",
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
          "why": "Évite les rotations répétées du stick pendant la pêche.",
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
          "recommended": "Off au départ",
          "default": "Off",
          "why": "Réduit la vie des ennemis et les dégâts subis : change l'équilibre, à réserver à ceux qui en ont besoin.",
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
          "recommended": "L3 + R3 (défaut)",
          "default": "L3 + R3",
          "why": "Deux choix de commande ; rien à changer sauf gêne physique.",
          "platform": "all",
          "confidence": "low",
          "sources": [
            "https://allthings.how/gta-6-accessibility-options/"
          ]
        },
        {
          "name": "Focus Trail Colorblind Mode / Color Adjustments",
          "path": "Pause > Settings > Display (Focus Trail) et UI > Scaling & Readability (Color Adjustments)",
          "recommended": "Activer uniquement en cas de daltonisme",
          "default": "Off / Off",
          "why": "Renforce les couleurs des traînées de Focus et propose des filtres de couleur.",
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
          "recommended": "Automatic (défaut)",
          "default": "Automatic",
          "why": "Range l'arme en entrant dans un véhicule ; aucun guide ne recommande de changer.",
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
          "recommended": "Sans objet hors abonnement GTA+",
          "default": "On",
          "why": "Ne concerne que les abonnés GTA+ ; source unique.",
          "platform": "all",
          "confidence": "low",
          "sources": [
            "https://allthings.how/best-gta-6-settings-to-change-first-on-ps5/"
          ]
        },
        {
          "name": "Restore Default / Restore All",
          "path": "Dans chaque onglet : Carré (ligne) ou Triangle (onglet entier)",
          "recommended": "À utiliser pour revenir en arrière après un test",
          "default": null,
          "why": "Permet d'expérimenter sans risque : Carré réinitialise la ligne sélectionnée, Triangle tout l'onglet.",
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
