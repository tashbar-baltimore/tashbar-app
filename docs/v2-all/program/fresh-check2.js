/* FRESH CHECK 2 report (REV-FRESH SHOULDs; seat LOOK-FRESH taken over by session_01T5wrcm, 2026-12-23). Meir 2026-12-22: "a fresh check he does alone on something new".
   PV.check (stage/pv.js) now scores each drawn set: a question he was shown 100, a question on a sum he was shown or heard on a warm-up, I do or
   we do screen (a Watch me line such as "6 × 10 = 60") 10, a question from his practice 1; it keeps the lowest of up to 12 draws.
   This report draws each lesson's check 40 times the old way (the raw maker) and 40 times through the real PV.check, with one practice run
   before each, and prints the shares before -> after. Usage: node docs/v2-all/program/fresh-check2.js [pages ...] [-v]  (about 20 s for all)
   The loader below is fresh-check.js's (mistakes.js's), with the lines shown or spoken on each screen caught and its timers run. */
global.__TX = []; global.__Q = [];
/* FRESH CHECK report (seat LOOK-FRESH, session_01T5wrcjHXhLrh72DmLhS69a, 2026-12-23).
   Meir 2026-12-22: "a fresh check he does alone on something new". Does a lesson's check ask a question he was already shown or
   helped through (warm-up, I do, we do)? For every engine lesson it draws the check set 60 times the old way (the raw maker) and
   60 times through the real PV.check of stage/pv.js (which since 2026-12-23 keeps the set with the fewest such questions), and
   prints the share of repeated check questions before -> after.
   Usage: node docs/v2-all/program/fresh-check.js [pages ...]   (about 4 minutes for all; the loader below is mistakes.js's)
   First run, 2026-12-23: lessons with a repeat 168 -> 2; repeated check questions 1331 -> 67 (then frac3b's fixed first item fixed). */
/* J1 (2026-12-18): MISTAKES.md as a check. Seat J1, session_01BjtXCSUdUnmMw86uCQ6vpm.
   Every 2.0 lesson on the engine (v2/app/<folder>/<id>.js calling PV.run) is loaded in node with a stand-in page, no browser.
   Each screen runs; every question it asks is caught; the practice ladder's makers, the check's set and the mixed review are
   drawn many times (N, default 120). Then, per lesson:
     M3   a wrong choice that is also right: two choices with the same text, or a decoy that is the same sum as the right one
          (MISTAKES 3, 3b, 32);
     M3c  the right choice always in the same place (a maker drawn 20+ times whose right answer never moves; MISTAKES 3c, 97);
     M3e  the right number always the middle of three or more (MISTAKES 3e);
     M7c  the right choice the longest in more than a third of the lesson's choice makers (MISTAKES 7c);
     M3d  a maker whose answer never changes while its question does (a Yes/No always No, a range always 5; MISTAKES 3d, 94);
     M7   today's skill missing from the mixed review: no mixed item is of a kind the practice or the check asks (MISTAKES 7, 7d);
     M28  an answer the keypad cannot type (below 0 with no minus key, a point with no point key, more digits than the pad takes);
     M3f  the same question twice in a row (inside the mixed review, the mixed review's last into the check's first, or the
          ladder after its own guard; MISTAKES 3f).
     W1   a grown-up name for a method or idea ("fast way", "strategy", "fact family") in a line he sees, unless the lesson
          teaches that word (HoS 2026-12-20, plain words; LESSON-STAGE.md section 0).
     S1   no big story scene that stays the middle of the screen, nothing in it that grows, or fewer than two of every three
          practice and check questions are acts on it (HoS 2026-12-20, the scene rule; LESSON-STAGE.md section 0).
   A word not yet taught (MISTAKES 0a) is the job of decodable.py (Word Study Level 1-2 and Reading), run beside this one by
   v2/tests/mistakes.js.
   Usage: node docs/v2-all/program/mistakes.js [pages ...] [-v] [--json] [--md docs/v2-all/MISTAKE-CHECKS.md] [N=120]
          pages are like g3-math/times3 or a folder like g3-math. Exit 1 when anything is found. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, "..", "..", ".."), APP = path.join(ROOT, "v2", "app");
const args = process.argv.slice(2), V = args.includes('-v'), JSON_OUT = args.includes('--json');
const mdAt = args.indexOf('--md'), MD = mdAt >= 0 ? args[mdAt + 1] : null;
const N = +((args.find(a => /^N=\d+$/.test(a)) || 'N=120').slice(2));
const want = args.filter((a, i) => !/^-/.test(a) && !/^N=/.test(a) && !(mdAt >= 0 && i === mdAt + 1));

/* ---------- which pages ---------- */
function lessonPages() {
  const out = [];
  for (const d of fs.readdirSync(APP).sort()) {
    const dir = path.join(APP, d); if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
      if (!f.endsWith('.html')) continue;
      const h = fs.readFileSync(path.join(dir, f), 'utf8'); if (!/stage\/pv\.js/.test(h)) continue;
      const scripts = [...h.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]).filter(s => !/stage\/(stage|pv)\.js/.test(s) && !/^https?:/.test(s));
      out.push({ page: d + '/' + f.replace(/\.html$/, ''), dir, scripts });
    }
  }
  return out;
}
const resolve = (dir, s) => s.startsWith('/') ? path.join(APP, s) : path.join(dir, s);

