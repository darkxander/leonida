#!/usr/bin/env node
/* Pré-rendu : écrit dans chaque page statique le contenu que js/app.js afficherait, pour que les moteurs de recherche
   (et les visiteurs sans JavaScript) trouvent du texte et des titres. Appelé par tools/build-data.sh après tools/seo.py.

   Méthode : chaque page générée est chargée dans un faux navigateur minimal (pas de dépendance, seulement node) : ses
   balises <script> sont exécutées dans l'ordre, comme le ferait un navigateur, et le HTML produit par js/app.js est relevé.
   - Rien ne dépend du visiteur : le stockage du navigateur est vide, aucune case n'est cochée.
   - Réglages, chapitres, véhicules et armes : toutes les sous-pages sont écrites à la suite (sinon seule la première
     serait lisible par les moteurs de recherche).
   - Carte : seulement le texte (titre, introduction, liste des lieux, tableau des collectibles), pas le dessin.
   - Les liens internes sont écrits en chemins relatifs à la page.
   Rien n'est écrit si une page échoue : le script sort avec une erreur, et la construction continue sans pré-rendu.
   Au chargement, js/app.js remplace ce contenu par la page interactive.

   Ce fichier sert aussi de banc d'essai : tools/check-pages.js réutilise boot() pour vérifier les adresses. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');

var ROOT = path.join(__dirname, '..');
var ORIGIN = 'https://prerendu.invalid', SITE = ORIGIN + '/site/'; // adresse fictive du site pendant le pré-rendu
var FILLED = ['tabs', 'lang', 'app', 'disclaimer']; // éléments remplis dans la page (les mêmes que PRERENDERED dans tools/seo.py)

function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

/* Liste des pages, d'après tools/pages.json : { tab, lang, rel } où rel vaut '', 'reglages/', 'en/', 'en/settings/'… */
function pages() {
  var list = [];
  JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'pages.json'), 'utf8')).pages.forEach(function (p) {
    ['fr', 'en'].forEach(function (lang) {
      list.push({ tab: p.tab, lang: lang, slug: p[lang].slug, title: p[lang].title, rel: (lang === 'en' ? 'en/' : '') + (p[lang].slug ? p[lang].slug + '/' : '') });
    });
  });
  return list;
}

