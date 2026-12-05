// node menu-test.mjs <outdir> [megamenu|sticky]
// Header interaction on the local preview (BASE, default http://127.0.0.1:9293), with real input: the
// mega menu opened by hover at 1024, 1280 and 1440 px (open and close timing, panel size, link
// inventory), its keyboard behaviour (Tab to the disclosure button, Enter, Tab into the panel, Escape),
// and the sticky header on a collection and a product page scrolled down and back up, on desktop and a
// phone. Pages load about 1.5 s apart. Writes screenshots and menu-test-<time>.json to <outdir>.
// Hover needs a browser that never had touch emulation on, and the phone sticky check runs last for that
// reason; don't reorder it. Use the collection and product handles below for another store.
import { launch, sleep, trackNetwork, settle, BLOCK_DEFAULT } from './cdp.mjs';
import fs from 'node:fs';

const COLLECTION = process.env.COLLECTION || '/collections/chainsaws';
const PRODUCT = process.env.PRODUCT || '/products/scie-a-chaine-stihl-ms-261-c-m';
const [outdir, only = ''] = process.argv.slice(2);
fs.mkdirSync(outdir, { recursive: true });
const BASE = process.env.BASE || 'http://127.0.0.1:9293';
const out = {};
const b = await launch();
const setView = (w, h, phone = false) =>
  Promise.all([
    b.send('Emulation.setTouchEmulationEnabled', { enabled: phone, maxTouchPoints: phone ? 5 : 0 }),
    b.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: phone }),
  ]);
await b.send('Network.enable');
await b.send('Network.setBlockedURLs', { urls: BLOCK_DEFAULT });
const net = trackNetwork(b, BASE);
// Page loads start at least 1.5 s apart; the page is ready when the network is quiet and nothing is animating.
let lastLoad = 0;
const go = async (path) => {
  await sleep(Math.max(0, lastLoad + 1500 - Date.now()));
  lastLoad = Date.now();
  await b.nav(BASE + path, 0);
  await settle(b, net);
};
// Nothing is animating or loading, without a minimum wait.
const idle = () => settle(b, net, 0, 3000);
// Poll an expression until it is true.
const until = async (expr, max = 2000) => { for (const t = Date.now(); Date.now() - t < max; await sleep(30)) if (await b.ev(expr)) return true; return false; };

// Top-level items, their submenus' links, and how the header chose to show them.
const MENU = `(() => {
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  const items = [...document.querySelectorAll('header-menu .menu-list__list-item')];
  return {
    drawerIcon: vis(document.querySelector('.header__icon--menu') || document.body) && !!document.querySelector('.header__icon--menu'),
    menuVisible: !!document.querySelector('header-menu') && vis(document.querySelector('header-menu')),
    items: items.map((li, i) => {
      const a = li.querySelector('.menu-list__link');
      const r = a ? a.getBoundingClientRect() : { x: 0, y: 0, width: 0, height: 0 };
      const sub = [...li.querySelectorAll('a')].filter((x) => x !== a);
      return {
        i, text: a ? a.textContent.trim().replace(/\\s+/g, ' ') : '', href: a && a.getAttribute('href'), slot: li.getAttribute('slot'),
        visible: vis(li), x: Math.round(r.x), w: Math.round(r.width), cy: Math.round(r.y + r.height / 2), cx: Math.round(r.x + r.width / 2),
        links: sub.map((x) => ({ t: x.textContent.trim().replace(/\\s+/g, ' '), h: x.getAttribute('href'), fw: getComputedStyle(x).fontWeight,
          depth: (() => { let d = 0, e = x.parentElement; while (e && e !== li) { if (e.tagName === 'UL') d++; e = e.parentElement; } return d; })() })),
      };
    }),
  };
})()`;

