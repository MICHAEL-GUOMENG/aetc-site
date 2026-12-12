#!/usr/bin/env python3
"""Build the static site.
- Wraps each src/pages/*.html in src/templates/base.html
- Fills every element marked i18n="key" with the English text from i18n/en.json
  (so the page reads correctly even before JavaScript runs)
- Generates i18n/<lang>.js from i18n/<lang>.json for the runtime language switcher
Usage: python3 build.py
"""
import json, re, os, glob
ROOT = os.path.dirname(os.path.abspath(__file__))
en = json.load(open(os.path.join(ROOT, "i18n/en.json"), encoding="utf-8"))
base = open(os.path.join(ROOT, "src/templates/base.html"), encoding="utf-8").read()
cfg = open(os.path.join(ROOT, "js/config.js"), encoding="utf-8").read()
MODE = re.search(r'mode:\s*"(\w+)"', cfg).group(1)
SITE_URL = re.search(r'siteUrl:\s*"([^"]+)"', cfg).group(1).rstrip("/")
PROD = MODE == "production"
built = []

def fill(html):
    # <tag ... i18n="key" ...></tag>  ->  <tag ... data-i18n="key" ...>English</tag>
    def rep(m):
        tag, pre, key, post = m.group(1), m.group(2), m.group(3), m.group(4)
        return f'<{tag}{pre} data-i18n="{key}"{post}>{en.get(key, "")}</{tag}>'
    html = re.sub(r'<(\w+)([^>]*?)\si18n="([^"]+)"([^>]*)></\1>', rep, html)
    # i18n-attr="attr:key"  ->  data-i18n="key" data-i18n-attr="attr" attr="English"
    def repa(m):
        attr, key = m.group(1), m.group(2)
        return f'data-i18n="{key}" data-i18n-attr="{attr}" {attr}="{en.get(key, "")}"'
    html = re.sub(r'i18n-attr="([^:"]+):([^"]+)"', repa, html)
    return html

pages = sorted(glob.glob(os.path.join(ROOT, "src/pages/*.html")))
for p in pages:
    src = open(p, encoding="utf-8").read()
    head, body = src.split("\n---\n", 1)
    meta = dict(line.split(":", 1) for line in head.strip().splitlines())
    meta = {k.strip(): v.strip() for k, v in meta.items()}
    page = meta["page"]
    out = base.replace("{{PAGE}}", page).replace("{{TITLE}}", en.get(page + ".meta.title", en["brand.name"])) \
              .replace("{{DESC}}", en.get(page + ".meta.desc", en["home.meta.desc"])).replace("{{BODY}}", body)
    name = meta["file"]
    url = SITE_URL + "/" + ("" if name == "index.html" else name)
    out = out.replace("{{ROBOTS}}", "" if PROD else '<meta name="robots" content="noindex, nofollow">')
    out = out.replace("{{CANONICAL}}", f'<link rel="canonical" href="{url}">' if PROD else "")
    out = fill(out)
    built.append(url)
    open(os.path.join(ROOT, name), "w", encoding="utf-8").write(out)
    print("built", name)

for jp in glob.glob(os.path.join(ROOT, "i18n/*.json")):
    code = os.path.basename(jp)[:-5]
    data = json.load(open(jp, encoding="utf-8"))
    js = "window.AETC_I18N=window.AETC_I18N||{};window.AETC_I18N[" + json.dumps(code) + "]=" + json.dumps(data, ensure_ascii=False) + ";"
    open(os.path.join(ROOT, f"i18n/{code}.js"), "w", encoding="utf-8").write(js)
    print("i18n", code, len(data), "keys")

if PROD:
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u in built:
        sm.append(f"  <url><loc>{u}</loc></url>")
    sm.append("</urlset>")
    open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8").write("\n".join(sm) + "\n")
    open(os.path.join(ROOT, "robots.txt"), "w", encoding="utf-8").write(f"User-agent: *\nAllow: /\nSitemap: {SITE_URL}/sitemap.xml\n")
    open(os.path.join(ROOT, "CNAME"), "w").write(SITE_URL.split("//")[1] + "\n")
    print("production build:", SITE_URL, "sitemap/robots/CNAME written")
else:
    for f in ("sitemap.xml", "robots.txt", "CNAME"):
        try: os.remove(os.path.join(ROOT, f))
        except FileNotFoundError: pass
    print("preview build: noindex on, no sitemap")