/* Faux navigateur : juste ce dont js/app.js a besoin pour s'exécuter et produire son HTML */
function fakeBrowser(url, store) {
  var els = {}, loc = new URL(url);
  function el(id) {
    var h = {}, attrs = {};
    var e = {
      id: id, innerHTML: '', textContent: '', value: '', hidden: false, dataset: {}, style: {}, handlers: h, attrs: attrs,
      classList: { toggle: function () {}, add: function () {}, remove: function () {} },
      addEventListener: function (n, f) { (h[n] = h[n] || []).push(f); },
      setAttribute: function (k, v) { attrs[k] = String(v); }, getAttribute: function (k) { return attrs[k]; },
      hasAttribute: function (k) { return k in attrs; }, removeAttribute: function (k) { delete attrs[k]; },
      querySelector: function (sel) {
        if (sel === 'h1') { var m = /<h1>([\s\S]*?)<\/h1>/.exec(e.innerHTML); return m ? { textContent: m[1].replace(/<[^>]+>/g, '') } : null; }
        if (/^\[data-check/.test(sel)) return null;
        return el('?' + id + ' ' + sel);
      },
      querySelectorAll: function () { return []; }, focus: function () { e.focused = (e.focused || 0) + 1; }, blur: function () {},
      contains: function () { return false; }, appendChild: function () {}, closest: function () { return null; },
      getBoundingClientRect: function () { return { width: 0, height: 0, left: 0, top: 0, right: 0, bottom: 0 }; },
      createSVGPoint: function () { return { x: 0, y: 0, matrixTransform: function () { return { x: 0, y: 0 }; } }; },
      getScreenCTM: function () { return { inverse: function () { return {}; } }; }
    };
    return e;
  }
  var docH = {}, winH = {}, log = { push: 0, replace: 0, loads: [], scrolls: [] };
  var doc = {
    getElementById: function (id) { return els[id] || (els[id] = el(id)); },
    querySelectorAll: function () { return []; }, querySelector: function () { return null; },
    addEventListener: function (n, f) { (docH[n] = docH[n] || []).push(f); },
    body: { contains: function () { return false; }, appendChild: function () {} }, activeElement: null, title: '',
    createElementNS: function () { return el('ns'); }, createElement: function () { return el('new'); }
  };
  var location = {
    get href() { return loc.href; }, set href(v) { loc = new URL(v, loc.href); log.loads.push(loc.href); },
    get hash() { return loc.hash; }, set hash(v) { loc.hash = v; },
    get pathname() { return loc.pathname; }, get origin() { return loc.origin; }, get search() { return loc.search; },
    replace: function (v) { loc = new URL(v, loc.href); log.loads.push(loc.href); }, toString: function () { return loc.href; }
  };
  var win = {
    document: doc, location: location, scrollY: 0, scrollTo: function (x, y) { log.scrolls.push(y); },
    history: {
      pushState: function (s, t, u) { loc = new URL(u, loc.href); log.push++; },
      replaceState: function (s, t, u) { loc = new URL(u, loc.href); log.replace++; }
    },
    addEventListener: function (n, f) { (winH[n] = winH[n] || []).push(f); }, removeEventListener: function () {},
    requestAnimationFrame: function () {}, setTimeout: function () {}, URL: URL, console: console,
    localStorage: { getItem: function (k) { return k in store ? store[k] : null; }, setItem: function (k, v) { store[k] = String(v); } }
  };
  win.window = win;
  vm.createContext(win);
  return {
    win: win, doc: doc, els: els, log: log,
    url: function () { return loc.href; },
    fire: function (name) { (winH[name] || []).forEach(function (f) { f({}); }); },
    // remet l'adresse à une valeur donnée, comme le bouton « Précédent », puis prévient l'application
    back: function (u) { loc = new URL(u, loc.href); (winH.popstate || []).forEach(function (f) { f({}); }); },
    // change seulement le hash, comme une saisie dans la barre d'adresse
    setHash: function (h) { loc.hash = h; (winH.hashchange || []).forEach(function (f) { f({}); }); },
    // clic sur un lien <a> : renvoie true si l'application a pris la navigation à son compte
    clickLink: function (href, o) {
      o = o || {};
      var a = { getAttribute: function (k) { return k === 'href' ? href : k === 'target' ? o.target : undefined; }, hasAttribute: function (k) { return k === 'download' && !!o.download; } };
      var ev = { button: o.button || 0, ctrlKey: !!o.ctrl, metaKey: !!o.meta, shiftKey: !!o.shift, altKey: !!o.alt, defaultPrevented: false,
        target: { closest: function (s) { return s === 'a[href]' ? a : null; } }, preventDefault: function () { ev.defaultPrevented = true; } };
      (docH.click || []).forEach(function (f) { f(ev); });
      return ev.defaultPrevented;
    },
    // clic sur un bouton data-go du contenu
    clickGo: function (go) {
      var ev = { target: { closest: function (s) { return s === '[data-go]' ? { dataset: { go: go } } : null; } }, preventDefault: function () {} };
      (els.app.handlers.click || []).forEach(function (f) { f(ev); });
    },
    // HTML du contenu, avec les listes que l'application écrit à part (elle les remplit par leur id) remises à leur place
    html: function () { return compose(els.app.innerHTML, els); }
  };
}
function compose(html, els) {
  for (var pass = 0; pass < 3; pass++) {
    html = html.replace(/(<(\w+)\b[^>]*\bid="([\w-]+)"[^>]*>)(<\/\2>)/g, function (m, open, tag, id, close) {
      var e = els[id];
      return e && e.id !== 'app' ? open + (e.innerHTML || esc(e.textContent)) + close : m;
    });
  }
  return html;
}

/* Charge une page générée comme un navigateur : exécute ses scripts dans l'ordre.
   opts : hash (ajouté à l'adresse), file (autre fichier HTML que celui de la page), app (autre js/app.js, pour comparer
   avec une ancienne version), store (contenu du stockage du navigateur), spy (relève les textes absents de js/i18n.js). */
function boot(page, opts) {
  opts = opts || {};
  var file = path.join(ROOT, opts.file || page.rel + 'index.html'), dir = path.dirname(file);
  var html = fs.readFileSync(file, 'utf8');
  var b = fakeBrowser(SITE + (opts.path != null ? opts.path : page.rel) + (opts.hash || ''), opts.store || {});
  var misses = {}, re = /<script\b([^>]*)>([\s\S]*?)<\/script>/g, m;
  while ((m = re.exec(html))) {
    if (/type="application\/ld\+json"/.test(m[1])) continue;
    var src = /\bsrc="([^"]+)"/.exec(m[1]);
    if (!src) { vm.runInContext(m[2], b.win, { filename: file }); continue; }
    var f = path.resolve(dir, src[1].replace(/\?.*$/, ''));
    if (path.relative(ROOT, f).indexOf('..') === 0 || !fs.existsSync(f)) throw new Error(path.relative(ROOT, file) + ' : script introuvable : ' + src[1]);
    if (opts.app && path.basename(f) === 'app.js') f = opts.app;
    if (opts.spy && path.basename(f) === 'app.js' && b.win.GTA6_I18N) {
      b.win.GTA6_I18N.en = new Proxy(b.win.GTA6_I18N.en, { get: function (o, k) { if (typeof k === 'string' && !(k in o) && k.indexOf('|') < 0) misses[k] = 1; return o[k]; } });
    }
    vm.runInContext(fs.readFileSync(f, 'utf8'), b.win, { filename: f });
  }
  b.misses = function () { return Object.keys(misses); };
  b.source = html;
  return b;
}

