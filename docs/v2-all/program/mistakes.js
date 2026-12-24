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
const ROOT = path.join(__dirname, '..', '..', '..'), APP = path.join(ROOT, 'v2', 'app');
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
  const f = function () { return P; };
  const P = new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'nextNode' || k === 'previousNode' ? () => null : /^(firstChild|lastChild|nextSibling|previousSibling|parentNode|parentElement|nextElementSibling|previousElementSibling|firstElementChild)$/.test(k) ? null : k === 'length' ? 0 : k === 'then' ? undefined : P, apply: () => P, construct: () => P, set: () => true });
  return P;
}
function load(L) {
  const S = stub();
  const store = {};
  const STAGE = new Proxy({ say: s => '<p>' + s + '</p>', speak: () => {}, item: () => {}, quiet: () => {} }, { get: (t, k) => k in t ? t[k] : function () { return ''; } });
  const win = { STAGE, setTimeout: () => 0, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {}, requestAnimationFrame: () => 0,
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
  run(path.join(APP, 'stage', 'pv.js'));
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
  const got = { screens: {}, ladders: [], checks: [], mixedRuns: [] };
  let cur = null, depth = 0;
  const on = (where, it) => { (got.screens[where] = got.screens[where] || []).push(it); };
  /* the player, but quiet: each ask is noted and answered right at once */
  PV.show = () => {}; PV.tok = () => {}; PV.fb = () => {}; PV.info = () => {}; PV.go = () => {}; PV.half = () => null; PV.soon = () => {}; PV.lock = () => {};
  PV.next = (label, fn) => { if (typeof fn === 'function' && depth < 40) { depth++; try { fn(); } finally { depth--; } } };
  PV.ask = (sc, it, mode, next) => { const nh = PV.nextHint; PV.nextHint = null; if (nh && it && typeof it === 'object' && !it.hint) it.hint = nh[0];   /* as the real PV.ask: a Together screen's hint goes on its question */
    if (it && typeof it === 'object') on(cur.id, it); if (typeof next === 'function' && depth < 60) { depth++; try { next(true, it, it && it.n); } finally { depth--; } } };
  PV.ladder = (sc, levels, done) => { got.ladders.push({ at: cur.id, levels }); };
  PV.check = (sc, makeSet, done) => { got.checks.push({ at: cur.id, makeSet }); };
  const sc = ctx.document;
  for (const s of (lesson.screens || []).filter(s => s.sec !== 'done' && s.id !== 'done')) { cur = s; try { s.run(sc); } catch (e) { (got.errors = got.errors || []).push(s.id + ': ' + String(e.message || e).slice(0, 80)); } }
  /* the mixed review, drawn again and again (its items are often made at random) */
  for (const s of (lesson.screens || []).filter(s => s.sec === 'mixed')) {
    for (let i = 0; i < Math.min(N, 60); i++) { cur = { id: '__mixed' }; got.screens.__mixed = []; try { s.run(sc); } catch (e) { break; } got.mixedRuns.push(got.screens.__mixed.slice()); }
    delete got.screens.__mixed;
  }
  return { lesson, got, PV };
}

/* ---------- the checks ---------- */
function rightIndex(it) {
  if (it.kind === 'who' || it.kind === 'pick' || Array.isArray(it.opts)) {
    if (typeof it.right === 'number') return it.right;
    const nt = optText(it.n); const i = (it.opts || []).findIndex(o => optText(o) === nt); return i;
  }
  return -1;
}
const NUMEXPR = /^[\d\s.,+\-−×÷*/()=]+$/;
function val(e) { const s = e.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d),(\d{3})/g, '$1$2'); if (!/^[\d\s.+\-*/()]+$/.test(s) || !/\d/.test(s)) return null; try { const v = Function('return (' + s + ')')(); return typeof v === 'number' && isFinite(v) ? v : null; } catch (e) { return null; } }
/* the value an option stands for: "7 × 4" = 28, "28" = 28; an equation "a = b" is true or false */
function optVal(t) { if (!NUMEXPR.test(t)) return null; if (t.includes('=')) { const p = t.split('='); const vs = p.map(val); if (vs.some(v => v == null)) return null; return { eq: vs.every(v => Math.abs(v - vs[0]) < 1e-9) }; } const v = val(t); return v == null ? null : { v }; }

