// node cls-sweep.mjs <out-dir> <path>... [options]
// Cold-load layout shift sweep: which elements move while a page loads, at which widths and by how much.
// Writes <out-dir>/cls-sweep.json (every load) and <out-dir>/cls-sweep.txt (the summary, also printed).
//
//   --origin <url>     storefront to load (default http://127.0.0.1:9293, the rendered-check preview, which
//                      handles the storefront password itself)
//   --widths <list>    viewport widths (default 320,390,768,1440). A width is loaded with touch below 990 px
//                      (Horizon's desktop breakpoint) and with a mouse from 990; a `t` or `p` suffix forces
//                      touch or pointer for that width, as in 768p or 1024t
//   --height <px>      viewport height (default 900)
//   --net none|slow    network throttle: none (default) or the lab script's slow phone network
//   --runs <n>         loads per path and width (default 3)
//   --watch <list>     comma-separated selectors reported on every load, with zero when they didn't move
//   --script <file>    a script run in every page before the page's own, e.g. to inject a test shift
//   --timeout <ms>     how long a load may take to fire its load event (default 30000)
//
// Each load is cold: a new tab with the cache disabled, the cache and cookies cleared and the origin's
// storage cleared. Loads start at least 1.5 s apart (the storefront rate limit). A load ends once the
// network has been quiet and animations have finished (at most 10 s after the load event), the fonts are
// ready, and one more second has passed for late shifts. A load that answers with an error status, never
// fires its load event or can't be read is recorded as failed and the sweep carries on.
import { launch, settle, sleep, trackNetwork } from '../../rendered-check/scripts/cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opts = { origin: 'http://127.0.0.1:9293', widths: '320,390,768,1440', height: '900', net: 'none', runs: '3', watch: '', script: '', timeout: '30000' };
const paths = [];
let outDir;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a.startsWith('--')) {
    const k = a.slice(2);
    if (!(k in opts) || i + 1 >= args.length) throw new Error(`Unknown option or missing value: ${a}`);
    opts[k] = args[++i];
  } else if (!outDir) outDir = a;
  else paths.push(a);
}
if (!outDir || !paths.length) throw new Error('Usage: node cls-sweep.mjs <out-dir> <path>... [--origin --widths --height --net --runs --watch --script --timeout]');
const ORIGIN = opts.origin.replace(/\/$/, '');
const RUNS = Math.max(1, +opts.runs || 1);
const HEIGHT = +opts.height || 900;
const TIMEOUT = +opts.timeout || 30000;
const GAP = 1500;
const NETS = { none: null, slow: { latency: 562.5, downloadThroughput: (1.4 * 1024 * 1024) / 8 * 0.9, uploadThroughput: (675 * 1024) / 8 * 0.9 } };
if (!(opts.net in NETS)) throw new Error(`--net is none or slow, not ${opts.net}`);
const WATCH = opts.watch.split(',').map((s) => s.trim()).filter(Boolean);
const EXTRA = opts.script ? fs.readFileSync(opts.script, 'utf8') : '';
const VIEWS = opts.widths.split(',').map((s) => {
  const m = s.trim().match(/^(\d+)([tp]?)$/);
  if (!m) throw new Error(`Bad width: ${s}`);
  const w = +m[1];
  return { w, touch: m[2] ? m[2] === 't' : w < 990 };
});

// Installed before any page script: every layout-shift entry with its sources (a selector path and the
// before and after rectangles) and, for each watched selector, the shifts that moved it or something in it.
const OBSERVE = `(() => {
  const watch = ${JSON.stringify(WATCH)};
  const m = window.__clsSweep = { shifts: [], watch: Object.fromEntries(watch.map((s) => [s, { value: 0, shifts: 0 }])) };
  const name = (e) => { let s = e.localName; if (e.id) return s + '#' + CSS.escape(e.id); const c = typeof e.className === 'string' ? e.className.trim().split(/\\s+/).filter(Boolean).slice(0, 2) : []; return c.length ? s + '.' + c.map((x) => CSS.escape(x)).join('.') : s; };
  const selector = (e) => { const parts = []; for (; e && e.nodeType === 1 && parts.length < 5; e = e.parentElement) { const n = name(e); parts.unshift(n); if (n.includes('#')) break; } return parts.join(' > '); };
  const rect = (r) => [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
  new PerformanceObserver((l) => { for (const e of l.getEntries()) {
    if (e.hadRecentInput) continue;
    const nodes = (e.sources || []).map((s) => s.node && s.node.nodeType === 3 ? s.node.parentElement : s.node);
    m.shifts.push({ t: Math.round(e.startTime), value: e.value, sources: (e.sources || []).map((s, i) => ({ selector: nodes[i] && nodes[i].nodeType === 1 ? selector(nodes[i]) + (s.node.nodeType === 3 ? ' (text)' : '') : '(removed)', before: rect(s.previousRect), after: rect(s.currentRect) })) });
    for (const sel of watch) {
      let els = []; try { els = [...document.querySelectorAll(sel)]; } catch {}
      if (nodes.some((n) => n && els.some((el) => el.contains(n) || n.contains(el)))) { m.watch[sel].value += e.value; m.watch[sel].shifts++; }
    }
  } }).observe({ type: 'layout-shift', buffered: true });
})();`;

