# Aeternis Energy Capital — website (demonstration preview)

Static, dependency-free site. No build server, no backend, no analytics, no form submission.
Eleven languages, English default. Private demonstration: do not publish without authorisation.

## Preview locally
Open `index.html` in a browser (double-click works), or serve the folder:

    python3 -m http.server 8000      # then open http://localhost:8000/

Opening the files directly (file://) also works because translations load as `<script>` files, not via fetch.

## Folder layout
    index.html, projects.html, texas-power.html, investment.html, innovation.html,
    research.html, about.html, contact.html, standards.html, disclosures.html,
    privacy.html, terms.html        built pages (generated — edit src/, not these)
    css/site.css                    all styling; colour and type tokens at the top
    js/config.js                    central configuration: project status, contact, languages
    js/site.js                      language switcher, menu, mobile nav, demo form
    i18n/<lang>.json                translations (source of truth); i18n/<lang>.js are generated
    assets/                         logo marks, Texas schematic map, plant concept illustration (all original SVG)
    src/templates/base.html         shared header/footer/head
    src/pages/*.html                page bodies; `i18n="key"` marks translatable elements
    build.py                        regenerates the pages and i18n/*.js
    docs/                           delivery note, screenshots, self-assessment

## Change copy
1. Edit the text in `i18n/en.json` (and the same key in the other language files).
2. Run `python3 build.py`.
English is baked into the HTML at build time so pages read correctly before JavaScript runs;
other languages are applied at runtime from `i18n/<lang>.js`.

## Change project status or contact details
Edit `js/config.js` only. No rebuild needed.
- `projects["texas-power"].status`: `coming_soon | proposed | development | construction | operating`.
  Change it only with documentary evidence cleared for disclosure.
- `contact.whatsapp`: leave `null` until the number is confirmed and authorised for publication, then
  set it in international format (`"+852..."`). The wa.me button, footer line and contact page all
  generate from this one value. `contact.email` and `contact.office` work the same way.

## Add a language
1. Copy `i18n/en.json` to `i18n/<code>.json` and translate every value (keep the keys).
2. Add `{ code: "<code>", native: "<name>", dir: "rtl" }` (dir only for RTL) to `languages` in `js/config.js`.
3. Run `python3 build.py`.
The switcher remembers the choice in localStorage, keeps the current page and anchor, and sets `lang`/`dir` on `<html>`.

## Replace images
Drop files into `assets/` and change the `src` in `src/pages/*.html`, then rebuild. Use only licensed
photographs of the actual facility; keep the "concept illustration, not a photograph" caption on any schematic.

## Connect real contact handling (production)
The demo form submits nowhere by design. For production, add a server-side endpoint (or a vetted form
service) behind `[data-demo-form]` in `js/site.js`, add a privacy notice that reflects real processing,
and keep restricted materials behind server-side access control or a separate data room — never in
front-end code.

## SEO and sharing (production)
Pages carry `<meta name="robots" content="noindex, nofollow">` for the preview. Note that noindex is not
access control. Before launch: remove it, set per-language `<title>`/description (already in the
`*.meta.title` / `*.meta.desc` keys), add canonical + hreflang once the domain is fixed, a sitemap and a
share image.

## Fonts
Inter and IBM Plex Mono load from Google Fonts with `display=swap`; if the request is blocked the site
falls back to system fonts, including system CJK, Thai and Arabic fonts.