function checkItem(it, where, F, ctxNote) {
  /* M8h: a hint that only says the task again teaches nothing (audit 2026-12-20: pv1 "Count the boxes first." under "Count the boxes first. Then trays, then ones.") */
  if (it && typeof it.hint === 'string') { const ws = s => strip(s).toLowerCase().replace(/\u2212/g, ' minus ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => (w.length > 2 || /^[0-9]+$/.test(w) || /^(no|not)$/.test(w)) && !HSTOP.has(w));
    const h = ws(it.hint), s = new Set(ws(it.say)); if (h.length >= 2 && h.every(w => s.has(w))) F.push({ code: 'M8h', where, msg: `the hint only says the task again: "${strip(it.hint)}" under "${strip(it.say).slice(0, 70)}"` }); }
  const add = (code, msg) => F.push({ code, where, msg: msg + (ctxNote ? ' [' + ctxNote + ']' : '') });
  if (Array.isArray(it.opts) && it.opts.length) {
    const T = it.opts.map(optText), ri = rightIndex(it);
    const RAW = it.opts.map(o => typeof o === 'string' ? o : JSON.stringify(o));
    /* two choices the same, one of them the right one: a second right answer (two wrong ones the same is only a lost choice) */
    const seen = {}; RAW.forEach((t, i) => { if (t && seen[t] != null && (i === ri || seen[t] === ri)) add('M3', `two choices the same: "${(T[i] || t).slice(0, 60)}" in "${strip(it.say).slice(0, 60)}"`); seen[t] = i; });
    /* the same amount counts only when the ask is about the amount, not how it is written (a double, lined up, in order) */
    const amountAsk = /same as|equal|how much|how many|what is|= \?|answer/i.test(strip(it.say)) && !/primes|factors|expression|as a /i.test(strip(it.say));
    const formAsk = /double|lined up|line up|in order|written|which way|regroup|trade|first step/i.test(strip(it.say));
    if (ri >= 0 && it.kind !== 'who' && !formAsk && RAW.every(r => !/</.test(r))) {
      const rv = optVal(T[ri]);
      if (rv) T.forEach((t, i) => { if (i === ri) return; const v = optVal(t); if (!v) return;
        if (amountAsk && rv.v != null && v.v != null && Math.abs(rv.v - v.v) < 1e-9) add('M3', `a decoy that is the same amount as the answer: "${t}" = "${T[ri]}" in "${strip(it.say).slice(0, 60)}"`);
        if (rv.eq === true && v.eq === true && /mistake|right|true|correct/i.test(strip(it.say))) add('M3', `a decoy that is also true: "${t}" next to "${T[ri]}" in "${strip(it.say).slice(0, 60)}"`); });
    }
  }
  const padLike = it.kind === 'pad' || ((it.kind === 'count' || it.kind === 'rmeas' || it.kind === 'hop') && typeof it.n === 'number');
  if (padLike && typeof it.n === 'number' && !(it.kind === 'rmeas' && !it.start)) {
    const max = it.kind === 'pad' ? (it.max || 4) : 4, n = it.n, neg = it.kind === 'pad' && it.neg, dec = it.kind === 'pad' && it.dec;
    const digits = String(Math.abs(n)).replace('.', '').replace(/^0+(?=\d)/, '');
    if (n < 0 && !neg) add('M28', `answer ${n} is below 0 and the keypad has no minus key: "${strip(it.say).slice(0, 60)}"`);
    if (!Number.isInteger(n) && !dec) add('M28', `answer ${n} has a point and the keypad has no point key: "${strip(it.say).slice(0, 60)}"`);
    if (digits.length > max) add('M28', `answer ${n} has ${digits.length} digits and the keypad takes ${max}: "${strip(it.say).slice(0, 60)}"`);
    if (!isFinite(n)) add('M28', `answer is not a number (${n}): "${strip(it.say).slice(0, 60)}"`);
  }
}

function analyse(L) {
  const F = []; let cap;
  try { cap = capture(L); } catch (e) { return { page: L.page, error: String(e.message || e).slice(0, 160), F }; }
  const { lesson, got, PV } = cap; L.lesson = lesson;
  const makers = {};   /* key -> list of items drawn by one maker */
  const note = (key, it) => { (makers[key] = makers[key] || []).push(it); };
  /* the lesson's screens, once each (their makers drawn again where random) */
  for (const [id, items] of Object.entries(got.screens)) items.forEach((it, i) => { checkItem(it, id + '#' + (i + 1), F); });
  /* practice ladder */
  const ladderTemplates = new Set(), checkTemplates = new Set(); let ladderRepeats = 0, ladderDraws = 0;
  for (const lad of got.ladders) lad.levels.forEach((lv, li) => {
    for (let k = 0; k < (lv.n || 0); k++) for (let r = 0; r < N; r++) {
      let it; try { it = lv.gen(k); } catch (e) { F.push({ code: 'ERR', where: `ladder L${li + 1}#${k + 1}`, msg: 'maker throws: ' + String(e.message).slice(0, 80) }); break; }
      if (!it) continue; const key = `practice L${li + 1}#${k + 1}`; note(key, it); ladderTemplates.add(it.kind + '|' + tmpl(it.say));
      if (r < 20) checkItem(it, key, F);
    }
    /* the ladder's own walk, as the player does it (8 tries to avoid a repeat) */
    for (let r = 0; r < Math.ceil(N / 4); r++) { let prev = null;
      for (let k = 0; k < (lv.n || 0); k++) { let it = lv.gen(k), t = 0; while (t++ < 8 && prev && sig(it) === sig(prev)) it = lv.gen(k); ladderDraws++; if (prev && sig(it) === sig(prev)) ladderRepeats++; prev = it; } }
  });
  /* the check */
  const firstCheck = [];
  for (const ch of got.checks) for (let r = 0; r < N; r++) {
    let set; try { set = ch.makeSet(); } catch (e) { F.push({ code: 'ERR', where: 'check', msg: 'check set throws: ' + String(e.message).slice(0, 80) }); break; }
    if (!Array.isArray(set)) break;
    set.forEach((it, i) => { if (!it) return; const key = `check #${i + 1}`; note(key, it); checkTemplates.add(it.kind + '|' + tmpl(it.say)); if (r < 20) checkItem(it, key, F); });
    if (set[0]) firstCheck.push(set[0]);
  }
  /* the mixed review */
  const mixedT = new Set(); let mixedPairs = 0, intoCheck = 0, intoTries = 0;
  got.mixedRuns.forEach((items, r) => {
    items.forEach((it, i) => { note(`mixed #${i + 1}`, it); mixedT.add(it.kind + '|' + tmpl(it.say)); if (r < 20) checkItem(it, `mixed #${i + 1}`, F);
      if (i && sig(it) === sig(items[i - 1])) mixedPairs++; });
    const last = items[items.length - 1];
    if (last && firstCheck.length) { const c = firstCheck[r % firstCheck.length]; intoTries++; if (sig(c) === sig(last)) intoCheck++; }
  });
  /* the check's own walk: a repeat inside a set is already guarded by PV.check; the mixed review's end into the check's start is not */
  if (mixedPairs) F.push({ code: 'M3f', where: 'mixed', msg: `the same question twice in a row inside the mixed review (${mixedPairs} times in ${got.mixedRuns.length} runs)` });
  if (intoCheck) F.push({ code: 'M3f', where: 'mixed → check', msg: `the mixed review's last question is the check's first (${intoCheck} times in ${intoTries} runs)` });
  if (ladderRepeats) F.push({ code: 'M3f', where: 'practice', msg: `the same question twice in a row in practice, even after the player's 8 tries (${ladderRepeats} in ${ladderDraws} draws): a maker that draws too few questions` });
  /* M7: today's skill in the mixed review */
  const today = new Set([...ladderTemplates, ...checkTemplates]);
  if (got.mixedRuns.length && got.mixedRuns.some(x => x.length) && today.size && ![...mixedT].some(t => today.has(t))) {
    /* looser: the same kind and the same tool act, or a mixed item made by today's makers (same 'act' or 'short' shape) */
    const kindsToday = new Set([...today].map(t => t.split('|')[0]));
    const shortsToday = new Set(); Object.entries(makers).filter(([k]) => /^(practice|check)/.test(k)).forEach(([, a]) => a.forEach(it => it.short && shortsToday.add(tmpl(it.short))));
    const hit = got.mixedRuns.some(items => items.some(it => it.short && shortsToday.has(tmpl(it.short))));
    if (!hit) F.push({ code: 'M7', where: 'mixed', msg: `no mixed review question is of today's skill (none matches a practice or check question; kinds today: ${[...kindsToday].join(', ')})` });
  }
  /* a lesson whose game level follows has no mixed review: the game mixes earlier skills back in (HoS 2026-12-20: no busy work, the game reinforces) */
  if (!got.mixedRuns.length && !lesson.game && (lesson.screens || []).length && got.ladders.length) F.push({ code: 'M7', where: 'mixed', msg: 'the lesson has no mixed review screen (sec: \'mixed\')' });
  /* M5p: a pack-it question (build, from an empty mat) that needs more than 12 pieces is a tapping job (audit 2026-12-20: "Pack 989" took 26 taps) */
  { const worst = {}, look = (key, it) => { for (; it; it = it.then) if (it.kind === 'build' && !it.start && typeof it.n === 'number') {
      const p = String(it.n).split('').reduce((s, d) => s + +d, 0); if (p > 12 && (!worst[key] || worst[key].p < p)) worst[key] = { p, n: it.n }; } };
    Object.entries(makers).forEach(([k, l]) => l.forEach(it => look(k, it)));
    Object.entries(got.screens).forEach(([id, l]) => l.forEach((it, i) => look(id + '#' + (i + 1), it)));
    Object.entries(worst).forEach(([k, w]) => F.push({ code: 'M5p', where: k, msg: `"Pack ${w.n}" needs ${w.p} pieces (at most 12: a tapping job, not thinking)` })); }
  /* per maker: answer place, middle, always the same answer */
  let choiceMakers = 0, longestMakers = 0; const longestList = [];
  for (const [key, items] of Object.entries(makers)) {
    const picks = items.filter(it => Array.isArray(it.opts) && it.opts.length >= 2 && it.kind !== 'who' && rightIndex(it) >= 0);
    if (picks.length >= 20) {
      const idx = new Set(picks.map(rightIndex)), nopt = Math.min(...picks.map(p => p.opts.length));
      const says = new Set(picks.map(p => strip(p.say))), sets = new Set(picks.map(p => p.opts.map(optText).sort().join('|')));
      const shuffled = lesson.shufPicks && picks.every(p => !p.keep && p.opts.length > 2);
      if (!shuffled && idx.size === 1 && nopt >= 2 && (says.size > 1 || sets.size > 1)) F.push({ code: 'M3c', where: key, msg: `the right choice is always choice ${[...idx][0] + 1} of ${nopt} (${picks.length} draws): "${strip(picks[0].say).slice(0, 60)}"` });
      const num = picks.filter(p => p.opts.length >= 3 && p.opts.every(o => optVal(optText(o)) && optVal(optText(o)).v != null));
      if (num.length >= 20) { const mid = num.filter(p => { const vs = p.opts.map(o => optVal(optText(o)).v), r = vs[rightIndex(p)], s = vs.slice().sort((a, b) => a - b); return s.length % 2 && s[(s.length - 1) / 2] === r && s[0] < r && r < s[s.length - 1]; }).length;
        if (mid === num.length) F.push({ code: 'M3e', where: key, msg: `the right number is always the middle one (${mid} of ${num.length}): "${strip(num[0].say).slice(0, 60)}" ${num[0].opts.map(optText).join(' / ')}` }); }
      const tp = picks.filter(p => p.opts.every(o => !Array.isArray(o) && optText(o))); if (tp.length) choiceMakers++;
      const lon = tp.filter(p => { const Ls = p.opts.map(o => optText(o).length), r = Ls[rightIndex(p)]; return r === Math.max(...Ls) && Ls.filter(x => x === r).length === 1; }).length;
      if (lon / picks.length > 0.5) { longestMakers++; longestList.push(key); }
    } else if (picks.length) {
      const tp = picks.filter(p => p.opts.every(o => !Array.isArray(o) && optText(o))); if (tp.length) choiceMakers++;
      const lon = tp.filter(p => { const Ls = p.opts.map(o => optText(o).length), r = Ls[rightIndex(p)]; return r === Math.max(...Ls) && Ls.filter(x => x === r).length === 1; }).length;
      if (lon / picks.length > 0.5) { longestMakers++; longestList.push(key); }
    }
    /* M3d: the question changes, the answer never does */
    if (items.length >= 20) {
      const says = new Set(items.map(it => strip(it.say) + '|' + strip(it.show).slice(0, 400)));
      const ansOf = it => Array.isArray(it.opts) && rightIndex(it) >= 0 ? (typeof it.opts[rightIndex(it)] === 'string' ? (/</.test(it.opts[rightIndex(it)]) ? it.opts[rightIndex(it)] : optText(it.opts[rightIndex(it)])) : JSON.stringify(it.opts[rightIndex(it)])) : it.n !== undefined ? JSON.stringify(it.n) : it.find !== undefined ? JSON.stringify(it.find) : it.ansText !== undefined ? String(it.ansText) : undefined;
      const ans = new Set(items.map(ansOf));
      /* meant to stay the same: times 0 or times 1 facts (the property is the skill), or an item marked same: 'why' */
      const meant = items.some(it => it.same) || items.every(it => /(^|\D)[01] ×|× [01](\D|$)|÷ 1(\D|$)/.test(strip(it.say) + ' ' + strip(it.short)));
      const kinds = new Set(items.map(it => it.kind));
      if (says.size >= 3 && ans.size === 1 && !ans.has(undefined) && !meant && kinds.size === 1 && !/^(who)$/.test(items[0].kind)) F.push({ code: 'M3d', where: key, msg: `the answer is always "${[...ans][0].slice(0, 40)}" while the question changes (${says.size} questions in ${items.length} draws): "${strip(items[0].say).slice(0, 60)}"` });
    }
  }
  /* screens asked once (hook, teach, together, big moment): count toward the longest rule too */
  for (const [id, items] of Object.entries(got.screens)) items.forEach(it => { if (Array.isArray(it.opts) && it.opts.length >= 2 && it.kind !== 'who' && rightIndex(it) >= 0 && it.opts.every(o => !Array.isArray(o) && optText(o))) { choiceMakers++; const Ls = it.opts.map(o => optText(o).length), r = Ls[rightIndex(it)]; if (r === Math.max(...Ls) && Ls.filter(x => x === r).length === 1) { longestMakers++; longestList.push(id); } } });
  if (choiceMakers >= 3 && longestMakers > choiceMakers / 3) F.push({ code: 'M7c', where: 'lesson', msg: `the right choice is the longest in ${longestMakers} of ${choiceMakers} choice questions (at most a third): ${longestList.slice(0, 6).join(', ')}` });
  /* S1 (HoS 2026-12-20, the scene is the lesson; LESSON-STAGE.md section 0): the lesson has one big story scene that stays the
     middle of the screen (PV.run({ scene: { pic, grows } }), or scene.work: true when the pieces he moves are what grows, HoS 2026-12-20), and at least two of every three practice and check questions are
     acts on it (a kind in ACT, or an item marked act: true), not a keypad or a row of choice boxes. */
  { const keys = Object.keys(makers).filter(k => /^(practice|check)/.test(k)), acts = keys.filter(k => makers[k].some(it => ACT.test(it.kind) || it.act === true));
    const sc = lesson && lesson.scene, miss = [], why = lesson && lesson.look && String(lesson.look.why || '').trim();
    if (why && why.split(/\s+/).length >= 8) { /* a written reason a scene does not fit; the reviewer's "feel" score judges it */ } else {
    if (!sc || !sc.pic) miss.push('no scene (PV.run needs scene: { pic, grows }: one big story picture that stays the middle of every screen)');
    else if (!sc.grows && !sc.work) miss.push('the scene has nothing that grows with each right answer (scene.grows)');
    if (keys.length && acts.length * 3 < keys.length * 2) miss.push(`only ${acts.length} of ${keys.length} practice and check questions are acts on the scene (at least two of every three)`);
    if (miss.length) F.push({ code: 'S1', where: 'scene', msg: miss.join('; ') + ' (or PV.run({ look: { why } }): why a scene does not fit this lesson)' }); } }
  /* W1 (HoS 2026-12-20, plain words): a grown-up name for a method or idea in a line he sees, unless the lesson teaches that word
     (a comment "PLAIN-WORDS-TAUGHT: fact family, ..." in the lesson's own file names the words it teaches, with a picture). */
  const id = L.page.split('/')[1], own = L.scripts.filter(x => path.basename(x) === id + '.js' && !/^\.\.\//.test(x))   /* the lesson's own file, not a shared one with the same name (../games/half.js) */.map(x => resolve(L.dir, x)).filter(x => fs.existsSync(x));
  for (const fp of own) {
    const src = fs.readFileSync(fp, 'utf8'), tm = src.match(/PLAIN-WORDS-TAUGHT:([^*\n]*)/), taught = tm ? tm[1].split(',').map(x => x.trim().toLowerCase()).filter(Boolean) : [];
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[\s;{}])\/\/[^\n]*/g, '$1');
    const strs = (code.match(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/g) || []).join(' ').toLowerCase();
    const hits = [...new Set((strs.match(GROWN) || []).map(x => x.replace(/\s+/g, ' ')))].filter(x => !taught.some(t => x.startsWith(t)));
    if (hits.length) F.push({ code: 'W1', where: 'words', msg: `grown-up words he is asked to use or name: "${hits.join('", "')}" (say what to do instead: "Hop 2.", "Put 6 more.")` });
  }
  (got.errors || []).forEach(e => F.push({ code: 'ERR', where: 'screen', msg: 'screen throws in the check: ' + e }));
  /* one line per kind of finding and place */
  const seen = new Set(), uniq = F.filter(f => { const k = f.code + f.where + f.msg.replace(/\d+/g, '#'); if (seen.has(k)) return false; seen.add(k); return true; });
  return { page: L.page, F: uniq };
}

