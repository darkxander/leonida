#!/usr/bin/env node
/* Vérifie les pages générées et les adresses, sans navigateur : node tools/check-pages.js [ancien-app.js]
   (à lancer après ./tools/build-data.sh). Réutilise le faux navigateur de tools/prerender.js.
   Avec un ancien js/app.js (routes en #/onglet/sous-page) en argument, compare aussi son contenu, page par page,
   à celui du js/app.js actuel : mêmes textes, mêmes identifiants de cases à cocher. */
'use strict';
var fs = require('fs'), path = require('path'), P = require('./prerender.js');
var OLD = process.argv[2] || null, S = P.SITE, pages = P.pages(), byRel = {}, fails = 0, checks = 0;
pages.forEach(function (p) { byRel[p.rel] = p; });
function ok(cond, label, detail) { checks++; if (!cond) { fails++; console.log('  ECHEC ' + label + (detail ? ' : ' + detail : '')); } }
function eq(a, b, label) { ok(a === b, label, JSON.stringify(a) + ' au lieu de ' + JSON.stringify(b)); }
function page(rel) { return byRel[rel]; }
function ids(html) { return (html.match(/data-check="[^"]+"/g) || []).join(','); }
function search(b, q) { b.els.q.value = q; b.els.q.handlers.input.forEach(function (f) { f(); }); return b.els.results.innerHTML; }

/* Sous-pages à essayer, par onglet (noms français ; les sous-pages de « arsenal » ont un nom anglais sur le site anglais) */
var b0 = P.boot(page(''));
var SUBS = {
  reglages: b0.win.GTA6.settings.categories.map(function (c) { return c.id; }),
  chapitres: b0.win.GTA6.chapters.chapters.map(function (c) { return String(c.number); }),
  carte: ['p0', 'e12', 'l12'], astuces: ['money', 'debunked'], manette: ['velo'], arsenal: ['vehicules', 'armes']
};
var SUB_EN = { vehicules: 'vehicles', armes: 'weapons' };
function subFor(lang, s) { return lang === 'en' && SUB_EN[s] ? SUB_EN[s] : s; }

console.log('1. Toutes les pages : bon onglet, bonne langue, titre, dictionnaire, fichiers');
var contents = {}, allIds = { fr: [], en: [] };
pages.forEach(function (p) {
  var b = P.boot(p, { spy: true }), html = b.html(), src = b.source, name = p.rel || '(accueil)';
  contents[p.rel] = html;
  eq(b.win.GTA6_PAGE, p.tab, name + ' GTA6_PAGE');
  eq(b.win.GTA6_LANG, p.lang, name + ' GTA6_LANG');
  eq(b.doc.title, p.title, name + ' titre affiché');
  ok(src.indexOf('<html lang="' + p.lang + '">') >= 0, name + ' attribut lang');
  ok(/<h1>/.test(html), name + ' titre h1');
  eq(b.misses().join(' | '), '', name + ' textes absents du dictionnaire');
  eq(b.url(), S + p.rel, name + ' adresse inchangée');
  eq(b.log.push + b.log.replace + b.log.loads.length, 0, name + ' aucune navigation au chargement');
  var css = /<link rel="stylesheet" href="([^"?]+)/.exec(src);
  ok(css && fs.existsSync(path.resolve(P.ROOT, p.rel, css[1])), name + ' feuille de style');
  ok(p.rel === '' || src.indexOf('ne pas la modifier à la main') >= 0, name + ' mention « page générée »');
  var stamps = src.match(/\?v=\d+/g) || [];
  ok(stamps.length >= 14 && stamps.every(function (x) { return x === stamps[0]; }), name + ' numéro de version');
  // balises de référencement
  var other = pages.filter(function (x) { return x.tab === p.tab && x.lang !== p.lang; })[0], fr = p.lang === 'fr' ? p : other, en = p.lang === 'en' ? p : other;
  var site = /<link rel="sitemap"[^>]*href="([^"]*)sitemap\.xml"/.exec(src)[1];
  ok(src.indexOf('<link rel="canonical" href="' + site + p.rel + '">') >= 0, name + ' adresse canonique');
  ok(src.indexOf('hreflang="fr" href="' + site + fr.rel + '"') >= 0 && src.indexOf('hreflang="en" href="' + site + en.rel + '"') >= 0 && src.indexOf('hreflang="x-default" href="' + site + fr.rel + '"') >= 0, name + ' hreflang');
  ok(src.indexOf('<meta property="og:url" content="' + site + p.rel + '">') >= 0, name + ' og:url');
  var ld = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(src);
  try { JSON.parse(ld[1]); } catch (e) { ok(false, name + ' JSON-LD'); }
  var desc = /<meta name="description" content="([^"]*)"/.exec(src)[1];
  ok(desc.length >= 70 && desc.length <= 200, name + ' description', desc.length + ' caractères');
  // contenu pré-rendu : présent, sans rien qui dépende du visiteur, liens relatifs qui mènent à des pages existantes
  var main = /<main id="app"[^>]*>([\s\S]*?)<\/main>/.exec(src)[1];
  ok(/<h1>/.test(main), name + ' contenu pré-rendu');
  ok(!/<input[^>]*\schecked|<svg|<image/.test(main), name + ' pré-rendu sans case cochée ni dessin');
  var h1a = /<h1>([\s\S]*?)<\/h1>/.exec(main), h1b = /<h1>([\s\S]*?)<\/h1>/.exec(html);
  ok(h1a && h1b && h1a[1] === h1b[1], name + ' même titre h1 pré-rendu et affiché');
  eq((main.match(/<h1>/g) || []).length, 1, name + ' un seul h1 pré-rendu');
  (src.match(/(?:href|data-go)="\.[^"]*"/g) || []).forEach(function (a) {
    var u = new URL(/"([^"]*)"/.exec(a)[1], S + p.rel).href.split('#')[0];
    if (/\.(css|js)$/.test(u.split('?')[0])) return;
    ok(u.indexOf(S) === 0 && byRel[u.slice(S.length)], name + ' lien pré-rendu', a);
  });
  // liens produits par l'application : absolus, vers des pages existantes de la même langue (sauf le choix de langue)
  var links = (html + b.els.tabs.innerHTML + b.els.sitelinks.innerHTML + search(b, 'hdr') + search(b, 'police')).match(/(?:href|data-go)="[^"]*"/g) || [];
  links.forEach(function (a) {
    var u = /"([^"]*)"/.exec(a)[1];
    if (/^(https?:\/\/(?!prerendu)|mailto:)/.test(u)) return;
    var t = byRel[u.split('#')[0].slice(S.length)];
    ok(u.indexOf(S) === 0 && t && t.lang === p.lang, name + ' lien interne', a);
  });
  eq(b.els.brand.attrs.href, S + (p.lang === 'en' ? 'en/' : ''), name + ' lien du logo');
  // sous-pages : adresse en /onglet/#sous-page, sans rechargement
  (SUBS[p.tab] || []).forEach(function (s) {
    var sub = subFor(p.lang, s), d = P.boot(p, { hash: '#' + sub });
    contents[p.rel + '#' + sub] = d.html();
    allIds[p.lang].push(p.tab + '/' + s + '=' + ids(d.html()));
    eq(d.url(), S + p.rel + '#' + sub, name + '#' + sub + ' adresse');
    eq(d.doc.title, p.title, name + '#' + sub + ' titre');
  });
  if (!SUBS[p.tab]) allIds[p.lang].push(p.tab + '=' + ids(html));
});
eq(JSON.stringify(allIds.fr), JSON.stringify(allIds.en), 'mêmes identifiants de cases en français et en anglais');
console.log('   cases à cocher relevées : ' + allIds.fr.join(',').split('data-check').length);