/* Contenu pré-rendu d'une page : { tabs, lang, app, disclaimer } en HTML, liens internes relatifs à la page */
function render(page, known) {
  var b = boot(page, { spy: page.lang === 'en' });
  var here = SITE + page.rel, raw = b.els.app.innerHTML, out = b.html();
  if (!/<h1>/.test(out)) throw new Error('pas de titre <h1>');
  var title = /<title>([\s\S]*?)<\/title>/.exec(b.source);
  if (!title || esc(b.doc.title) !== title[1].replace(/&quot;/g, '"').replace(/&#x27;/g, "'")) throw new Error('le titre affiché par js/app.js (« ' + b.doc.title + ' ») diffère de la balise <title>');

  // menu et choix de langue : relevés maintenant, avant de parcourir les sous-pages
  var tabs = b.els.tabs.innerHTML, lang = b.els.lang.innerHTML;
  // sous-pages (boutons de la rangée d'onglets) : rendues une à une et ajoutées à la suite, sous un titre
  var bar = /<div class="pills" role="tablist">([\s\S]*?)<\/div>/.exec(raw);
  if (bar) {
    var seen = (out.match(/<details>[\s\S]*?<\/details>/g) || []);
    var re = /<button class="pill( on)?"[^>]*\bdata-go="([^"]+)"[^>]*>([\s\S]*?)<\/button>/g, m;
    while ((m = re.exec(bar[1]))) {
      if (m[1]) continue;
      b.clickGo(m[2].replace(/&amp;/g, '&'));
      var part = b.html(), cut = part.indexOf('</div>', part.indexOf('<div class="pills" role="tablist">'));
      if (cut < 0) throw new Error('sous-page sans rangée d’onglets : ' + m[2]);
      part = part.slice(cut + 6).replace(/<details>[\s\S]*?<\/details>/g, function (d) { if (seen.indexOf(d) >= 0) return ''; seen.push(d); return d; })
        .replace(/ id="[\w-]+"/g, ''); // pas d'id en double dans la page
      out += '<section><h2 class="section-title">' + m[3].replace(/<span class="n">[\s\S]*?<\/span>/, '') + '</h2>' + part + '</section>';
    }
  }
  // carte : le texte seulement
  // illustrations des véhicules et des armes : décoratives, redessinées au chargement
  out = out.replace(/<div class="art"[^>]*><svg[\s\S]*?<\/svg><\/div>/g, '');
  out = out.replace(/<svg id="map"[\s\S]*?<\/svg>/, '').replace(/<div class="map-ctl">[\s\S]*?<\/div>/, '');
  if (/<svg|<image/.test(out)) throw new Error('il reste un dessin dans le contenu');
  if (/<input[^>]*\schecked/.test(out) || /class="[^"]*\bdone\b/.test(out)) throw new Error('le contenu dépend du visiteur (case cochée)');

  var res = {
    app: out,
    tabs: tabs.replace('data-tab="' + page.tab + '"', 'data-tab="' + page.tab + '" class="on" aria-current="page"'),
    lang: lang,
    disclaimer: esc(b.els.disclaimer.textContent)
  };
  // liens internes : adresses absolues du faux site -> chemins relatifs à la page ; chacun doit mener à une page qui existe
  var up = page.rel.split('/').length - 1, prefix = up ? new Array(up + 1).join('../') : './';
  Object.keys(res).forEach(function (k) {
    res[k] = res[k].replace(/((?:href|data-go)=")([^"]*)"/g, function (all, attr, u) {
      if (u.indexOf(SITE) !== 0) {
        if (u.indexOf(ORIGIN) === 0 || !/^(https?:|mailto:)/.test(u)) throw new Error('lien inattendu : ' + u);
        return all;
      }
      var p = u.slice(SITE.length), target = p.split('#')[0];
      if (!known[target]) throw new Error('lien vers une page qui n’existe pas : ' + p + ' (tools/pages.json et js/app.js ne nomment pas les pages de la même façon ?)');
      return attr + prefix + p + '"';
    });
    if (res[k].indexOf(ORIGIN) >= 0) throw new Error('il reste une adresse du faux site dans ' + k);
  });
  if (b.url().indexOf(here) !== 0) throw new Error('adresse inattendue après le rendu : ' + b.url());
  res.misses = b.misses();
  return res;
}