/* S1: kinds where he moves or taps things in a picture (not a keypad, not a row of sentences to pick from) */
const ACT = /^(tenf|nline|hop|build|wbuild|trays|trace|sort|shapes|shade|plot|pairs|make|group|fline|findall|fcut|fbar|dots|discs|deal|count|arr|area|area2|atile|rmeas|rcut|rank|mcol|bset|scat|units|tset|stretch|scene)$/;
/* W1: names for methods and ideas that tell a child nothing about what to do (HoS 2026-12-20) */
const GROWN = /\b(fast(est)? ways?|best way|smart way|strateg(y|ies)|think (addition|subtraction)|fact famil(y|ies)|use a double|decompos(e|ing)|mental math|which method|which tool)\b/g;
/* ---------- run ---------- */
const all = lessonPages().filter(L => !want.length || want.some(w => L.page === w || L.page.startsWith(w.replace(/\/$/, '') + '/')));
const rep = {}; let found = 0; const lines = [];
const CODES = { M8h: 'a hint that only says the task again', M5p: 'a pack-it question over 12 pieces', M3: 'a wrong choice that is also right', M3c: 'the answer always in one place', M3e: 'the answer always the middle number', M7c: 'the answer too often the longest', M3d: 'the answer always the same', M7: "today's skill missing from the mixed review", M28: 'an answer the keypad cannot type', M3f: 'the same question twice in a row', W1: 'grown-up words for a method (plain words rule)', S1: 'the easy way: no scene he acts on, and no reason given (Khan Academy level rule)', ERR: 'the check could not read it' };
for (const L of all) {
  const r = analyse(L); const fails = r.F.filter(f => f.code !== 'ERR'), errs = r.F.filter(f => f.code === 'ERR').map(f => f.where + ': ' + f.msg).concat(r.error ? [r.error] : []);
  rep[L.page] = { fail: fails.map(f => `${f.code} ${f.where}: ${f.msg}`), codes: fails.reduce((o, f) => (o[f.code] = (o[f.code] || 0) + 1, o), {}), errors: errs };
  found += fails.length;
  if (!JSON_OUT && (fails.length || errs.length || V)) { console.log(`${L.page}: ${fails.length} found${errs.length ? ', ' + errs.length + ' not read' : ''}`); if (V || fails.length <= 12) fails.forEach(f => console.log(`   ${f.code} ${f.where}: ${f.msg}`)); if (V) errs.forEach(e => console.log('   ERR ' + e)); }
}
if (JSON_OUT) process.stdout.write(JSON.stringify(rep));
else console.log(`${all.length} lessons, ${found} found, ${Object.values(rep).filter(r => r.errors.length).length} with parts not read`);
if (MD) {
  const byCode = {}; Object.values(rep).forEach(r => Object.entries(r.codes).forEach(([c, n]) => { byCode[c] = (byCode[c] || 0) + n; }));
  const folders = {}; Object.entries(rep).forEach(([p, r]) => { const f = p.split('/')[0]; folders[f] = folders[f] || { n: 0, bad: 0, found: 0 }; folders[f].n++; if (r.fail.length) folders[f].bad++; folders[f].found += r.fail.length; });
  let md = `# What the MISTAKES checks find (written by docs/v2-all/program/mistakes.js; do not edit by hand)\n\nRun ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC, ${all.length} lessons on the engine, each maker drawn ${N} times. ${found} findings.\n\n`;
  md += '| Mistake | Found |\n|---|---|\n' + Object.keys(CODES).filter(c => c !== 'ERR').map(c => `| ${c}: ${CODES[c]} | ${byCode[c] || 0} |`).join('\n') + '\n\n';
  md += '| Folder | Lessons | With a finding | Findings |\n|---|---|---|---|\n' + Object.entries(folders).map(([f, x]) => `| ${f} | ${x.n} | ${x.bad} | ${x.found} |`).join('\n') + '\n\n## Every finding\n\n';
  for (const [p, r] of Object.entries(rep)) if (r.fail.length) md += `- **${p}**\n` + r.fail.map(x => '  - ' + x.replace(/\|/g, '/')).join('\n') + '\n';
  const er = Object.entries(rep).filter(([, r]) => r.errors.length);
  if (er.length) md += `\n## Parts the check could not read (${er.length} lessons)\n\n` + er.map(([p, r]) => `- ${p}: ${r.errors.slice(0, 2).join('; ').slice(0, 200)}`).join('\n') + '\n';
  fs.writeFileSync(path.join(ROOT, MD), md);
}
process.exitCode = found ? 1 : 0;   /* not process.exit: it cut the --json output short in a pipe, so the gate said "could not run" (2026-12-21) */