console.log('2. Anciennes adresses (#/onglet/sous-page) : remplacées sans rechargement');
[ // [page chargée, fichier, hash, adresse attendue]
  ['', null, '#/reglages/conduite', 'reglages/#conduite'],
  ['en/', null, '#/settings/conduite', 'en/settings/#conduite'],
  ['en/', 'en/index.html', '#/garage/weapons', 'en/garage/#weapons'],
  ['', null, '#/carte/e12', 'carte/#e12'],
  ['', null, '#/carte/l12', 'carte/#l12'],
  ['', null, '#/settings/conduite', 'reglages/#conduite'],
  ['', null, '#/garage/weapons', 'arsenal/#armes'],
  ['en/', null, '#/arsenal/armes', 'en/garage/#weapons'],
  ['en/', null, '#/chapitres/3', 'en/chapters/#3'],
  ['', null, '#/chapitres/3', 'chapitres/#3'],
  ['', null, '#/astuces/money', 'astuces/#money'],
  ['', null, '#/manette/velo', 'manette/#velo'],
  ['', null, '#/trophees', 'trophees/'],
  ['', null, '#/mentions', 'mentions/'],
  ['en/', null, '#/legal', 'en/legal/'],
  ['', null, '#/', ''], ['', 'index.html', '#/accueil', ''], ['en/', null, '#/home', 'en/'], ['', null, '#/nimporte', ''],
  ['reglages/', null, '#/chapitres/3', 'chapitres/#3'],
  ['en/map/', null, '#/tips/money', 'en/tips/#money']
].forEach(function (c) {
  var p = page(c[0]), label = '/' + (c[1] || c[0]) + c[2];
  var b = P.boot(p, { path: c[1] || c[0], hash: c[2] });
  eq(b.url(), S + c[3], label);
  eq(b.log.replace + '/' + b.log.push + '/' + b.log.loads.length, '1/0/0', label + ' replaceState seul');
  var want = contents[c[3]] || contents[c[3].split('#')[0]];
  ok(b.html() === want, label + ' contenu de ' + c[3]);
  eq(b.doc.title, page(c[3].split('#')[0]).title, label + ' titre');
});
(function () { // ancienne adresse saisie après le chargement
  var b = P.boot(page('reglages/'));
  b.setHash('#/trophees');
  eq(b.url(), S + 'trophees/', 'hashchange vers #/trophees');
  ok(b.html() === contents['trophees/'], 'hashchange vers #/trophees : contenu');
})();

