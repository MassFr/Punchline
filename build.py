"""Génère le site Punchline.

dist/punchline.html  : fichier unique (navigation par #), pour l'aperçu dans Claude
dist/github/         : site complet pour GitHub Pages (adresses en /Punchline/...)
dist/netlify/        : site complet pour Netlify (adresses à la racine)
"""
import hashlib, html as H, json, pathlib, re, shutil, subprocess

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / 'src'
DIST = ROOT / 'dist'
JS_FILES = ['data.js', 'routes.js', 'core.js', 'views.js', 'games.js', 'tier.js', 'main.js']
GA_ID = 'G-PZVXJFFPZB'   # identifiant de mesure Google Analytics (G-XXXXXXX), vide = pas d'Analytics
FONTS = ['unbounded-latin-600-normal.woff2', 'unbounded-latin-800-normal.woff2', 'archivo-latin-400-normal.woff2', 'archivo-latin-500-normal.woff2', 'archivo-latin-600-normal.woff2', 'archivo-latin-700-normal.woff2']
STATIC = ['og.png', 'icon.png', 'favicon.png', 'favicon.ico', 'google8125030e0dc8c065.html']   # copiés depuis ROOT/static

tpl = (SRC / 'index.html').read_text()
css = (SRC / 'style.css').read_text()
js = '\n'.join((SRC / f).read_text() for f in JS_FILES)
data = json.loads(subprocess.run(['node', str(ROOT / 'tools' / 'pages.js')], capture_output=True, text=True, check=True).stdout)
pages, routes, foot, SITE = data['pages'], data['routes'], data['foot'], data['SITE_URL']
import random
WALL = random.sample(data['wall'], 18)   # pochettes du mur d'accueil, préchargées
ver = hashlib.sha1((js + css).encode()).hexdigest()[:10]
esc = lambda s: H.escape(s, quote=True)


def link(route, base):
    return '#' + route if base is None else base + routes.get(route, '')


def fix_links(s, base):
    s = re.sub(r'@@(.*?)@@', lambda m: link(m.group(1), base), s)
    if base is not None:   # en-tête du modèle : href="#route" -> vraie adresse
        s = re.sub(r'href="#([^"]*)"', lambda m: f'href="{link(m.group(1), base)}"', s)
    return s


def footer():
    col = lambda title, items: f'<div><h2 class="fh">{title}</h2><ul>' + ''.join(f'<li><a href="@@{r}@@">{esc(t)}</a></li>' for r, t in items) + '</ul></div>'
    return ('<footer class="site-foot"><div class="wrap"><div class="cols">'
            + col('Le site', [('', 'Accueil'), ('blindtest', 'Blindtest'), ('jeux', 'Mini-jeux'), ('tierlist', 'Tierlist'), ('classements', 'Classements')])
            + col('Blindtests', foot['blind'] + [('bt-custom', 'Crée ton blindtest')])
            + col('Mini-jeux', foot['games'][:8]) + col('Encore plus de jeux', foot['games'][8:])
            + col('Tierlists', foot['tiers'])
            + '</div><p class="tag">Punchline · blindtests et jeux musicaux : rap, rock, variété, chanson française. Gratuit, sans compte.' + (' · <button type="button" data-cookies>Cookies</button>' if GA_ID else '') + '</p></div></footer>')