function main() {
  var list = pages(), known = {}, outputs = [], misses = {};
  list.forEach(function (p) { known[p.rel] = 1; });
  list.forEach(function (p) {
    var file = path.join(ROOT, p.rel, 'index.html'), res;
    try { res = render(p, known); } catch (e) { throw new Error((p.rel || '(accueil)') + ' : ' + e.message); }
    res.misses.forEach(function (k) { misses[k] = 1; });
    var html = fs.readFileSync(file, 'utf8');
    FILLED.forEach(function (id) {
      var n = 0;
      html = html.replace(new RegExp('(<(\\w+)\\b[^>]*\\bid="' + id + '"[^>]*>)[\\s\\S]*?(</\\2>)'), function (m, open, tag, close) { n++; return open + res[id] + close; });
      if (!n) throw new Error(p.rel + 'index.html : élément #' + id + ' introuvable');
    });
    outputs.push([file, html]);
  });
  outputs.forEach(function (o) { fs.writeFileSync(o[0], o[1]); }); // tout ou rien
  var miss = Object.keys(misses);
  if (miss.length) console.log('Textes de l’interface absents de js/i18n.js (affichés en français sur le site anglais) : ' + JSON.stringify(miss));
  console.log('pré-rendu : ok (' + outputs.length + ' pages)');
}

module.exports = { ROOT: ROOT, SITE: SITE, pages: pages, boot: boot, render: render };
if (require.main === module) {
  try { main(); } catch (e) { console.error('pré-rendu : ' + e.message); process.exit(1); }
}