/* ---------- a stand-in page: anything the lesson touches answers quietly ---------- */
function stub() {
  const f = function () { for (const a of arguments) if (typeof a === 'string') global.__TX.push(a); return P; };
  const P = new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'nextNode' || k === 'previousNode' ? () => null : /^(firstChild|lastChild|nextSibling|previousSibling|parentNode|parentElement|nextElementSibling|previousElementSibling|firstElementChild)$/.test(k) ? null : k === 'length' ? 0 : k === 'then' ? undefined : P, apply: () => P, construct: () => P, set: (t, k, v) => { if (typeof v === 'string') global.__TX.push(v); return true; } });
  return P;
}
function load(L) {
  const S = stub();
  const store = {};
  const STAGE = new Proxy({ say: s => { global.__TX.push(String(s)); return '<p>' + s + '</p>'; }, speak: s => { global.__TX.push(String(s)); }, item: () => {}, quiet: () => {} }, { get: (t, k) => k in t ? t[k] : function () { return ''; } });
  const win = { STAGE, setTimeout: (fn) => { if (typeof fn === 'function') global.__Q.push(fn); return 0; }, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {}, requestAnimationFrame: () => 0,
    localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    sessionStorage: { getItem: () => null, setItem: () => {} }, location: { search: '', hash: '', href: 'http://x/', pathname: '/' + L.page },
    document: S, navigator: { userAgent: 'node' }, speechSynthesis: S, addEventListener: (e, f) => { if (/DOMContentLoaded|load/.test(e) && typeof f === 'function') (win.__ready = win.__ready || []).push(f); }, removeEventListener: () => {}, matchMedia: () => ({ matches: false, addListener() {} }),
    Audio: function () { return S; }, NodeFilter: { SHOW_TEXT: 4, SHOW_ELEMENT: 1 }, MutationObserver: function () { return { observe() {}, disconnect() {} }; }, ResizeObserver: function () { return { observe() {}, disconnect() {} }; }, IntersectionObserver: function () { return { observe() {}, disconnect() {} }; }, AudioContext: function () { return S; }, Image: function () { return S; }, fetch: () => new Promise(() => {}), console: { log() {}, warn() {}, error() {}, info() {} },
    innerWidth: 1366, innerHeight: 768, performance: { now: () => 0 }, getComputedStyle: () => S, scrollTo() {}, alert() {} };
  win.window = win; win.self = win; win.top = win;
  /* the same draws every run (a seeded Math.random per lesson), so the kit never flips on luck */
  let seed = [...L.page].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 2166136261);
  const M = Object.create(Math); M.random = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const ctx = vm.createContext(Object.assign(win, { Math: M, JSON, Date, Object, Array, String, Number, RegExp, Error, Map, Set, Promise, parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent }));
  const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f, timeout: 5000 });
  run(path.join(APP, 'stage', 'pv.js')); ctx.__realCheck = ctx.PV.check; ctx.__realAsk = ctx.PV.ask;
  return { ctx, run };
}

