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
  var troData = D.trophies || {}, trophies = troData.trophies || [];
  var updData = D.updates || {}, updates = updData.updates || [];
  var wpnData = D.weapons || {}, weapons = wpnData.weapons || [], gear = wpnData.gear || [];

  var app = document.getElementById('app');

  /* ---------- Langue ---------- */
  // Chaque page annonce sa langue, son onglet et le chemin qui remonte à la racine du site :
  // reglages/index.html donne GTA6_LANG = 'fr', GTA6_PAGE = 'reglages', GTA6_BASE = '../'
  var LANG = window.GTA6_LANG === 'en' ? 'en' : 'fr';
  var BASE = window.GTA6_BASE || '';
  // Racine du site en adresse absolue, calculée une fois au chargement. Tous les liens internes et les tuiles de la carte
  // partent d'elle : après un changement d'onglet sans rechargement, un chemin relatif ne pointerait plus au bon endroit.
  var ROOT = (function () {
    try { return new URL(BASE || './', location.href).href.split(/[?#]/)[0]; } catch (e) { return BASE; }
  })();
  var EN = (window.GTA6_I18N || {}).en || {};
  // Les textes de l'interface sont écrits en français ici ; js/i18n.js en donne la traduction, indexée par le texte français
  function t(s) { return LANG === 'en' && EN[s] !== undefined ? EN[s] : s; }
  // Même mot, deux sens (« Argent » : la monnaie ou le rang d'un trophée) : le dictionnaire peut préciser avec « contexte|mot »
  function tc(ctx, s) { return LANG === 'en' && EN[ctx + '|' + s] !== undefined ? EN[ctx + '|' + s] : t(s); }
  function tf(s, o) { return t(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? m : o[k]; }); }
  // Pluriel : en français 0 et 1 sont au singulier, en anglais seul 1 l'est
  function pl(n, one, many) { return tf((LANG === 'en' ? n === 1 : n <= 1) ? one : many, { n: n }); }
  function pct(n) { return LANG === 'en' ? n + '%' : String(n).replace('.', ',') + ' %'; }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* Adresses : une page par onglet (/reglages/, /en/settings/…), la sous-page dans le hash (/reglages/#conduite, /en/garage/#weapons).
     Le code utilise les noms français, les liens du site anglais les noms anglais ; le routeur accepte les deux. */
  var SLUG_EN = { accueil: 'home', reglages: 'settings', manette: 'controller', arsenal: 'garage', chapitres: 'chapters', trophees: 'trophies', carte: 'map', secrets: 'secrets', astuces: 'tips', 'mises-a-jour': 'updates', sources: 'sources', mentions: 'legal' };
  var SUB_EN = { vehicules: 'vehicles', armes: 'weapons', 'vehicules-tiers': 'vehicles-tiers', 'armes-tiers': 'weapons-tiers' }; // sous-pages de « arsenal »
  var SLUG_FR = {}, SUB_FR = {};
  Object.keys(SLUG_EN).forEach(function (k) { SLUG_FR[SLUG_EN[k]] = k; });
  Object.keys(SUB_EN).forEach(function (k) { SUB_FR[SUB_EN[k]] = k; });
  function linkFor(lang, tab, sub) {
    var en = lang === 'en', none = sub == null || sub === '';
    if (!none && en && tab === 'arsenal' && has(SUB_EN, sub)) sub = SUB_EN[sub];
    return ROOT + (en ? 'en/' : '') + (tab === 'accueil' ? '' : (en && has(SLUG_EN, tab) ? SLUG_EN[tab] : tab) + '/') + (none ? '' : '#' + sub);
  }
  // Lien interne dans la langue de la page : href('arsenal', 'armes') donne …/arsenal/#armes ou …/en/garage/#weapons
  function href(tab, sub) { return linkFor(LANG, tab, sub); }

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
  // lien « Signaler une erreur » : prépare un e-mail qui nomme la fiche ; l'adresse de la page est ajoutée au clic (pas dans le pré-rendu)
  function reportMail() { var m = (window.GTA6_CONFIG || {}).feedbackEmail || ''; return /^[^@\s<>"']+@[^@\s<>"']+\.[a-z]{2,}$/i.test(m) ? m : ''; }
  function reportHref(name, page) {
    var body = t('Fiche :') + ' ' + name + '\n' + (page ? t('Page :') + ' ' + page + '\n' : '') + '\n' + t('Ce qui est faux ou manque (et votre source si vous en avez une) :') + '\n';
    return 'mailto:' + reportMail() + '?subject=' + encodeURIComponent('Leonida Guide — ' + t('erreur') + ' : ' + name) + '&body=' + encodeURIComponent(body);
  }
  function report(name) {
    if (!reportMail()) return '';
    name = String(name || '').slice(0, 120);
    return '<a class="report" data-report="' + esc(name) + '" href="' + esc(reportHref(name)) + '">' + t('Signaler une erreur') + '</a>';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-report]');
    if (a) a.setAttribute('href', reportHref(a.getAttribute('data-report'), location.href));
  }, true);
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
    return v ? '<span class="badge ' + v[1] + '">' + t(v[0]) + '</span>' : '';
  }
  function confGroup(c) {
    if (c === 'debunked') return 'bad';
    if (c === 'high' || c === 'verified' || c === 'confirmed') return 'ok';
    return 'mid';
  }

  /* Cases cochées, mémorisées dans le navigateur */
  var checks = {}, onChecks = null, onProgress = null; // onChecks : redessine le compteur ; onProgress : prévient la synchronisation
  try { checks = JSON.parse(localStorage.getItem('leonida-checks') || '{}'); } catch (e) { checks = {}; }
  function setCheck(id, on) {
    if (on) checks[id] = 1; else delete checks[id];
    try { localStorage.setItem('leonida-checks', JSON.stringify(checks)); } catch (e) { /* stockage indisponible */ }
    if (onChecks) onChecks();
    if (onProgress) onProgress();
  }
  function progress(ids) {
    var done = ids.filter(function (i) { return checks[i]; }).length;
    var pct = ids.length ? Math.round(done / ids.length * 100) : 0;
    return '<div class="progress" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' +
      '<small class="why">' + done + ' / ' + ids.length + '<span class="sr"> ' + t('faits') + '</span></small>';
  }

  /* Spoilers : masqués (floutés) sur demande, révélés un par un d'un toucher. Réglage mémorisé dans le navigateur. */
  var noSpoil = false;
  try { noSpoil = localStorage.getItem('leonida-spoil') === '1'; } catch (e) { /* stockage indisponible */ }
  function spoilClass() { if (document.documentElement) document.documentElement.classList.toggle('nospoil', noSpoil); }
  spoilClass();
  function sp(html) { return '<span class="spoil" tabindex="0">' + html + '</span>'; }
  function spoilToggle() {
    return '<label class="chk spoilchk"><input type="checkbox" data-spoil' + (noSpoil ? ' checked' : '') + '> ' + t('Masquer les spoilers') + '</label>';
  }
  function revealSpoil(e) {
    if (!noSpoil) return;
    var s = e.target.closest && e.target.closest('.spoil:not(.shown)');
    if (!s || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    e.stopPropagation();
    s.classList.add('shown');
  }
  document.addEventListener('click', revealSpoil, true);
  document.addEventListener('keydown', revealSpoil, true);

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
  function cat(c) { var v = has(CATS, c) ? CATS[c] : ['Autres', '#cbd5e1', '📍']; return [t(v[0]), v[1], v[2]]; }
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
    arsView: 'vehicules', arsCat: 'all', arsQ: '', arsSort: 'name', arsMode: 'cards', tlMine: false,
    troGrade: 'all', troFilter: 'all', troQ: ''
  };

  /* ---------- Accueil ---------- */
  /* Ajouts récents : 7 jours avant le dernier ajout daté (champ added), tant que ce dernier a moins de 8 jours */
  var NEW_SINCE = (function () {
    var last = '';
    themes.forEach(function (th) { (th.tips || []).forEach(function (x) { if (x.added > last) last = x.added; }); });
    eggs.forEach(function (e) { if (e.added > last) last = e.added; });
    if (!last || Date.now() - Date.parse(last) >= 8 * 864e5) return null;
    return new Date(Date.parse(last) - 6 * 864e5).toISOString().slice(0, 10);
  })();
  function isNew(x) { return !!(NEW_SINCE && x.added && x.added >= NEW_SINCE); }
  function newFirst(l) { return l.filter(isNew).concat(l.filter(function (x) { return !isNew(x); })); }
  function newBadge(x) { return isNew(x) ? '<span class="badge b-new">' + t('Nouveau') + '</span>' : ''; }
  function countTips() { return themes.reduce(function (n, th) { return n + (th.tips || []).length; }, 0); }
  function countSettings() { return settings.categories.reduce(function (n, c) { return n + (c.settings || []).length; }, 0); }

  function renderHome() {
    var ch1 = chapters[0] || {};
    var warn = (ch1.dontDo || []).slice(0, 4);
    var first = [];
    themes.forEach(function (th) {
      if (first.length < 6 && /start|debut|début|premi/i.test((th.id || '') + ' ' + (th.title || ''))) {
        first = (th.tips || []).filter(function (x) { return x.confidence !== 'debunked'; }).slice(0, 6);
      }
    });
    app.innerHTML =
      '<section class="hero">' +
      '<h1>' + t('Tout ce qu’il faut savoir pour <span>profiter de Leonida</span>') + '</h1>' +
      '<p class="lead">' + t('Réglages à changer avant de jouer, pièges à éviter chapitre par chapitre, carte interactive des lieux utiles, easter eggs et astuces repérées dans les guides, la presse et ce qui circule sur TikTok, Reddit et YouTube.') + '</p>' +
      '<p class="stats">' +
      stat(countTips(), 'astuces') + stat(eggs.length, 'easter eggs') + stat(markers.length, 'lieux sur la carte') + stat(vehicles.length, 'véhicules') +
      stat(weapons.length, 'armes') + stat(trophies.length, 'trophées') + stat(countSettings(), 'réglages') + stat(countControls(), 'commandes') +
      '</p></section>' +
      '<h2 class="section-title first">' + t('Par où commencer ?') + '</h2><div class="grid c3 entries">' +
      entry(href('astuces', 'getting-started'), '🚀', 'Je commence le jeu', 'Les bons réflexes des premières heures et les pièges qui coûtent cher plus tard.') +
      entry(href('chapitres'), '📖', 'Je suis en pleine histoire', 'Ce qu’il faut faire et ne surtout pas faire avant de finir chaque chapitre.') +
      entry(href('carte'), '🗺️', 'J’explore Leonida', 'La carte des lieux utiles, les easter eggs et les véhicules rares.') +
      '</div>' +
      whatsNew() +
      '<h2 class="section-title">' + t('Toutes les rubriques') + '</h2><div class="grid c3 navgrid">' +
      nav('chapitres', '📖', 'Chapitres', 'Ce qu’il faut absolument faire et ne surtout pas faire avant de finir chaque chapitre.') +
      nav('reglages', '🎛️', 'Réglages', 'HDR, image, conduite, visée, caméra, audio : les valeurs conseillées, onglet par onglet.') +
      nav('arsenal', '🚗', 'Véhicules et armes', 'Comment obtenir chaque véhicule et chaque arme, à quel prix, et lesquels valent le détour.') +
      nav('astuces', '💡', 'Astuces', 'Argent, police, combat, véhicules, applis du téléphone… et les intox à ignorer.') +
      nav('carte', '🗺️', 'Carte interactive', 'Planques, boutiques, activités, argent, véhicules rares et secrets, avec filtres.') +
      nav('manette', '🎮', 'Manette', 'Toutes les commandes PS5 et Xbox par situation, et les raccourcis peu connus.') +
      nav('secrets', '🥚', 'Easter eggs', 'Références, créatures, rencontres cachées et mystères non résolus.') +
      nav('trophees', '🏆', 'Trophées', 'La liste complète, les trophées manquables et la feuille de route du platine, avec suivi de votre avancement.') +
      nav('mises-a-jour', '🛠️', 'Mises à jour', 'Ce que corrige le dernier patch du jeu, ce qu’il change pour vous, et l’historique des versions.') +
      nav('sources', '🔗', 'Sources', 'Tous les sites et publications utilisés pour ce guide.') +
      '</div>' +
      (warn.length ? '<h2 class="section-title">' + t('À savoir avant de lancer la partie') + '</h2><div class="grid c2">' +
        warn.map(function (w) {
          return '<div class="card dont"><h3>' + esc(w.text) + '</h3><p class="why">' + esc(w.why) + '</p><div class="meta">' + confBadge(w.confidence) + srcLinks(w.sources) + '</div></div>';
        }).join('') + '</div>' : '') +
      (first.length ? '<h2 class="section-title">' + t('Les premières heures') + '</h2><div class="grid c3">' + first.map(tipCard).join('') + '</div>' : '');
  }
  /* Nouveautés : astuces et easter eggs ajoutés dans les 7 jours qui précèdent le dernier ajout (champ added des données) */
  function whatsNew() {
    var items = [];
    themes.forEach(function (th) {
      (th.tips || []).forEach(function (x) { if (x.added) items.push({ d: x.added, title: x.title || x.text, bad: x.confidence === 'debunked', kind: '💡 ' + t('Astuce'), sub: th.title, h: href('astuces', th.id) }); });
    });
    eggs.forEach(function (e) { if (e.added) items.push({ d: e.added, title: e.name, kind: '🥚 ' + t('Easter egg'), sub: eggCat(e.category), h: href('secrets', e.category) }); });
    if (!items.length) return '';
    items.sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; });
    var day = 864e5, last = Date.parse(items[0].d), recent = Date.now() - last < 8 * day;
    items = items.filter(function (x) { return last - Date.parse(x.d) < 7 * day; });
    function card(x) {
      return '<a class="card newcard" href="' + x.h + '" data-goto="' + esc(x.title) + '"><span class="kind">' + x.kind + ' · ' + esc(x.sub) + '</span><b>' + (x.bad ? '🚫 ' : '') + esc(x.title) + '</b><span class="when">' + shortDate(x.d) + '</span></a>';
    }
    var shown = items.slice(0, 6), rest = items.slice(6);
    return '<h2 class="section-title">' + t(recent ? 'Nouveau cette semaine' : 'Derniers ajouts') + ' <span class="n">' + items.length + '</span></h2>' +
      '<div class="grid c3 newgrid">' + shown.map(card).join('') + '</div>' +
      (rest.length ? '<details class="grp more-new"><summary><h2>' + tf('Voir les {n} autres ajouts', { n: rest.length }) + '</h2></summary><div class="grid c3 newgrid">' + rest.map(card).join('') + '</div></details>' : '');
  }
  function shortDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    var d = new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long' });
    return LANG === 'fr' ? d.replace(/^1 /, '1er ') : d;
  }
  function stat(n, l) { return '<span class="stat"><b>' + n + '</b> ' + t(l) + '</span>'; }
  function entry(h, i, title, p) {
    return '<a class="card navcard entry" href="' + h + '"><div class="ico">' + i + '</div><h3>' + t(title) + '</h3><p>' + t(p) + '</p></a>';
  }
  function nav(tab, i, h, p) {
    return '<a class="card navcard" href="' + href(tab) + '"><div class="ico">' + i + '</div><h3>' + t(h) + '</h3><p>' + t(p) + '</p></a>';
  }

  /* ---------- Réglages ---------- */
  // _k : nom français d'origine dans les données anglaises, pour que la case cochée soit la même dans les deux langues
  function settingId(c, s) { return 's-' + hash(c.id + '|' + (s._k || s.name) + '|' + (s.platform || '')); }
  // Bandeau des pages à cases à cocher : dit où l'avancement est enregistré et invite à se connecter
  function saveBanner() {
    var sync = typeof SYNC === 'object' && SYNC ? SYNC : null;
    if (sync && sync.on && sync.signedIn && sync.signedIn()) {
      return '<div class="savebar ok" role="note"><span aria-hidden="true">✓</span><span>' + t('Votre progression est enregistrée sur votre compte et vous suit sur tous vos appareils.') + '</span></div>';
    }
    return '<div class="savebar" role="note"><span aria-hidden="true">💾</span><span>' +
      (sync && sync.on
        ? t('Sans compte, votre progression est enregistrée uniquement dans ce navigateur : elle sera perdue si vous changez d’appareil ou effacez les données du navigateur.')
        : t('Votre progression est enregistrée uniquement dans ce navigateur : exportez-la en bas de page pour ne pas la perdre.')) +
      '</span>' + (sync && sync.on ? '<button type="button" class="btn" data-goacct>' + t('Se connecter pour la sauvegarder') + '</button>' : '') + '</div>';
  }

  function renderSettings(sub) {
    var cats = settings.categories;
    if (sub && cats.some(function (c) { return c.id === sub; })) state.settingsCat = sub;
    var c = cats.filter(function (x) { return x.id === state.settingsCat; })[0] || cats[0];
    if (!c) { app.innerHTML = '<p class="empty">' + t('Aucun réglage disponible.') + '</p>'; return; }
    var ids = (c.settings || []).map(function (s) { return settingId(c, s); });
    app.innerHTML =
      '<h1>' + t('Réglages à changer') + '</h1>' +
      '<p class="lead">' + t('Les valeurs sont des points de départ : pour le HDR en particulier, ajustez avec les mires du jeu sur votre propre écran. Cochez ce que vous avez déjà réglé.') + '</p>' + saveBanner() +
      '<div class="pills" role="tablist">' + cats.map(function (x) {
        return '<button class="pill' + (x === c ? ' on' : '') + '" role="tab" aria-selected="' + (x === c) + '" data-go="' + href('reglages', esc(x.id)) + '">' +
          esc(x.title) + '<span class="n">' + (x.settings || []).length + '</span></button>';
      }).join('') + '</div>' +
      (c.intro ? '<p class="note">' + esc(c.intro) + '</p>' : '') +
      '<div class="toolbar">' + progress(ids) + '</div>' +
      '<div class="grid c2">' + (c.settings || []).map(function (s, i) {
        var id = ids[i];
        return '<label class="card setting' + (checks[id] ? ' done' : '') + '">' +
          '<input type="checkbox" data-check="' + id + '"' + (checks[id] ? ' checked' : '') + ' aria-label="' + t('Fait :') + ' ' + esc(s.name) + '">' +
          '<div><h3>' + esc(s.name) + '</h3>' +
          (s.path ? '<div class="path">' + esc(s.path) + '</div>' : '') +
          '<div><span class="value">' + esc(s.recommended) + '</span>' +
          (s['default'] ? '<span class="default">' + t('par défaut :') + ' ' + esc(s['default']) + '</span>' : '') + '</div>' +
          '<p class="why">' + esc(s.why) + '</p>' +
          '<div class="meta">' + (s.platform && s.platform !== 'all' ? '<span class="badge b-info">' + esc(t(s.platform)) + '</span>' : '') +
          confBadge(s.confidence) + srcLinks(s.sources) + report(s.name) + '</div></div></label>';
      }).join('') + '</div>';
  }

  /* ---------- Chapitres ---------- */
  function renderChapters(sub) {
    if (!chapters.length) { app.innerHTML = '<p class="empty">' + t('Aucun chapitre disponible.') + '</p>'; return; }
    var n = parseInt(sub, 10);
    if (n >= 1 && n <= chapters.length) state.chapter = n - 1;
    var c = chapters[state.chapter];
    var key = 'c' + c.number + '-';
    var ids = (c.mustDo || []).map(function (m) { return key + hash(m._k || m.text); });
    var notes = (chaptersData.general || {}).notes || [];
    app.innerHTML =
      '<h1>' + t('Chapitre par chapitre') + '</h1>' +
      '<p class="lead">' + t('Pour chaque chapitre : ce qu’il faut faire avant de le terminer, et les erreurs qui coûtent cher. Les titres de missions sont affichés, sans résumé de l’histoire.') + '</p>' + saveBanner() +
      '<div class="toolbar">' + spoilToggle() + '</div>' +
      '<div class="pills" role="tablist">' + chapters.map(function (x, i) {
        return '<button class="pill' + (i === state.chapter ? ' on' : '') + '" role="tab" aria-selected="' + (i === state.chapter) + '" data-go="' + href('chapitres', x.number) + '">' + tf('Chapitre {n}', { n: x.number }) + '</button>';
      }).join('') + '</div>' +
      '<div class="card"><div class="chapter-head"><span class="num">' + c.number + '</span><div><h2>' + esc(c.name || tf('Chapitre {n}', { n: c.number })) + '</h2>' +
      '<div class="why">' + (c.missionCount ? pl(c.missionCount, '{n} mission', '{n} missions') : '') + (c.area ? ' · ' + esc(c.area) : '') + '</div></div></div>' +
      (c.summary ? '<p style="margin-top:12px">' + esc(c.summary) + '</p>' : '') +
      ((c.unlocks || []).length ? '<h3 style="margin-top:14px">' + t('Ce que le chapitre débloque') + '</h3><ul class="taglist">' + c.unlocks.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul>' : '') +
      '</div>' +
      (c.pointOfNoReturn ? '<p class="note"><b>' + t('Point de non-retour :') + '</b> ' + sp(esc(c.pointOfNoReturn)) + '</p>' : '') +
      '<div class="grid c2" style="margin-top:14px">' +
      '<div class="card do"><h2>' + t('✔ À faire absolument') + '</h2><div class="toolbar">' + progress(ids) + '</div><ul class="checklist">' +
      (c.mustDo || []).map(function (m, i) {
        return '<li class="' + (checks[ids[i]] ? 'done' : '') + '"><input type="checkbox" data-check="' + ids[i] + '"' + (checks[ids[i]] ? ' checked' : '') + ' aria-label="' + t('Fait :') + ' ' + esc(m.text) + '">' +
          '<div class="txt"><b>' + esc(m.text) + '</b>' + (m.why ? '<div class="why">' + esc(m.why) + '</div>' : '') +
          '<div class="meta">' + confBadge(m.confidence) + srcLinks(m.sources) + report(m.text) + '</div></div></li>';
      }).join('') + '</ul></div>' +
      '<div class="card dont"><h2>' + t('✘ À ne pas faire') + '</h2><ul class="checklist">' +
      (c.dontDo || []).map(function (m) {
        return '<li><span class="x" aria-hidden="true">✘</span><div class="txt"><b>' + esc(m.text) + '</b>' + (m.why ? '<div class="why">' + esc(m.why) + '</div>' : '') +
          '<div class="meta">' + confBadge(m.confidence) + srcLinks(m.sources) + report(m.text) + '</div></div></li>';
      }).join('') + '</ul></div></div>' +
      ((c.choices || []).length ? '<details><summary>' + t('Choix et conséquences') + ' (' + c.choices.length + ')</summary><ul class="checklist">' +
        c.choices.map(function (x) { return '<li><div class="txt"><b>' + sp(esc(x.text)) + '</b><div class="why">' + sp(esc(x.consequence)) + '</div></div></li>'; }).join('') + '</ul></details>' : '') +
      ((c.missions || []).length ? '<details><summary>' + t('Liste des missions principales') + ' (' + c.missions.length + ')</summary><ol class="missions">' +
        c.missions.map(function (m) { return '<li>' + sp(esc(typeof m === 'string' ? m : (m.title || m.name))) + '</li>'; }).join('') + '</ol>' +
        (c.missionCountNote ? '<p class="why" style="margin-top:12px">' + esc(c.missionCountNote) + '</p>' : '') + '</details>' : '') +
      ((c.optionalMissions || []).length ? '<details><summary>' + t('Missions optionnelles et tâches annexes') + ' (' + c.optionalMissions.length + ')</summary><ul class="missions">' +
        c.optionalMissions.map(function (m) { return '<li>' + sp(esc(m)) + '</li>'; }).join('') + '</ul></details>' : '') +
      (notes.length ? '<details><summary>' + t('Remarques générales (sauvegardes, argent, fins)') + '</summary><ul>' + notes.map(function (x) { return '<li class="why">' + linkify(x) + '</li>'; }).join('') + '</ul></details>' : '');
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
    if (!geo.land || !geo.land.length) { app.innerHTML = '<h1>' + t('Carte interactive') + '</h1><p class="empty">' + t('La carte est en préparation : elle arrive avec la prochaine mise à jour.') + '</p>'; return; }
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
    var svg = '<svg id="map" class="' + (T ? 'atlas' : '') + '" viewBox="0 0 1000 1000" tabindex="0" role="application" aria-label="' + t('Carte de Leonida. Flèches pour se déplacer, plus et moins pour zoomer. Une fois zoomé, Tab parcourt les points visibles et Entrée ouvre leur fiche. La liste des lieux sous les filtres donne accès à tous les points.') + '"><g id="vp">' +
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
      '<h1>' + t('Carte interactive') + '</h1>' +
      '<p class="lead">' + (T ? t('Atlas communautaire de Leonida, avec les rues et les bâtiments : zoomez jusqu’au niveau de la rue. Les points du guide sont placés par-dessus (contour en pointillé = position incertaine).') :
        t('Carte schématique dessinée pour ce guide : les positions sont approximatives (contour en pointillé = position incertaine).')) + ' ' + t('Molette ou pincement pour zoomer, glisser pour se déplacer. Au clavier : flèches, + et −, puis Tab et Entrée pour ouvrir un point.') + '</p>' +
      '<div class="map-wrap"><div class="map-box">' + svg +
      '<div class="map-ctl"><button data-zoom="1.5" aria-label="' + t('Zoomer') + '">+</button><button data-zoom="0.667" aria-label="' + t('Dézoomer') + '">−</button><button data-zoom="0" aria-label="' + t('Vue d’ensemble') + '">⌂</button></div>' +
      '<div class="map-hint">' + (T ? t('Fond : atlas communautaire, gtadb.org (CC BY 4.0)') : t('N ↑ · positions approximatives')) + '</div></div>' +
      '<div class="side"><div class="card"><h3>' + t('Filtres') + '</h3><div class="legend">' +
      kinds.map(function (k) {
        var c = cat(k), n = markers.filter(function (m) { return m.kind === k; }).length;
        return '<button class="pill' + (state.mapOff[k] ? '' : ' on') + '" data-kind="' + k + '" aria-pressed="' + !state.mapOff[k] + '"><span class="dot" style="background:' + c[1] + '"></span>' + c[0] + '<span class="n">' + n + '</span></button>';
      }).join('') + (LM.length ? '<button class="pill' + (state.mapOff.lm ? '' : ' on') + '" data-kind="lm" aria-pressed="' + !state.mapOff.lm + '"><span class="dot" style="background:#fff;border:2px solid #111"></span>' + t('Bâtiments et lieux nommés') + '<span class="n">' + LM.length + '</span></button>' : '') +
      '</div>' + (LM.length ? '<p class="why" id="lmhint" style="margin:8px 0 0;font-size:.82rem"></p>' : '') + '<div class="toolbar"><button class="linkbtn" data-all="1">' + t('Tout afficher') + '</button><button class="linkbtn" data-all="0">' + t('Tout masquer') + '</button></div></div>' +
      '<div class="card detail" id="detail" role="region" aria-live="polite" aria-label="' + t('Fiche du lieu sélectionné') + '"></div>' +
      '<div class="card"><input class="filter-input" id="mapq" type="search" placeholder="' + t('Filtrer les lieux…') + '" aria-label="' + t('Filtrer les lieux') + '"><ul class="plist" id="plist"></ul></div>' +
      '</div></div>' +
      (T ? '<p class="why" style="margin-top:10px">' + t('Fond de carte : <a href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">GTA VI Map Tiles — map.gtadb.org</a> et ses contributeurs, ainsi que leurs données de lieux nommés (GTA VI Landmarks Data), licence <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Atlas dessiné par la communauté, recadré pour ce guide : certains noms entre parenthèses sont ceux des lieux réels dont le jeu s’inspire.') + '</p>' : '') +
      (collectibles.length ? '<h2 class="section-title">' + t('Collectibles') + '</h2><div class="card table-wrap"><table><thead><tr><th>' + t('Type') + '</th><th>' + t('Nombre') + '</th><th>' + t('Récompense') + '</th><th>' + t('Sources') + '</th></tr></thead><tbody>' +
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
          im.setAttribute('href', ROOT + 'tiles/' + lv + '/' + key + '.jpg');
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
      if (lmHint) lmHint.textContent = state.mapOff.lm ? '' : show ? pl(vis.length, '{n} lieu nommé affiché dans cette zone.', '{n} lieux nommés affichés dans cette zone.') : t('Zoomez pour afficher les bâtiments et lieux nommés.');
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
      document.getElementById('detail').innerHTML = '<div class="meta" style="margin:0 0 6px"><span class="dot" style="background:#fff"></span>' + t('Lieu nommé') + (l[1] ? ' · ' + esc(l[1]) : '') + '</div>' +
        '<h3>' + esc(l[0]) + '</h3>' +
        (l[4] ? '<p>' + esc(tc('lieu', LMT[l[4] - 1])) + (l[7] ? ' · ' + t('on peut y entrer') : '') + '</p>' : (l[7] ? '<p>' + t('On peut y entrer.') + '</p>' : '')) +
        (l[5] ? '<p class="why"><b>' + t('Inspiré de :') + '</b> ' + esc(l[5]) + ' (' + t('lieu réel') + ')</p>' : '') +
        '<div class="meta">' + (l[6] ? '<span class="badge b-low">' + t('Non confirmé') + '</span>' : '') +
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
      if (!pl.innerHTML) pl.innerHTML = '<li class="why">' + t('Aucun lieu ne correspond.') + '</li>';
      else if (LM.length && q.length < 2) pl.innerHTML += '<li class="why">' + tf('Tapez un nom pour chercher aussi parmi les {n} bâtiments et lieux nommés.', { n: LM.length }) + '</li>';
      if (T) apply();
    }
    function select(id, center) {
      state.lmSel = null;
      var m = markers.filter(function (x) { return x.id === id; })[0];
      var box = document.getElementById('detail');
      state.mapSel = m ? id : null;
      mapEls.mks.forEach(function (g) { g.classList.toggle('sel', g.dataset.id === id); });
      [].forEach.call(document.querySelectorAll('#plist li'), function (li) { li.classList.toggle('sel', li.dataset.id === id); });
      if (!m) { box.innerHTML = '<p class="why">' + t('Cliquez sur un point de la carte ou sur un lieu de la liste pour voir sa fiche.') + '</p>'; return; }
      var c = cat(m.kind);
      box.innerHTML = '<div class="meta" style="margin:0 0 6px"><span class="dot" style="background:' + c[1] + '"></span>' + c[0] + (m.region ? ' · ' + esc(m.region) : '') + '</div>' +
        '<h3>' + esc(m.name) + '</h3>' +
        (m.desc ? '<p>' + esc(m.desc) + '</p>' : '') +
        (m.tip ? '<p class="why"><b>' + (m.kind === 'egg' ? t('Conditions :') : t('Conseil :')) + '</b> ' + esc(m.tip) + '</p>' : '') +
        (m.reward ? '<p class="why"><b>' + t('Récompense :') + '</b> ' + esc(m.reward) + '</p>' : '') +
        '<div class="meta">' + (m.status ? confBadge(m.status) : '') +
        (m.conf === 'low' ? '<span class="badge b-low">' + t('Position incertaine') + '</span>' : m.conf === 'medium' ? '<span class="badge b-mid">' + t('Position approximative') + '</span>' : '') +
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
  function eggCat(c) { return has(EGG_CATS, c) ? t(EGG_CATS[c]) : c || ''; }
  function renderEggs(sub) {
    var cats = [];
    if (sub && (sub === 'all' || eggs.some(function (e) { return e.category === sub; }))) state.eggCat = sub;
    eggs.forEach(function (e) { if (cats.indexOf(e.category) < 0) cats.push(e.category); });
    var order = Object.keys(EGG_CATS);
    cats.sort(function (a, b) { return (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99); });
    app.innerHTML =
      '<h1>' + t('Easter eggs et secrets') + '</h1>' +
      '<p class="lead">' + t('Tout ce que les joueurs ont trouvé jusqu’ici. Les trouvailles confirmées sont séparées des rumeurs : méfiez-vous des vidéos virales non recoupées.') + '</p>' +
      '<div class="pills stick" id="eggcats">' + pill('all', t('Tous'), eggs.length, state.eggCat) + cats.map(function (c) {
        return pill(c, eggCat(c), eggs.filter(function (e) { return e.category === c; }).length, state.eggCat);
      }).join('') + '</div>' +
      '<div class="toolbar"><div class="pills" id="eggstatus" style="margin:0">' +
      pill('all', t('Tout statut'), null, state.eggStatus) + pill('confirmed', t('Confirmés'), null, state.eggStatus) + pill('disputed', t('Discutés'), null, state.eggStatus) + pill('rumor', t('Rumeurs'), null, state.eggStatus) +
      '</div><input class="filter-input" id="eggq" type="search" placeholder="' + t('Filtrer…') + '" aria-label="' + t('Filtrer les easter eggs') + '" value="' + esc(state.eggQ) + '"></div>' +
      '<div id="egglist"></div>';
    function list() {
      var q = norm(state.eggQ);
      var l = eggs.filter(function (e) {
        return (state.eggCat === 'all' || e.category === state.eggCat) && (state.eggStatus === 'all' || e.status === state.eggStatus) &&
          (!q || norm([e.name, e.region, e.howToFind, e.conditions, e.reward].join(' ')).indexOf(q) >= 0);
      });
      var fold = state.eggCat === 'all' && !q && state.eggStatus === 'all';
      if (fold) {
        document.getElementById('egglist').innerHTML = cats.map(function (c, i) {
          var g = newFirst(l.filter(function (e) { return e.category === c; }));
          return group(eggCat(c), g.length, '<div class="grid c2">' + g.map(eggCard).join('') + '</div>', true, i === 0);
        }).join('');
        return;
      }
      document.getElementById('egglist').innerHTML = l.length ? '<div class="grid c2">' + newFirst(l).map(eggCard).join('') + '</div>' : '<p class="empty">' + t('Aucun résultat.') + '</p>';
    }
    function eggCard(e) {
        return '<article class="card egg"><h3>' + esc(e.name) + '</h3><div class="meta" style="margin:0">' + newBadge(e) + confBadge(e.status) +
          '<span class="badge b-mut">' + esc(eggCat(e.category)) + '</span></div><dl>' +
          (e.region ? '<dt>' + t('Zone') + '</dt><dd>' + esc(e.region) + '</dd>' : '') +
          (e.howToFind ? '<dt>' + t('Où') + '</dt><dd>' + esc(e.howToFind) + '</dd>' : '') +
          (e.conditions ? '<dt>' + t('Conditions') + '</dt><dd>' + esc(e.conditions) + '</dd>' : '') +
          (e.reward ? '<dt>' + t('Récompense') + '</dt><dd>' + esc(e.reward) + '</dd>' : '') + '</dl>' +
          '<div class="meta">' + (e._onMap ? '<a class="linkbtn" href="' + href('carte', e._id) + '">' + t('Voir sur la carte') + '</a>' : '') + srcLinks(e.sources) + report(e.name) + '</div></article>';
    }
    bindPills('eggcats', function (v) { state.eggCat = v; list(); toList('egglist'); });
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

  /* Bloc de liste : titre de section, ou bloc repliable (titre et nombre d'éléments) quand fold est vrai */
  function group(title, n, body, fold, open) {
    if (!fold) return '<h2 class="section-title">' + esc(title) + '</h2>' + body;
    return '<details class="grp"' + (open ? ' open' : '') + '><summary><h2>' + esc(title) + '</h2><span class="n">' + n + '</span></summary>' + body + '</details>';
  }
  /* Après un changement de filtre depuis une rangée collante : on revient au début de la liste si elle est passée au-dessus */
  function toList(id) {
    var el = document.getElementById(id); if (!el) return;
    var top = el.getBoundingClientRect().top;
    var h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--toph')) || 0;
    var sticky = app.querySelector('.pills.stick');
    if (sticky) h += sticky.offsetHeight;
    if (top < h) window.scrollTo({ top: window.scrollY + top - h - 8, behavior: 'instant' });
  }

  /* ---------- Astuces ---------- */
  var PLAT = { tiktok: 'TikTok', instagram: 'Instagram', facebook: 'Facebook', reddit: 'Reddit', youtube: 'YouTube', press: 'Presse', x: 'X' };
  function tipCard(tp) {
    var bad = tp.confidence === 'debunked';
    return '<article class="card tip' + (bad ? ' debunked' : '') + '"><h3>' + (bad ? '🚫 ' : '') + esc(tp.title || '') + '</h3><p>' + esc(tp.text) + '</p>' +
      (tp.why ? '<p class="why">' + esc(tp.why) + '</p>' : '') +
      '<div class="meta">' + newBadge(tp) + confBadge(tp.confidence) +
      String(tp.platform || '').split(/[|,\/]/).map(function (p) { p = p.trim().toLowerCase(); return PLAT[p] ? '<span class="badge b-mut">' + t(PLAT[p]) + '</span>' : ''; }).join('') +
      srcLinks(tp.sources) + report(tp.title || tp.text) + '</div></article>';
  }
  function renderTips(sub) {
    if (sub && (sub === 'all' || themes.some(function (th) { return th.id === sub; }))) state.tipTheme = sub;
    var online = tipsData.online;
    app.innerHTML =
      '<h1>' + t('Astuces et mécaniques cachées') + '</h1>' +
      '<p class="lead">' + t('Classées par thème, avec leur niveau de fiabilité. Le filtre « Intox » regroupe les fausses astuces virales à ne pas croire.') + '</p>' +
      '<div class="pills stick" id="tipthemes">' + pill('all', t('Toutes'), countTips(), state.tipTheme) + themes.map(function (th) {
        return pill(th.id, th.title, (th.tips || []).length, state.tipTheme);
      }).join('') + '</div>' +
      '<div class="toolbar"><div class="pills" id="tipconf" style="margin:0">' +
      pill('all', t('Toute fiabilité'), null, state.tipConf) + pill('ok', t('Vérifiées'), null, state.tipConf) + pill('mid', t('À confirmer'), null, state.tipConf) + pill('bad', t('Intox'), null, state.tipConf) +
      '</div><input class="filter-input" id="tipq" type="search" placeholder="' + t('Filtrer…') + '" aria-label="' + t('Filtrer les astuces') + '" value="' + esc(state.tipQ) + '"></div>' +
      '<div id="tiplist"></div>' +
      (cheats.length ? '<h2 class="section-title">' + t('Codes de triche') + '</h2>' + (tipsData.cheats_notes ? '<p class="note">' + esc(tipsData.cheats_notes) + '</p>' : '') + '<div class="card table-wrap"><table><thead><tr><th>' + t('Nom') + '</th><th>' + t('Code') + '</th><th>' + t('Effet') + '</th><th>' + t('Sources') + '</th></tr></thead><tbody>' +
        cheats.map(function (c) { return '<tr><td>' + esc(c.name) + '</td><td><code>' + esc(c.code) + '</code></td><td>' + esc(c.effect) + '</td><td>' + srcLinks(c.sources) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' : '') +
      (online && online.status ? '<h2 class="section-title">' + t('GTA Online') + '</h2><div class="card"><p>' + esc(online.status) + '</p><div class="meta">' + srcLinks(online.sources) + '</div></div>' : '');
    function list() {
      var q = norm(state.tipQ), html = '', n = 0;
      // « Toutes » sans filtre : un bloc repliable par thème, le premier ouvert ; avec un filtre, tout est déplié
      var fold = state.tipTheme === 'all' && !q && state.tipConf === 'all';
      themes.forEach(function (th) {
        if (state.tipTheme !== 'all' && th.id !== state.tipTheme) return;
        var l = (th.tips || []).filter(function (x) {
          return (state.tipConf === 'all' || confGroup(x.confidence) === state.tipConf) &&
            (!q || norm([x.title, x.text, x.why].join(' ')).indexOf(q) >= 0);
        });
        if (!l.length) return;
        l = newFirst(l);
        html += group(th.title, l.length, '<div class="grid c2">' + l.map(tipCard).join('') + '</div>', fold, n++ === 0);
      });
      document.getElementById('tiplist').innerHTML = html || '<p class="empty">' + t('Aucun résultat.') + '</p>';
    }
    bindPills('tipthemes', function (v) { state.tipTheme = v; list(); toList('tiplist'); });
    bindPills('tipconf', function (v) { state.tipConf = v; list(); });
    document.getElementById('tipq').addEventListener('input', function (e) { state.tipQ = e.target.value; list(); });
    list();
  }

  /* ---------- Manette ---------- */
  try { if (localStorage.getItem('leonida-pad') === 'xbox') state.pad = 'xbox'; } catch (e) { /* stockage indisponible */ }
  // Noms des touches PlayStation en français et en anglais (les données anglaises disent Cross, Circle, Square)
  var PSYM = { croix: ['✕', '#7aa7ff'], rond: ['○', '#ff7a8a'], 'carré': ['□', '#f0a6e0'], triangle: ['△', '#5fe0b0'] };
  PSYM.cross = PSYM.croix; PSYM.circle = PSYM.rond; PSYM.square = PSYM['carré'];
  var XSYM = { a: '#6bd66b', b: '#ff6b6b', x: '#5aa9ff', y: '#ffd166' };
  function keys(str) {
    if (!str) return '<span class="why">—</span>';
    return String(str).split(/(\s\+\s|\s(?:ou|puis|or|then)\s|\s\/\s|\s>\s|,\s)/).map(function (tok, i) {
      if (i % 2) return '<span class="ksep">' + esc(tok.trim()) + '</span>';
      var m = tok.match(/^(.*?)(\s*\(.*\))?$/), name = (m[1] || '').trim(), mod = m[2] || '';
      if (!name) return esc(tok);
      var low = name.toLowerCase(), ps = has(PSYM, low) ? PSYM[low] : null, style = '';
      if (ps) { name = ps[0] + ' ' + name; style = ' style="border-color:' + ps[1] + ';color:' + ps[1] + '"'; }
      else if (has(XSYM, low)) style = ' style="border-color:' + XSYM[low] + ';color:' + XSYM[low] + '"';
      return '<kbd' + style + '>' + esc(name) + '</kbd>' + (mod ? '<span class="kmod">' + esc(mod) + '</span>' : '');
    }).join('');
  }
  function countControls() { return ctlGroups.reduce(function (n, g) { return n + (g.controls || []).length; }, 0); }
  function renderControls(sub) {
    if (sub && (sub === 'all' || ctlGroups.some(function (g) { return g.id === sub; }))) state.ctlGroup = sub;
    if (!ctlGroups.length) { app.innerHTML = '<h1>' + t('Commandes et raccourcis manette') + '</h1><p class="empty">' + t('Cette page est en préparation : elle arrive avec la prochaine mise à jour.') + '</p>'; return; }
    app.innerHTML =
      '<h1>' + t('Commandes et raccourcis manette') + '</h1>' +
      '<p class="lead">' + esc(controls.intro || t('Toutes les commandes par situation, avec les raccourcis peu connus.')) + '</p>' +
      '<div class="toolbar"><div class="pills" id="pad" style="margin:0">' + pill('ps5', t('PS5 (DualSense)'), null, state.pad) + pill('xbox', t('Xbox'), null, state.pad) + '</div>' +
      '<label class="chk"><input type="checkbox" id="ctlhidden"' + (state.ctlHidden ? ' checked' : '') + '> ' + t('Raccourcis peu connus seulement') + '</label>' +
      '<input class="filter-input" id="ctlq" type="search" placeholder="' + t('Filtrer une action…') + '" aria-label="' + t('Filtrer les commandes') + '" value="' + esc(state.ctlQ) + '"></div>' +
      '<div class="pills" id="ctlgroups">' + pill('all', t('Tout'), countControls(), state.ctlGroup) + ctlGroups.map(function (g) {
        return pill(g.id, g.title, (g.controls || []).length, state.ctlGroup);
      }).join('') + '</div>' +
      '<div id="ctllist"></div>' +
      ((controls.schemes || []).length ? '<h2 class="section-title">' + t('Schémas de commandes') + '</h2><div class="grid c2">' + controls.schemes.map(function (s) {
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
        html += '<h2 class="section-title">' + esc(g.title) + '</h2><div class="card table-wrap"><table class="ctl"><thead><tr><th>' + t('Action') + '</th><th>' +
          t(state.pad === 'ps5' ? 'PS5' : 'Xbox') + '</th><th>' + t('Précisions') + '</th></tr></thead><tbody>' + l.map(function (c) {
            return '<tr><td><b>' + esc(c.action) + '</b>' + (c.hidden ? ' <span class="badge b-info">' + t('Peu connu') + '</span>' : '') + '</td><td class="keys">' + keys(c[state.pad]) + '</td><td class="why">' +
              esc(c.note || '') + '<div class="meta" style="margin-top:4px">' + (c.confidence && c.confidence !== 'high' ? confBadge(c.confidence) : '') + srcLinks(c.sources) + report(c.action) + '</div></td></tr>';
          }).join('') + '</tbody></table></div>';
      });
      document.getElementById('ctllist').innerHTML = html || '<p class="empty">' + t('Aucun résultat.') + '</p>';
    }
    bindPills('pad', function (v) { state.pad = v; try { localStorage.setItem('leonida-pad', v); } catch (e) { /* stockage indisponible */ } list(); });
    bindPills('ctlgroups', function (v) { state.ctlGroup = v; list(); });
    document.getElementById('ctlhidden').addEventListener('change', function (e) { e.stopPropagation(); state.ctlHidden = e.target.checked; list(); });
    document.getElementById('ctlq').addEventListener('input', function (e) { state.ctlQ = e.target.value; list(); });
    list();
  }

  /* ---------- Véhicules et armes ---------- */
  // Prix en dollars du jeu : « 100 000 $ » en français, « $100,000 » en anglais
  function money(n) { return !num(n) ? null : LANG === 'en' ? '$' + n.toLocaleString('en-US') : n.toLocaleString('fr-FR') + ' $'; }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function row(k, v) { return v || v === 0 ? '<dt>' + k + '</dt><dd>' + esc(v) + '</dd>' : ''; }
  function yesNo(v) { return v === true ? t('oui') : v === false ? t('non') : null; }
  function factsBlock(facts, title) {
    return (facts || []).length ? '<details><summary>' + t(title || 'À savoir') + ' (' + facts.length + ')</summary><div class="grid c2" style="margin-top:12px">' + facts.map(function (f) {
      return '<div class="card"><h3>' + esc(f.title) + '</h3><p class="why">' + esc(f.text) + '</p><div class="meta">' + srcLinks(f.sources) + '</div></div>';
    }).join('') + '</div></details>' : '';
  }
  // capture officielle de Rockstar pour quelques « ★ À retenir », sinon silhouette dessinée selon le type (js/art.js)
  function art(kind, x) { return window.GTA6_ART ? window.GTA6_ART[kind](x, ROOT, LANG) : ''; }
  function vehicleCard(v) {
    return '<article class="card egg">' + art('vehicle', v) + '<h3>' + esc(v.name) + (v.brand ? ' <small class="why">' + esc(v.brand) + '</small>' : '') + '</h3><div class="meta" style="margin:0">' +
      (v.highlight ? '<span class="badge b-ok">★ ' + esc(v.highlight) + '</span>' : '') + '<span class="badge b-mut">' + esc(cap(v['class'])) + '</span>' + confBadge(v.confidence === 'high' ? null : v.confidence) + '</div><dl>' +
      row(t('Immatriculation'), money(v.price)) + row(t('Vitesse max'), num(v.topSpeedKmh) ? Math.round(v.topSpeedKmh) + ' km/h' : null) + row(t('Places'), v.seats) +
      row(t('Obtention'), v.howToGet) + row(t('Inspiré de'), v.inspiration) + row(t('Tuning'), yesNo(v.customizable)) + row(t('Garage'), yesNo(v.storable)) + '</dl>' +
      (v.note ? '<p class="why" style="margin-top:8px">' + esc(v.note) + '</p>' : '') + '<div class="meta">' + srcLinks(v.sources) + report(v.name) + '</div></article>';
  }
  function weaponCard(w) {
    var st = w.stats || {}, parts = [];
    if (st.damage) parts.push(t('dégâts') + ' ' + st.damage);
    if (st.fireRate) parts.push(t('cadence') + ' ' + st.fireRate);
    if (st.accuracy) parts.push(t('précision') + ' ' + st.accuracy);
    if (st.range) parts.push(t('portée') + ' ' + st.range);
    if (num(st.magazine)) parts.push(t('chargeur') + ' ' + st.magazine);
    return '<article class="card egg">' + art('weapon', w) + '<h3>' + esc(w.name) + '</h3><div class="meta" style="margin:0">' +
      (w.highlight ? '<span class="badge b-ok">★ ' + esc(w.highlight) + '</span>' : '') + (w.unique ? '<span class="badge b-info">' + t('Unique') + '</span>' : '') +
      '<span class="badge b-mut">' + esc(cap(w.category)) + '</span>' + confBadge(w.confidence === 'high' ? null : w.confidence) + '</div><dl>' +
      row(t('Prix'), money(w.price)) + row(t('Où acheter'), w.whereToBuy) + row(t('Déblocage'), w.unlock) + row(t('Gratuit'), w.freeLocation) + row(t('Munitions'), w.ammo) +
      row(t('Stats'), parts.join(' · ')) + row(t('Accessoires'), (w.attachments || []).join(', ')) + row(t('Inspiré de'), w.inspiration) + '</dl>' +
      (w.note ? '<p class="why" style="margin-top:8px">' + esc(w.note) + '</p>' : '') + '<div class="meta">' + srcLinks(w.sources) + report(w.name) + '</div></article>';
  }
  /* Tier list : classement du guide (consensus des classements publiés, data tierList) et classement personnel.
     Le classement personnel est rangé dans les cases cochées (clé tl-<id>-<rang>) : il suit donc l'export et la synchronisation du compte. */
  var TIERS = [['S', '#ff5d8f'], ['A', '#ffb454'], ['B', '#ffd166'], ['C', '#7bd88f'], ['D', '#7aa2ff']];
  function tlId(x) { return 'tl-' + hash(x._k || x.name); }
  function myTier(x) {
    var id = tlId(x);
    for (var i = 0; i < TIERS.length; i++) if (checks[id + '-' + TIERS[i][0]]) return TIERS[i][0];
    return null;
  }
  // un rang égal à celui du guide n'est pas retenu : seul ce qui diffère du guide est enregistré
  function setMyTier(x, tier, guide) {
    var id = tlId(x), cur = myTier(x);
    if (cur) delete checks[id + '-' + cur];
    setCheck(id + '-' + tier, tier !== guide);
  }
  function tierEntries(isV) {
    var tl = (isV ? vehData : wpnData).tierList || {}, items = isV ? vehicles : weapons, byName = {};
    items.forEach(function (x) { byName[x.name] = x; });
    return (tl.entries || []).filter(function (e) { return has(byName, e.name); }).map(function (e) {
      return { e: e, x: byName[e.name] };
    });
  }
  function renderTierList(isV) {
    var tl = (isV ? vehData : wpnData).tierList || {}, list = tierEntries(isV), mine = state.tlMine;
    if (!list.length) return '<p class="empty">' + t('La tier list arrive avec la prochaine mise à jour.') + '</p>';
    var moved = list.filter(function (r) { return myTier(r.x); }).length;
    var html = '<p class="note">' + esc(tl.criteria || '') + ' ' + t(mine
      ? 'Touchez une fiche puis un rang pour la déplacer ; votre classement est enregistré avec votre avancement.'
      : 'Classement établi à partir des classements publiés par la presse et les sites de guides, avec leurs sources. Touchez une fiche pour voir pourquoi.') + '</p>' +
      '<div class="toolbar"><div class="pills" id="tlmode" style="margin:0">' + pill('guide', t('Classement du guide'), null, mine ? 'mine' : 'guide') +
      pill('mine', t('Mon classement'), moved || null, mine ? 'mine' : 'guide') + '</div>' +
      (mine && moved ? '<button type="button" class="btn" id="tlreset">' + t('Revenir au classement du guide') + '</button>' : '') + '</div><div class="tiers" id="tierlist">';
    TIERS.forEach(function (T) {
      var rows = list.filter(function (r) { return (mine && myTier(r.x) || r.e.tier) === T[0]; });
      html += '<section class="tier" style="--tc:' + T[1] + '"><div class="tlab" aria-label="' + tf('Rang {t}', { t: T[0] }) + '">' + T[0] + '</div><div class="titems">' +
        (rows.length ? rows.map(function (r) {
          var x = r.x, e = r.e, my = myTier(x), pic = art(isV ? 'vehicle' : 'weapon', x);
          return '<details class="tli"><summary>' + pic + '<span class="tn">' + esc(x.name) + '<small>' + esc(cap(x[isV ? 'class' : 'category'])) + '</small></span>' +
            (mine && my && my !== e.tier ? '<span class="badge b-mut" title="' + esc(t('Rang du guide')) + '">' + esc(e.tier) + '</span>' : '') + '</summary>' +
            '<div class="tlbody"><p class="why">' + esc(e.why || '') + '</p>' +
            (mine ? '<div class="tlmove" role="group" aria-label="' + esc(tf('Classer {n}', { n: x.name })) + '">' + TIERS.map(function (U) {
              var on = (my || e.tier) === U[0];
              return '<button type="button" class="pill' + (on ? ' on' : '') + '" data-tl="' + esc(x.name) + '" data-tier="' + U[0] + '" aria-pressed="' + on + '">' + U[0] + '</button>';
            }).join('') + '</div>' : '') +
            '<div class="meta">' + confBadge(e.confidence === 'high' ? null : e.confidence) + srcLinks(e.sources) + report(x.name) +
            (pic.indexOf('photo') >= 0 ? '<small class="why">© Rockstar Games</small>' : '') + '</div></div></details>';
        }).join('') : '<span class="why tempty">—</span>') + '</div></section>';
    });
    return html + '</div>';
  }
  function bindTierList(isV, redraw) {
    bindPills('tlmode', function (v) { state.tlMine = v === 'mine'; redraw(); });
    var reset = document.getElementById('tlreset');
    if (reset) reset.addEventListener('click', function () {
      if (!confirm(t('Effacer votre classement et revenir à celui du guide ?'))) return;
      tierEntries(isV).forEach(function (r) { var m = myTier(r.x); if (m) delete checks[tlId(r.x) + '-' + m]; });
      setCheck('tl-reset', false); // enregistre et prévient la synchronisation
      redraw();
    });
    document.getElementById('tierlist').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-tl]');
      if (!b) return;
      var r = tierEntries(isV).filter(function (q) { return q.x.name === b.dataset.tl; })[0];
      if (!r) return;
      setMyTier(r.x, b.dataset.tier, r.e.tier);
      var y = window.scrollY;
      redraw();
      window.scrollTo(0, y);
      var open = document.querySelector('[data-tl="' + CSS.escape(b.dataset.tl) + '"][data-tier="' + b.dataset.tier + '"]');
      if (open) { open.closest('details').open = true; open.focus({ preventScroll: true }); }
    });
  }
  function renderArsenal(sub) {
    if (sub === 'vehicules-tiers' || sub === 'armes-tiers') { sub = sub.split('-')[0]; state.arsMode = 'tier'; }
    else if (sub === 'vehicules' || sub === 'armes') state.arsMode = 'cards';
    if (sub === 'vehicules' || sub === 'armes') { if (state.arsView !== sub) state.arsCat = 'all'; state.arsView = sub; }
    if (!vehicles.length && weapons.length) state.arsView = 'armes';
    var isV = state.arsView === 'vehicules';
    var items = isV ? vehicles : weapons, key = isV ? 'class' : 'category', data = isV ? vehData : wpnData;
    var hasTiers = tierEntries(isV).length > 0, isTier = state.arsMode === 'tier' && hasTiers, tierSuffix = isTier ? '-tiers' : '';
    var cats = [];
    items.forEach(function (x) { if (x[key] && cats.indexOf(x[key]) < 0) cats.push(x[key]); });
    if (!vehicles.length && !weapons.length) { app.innerHTML = '<h1>' + t('Véhicules et armes') + '</h1><p class="empty">' + t('Cette page est en préparation : elle arrive avec la prochaine mise à jour.') + '</p>'; return; }
    app.innerHTML =
      '<h1>' + t('Véhicules et armes') + '</h1>' +
      '<p class="lead">' + esc(data.intro || t('Comment obtenir chaque véhicule et chaque arme, à quel prix, et lesquels valent le détour.')) + '</p>' +
      '<div class="pills" role="tablist">' +
      '<button class="pill' + (isV ? ' on' : '') + '" role="tab" aria-selected="' + isV + '" data-go="' + href('arsenal', 'vehicules' + tierSuffix) + '">' + t('Véhicules') + '<span class="n">' + vehicles.length + '</span></button>' +
      '<button class="pill' + (!isV ? ' on' : '') + '" role="tab" aria-selected="' + !isV + '" data-go="' + href('arsenal', 'armes' + tierSuffix) + '">' + t('Armes') + '<span class="n">' + weapons.length + '</span></button>' +
      '</div>' + (hasTiers ? '<div class="pills arsmode">' +
        '<button class="pill' + (!isTier ? ' on' : '') + '" data-go="' + href('arsenal', state.arsView) + '" aria-pressed="' + !isTier + '">' + t('Fiches') + '</button>' +
        '<button class="pill' + (isTier ? ' on' : '') + '" data-go="' + href('arsenal', state.arsView + '-tiers') + '" aria-pressed="' + isTier + '">🏆 ' + t('Tier list') + '</button></div>' : '') +
      (isTier ? renderTierList(isV) : factsBlock(data.facts) +
      '<div class="pills" id="arscats">' + pill('all', t(isV ? 'Tous' : 'Toutes'), items.length, state.arsCat) + pill('top', t('★ À retenir'), items.filter(function (x) { return x.highlight; }).length, state.arsCat) +
      (!isV ? pill('std', t('Armes standard'), items.filter(function (x) { return !x.unique; }).length, state.arsCat) + pill('uniq', t('Variantes uniques'), items.filter(function (x) { return x.unique; }).length, state.arsCat) : '') +
      cats.map(function (c) { return pill(c, cap(c), items.filter(function (x) { return x[key] === c; }).length, state.arsCat); }).join('') + '</div>' +
      '<div class="toolbar"><input class="filter-input" id="arsq" type="search" placeholder="' + t('Filtrer…') + '" aria-label="' + t('Filtrer') + '" value="' + esc(state.arsQ) + '">' +
      '<label class="chk">' + t('Trier par') + ' <select id="arssort" class="filter-input" style="width:auto"><option value="name">' + t('nom') + '</option><option value="price">' + t(isV ? 'coût croissant' : 'prix croissant') + '</option><option value="priceD">' + t(isV ? 'coût décroissant' : 'prix décroissant') + '</option>' +
      (isV && vehicles.some(function (x) { return num(x.topSpeedKmh); }) ? '<option value="speed">' + t('vitesse max') + '</option>' : '') + '</select></label><small class="why" id="arscount" role="status"></small></div>' +
      '<div class="grid c3" id="arslist"></div>' +
      (!isV && gear.length ? '<h2 class="section-title">' + t('Équipement') + '</h2><div class="card table-wrap"><table><thead><tr><th>' + t('Objet') + '</th><th>' + t('Type') + '</th><th>' + t('Prix') + '</th><th>' + t('Où') + '</th><th>' + t('À savoir') + '</th></tr></thead><tbody>' +
        gear.map(function (g) {
          return '<tr><td><b>' + esc(g.name) + '</b></td><td>' + esc(cap(g.type)) + '</td><td>' + esc(money(g.price) || '—') + '</td><td>' + esc(g.where || '—') + '</td><td class="why">' + esc(g.note || '') + '<div class="meta" style="margin-top:4px">' + srcLinks(g.sources) + '</div></td></tr>';
        }).join('') + '</tbody></table></div>' : ''));
    if (isTier) { if (hasTiers) bindTierList(isV, function () { renderArsenal(); }); return; }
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
      document.getElementById('arscount').textContent = pl(l.length, '{n} résultat', '{n} résultats');
      document.getElementById('arslist').innerHTML = l.length ? l.map(isV ? vehicleCard : weaponCard).join('') : '<p class="empty">' + t('Aucun résultat.') + '</p>';
    }
    bindPills('arscats', function (v) { state.arsCat = v; list(); });
    document.getElementById('arsq').addEventListener('input', function (e) { state.arsQ = e.target.value; list(); });
    sel.addEventListener('change', function (e) { e.stopPropagation(); state.arsSort = sel.value; list(); });
    list();
  }

  /* ---------- Trophées ---------- */
  var GRADES = { platine: ['Platine', '#b9d6f2'], or: ['Or', '#ffd166'], argent: ['Argent', '#cfd8e3'], bronze: ['Bronze', '#d99a6c'] };
  var GRADE_FR = { platinum: 'platine', gold: 'or', silver: 'argent' }; // au cas où les données anglaises nomment les rangs en anglais
  function gradeOf(x) { return has(GRADE_FR, x.grade) ? GRADE_FR[x.grade] : x.grade; }
  function gradeInfo(x) { var g = gradeOf(x); return has(GRADES, g) ? [tc('grade', GRADES[g][0]), GRADES[g][1]] : ['', '#cbd5e1']; }
  // _k : nom français d'origine dans les données anglaises, pour que la case cochée soit la même dans les deux langues
  function troId(x) { return 't-' + hash(x._k || x.name); }
  // le nom français d'un trophée ne s'affiche que sur le site français (il reste cherchable partout)
  function troNameFr(x) { return LANG === 'fr' && x.nameFr && x.nameFr !== x.name ? x.nameFr : ''; }
  function renderTrophies() {
    if (!trophies.length) { app.innerHTML = '<h1>' + t('Trophées') + '</h1><p class="empty">' + t('Cette page est en préparation : elle arrive avec la prochaine mise à jour.') + '</p>'; return; }
    var ids = trophies.map(troId), xb = troData.xbox || {};
    var grades = ['platine', 'or', 'argent', 'bronze'].filter(function (g) { return trophies.some(function (x) { return gradeOf(x) === g; }); });
    app.innerHTML =
      '<h1>' + t('Trophées') + '</h1>' +
      '<p class="lead">' + esc(troData.intro || t('La liste des trophées, comment les obtenir et lesquels peuvent être manqués. Cochez ceux que vous avez déjà.')) + '</p>' + saveBanner() +
      '<p class="note">' + t(acctOn() ? 'L’avancement est enregistré dans ce navigateur, et sur votre compte si vous êtes connecté. Les conditions des trophées d’histoire sont décrites sans dévoiler l’intrigue.' : 'L’avancement est enregistré dans ce navigateur uniquement. Les conditions des trophées d’histoire sont décrites sans dévoiler l’intrigue.') +
      (xb.count ? ' ' + tf('Sur Xbox : {n} succès', { n: esc(xb.count) }) + (xb.gamerscore ? ' ' + tf('pour {g} G', { g: esc(xb.gamerscore) }) : '') + '.' + (xb.note ? ' ' + esc(xb.note) : '') : '') + '</p>' +
      factsBlock(troData.roadmap, 'Feuille de route du platine') +
      '<div class="toolbar">' + progress(ids) + '</div>' +
      '<div class="pills" id="trogrades">' + pill('all', t('Tous'), trophies.length, state.troGrade) + grades.map(function (g) {
        return pill(g, tc('grade', GRADES[g][0]), trophies.filter(function (x) { return gradeOf(x) === g; }).length, state.troGrade);
      }).join('') + '</div>' +
      '<div class="toolbar"><div class="pills" id="trofilter" style="margin:0">' + pill('all', t('Tout'), null, state.troFilter) + pill('todo', t('Restants'), null, state.troFilter) +
      pill('missable', t('Manquables'), trophies.filter(function (x) { return x.missable; }).length, state.troFilter) +
      pill('hidden', t('Cachés'), trophies.filter(function (x) { return x.hidden; }).length, state.troFilter) + '</div>' +
      '<input class="filter-input" id="troq" type="search" placeholder="' + t('Filtrer…') + '" aria-label="' + t('Filtrer les trophées') + '" value="' + esc(state.troQ) + '">' + spoilToggle() + '<small class="why" id="trocount" role="status"></small></div>' +
      '<ul class="checklist card" id="trolist"></ul>';
    function list() {
      var q = norm(state.troQ);
      var l = trophies.filter(function (x) {
        var f = state.troFilter;
        return (state.troGrade === 'all' || gradeOf(x) === state.troGrade) &&
          (f === 'all' || (f === 'todo' ? !checks[troId(x)] : f === 'missable' ? x.missable : x.hidden)) &&
          (!q || norm([x.name, x.nameFr, x.condition, x.tip, x.category].join(' ')).indexOf(q) >= 0);
      });
      document.getElementById('trocount').textContent = pl(l.length, '{n} trophée', '{n} trophées');
      document.getElementById('trolist').innerHTML = l.length ? l.map(function (x) {
        var id = troId(x), g = gradeInfo(x);
        return '<li class="' + (checks[id] ? 'done' : '') + '"><input type="checkbox" data-check="' + id + '"' + (checks[id] ? ' checked' : '') + ' aria-label="' + t('Obtenu :') + ' ' + esc(x.name) + '">' +
          '<div class="txt"><b>' + (x.hidden ? sp(esc(x.name)) : esc(x.name)) + '</b>' + (troNameFr(x) ? ' <span class="why">· ' + (x.hidden ? sp(esc(troNameFr(x))) : esc(troNameFr(x))) + '</span>' : '') +
          '<div class="meta" style="margin:4px 0 6px"><span class="badge" style="color:' + g[1] + '">' + g[0] + '</span>' +
          (num(x.gamerscore) ? '<span class="badge b-mut">' + x.gamerscore + ' G</span>' : '') +
          (x.missable ? '<span class="badge b-bad">' + t('Manquable') + '</span>' : '') + (x.hidden ? '<span class="badge b-info">' + t('Caché') + '</span>' : '') +
          (x.chapter ? '<a class="badge b-mut" href="' + href('chapitres', esc(x.chapter)) + '">' + tf('Chapitre {n}', { n: esc(x.chapter) }) + '</a>' : '') +
          (x.category ? '<span class="badge b-mut">' + esc(cap(x.category)) + '</span>' : '') +
          (num(x.rarityPct) ? '<span class="badge b-mut">' + tf('{p} des joueurs', { p: pct(x.rarityPct) }) + '</span>' : '') +
          confBadge(x.confidence === 'high' ? null : x.confidence) + '</div>' +
          '<div>' + (x.hidden ? sp(esc(x.condition)) : esc(x.condition)) + '</div>' +
          (x.tip ? '<div class="why"><b>' + t('Conseil :') + '</b> ' + esc(x.tip) + '</div>' : '') +
          (x.missable && x.missableWhy ? '<div class="why"><b>' + t('Manquable :') + '</b> ' + esc(x.missableWhy) + '</div>' : '') +
          (x.difficulty ? '<div class="why"><b>' + t('Difficulté :') + '</b> ' + esc(x.difficulty) + '</div>' : '') +
          '<div class="meta">' + srcLinks(x.sources) + report(x.name) + '</div></div></li>';
      }).join('') : '<li class="why">' + t('Aucun trophée ne correspond.') + '</li>';
    }
    bindPills('trogrades', function (v) { state.troGrade = v; list(); });
    bindPills('trofilter', function (v) { state.troFilter = v; list(); });
    document.getElementById('troq').addEventListener('input', function (e) { state.troQ = e.target.value; list(); });
    list();
  }

  /* ---------- Mentions légales ---------- */
  function renderLegal() {
    var mail = CFG.feedbackEmail || '';
    var mailLink = mail ? '<a href="mailto:' + esc(mail) + '">' + esc(mail) + '</a>' : t('l’adresse de contact indiquée en bas de page');
    function link(u, label) { return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + label + '</a>'; }
    function p(html) { return '<p>' + html + '</p>'; }
    function sec(title, body) { return '<section class="card legal"><h2>' + t(title) + '</h2>' + body + '</section>'; }
    app.innerHTML =
      '<h1>' + t('Mentions légales et confidentialité') + '</h1>' +
      '<p class="lead">' + t('Qui édite ce site, qui l’héberge, et ce qu’il fait de vos données.') + '</p>' +
      '<div class="grid">' +
      sec('Éditeur du site',
        p(t('Leonida Guide est un site personnel, édité à titre non professionnel par un particulier. Comme la loi pour la confiance dans l’économie numérique (loi n° 2004-575 du 21 juin 2004) le permet aux particuliers, l’éditeur ne publie pas son identité ; elle est connue de l’hébergeur.')) +
        p(t('Contact :') + ' ' + mailLink)) +
      sec('Hébergeur',
        p(t('Le site est hébergé par GitHub Pages, un service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.') + ' ' + link('https://github.com', 'github.com'))) +
      sec('Propriété intellectuelle',
        p(t('Grand Theft Auto, GTA, Rockstar Games et les noms, lieux et personnages du jeu sont des marques et des œuvres de Take-Two Interactive Software et de Rockstar Games. Ce site est un guide de fans non officiel : il n’est ni affilié à ces sociétés, ni approuvé par elles. Les rares images du jeu affichées (quelques véhicules et armes) sont des captures officielles que Rockstar Games publie sur sa page Médias pour être partagées ; elles restent sa propriété. Les autres illustrations sont des silhouettes dessinées pour ce site.')) +
        p(t('Les textes du guide sont rédigés pour ce site à partir des sources citées sur chaque fiche et dans l’onglet Sources.') + ' <a href="' + href('sources') + '">' + t('Sources') + '</a>') +
        p(t('Le fond de la carte et les lieux nommés viennent du projet communautaire gtadb.org, sous licence Creative Commons Attribution 4.0.') + ' ' + link('https://map.gtadb.org', 'map.gtadb.org') + ' · ' + link('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0'))) +
      sec('Exactitude des informations',
        p(t('Les informations viennent de guides et de publications de joueurs, pas de l’éditeur du jeu. Elles peuvent être incomplètes, dépassées par une mise à jour du jeu ou fausses ; chaque fiche indique son niveau de fiabilité. Le site ne peut pas être tenu responsable d’une erreur, ni du contenu des sites vers lesquels il renvoie.'))) +
      sec('Vos données',
        p(counterOn() ? t('Le site ne demande aucun compte, ne dépose aucun cookie et n’affiche aucune publicité.') : t('Le site ne demande aucun compte, ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience ni de publicité.')) +
        (counterOn() ? p(t('Les visites sont comptées avec GoatCounter, un outil libre et sans cookie. Pour chaque page vue, il reçoit la page consultée, son titre et le nom du site d’où vous venez. Il ne stocke rien sur votre appareil, ne conserve pas votre adresse IP et ne vous suit pas d’un site à l’autre. Aucune visite n’est comptée si votre navigateur envoie le signal « Ne pas me pister ».') + ' ' + link('https://www.goatcounter.com/help/privacy', 'goatcounter.com')) : '') +
        (acctOn() ? p(t('Si vous créez un compte, votre adresse e-mail et la liste de vos cases cochées sont enregistrées chez Supabase, le service qui gère la connexion et la synchronisation, sur des serveurs situés en Europe. Le code de connexion vous est envoyé par e-mail via Gmail (Google). Ces données ne servent qu’à vous reconnaître et à retrouver votre avancement ; elles ne sont ni vendues ni utilisées pour vous écrire à d’autres fins. Elles sont conservées tant que votre compte existe : le bouton « Supprimer mon compte », en bas de page, les efface immédiatement. Une fois connecté, votre session est mémorisée dans votre navigateur, sans cookie.') + ' ' + link('https://supabase.com/privacy', 'supabase.com')) : '') +
        p(t(acctOn() ? 'Sans compte, votre avancement (cases cochées, manette choisie) est enregistré uniquement dans votre navigateur. Il n’est alors jamais envoyé à un serveur ; vous pouvez l’exporter en bas de page, ou l’effacer en supprimant les données du site dans votre navigateur.' : 'Votre avancement (cases cochées, manette choisie) est enregistré uniquement dans votre navigateur. Il n’est jamais envoyé à un serveur ; vous pouvez l’exporter en bas de page, ou l’effacer en supprimant les données du site dans votre navigateur.')) +
        p(t('Comme tout hébergeur, GitHub peut enregistrer des données techniques de connexion, dont l’adresse IP, pour faire fonctionner et sécuriser le service. L’éditeur du site n’y a pas accès.')) +
        (donate() ? p(tf('Les dons sont facultatifs, sans contrepartie, et servent à couvrir les frais du site. Ils passent par {p} : le site ne reçoit et ne conserve aucune donnée de paiement.', { p: esc(donate().name) })) : '') +
        p(t('Si vous écrivez à l’adresse de contact, votre adresse e-mail et votre message ne servent qu’à vous répondre.')) +
        p(t('Vous pouvez demander à tout moment l’accès à vos données, leur correction ou leur suppression en écrivant à l’adresse de contact, et saisir la CNIL si vous estimez que vos droits ne sont pas respectés.'))) +
      sec('Signaler un problème',
        p(t('Une erreur, un contenu qui vous appartient ou qui ne devrait pas figurer ici ? Écrivez à cette adresse, la correction ou le retrait sera fait rapidement :') + ' ' + mailLink)) +
      '</div>' +
      (buildDate() ? '<p class="why" style="margin-top:14px">' + tf('Page mise à jour le {d}.', { d: buildDate() }) + '</p>' : '');
  }

  /* ---------- Mises à jour du jeu ---------- */
  // data/src/updates.json : la plus récente en premier ; chaque mise à jour a ses groupes de changements,
  // ce qu'elle change dans ce guide, les problèmes encore connus et ses sources
  function updId(u) { return 'v' + String(u.version || u.date || '').replace(/[^\w]+/g, '-'); }
  function updHead(u) {
    return '<span class="badge b-info">' + esc(u.version ? tf('Version {v}', { v: u.version }) : t('Mise à jour')) + '</span>' +
      (u.date ? '<span class="badge b-mut">' + esc(fmtDate(u.date)) + '</span>' : '') +
      (u.platforms ? '<span class="badge b-mut">' + esc(u.platforms) + '</span>' : '') +
      (u.size ? '<span class="badge b-mut">' + esc(u.size) + '</span>' : '');
  }
  function updBody(u) {
    function list(title, items, cls) {   // title : déjà traduit (texte des données ou t(…))
      return (items || []).length ? '<h3 class="updh">' + esc(title) + '</h3><ul class="updl' + (cls ? ' ' + cls : '') + '">' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '';
    }
    return (u.summary ? '<p class="lead" style="margin:10px 0 4px">' + esc(u.summary) + '</p>' : '') +
      ((u.guide || []).length ? '<div class="card do updguide"><h3>' + t('Ce que ça change pour vous') + '</h3><ul>' + u.guide.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '') +
      (u.groups || []).map(function (g) { return list(g.title, g.items); }).join('') +
      list(t('Problèmes encore connus'), u.known, 'known') +
      '<div class="meta">' + confBadge(u.confidence) + srcLinks(u.sources) + '</div>';
  }
  function renderUpdates(sub) {
    if (!updates.length) { app.innerHTML = '<h1>' + t('Mises à jour') + '</h1><p class="empty">' + t('Cette page est en préparation : elle arrive avec la prochaine mise à jour.') + '</p>'; return; }
    var last = updates[0], old = updates.slice(1);
    app.innerHTML =
      '<h1>' + t('Mises à jour du jeu') + '</h1>' +
      (updData.intro ? '<p class="lead">' + esc(updData.intro) + '</p>' : '') +
      (updData.next ? '<p class="note">' + esc(updData.next.text) + ' ' + srcLinks(updData.next.sources) + '</p>' : '') +
      '<h2 class="section-title">' + t('Dernière mise à jour') + '</h2>' +
      '<article class="card upd" id="' + updId(last) + '"><h2 class="updt">' + esc(last.title || '') + '</h2><div class="meta" style="margin-top:6px">' + updHead(last) + '</div>' + updBody(last) + '</article>' +
      (old.length ? '<h2 class="section-title">' + t('Historique') + '</h2>' + old.map(function (u) {
        return '<details class="upd" id="' + updId(u) + '"' + (sub && sub === updId(u) ? ' open' : '') + '><summary>' + esc(u.title || '') + ' <span class="meta" style="display:inline-flex;margin:0 0 0 6px">' + updHead(u) + '</span></summary>' + updBody(u) + '</details>';
      }).join('') : '');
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
    themes.forEach(function (th) { (th.tips || []).forEach(function (x) { add(x.sources); }); });
    cheats.forEach(function (p) { add(p.sources); });
    ctlGroups.forEach(function (g) { (g.controls || []).forEach(function (c) { add(c.sources); }); });
    vehicles.concat(weapons, gear, vehData.facts || [], wpnData.facts || [], trophies, troData.roadmap || []).forEach(function (x) { add(x.sources); });
    if (tipsData.online) add(tipsData.online.sources);
    updates.forEach(function (u) { add(u.sources); });
    var names = Object.keys(hosts).sort();
    app.innerHTML =
      '<h1>' + t('Sources') + '</h1>' +
      '<p class="lead">' + tf('Ce guide reformule et recoupe les informations de {n} sites et comptes. Chaque fiche renvoie vers ses sources ; voici la liste complète.', { n: names.length }) + '</p>' +
      '<p class="note">' + t('TikTok, Instagram et Facebook ne sont pas consultables librement sans compte : les astuces venant de ces réseaux ont été retrouvées par la recherche web ou par les articles qui les relaient, et sont marquées « viral » tant qu’elles ne sont pas recoupées.') + '</p>' +
      (T ? '<p class="note">' + t('Fond de la carte interactive : « GTA VI Map Tiles (CC BY 4.0) — <a href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">map.gtadb.org</a> », atlas dessiné par la communauté et ses contributeurs, recadré pour ce guide. Bâtiments et lieux nommés : « GTA VI Landmarks Data (CC BY 4.0) — map.gtadb.org », filtrés et traduits. Licence : <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.') + '</p>' : '') +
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
      index.push({ t: s.name, s: t('Réglage') + ' · ' + c.title + ' · ' + s.recommended, h: href('reglages', c.id), x: norm([s.name, s.path, s.recommended, s.why].join(' ')) });
    });
  });
  chapters.forEach(function (c) {
    var ch = tf('Chapitre {n}', { n: c.number }), h = href('chapitres', c.number);
    (c.mustDo || []).forEach(function (m) { index.push({ t: m.text, s: ch + ' · ' + t('à faire'), h: h, x: norm(m.text + ' ' + m.why) }); });
    (c.dontDo || []).forEach(function (m) { index.push({ t: m.text, s: ch + ' · ' + t('à éviter'), h: h, x: norm(m.text + ' ' + m.why) }); });
    (c.missions || []).forEach(function (m) { m = typeof m === 'string' ? m : (m.title || m.name || ''); index.push({ t: m, s: t('Mission') + ' · ' + tf('chapitre {n}', { n: c.number }), h: h, x: norm(m) }); });
  });
  markers.forEach(function (m) {
    index.push({ t: m.name, s: cat(m.kind)[0] + (m.region ? ' · ' + m.region : ''), h: href('carte', m.id), x: norm([m.name, m.region, m.desc, m.tip].join(' ')) });
  });
  eggs.forEach(function (e) {
    if (!e._onMap) index.push({ t: e.name, s: t('Easter egg') + (e.region ? ' · ' + e.region : ''), h: href('secrets', e.category), x: norm([e.name, e.region, e.howToFind].join(' ')) });
  });
  themes.forEach(function (th) {
    (th.tips || []).forEach(function (x) { index.push({ t: x.title || x.text, s: t('Astuce') + ' · ' + th.title, h: href('astuces', th.id), x: norm([x.title, x.text, x.why].join(' ')) }); });
  });
  ctlGroups.forEach(function (g) {
    (g.controls || []).forEach(function (c) { index.push({ t: c.action, s: t('Manette') + ' · ' + g.title + ' · ' + (c.ps5 || '') + ' / ' + (c.xbox || ''), h: href('manette', g.id), x: norm([c.action, c.note].join(' ')) }); });
  });
  vehicles.forEach(function (v) { index.push({ t: v.name, s: t('Véhicule') + ' · ' + cap(v['class']) + (v.highlight ? ' · ' + v.highlight : ''), h: href('arsenal', 'vehicules'), x: norm([v.name, v.brand, v['class'], v.howToGet, v.note, v.inspiration].join(' ')) }); });
  weapons.forEach(function (w) { index.push({ t: w.name, s: t('Arme') + ' · ' + cap(w.category) + (w.highlight ? ' · ' + w.highlight : ''), h: href('arsenal', 'armes'), x: norm([w.name, w.category, w.unlock, w.whereToBuy, w.freeLocation, w.note].join(' ')) }); });
  trophies.forEach(function (x) { index.push({ t: x.name + (troNameFr(x) ? ' · ' + troNameFr(x) : ''), s: t('Trophée') + ' · ' + gradeInfo(x)[0] + (x.missable ? ' · ' + t('manquable') : ''), h: href('trophees'), x: norm([x.name, x.nameFr, x.condition, x.tip].join(' ')) }); });
  LM.forEach(function (l, i) { index.push({ t: l[0], s: t('Lieu nommé sur la carte') + (l[1] ? ' · ' + l[1] : ''), h: href('carte', 'l' + i), x: norm(l[0] + ' ' + l[1] + ' ' + l[5]) }); });
  cheats.forEach(function (c) { index.push({ t: c.name, s: t('Code de triche') + ' · ' + c.effect, h: href('astuces'), x: norm(c.name + ' ' + c.effect) }); });
  updates.forEach(function (u) {
    var all = [u.summary].concat(u.guide || [], u.known || []);
    (u.groups || []).forEach(function (g) { all = all.concat(g.items || []); });
    index.push({ t: u.title || u.version, s: t('Mise à jour du jeu') + (u.date ? ' · ' + fmtDate(u.date) : ''), h: href('mises-a-jour', updId(u)), x: norm([u.title, u.version].concat(all).join(' ')) });
  });

  // Distance d'édition (insertion, suppression, remplacement, inversion de deux lettres), arrêtée dès qu'elle dépasse max
  function editDist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev2 = null, prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      var best = i;
      for (j = 1; j <= b.length; j++) {
        var c = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + c);
        if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev2[j - 2] + 1);
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      prev2 = prev; prev = cur;
    }
    return prev[b.length];
  }
  // écart entre un mot cherché et les mots d'un texte : 0 si présent tel quel, sinon nombre de fautes (+0,5 si seul le début d'un mot correspond)
  function toks(x) { return x.split(/[^a-z0-9]+/).filter(function (y, k, arr) { return y.length >= 2 && arr.indexOf(y) === k; }); }
  function fuzzyGap(w, x, words) {
    if (x.indexOf(w) >= 0) return 0;
    if (w.length < 3) return Infinity;
    var max = w.length >= 7 ? 2 : 1, best = Infinity;
    words.forEach(function (y) {
      var d = editDist(w, y, max);
      if (d > max && y.length > w.length + max) d = editDist(w, y.slice(0, w.length), max) + 0.5;
      if (d <= max + 0.5 && d < best) best = d;
    });
    return best;
  }
  // score d'une fiche : fautes dans le titre d'abord, puis dans le reste du texte (Infinity : hors sujet)
  function fuzzyScore(words, i) {
    if (!i.tt) { i.tn = norm(i.t); i.tt = toks(i.tn); i.w = toks(i.x); }
    var total = 0;
    for (var k = 0; k < words.length; k++) {
      var g = fuzzyGap(words[k], i.tn, i.tt);
      if (g === Infinity) { g = fuzzyGap(words[k], i.x, i.w); if (g === Infinity) return Infinity; g += 3; }
      total += g;
    }
    return total;
  }
  var qInput = document.getElementById('q'), resBox = document.getElementById('results');
  qInput.addEventListener('input', function () {
    var words = norm(qInput.value).split(/\s+/).filter(Boolean);
    if (!words.length || words.join('').length < 2) { resBox.hidden = true; return; }
    var hits = index.filter(function (i) { return words.every(function (w) { return i.x.indexOf(w) >= 0; }); }), fuzzy = false;
    // aucun résultat exact : on tolère une faute de frappe par mot (deux pour les mots longs), « Trax » trouve « Thrax »
    if (!hits.length && words.some(function (w) { return w.length >= 3; })) {
      hits = index.map(function (i, n) { return [fuzzyScore(words, i), n, i]; }).filter(function (r) { return r[0] < Infinity; })
        .sort(function (a, b) { return a[0] - b[0] || a[2].t.length - b[2].t.length || a[1] - b[1]; }).slice(0, 30).map(function (r) { return r[2]; }); // à égalité, les noms courts (véhicules, lieux) d'abord
      fuzzy = hits.length > 0;
    }
    // les fiches dont le titre contient les mots cherchés passent en premier
    function rank(i) { var ti = norm(i.t); return words.every(function (w) { return ti.indexOf(w) >= 0; }) ? (ti.indexOf(words[0]) === 0 ? 0 : 1) : 2; }
    if (!fuzzy) hits = hits.map(function (i, n) { return [rank(i), n, i]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).slice(0, 30).map(function (r) { return r[2]; });
    resBox.innerHTML = (fuzzy ? '<div class="none">' + t('Pas de résultat exact. Résultats approchants :') + '</div>' : '') + (hits.length ? hits.map(function (i) {
      return '<a href="' + i.h + '">' + esc(i.t.length > 90 ? i.t.slice(0, 90) + '…' : i.t) + '<small>' + esc(i.s) + '</small></a>';
    }).join('') : '<div class="none">' + t('Aucun résultat.') + '</div>');
    resBox.hidden = false;
  });
  qInput.addEventListener('keydown', function (e) { if (e.key === 'Escape') { resBox.hidden = true; qInput.blur(); } });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search') || e.target.closest('.results a')) resBox.hidden = true;
  });

  /* ---------- Navigation ---------- */
  var ROUTES = { accueil: renderHome, reglages: renderSettings, manette: renderControls, arsenal: renderArsenal, trophees: renderTrophies, chapitres: renderChapters, carte: renderMap, secrets: renderEggs, astuces: renderTips, 'mises-a-jour': renderUpdates, sources: renderSources, mentions: renderLegal };
  // Ordre des onglets : les pages les plus lues d'abord. Sur téléphone, seuls les MAIN_TABS premiers restent visibles,
  // les autres passent sous le bouton « Plus » (l'onglet ouvert reste toujours affiché).
  var TABS = [['accueil', 'Accueil'], ['chapitres', 'Chapitres'], ['reglages', 'Réglages'], ['arsenal', 'Véhicules et armes'], ['astuces', 'Astuces'], ['carte', 'Carte'], ['manette', 'Manette'], ['secrets', 'Easter eggs'], ['trophees', 'Trophées'], ['mises-a-jour', 'Mises à jour'], ['sources', 'Sources']];
  var MAIN_TABS = 3;
  var current = null;

  /* Textes fixes de la page (en-tête, pied de page) : écrits ici pour que les pages anglaises n'aient rien à traduire */
  var tabsBox = document.getElementById('tabs'), langBox = document.getElementById('lang'), brand = document.getElementById('brand');
  tabsBox.setAttribute('aria-label', t('Sections'));
  tabsBox.innerHTML = TABS.map(function (x, i) { return '<a href="' + href(x[0]) + '" data-tab="' + x[0] + '"' + (i >= MAIN_TABS ? ' class="x"' : '') + '>' + t(x[1]) + '</a>'; }).join('') +
    '<button type="button" class="more" aria-expanded="false">' + t('Plus') + '</button>';
  tabsBox.addEventListener('click', function (e) {
    var more = e.target.closest('.more'), open = !!more && !tabsBox.classList.contains('open');
    if (!more && !e.target.closest('a')) return;
    tabsBox.classList.toggle('open', open);
    tabsBox.querySelector('.more').setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  // hauteur de l'en-tête collant : les rangées de filtres collantes se placent juste dessous
  var topEl = document.querySelector('.top');
  function topH() { if (topEl) document.documentElement.style.setProperty('--toph', topEl.offsetHeight + 'px'); }
  topH(); window.addEventListener('resize', topH);
  if (window.ResizeObserver && topEl) new ResizeObserver(topH).observe(topEl);
  if (brand) { brand.setAttribute('href', href('accueil')); brand.setAttribute('aria-label', t('Accueil')); }
  qInput.setAttribute('placeholder', t('Rechercher partout…'));
  qInput.setAttribute('aria-label', t('Rechercher dans tout le guide'));
  resBox.setAttribute('aria-label', t('Résultats de la recherche'));
  app.setAttribute('aria-label', t('Contenu'));
  var disclaimer = document.getElementById('disclaimer');
  if (disclaimer) disclaimer.textContent = t('Guide de fans non officiel, sans lien avec Rockstar Games ni Take-Two Interactive. Grand Theft Auto est une marque de Take-Two Interactive.') + ' ' +
    t('Les informations viennent de guides et de publications de joueurs, reformulées et vérifiées autant que possible : le niveau de fiabilité est indiqué sur chaque fiche.');

  /* Choix de la langue : même page et même sous-page dans l'autre langue */
  var LANGS = [['fr', 'FR', 'Français'], ['en', 'EN', 'English']];
  if (langBox) langBox.setAttribute('aria-label', t('Langue'));
  function renderLang(tab, sub) {
    if (!langBox) return;
    var s = sub == null ? null : encodeURIComponent(sub);
    langBox.innerHTML = LANGS.map(function (l, i) {
      var cur = l[0] === LANG, name = l[2] + ' (' + l[1] + ')';
      return (i ? '<span aria-hidden="true">|</span>' : '') +
        '<a href="' + linkFor(l[0], tab, s) + '" lang="' + l[0] + '" hreflang="' + l[0] + '" aria-label="' + name + '" title="' + name + '"' + (cur ? ' aria-current="true"' : '') + '>' + l[1] + '</a>';
    }).join('');
  }

  // Onglet désigné par un nom d'adresse, français ou anglais quelle que soit la langue de la page (liens partagés)
  function tabOf(slug) { return has(ROUTES, slug) ? slug : has(SLUG_FR, slug) ? SLUG_FR[slug] : null; }
  function decode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  // Page du site désignée par une adresse : { lang, tab }, ou null si l'adresse ne mène pas à un onglet du guide
  function pageOf(u) {
    var p = (u.href || '').split(/[?#]/)[0];
    if (!ROOT || p.indexOf(ROOT) !== 0) return null;
    var segs = p.slice(ROOT.length).split('/').filter(function (x) { return x && x !== 'index.html'; });
    var lang = 'fr';
    if (segs[0] === 'en') { lang = 'en'; segs.shift(); }
    if (segs.length > 1) return null;
    var tab = segs.length ? tabOf(decode(segs[0])) : 'accueil';
    return tab ? { lang: lang, tab: tab } : null;
  }
  var PAGE = has(ROUTES, window.GTA6_PAGE) ? window.GTA6_PAGE : null;
  var TITLES = window.GTA6_TITLES || {}; // titres des pages, écrits dans chaque page par tools/seo.py
  var started = false;
  /* Lit l'adresse : l'onglet vient de la page chargée (GTA6_PAGE) puis, après un changement d'onglet sans rechargement,
     du chemin ; la sous-page vient du hash. Les anciennes adresses (#/reglages/conduite, #/garage/weapons) sont reconnues
     sur toutes les pages : old vaut alors true et route() réécrit l'adresse. */
  function parseLoc() {
    var h = location.hash || '', tab, sub, old = h.charAt(1) === '/';
    if (old) {
      var parts = h.slice(2).split('/');
      tab = tabOf(decode(parts[0])) || 'accueil';
      sub = parts[1] ? decode(parts[1]) : null;
    } else {
      var p = pageOf(location);
      tab = (!started && PAGE) || (p && p.tab) || PAGE || 'accueil';
      sub = h.length > 1 ? decode(h.slice(1)) : null;
    }
    if (sub && tab === 'arsenal' && has(SUB_FR, sub)) sub = SUB_FR[sub];
    return { tab: tab, sub: sub, old: old };
  }
  var shown = null; // adresse affichée, pour ne pas redessiner deux fois quand popstate et hashchange arrivent ensemble
  /* ---------- Compteur de visites (GoatCounter, sans cookie) ---------- */
  // Une requête par page vue, avec seulement : la page, son titre et le site d'où vient le visiteur.
  // Rien n'est lu ni écrit sur l'appareil. Aucun envoi sans identifiant dans js/config.js, en local,
  // pour un robot, ou si le navigateur demande à ne pas être pisté.
  var counted = 0;
  function counterOn() {
    var c = window.GTA6_CONFIG || {};
    return /^[a-z0-9][a-z0-9-]{0,62}$/.test(c.goatcounter || '');
  }
  function acctOn() {
    var c = window.GTA6_CONFIG || {};
    return /^https:\/\/|^http:\/\/localhost/.test(c.supabaseUrl || '') && String(c.supabaseKey || '').length > 10;
  }
  function countVisit(tab) {
    if (!counterOn() || typeof navigator === 'undefined' || typeof location === 'undefined') return; // rien à compter hors d'un vrai navigateur (pré-rendu)
    var n = navigator, h = location.hostname;
    if (n.doNotTrack === '1' || window.doNotTrack === '1' || n.globalPrivacyControl) return;
    if (n.webdriver || /bot|crawl|spider|headless|lighthouse/i.test(n.userAgent || '')) return;
    if (location.protocol !== 'https:' || /(localhost$|^127\.|^10\.|^192\.168\.|^0\.0\.0\.0$|\.local$|\.test$)/.test(h)) return;
    if (document.visibilityState === 'prerender') return;
    var ref = '';
    if (!counted && document.referrer) { // seulement le nom du site d'origine, sans l'adresse complète
      try { var u = new URL(document.referrer); if (u.hostname !== h) ref = u.hostname; } catch (e) { ref = ''; }
    }
    counted++;
    var path = '/' + linkFor(LANG, tab, null).slice(ROOT.length).replace(/#.*$/, '');
    var url = 'https://' + window.GTA6_CONFIG.goatcounter + '.goatcounter.com/count?p=' + encodeURIComponent(path) +
      '&t=' + encodeURIComponent(document.title) + (ref ? '&r=' + encodeURIComponent(ref) : '') + '&rnd=' + Math.random().toString(36).slice(2, 7);
    try {
      if (!n.sendBeacon || !n.sendBeacon(url)) { var img = new Image(); img.src = url; }
    } catch (e) { /* le comptage ne doit jamais gêner la page */ }
  }

  // Fait défiler une rangée horizontale (onglets, filtres) pour montrer l'élément actif
  function centerIn(box, el) {
    try {
      if (box && el && box.scrollWidth > box.clientWidth) box.scrollLeft = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
    } catch (e) { /* sans mise en page (pré-rendu), rien à faire */ }
  }
  // Sur téléphone, le champ de recherche est replié derrière un bouton loupe
  var qBtn = document.getElementById('qbtn'), topBar = document.querySelector('.top');
  if (qBtn && topBar) {
    qBtn.setAttribute('aria-label', t('Rechercher dans tout le guide'));
    qBtn.addEventListener('click', function () {
      var open = !topBar.classList.contains('searching');
      topBar.classList.toggle('searching', open);
      qBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) qInput.focus(); else { qInput.value = ''; resBox.hidden = true; }
    });
  }

  var gotoTitle = null;
  document.addEventListener('click', function (e) { var a = e.target.closest('a[data-goto]'); if (a) gotoTitle = a.getAttribute('data-goto'); }, true);
  function route() {
    var r = parseLoc(), tab = r.tab, sub = r.sub;
    if (r.old) { // ancienne adresse : on la remplace par la nouvelle, sans recharger si le navigateur le permet
      var to = linkFor(LANG, tab, sub == null ? null : encodeURIComponent(sub));
      try { history.replaceState(null, '', to); } catch (e) { location.replace(to); return; }
    }
    started = true;
    shown = location.href;
    [].forEach.call(document.querySelectorAll('#tabs a'), function (a) {
      var on = a.dataset.tab === tab;
      a.classList.toggle('on', on);
      if (on) centerIn(tabsBox, a);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    renderLang(tab, sub);
    var keepScroll = current === tab && tab !== 'carte';
    var y = window.scrollY;
    ROUTES[tab](sub);
    // sur téléphone, les rangées de filtres défilent à l'horizontale : on amène le filtre actif à l'écran
    [].forEach.call(app.querySelectorAll('.pills'), function (box) { centerIn(box, box.querySelector('.pill.on')); });
    var h1 = app.querySelector('h1');
    // même titre que celui de la page statique de l'onglet ; à défaut, le titre affiché
    document.title = has(TITLES, tab) ? TITLES[tab] : (tab === 'accueil' || !h1 ? '' : h1.textContent + ' — ') + 'Leonida Guide';
    // au changement d'onglet, le focus passe au contenu pour que les lecteurs d'écran annoncent la nouvelle page
    if (current && current !== tab) app.focus({ preventScroll: true });
    window.scrollTo(0, keepScroll ? y : 0);
    // arrivée depuis une carte « Nouveau cette semaine » : on amène la fiche visée à l'écran
    if (gotoTitle) {
      var want = gotoTitle; gotoTitle = null;
      var hit = [].filter.call(app.querySelectorAll('article h3'), function (h) { return h.textContent.replace(/^🚫 /, '') === want; })[0];
      if (hit) {
        var art = hit.closest('article'), grp = art.closest('details');
        if (grp) grp.open = true;
        art.scrollIntoView({ block: 'center', behavior: 'instant' });
        art.classList.add('flash');
      }
    }
    if (current !== tab) countVisit(tab);
    current = tab;
  }
  // Change d'adresse sans recharger la page, puis affiche ; si le navigateur refuse, on charge la page demandée
  function go(url) {
    var to;
    try { to = new URL(url, location.href).href; } catch (e) { return; }
    if (to !== location.href) {
      try { history.pushState(null, '', to); } catch (e) { location.href = to; return; }
    }
    route();
  }
  function onNav() { if (location.href !== shown) route(); }
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]');
    if (b) go(b.dataset.go);
  });
  /* Liens internes (menu, cartes de l'accueil, résultats de recherche, « Voir sur la carte », pied de page) : pas de rechargement.
     Le navigateur garde la main pour un clic modifié (nouvel onglet, téléchargement…), un lien externe, un mailto,
     et pour le passage à l'autre langue, qui est une autre page avec d'autres données. */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.getAttribute('target') || '_self') !== '_self' || a.hasAttribute('download')) return;
    var u, p;
    try { u = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    p = pageOf(u);
    if (!p || p.lang !== LANG) return;
    e.preventDefault();
    go(u.href);
  });
  app.addEventListener('change', function (e) {
    if (e.target.hasAttribute && e.target.hasAttribute('data-spoil')) {
      noSpoil = e.target.checked;
      try { localStorage.setItem('leonida-spoil', noSpoil ? '1' : '0'); } catch (err) { /* stockage indisponible */ }
      spoilClass();
      app.querySelectorAll('.spoil.shown').forEach(function (x) { x.classList.remove('shown'); });
      app.querySelectorAll('[data-spoil]').forEach(function (x) { x.checked = noSpoil; });
      return;
    }
    var c = e.target.closest('[data-check]');
    if (!c) return;
    setCheck(c.dataset.check, c.checked);
    var y = window.scrollY;
    route();
    window.scrollTo(0, y);
    var again = app.querySelector('[data-check="' + c.dataset.check + '"]');
    if (again) again.focus({ preventScroll: true }); // la page est redessinée : on rend le focus à la case
  });
  window.addEventListener('popstate', onNav);
  window.addEventListener('hashchange', onNav);
  var CFG = window.GTA6_CONFIG || {}, BUILD = window.GTA6_BUILD || {};
  // Page de dons de la langue affichée (config.donate.fr / .en) ; à défaut l'ancien réglage donateUrl
  function donate() {
    var c = window.GTA6_CONFIG || {}, d = c.donate && c.donate[LANG];
    if (d && okUrl(d.url)) return { url: d.url, name: d.name || '' };
    return okUrl(c.donateUrl) ? { url: c.donateUrl, name: 'Ko-fi' } : null;
  }
  function buildDate() { return fmtDate(BUILD.date); }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    var d = new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    return LANG === 'fr' ? d.replace(/^1 /, '1er ') : d; // « 1er décembre », pas « 1 décembre »
  }
  document.getElementById('updated').textContent = t('Version') + ' ' + (CFG.version || '1.0.0') + (buildDate() ? ' · ' + tf('mise à jour du {d}', { d: buildDate() }) : '') + (BUILD.stamp ? ' (build ' + BUILD.stamp + ')' : '') + '.';
  /* ---------- Export et import de l'avancement ---------- */
  (function () {
    var box = document.getElementById('progressbox');
    if (!box) return;
    var pending = null; // avancement lu dans un fichier, en attente du choix « fusionner » ou « remplacer »
    var ID_OK = /^[a-z0-9-]{2,40}$/;
    // les rangs de « Mon classement » (tl-…) voyagent avec l'avancement mais ne sont pas des cases cochées
    function count(o) { return Object.keys(o).filter(function (k) { return k.indexOf('tl-') !== 0; }).length; }
    function draw(msg) {
      var n = count(checks);
      box.innerHTML = '<h3>' + t('Mon avancement') + '</h3>' +
        '<p>' + pl(n, '{n} case cochée', '{n} cases cochées') + t('. Votre avancement est enregistré dans ce navigateur uniquement : exportez-le dans un fichier pour le retrouver sur un autre appareil ou après avoir vidé le navigateur.') + '</p>' +
        '<div class="sitelinks">' +
        (pending ? '<span>' + pl(count(pending), 'Fichier lu : {n} case cochée.', 'Fichier lu : {n} cases cochées.') + '</span>' +
          '<button type="button" class="btn" data-pg="merge">' + t('Fusionner avec mon avancement') + '</button>' +
          '<button type="button" class="btn" data-pg="replace">' + t('Remplacer mon avancement') + '</button>' +
          '<button type="button" class="btn" data-pg="cancel">' + t('Annuler') + '</button>'
          : '<button type="button" class="btn" data-pg="export"' + (n ? '' : ' disabled') + '>' + t('⬇ Exporter mon avancement') + '</button>' +
          '<button type="button" class="btn" data-pg="import">' + t('⬆ Importer un fichier') + '</button>' +
          '<input type="file" id="pgfile" accept="application/json,.json" hidden>') +
        '</div><p class="why" role="status" id="pgmsg">' + esc(msg || '') + '</p>';
    }
    function save() {
      try { localStorage.setItem('leonida-checks', JSON.stringify(checks)); } catch (e) { /* stockage indisponible */ }
    }
    function exportFile() {
      var d = new Date(), day = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      var data = { app: 'leonida-guide', format: 1, exported: d.toISOString(), checks: Object.keys(checks) };
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
      a.download = (LANG === 'en' ? 'leonida-guide-progress-' : 'leonida-guide-avancement-') + day + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      draw(tf('Fichier « {f} » téléchargé.', { f: a.download }));
    }
    function readFile(file) {
      if (!file) return;
      if (file.size > 500000) { draw(t('Ce fichier est trop volumineux pour être un export du guide.')); return; }
      var r = new FileReader();
      r.onload = function () {
        var list = null;
        try {
          var d = JSON.parse(r.result);
          if (d && d.app === 'leonida-guide' && Array.isArray(d.checks)) list = d.checks;
        } catch (e) { list = null; }
        if (!list) { draw(t('Ce fichier n’est pas un export du guide : rien n’a été modifié.')); return; }
        pending = {};
        list.forEach(function (id) { if (typeof id === 'string' && ID_OK.test(id) && count(pending) < 5000) pending[id] = 1; });
        draw('');
      };
      r.onerror = function () { draw(t('Le fichier n’a pas pu être lu.')); };
      r.readAsText(file);
    }
    function apply(replace) {
      var before = count(checks);
      if (replace) Object.keys(checks).forEach(function (k) { delete checks[k]; });
      Object.keys(pending).forEach(function (k) { checks[k] = 1; });
      var n = count(checks);
      pending = null;
      save();
      route();
      if (onProgress) onProgress();
      draw(replace ? pl(n, 'Avancement remplacé : {n} case cochée.', 'Avancement remplacé : {n} cases cochées.')
        : pl(n - before, 'Import terminé : {n} case ajoutée.', 'Import terminé : {n} cases ajoutées.'));
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pg]');
      if (!b) return;
      var a = b.dataset.pg;
      if (a === 'export') exportFile();
      else if (a === 'import') document.getElementById('pgfile').click();
      else if (a === 'merge') apply(false);
      else if (a === 'replace') apply(true);
      else { pending = null; draw(t('Import annulé : rien n’a été modifié.')); }
    });
    box.addEventListener('change', function (e) {
      if (e.target.id === 'pgfile') readFile(e.target.files[0]);
    });
    onChecks = function () { if (!pending) draw(''); };
    draw('');
  })();

  /* ---------- Compte et synchronisation de l'avancement (Supabase) ---------- */
  // Connexion par code reçu par e-mail, sans mot de passe. Désactivé tant que supabaseUrl et supabaseKey
  // sont vides dans js/config.js. La base est décrite dans tools/supabase.sql.
  var SYNC = (function () {
    var box = document.getElementById('acctbox');
    var url = String(CFG.supabaseUrl || '').replace(/\/+$/, ''), key = String(CFG.supabaseKey || '');
    var on = !!box && /^https:\/\/[a-z0-9.-]+$|^http:\/\/localhost(:\d+)?$/i.test(url) && key.length > 10 && typeof fetch === 'function';
    if (!on) return { on: false };
    var session = null, step = 'idle', email = '', msg = '', busy = false, timer = null;
    try { session = JSON.parse(localStorage.getItem('leonida-session') || 'null'); } catch (e) { session = null; }
    if (session && !(session.access_token && session.refresh_token && session.user)) session = null;
    // Retour d'un lien de connexion reçu par e-mail : Supabase renvoie sur le site avec les jetons après le #.
    // On les retire tout de suite de l'adresse, avant que le site ne lise le # pour autre chose.
    var link = null;
    (function () {
      var h = location.hash.replace(/^#/, '');
      if (!/(^|&)(access_token|error|error_code)=/.test(h)) return;
      var q = {};
      h.split('&').forEach(function (kv) {
        var i = kv.indexOf('=');
        try { q[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); } catch (e) { /* paramètre illisible : ignoré */ }
      });
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
      if (q.access_token && q.refresh_token) link = q;
      else msg = t('Ce lien de connexion a expiré ou a déjà servi. Demandez-en un nouveau.');
    })();
    function useLink() {
      var q = link; link = null;
      busy = true; msg = t('Connexion…'); draw();
      call('/auth/v1/user', 'GET', undefined, q.access_token).then(function (r) {
        busy = false;
        if (!r.ok || !r.data || !r.data.id) { msg = t('Ce lien de connexion a expiré ou a déjà servi. Demandez-en un nouveau.'); draw(); return; }
        setSession({ access_token: q.access_token, refresh_token: q.refresh_token, expires_in: parseInt(q.expires_in, 10) || 3600, user: r.data });
        step = 'idle'; msg = '';
        draw();
        box.scrollIntoView({ block: 'center' });
        return sync(true);
      }).catch(function () { busy = false; msg = t('Connexion impossible pour l’instant. Réessayez avec le lien reçu, ou demandez-en un nouveau.'); draw(); });
    }

    function store() {
      try {
        if (session) localStorage.setItem('leonida-session', JSON.stringify(session)); else localStorage.removeItem('leonida-session');
      } catch (e) { /* stockage indisponible */ }
    }
    function dirty(v) {
      try {
        if (v === undefined) return localStorage.getItem('leonida-sync-dirty') === '1';
        if (v) localStorage.setItem('leonida-sync-dirty', '1'); else localStorage.removeItem('leonida-sync-dirty');
      } catch (e) { /* stockage indisponible */ }
      return !!v;
    }
    function setSession(d) {
      session = d && d.access_token ? {
        access_token: d.access_token, refresh_token: d.refresh_token,
        expires_at: d.expires_at || Math.floor(Date.now() / 1000) + (d.expires_in || 3600),
        user: { id: (d.user || {}).id, email: (d.user || {}).email }
      } : null;
      store();
    }
    function call(path, method, body, token) {
      return fetch(url + path, {
        method: method || 'GET',
        headers: { apikey: key, Authorization: 'Bearer ' + (token || key), 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=representation' },
        body: body === undefined ? undefined : JSON.stringify(body)
      }).then(function (r) {
        return r.text().then(function (txt) {
          var d = null;
          try { d = txt ? JSON.parse(txt) : null; } catch (e) { d = null; }
          return { ok: r.ok, status: r.status, data: d };
        });
      });
    }
    // Requête au nom de l'utilisateur : renouvelle d'abord le jeton s'il expire dans la minute
    function authed(path, method, body) {
      if (!session) return Promise.reject(new Error('signed-out'));
      var fresh = session.expires_at * 1000 - Date.now() > 60000 ? Promise.resolve() :
        call('/auth/v1/token?grant_type=refresh_token', 'POST', { refresh_token: session.refresh_token }).then(function (r) {
          if (!r.ok) { if (r.status === 400 || r.status === 401 || r.status === 403) { setSession(null); } throw new Error('signed-out'); }
          setSession(r.data);
        });
      return fresh.then(function () { return call(path, method, body, session.access_token); }).then(function (r) {
        if (r.status === 401) { setSession(null); throw new Error('signed-out'); }
        return r;
      });
    }
    function ids(list) {
      var o = {};
      (Array.isArray(list) ? list : []).forEach(function (id) { if (typeof id === 'string' && /^[a-z0-9-]{2,40}$/.test(id)) o[id] = 1; });
      return o;
    }
    function applyChecks(o) { // remplace l'avancement local par o, puis redessine la page
      Object.keys(checks).forEach(function (k) { delete checks[k]; });
      Object.keys(o).forEach(function (k) { checks[k] = 1; });
      try { localStorage.setItem('leonida-checks', JSON.stringify(checks)); } catch (e) { /* stockage indisponible */ }
      route();
      if (onChecks) onChecks();
    }
    function push() {
      return authed('/rest/v1/progress?on_conflict=user_id', 'POST', { user_id: session.user.id, checks: Object.keys(checks), updated_at: new Date().toISOString() }).then(function (r) {
        if (!r.ok) throw new Error('push');
        dirty(false);
      });
    }
    // union = vrai : on réunit l'avancement local et celui du compte (première connexion, ou changements locaux non envoyés)
    function sync(union) {
      if (!session || busy) return Promise.resolve();
      busy = true;
      return authed('/rest/v1/progress?select=checks,updated_at', 'GET').then(function (r) {
        if (!r.ok) throw new Error('pull');
        var row = (r.data || [])[0];
        if (!row) return push();
        var remote = ids(row.checks);
        if (union || dirty()) {
          Object.keys(checks).forEach(function (k) { remote[k] = 1; });
          applyChecks(remote);
          return push();
        }
        applyChecks(remote);
      }).then(function () {
        busy = false;
        msg = tf('Avancement synchronisé à {h}.', { h: new Date().toLocaleTimeString(LANG === 'en' ? 'en-US' : 'fr-FR', { hour: '2-digit', minute: '2-digit' }) });
        draw();
      }).catch(function (e) {
        busy = false;
        msg = e && e.message === 'signed-out' ? t('Votre session a expiré : reconnectez-vous pour synchroniser.') : t('Synchronisation impossible pour l’instant. Votre avancement reste enregistré dans ce navigateur.');
        draw();
        if (e && e.message === 'signed-out') route(); // le bandeau des pages à cocher repasse en « non connecté »
      });
    }
    function sendCode() {
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) { msg = t('Saisissez une adresse e-mail valide.'); draw(); return; }
      busy = true; msg = t('Envoi du code…'); draw();
      call('/auth/v1/otp?redirect_to=' + encodeURIComponent(ROOT + (LANG === 'en' ? 'en/' : '')), 'POST', { email: email, create_user: true }).then(function (r) {
        busy = false;
        if (r.ok) { step = 'code'; msg = tf('Un code de connexion a été envoyé à {m}. Saisissez-le ci-dessus. Il peut mettre une minute à arriver : pensez aux courriers indésirables.', { m: email }); }
        else msg = r.status === 429 ? t('Trop de demandes : réessayez dans quelques minutes.') : t('L’e-mail n’a pas pu être envoyé. Réessayez plus tard.');
        draw();
        if (step === 'code') { var c = document.getElementById('acctcode'); if (c) c.focus(); }
      }).catch(function () { busy = false; msg = t('L’e-mail n’a pas pu être envoyé. Réessayez plus tard.'); draw(); });
    }
    function verify(code) {
      if (!/^\d{6,10}$/.test(code)) { msg = t('Le code est une suite de chiffres, sans espace.'); draw(); return; }
      busy = true; msg = t('Vérification…'); draw();
      call('/auth/v1/verify', 'POST', { type: 'email', email: email, token: code }).then(function (r) {
        busy = false;
        if (!r.ok || !r.data || !r.data.access_token) { msg = t('Code incorrect ou expiré. Vérifiez-le ou demandez-en un nouveau.'); draw(); return; }
        setSession(r.data);
        step = 'idle'; msg = '';
        draw();
        return sync(true);
      }).catch(function () { busy = false; msg = t('Vérification impossible pour l’instant. Réessayez.'); draw(); });
    }
    function signOut() {
      var tk = session && session.access_token;
      setSession(null); step = 'idle'; msg = t('Vous êtes déconnecté. Votre avancement reste enregistré dans ce navigateur.'); draw();
      route(); // le bandeau des pages à cocher repasse en « non connecté »
      if (tk) call('/auth/v1/logout', 'POST', undefined, tk).catch(function () { /* la session locale est déjà fermée */ });
    }
    function deleteAccount() {
      busy = true; msg = t('Suppression…'); draw();
      authed('/rest/v1/rpc/delete_my_account', 'POST', {}).then(function (r) {
        busy = false;
        if (!r.ok) throw new Error('delete');
        setSession(null); step = 'idle';
        msg = t('Votre compte et l’avancement enregistré en ligne ont été supprimés. Celui de ce navigateur est conservé.');
        draw();
        route();
      }).catch(function () { busy = false; step = 'idle'; msg = t('La suppression a échoué. Réessayez, ou écrivez à l’adresse de contact.'); draw(); });
    }
    function draw() {
      var dis = busy ? ' disabled' : '';
      box.hidden = false;
      box.innerHTML = '<h3>' + t('Mon compte') + '</h3>' + (session
        ? '<p>' + tf('Connecté avec {m}. Votre avancement est enregistré en ligne et suit votre compte sur tous vos appareils.', { m: '<b>' + esc(session.user.email || '') + '</b>' }) + '</p>' +
          '<div class="sitelinks">' + (step === 'delete'
            ? '<span>' + t('Supprimer définitivement le compte et l’avancement enregistré en ligne ?') + '</span>' +
              '<button type="button" class="btn" data-acct="delete-yes"' + dis + '>' + t('Oui, supprimer') + '</button><button type="button" class="btn" data-acct="cancel"' + dis + '>' + t('Annuler') + '</button>'
            : '<button type="button" class="btn" data-acct="sync"' + dis + '>' + t('Synchroniser maintenant') + '</button>' +
              '<button type="button" class="btn" data-acct="out"' + dis + '>' + t('Se déconnecter') + '</button>' +
              '<button type="button" class="btn" data-acct="delete"' + dis + '>' + t('Supprimer mon compte') + '</button>') + '</div>'
        : '<p>' + t('Connectez-vous pour retrouver votre avancement sur tous vos appareils. Pas de mot de passe : vous recevez un code par e-mail.') + '</p>' +
          '<div class="sitelinks">' + (step === 'code'
            ? '<label class="chk">' + t('Code reçu par e-mail') + ' <input class="filter-input" id="acctcode" inputmode="numeric" autocomplete="one-time-code" maxlength="10" style="width:9em"' + dis + '></label>' +
              '<button type="button" class="btn" data-acct="verify"' + dis + '>' + t('Valider') + '</button><button type="button" class="btn" data-acct="cancel"' + dis + '>' + t('Annuler') + '</button>'
            : '<label class="chk">' + t('E-mail') + ' <input class="filter-input" id="acctmail" type="email" autocomplete="email" value="' + esc(email) + '" style="width:16em"' + dis + '></label>' +
              '<button type="button" class="btn" data-acct="send"' + dis + '>' + t('Recevoir un code') + '</button>') + '</div>') +
        '<p class="why" role="status" id="acctmsg">' + esc(msg) + '</p>';
    }
    function act(a) {
      if (busy) return;
      var m = document.getElementById('acctmail'), c = document.getElementById('acctcode');
      if (a === 'send') { email = (m ? m.value : email).trim().toLowerCase(); sendCode(); }
      else if (a === 'verify') verify(c ? c.value.replace(/\s+/g, '') : '');
      else if (a === 'cancel') { step = 'idle'; msg = ''; draw(); }
      else if (a === 'out') signOut();
      else if (a === 'sync') sync(false);
      else if (a === 'delete') { step = 'delete'; msg = ''; draw(); }
      else if (a === 'delete-yes') deleteAccount();
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-acct]');
      if (b) act(b.dataset.acct);
    });
    box.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      if (e.target.id === 'acctmail') { e.preventDefault(); act('send'); }
      else if (e.target.id === 'acctcode') { e.preventDefault(); act('verify'); }
    });
    // Chaque case cochée ou import : envoi au compte, regroupé pour ne pas multiplier les requêtes
    onProgress = function () {
      if (!session) return;
      dirty(true);
      clearTimeout(timer);
      timer = setTimeout(function () { if (session && !busy) push().then(function () { msg = t('Avancement enregistré en ligne.'); draw(); }).catch(function () { /* nouvel essai au prochain changement ou chargement */ }); }, 1500);
    };
    draw();
    return { on: true, start: function () { if (link) useLink(); else if (session) sync(false); }, signedIn: function () { return !!session; } };
  })();

  document.getElementById('sitelinks').innerHTML =
    '<a class="btn" href="' + href('mentions') + '">' + t('Mentions légales et confidentialité') + '</a>' +
    (/^[^@\s<>"']+@[^@\s<>"']+\.[a-z]{2,}$/i.test(CFG.feedbackEmail || '') ? '<a class="btn" href="mailto:' + esc(CFG.feedbackEmail) + '?subject=' + encodeURIComponent('Leonida Guide — ' + t('retour ou nouvelle info')) + '">' + t('💬 Signaler une erreur ou proposer une info') + '</a>' +
      '<span class="why">' + esc(CFG.feedbackEmail) + '</span>' : '') +
    (donate() ? '<a class="btn btn-give" href="' + esc(donate().url) + '" target="_blank" rel="noopener noreferrer">' + t('☕ Soutenir le site') + '</a>' : '');
  // Bouton du bandeau : amène à l'encadré « Mon compte » et place le curseur dans le champ e-mail
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-goacct]');
    if (!b) return;
    var box = document.getElementById('acctbox');
    if (!box) return;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var f = document.getElementById('acctmail') || document.getElementById('acctcode');
    if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 400);
  });

  route();
  if (SYNC.on) SYNC.start();
})();