console.log('3. Choix de la langue');
[['arsenal/', '#armes', 'en/garage/#weapons'], ['en/garage/', '#weapons', 'arsenal/#armes'], ['arsenal/', '#vehicules', 'en/garage/#vehicles'], ['arsenal/', '', 'en/garage/'],
  ['chapitres/', '#3', 'en/chapters/#3'], ['reglages/', '', 'en/settings/'], ['reglages/', '#conduite', 'en/settings/#conduite'], ['en/map/', '#e12', 'carte/#e12'],
  ['', '', 'en/'], ['en/', '', ''], ['mentions/', '', 'en/legal/'], ['en/trophies/', '', 'trophees/']].forEach(function (c) {
  var p = page(c[0]), b = P.boot(p, { hash: c[1] }), other = p.lang === 'fr' ? 'en' : 'fr';
  var m = new RegExp('<a href="([^"]*)" lang="' + other + '"').exec(b.els.lang.innerHTML), me = new RegExp('<a href="([^"]*)" lang="' + p.lang + '"').exec(b.els.lang.innerHTML);
  eq(m && m[1], S + c[2], 'langue : ' + c[0] + c[1]);
  eq(me && me[1], S + c[0] + c[1], 'langue courante : ' + c[0] + c[1]);
  ok(!b.clickLink(m[1]), 'le lien vers l’autre langue recharge la page');
});

