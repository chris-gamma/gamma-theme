# python3 build-jobs.py [jobs.json]
# Writes the job file for a full-surface capture of the Gamma-Dev preview: every template and page, the
# header, overlays, maps, and the empty and seeded cart, in French and English at 320, 390, 768 and
# 1440 px. Run it with `node shoot.mjs jobs.json <outdir>`; the same file serves before and after.
# Handles are Gamma-Dev's test data (see fixtures.md). Order matters: the maps load interactive until
# `zz-set-map-off` stores the choice, and the cart is empty until `zz-seed-cart` fills it. shoot.mjs
# keeps one profile across its browser restarts, so both carry over.
import json
import sys
MEASURE = r"""(d) => {
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const cs = (e) => e ? (({ fontFamily, fontSize, fontWeight, lineHeight, letterSpacing, textTransform, color }) => ({ fontFamily: fontFamily.split(',')[0], fontSize, fontWeight, lineHeight, letterSpacing, textTransform, color }))(getComputedStyle(e)) : null;
  const first = (sel) => [...d.querySelectorAll(sel)].find(vis);
  const hist = (vals, n = 10) => Object.entries(vals.reduce((a, v) => (a[v] = (a[v] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1]).slice(0, n);
  const textEls = [...d.querySelectorAll('main *, header *, footer *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && vis(e));
  const boxes = [...d.querySelectorAll('main *')].filter(vis);
  const res = performance.getEntriesByType('resource');
  const kb = (f) => Math.round(res.filter(f).reduce((a, r) => a + (r.transferSize || 0), 0) / 1024);
  const hdr = first('header-component, .header');
  return {
    fonts: res.filter((r) => /\.woff2?($|\?)/.test(r.name)).map((r) => r.name.split('/').pop().split('?')[0]),
    kb: { total: kb(() => true), img: kb((r) => r.initiatorType === 'img' || /\.(jpe?g|png|webp|avif)/.test(r.name)), js: kb((r) => /\.js($|\?)/.test(r.name)), css: kb((r) => /\.css($|\?)/.test(r.name)) },
    body: cs(first('main p') || d.body), h1: cs(first('main h1, h1')), h2: cs(first('main h2')), h3: cs(first('main h3')),
    nav: cs(first('.menu-list__link-title')), button: (() => { const b = first('main .button:not(.button-unstyled), main button.button'); if (!b) return null; const s = getComputedStyle(b); return { ...cs(b), h: Math.round(b.getBoundingClientRect().height), radius: s.borderRadius, bg: s.backgroundColor, border: s.border }; })(),
    link: (() => { const a = first('main p a, main .rte a'); if (!a) return null; const s = getComputedStyle(a); return { color: s.color, deco: s.textDecorationLine, offset: s.textUnderlineOffset }; })(),
    header: hdr ? { h: Math.round(hdr.getBoundingClientRect().height), bg: getComputedStyle(hdr).backgroundColor } : null,
    announce: (() => { const a = first('.announcement-bar, announcement-bar-component'); return a ? { h: Math.round(a.getBoundingClientRect().height), bg: getComputedStyle(a).backgroundColor } : null; })(),
    sizes: hist(textEls.map((e) => getComputedStyle(e).fontSize), 12),
    families: hist(textEls.map((e) => getComputedStyle(e).fontFamily.split(',')[0] + ' ' + getComputedStyle(e).fontWeight), 8),
    colors: hist(textEls.map((e) => getComputedStyle(e).color), 8),
    bgs: hist(boxes.map((e) => getComputedStyle(e).backgroundColor).filter((c) => c !== 'rgba(0, 0, 0, 0)'), 8),
    radii: hist(boxes.map((e) => getComputedStyle(e).borderTopLeftRadius).filter((r) => r !== '0px'), 8),
    selection: getComputedStyle(d.body, '::selection').backgroundColor,
    tabular: getComputedStyle(first('.price, product-price') || d.body).fontVariantNumeric,
    scrollPadTop: getComputedStyle(d.documentElement).scrollPaddingTop,
    mainW: Math.round((first('main .page-width, main .section') || d.body).getBoundingClientRect().width)
  };
}"""
M = MEASURE
open_ = lambda sel, wait=900: f"(() => {{ const e = document.querySelector({json.dumps(sel)}); if (e) e.click(); }})(); await sleep({wait});"
VIEW = {"maxh": 844}
P, PH = [320, 390, 768, 1440], [320, 390, 768]
jobs = [
  # Maps first, while no map choice is stored (they load interactive).
  {"name": "map-contact-live", "fr": "/pages/contact", "mode": "el", "sel": ".gamma-map", "wait": 5000,
   "info": "(el) => ({ w: el.getBoundingClientRect().width, h: el.getBoundingClientRect().height, frame: !!el.querySelector('iframe') })"},
  {"name": "map-footer-live", "fr": "/pages/a-propos", "mode": "el", "sel": "footer .gamma-map, .gamma-map", "wait": 5000,
   "info": "(el) => ({ w: el.getBoundingClientRect().width, h: el.getBoundingClientRect().height, frame: !!el.querySelector('iframe') })"},
  {"name": "zz-set-map-off", "fr": "/pages/contact", "langs": ["fr"], "widths": [1440], "maxh": 900, "pre": "localStorage.setItem('gamma-map:choice', 'off');"},
  {"name": "map-contact-static", "fr": "/pages/contact", "mode": "el", "sel": ".gamma-map",
   "info": "(el) => { const i = el.querySelector('img'); return { box: [el.getBoundingClientRect().width, el.getBoundingClientRect().height], img: i && [i.getBoundingClientRect().width, i.getBoundingClientRect().height, i.currentSrc.split('/').pop()] }; }"},
  {"name": "map-footer-static", "fr": "/pages/a-propos", "mode": "el", "sel": "footer .gamma-map",
   "info": "(el) => { const i = el.querySelector('img'); return { box: [el.getBoundingClientRect().width, el.getBoundingClientRect().height], img: i && [i.getBoundingClientRect().width, i.getBoundingClientRect().height, i.currentSrc.split('/').pop()] }; }"},
  # Templates, full page.
  {"name": "home", "fr": "/", "maxh": 7000, "vclip": True, "info": M},
  {"name": "collection", "fr": "/collections/chainsaws", "maxh": 4500, "vclip": True, "info": M},
  {"name": "collection-brand-view", "fr": "/collections/chainsaws?view=brand-collection", "widths": [390, 1440], "maxh": 1800},
  {"name": "collection-small", "fr": "/collections/t8-fixture-cards", "maxh": 3000, "vclip": True},
  {"name": "collection-empty", "fr": "/collections/gamma-dev-empty", "maxh": 2000},
  {"name": "collection-filtered-none", "fr": "/collections/chainsaws?filter.v.price.gte=99999", "maxh": 2000},
  {"name": "collection-list", "fr": "/collections", "maxh": 4000, "vclip": True},
  {"name": "product", "fr": "/products/ens-scie-elagage-batterie-stihl-gta-26", "maxh": 6000, "vclip": True, "info": M},
  {"name": "product-photo", "fr": "/products/scie-a-chaine-stihl-ms-261-c-m", "maxh": 5000, "vclip": True},
  {"name": "product-battery", "fr": "/products/gamma-dev-b18-blower-kit", "maxh": 5000, "vclip": True},
  {"name": "product-availability", "fr": "/products/t9-fixture-two-available", "maxh": 3000},
  {"name": "product-noimage", "fr": "/products/scie-a-chaine-stihl-msa-220-t", "widths": [390, 1440], "maxh": 2500},
  {"name": "search-page", "fr": "/search?q=scie", "en": "/en/search?q=saw", "maxh": 3500, "vclip": True},
  {"name": "search-page-none", "fr": "/search?q=zzqxv", "en": "/en/search?q=zzqxv", "maxh": 1600},
  {"name": "promotions-index", "fr": "/pages/promotions", "maxh": 5000, "vclip": True},
  {"name": "promotion-page", "fr": "/pages/promotions/g19v-stihl-battery-bonus", "maxh": 6000, "vclip": True, "info": M},
  {"name": "promotion-rentals", "fr": "/pages/promotions/g19v-weekend-rentals", "widths": [390, 1440], "maxh": 5000},
  {"name": "contact", "fr": "/pages/contact", "maxh": 4000, "vclip": True},
  {"name": "faq", "fr": "/pages/faq", "maxh": 4000, "vclip": True},
  {"name": "warranty", "fr": "/pages/warranty", "maxh": 4000},
  {"name": "leaf-blower-chart", "fr": "/pages/using-gas-leaf-blowers-in-montreal", "maxh": 5000, "vclip": True},
  {"name": "policy", "fr": "/policies/privacy-policy", "widths": [390, 1440], "maxh": 2500},
  {"name": "page-generic", "fr": "/pages/a-propos", "maxh": 3500},
  {"name": "blog", "fr": "/blogs/nouvelles", "maxh": 2500},
  {"name": "article", "fr": "/blogs/nouvelles/lancement-nouveau-site-web", "maxh": 3000},
  {"name": "404", "fr": "/pages/zz-introuvable", "maxh": 1800},
  {"name": "password", "fr": "/password", "widths": [390, 1440], "maxh": 1800},
  {"name": "footer", "fr": "/pages/a-propos", "mode": "el", "sel": "footer", "maxh": 3000},
  # Header states.
  {"name": "header-top", "fr": "/collections/chainsaws", "maxh": 300, "h": 300, "info": M},
  {"name": "header-zoom200", "fr": "/", "widths": [768, 1440], "zoom": 2, "maxh": 900},
  # Overlays (viewport captures).
  {"name": "menu-drawer", "fr": "/", "widths": PH, **VIEW, "pre": open_(".header__icon--menu", 1200)},
  {"name": "search-dialog-empty", "fr": "/", **VIEW, "pre": open_("search-button button", 1500)},
  {"name": "search-dialog-typed", "fr": "/", "typeText": "scie", "typeTextEn": "saw", **VIEW},
  {"name": "filters-drawer", "fr": "/collections/chainsaws", "widths": PH, **VIEW, "pre": open_(".facets-toggle__button", 1200)},
  {"name": "quick-add", "fr": "/collections/chainsaws", **VIEW, "pre": open_(".quick-add__button--choose", 3000)},
  {"name": "cart-drawer-empty", "fr": "/", **VIEW, "pre": "(() => { const c = document.querySelector('cart-icon'); (c.closest('button, a') || c).click(); })(); await sleep(1500);"},
  {"name": "cart-page-empty", "fr": "/cart", "maxh": 2500},
  {"name": "zz-seed-cart", "fr": "/", "langs": ["fr"], "widths": [1440], "maxh": 900,
   "pre": "await fetch('/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: [{ id: 68382931419372, quantity: 1 }, { id: 68038716817644, quantity: 1 }, { id: 68524902711532, quantity: 2 }] }) }); await sleep(800);"},
  {"name": "cart-page", "fr": "/cart", "maxh": 3500, "vclip": True},
  {"name": "cart-drawer", "fr": "/", **VIEW, "pre": "(() => { const c = document.querySelector('cart-icon'); (c.closest('button, a') || c).click(); })(); await sleep(1800);"},
]
out = sys.argv[1] if len(sys.argv) > 1 else 'jobs.json'
with open(out, 'w') as f:
  json.dump(jobs, f, indent=1)
print(out + ':', len(jobs), 'jobs', sum(len(j.get('langs', ['fr','en'])) * len(j.get('widths', P)) for j in jobs), 'captures')