def meta(p):
    url = SITE + p['path']
    t, d = esc(p['title']), esc(p['desc'])
    ld = {'@context': 'https://schema.org'}
    if p['route'] == '':
        ld.update({'@type': 'WebApplication', 'name': 'Punchline', 'url': SITE, 'description': p['desc'], 'applicationCategory': 'GameApplication',
                   'inLanguage': 'fr', 'operatingSystem': 'Tous (navigateur web)', 'isAccessibleForFree': True, 'image': SITE + 'og.png',
                   'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'EUR'}})
    else:
        crumbs = p['crumbs'] + [[p['route'], re.sub(r'<.*?>', '', p['html'].split('</h1>')[0]).strip()]]
        ld.update({'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'name': H.unescape(n), 'item': SITE + routes.get(r, '')} for i, (r, n) in enumerate(crumbs)]})
    rob = 'index,follow,max-image-preview:large' if p['index'] else 'noindex,follow'
    return f'''<title>{t}</title>
<meta name="description" content="{d}">
<meta name="robots" content="{rob}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Punchline">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Punchline — blindtests, mini-jeux et tierlists">
<meta property="og:locale" content="fr_FR">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{t}">
<meta name="twitter:description" content="{d}">
<meta name="twitter:image" content="{SITE}og.png">
<link rel="icon" href="{SITE}favicon.ico?v=4" sizes="any"><link rel="icon" type="image/png" href="{SITE}favicon.png?v=4">
<link rel="apple-touch-icon" href="{SITE}icon.png?v=4">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>'''


def page(p, base):
    """base=None : fichier unique ; sinon chemin de base (ex. /Punchline/)."""
    head_extra = ''
    if p['route'] == '':   # accueil : les pochettes du mur se chargent en même temps que la page
        cols = [WALL[0:6], WALL[6:12], WALL[12:18]]
        first = [c[k] for k in range(3) for c in cols]
        head_extra = ('<link rel="preconnect" href="https://is1-ssl.mzstatic.com">'
                      + ''.join(f'<link rel="preload" as="image" href="{w["u"]}" fetchpriority="{"high" if i < 6 else "low"}">' for i, w in enumerate(first))
                      + f'<script>window.PL_WALL={json.dumps([w["n"] for w in WALL], ensure_ascii=False)}</script>')
    else:
        head_extra = '<link rel="preconnect" href="https://is1-ssl.mzstatic.com">'
    if base is None:
        gf = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
              '<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Unbounded:wght@600;800&display=swap" rel="stylesheet">')
        assets_css, assets_js = gf + '<style>' + re.sub(r"@font-face\{[^}]*\}\n", '', css) + '</style>', f'<script>{js}</script>'
    else:
        assets_css = (f'<link rel="preload" as="font" type="font/woff2" href="{base}assets/fonts/unbounded-latin-800-normal.woff2" crossorigin>'
                      f'<link rel="preload" as="font" type="font/woff2" href="{base}assets/fonts/archivo-latin-500-normal.woff2" crossorigin>'
                      f'<link rel="stylesheet" href="{base}assets/style.css?v={ver}">')
        assets_js = f'<script>window.PL_BASE={json.dumps(base)};window.PL_GA={json.dumps(GA_ID)}</script><script defer src="{base}assets/app.js?v={ver}"></script>'
    out = (tpl.replace('<!--META-->', meta(p)).replace('<!--CONTENT-->', p['html']).replace('<!--FOOT-->', footer())
           .replace('VOLICON', ''))
    out = fix_links(out, base)
    out = out.replace('<!--FONTS-->', '')
    return out.replace('<!--CSS-->', head_extra + assets_css).replace('<!--JS-->', assets_js)


def site(dirname, base):
    d = DIST / dirname
    shutil.rmtree(d, ignore_errors=True)
    (d / 'assets').mkdir(parents=True)
    (d / 'assets' / 'app.js').write_text(js)
    (d / 'assets' / 'style.css').write_text(css.replace('FONTBASE', base + 'assets/fonts/'))
    (d / 'assets' / 'fonts').mkdir()
    for f in FONTS:
        shutil.copy(ROOT / 'static' / 'fonts' / f, d / 'assets' / 'fonts' / f)
    for p in pages:
        f = d / p['path'] / 'index.html'
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(page(p, base))
    # page de secours : adresses non générées (tierlists perso, liens partagés...)
    nf = dict(pages[0], route='?', path='', title='Punchline', index=False,
              html='<h1>Punchline</h1><p>Chargement de la page…</p>', crumbs=[])
    (d / '404.html').write_text(page(nf, base))
    for s in STATIC:
        if (ROOT / 'static' / s).exists():
            shutil.copy(ROOT / 'static' / s, d / s)
    today = __import__('datetime').date.today().isoformat()
    urls = ''.join(f'<url><loc>{SITE}{p["path"]}</loc><lastmod>{today}</lastmod></url>' for p in pages if p['index'])
    (d / 'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>\n')
    (d / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n')
    return d


DIST.mkdir(exist_ok=True)
(DIST / 'app.js').write_text(js)
(DIST / 'punchline.html').write_text(page(pages[0], None))
site('github', '/Punchline/')
site('netlify', '/')
print(f'{len(pages)} pages, {sum(p["index"] for p in pages)} indexables, version {ver}')
