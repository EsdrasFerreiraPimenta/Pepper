#!/usr/bin/env python3
"""Copies the public files to dist/ (no framework, nothing is compiled).

    python3 publish.py                                   # preview build
    python3 publish.py https://your-project.pages.dev    # adds canonical, sitemap and social image address
"""
import datetime, pathlib, shutil, sys

root = pathlib.Path(__file__).parent
dist = root / 'dist'
site = sys.argv[1].rstrip('/') if len(sys.argv) > 1 else ''
if site and not site.startswith('https://'):
    sys.exit('The address must start with https://')

shutil.rmtree(dist, ignore_errors=True)
dist.mkdir()
for name in ['index.html', '404.html', 'llms.txt', 'styles.css', 'script.js', 'i18n.js', 'map.js', 'favicon.ico', '_headers']:
    shutil.copy(root / name, dist / name)
shutil.copytree(root / 'assets', dist / 'assets')

robots = 'User-agent: *\nAllow: /\n'
if site:
    page = (dist / 'index.html').read_text(encoding='utf-8')
    extra = (f'  <link rel="canonical" href="{site}/">\n'
             f'  <meta property="og:url" content="{site}/">\n'
             f'  <meta property="og:image" content="{site}/assets/share.jpg">\n'
             '  <meta property="og:image:width" content="1200">\n'
             '  <meta property="og:image:height" content="630">\n')
    (dist / 'index.html').write_text(page.replace('</head>', extra + '</head>', 1), encoding='utf-8')
    today = datetime.date.today().isoformat()
    (dist / 'sitemap.xml').write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f'  <url><loc>{site}/</loc><lastmod>{today}</lastmod></url>\n</urlset>\n', encoding='utf-8')
    robots += f'Sitemap: {site}/sitemap.xml\n'
(dist / 'robots.txt').write_text(robots, encoding='utf-8')
print('dist/ ready' + (f' for {site}' if site else ' (no address given: no canonical or sitemap)'))