// CLS as Chrome reports it: the largest session window (shifts under 1 s apart, a window at most 5 s long).
function cls(shifts) {
  let best = 0, cur = 0, start = -Infinity, last = -Infinity;
  for (const s of shifts) {
    if (s.t - last > 1000 || s.t - start > 5000) { cur = 0; start = s.t; }
    cur += s.value; last = s.t; best = Math.max(best, cur);
  }
  return best;
}
const r4 = (x) => +x.toFixed(4);

let lastStart = 0;
async function load(b, view, page) {
  const wait = lastStart + GAP - Date.now();
  if (wait > 0) await sleep(wait);
  const rec = { path: page, width: view.w, input: view.touch ? 'touch' : 'pointer', net: opts.net };
  let t;
  try {
    await b.send('Network.enable', {});
    await b.send('Network.clearBrowserCache', {});
    await b.send('Network.clearBrowserCookies', {});
    await b.send('Storage.clearDataForOrigin', { origin: ORIGIN, storageTypes: 'all' });
    t = await b.newTab();
    await t.send('Network.enable', {});
    await t.send('Network.setCacheDisabled', { cacheDisabled: true });
    if (NETS[opts.net]) await t.send('Network.emulateNetworkConditions', { offline: false, ...NETS[opts.net] });
    await t.send('Emulation.setDeviceMetricsOverride', { width: view.w, height: HEIGHT, deviceScaleFactor: 1, mobile: view.touch });
    await t.send('Emulation.setTouchEmulationEnabled', { enabled: view.touch, maxTouchPoints: view.touch ? 5 : 0 });
    await t.send('Page.addScriptToEvaluateOnNewDocument', { source: OBSERVE });
    if (EXTRA) await t.send('Page.addScriptToEvaluateOnNewDocument', { source: EXTRA });
    const net = trackNetwork(t, ORIGIN);
    let timer;
    const loaded = new Promise((r) => {
      t.listeners.push((d) => d.method === 'Page.loadEventFired' && r(true));
      timer = setTimeout(() => r(false), TIMEOUT);
    });
    lastStart = Date.now();
    rec.startedAt = new Date(lastStart).toISOString();
    await t.send('Page.navigate', { url: ORIGIN + page });
    const fired = await loaded;
    clearTimeout(timer);
    rec.status = net.status;
    if (!fired) return { ...rec, error: `no load event within ${TIMEOUT} ms` };
    if (!net.status || net.status >= 400) return { ...rec, error: `HTTP ${net.status || 'no response'}` };
    rec.settled = await settle(t, net, 500, 10000);
    await t.ev('document.fonts.ready.then(() => true)');
    await sleep(1000);
    const r = await t.ev(`({ title: document.title, ...window.__clsSweep, found: ${JSON.stringify(WATCH)}.map((s) => { try { return document.querySelectorAll(s).length; } catch { return 0; } }) })`);
    if (!r || r.__error || !r.shifts) return { ...rec, error: `couldn't read the page: ${r?.__error || 'no observer'}` };
    rec.title = r.title;
    rec.cls = r4(cls(r.shifts));
    rec.sum = r4(r.shifts.reduce((a, s) => a + s.value, 0));
    rec.shifts = r.shifts.map((s) => ({ ...s, value: r4(s.value) }));
    rec.watch = Object.fromEntries(Object.entries(r.watch).map(([k, v], i) => [k, { found: r.found[i], value: r4(v.value), shifts: v.shifts }]));
    return rec;
  } catch (err) {
    return { ...rec, error: err.message };
  } finally {
    await t?.close().catch(() => {});
  }
}