console.log('4. Navigation sans rechargement');
['reglages/', 'en/garage/'].forEach(function (rel) {
  var p = page(rel), b = P.boot(p), home = p.lang === 'en' ? 'en/' : '', map = p.lang === 'en' ? 'en/map/' : 'carte/', chap = p.lang === 'en' ? 'en/chapters/' : 'chapitres/';
  b.win.scrollY = 321;
  ok(b.clickLink(S + map), rel + ' clic sur un onglet intercepté');
  eq(b.url(), S + map, rel + ' adresse après le clic');
  eq(b.log.push + '/' + b.log.loads.length, '1/0', rel + ' pushState sans rechargement');
  ok(b.html() === contents[map], rel + ' contenu de la carte');
  eq(b.doc.title, page(map).title, rel + ' titre de la carte');
  eq(b.els.app.focused, 1, rel + ' focus sur le contenu au changement d’onglet');
  eq(b.log.scrolls[b.log.scrolls.length - 1], 0, rel + ' retour en haut au changement d’onglet');
  ok(/aria-current="true"/.test(b.els.lang.innerHTML) && b.els.lang.innerHTML.indexOf('href="' + S + (p.lang === 'en' ? 'carte/' : 'en/map/') + '"') >= 0, rel + ' choix de langue mis à jour');
  // les liens restent absolus après le changement d'adresse
  ok((b.html().match(/(?:href|data-go)="(?!https?:|mailto:)[^"]*"/g) || []).length === 0, rel + ' aucun lien relatif après pushState');
  // « Voir sur la carte », résultat de recherche, lien relatif, pied de page
  ok(b.clickLink(S + map + '#e12') && b.url() === S + map + '#e12' && b.html() === contents[map + '#e12'], rel + ' lien avec sous-page');
  b.win.scrollY = 222;
  ok(b.clickLink('../' + chap.replace(/^en\//, '') + '#3') && b.url() === S + chap + '#3' && b.html() === contents[chap + '#3'], rel + ' lien relatif résolu depuis l’adresse courante');
  // sous-page par bouton data-go : la position de lecture est gardée, le focus ne bouge pas
  var f = b.els.app.focused;
  b.win.scrollY = 555; b.clickGo(S + chap + '#2');
  eq(b.url(), S + chap + '#2', rel + ' data-go');
  ok(b.html() === contents[chap + '#2'], rel + ' data-go contenu');
  eq(b.log.scrolls[b.log.scrolls.length - 1], 555, rel + ' position gardée quand seule la sous-page change');
  eq(b.els.app.focused, f, rel + ' pas de déplacement du focus pour une sous-page');
  // bouton Précédent : popstate et hashchange arrivent ensemble, une seule mise à jour
  var n = b.log.scrolls.length;
  b.back(S + chap + '#3'); b.fire('hashchange');
  ok(b.html() === contents[chap + '#3'], rel + ' retour arrière (sous-page)');
  eq(b.log.scrolls.length, n + 1, rel + ' un seul affichage pour popstate + hashchange');
  b.back(S + rel);
  ok(b.html() === contents[rel], rel + ' retour arrière (onglet)');
  eq(b.doc.title, p.title, rel + ' titre après retour arrière');
  b.setHash('#' + (rel === 'reglages/' ? 'audio' : 'weapons'));
  ok(b.html() === contents[rel + '#' + (rel === 'reglages/' ? 'audio' : 'weapons')], rel + ' hash saisi à la main');
  ok(b.clickLink(S + home) && b.url() === S + home && b.html() === contents[home], rel + ' lien du logo vers l’accueil');
  ok(b.clickLink(S + home + 'index.html') && b.html() === contents[home], rel + ' index.html reconnu');
  eq(b.log.loads.length, 0, rel + ' aucun rechargement');
  // clics que le navigateur doit garder
  var u = S + map, before = b.url();
  ok(!b.clickLink(u, { ctrl: true }) && !b.clickLink(u, { meta: true }) && !b.clickLink(u, { shift: true }) && !b.clickLink(u, { alt: true }) && !b.clickLink(u, { button: 1 }), rel + ' clics modifiés laissés au navigateur');
  ok(!b.clickLink(u, { target: '_blank' }) && !b.clickLink(u, { download: true }), rel + ' target=_blank et téléchargement laissés au navigateur');
  ok(!b.clickLink('https://map.gtadb.org') && !b.clickLink('mailto:a@b.fr?subject=x') && !b.clickLink(S + 'sitemap.xml') && !b.clickLink(S + 'tiles/0/0_0.jpg') && !b.clickLink('blob:' + S + 'abc') && !b.clickLink('https://ailleurs.invalid/site/carte/'), rel + ' liens externes, mailto et fichiers laissés au navigateur');
  eq(b.url(), before, rel + ' adresse inchangée par ces clics');
});
(function () { // les cases cochées par le visiteur sont toujours lues dans le navigateur
  var id = /data-check="([^"]+)"/.exec(contents['trophees/'])[1], store = { 'leonida-checks': '{"' + id + '":1}' };
  var b = P.boot(page('trophees/'), { store: store });
  ok(new RegExp('data-check="' + id + '" checked').test(b.html()), 'case cochée relue depuis le navigateur');
})();
ok(/ROOT \+ 'tiles\/'/.test(fs.readFileSync(path.join(P.ROOT, 'js/app.js'), 'utf8')), 'tuiles de la carte chargées depuis la racine absolue');
var sm = fs.readFileSync(path.join(P.ROOT, 'sitemap.xml'), 'utf8');
eq((sm.match(/<loc>/g) || []).length, pages.length, 'sitemap.xml : une adresse par page');
pages.forEach(function (p) { ok(sm.indexOf('/' + p.rel + '</loc>') >= 0, 'sitemap.xml : ' + p.rel); });

if (OLD) {
  console.log('5. Comparaison avec l’ancien js/app.js : ' + OLD);
  var SLUG = {};
  pages.forEach(function (p) { SLUG[p.lang + '/' + (p.slug || (p.lang === 'en' ? 'home' : 'accueil'))] = p; });
  ['fr', 'en'].forEach(function (lang) {
    var home = lang === 'en' ? 'en/' : '', o = P.boot(page(home), { app: OLD }), n = 0, oldIds = [];
    function conv(html) { // anciens liens -> nouveaux
      return html.replace(/((?:href|data-go)=")#\/([^"\/]*)(?:\/([^"]*))?"/g, function (m, a, slug, sub) {
        var t = SLUG[lang + '/' + slug];
        return t ? a + S + t.rel + (sub ? '#' + sub : '') + '"' : m;
      });
    }
    pages.filter(function (p) { return p.lang === lang; }).forEach(function (p) {
      var slug = p.slug || (lang === 'en' ? 'home' : 'accueil');
      [null].concat(SUBS[p.tab] || []).forEach(function (s) {
        var sub = s && subFor(lang, s);
        o.setHash('#/' + slug + (sub ? '/' + sub : ''));
        var want = conv(o.html()), got = sub ? contents[p.rel + '#' + sub] : P.boot(p).html();
        n++;
        if (s || !SUBS[p.tab]) oldIds.push(p.tab + (s ? '/' + s : '') + '=' + ids(want));
        if (want !== got) { var i = 0; while (i < want.length && want[i] === got[i]) i++; ok(false, lang + ' ' + p.rel + (sub ? '#' + sub : ''), '\n    ancien : ' + want.slice(Math.max(0, i - 80), i + 100) + '\n    actuel : ' + got.slice(Math.max(0, i - 80), i + 100)); } else ok(true);
      });
    });
    eq(JSON.stringify(oldIds), JSON.stringify(allIds[lang]), lang + ' : identifiants de cases identiques à l’ancien code');
    ['hdr', 'thrax', 'police', 'chap', 'super'].forEach(function (q) {
      var nb = P.boot(page(home));
      ok(conv(search(o, q)) === search(nb, q) && search(nb, q).length > 50, lang + ' recherche « ' + q + ' »');
    });
    console.log('   ' + lang + ' : ' + n + ' pages et sous-pages comparées');
  });
}
console.log(fails ? 'ECHEC : ' + fails + ' vérification(s) sur ' + checks : 'OK : ' + checks + ' vérifications');
process.exit(fails ? 1 : 0);