// The open panel's box and link metrics.
const PANEL = `(() => {
  const li = [...document.querySelectorAll('header-menu .menu-list__list-item')].find((l) => l.querySelector('[aria-expanded="true"]'));
  const panels = [...document.querySelectorAll('header-menu .menu-list__submenu, header-menu [ref="submenu"], header-menu .mega-menu')]
    .filter((e) => { const r = e.getBoundingClientRect(); return r.height > 20 && getComputedStyle(e).visibility !== 'hidden'; });
  const p = panels.sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height)[0];
  if (!p) return { open: !!li, panel: null };
  const r = p.getBoundingClientRect();
  const links = [...p.querySelectorAll('a')].filter((a) => a.getBoundingClientRect().height > 0);
  const hs = links.map((a) => Math.round(a.getBoundingClientRect().height)).sort((a, b) => a - b);
  const cols = new Set(links.map((a) => Math.round(a.getBoundingClientRect().x / 8))).size;
  return { open: !!li, openItem: li && li.querySelector('.menu-list__link')?.textContent.trim(), panel: { top: Math.round(r.top), h: Math.round(r.height), bottom: Math.round(r.bottom), w: Math.round(r.width), x: Math.round(r.x), scrolls: p.scrollHeight > p.clientHeight + 2, bg: getComputedStyle(p).backgroundColor },
    links: links.length, linkH: { min: hs[0], median: hs[hs.length >> 1] }, linkFont: getComputedStyle(links[0]).fontSize + ' ' + getComputedStyle(links[0]).fontWeight,
    xCols: cols, viewportH: innerHeight, fitsViewport: r.bottom <= innerHeight };
})()`;
const frames = () => b.ev('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
const expanded = `[...document.querySelectorAll('header-menu [aria-expanded="true"]')].length`;

if (!only || only === 'megamenu') {
  out.megamenu = [];
  for (const lang of ['fr', 'en']) {
    for (const [w, h] of [[1024, 768], [1280, 800], [1440, 900]]) {
      await setView(w, h);
      await go(lang === 'en' ? '/en' : '/');
      const menu = await b.ev(MENU);
      const rec = { lang, w, h, drawerIcon: menu.drawerIcon, menuVisible: menu.menuVisible, items: menu.items.map(({ links, ...r }) => ({ ...r, links: links.length })), panels: [] };
      if (w === 1440) (out.inventory ||= {})[lang] = menu.items.map(({ text, href, slot, links }) => ({ text, href, slot, links }));
      for (const it of menu.items.filter((x) => x.visible && x.links > 0 || (x.visible && x.links?.length))) {
        await b.move(w / 2, h - 10); await until(`${expanded} === 0`); await idle();
        await b.move(it.cx, it.cy);
        const t = {};
        for (const ms of [60, 120, 200, 350]) { await sleep(ms - (Object.keys(t).length ? +Object.keys(t).at(-1) : 0)); t[ms] = await b.ev(expanded); }
        await idle();
        const panel = await b.ev(PANEL);
        const f = `megamenu-${lang}-${w}-${it.i}.png`;
        await b.shot(`${outdir}/${f}`);
        // Leave diagonally downward toward the panel's far corner, then off the page, sampling the close.
        await b.move(Math.min(w - 20, it.cx + 300), it.cy + 120); await sleep(150);
        const stillOpenDiagonal = await b.ev(expanded);
        await b.move(w / 2, h - 10);
        const c = {};
        for (const ms of [100, 300, 600]) { await sleep(ms - (Object.keys(c).length ? +Object.keys(c).at(-1) : 0)); c[ms] = await b.ev(expanded); }
        rec.panels.push({ item: it.text, f, openTimeline: t, panel, stillOpenDiagonal, closeTimeline: c });
      }
      // Keyboard: Tab to the first disclosure button, Enter, Tab into the panel, Escape.
      await go(lang === 'en' ? '/en' : '/');
      const k = { seq: [] };
      for (let n = 0; n < 40; n++) {
        await b.key('Tab', 'Tab', 9); await frames();
        const a = await b.ev(`(() => { const e = document.activeElement; return { cls: e.className.slice(0, 40), text: (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 30), exp: e.getAttribute('aria-expanded') }; })()`);
        k.seq.push(a);
        if (/disclosure/.test(a.cls)) {
          await b.key('Enter', 'Enter', 13); await idle();
          k.afterEnter = await b.ev(`document.activeElement.getAttribute('aria-expanded')`);
          await b.shot(`${outdir}/megamenu-kbd-disclosure-${lang}-${w}.png`);
          await b.key('Tab', 'Tab', 9); await frames();
          k.nextFocus = await b.ev(`(() => { const e = document.activeElement; return [e.tagName, e.textContent.trim().slice(0, 30), !!e.closest('.menu-list__submenu')]; })()`);
          await b.key('Escape', 'Escape', 27); await idle();
          k.afterEscape = await b.ev(`(() => { const e = document.activeElement; return [e.className.slice(0, 40), document.querySelectorAll('header-menu [aria-expanded="true"]').length]; })()`);
          break;
        }
      }
      k.scroll = await b.ev(`(() => { const s = document.querySelector('header-menu .menu-list__submenu'); if (!s) return null; const cs = getComputedStyle(s); return { oy: cs.overflowY, sh: s.scrollHeight, ch: s.clientHeight }; })()`);
      rec.keyboard = k;
      out.megamenu.push(rec);
      console.log(lang, w, JSON.stringify({ drawer: rec.drawerIcon, menu: rec.menuVisible, panels: rec.panels.map((p) => [p.item, p.panel?.panel?.h, p.panel?.fitsViewport]), kbd: k }).slice(0, 600));
    }
  }
}

if (!only || only === 'sticky') {
  out.sticky = [];
  for (const [w, h, phone] of [[1440, 900, false], [390, 844, true]]) {
    for (const [name, path] of [['collection', COLLECTION], ['product', PRODUCT]]) {
      await setView(w, h, phone);
      await go(path);
      await b.ev(`(() => { const pw = document.querySelector('.page-wrapper'); const sc = pw && pw.scrollHeight > pw.clientHeight + 4 ? pw : document.scrollingElement; sc.scrollTo({ top: 1600, behavior: 'instant' }); })()`);
      await frames(); await idle();
      await b.shot(`${outdir}/sticky-${name}-down-fr-${w}.png`);
      await b.ev(`(() => { const pw = document.querySelector('.page-wrapper'); const sc = pw && pw.scrollHeight > pw.clientHeight + 4 ? pw : document.scrollingElement; sc.scrollTo({ top: 1300, behavior: 'instant' }); })()`);
      await frames(); await idle();
      await b.shot(`${outdir}/sticky-${name}-up-fr-${w}.png`);
      out.sticky.push({ name, w, header: await b.ev(`(() => { const e = document.querySelector('header-component, .header'); const r = e.getBoundingClientRect(); return { top: Math.round(r.top), h: Math.round(r.height), attrs: [...e.attributes].map((a) => a.name + '=' + a.value.slice(0, 30)).join(' ') }; })()`) });
    }
  }
}

fs.writeFileSync(`${outdir}/menu-test-${Date.now()}.json`, JSON.stringify(out, null, 1));
await b.close();
