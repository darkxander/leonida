#!/usr/bin/env python3
"""Pages et référencement : une page statique par onglet et par langue, à partir de index.html.

Appelé par tools/build-data.sh avec l'adresse publique du site (SITE_URL, avec le / final).

- index.html est le modèle, modifié à la main ; c'est aussi la page d'accueil française.
- tools/pages.json donne, pour chaque onglet, le nom de son dossier, son titre et sa description dans les deux langues.
- Ce script écrit reglages/index.html, en/index.html, en/settings/index.html… (langue, chemins selon la profondeur,
  données de data/en/ pour l'anglais, titre, description, bloc SEO), puis sitemap.xml, robots.txt et 404.html.
- Le contenu visible (<main>, menu) est vidé ici ; tools/prerender.js le remplit ensuite si node est disponible.
"""
import datetime, html, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SITE = sys.argv[1]
assert SITE.startswith('https://') and SITE.endswith('/'), 'SITE_URL doit commencer par https:// et finir par /'
LANGS = ('fr', 'en')
LOCALE = {'fr': 'fr_FR', 'en': 'en_US'}
ALT = {'fr': 'Leonida Guide, guide de fans non officiel de GTA 6', 'en': 'Leonida Guide, unofficial GTA 6 fan guide'}
HOME = {'fr': 'Accueil', 'en': 'Home'}
# Éléments remplis par tools/prerender.js, vidés ici pour que la page ne garde jamais un contenu périmé
PRERENDERED = ('tabs', 'lang', 'app', 'disclaimer')
GENERATED = '<!-- Page générée par tools/build-data.sh à partir de index.html : ne pas la modifier à la main. -->\n'

PAGES = json.load(open(os.path.join(ROOT, 'tools', 'pages.json'), encoding='utf-8'))['pages']
for pg in PAGES:
    for lang in LANGS:
        for k in ('slug', 'title', 'description'):
            assert isinstance(pg[lang].get(k), str), 'tools/pages.json : %s.%s.%s manquant' % (pg['tab'], lang, k)
        assert re.fullmatch(r'[a-z0-9-]*', pg[lang]['slug']), 'tools/pages.json : slug invalide pour %s' % pg['tab']
assert PAGES[0]['tab'] == 'accueil' and PAGES[0]['fr']['slug'] == '' and PAGES[0]['en']['slug'] == '', 'tools/pages.json : l’accueil doit venir en premier, sans slug'
assert all(pg[lang]['slug'] for pg in PAGES[1:] for lang in LANGS), 'tools/pages.json : seul l’accueil peut avoir un slug vide'
for lang in LANGS:
    slugs = [pg[lang]['slug'] for pg in PAGES]
    assert len(set(slugs)) == len(slugs), 'tools/pages.json : deux onglets ont le même slug (%s)' % lang
assert not any(pg['fr']['slug'] == 'en' for pg in PAGES), 'tools/pages.json : « en » est réservé au site anglais'


def rel(pg, lang):
    """Chemin de la page depuis la racine du site : '', 'reglages/', 'en/', 'en/settings/'."""
    return ('en/' if lang == 'en' else '') + (pg[lang]['slug'] + '/' if pg[lang]['slug'] else '')

def url(pg, lang):
    return SITE + rel(pg, lang)

def e(s):
    return html.escape(s, quote=True)

def script_json(o):
    return json.dumps(o, ensure_ascii=False).replace('</', '<\\/')

def seo_block(pg, lang):
    me, other = pg[lang], LANGS[1 - LANGS.index(lang)]
    u, home = url(pg, lang), url(PAGES[0], lang)
    site = {'@type': 'WebSite', '@id': home + '#site', 'name': 'Leonida Guide', 'url': home, 'inLanguage': lang, 'description': PAGES[0][lang]['description']}
    if pg is PAGES[0]:
        graph = [site]
    else:
        graph = [site,
                 {'@type': 'WebPage', '@id': u + '#page', 'url': u, 'name': me['title'], 'description': me['description'], 'inLanguage': lang,
                  'isPartOf': {'@id': home + '#site'}, 'breadcrumb': {'@id': u + '#fil'}},
                 {'@type': 'BreadcrumbList', '@id': u + '#fil', 'itemListElement': [
                     {'@type': 'ListItem', 'position': 1, 'name': HOME[lang], 'item': home},
                     {'@type': 'ListItem', 'position': 2, 'name': re.split(r' — | : |: ', me['title'])[0], 'item': u}]}]
    lines = [
        '<link rel="canonical" href="%s">' % u,
        '<link rel="alternate" hreflang="fr" href="%s">' % url(pg, 'fr'),
        '<link rel="alternate" hreflang="en" href="%s">' % url(pg, 'en'),
        '<link rel="alternate" hreflang="x-default" href="%s">' % url(pg, 'fr'),
        '<link rel="icon" href="%sfavicon.svg" type="image/svg+xml">' % SITE,
        '<link rel="sitemap" type="application/xml" href="%ssitemap.xml">' % SITE,
        '<meta name="theme-color" content="#0d0b1a">',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="Leonida Guide">',
        '<meta property="og:title" content="%s">' % e(me['title']),
        '<meta property="og:description" content="%s">' % e(me['description']),
        '<meta property="og:url" content="%s">' % u,
        '<meta property="og:locale" content="%s">' % LOCALE[lang],
        '<meta property="og:locale:alternate" content="%s">' % LOCALE[other],
        '<meta property="og:image" content="%sog.png">' % SITE,
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="%s">' % e(ALT[lang]),
        '<meta name="twitter:card" content="summary_large_image">',
        '<script type="application/ld+json">%s</script>' % script_json({'@context': 'https://schema.org', '@graph': graph}),
        # titres de tous les onglets dans la langue de la page : js/app.js s'en sert quand on change d'onglet sans recharger
        '<script>window.GTA6_TITLES = %s;</script>' % script_json({p['tab']: p[lang]['title'] for p in PAGES}),
    ]
    return '<!-- SEO:debut (bloc généré par tools/seo.py) -->\n  ' + '\n  '.join(lines) + '\n  <!-- SEO:fin -->'