/* ---------- catch every question ---------- */
const HSTOP = new Set('the and then that this with you your are for has have its it\'s one first next'.split(' '));
const strip = h => String(h == null ? '' : h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const optText = o => strip(o && typeof o === 'object' ? (o.say != null ? o.say : o.name != null ? o.name : o.t != null ? o.t : JSON.stringify(o)) : o);
const tmpl = s => strip(s).replace(/\d+([.,]\d+)?/g, '#').replace(/\b(Chaim|Dovid|Avi|Eli|Moshe|Yossi|Shmuli|Ari|Akiva|Ezra|Binyamin|Yehuda|Avrumi|Menachem|Naftali|Shimon|Tzvi|Nosson|Yisroel|Zeidy|Bubby|Abba|Ima)\b/g, 'NAME');
const sig = o => JSON.stringify(o, (k, v) => k.charAt(0) === '_' || k === 'res' || k === 'pay' || k === 'head' ? undefined : v);

function capture(L) {
  const { ctx, run } = load(L);
  const PV = ctx.PV; let lesson = null;
  PV.run = l => { lesson = l; };
  for (const s of L.scripts) { const f = resolve(path.join(APP, L.page.split('/')[0]), s); if (fs.existsSync(f) && !/\/(games\/half|stage\/plan)\.js$/.test(f)) run(f); }
  (ctx.__ready || []).forEach(f => f());
  if (!lesson) throw new Error('PV.run was never called');
  PV.L = lesson; PV.log = { practiceMiss: 0, product: [] };
  const got = { text: {}, screens: {}, ladders: [], checks: [], mixedRuns: [] };
  let cur = null, depth = 0;
  const on = (where, it) => { (got.screens[where] = got.screens[where] || []).push(it); };
  /* the player, but quiet: each ask is noted and answered right at once */
  PV.show = (sc, h) => { global.__TX.push(String(h)); }; PV.tok = () => {}; PV.fb = () => {}; PV.info = () => {}; PV.go = () => {}; PV.half = () => null; PV.soon = () => {}; PV.lock = () => {};
  PV.next = (label, fn) => { if (typeof fn === 'function' && depth < 40) { depth++; try { fn(); } finally { depth--; } } };
  PV.ask = (sc, it, mode, next) => { const nh = PV.nextHint; PV.nextHint = null; if (nh && it && typeof it === 'object' && !it.hint) it.hint = nh[0];   /* as the real PV.ask: a Together screen's hint goes on its question */
    if (it && typeof it === 'object') on(cur.id, it); if (typeof next === 'function' && depth < 60) { depth++; try { next(true, it, it && it.n); } finally { depth--; } } };
  PV.ladder = (sc, levels, done) => { got.ladders.push({ at: cur.id, levels }); };
  PV.check = (sc, makeSet, done) => { got.checks.push({ at: cur.id, makeSet }); };
  const sc = ctx.document;
  for (const s of (lesson.screens || []).filter(s => s.sec !== 'done' && s.id !== 'done')) { cur = s; global.__TX = []; global.__Q = []; try { s.run(sc); let q = 0; while (global.__Q.length && q++ < 400) { try { global.__Q.shift()(); } catch (e) {} } (got.text[s.id] = got.text[s.id] || []).push(...global.__TX); } catch (e) { (got.errors = got.errors || []).push(s.id + ': ' + String(e.message || e).slice(0, 80)); } }
  /* the mixed review, drawn again and again (its items are often made at random) */
  for (const s of (lesson.screens || []).filter(s => s.sec === 'mixed')) {
    for (let i = 0; i < Math.min(N, 60); i++) { cur = { id: '__mixed' }; got.screens.__mixed = []; try { s.run(sc); } catch (e) { break; } got.mixedRuns.push(got.screens.__mixed.slice()); }
    delete got.screens.__mixed;
  }
  return { lesson, got, PV, ctx };
}



/* ---------- FRESH CHECK 2: Watch me sums and practice questions in the check ---------- */
const all2 = lessonPages().filter(L => !want.length || want.some(w => L.page === w || L.page.startsWith(w.replace(/\/$/, '') + '/')));
const R = 40, rows2 = [], freezes = []; let nl = 0;
/* every maker runs with a 2 s limit: a maker that never returns would freeze his page, so it is reported as FREEZE */
const inVm = (ctx, fn, args) => { ctx.__f = fn; ctx.__a = args; return vm.runInContext('__f.apply(null, __a)', ctx, { timeout: 2000 }); }; const tot = { b: [0, 0, 0, 0], a: [0, 0, 0, 0] };   /* [questions, shown, Watch me sum, practice] */
for (const L of all2) {
  let cap; try { cap = capture(L); } catch (e) { continue; }
  const { lesson, got, PV, ctx } = cap; if (!got.checks.length || !ctx.__realCheck) continue; nl++;
  const sec = {}; (lesson.screens || []).forEach(s => sec[s.id] = s.sec);
  const sh = {}, se = {};
  for (const [id, items] of Object.entries(got.screens)) if (/^(warm|learn|together)$/.test(sec[id] || '')) items.forEach(it => { const k = PV.qkey(it); if (k) sh[k] = 1; PV.exprs(PV.itemText(it)).forEach(e => se[e] = 1); });
  for (const [id, tx] of Object.entries(got.text)) if (/^(warm|learn|together)$/.test(sec[id] || '')) tx.forEach(t => PV.exprs(t).forEach(e => se[e] = 1));
  const practice = () => { const p = {}; got.ladders.forEach(ld => (ld.levels || []).forEach(lv => { for (let k = 0; k < (lv.n || 1); k++) { try { const it = inVm(ctx, lv.gen, [k]); if (it && typeof it === 'object') p[PV.qkey(it)] = 1; } catch (e) { if (/timed out/.test(e.message)) freezes.push(L.page + ' practice "' + lv.name + '" item ' + (k + 1)); } } })); return p; };
  const b = [0, 0, 0, 0], a = [0, 0, 0, 0], mk = got.checks[0].makeSet;
  const ex = new Set(); const tally = (x, sp, c) => { if (!x) return; c[0]++; const k = PV.qkey(x); if (sh[k]) c[1]++; else if (PV.exprs(PV.itemText(x)).some(e => se[e])) { c[2]++; if (c === a && ex.size < 3) ex.add(PV.exprs(PV.itemText(x)).filter(e => se[e]).join(',') + ' in "' + strip(x.short || x.say || '').slice(0, 50) + '"'); } else if (sp[k]) c[3]++; };
  for (let r = 0; r < R; r++) { const sp = practice(); let s; try { s = inVm(ctx, mk, []); } catch (e) { if (/timed out/.test(e.message)) freezes.push(L.page + ' check maker'); break; } if (Array.isArray(s)) s.forEach(x => tally(x, sp, b)); }
  for (let r = 0; r < R; r++) {
    const sp = practice(), items = []; PV._shown = Object.assign({}, sh); PV._shownEx = Object.assign({}, se); PV._prac = sp;
    PV.ask = (sc, it, mode, cb) => { items.push(it); if (items.length < 40) cb(true, it, it.n); };
    ctx.__mk = mk; try { vm.runInContext('__realCheck.call(PV, { sec: "check" }, __mk, function () {})', ctx, { timeout: 4000 }); } catch (e) { if (/timed out/.test(e.message)) freezes.push(L.page + ' PV.check'); break; }
    items.forEach(x => tally(x, sp, a));
  }
  b.forEach((v, i) => tot.b[i] += v); a.forEach((v, i) => tot.a[i] += v);
  const pc = (c, i) => c[0] ? (c[i] / c[0] * 100).toFixed(1) + '%' : '-';
  if (b[1] + b[2] + a[1] + a[2]) rows2.push([L.page, 'shown ' + pc(b, 1) + ' -> ' + pc(a, 1), 'Watch me sum ' + pc(b, 2) + ' -> ' + pc(a, 2), 'practice ' + pc(b, 3) + ' -> ' + pc(a, 3)].concat(V && ex.size ? ['e.g. ' + [...ex].join('; ')] : []));
}
rows2.sort((x, y) => parseFloat(y[2].split(' -> ')[1].split(' ').pop()) - parseFloat(x[2].split(' -> ')[1].split(' ').pop()));
rows2.slice(0, V ? 999 : 30).forEach(r => console.log(r.join('  ')));
[...new Set(freezes)].forEach(f => console.log('FREEZE ' + f));
const P2 = (c, i) => (c[i] / c[0] * 100).toFixed(1) + '%';
console.log(`${nl} lessons with a check, ${R} checks each. Check questions that repeat a question he was shown: ${P2(tot.b, 1)} -> ${P2(tot.a, 1)}; ` +
  `on a sum he was shown or heard (Watch me): ${P2(tot.b, 2)} -> ${P2(tot.a, 2)}; a practice question: ${P2(tot.b, 3)} -> ${P2(tot.a, 3)}`);