const started = new Date();
const results = [];
// Written after every load, so a sweep that stops part way keeps what it measured.
fs.mkdirSync(outDir, { recursive: true });
const save = () => fs.writeFileSync(path.join(outDir, 'cls-sweep.json'), JSON.stringify({ origin: ORIGIN, options: opts, started: started.toISOString(), loads: results }, null, 1));
// One browser per input type, since the fine pointer is set when the browser starts.
for (const touch of [true, false]) {
  const views = VIEWS.filter((v) => v.touch === touch);
  if (!views.length) continue;
  let b;
  for (let k = 0; !b; k++) {
    try { b = await launch({ fine: !touch }); } catch (err) { if (k === 2) throw err; await sleep(5000); }
  }
  for (const page of paths) for (const view of views) for (let run = 1; run <= RUNS; run++) {
    const rec = { run, ...(await load(b, view, page)) };
    results.push(rec);
    save();
    console.log(rec.error ? `${page} ${view.w} ${rec.input} ${run} failed: ${rec.error}` : `${page} ${view.w} ${rec.input} ${run} CLS ${rec.cls} (${rec.shifts.length} shifts)${rec.settled ? '' : ' not settled'}`);
  }
  await b.close();
}

// Summary: per path and width, the median CLS and the sources that moved most, with how many loads they moved in.
const median = (xs) => { const s = [...xs].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const lines = [`Layout shift sweep of ${ORIGIN}, ${started.toISOString()}: ${RUNS} run(s), network ${opts.net}, height ${HEIGHT}`];
for (const page of paths) for (const view of VIEWS) {
  const input = view.touch ? 'touch' : 'pointer';
  const ok = results.filter((r) => r.path === page && r.width === view.w && r.input === input && !r.error);
  if (!ok.length) continue;
  lines.push(`\n${page} ${view.w} ${input}: median CLS ${r4(median(ok.map((r) => r.cls)))} over ${ok.length} load(s) (${ok.map((r) => r.cls).join(', ')})`);
  const bySource = new Map();
  for (const r of ok) {
    const seen = new Map();
    // Siblings without an id share a selector path, so each path counts once per shift.
    for (const s of r.shifts) for (const sel of new Set(s.sources.map((src) => src.selector))) seen.set(sel, (seen.get(sel) || 0) + s.value);
    for (const [sel, v] of seen) { const e = bySource.get(sel) || { value: 0, loads: 0 }; e.value += v; e.loads++; bySource.set(sel, e); }
  }
  const top = [...bySource].filter(([, e]) => ok.length === 1 || e.loads > 1).sort((x, y) => y[1].value - x[1].value).slice(0, 5);
  for (const [sel, e] of top) lines.push(`  ${r4(e.value / ok.length)} per load, moved in ${e.loads} of ${ok.length}: ${sel}`);
  const once = [...bySource].filter(([, e]) => ok.length > 1 && e.loads === 1).sort((x, y) => y[1].value - x[1].value)[0];
  if (!top.length) lines.push('  no source moved in more than one load');
  if (once) lines.push(`  largest in one load only: ${r4(once[1].value)}: ${once[0]}`);
  for (const sel of WATCH) {
    const vs = ok.map((r) => r.watch[sel].value);
    const missing = ok.filter((r) => !r.watch[sel].found).length;
    lines.push(`  watched ${sel}: median ${r4(median(vs))} (${vs.join(', ')})${missing ? `; not on the page in ${missing} load(s)` : ''}`);
  }
}
const failed = results.filter((r) => r.error);
if (failed.length) {
  lines.push(`\nFailed loads (${failed.length} of ${results.length}):`);
  for (const r of failed) lines.push(`  ${r.path} ${r.width} ${r.input} run ${r.run}: ${r.error}`);
}
const unsettled = results.filter((r) => !r.error && !r.settled).length;
if (unsettled) lines.push(`\n${unsettled} load(s) were still busy 10 s after the load event; their late shifts may be missing.`);
const text = lines.join('\n') + '\n';
fs.writeFileSync(path.join(outDir, 'cls-sweep.txt'), text);
console.log('\n' + text);