def build(template, pg, lang):
    """Page d'un onglet dans une langue, à partir du modèle (index.html)."""
    page = [template]
    where = rel(pg, lang) + 'index.html'

    def sub(pattern, repl, count=1, flags=0):
        """Remplace et vérifie que le motif a bien été trouvé le nombre de fois attendu (sinon index.html a changé)."""
        page[0], n = re.subn(pattern, repl, page[0], flags=flags)
        if n != count:
            sys.exit('%s : motif trouvé %d fois au lieu de %d dans index.html : %s' % (where, n, count, pattern))

    depth = rel(pg, lang).count('/')
    base = '../' * depth
    sub(r'<html lang="[a-z]+">', '<html lang="%s">' % lang)
    sub(r'<title>.*?</title>', lambda m: '<title>%s</title>' % e(pg[lang]['title']))
    sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + e(pg[lang]['description']) + m.group(2))
    sub(r'<!-- SEO:debut.*?<!-- SEO:fin -->', lambda m: seo_block(pg, lang), flags=re.S)
    sub(r"window\.GTA6_LANG = '[a-z]*'; window\.GTA6_BASE = '[./]*'; window\.GTA6_PAGE = '[a-z]*';",
        "window.GTA6_LANG = '%s'; window.GTA6_BASE = '%s'; window.GTA6_PAGE = '%s';" % (lang, base, pg['tab']))
    # le logo mène à l'accueil de la langue
    sub(r'(<a class="brand" id="brand" href=")[^"]*(")', lambda m: m.group(1) + ('../' if pg[lang]['slug'] else './') + m.group(2))
    for i in PRERENDERED:
        sub(r'(<(\w+)\b[^>]*\bid="%s"[^>]*>).*?(</\2>)' % i, r'\1\3', flags=re.S)
    if lang == 'en':
        # données traduites (data/en/), et dictionnaire de l'interface chargé avant app.js
        page[0] = re.sub(r'src="data/(\w+)\.js', lambda m: 'src="data/en/%s.js' % m.group(1) if os.path.exists(os.path.join(ROOT, 'data', 'en', m.group(1) + '.js')) else m.group(0), page[0])
        sub(r'( *)<script src="js/app\.js(\?v=\d+)?"></script>', lambda m: '%s<script src="js/i18n.js%s"></script>\n%s' % (m.group(1), m.group(2) or '', m.group(0)))
    if pg is PAGES[0] and lang == 'fr':
        return page[0]  # index.html : le modèle lui-même, chemins inchangés
    # fichiers du site, à remonter d'autant de dossiers que la page est profonde
    page[0] = re.sub(r'\b(href|src)="(css|js|data)/', lambda m: '%s="%s%s/' % (m.group(1), base, m.group(2)), page[0])
    sub(r'<!DOCTYPE html>\n', '<!DOCTYPE html>\n' + GENERATED)
    left = re.search(r'\b(?:href|src)="(?!\.\./|\./|https?:|#)[^"]*"', page[0])
    if left:
        sys.exit('%s : il reste un chemin relatif non converti : %s' % (where, left.group(0)))
    return page[0]


def write(path, text):
    p = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(text)


template = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
out = [(rel(pg, lang) + 'index.html', build(template, pg, lang)) for pg in PAGES for lang in LANGS]
for path, text in out:  # rien n'est écrit si une page a échoué
    write(path, text)

today = datetime.date.today().isoformat()
urls = ''.join('''  <url>
    <loc>%s</loc>
    <lastmod>%s</lastmod>
    <xhtml:link rel="alternate" hreflang="fr" href="%s"/>
    <xhtml:link rel="alternate" hreflang="en" href="%s"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="%s"/>
  </url>
''' % (url(pg, lang), today, url(pg, 'fr'), url(pg, 'en'), url(pg, 'fr')) for pg in PAGES for lang in LANGS)
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls + '</urlset>\n')
# robots.txt n'est lu qu'à la racine d'un domaine : il ne sert que si le site a son propre nom de domaine
write('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: %ssitemap.xml\n' % SITE)
write('404.html', '''<!DOCTYPE html>
<!-- Page générée par tools/seo.py : ne pas la modifier à la main. -->
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Page introuvable — Leonida Guide</title>
  <link rel="icon" href="%(s)sfavicon.svg" type="image/svg+xml">
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0d0b1a; color: #f3f0ff; font: 18px/1.6 system-ui, sans-serif; text-align: center; padding: 24px; }
    a { display: inline-block; margin: 8px; padding: 10px 20px; border-radius: 999px; background: linear-gradient(100deg, #ff4fa3, #ff9a4d); color: #1a0b1c; font-weight: 700; text-decoration: none; }
    p { color: #a9a2cf; }
  </style>
</head>
<body>
  <main>
    <h1>Page introuvable</h1>
    <p>Cette adresse n’existe pas ou a changé. <span lang="en">This page does not exist or has moved.</span></p>
    <a href="%(s)s">Retour au guide</a>
    <a href="%(s)sen/" lang="en" hreflang="en">Back to the guide</a>
  </main>
</body>
</html>
''' % {'s': SITE})
print('pages et référencement : ok (%d pages)' % len(out))
