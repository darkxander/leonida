(function () {
  'use strict';

  /* ---------- Données ---------- */
  var D = window.GTA6 || {};
  var settings = D.settings || { categories: [] };
  var chaptersData = D.chapters || { chapters: [] };
  var chapters = chaptersData.chapters || [];
  var mapData = D.map || {};
  var geo = mapData.geography || {};
  var places = mapData.places || [];
  var collectibles = mapData.collectibles || [];
  var eggs = (D.eastereggs || {}).eggs || [];
  var tipsData = D.tips || {};
  var themes = tipsData.themes || [];
  var cheats = tipsData.cheats || [];
  var controls = D.controls || {};
  var ctlGroups = controls.groups || [];
  var vehData = D.vehicles || {}, vehicles = vehData.vehicles || [];
  var wpnData = D.weapons || {}, weapons = wpnData.weapons || [], gear = wpnData.gear || [];

  var app = document.getElementById('app');

  /* ---------- Outils ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function hash(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  function host(u) {
    try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return null; }
  }
  function okUrl(u) { return /^https?:\/\//i.test(u || ''); }
  function srcLinks(list) {
    var seen = {};
    return (list || []).filter(okUrl).map(function (u) {
      var h = host(u);
      if (!h || seen[h]) return '';
      seen[h] = 1;
      return '<a class="src" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(h) + '</a>';
    }).join(' ');
  }
  function linkify(s) {
    return esc(s).replace(/https?:\/\/[^\s;,)]+/g, function (u) {
      return '<a class="src" href="' + u + '" target="_blank" rel="noopener noreferrer">' + (host(u.replace(/&amp;/g, '&')) || 'source') + '</a>';
    });
  }
  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  var CONF = {
    high: ['Vérifié', 'b-ok'], verified: ['Vérifié', 'b-ok'], confirmed: ['Confirmé', 'b-ok'],
    medium: ['Probable', 'b-mid'], single: ['Source unique', 'b-mid'], disputed: ['Discuté', 'b-mid'],
    low: ['Non vérifié', 'b-low'], 'viral-unverified': ['Viral, non vérifié', 'b-low'], rumor: ['Rumeur', 'b-low'],
    debunked: ['Intox', 'b-bad']
  };
  function confBadge(c) {
    var v = CONF[c];
    return v ? '<span class="badge ' + v[1] + '">' + v[0] + '</span>' : '';
  }
  function confGroup(c) {
    if (c === 'debunked') return 'bad';
    if (c === 'high' || c === 'verified' || c === 'confirmed') return 'ok';
    return 'mid';
  }

  /* Cases cochées, mémorisées dans le navigateur */
  var checks = {};
  try { checks = JSON.parse(localStorage.getItem('leonida-checks') || '{}'); } catch (e) { checks = {}; }
  function setCheck(id, on) {
    if (on) checks[id] = 1; else delete checks[id];
    try { localStorage.setItem('leonida-checks', JSON.stringify(checks)); } catch (e) { /* stockage indisponible */ }
  }
  function progress(ids) {
    var done = ids.filter(function (i) { return checks[i]; }).length;
    var pct = ids.length ? Math.round(done / ids.length * 100) : 0;
    return '<div class="progress" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' +
      '<small class="why">' + done + ' / ' + ids.length + '<span class="sr"> faits</span></small>';
  }

  /* ---------- Catégories de la carte ---------- */
  var CATS = {
    safehouse: ['Planques et propriétés', '#4ade80', '🏠'],
    'shop-weapons': ['Armureries', '#ff6b6b', '🔫'],
    'shop-clothes': ['Vêtements et look', '#c084fc', '👕'],
    'shop-mods': ['Garages et tuning', '#fb923c', '🔧'],
    activity: ['Activités', '#5aa9ff', '🎯'],
    money: ['Argent', '#ffd166', '💰'],
    vehicle: ['Véhicules rares', '#2fe0c8', '🚗'],
    weapon: ['Armes et gilets', '#f87171', '🗡️'],
    collectible: ['Collectibles', '#fde68a', '⭐'],
    travel: ['Transports', '#93c5fd', '✈️'],
    service: ['Services', '#e5e7eb', '➕'],
    viewpoint: ['Lieux à voir', '#f0abfc', '📷'],
    egg: ['Easter eggs', '#ff4fa3', '🥚']
  };
  function cat(c) { return CATS[c] || ['Autres', '#cbd5e1', '📍']; }
  function num(v) { return typeof v === 'number' && isFinite(v); }

  var markers = [];
  places.forEach(function (p, i) {
    if (!num(p.x) || !num(p.y)) return;
    markers.push({
      id: 'p' + i, kind: CATS[p.category] ? p.category : 'other', name: p.name, x: p.x, y: p.y, region: p.region,
      desc: p.description, tip: p.tip, conf: p.confidence, sources: p.sources
    });
  });
  eggs.forEach(function (e, i) {
    e._id = 'e' + i;
    if (!num(e.x) || !num(e.y)) return;
    e._onMap = true;
    markers.push({
      id: e._id, kind: 'egg', name: e.name, x: e.x, y: e.y, region: e.region,
      desc: e.howToFind, tip: e.conditions, reward: e.reward, conf: e.posConfidence, status: e.status, sources: e.sources
    });
  });

  /* ---------- État ---------- */
  var state = {
    settingsCat: (settings.categories[0] || {}).id,
    chapter: 0,
    mapOff: {},
    mapSel: null,
    eggCat: 'all', eggStatus: 'all', eggQ: '',
    tipTheme: 'all', tipConf: 'all', tipQ: '',
    ctlGroup: 'all', ctlHidden: false, ctlQ: '', pad: 'ps5',
    arsView: 'vehicules', arsCat: 'all', arsQ: '', arsSort: 'name'
  };

  /* ---------- Accueil ---------- */
  function countTips() { return themes.reduce(function (n, t) { return n + (t.tips || []).length; }, 0); }
  function countSettings() { return settings.categories.reduce(function (n, c) { return n + (c.settings || []).length; }, 0); }

  function renderHome() {
    var ch1 = chapters[0] || {};
    var warn = (ch1.dontDo || []).slice(0, 4);
    var first = [];
    themes.forEach(function (t) {
      if (first.length < 6 && /start|debut|début|premi/i.test((t.id || '') + ' ' + (t.title || ''))) {
        first = (t.tips || []).filter(function (x) { return x.confidence !== 'debunked'; }).slice(0, 6);
      }
    });
    app.innerHTML =
      '<section class="hero">' +
      '<h1>Tout ce qu’il faut savoir pour <span>profiter de Leonida</span></h1>' +
      '<p class="lead">Réglages à changer avant de jouer, pièges à éviter chapitre par chapitre, carte interactive des lieux utiles, easter eggs et astuces repérées dans les guides, la presse et ce qui circule sur TikTok, Reddit et YouTube.</p>' +
      '<div class="stats">' +
      stat(countSettings(), 'réglages') + stat(countControls(), 'commandes') + stat(vehicles.length, 'véhicules') + stat(weapons.length, 'armes') + stat(chapters.length, 'chapitres') + stat(markers.length, 'lieux sur la carte') +
      stat(eggs.length, 'easter eggs') + stat(countTips(), 'astuces') +
      '</div></section>' +
      '<div class="grid c3">' +
      nav('reglages', '🎛️', 'Réglages', 'HDR, image, conduite, visée, caméra, audio : les valeurs conseillées, onglet par onglet.') +
      nav('manette', '🎮', 'Manette', 'Toutes les commandes PS5 et Xbox par situation, et les raccourcis peu connus.') +
      nav('chapitres', '📖', 'Chapitres', 'Ce qu’il faut absolument faire et ne surtout pas faire avant de finir chaque chapitre.') +
      nav('arsenal', '🚗', 'Véhicules et armes', 'Comment obtenir chaque véhicule et chaque arme, à quel prix, et lesquels valent le détour.') +
      nav('carte', '🗺️', 'Carte interactive', 'Planques, boutiques, activités, argent, véhicules rares et secrets, avec filtres.') +
      nav('secrets', '🥚', 'Easter eggs', 'Références, créatures, rencontres cachées et mystères non résolus.') +
      nav('astuces', '💡', 'Astuces', 'Argent, police, combat, véhicules, applis du téléphone… et les intox à ignorer.') +
      nav('sources', '🔗', 'Sources', 'Tous les sites et publications utilisés pour ce guide.') +
      '</div>' +
      (warn.length ? '<h2 class="section-title">À savoir avant de lancer la partie</h2><div class="grid c2">' +
        warn.map(function (w) {
          return '<div class="card dont"><h3>' + esc(w.text) + '</h3><p class="why">' + esc(w.why) + '</p><div class="meta">' + confBadge(w.confidence) + srcLinks(w.sources) + '</div></div>';
        }).join('') + '</div>' : '') +
      (first.length ? '<h2 class="section-title">Les premières heures</h2><div class="grid c3">' + first.map(tipCard).join('') + '</div>' : '');
  }
  function stat(n, l) { return '<div class="stat"><b>' + n + '</b><span>' + l + '</span></div>'; }
  function nav(t, i, h, p) {
    return '<a class="card navcard" href="#/' + t + '"><div class="ico">' + i + '</div><h3>' + h + '</h3><p>' + p + '</p></a>';
  }

  /* ---------- Réglages ---------- */
  function settingId(c, s) { return 's-' + hash(c.id + '|' + s.name + '|' + (s.platform || '')); }
  function renderSettings(sub) {
    var cats = settings.categories;
    if (sub && cats.some(function (c) { return c.id === sub; })) state.settingsCat = sub;
    var c = cats.filter(function (x) { return x.id === state.settingsCat; })[0] || cats[0];
    if (!c) { app.innerHTML = '<p class="empty">Aucun réglage disponible.</p>'; return; }
    var ids = (c.settings || []).map(function (s) { return settingId(c, s); });
    app.innerHTML =
      '<h1>Réglages à changer</h1>' +
      '<p class="lead">Les valeurs sont des points de départ : pour le HDR en particulier, ajustez avec les mires du jeu sur votre propre écran. Cochez ce que vous avez déjà réglé.</p>' +
      '<div class="pills" role="tablist">' + cats.map(function (x) {
        return '<button class="pill' + (x === c ? ' on' : '') + '" role="tab" aria-selected="' + (x === c) + '" data-go="#/reglages/' + esc(x.id) + '">' +
          esc(x.title) + '<span class="n">' + (x.settings || []).length + '</span></button>';
      }).join('') + '</div>' +
      (c.intro ? '<p class="note">' + esc(c.intro) + '</p>' : '') +
      '<div class="toolbar">' + progress(ids) + '</div>' +
      '<div class="grid c2">' + (c.settings || []).map(function (s, i) {
        var id = ids[i];
        return '<label class="card setting' + (checks[id] ? ' done' : '') + '">' +
          '<input type="checkbox" data-check="' + id + '"' + (checks[id] ? ' checked' : '') + ' aria-label="Fait : ' + esc(s.name) + '">' +
          '<div><h3>' + esc(s.name) + '</h3>' +
          (s.path ? '<div class="path">' + esc(s.path) + '</div>' : '') +
          '<div><span class="value">' + esc(s.recommended) + '</span>' +
          (s['default'] ? '<span class="default">par défaut : ' + esc(s['default']) + '</span>' : '') + '</div>' +
          '<p class="why">' + esc(s.why) + '</p>' +
          '<div class="meta">' + (s.platform && s.platform !== 'all' ? '<span class="badge b-info">' + esc(s.platform) + '</span>' : '') +
          confBadge(s.confidence) + srcLinks(s.sources) + '</div></div></label>';
      }).join('') + '</div>';
  }

  /* ---------- Chapitres ---------- */
  function renderChapters(sub) {
    if (!chapters.length) { app.innerHTML = '<p class="empty">Aucun chapitre disponible.</p>'; return; }
    var n = parseInt(sub, 10);
    if (n >= 1 && n <= chapters.length) state.chapter = n - 1;
    var c = chapters[state.chapter];
    var key = 'c' + c.number + '-';
    var ids = (c.mustDo || []).map(function (m) { return key + hash(m.text); });
    var notes = (chaptersData.general || {}).notes || [];
    app.innerHTML =
      '<h1>Chapitre par chapitre</h1>' +
      '<p class="lead">Pour chaque chapitre : ce qu’il faut faire avant de le terminer, et les erreurs qui coûtent cher. Les titres de missions sont affichés, sans résumé de l’histoire.</p>' +
      '<div class="pills" role="tablist">' + chapters.map(function (x, i) {
        return '<button class="pill' + (i === state.chapter ? ' on' : '') + '" role="tab" aria-selected="' + (i === state.chapter) + '" data-go="#/chapitres/' + x.number + '">Chapitre ' + x.number + '</button>';
      }).join('') + '</div>' +
      '<div class="card"><div class="chapter-head"><span class="num">' + c.number + '</span><div><h2>' + esc(c.name || 'Chapitre ' + c.number) + '</h2>' +
      '<div class="why">' + (c.missionCount ? c.missionCount + ' missions' : '') + (c.area ? ' · ' + esc(c.area) : '') + '</div></div></div>' +
      (c.summary ? '<p style="margin-top:12px">' + esc(c.summary) + '</p>' : '') +
      ((c.unlocks || []).length ? '<h3 style="margin-top:14px">Ce que le chapitre débloque</h3><ul class="taglist">' + c.unlocks.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul>' : '') +
      '</div>' +
      (c.pointOfNoReturn ? '<p class="note"><b>Point de non-retour :</b> ' + esc(c.pointOfNoReturn) + '</p>' : '') +
      '<div class="grid c2" style="margin-top:14px">' +
      '<div class="card do"><h2>✔ À faire absolument</h2><div class="toolbar">' + progress(ids) + '</div><ul class="checklist">' +
      (c.mustDo || []).map(function (m, i) {
        return '<li class="' + (checks[ids[i]] ? 'done' : '') + '"><input type="checkbox" data-check="' + ids[i] + '"' + (checks[ids[i]] ? ' checked' : '') + ' aria-label="Fait : ' + esc(m.text) + '">' +
          '<div class="txt"><b>' + esc(m.text) + '</b>' + (m.why ? '<div class="why">' + esc(m.why) + '</div>' : '') +
          '<div class="meta">' + confBadge(m.confidence) + srcLinks(m.sources) + '</div></div></li>';
      }).join('') + '</ul></div>' +
      '<div class="card dont"><h2>✘ À ne pas faire</h2><ul class="checklist">' +
      (c.dontDo || []).map(function (m) {
        return '<li><span class="x" aria-hidden="true">✘</span><div class="txt"><b>' + esc(m.text) + '</b>' + (m.why ? '<div class="why">' + esc(m.why) + '</div>' : '') +
          '<div class="meta">' + confBadge(m.confidence) + srcLinks(m.sources) + '</div></div></li>';
      }).join('') + '</ul></div></div>' +
      ((c.choices || []).length ? '<details><summary>Choix et conséquences (' + c.choices.length + ')</summary><ul class="checklist">' +
        c.choices.map(function (x) { return '<li><div class="txt"><b>' + esc(x.text) + '</b><div class="why">' + esc(x.consequence) + '</div></div></li>'; }).join('') + '</ul></details>' : '') +
      ((c.missions || []).length ? '<details><summary>Liste des missions principales (' + c.missions.length + ')</summary><ol class="missions">' +
        c.missions.map(function (m) { return '<li>' + esc(typeof m === 'string' ? m : (m.title || m.name)) + '</li>'; }).join('') + '</ol>' +
        (c.missionCountNote ? '<p class="why" style="margin-top:12px">' + esc(c.missionCountNote) + '</p>' : '') + '</details>' : '') +
      ((c.optionalMissions || []).length ? '<details><summary>Missions optionnelles et tâches annexes (' + c.optionalMissions.length + ')</summary><ul class="missions">' +
        c.optionalMissions.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></details>' : '') +
      (notes.length ? '<details><summary>Remarques générales (sauvegardes, argent, fins)</summary><ul>' + notes.map(function (x) { return '<li class="why">' + linkify(x) + '</li>'; }).join('') + '</ul></details>' : '');
  }

  /* ---------- Carte ---------- */
  // La grille 0-100 des données devient un cadre 674 x 1000 centré dans un SVG 1000 x 1000
  var RATIO = (geo.gridReference || {}).aspectRatioWidthOverHeight || 0.674;
  function PX(x) { return 500 + (x - 50) * 10 * RATIO; }
  function PY(y) { return y * 10; }
  // Fond de carte : tuiles de l'atlas communautaire (coordonnées du jeu, en mètres)
  var T = D.tiles || null;
  var GR = geo.gridReference || {};
  var GX0 = num(GR.gameX_at_x0) ? GR.gameX_at_x0 : -9000, GX1 = num(GR.gameX_at_x100) ? GR.gameX_at_x100 : 3200;
  var GY0 = num(GR.gameY_at_y0) ? GR.gameY_at_y0 : 9500, GY1 = num(GR.gameY_at_y100) ? GR.gameY_at_y100 : -8600;
  function GXtoSvg(gx) { return PX((gx - GX0) / (GX1 - GX0) * 100); }
  function GYtoSvg(gy) { return PY((GY0 - gy) / (GY0 - GY1) * 100); }
  var MPU = (GX1 - GX0) / (PX(100) - PX(0)); // mètres par unité SVG
  var tileSets = {};
  if (T) Object.keys(T.levels).forEach(function (z) { tileSets[z] = {}; T.levels[z].forEach(function (k) { tileSets[z][k] = 1; }); });
  var MAXK = T ? 45 : 14;
  // Lieux et bâtiments nommés (données ouvertes gtadb.org) : [nom, zone, x, y, type, lieu réel, incertain, accessible]
  var LM = T ? ((D.landmarks || {}).items || []) : [], LMT = (D.landmarks || {}).types || [];
  function lmGrid(l) { return { x: (l[2] - GX0) / (GX1 - GX0) * 100, y: (GY0 - l[3]) / (GY0 - GY1) * 100 }; }
  var PALETTE = ['#ff4fa3', '#2fe0c8', '#ffd166', '#5aa9ff', '#c084fc', '#fb923c', '#4ade80', '#f87171', '#93c5fd', '#f0abfc'];
  var view = { k: 1, x: 0, y: 0 };
  var mapEls = null;

  function pts(poly) { return poly.map(function (p) { return PX(p[0]).toFixed(1) + ',' + PY(p[1]).toFixed(1); }).join(' '); }
  function validPoly(p) { return Array.isArray(p) && p.length >= 3 && p.every(function (q) { return Array.isArray(q) && num(q[0]) && num(q[1]); }); }

  function renderMap(sub) {
    if (sub) state.mapSel = sub;
    if (!geo.land || !geo.land.length) { app.innerHTML = '<h1>Carte interactive</h1><p class="empty">La carte est en préparation : elle arrive avec la prochaine mise à jour.</p>'; return; }
    var kinds = [];
    markers.forEach(function (m) { if (kinds.indexOf(m.kind) < 0) kinds.push(m.kind); });
    var order = Object.keys(CATS).concat(['other']);
    kinds.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });

    var lands = geo.land || [];
    if (validPoly(lands)) lands = [lands];
    lands = lands.concat(geo.islands || []);
    var islets = (geo.regions || []).filter(function (r) { return num(r.x) && num(r.y) && r.type !== 'water' && r.type !== 'region'; }).concat(markers);
    var regions = (geo.regions || []).filter(function (r) { return num(r.x) && num(r.y); });
    var schematic =
      islets.map(function (m) { return '<circle class="islet" cx="' + PX(m.x).toFixed(1) + '" cy="' + PY(m.y).toFixed(1) + '" r="9"/>'; }).join('') +
      lands.filter(validPoly).map(function (l) { return '<polygon class="land" points="' + pts(l) + '"/>'; }).join('') +
      islets.map(function (m) { return '<circle class="islet in" cx="' + PX(m.x).toFixed(1) + '" cy="' + PY(m.y).toFixed(1) + '" r="7.5"/>'; }).join('') +
      regions.map(function (r, i) {
        if (!validPoly(r.polygon) || r.type === 'water') return '';
        var col = PALETTE[i % PALETTE.length];
        return '<polygon class="region" fill="' + col + '" stroke="' + col + '" points="' + pts(r.polygon) + '"><title>' + esc(r.name) + '</title></polygon>';
      }).join('') +
      regions.map(function (r) {
        if (r.type !== 'water') return '';
        if (validPoly(r.polygon)) return '<polygon class="lake" points="' + pts(r.polygon) + '"/>';
        return /lake/i.test(r.name) ? '<ellipse class="lake" cx="' + PX(r.x) + '" cy="' + PY(r.y) + '" rx="16" ry="11"/>' : '';
      }).join('') +
      (geo.rivers || []).map(function (r) {
        if (!Array.isArray(r.points) || r.points.length < 2) return '';
        return '<polyline class="river" points="' + pts(r.points) + '"><title>' + esc(r.name) + '</title></polyline>';
      }).join('') +
      (geo.roads || []).map(function (r) {
        if (!Array.isArray(r.points) || r.points.length < 2) return '';
        return '<polyline class="road" points="' + pts(r.points) + '"><title>' + esc(r.name) + '</title></polyline>';
      }).join('');
    var bb = T && T.bbox;
    var tileLayer = T ? '<defs><clipPath id="mapclip"><rect x="' + GXtoSvg(bb.x0) + '" y="' + GYtoSvg(bb.y1) + '" width="' + (GXtoSvg(bb.x1) - GXtoSvg(bb.x0)) + '" height="' + (GYtoSvg(bb.y0) - GYtoSvg(bb.y1)) + '"/></clipPath></defs>' +
      '<g id="tiles" clip-path="url(#mapclip)">' + [0, 1, 2, 3, 4, 5].map(function (z) { return '<g data-z="' + z + '"></g>'; }).join('') + '</g><g id="lms"></g>' : '';
    var svg = '<svg id="map" class="' + (T ? 'atlas' : '') + '" viewBox="0 0 1000 1000" tabindex="0" role="application" aria-label="Carte de Leonida. Flèches pour se déplacer, plus et moins pour zoomer. Une fois zoomé, Tab parcourt les points visibles et Entrée ouvre leur fiche. La liste des lieux sous les filtres donne accès à tous les points."><g id="vp">' +
      (T ? tileLayer : schematic) +
      markers.map(function (m) {
        var c = cat(m.kind);
        return '<g class="mk' + (m.conf === 'low' ? ' low' : '') + '" data-id="' + m.id + '" data-kind="' + m.kind + '" data-x="' + PX(m.x) + '" data-y="' + PY(m.y) + '" tabindex="0" role="button" aria-label="' + esc(m.name + ', ' + c[0] + (m.region ? ', ' + m.region : '')) + '">' +
          '<circle r="11" fill="' + c[1] + '"/><text>' + c[2] + '</text><title>' + esc(m.name) + '</title></g>';
      }).join('') +
      (T ? '' : regions.map(function (r) {
        var small = r.type === 'district' || r.type === 'landmark' || (r.type === 'city' && !validPoly(r.polygon)) || (r.type === 'water' && /lake|swamp|sound|bay$/i.test(r.name));
        return '<g class="lb" data-x="' + PX(r.x) + '" data-y="' + PY(r.y) + '" data-small="' + (small ? 1 : 0) + '">' +
          '<text class="rlabel' + (small ? ' small' : '') + (r.type === 'water' ? ' water' : '') + '">' + esc(r.name) + '</text></g>';
      }).join('')) +
      '</g></svg>';

    app.innerHTML =
      '<h1>Carte interactive</h1>' +
      '<p class="lead">' + (T ? 'Atlas communautaire de Leonida, avec les rues et les bâtiments : zoomez jusqu’au niveau de la rue. Les points du guide sont placés par-dessus (contour en pointillé = position incertaine).' :
        'Carte schématique dessinée pour ce guide : les positions sont approximatives (contour en pointillé = position incertaine).') + ' Molette ou pincement pour zoomer, glisser pour se déplacer. Au clavier : flèches, + et −, puis Tab et Entrée pour ouvrir un point.</p>' +
      '<div class="map-wrap"><div class="map-box">' + svg +
      '<div class="map-ctl"><button data-zoom="1.5" aria-label="Zoomer">+</button><button data-zoom="0.667" aria-label="Dézoomer">−</button><button data-zoom="0" aria-label="Vue d’ensemble">⌂</button></div>' +
      '<div class="map-hint">' + (T ? 'Fond : atlas communautaire, gtadb.org (CC BY 4.0)' : 'N ↑ · positions approximatives') + '</div></div>' +
      '<div class="side"><div class="card"><h3>Filtres</h3><div class="legend">' +
      kinds.map(function (k) {
        var c = cat(k), n = markers.filter(function (m) { return m.kind === k; }).length;
        return '<button class="pill' + (state.mapOff[k] ? '' : ' on') + '" data-kind="' + k + '" aria-pressed="' + !state.mapOff[k] + '"><span class="dot" style="background:' + c[1] + '"></span>' + c[0] + '<span class="n">' + n + '</span></button>';
      }).join('') + (LM.length ? '<button class="pill' + (state.mapOff.lm ? '' : ' on') + '" data-kind="lm" aria-pressed="' + !state.mapOff.lm + '"><span class="dot" style="background:#fff;border:2px solid #111"></span>Bâtiments et lieux nommés<span class="n">' + LM.length + '</span></button>' : '') +
      '</div>' + (LM.length ? '<p class="why" id="lmhint" style="margin:8px 0 0;font-size:.82rem"></p>' : '') + '<div class="toolbar"><button class="linkbtn" data-all="1">Tout afficher</button><button class="linkbtn" data-all="0">Tout masquer</button></div></div>' +
      '<div class="card detail" id="detail" role="region" aria-live="polite" aria-label="Fiche du lieu sélectionné"></div>' +
      '<div class="card"><input class="filter-input" id="mapq" type="search" placeholder="Filtrer les lieux…" aria-label="Filtrer les lieux"><ul class="plist" id="plist"></ul></div>' +
      '</div></div>' +
      (T ? '<p class="why" style="margin-top:10px">Fond de carte : <a href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">GTA VI Map Tiles — map.gtadb.org</a> et ses contributeurs, ainsi que leurs données de lieux nommés (GTA VI Landmarks Data), licence <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Atlas dessiné par la communauté, recadré pour ce guide : certains noms entre parenthèses sont ceux des lieux réels dont le jeu s’inspire.</p>' : '') +
      (collectibles.length ? '<h2 class="section-title">Collectibles</h2><div class="card table-wrap"><table><thead><tr><th>Type</th><th>Nombre</th><th>Récompense</th><th>Sources</th></tr></thead><tbody>' +
        collectibles.map(function (c) {
          return '<tr><td>' + esc(c.type) + '</td><td>' + esc(c.count || '?') + '</td><td>' + esc(c.reward || '—') + '</td><td>' + srcLinks(c.sources) + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '');

    setupMap();
  }

  function setupMap() {
    var svg = document.getElementById('map');
    var vp = document.getElementById('vp');
    mapEls = {
      svg: svg, vp: vp,
      mks: [].slice.call(svg.querySelectorAll('.mk')),
      lbs: [].slice.call(svg.querySelectorAll('.lb'))
    };
    view = { k: 1, x: 0, y: 0 };

    function apply() {
      vp.setAttribute('transform', 'translate(' + view.x + ' ' + view.y + ') scale(' + view.k + ')');
      var inv = Math.min(1.25, 0.38 + 0.2 * view.k) / view.k, linv = 1 / Math.pow(view.k, 0.75);
      mapEls.mks.forEach(function (g) {
        g.setAttribute('transform', 'translate(' + g.dataset.x + ' ' + g.dataset.y + ') scale(' + inv + ')');
      });
      mapEls.lbs.forEach(function (g) {
        g.setAttribute('transform', 'translate(' + g.dataset.x + ' ' + g.dataset.y + ') scale(' + linv + ')');
        g.style.display = (g.dataset.small === '1' && view.k < 2) ? 'none' : '';
      });
      if (T && !tilePending) { tilePending = true; requestAnimationFrame(updateTiles); }
    }
    var tilePending = false, tileGroups = {}, tileDone = {};
    [].forEach.call(svg.querySelectorAll('#tiles g'), function (g) { tileGroups[g.dataset.z] = g; });
    function updateTiles() {
      tilePending = false;
      if (!document.body.contains(svg)) return;
      var r = svg.getBoundingClientRect();
      if (!r.width) return;
      var a = point({ clientX: r.left, clientY: r.top }), b = point({ clientX: r.right, clientY: r.bottom });
      var pxPerUnit = r.width / (b.x - a.x);
      var ppm = pxPerUnit * view.k / MPU;
      var z = Math.max(0, Math.min(5, Math.ceil(Math.log(ppm) / Math.LN2 - 0.3) + 5));
      // zone visible, en mètres du jeu
      var ux0 = (a.x - view.x) / view.k, ux1 = (b.x - view.x) / view.k, uy0 = (a.y - view.y) / view.k, uy1 = (b.y - view.y) / view.k;
      var gx0 = GX0 + (ux0 - PX(0)) * MPU, gx1 = GX0 + (ux1 - PX(0)) * MPU;
      var gyTop = GY0 - (uy0 - PY(0)) * MPU, gyBot = GY0 - (uy1 - PY(0)) * MPU;
      [0, z].forEach(function (lv) {
        var W = 32768 / Math.pow(2, lv + 2), n = Math.pow(2, lv + 2), set = tileSets[lv] || {};
        var xa = Math.max(0, Math.floor((gx0 + 16384) / W)), xb = Math.min(n - 1, Math.floor((gx1 + 16384) / W));
        var ya = Math.max(0, Math.floor((16384 - gyTop) / W)), yb = Math.min(n - 1, Math.floor((16384 - gyBot) / W));
        for (var y = ya; y <= yb; y++) for (var x = xa; x <= xb; x++) {
          var key = y + '_' + x, id = lv + '/' + key;
          if (!set[key] || tileDone[id]) continue;
          tileDone[id] = 1;
          var im = document.createElementNS('http://www.w3.org/2000/svg', 'image');
          var sx = GXtoSvg(-16384 + x * W), sy = GYtoSvg(16384 - y * W), sw = W / MPU;
          im.setAttribute('x', sx); im.setAttribute('y', sy);
          im.setAttribute('width', sw * 1.004); im.setAttribute('height', sw * 1.004);
          im.setAttribute('preserveAspectRatio', 'none');
          im.setAttribute('href', 'tiles/' + lv + '/' + key + '.jpg');
          tileGroups[lv].appendChild(im);
        }
      });
      Object.keys(tileGroups).forEach(function (lv) { tileGroups[lv].style.display = (+lv <= z) ? '' : 'none'; });
      drawLandmarks(gx0, gx1, gyBot, gyTop);
      // seuls les points visibles à l'écran, une fois zoomé, sont atteignables avec Tab (sinon 266 arrêts) ; la liste donne accès à tous
      mapEls.mks.forEach(function (g) {
        var x = +g.dataset.x, y = +g.dataset.y;
        var on = view.k >= 3 && x >= ux0 && x <= ux1 && y >= uy0 && y <= uy1 && g.style.display !== 'none';
        g.setAttribute('tabindex', on || g === document.activeElement ? '0' : '-1');
      });
    }
    var lmLayer = document.getElementById('lms'), lmHint = document.getElementById('lmhint');
    function drawLandmarks(gx0, gx1, gy0, gy1) {
      if (!lmLayer || !LM.length) return;
      var vis = [];
      if (!state.mapOff.lm) {
        for (var i = 0; i < LM.length && vis.length <= 260; i++) {
          var l = LM[i];
          if (l[2] >= gx0 && l[2] <= gx1 && l[3] >= gy0 && l[3] <= gy1) vis.push(i);
        }
      }
      var show = vis.length && vis.length <= 260;
      if (lmHint) lmHint.textContent = state.mapOff.lm ? '' : show ? vis.length + ' lieux nommés affichés dans cette zone.' : 'Zoomez pour afficher les bâtiments et lieux nommés.';
      if (!show) { lmLayer.innerHTML = ''; return; }
      var inv = 1 / view.k, names = vis.length <= 90;
      var act = document.activeElement, keep = act && lmLayer.contains(act) ? act.getAttribute('data-i') : null;
      lmLayer.innerHTML = vis.map(function (i) {
        var l = LM[i];
        return '<g class="lm' + (state.lmSel === i ? ' sel' : '') + (l[6] ? ' low' : '') + '" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(l[0] + (l[1] ? ', ' + l[1] : '')) + '" transform="translate(' + GXtoSvg(l[2]).toFixed(2) + ' ' + GYtoSvg(l[3]).toFixed(2) + ') scale(' + inv + ')">' +
          '<circle r="5.5"/>' + (names || state.lmSel === i ? '<text x="9" y="4">' + esc(l[0]) + '</text>' : '') + '<title>' + esc(l[0]) + '</title></g>';
      }).join('');
      if (keep !== null) { // le calque est redessiné à chaque mouvement : on rend le focus clavier au même lieu
        var again = lmLayer.querySelector('.lm[data-i="' + keep + '"]');
        if (again) again.focus({ preventScroll: true });
      }
    }
    function selectLm(i, center) {
      var l = LM[i];
      select(null);
      if (!l) return;
      state.lmSel = i; state.mapSel = 'l' + i;
      document.getElementById('detail').innerHTML = '<div class="meta" style="margin:0 0 6px"><span class="dot" style="background:#fff"></span>Lieu nommé' + (l[1] ? ' · ' + esc(l[1]) : '') + '</div>' +
        '<h3>' + esc(l[0]) + '</h3>' +
        (l[4] ? '<p>' + esc(LMT[l[4] - 1]) + (l[7] ? ' · on peut y entrer' : '') + '</p>' : (l[7] ? '<p>On peut y entrer.</p>' : '')) +
        (l[5] ? '<p class="why"><b>Inspiré de :</b> ' + esc(l[5]) + ' (lieu réel)</p>' : '') +
        '<div class="meta">' + (l[6] ? '<span class="badge b-low">Non confirmé</span>' : '') +
        '<a class="src" href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">gtadb.org (CC BY 4.0)</a></div>';
      if (center) focus(lmGrid(l), 24); else apply();
    }
    function point(e) {
      var p = svg.createSVGPoint();
      p.x = e.clientX; p.y = e.clientY;
      return p.matrixTransform(svg.getScreenCTM().inverse());
    }
    function zoomAt(p, f) {
      var k2 = Math.max(0.8, Math.min(MAXK, view.k * f));
      view.x = p.x - (p.x - view.x) * (k2 / view.k);
      view.y = p.y - (p.y - view.y) * (k2 / view.k);
      view.k = k2;
      apply();
    }
    function focus(m, k) {
      view.k = Math.max(view.k, k || (T ? 12 : 3.5));
      view.x = 500 - PX(m.x) * view.k;
      view.y = 500 - PY(m.y) * view.k;
      apply();
    }
    mapEls.apply = apply; mapEls.focus = focus;

    svg.addEventListener('wheel', function (e) {
      e.preventDefault();
      zoomAt(point(e), e.deltaY < 0 ? 1.2 : 1 / 1.2);
    }, { passive: false });

    var ptrs = {}, moved = 0, last = null, pinch = 0;
    svg.addEventListener('pointerdown', function (e) {
      ptrs[e.pointerId] = point(e);
      moved = 0; last = point(e); pinch = 0;
      svg.classList.add('drag');
    });
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    function onMove(e) {
      if (!document.body.contains(svg)) { cleanup(); return; }
      if (!ptrs[e.pointerId]) return;
      var p = point(e);
      ptrs[e.pointerId] = p;
      var ids = Object.keys(ptrs);
      if (ids.length >= 2) {
        var a = ptrs[ids[0]], b = ptrs[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) zoomAt({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, d / pinch);
        pinch = d; moved = 99;
      } else if (last) {
        view.x += p.x - last.x; view.y += p.y - last.y;
        moved += Math.abs(p.x - last.x) + Math.abs(p.y - last.y);
        last = p; apply();
      }
    }
    function onUp(e) {
      delete ptrs[e.pointerId];
      pinch = 0; last = null;
      if (svg) svg.classList.remove('drag');
    }
    function cleanup() {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    }

    svg.addEventListener('click', function (e) {
      if (moved > 6) return;
      var g = e.target.closest('.mk');
      if (g) { select(g.dataset.id, false); return; }
      var lm = e.target.closest('.lm');
      if (lm) selectLm(+lm.dataset.i, false);
    });
    svg.addEventListener('keydown', function (e) {
      var g = e.target.closest && e.target.closest('.mk');
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(g.dataset.id, false); return; }
      var lm = e.target.closest && e.target.closest('.lm');
      if (lm && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); selectLm(+lm.dataset.i, false); return; }
      // flèches pour déplacer la carte, + et - pour zoomer
      var pan = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
      if (pan) { e.preventDefault(); view.x += pan[0]; view.y += pan[1]; apply(); }
      else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomAt({ x: 500, y: 500 }, 1.5); }
      else if (e.key === '-') { e.preventDefault(); zoomAt({ x: 500, y: 500 }, 1 / 1.5); }
    });

    app.querySelector('.map-ctl').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var f = parseFloat(b.dataset.zoom);
      if (!f) { view = { k: 1, x: 0, y: 0 }; apply(); } else zoomAt({ x: 500, y: 500 }, f);
    });
    app.querySelector('.side').addEventListener('click', function (e) {
      var k = e.target.closest('[data-kind]');
      if (k) { state.mapOff[k.dataset.kind] = !state.mapOff[k.dataset.kind]; k.classList.toggle('on'); k.setAttribute('aria-pressed', !state.mapOff[k.dataset.kind]); filter(); return; }
      var all = e.target.closest('[data-all]');
      if (all) {
        var off = all.dataset.all === '0';
        [].forEach.call(app.querySelectorAll('.legend [data-kind]'), function (b) {
          state.mapOff[b.dataset.kind] = off; b.classList.toggle('on', !off); b.setAttribute('aria-pressed', !off);
        });
        filter(); return;
      }
      var lli = e.target.closest('li[data-lm]');
      if (lli) { selectLm(+lli.dataset.lm, true); return; }
      var li = e.target.closest('li[data-id]');
      if (li) select(li.dataset.id, true);
    });
    document.getElementById('plist').addEventListener('keydown', function (e) {
      var li = e.target.closest('li[data-lm], li[data-id]');
      if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); li.click(); }
    });
    document.getElementById('mapq').addEventListener('input', filter);

    function filter() {
      var q = norm(document.getElementById('mapq').value);
      var shown = markers.filter(function (m) {
        return !state.mapOff[m.kind] && (!q || norm(m.name + ' ' + (m.region || '') + ' ' + (m.desc || '')).indexOf(q) >= 0);
      });
      var ok = {};
      shown.forEach(function (m) { ok[m.id] = 1; });
      mapEls.mks.forEach(function (g) { g.style.display = ok[g.dataset.id] ? '' : 'none'; });
      document.getElementById('plist').innerHTML = shown.length ? shown.map(function (m) {
        return '<li data-id="' + m.id + '" tabindex="0" role="button" class="' + (m.id === state.mapSel ? 'sel' : '') + '"><span class="dot" style="background:' + cat(m.kind)[1] + '"></span><span>' + esc(m.name) +
          (m.region ? ' <small>' + esc(m.region) + '</small>' : '') + '</span></li>';
      }).join('') : '';
      var lmHits = [];
      if (q.length >= 2 && !state.mapOff.lm) {
        for (var i = 0; i < LM.length && lmHits.length < 40; i++) if (norm(LM[i][0] + ' ' + LM[i][1]).indexOf(q) >= 0) lmHits.push(i);
      }
      var pl = document.getElementById('plist');
      pl.innerHTML += lmHits.map(function (i) {
        return '<li data-lm="' + i + '" tabindex="0" role="button"><span class="dot" style="background:#fff"></span><span>' + esc(LM[i][0]) + (LM[i][1] ? ' <small>' + esc(LM[i][1]) + '</small>' : '') + '</span></li>';
      }).join('');
      if (!pl.innerHTML) pl.innerHTML = '<li class="why">Aucun lieu ne correspond.</li>';
      else if (LM.length && q.length < 2) pl.innerHTML += '<li class="why">Tapez un nom pour chercher aussi parmi les ' + LM.length + ' bâtiments et lieux nommés.</li>';
      if (T) apply();
    }
    function select(id, center) {
      state.lmSel = null;
      var m = markers.filter(function (x) { return x.id === id; })[0];
      var box = document.getElementById('detail');
      state.mapSel = m ? id : null;
      mapEls.mks.forEach(function (g) { g.classList.toggle('sel', g.dataset.id === id); });
      [].forEach.call(document.querySelectorAll('#plist li'), function (li) { li.classList.toggle('sel', li.dataset.id === id); });
      if (!m) { box.innerHTML = '<p class="why">Cliquez sur un point de la carte ou sur un lieu de la liste pour voir sa fiche.</p>'; return; }
      var c = cat(m.kind);
      box.innerHTML = '<div class="meta" style="margin:0 0 6px"><span class="dot" style="background:' + c[1] + '"></span>' + c[0] + (m.region ? ' · ' + esc(m.region) : '') + '</div>' +
        '<h3>' + esc(m.name) + '</h3>' +
        (m.desc ? '<p>' + esc(m.desc) + '</p>' : '') +
        (m.tip ? '<p class="why"><b>' + (m.kind === 'egg' ? 'Conditions' : 'Conseil') + ' :</b> ' + esc(m.tip) + '</p>' : '') +
        (m.reward ? '<p class="why"><b>Récompense :</b> ' + esc(m.reward) + '</p>' : '') +
        '<div class="meta">' + (m.status ? confBadge(m.status) : '') +
        (m.conf === 'low' ? '<span class="badge b-low">Position incertaine</span>' : m.conf === 'medium' ? '<span class="badge b-mid">Position approximative</span>' : '') +
        srcLinks(m.sources) + '</div>';
      if (center) focus(m);
    }

    apply(); filter();
    if (/^l\d+$/.test(state.mapSel || '') && LM[+state.mapSel.slice(1)]) selectLm(+state.mapSel.slice(1), true);
    else if (state.mapSel && !state.mapOff[(markers.filter(function (x) { return x.id === state.mapSel; })[0] || {}).kind]) select(state.mapSel, true);
    else select(null);
  }

  /* ---------- Easter eggs ---------- */
  var EGG_CATS = {
    'reference-gta': 'Références GTA', 'reference-film-tv': 'Films et séries', 'creature-paranormal': 'Créatures et paranormal',
    'hidden-encounter': 'Rencontres cachées', 'secret-reward': 'Récompenses secrètes', 'unsolved-mystery': 'Mystères non résolus', 'funny-detail': 'Détails amusants'
  };
  function renderEggs() {
    var cats = [];
    eggs.forEach(function (e) { if (cats.indexOf(e.category) < 0) cats.push(e.category); });
    app.innerHTML =
      '<h1>Easter eggs et secrets</h1>' +
      '<p class="lead">Tout ce que les joueurs ont trouvé jusqu’ici. Les trouvailles confirmées sont séparées des rumeurs : méfiez-vous des vidéos virales non recoupées.</p>' +
      '<div class="pills" id="eggcats">' + pill('all', 'Tous', eggs.length, state.eggCat) + cats.map(function (c) {
        return pill(c, EGG_CATS[c] || c, eggs.filter(function (e) { return e.category === c; }).length, state.eggCat);
      }).join('') + '</div>' +
      '<div class="toolbar"><div class="pills" id="eggstatus" style="margin:0">' +
      pill('all', 'Tout statut', null, state.eggStatus) + pill('confirmed', 'Confirmés', null, state.eggStatus) + pill('disputed', 'Discutés', null, state.eggStatus) + pill('rumor', 'Rumeurs', null, state.eggStatus) +
      '</div><input class="filter-input" id="eggq" type="search" placeholder="Filtrer…" aria-label="Filtrer les easter eggs" value="' + esc(state.eggQ) + '"></div>' +
      '<div class="grid c2" id="egglist"></div>';
    function list() {
      var q = norm(state.eggQ);
      var l = eggs.filter(function (e) {
        return (state.eggCat === 'all' || e.category === state.eggCat) && (state.eggStatus === 'all' || e.status === state.eggStatus) &&
          (!q || norm([e.name, e.region, e.howToFind, e.conditions, e.reward].join(' ')).indexOf(q) >= 0);
      });
      document.getElementById('egglist').innerHTML = l.length ? l.map(function (e) {
        return '<article class="card egg"><h3>' + esc(e.name) + '</h3><div class="meta" style="margin:0">' + confBadge(e.status) +
          '<span class="badge b-mut">' + esc(EGG_CATS[e.category] || e.category || '') + '</span></div><dl>' +
          (e.region ? '<dt>Zone</dt><dd>' + esc(e.region) + '</dd>' : '') +
          (e.howToFind ? '<dt>Où</dt><dd>' + esc(e.howToFind) + '</dd>' : '') +
          (e.conditions ? '<dt>Conditions</dt><dd>' + esc(e.conditions) + '</dd>' : '') +
          (e.reward ? '<dt>Récompense</dt><dd>' + esc(e.reward) + '</dd>' : '') + '</dl>' +
          '<div class="meta">' + (e._onMap ? '<a class="linkbtn" href="#/carte/' + e._id + '">Voir sur la carte</a>' : '') + srcLinks(e.sources) + '</div></article>';
      }).join('') : '<p class="empty">Aucun résultat.</p>';
    }
    bindPills('eggcats', function (v) { state.eggCat = v; list(); });
    bindPills('eggstatus', function (v) { state.eggStatus = v; list(); });
    document.getElementById('eggq').addEventListener('input', function (e) { state.eggQ = e.target.value; list(); });
    list();
  }
  function pill(v, label, n, cur) {
    return '<button class="pill' + (v === cur ? ' on' : '') + '" data-v="' + esc(v) + '" aria-pressed="' + (v === cur) + '">' + esc(label) + (n != null ? '<span class="n">' + n + '</span>' : '') + '</button>';
  }
  function bindPills(id, fn) {
    var box = document.getElementById(id);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.pill'); if (!b) return;
      [].forEach.call(box.querySelectorAll('.pill'), function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      fn(b.dataset.v);
    });
  }

  /* ---------- Astuces ---------- */
  var PLAT = { tiktok: 'TikTok', instagram: 'Instagram', facebook: 'Facebook', reddit: 'Reddit', youtube: 'YouTube', press: 'Presse', x: 'X' };
  function tipCard(t) {
    var bad = t.confidence === 'debunked';
    return '<article class="card tip' + (bad ? ' debunked' : '') + '"><h3>' + (bad ? '🚫 ' : '') + esc(t.title || '') + '</h3><p>' + esc(t.text) + '</p>' +
      (t.why ? '<p class="why">' + esc(t.why) + '</p>' : '') +
      '<div class="meta">' + confBadge(t.confidence) +
      String(t.platform || '').split(/[|,\/]/).map(function (p) { p = p.trim().toLowerCase(); return PLAT[p] ? '<span class="badge b-mut">' + PLAT[p] + '</span>' : ''; }).join('') +
      srcLinks(t.sources) + '</div></article>';
  }
  function renderTips(sub) {
    if (sub && (sub === 'all' || themes.some(function (t) { return t.id === sub; }))) state.tipTheme = sub;
    var online = tipsData.online;
    app.innerHTML =
      '<h1>Astuces et mécaniques cachées</h1>' +
      '<p class="lead">Classées par thème, avec leur niveau de fiabilité. Le filtre « Intox » regroupe les fausses astuces virales à ne pas croire.</p>' +
      '<div class="pills" id="tipthemes">' + pill('all', 'Toutes', countTips(), state.tipTheme) + themes.map(function (t) {
        return pill(t.id, t.title, (t.tips || []).length, state.tipTheme);
      }).join('') + '</div>' +
      '<div class="toolbar"><div class="pills" id="tipconf" style="margin:0">' +
      pill('all', 'Toute fiabilité', null, state.tipConf) + pill('ok', 'Vérifiées', null, state.tipConf) + pill('mid', 'À confirmer', null, state.tipConf) + pill('bad', 'Intox', null, state.tipConf) +
      '</div><input class="filter-input" id="tipq" type="search" placeholder="Filtrer…" aria-label="Filtrer les astuces" value="' + esc(state.tipQ) + '"></div>' +
      '<div id="tiplist"></div>' +
      (cheats.length ? '<h2 class="section-title">Codes de triche</h2>' + (tipsData.cheats_notes ? '<p class="note">' + esc(tipsData.cheats_notes) + '</p>' : '') + '<div class="card table-wrap"><table><thead><tr><th>Nom</th><th>Code</th><th>Effet</th><th>Sources</th></tr></thead><tbody>' +
        cheats.map(function (c) { return '<tr><td>' + esc(c.name) + '</td><td><code>' + esc(c.code) + '</code></td><td>' + esc(c.effect) + '</td><td>' + srcLinks(c.sources) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' : '') +
      (online && online.status ? '<h2 class="section-title">GTA Online</h2><div class="card"><p>' + esc(online.status) + '</p><div class="meta">' + srcLinks(online.sources) + '</div></div>' : '');
    function list() {
      var q = norm(state.tipQ), html = '';
      themes.forEach(function (th) {
        if (state.tipTheme !== 'all' && th.id !== state.tipTheme) return;
        var l = (th.tips || []).filter(function (t) {
          return (state.tipConf === 'all' || confGroup(t.confidence) === state.tipConf) &&
            (!q || norm([t.title, t.text, t.why].join(' ')).indexOf(q) >= 0);
        });
        if (l.length) html += '<h2 class="section-title">' + esc(th.title) + '</h2><div class="grid c2">' + l.map(tipCard).join('') + '</div>';
      });
      document.getElementById('tiplist').innerHTML = html || '<p class="empty">Aucun résultat.</p>';
    }
    bindPills('tipthemes', function (v) { state.tipTheme = v; list(); });
    bindPills('tipconf', function (v) { state.tipConf = v; list(); });
    document.getElementById('tipq').addEventListener('input', function (e) { state.tipQ = e.target.value; list(); });
    list();
  }

  /* ---------- Manette ---------- */
  try { if (localStorage.getItem('leonida-pad') === 'xbox') state.pad = 'xbox'; } catch (e) { /* stockage indisponible */ }
  var PSYM = { croix: ['✕', '#7aa7ff'], rond: ['○', '#ff7a8a'], 'carré': ['□', '#f0a6e0'], triangle: ['△', '#5fe0b0'] };
  var XSYM = { a: '#6bd66b', b: '#ff6b6b', x: '#5aa9ff', y: '#ffd166' };
  function keys(str) {
    if (!str) return '<span class="why">—</span>';
    return String(str).split(/(\s\+\s|\s(?:ou|puis)\s|\s\/\s|\s>\s|,\s)/).map(function (tok, i) {
      if (i % 2) return '<span class="ksep">' + esc(tok.trim()) + '</span>';
      var m = tok.match(/^(.*?)(\s*\(.*\))?$/), name = (m[1] || '').trim(), mod = m[2] || '';
      if (!name) return esc(tok);
      var low = name.toLowerCase(), ps = PSYM[low], style = '';
      if (ps) { name = ps[0] + ' ' + name; style = ' style="border-color:' + ps[1] + ';color:' + ps[1] + '"'; }
      else if (XSYM[low]) style = ' style="border-color:' + XSYM[low] + ';color:' + XSYM[low] + '"';
      return '<kbd' + style + '>' + esc(name) + '</kbd>' + (mod ? '<span class="kmod">' + esc(mod) + '</span>' : '');
    }).join('');
  }
  function countControls() { return ctlGroups.reduce(function (n, g) { return n + (g.controls || []).length; }, 0); }
  function renderControls(sub) {
    if (sub && (sub === 'all' || ctlGroups.some(function (g) { return g.id === sub; }))) state.ctlGroup = sub;
    if (!ctlGroups.length) { app.innerHTML = '<h1>Commandes et raccourcis manette</h1><p class="empty">Cette page est en préparation : elle arrive avec la prochaine mise à jour.</p>'; return; }
    app.innerHTML =
      '<h1>Commandes et raccourcis manette</h1>' +
      '<p class="lead">' + esc(controls.intro || 'Toutes les commandes par situation, avec les raccourcis peu connus.') + '</p>' +
      '<div class="toolbar"><div class="pills" id="pad" style="margin:0">' + pill('ps5', 'PS5 (DualSense)', null, state.pad) + pill('xbox', 'Xbox', null, state.pad) + '</div>' +
      '<label class="chk"><input type="checkbox" id="ctlhidden"' + (state.ctlHidden ? ' checked' : '') + '> Raccourcis peu connus seulement</label>' +
      '<input class="filter-input" id="ctlq" type="search" placeholder="Filtrer une action…" aria-label="Filtrer les commandes" value="' + esc(state.ctlQ) + '"></div>' +
      '<div class="pills" id="ctlgroups">' + pill('all', 'Tout', countControls(), state.ctlGroup) + ctlGroups.map(function (g) {
        return pill(g.id, g.title, (g.controls || []).length, state.ctlGroup);
      }).join('') + '</div>' +
      '<div id="ctllist"></div>' +
      ((controls.schemes || []).length ? '<h2 class="section-title">Schémas de commandes</h2><div class="grid c2">' + controls.schemes.map(function (s) {
        return '<div class="card"><h3>' + esc(s.name) + '</h3><p class="why">' + esc(s.description) + '</p></div>';
      }).join('') + '</div>' : '');
    function list() {
      var q = norm(state.ctlQ), html = '';
      ctlGroups.forEach(function (g) {
        if (state.ctlGroup !== 'all' && g.id !== state.ctlGroup) return;
        var l = (g.controls || []).filter(function (c) {
          return (!state.ctlHidden || c.hidden) && (!q || norm([c.action, c.note, c.ps5, c.xbox].join(' ')).indexOf(q) >= 0);
        });
        if (!l.length) return;
        html += '<h2 class="section-title">' + esc(g.title) + '</h2><div class="card table-wrap"><table class="ctl"><thead><tr><th>Action</th><th>' +
          (state.pad === 'ps5' ? 'PS5' : 'Xbox') + '</th><th>Précisions</th></tr></thead><tbody>' + l.map(function (c) {
            return '<tr><td><b>' + esc(c.action) + '</b>' + (c.hidden ? ' <span class="badge b-info">Peu connu</span>' : '') + '</td><td class="keys">' + keys(c[state.pad]) + '</td><td class="why">' +
              esc(c.note || '') + '<div class="meta" style="margin-top:4px">' + (c.confidence && c.confidence !== 'high' ? confBadge(c.confidence) : '') + srcLinks(c.sources) + '</div></td></tr>';
          }).join('') + '</tbody></table></div>';
      });
      document.getElementById('ctllist').innerHTML = html || '<p class="empty">Aucun résultat.</p>';
    }
    bindPills('pad', function (v) { state.pad = v; try { localStorage.setItem('leonida-pad', v); } catch (e) { /* stockage indisponible */ } list(); });
    bindPills('ctlgroups', function (v) { state.ctlGroup = v; list(); });
    document.getElementById('ctlhidden').addEventListener('change', function (e) { e.stopPropagation(); state.ctlHidden = e.target.checked; list(); });
    document.getElementById('ctlq').addEventListener('input', function (e) { state.ctlQ = e.target.value; list(); });
    list();
  }

  /* ---------- Véhicules et armes ---------- */
  function money(n) { return num(n) ? n.toLocaleString('fr-FR') + ' $' : null; }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function row(k, v) { return v || v === 0 ? '<dt>' + k + '</dt><dd>' + esc(v) + '</dd>' : ''; }
  function yesNo(v) { return v === true ? 'oui' : v === false ? 'non' : null; }
  function factsBlock(facts) {
    return (facts || []).length ? '<details><summary>À savoir (' + facts.length + ')</summary><div class="grid c2" style="margin-top:12px">' + facts.map(function (f) {
      return '<div class="card"><h3>' + esc(f.title) + '</h3><p class="why">' + esc(f.text) + '</p><div class="meta">' + srcLinks(f.sources) + '</div></div>';
    }).join('') + '</div></details>' : '';
  }
  function vehicleCard(v) {
    return '<article class="card egg"><h3>' + esc(v.name) + (v.brand ? ' <small class="why">' + esc(v.brand) + '</small>' : '') + '</h3><div class="meta" style="margin:0">' +
      (v.highlight ? '<span class="badge b-ok">★ ' + esc(v.highlight) + '</span>' : '') + '<span class="badge b-mut">' + esc(cap(v['class'])) + '</span>' + confBadge(v.confidence === 'high' ? null : v.confidence) + '</div><dl>' +
      row('Immatriculation', money(v.price)) + row('Vitesse max', num(v.topSpeedKmh) ? Math.round(v.topSpeedKmh) + ' km/h' : null) + row('Places', v.seats) +
      row('Obtention', v.howToGet) + row('Inspiré de', v.inspiration) + row('Tuning', yesNo(v.customizable)) + row('Garage', yesNo(v.storable)) + '</dl>' +
      (v.note ? '<p class="why" style="margin-top:8px">' + esc(v.note) + '</p>' : '') + '<div class="meta">' + srcLinks(v.sources) + '</div></article>';
  }
  function weaponCard(w) {
    var st = w.stats || {}, parts = [];
    if (st.damage) parts.push('dégâts ' + st.damage);
    if (st.fireRate) parts.push('cadence ' + st.fireRate);
    if (st.accuracy) parts.push('précision ' + st.accuracy);
    if (st.range) parts.push('portée ' + st.range);
    if (num(st.magazine)) parts.push('chargeur ' + st.magazine);
    return '<article class="card egg"><h3>' + esc(w.name) + '</h3><div class="meta" style="margin:0">' +
      (w.highlight ? '<span class="badge b-ok">★ ' + esc(w.highlight) + '</span>' : '') + (w.unique ? '<span class="badge b-info">Unique</span>' : '') +
      '<span class="badge b-mut">' + esc(cap(w.category)) + '</span>' + confBadge(w.confidence === 'high' ? null : w.confidence) + '</div><dl>' +
      row('Prix', money(w.price)) + row('Où acheter', w.whereToBuy) + row('Déblocage', w.unlock) + row('Gratuit', w.freeLocation) + row('Munitions', w.ammo) +
      row('Stats', parts.join(' · ')) + row('Accessoires', (w.attachments || []).join(', ')) + row('Inspiré de', w.inspiration) + '</dl>' +
      (w.note ? '<p class="why" style="margin-top:8px">' + esc(w.note) + '</p>' : '') + '<div class="meta">' + srcLinks(w.sources) + '</div></article>';
  }
  function renderArsenal(sub) {
    if (sub === 'vehicules' || sub === 'armes') { if (state.arsView !== sub) state.arsCat = 'all'; state.arsView = sub; }
    if (!vehicles.length && weapons.length) state.arsView = 'armes';
    var isV = state.arsView === 'vehicules';
    var items = isV ? vehicles : weapons, key = isV ? 'class' : 'category', data = isV ? vehData : wpnData;
    var cats = [];
    items.forEach(function (x) { if (x[key] && cats.indexOf(x[key]) < 0) cats.push(x[key]); });
    if (!vehicles.length && !weapons.length) { app.innerHTML = '<h1>Véhicules et armes</h1><p class="empty">Cette page est en préparation : elle arrive avec la prochaine mise à jour.</p>'; return; }
    app.innerHTML =
      '<h1>Véhicules et armes</h1>' +
      '<p class="lead">' + esc(data.intro || 'Comment obtenir chaque véhicule et chaque arme, à quel prix, et lesquels valent le détour.') + '</p>' +
      '<div class="pills" role="tablist">' +
      '<button class="pill' + (isV ? ' on' : '') + '" role="tab" aria-selected="' + isV + '" data-go="#/arsenal/vehicules">Véhicules<span class="n">' + vehicles.length + '</span></button>' +
      '<button class="pill' + (!isV ? ' on' : '') + '" role="tab" aria-selected="' + !isV + '" data-go="#/arsenal/armes">Armes<span class="n">' + weapons.length + '</span></button></div>' +
      factsBlock(data.facts) +
      '<div class="pills" id="arscats">' + pill('all', isV ? 'Tous' : 'Toutes', items.length, state.arsCat) + pill('top', '★ À retenir', items.filter(function (x) { return x.highlight; }).length, state.arsCat) +
      (!isV ? pill('std', 'Armes standard', items.filter(function (x) { return !x.unique; }).length, state.arsCat) + pill('uniq', 'Variantes uniques', items.filter(function (x) { return x.unique; }).length, state.arsCat) : '') +
      cats.map(function (c) { return pill(c, cap(c), items.filter(function (x) { return x[key] === c; }).length, state.arsCat); }).join('') + '</div>' +
      '<div class="toolbar"><input class="filter-input" id="arsq" type="search" placeholder="Filtrer…" aria-label="Filtrer" value="' + esc(state.arsQ) + '">' +
      '<label class="chk">Trier par <select id="arssort" class="filter-input" style="width:auto"><option value="name">nom</option><option value="price">' + (isV ? 'coût' : 'prix') + ' croissant</option><option value="priceD">' + (isV ? 'coût' : 'prix') + ' décroissant</option>' +
      (isV && vehicles.some(function (x) { return num(x.topSpeedKmh); }) ? '<option value="speed">vitesse max</option>' : '') + '</select></label><small class="why" id="arscount" role="status"></small></div>' +
      '<div class="grid c3" id="arslist"></div>' +
      (!isV && gear.length ? '<h2 class="section-title">Équipement</h2><div class="card table-wrap"><table><thead><tr><th>Objet</th><th>Type</th><th>Prix</th><th>Où</th><th>À savoir</th></tr></thead><tbody>' +
        gear.map(function (g) {
          return '<tr><td><b>' + esc(g.name) + '</b></td><td>' + esc(cap(g.type)) + '</td><td>' + esc(money(g.price) || '—') + '</td><td>' + esc(g.where || '—') + '</td><td class="why">' + esc(g.note || '') + '<div class="meta" style="margin-top:4px">' + srcLinks(g.sources) + '</div></td></tr>';
        }).join('') + '</tbody></table></div>' : '');
    var sel = document.getElementById('arssort');
    if (!sel.querySelector('[value="' + state.arsSort + '"]')) state.arsSort = 'name';
    sel.value = state.arsSort;
    function list() {
      var q = norm(state.arsQ);
      var l = items.filter(function (x) {
        return (state.arsCat === 'all' || (state.arsCat === 'top' ? !!x.highlight : state.arsCat === 'std' ? !x.unique : state.arsCat === 'uniq' ? !!x.unique : x[key] === state.arsCat)) &&
          (!q || norm([x.name, x.brand, x[key], x.howToGet, x.unlock, x.whereToBuy, x.freeLocation, x.note, x.inspiration, x.highlight].join(' ')).indexOf(q) >= 0);
      });
      var so = state.arsSort, big = Infinity;
      l.sort(function (a, b) {
        if (so === 'price') return (num(a.price) ? a.price : big) - (num(b.price) ? b.price : big) || a.name.localeCompare(b.name);
        if (so === 'priceD') return (num(b.price) ? b.price : -1) - (num(a.price) ? a.price : -1) || a.name.localeCompare(b.name);
        if (so === 'speed') return (num(b.topSpeedKmh) ? b.topSpeedKmh : -1) - (num(a.topSpeedKmh) ? a.topSpeedKmh : -1) || a.name.localeCompare(b.name);
        return a.name.localeCompare(b.name);
      });
      document.getElementById('arscount').textContent = l.length + (l.length > 1 ? ' résultats' : ' résultat');
      document.getElementById('arslist').innerHTML = l.length ? l.map(isV ? vehicleCard : weaponCard).join('') : '<p class="empty">Aucun résultat.</p>';
    }
    bindPills('arscats', function (v) { state.arsCat = v; list(); });
    document.getElementById('arsq').addEventListener('input', function (e) { state.arsQ = e.target.value; list(); });
    sel.addEventListener('change', function (e) { e.stopPropagation(); state.arsSort = sel.value; list(); });
    list();
  }

  /* ---------- Sources ---------- */
  function renderSources() {
    var hosts = {};
    function add(list) {
      (list || []).filter(okUrl).forEach(function (u) {
        var h = host(u); if (!h) return;
        (hosts[h] = hosts[h] || {})[u] = 1;
      });
    }
    settings.categories.forEach(function (c) { (c.settings || []).forEach(function (s) { add(s.sources); }); });
    chapters.forEach(function (c) { (c.mustDo || []).concat(c.dontDo || []).forEach(function (m) { add(m.sources); }); });
    places.forEach(function (p) { add(p.sources); });
    collectibles.forEach(function (p) { add(p.sources); });
    eggs.forEach(function (p) { add(p.sources); });
    themes.forEach(function (t) { (t.tips || []).forEach(function (x) { add(x.sources); }); });
    cheats.forEach(function (p) { add(p.sources); });
    ctlGroups.forEach(function (g) { (g.controls || []).forEach(function (c) { add(c.sources); }); });
    vehicles.concat(weapons, gear, vehData.facts || [], wpnData.facts || []).forEach(function (x) { add(x.sources); });
    if (tipsData.online) add(tipsData.online.sources);
    var names = Object.keys(hosts).sort();
    app.innerHTML =
      '<h1>Sources</h1>' +
      '<p class="lead">Ce guide reformule et recoupe les informations de ' + names.length + ' sites et comptes. Chaque fiche renvoie vers ses sources ; voici la liste complète.</p>' +
      '<p class="note">TikTok, Instagram et Facebook ne sont pas consultables librement sans compte : les astuces venant de ces réseaux ont été retrouvées par la recherche web ou par les articles qui les relaient, et sont marquées « viral » tant qu’elles ne sont pas recoupées.</p>' +
      (T ? '<p class="note">Fond de la carte interactive : « GTA VI Map Tiles (CC BY 4.0) — <a href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">map.gtadb.org</a> », atlas dessiné par la communauté et ses contributeurs, recadré pour ce guide. Bâtiments et lieux nommés : « GTA VI Landmarks Data (CC BY 4.0) — map.gtadb.org », filtrés et traduits. Licence : <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</p>' : '') +
      '<div class="card"><ul class="srclist">' + names.map(function (h) {
        var urls = Object.keys(hosts[h]);
        return '<li><b>' + esc(h) + '</b> <small>' + urls.map(function (u, i) {
          return '<a class="src" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + (i + 1) + '</a>';
        }).join(' ') + '</small></li>';
      }).join('') + '</ul></div>';
  }

  /* ---------- Recherche globale ---------- */
  var index = [];
  settings.categories.forEach(function (c) {
    (c.settings || []).forEach(function (s) {
      index.push({ t: s.name, s: 'Réglage · ' + c.title + ' · ' + s.recommended, h: '#/reglages/' + c.id, x: norm([s.name, s.path, s.recommended, s.why].join(' ')) });
    });
  });
  chapters.forEach(function (c) {
    (c.mustDo || []).forEach(function (m) { index.push({ t: m.text, s: 'Chapitre ' + c.number + ' · à faire', h: '#/chapitres/' + c.number, x: norm(m.text + ' ' + m.why) }); });
    (c.dontDo || []).forEach(function (m) { index.push({ t: m.text, s: 'Chapitre ' + c.number + ' · à éviter', h: '#/chapitres/' + c.number, x: norm(m.text + ' ' + m.why) }); });
    (c.missions || []).forEach(function (m) { m = typeof m === 'string' ? m : (m.title || m.name || ''); index.push({ t: m, s: 'Mission · chapitre ' + c.number, h: '#/chapitres/' + c.number, x: norm(m) }); });
  });
  markers.forEach(function (m) {
    index.push({ t: m.name, s: cat(m.kind)[0] + (m.region ? ' · ' + m.region : ''), h: '#/carte/' + m.id, x: norm([m.name, m.region, m.desc, m.tip].join(' ')) });
  });
  eggs.forEach(function (e) {
    if (!e._onMap) index.push({ t: e.name, s: 'Easter egg' + (e.region ? ' · ' + e.region : ''), h: '#/secrets', x: norm([e.name, e.region, e.howToFind].join(' ')) });
  });
  themes.forEach(function (th) {
    (th.tips || []).forEach(function (t) { index.push({ t: t.title || t.text, s: 'Astuce · ' + th.title, h: '#/astuces/' + th.id, x: norm([t.title, t.text, t.why].join(' ')) }); });
  });
  ctlGroups.forEach(function (g) {
    (g.controls || []).forEach(function (c) { index.push({ t: c.action, s: 'Manette · ' + g.title + ' · ' + (c.ps5 || '') + ' / ' + (c.xbox || ''), h: '#/manette/' + g.id, x: norm([c.action, c.note].join(' ')) }); });
  });
  vehicles.forEach(function (v) { index.push({ t: v.name, s: 'Véhicule · ' + cap(v['class']) + (v.highlight ? ' · ' + v.highlight : ''), h: '#/arsenal/vehicules', x: norm([v.name, v.brand, v['class'], v.howToGet, v.note, v.inspiration].join(' ')) }); });
  weapons.forEach(function (w) { index.push({ t: w.name, s: 'Arme · ' + cap(w.category) + (w.highlight ? ' · ' + w.highlight : ''), h: '#/arsenal/armes', x: norm([w.name, w.category, w.unlock, w.whereToBuy, w.freeLocation, w.note].join(' ')) }); });
  LM.forEach(function (l, i) { index.push({ t: l[0], s: 'Lieu nommé sur la carte' + (l[1] ? ' · ' + l[1] : ''), h: '#/carte/l' + i, x: norm(l[0] + ' ' + l[1] + ' ' + l[5]) }); });
  cheats.forEach(function (c) { index.push({ t: c.name, s: 'Code de triche · ' + c.effect, h: '#/astuces', x: norm(c.name + ' ' + c.effect) }); });

  var qInput = document.getElementById('q'), resBox = document.getElementById('results');
  qInput.addEventListener('input', function () {
    var words = norm(qInput.value).split(/\s+/).filter(Boolean);
    if (!words.length || words.join('').length < 2) { resBox.hidden = true; return; }
    var hits = index.filter(function (i) { return words.every(function (w) { return i.x.indexOf(w) >= 0; }); });
    // les fiches dont le titre contient les mots cherchés passent en premier
    function rank(i) { var t = norm(i.t); return words.every(function (w) { return t.indexOf(w) >= 0; }) ? (t.indexOf(words[0]) === 0 ? 0 : 1) : 2; }
    hits = hits.map(function (i, n) { return [rank(i), n, i]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).slice(0, 30).map(function (r) { return r[2]; });
    resBox.innerHTML = hits.length ? hits.map(function (i) {
      return '<a href="' + i.h + '">' + esc(i.t.length > 90 ? i.t.slice(0, 90) + '…' : i.t) + '<small>' + esc(i.s) + '</small></a>';
    }).join('') : '<div class="none">Aucun résultat.</div>';
    resBox.hidden = false;
  });
  qInput.addEventListener('keydown', function (e) { if (e.key === 'Escape') { resBox.hidden = true; qInput.blur(); } });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search') || e.target.closest('.results a')) resBox.hidden = true;
  });

  /* ---------- Navigation ---------- */
  var ROUTES = { accueil: renderHome, reglages: renderSettings, manette: renderControls, arsenal: renderArsenal, chapitres: renderChapters, carte: renderMap, secrets: renderEggs, astuces: renderTips, sources: renderSources };
  var current = null;
  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    var tab = ROUTES[parts[0]] ? parts[0] : 'accueil';
    var sub = parts[1] ? decodeURIComponent(parts[1]) : null;
    [].forEach.call(document.querySelectorAll('#tabs a'), function (a) {
      var on = a.dataset.tab === tab;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var keepScroll = current === tab && tab !== 'carte';
    var y = window.scrollY;
    ROUTES[tab](sub);
    var h1 = app.querySelector('h1');
    document.title = (tab === 'accueil' || !h1 ? '' : h1.textContent + ' — ') + 'Leonida Guide';
    // au changement d'onglet, le focus passe au contenu pour que les lecteurs d'écran annoncent la nouvelle page
    if (current && current !== tab) app.focus({ preventScroll: true });
    window.scrollTo(0, keepScroll ? y : 0);
    current = tab;
  }
  app.addEventListener('click', function (e) {
    var go = e.target.closest('[data-go]');
    if (go) location.hash = go.dataset.go;
  });
  app.addEventListener('change', function (e) {
    var c = e.target.closest('[data-check]');
    if (!c) return;
    setCheck(c.dataset.check, c.checked);
    var y = window.scrollY;
    route();
    window.scrollTo(0, y);
    var again = app.querySelector('[data-check="' + c.dataset.check + '"]');
    if (again) again.focus({ preventScroll: true }); // la page est redessinée : on rend le focus à la case
  });
  window.addEventListener('hashchange', route);
  document.getElementById('updated').textContent = 'Dernière mise à jour : ' + (D.updated || '30 novembre 2026') + '.';
  route();
})();
