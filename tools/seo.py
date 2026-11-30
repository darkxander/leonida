#!/usr/bin/env python3
"""Référencement : remplit le bloc SEO des deux pages, et écrit sitemap.xml, robots.txt et 404.html.

Appelé par tools/build-data.sh avec l'adresse publique du site (SITE_URL, avec le / final).
"""
import datetime, html, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SITE = sys.argv[1]
assert SITE.startswith('https://') and SITE.endswith('/'), 'SITE_URL doit commencer par https:// et finir par /'
PAGES = {'fr': ('index.html', SITE, 'fr_FR', 'en_US'), 'en': ('en/index.html', SITE + 'en/', 'en_US', 'fr_FR')}
ALT = {'fr': 'Leonida Guide, guide de fans non officiel de GTA 6', 'en': 'Leonida Guide, unofficial GTA 6 fan guide'}

def block(lang, title, desc):
    path, url, loc, loc2 = PAGES[lang]
    e = lambda s: html.escape(s, quote=True)
    ld = {'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'Leonida Guide', 'url': url, 'inLanguage': lang, 'description': desc}
    lines = [
        '<link rel="canonical" href="%s">' % url,
        '<link rel="alternate" hreflang="fr" href="%s">' % SITE,
        '<link rel="alternate" hreflang="en" href="%sen/">' % SITE,
        '<link rel="alternate" hreflang="x-default" href="%s">' % SITE,
        '<link rel="icon" href="%sfavicon.svg" type="image/svg+xml">' % SITE,
        '<link rel="sitemap" type="application/xml" href="%ssitemap.xml">' % SITE,
        '<meta name="theme-color" content="#0d0b1a">',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="Leonida Guide">',
        '<meta property="og:title" content="%s">' % e(title),
        '<meta property="og:description" content="%s">' % e(desc),
        '<meta property="og:url" content="%s">' % url,
        '<meta property="og:locale" content="%s">' % loc,
        '<meta property="og:locale:alternate" content="%s">' % loc2,
        '<meta property="og:image" content="%sog.png">' % SITE,
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="%s">' % e(ALT[lang]),
        '<meta name="twitter:card" content="summary_large_image">',
        '<script type="application/ld+json">%s</script>' % json.dumps(ld, ensure_ascii=False).replace('</', '<\\/'),
    ]
    return '<!-- SEO:debut (bloc généré par tools/seo.py) -->\n  ' + '\n  '.join(lines) + '\n  <!-- SEO:fin -->'

for lang, (path, url, loc, loc2) in PAGES.items():
    p = os.path.join(ROOT, path)
    page = open(p, encoding='utf-8').read()
    title = html.unescape(re.search(r'<title>(.*?)</title>', page).group(1))
    desc = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', page).group(1))
    page, n = re.subn(r'<!-- SEO:debut.*?<!-- SEO:fin -->', lambda m: block(lang, title, desc), page, flags=re.S)
    if n != 1: sys.exit('%s : bloc SEO introuvable' % path)
    open(p, 'w', encoding='utf-8').write(page)

today = datetime.date.today().isoformat()
urls = ''.join('''  <url>
    <loc>%s</loc>
    <lastmod>%s</lastmod>
    <xhtml:link rel="alternate" hreflang="fr" href="%s"/>
    <xhtml:link rel="alternate" hreflang="en" href="%sen/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="%s"/>
  </url>
''' % (u, today, SITE, SITE, SITE) for u in (SITE, SITE + 'en/'))
open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls + '</urlset>\n')
# robots.txt n'est lu qu'à la racine d'un domaine : il ne sert que si le site a son propre nom de domaine
open(os.path.join(ROOT, 'robots.txt'), 'w', encoding='utf-8').write('User-agent: *\nAllow: /\n\nSitemap: %ssitemap.xml\n' % SITE)
open(os.path.join(ROOT, '404.html'), 'w', encoding='utf-8').write('''<!DOCTYPE html>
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
print('référencement : ok')
