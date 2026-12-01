/* Illustrations des véhicules et des armes : silhouettes dessinées pour le site (aucune image du jeu).
   Une silhouette par type, choisie d'après la classe ou la catégorie (noms français ou anglais),
   avec quelques cas repérés par le nom (char, camion, bus, couteau…). */
(function () {
  'use strict';
  function wh(x, y, r) { r = r || 7; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><circle class="h" cx="' + x + '" cy="' + y + '" r="' + (r * 0.42).toFixed(1) + '"/>'; }
  function p(d, c) { return '<path' + (c ? ' class="' + c + '"' : '') + ' d="' + d + '"/>'; }
  var V = {
    sedan: p('M6 37V29q1-5 10-6l20-2 11-9q3-2 9-2h18q6 0 11 5l7 6 15 2q6 1 6 6v8z') + p('M48 20l8-7h9v7zM68 20v-7h7q4 0 7 3l4 4z', 'g') + wh(27, 38) + wh(93, 38),
    compact: p('M14 37V28q1-5 9-6l12-1 10-9q3-2 8-2h17q6 0 10 4l9 9 8 1q5 1 5 6v7z') + p('M46 20l8-7h8v7zM65 20v-7h7q4 0 7 4l3 3z', 'g') + wh(32, 38) + wh(88, 38),
    sports: p('M4 37v-6q2-4 12-5l26-3 14-8q4-2 10-2h12q6 0 12 5l8 6 12 2q5 1 5 5v6z') + p('M50 22l9-6h9v6zM71 22v-6h6q4 0 8 3l4 3z', 'g') + wh(26, 38) + wh(94, 38),
    supercar: p('M2 37v-4q0-3 8-4l22-3 28-12q4-2 10-2h10q8 0 16 6l8 6 10 2q6 1 6 5v6z') + p('M60 22l13-8h8v8zM84 22v-8q6 1 11 8z', 'g') + p('M2 24h10v3H2z') + wh(26, 38) + wh(94, 38),
    muscle: p('M4 37V27q1-3 8-3l30-2 9-9q2-2 7-2h20q5 0 9 4l7 7 18 1q6 0 6 5v9z') + p('M53 21l7-7h9v7zM72 21v-7h6q3 0 6 3l4 4z', 'g') + wh(25, 38, 8) + wh(95, 38, 8),
    classic: p('M3 37V29q0-4 6-5l14-1q5-1 8-4l8-7q3-2 8-2h22q5 0 8 3l9 9 22 1q7 0 8 5l1 9z') + p('M41 20l7-7h10v7zM61 20v-7h9q3 0 5 2l5 5z', 'g') + wh(25, 38) + wh(94, 38),
    suv: p('M6 37V24q1-5 9-5h22l9-10q2-2 7-2h34q5 0 8 3l8 9h6q5 0 6 5v13z') + p('M44 18l8-8h13v8zM68 18v-8h14q3 0 5 3l4 5z', 'g') + wh(28, 38, 8) + wh(92, 38, 8),
    pickup: p('M4 37V24h60V12q0-3 3-3h20q4 0 7 3l8 9 10 1q5 1 5 6v9z') + p('M70 20v-8h15q2 0 4 2l6 6z', 'g') + p('M6 24h56v3H6z', 'g') + wh(25, 38, 8) + wh(92, 38, 8),
    offroad: p('M8 36V22q0-4 5-4h24l6-9q2-3 6-3h30q4 0 6 3l8 11h11q5 0 6 5v11z') + p('M42 17l6-8h13v8zM64 17v-8h14q2 0 4 2l5 6z', 'g') + p('M2 16h7v12H2z') + wh(28, 38, 9) + wh(92, 38, 9),
    van: p('M4 37V14q0-6 6-6h66q6 0 10 4l12 12 14 2q5 1 5 6v5z') + p('M80 22V12h4q3 0 5 2l8 8z', 'g') + p('M10 12h20v8H10zM34 12h20v8H34z', 'g') + wh(26, 38) + wh(94, 38),
    truck: p('M2 37V8h70v29z') + p('M75 37V14q0-4 4-4h18q4 0 6 3l10 13q2 3 2 6v5z') + p('M82 24V14h14l8 10z', 'g') + wh(18, 38) + wh(36, 38) + wh(98, 38),
    bus: p('M3 37V10q0-4 4-4h98q6 0 8 6l3 14v11z') + p('M9 10h12v10H9zM25 10h12v10H25zM41 10h12v10H41zM57 10h12v10H57zM73 10h12v10H73zM89 10h12v10H89zM105 10h4l3 12h-7z', 'g') + wh(24, 38) + wh(96, 38),
    police: p('M6 37V29q1-5 10-6l20-2 11-9q3-2 9-2h18q6 0 11 5l7 6 15 2q6 1 6 6v8z') + p('M48 20l8-7h9v7zM68 20v-7h7q4 0 7 3l4 4z', 'g') + '<rect class="l1" x="56" y="5" width="9" height="4" rx="1"/><rect class="l2" x="65" y="5" width="9" height="4" rx="1"/>' + wh(27, 38) + wh(93, 38),
    ambulance: p('M3 37V8h72v29z') + p('M78 37V16q0-4 4-4h12q4 0 6 3l10 11q4 1 4 6v5z') + p('M84 24V16h11l7 8z', 'g') + p('M33 15h8v6h6v8h-6v6h-8v-6h-6v-8h6z', 'l2') + wh(22, 38) + wh(96, 38),
    tank: p('M10 30h100q4 0 4 4t-4 4H10q-4 0-4-4t4-4z') + p('M14 30l6-10h80l6 10z') + p('M40 20v-7q0-3 3-3h30q4 0 6 3l3 7z') + p('M78 12h40v4H78z') + '<circle class="h" cx="22" cy="34" r="2.5"/><circle class="h" cx="40" cy="34" r="2.5"/><circle class="h" cx="58" cy="34" r="2.5"/><circle class="h" cx="76" cy="34" r="2.5"/><circle class="h" cx="94" cy="34" r="2.5"/>',
    tractor: p('M30 32V16h30l4-10h18v26z') + p('M64 9v10h14V9z', 'g') + p('M60 32h30l6 4H60z') + wh(36, 34, 11) + wh(92, 39, 6),
    caddy: p('M20 34v-6q0-4 6-4h52q8 0 10 6l2 4z') + p('M30 24V8M78 24V8', 's') + p('M26 6h58v4H26z') + wh(34, 38) + wh(82, 38),
    camper: p('M4 37V10q0-4 4-4h70q6 0 10 4l10 10 12 2q5 1 5 6v9z') + p('M84 20v-8h3q3 0 5 2l6 6z', 'g') + p('M14 12h14v9H14zM50 12h18v9H50z', 'g') + wh(24, 38) + wh(96, 38),
    moto: p('M40 24q4-7 14-7h10l10 6h8l7-7 4 3-7 9H74l-8 10H46z') + p('M26 38l20-8M94 38L84 14l-6-2M84 14h8', 's') + wh(26, 38, 9) + wh(94, 38, 9),
    bike: '<g class="s">' + p('M28 38l18-20h28l-30 20zM46 18l-4-6h-6M74 18l20 20M74 18l2-8h8') + '</g>' + '<circle class="o" cx="28" cy="38" r="9"/><circle class="o" cx="94" cy="38" r="9"/>',
    boat: p('M4 30h112l-14 12H18z') + p('M40 30V20q0-3 3-3h26l12 13z') + p('M47 22h10v6H47zM61 22h8l6 6H61z', 'g') + p('M0 44q8-3 16 0t16 0 16 0 16 0 16 0 16 0 16 0 8 0', 'w'),
    jetski: p('M14 32q0-6 8-6h28l10-8h16l6 8h22q8 0 12 6l-4 6H20q-6 0-6-6z') + p('M74 16l-4-6h8', 's') + p('M0 44q8-3 16 0t16 0 16 0 16 0 16 0 16 0 16 0 8 0', 'w'),
    plane: p('M6 26q0-3 6-3l20-1 50-1q12 0 18 2l12 4q4 2-1 3l-12 2H14q-8 0-8-6z') + p('M44 23l14-18h10l-6 18zM44 31l14 14h10l-6-14zM6 23l2-14h8l6 13z') + p('M92 22h6l6 4h-12z', 'g'),
    heli: p('M30 26q0-12 18-12h18q14 0 16 12v4q0 6-8 6H38q-8 0-8-6z') + p('M82 24h28l6-6h3l-2 12H82z') + p('M66 16q10 0 13 9H66z', 'g') + p('M8 8h96v3H8zM55 11v4h4v-4z') + p('M38 41h40M44 36v5M70 36v5', 's')
  };
  var W = {
    pistol: p('M16 14h70q4 0 4 4v8H50l-2 4h-6l-4 14q-1 3-4 3H22q-3 0-2-3l6-18-10-2z') + p('M44 26q2 8 10 6', 's'),
    smg: p('M8 14h78q3 0 3 3v7H58l-3 18h-8l2-14H40l-4 14q-1 3-4 3h-8l6-17H8zM89 17h14v4H89z') + p('M16 24L6 34', 's'),
    rifle: p('M4 22l20-6h68q3 0 3 3v6H74l-4 16h-8l3-14H50l-6 10q-2 3-6 3h-6l6-11H22L4 32z') + p('M95 18h22v3H95zM60 12h18v4H60z'),
    shotgun: p('M4 22l22-6h88q3 0 3 3v5H56l-4 2H30L6 32z') + p('M60 24h40v4H60z'),
    sniper: p('M2 22l22-6h60q3 0 3 3v6H70l-3 14h-7l2-12H44l-4 6q-2 3-6 3h-6l4-9H22L2 32z') + p('M87 19h31v3H87z') + p('M42 6h34q4 0 4 4v2H38v-2q0-4 4-4z') + p('M54 12v4M64 12v4', 's'),
    heavy: p('M2 20h116v8H2z') + p('M100 16l18-4v20l-18-4zM2 16l10 4v8L2 32z') + p('M46 28v14h8V28zM64 28l-4 10h7l4-10z') + p('M48 12h16v8H48z'),
    knife: p('M8 26q0-4 4-4h40v8H12q-4 0-4-4z') + p('M52 20h6v12h-6z') + p('M58 22h44q10 0 16 4q-6 4-16 6H58z', 'b'),
    bat: p('M6 23h6v6H6zM12 24h20l84-6q4 0 4 4v8q0 4-4 4L32 28H12z'),
    grenade: p('M60 16q-16 0-18 14 0 14 18 14t18-14q-2-14-18-14z') + p('M54 8h14v8H54zM68 10l12 10-3 3-11-9z') + p('M45 28h30M48 36h24M60 18v24', 'g'),
    melee: p('M10 30l70-14 4 6-70 14z') + p('M78 12q14-4 22 4l-6 6q-6-4-14-2z')
  };
  // nom de classe (FR ou EN) -> silhouette
  var VCLASS = {
    'berline': 'sedan', 'sedan': 'sedan', 'compacte': 'compact', 'compact': 'compact', 'sportive': 'sports', 'sports': 'sports',
    'supercar': 'supercar', 'muscle': 'muscle', 'classique': 'classic', 'classic': 'classic', 'suv': 'suv', 'pick-up': 'pickup', 'pickup': 'pickup',
    'tout-terrain': 'offroad', 'off-road': 'offroad', 'utilitaire': 'van', 'utility': 'van', 'urgence': 'police', 'emergency': 'police',
    'spécial': 'offroad', 'special': 'offroad', 'moto': 'moto', 'motorcycle': 'moto', 'vélo': 'bike', 'bicycle': 'bike',
    'bateau': 'boat', 'boat': 'boat', 'jet-ski': 'jetski', 'jet ski': 'jetski', 'avion': 'plane', 'plane': 'plane', 'hélicoptère': 'heli', 'helicopter': 'heli'
  };
  var WCAT = {
    'pistolet': 'pistol', 'pistol': 'pistol', 'pistolet-mitrailleur': 'smg', 'smg': 'smg', "fusil d'assaut": 'rifle', 'assault rifle': 'rifle',
    'fusil à pompe': 'shotgun', 'shotgun': 'shotgun', 'fusil de précision': 'sniper', 'sniper rifle': 'sniper', 'arme lourde': 'heavy', 'heavy weapon': 'heavy',
    'mêlée': 'melee', 'melee': 'melee', 'lancer': 'grenade', 'throwable': 'grenade', 'spécial': 'pistol', 'special': 'pistol'
  };
  // cas particuliers repérés par le nom ou l'inspiration
  var VNAME = [[/tank|char |apc|blind[ée] de transport de troupes|armored personnel/i, 'tank'], [/bulldozer|tracteur|tractor|fieldmaster/i, 'tractor'],
    [/caddy|golf/i, 'caddy'], [/taxi/i, 'sedan'], [/camping|camper|journey/i, 'camper'], [/ambulance/i, 'ambulance'], [/autocar|dashound|\bbus\b|coach/i, 'bus'],
    [/mule|phantom|boxville|pompiers|fire truck|pumper|camion|truck|stockade|\briot\b|fourgon blind|armored van/i, 'truck']];
  var WNAME = [[/knife|couteau|machete|machette|switchblade/i, 'knife'], [/\bbat\b|batte|golf club|club de golf|cue|queue|baton|matraque/i, 'bat'],
    [/grenade|molotov|bomb/i, 'grenade'], [/lmg|m350|mitrailleuse|machine gun/i, 'rifle'], [/launcher|lance-|boomer|glr|h-at|rpg/i, 'heavy']];
  // teinte par famille
  var TINT = { sedan: '#5aa9ff', compact: '#5aa9ff', classic: '#ffd166', sports: '#ff4fa3', supercar: '#ff4fa3', muscle: '#ff9a4d',
    suv: '#2fe0c8', pickup: '#2fe0c8', offroad: '#2fe0c8', van: '#a9a2cf', truck: '#a9a2cf', bus: '#a9a2cf', camper: '#a9a2cf', caddy: '#a9a2cf', tractor: '#ffd166',
    police: '#5aa9ff', ambulance: '#ff6b6b', tank: '#4ade80', moto: '#ff9a4d', bike: '#4ade80', boat: '#5aa9ff', jetski: '#2fe0c8', plane: '#cfd8e3', heli: '#cfd8e3',
    pistol: '#ff9a4d', smg: '#ff4fa3', rifle: '#ff6b6b', shotgun: '#ffd166', sniper: '#2fe0c8', heavy: '#4ade80', knife: '#cfd8e3', bat: '#ffd166', grenade: '#4ade80', melee: '#cfd8e3' };
  function pick(lists, txt, fallback) {
    for (var i = 0; i < lists.length; i++) if (lists[i][0].test(txt)) return lists[i][1];
    return fallback;
  }
  function svg(kind, set) {
    return '<div class="art" style="--tint:' + TINT[kind] + '" aria-hidden="true"><svg viewBox="0 0 120 48" focusable="false">' + set[kind] + '</svg></div>';
  }
  // Captures officielles de Rockstar Games (page Médias de GTA VI, « Download and share »), réduites à 800 px.
  // Seulement pour des fiches « ★ À retenir » dont le modèle est clairement identifiable sur l'image.
  var MEDIA = 'https://www.rockstargames.com/VI/media';
  var PHOTO = {
    "Cheetah '95": ['cheetah', 'Grotti Cheetah \'95 blanche à bandes rouges devant les Pegassi Residences', "White Grotti Cheetah '95 with red stripes outside the Pegassi Residences"],
    'Squalo': ['squalo', 'Le bateau Squalo de nuit à Vice City', 'The Squalo speedboat at night in Vice City'],
    "Dominator Buggy '67": ['buggy', "Dominator Buggy '67 dans la boue", "Dominator Buggy '67 in the mud"],
    "Stanier '55": ['stanier', "Stanier '55 jaune et blanche, de nuit", "Yellow and white Stanier '55 at night"],
    "Ganado '70 (Jason)": ['ganado', "Ganado '70 avec le kit Retro Build de l'Édition Ultime", "Ganado '70 with the Ultimate Edition Retro Build kit"],
    'Girardi ES9': ['pistolets', "Girardi ES9 et Klose K17 en variantes décorées de l'Édition Ultime", 'Girardi ES9 and Klose K17 in Ultimate Edition decorated variants'],
    'Klose K17': ['pistolets', "Girardi ES9 et Klose K17 en variantes décorées de l'Édition Ultime", 'Girardi ES9 and Klose K17 in Ultimate Edition decorated variants']
  };
  function attr(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function photo(x, root, lang) {
    var ph = x && x.highlight && PHOTO.hasOwnProperty(x.name) ? PHOTO[x.name] : null;
    if (!ph) return '';
    return '<div class="art photo"><img src="' + attr((root || '') + 'img/arsenal/' + ph[0] + '.jpg') + '" alt="' + attr(lang === 'en' ? ph[2] : ph[1]) +
      '" width="800" height="450" loading="lazy" decoding="async"><a class="cr" href="' + MEDIA + '" target="_blank" rel="noopener">© Rockstar Games</a></div>';
  }
  window.GTA6_ART = {
    vehicle: function (v, root, lang) {
      var ph = photo(v, root, lang); if (ph) return ph;
      var c = String(v['class'] || '').toLowerCase(), kind = VCLASS[c] || 'sedan';
      if (kind === 'van' || kind === 'police' || kind === 'offroad') kind = pick(VNAME, (v.name || '') + ' ' + (v.inspiration || ''), kind);
      return svg(kind, V);
    },
    weapon: function (w, root, lang) {
      var ph = photo(w, root, lang); if (ph) return ph;
      var c = String(w.category || '').toLowerCase(), kind = WCAT[c] || 'pistol';
      if (kind === 'melee' || kind === 'grenade' || kind === 'heavy') kind = pick(WNAME, (w.name || '') + ' ' + (w.inspiration || ''), kind);
      return svg(kind, W);
    },
    _all: { V: V, W: W, svg: svg }
  };
})();
