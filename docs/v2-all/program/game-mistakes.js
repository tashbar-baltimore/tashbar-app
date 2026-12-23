/* docs/v2-all/program/game-mistakes.js: MISTAKES.md as checks on the GAME BANKS (Prompt A step 1; J1's HANDOFF "Next 3").
   Seat claude/claim-v2fix-1, 2026-12-18. mistakes.js does the lessons on the engine; this does the games' banks, the same way:
   each bank.js is loaded in node (no browser), every item of every level is read through the bank's own item()/judge(), and per level:
     G0b  a two-choice question: an item with exactly 2 things to tap (MISTAKES 0b, 43; RULES 12)
     G3   a broken choice set: the right answer is not among the choices, or two choices have the same text (MISTAKES 3, 3b)
     G3d  one answer is right in 75%+ of a level's items (6+ items, at most 4 different answers): he learns the answer (MISTAKES 3d, 94)
     G118 a fixed choice (the same buttons every item) that is right in under 10% of the level: a 3-way pick that is really 2-way (MISTAKES 118)
     G7c  the right choice is the only longest in more than half of a level's choice items (6+ items; MISTAKES 7c)
     G3f  the same question twice in one level (same text, same answer; the game deals in random order, so it can come twice in a row; 3f)
     G3c  a choice set the page shows in a fixed order whose right answer sits in the same place every item, or in 75%+ of 20+ items
          (MISTAKES 3c, 97; Quiz Show: the choices a question says aloud, "The keys, the pad, or the screen?")
   Usage: node docs/v2-all/program/game-mistakes.js [game ...] [-v] [--json] [--md docs/v2-all/GAME-MISTAKE-CHECKS.md]
   games: case switch-yard sky-bridges focus-cart yard snowline cedar-peak river trail flight market bakery word-tower quiz-show midbar-dash harbour cable-car. Exit 1 when anything is found. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), G = path.join(ROOT, 'v2', 'app', 'games');
const args = process.argv.slice(2), V = args.includes('-v'), JSON_OUT = args.includes('--json'), VALUES = args.includes('--values'), VAL = []; let GNOW = '';
const mdAt = args.indexOf('--md'), MD = mdAt >= 0 ? args[mdAt + 1] : null;
const want = args.filter((a, i) => !/^-/.test(a) && !(mdAt >= 0 && i === mdAt + 1));

/* a fixed seed, so the kit never flips on luck (banks that shuffle use Math.random) */
function seeded(s) { return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function load(g, files, name, search) {
  const M = Object.create(Math); M.random = seeded(12345);
  const w = { Math: M, console: { log() {}, warn() {}, error() {} } }; w.window = w; w.self = w;
  if (search) { w.location = { search }; w.localStorage = { getItem() { return null; }, setItem() {} }; w.URLSearchParams = URLSearchParams; }   /* Snowline: one mountain per ?m= (WS7) */
  const ctx = vm.createContext(w);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(G, g, f), 'utf8'), ctx, { filename: g + '/' + f });
  if (!w[name]) throw new Error(name + ' not set');
  return w[name];
}
const txt = x => String(x == null ? '' : x).replace(/<[^>]+>/g, '').trim();
const range = n => Array.from({ length: n }, (_, i) => i);

/* ---------- adapters: each gives, per level, its items as { q, right, choices?, fixed? } ---------- */
const GAMES = {
  'case': () => { const B = load('case', ['bank.js'], 'CASEBANK');
    return B.levels.map(l => ({ id: l.id, name: l.name, items: range(l.count).map(i => { const it = B.item(l.id, i); if (!it) return null;
      const right = txt([].concat(B._key(l.id, i)).join(' | '));
      const ch = (it.kind === 'pick' || it.kind === 'fix') && it.tiles ? it.tiles.map(txt) : null;
      return { q: it.kind + ': ' + txt(it.text), right, choices: ch, fixed: false }; }).filter(Boolean) })); },
  'switch-yard': () => { const B = load('switch-yard', ['bank.js'], 'SWBANK');
    return B.levels.map(l => ({ id: l.id, name: l.name, items: range((l.items || []).length).map(i => { const it = B.item(l.id, i); if (!it) return null;
      /* a line with 2 tracks (or a pair line) is dealt as a group, "Tap every car for <track>", paid only when all are right
         (cutLine() in game.js, MISTAKES 43): no single 2-way pick there */
      const cut = !!B.PAIR[l.op] || (B.tracks[l.op] || []).length === 2;
      return { q: txt(it.text), right: txt(B.judge(l.id, i, '\u0000').right), choices: cut ? null : (it.levers || []).map(txt), fixed: true }; }).filter(Boolean) })); },
  'sky-bridges': () => { const B = load('sky-bridges', ['bank.js'], 'SKYBANK');
    return B.levels.map(l => { const c = (B.level(l.id) || {}).count || 0;
      return { id: l.id, name: l.name, items: range(c).map(i => { const it = B.item(l.id, i); if (!it) return null;
        const ch = B.choices ? B.choices(l.id, i, 3) : null; let right = null;
        if (ch) for (const o of ch) if (B.judge(l.id, i, o).ok) right = txt(o);
        if (right == null) { const j = B.judge(l.id, i, '\u0000'); right = txt(j && j.right); }
        return { q: it.kind === 'ex' ? txt(it.t) : `${it.a} ${it.op} ${it.b}`, right, choices: ch ? ch.map(txt) : null, fixed: false, math: true }; }).filter(Boolean) }; }); },
  /* The Fruit Cart (C-FOCUS): the Sky Bridges facts; each row is the right value and 2 real-mistake look-alikes (FOCUS.lures), shuffled */
  'focus-cart': () => { const B = load('focus-cart', ['../sky-bridges/bank.js', '../../stage/focus.js', 'bank.js'], 'CARTBANK');
    return B.levels.map(l => ({ id: l.id, name: l.name, items: range(l.count).map(i => { const it = B.item(l.id, i); if (!it) return null;
      const ch = B.choices(l.id, i, 3); let right = null; for (const o of ch) if (B.judge(l.id, i, o).ok) right = txt(o);
      return { q: `${it.a} × ${it.b}`, right, choices: ch.map(txt), fixed: false, math: true }; }).filter(Boolean) })); },
  /* The Harbour Pilot: items are drawn fresh each round (he fills the lock or types the number; no choices to tap) */
  'harbour': () => { const B = load('harbour', ['bank.js'], 'HARBANK');
    return B.levels.map(l => ({ id: l.id, name: l.name, drawn: true, items: range(60).map(i => { const it = B.item(l.id, i); if (!it) return null;
      return { q: it.kind + ': ' + txt(it.t), right: txt(it.ans), math: true }; }).filter(Boolean) })); },
  'yard': () => { const B = load('yard', ['bank.js'], 'YARDBANK');
    return B.levels.map(l => { const c = (B.level(l.id) || {}).count || 0;
      return { id: l.id, name: l.name, items: range(c).map(i => { const it = B.item(l.id, i); if (!it) return null;
        return { q: l.op + ' ' + JSON.stringify(it.d), right: txt(B.judge(l.id, i, '\u0000').right), math: true }; }).filter(Boolean) }; }); },
  /* WS7 2026-12-20: every Word Study mountain (Levels 1, 2, 4-7 ...), not only the default one */
  'snowline': () => [1, 2, 3, 4, 5, 6, 7, 8].reduce((all, m) => { const B = load('snowline', ['ws-bank.js', 'bank.js'], 'SNOWBANK', '?m=' + m); if (B.mountain !== m) return all;
    return all.concat(B._all().filter(l => !all.some(x => x.id === l.id)).map(l => ({ id: l.id, name: l.name, items: range(l.items.length).map(i => { const a = B.item(l.id, i), b = B.item(l.id, i), c = B.item(l.id, i); if (!a) return null;
      const fixed = JSON.stringify(a.gates) === JSON.stringify(b.gates) && JSON.stringify(b.gates) === JSON.stringify(c.gates);
      return { q: a.kind + ': ' + txt(a.word) + ' ' + a.extra.map(txt).join(' '), right: txt(B.judge(l.id, i, '\u0000').right), choices: a.gates.map(txt), fixed }; }).filter(Boolean) }))); }, []),
  'river': () => { const B = load('river', ['bank.js'], 'RIVERBANK');   /* The River Run (G-WATER): a 'spot' rope's channels sit at their places on the number line (the place is the answer), a 'pick' rope's boards are shuffled */
    return B.levels.map(l => ({ id: l.id, name: l.name, items: range(l.items.length).map(i => { const a = B.item(l.id, i), b = B.item(l.id, i), c = B.item(l.id, i); if (!a) return null;
      const fixed = JSON.stringify(a.keys) === JSON.stringify(b.keys) && JSON.stringify(b.keys) === JSON.stringify(c.keys);
      return { q: a.kind + ': ' + txt(a.t), right: txt(B.judge(l.id, i, '\u0000').right), choices: a.keys.map(txt), fixed }; }).filter(Boolean) })); },
  'flight': () => { const B = load('flight', ['bank.js'], 'FLIGHTBANK');   /* The Valley Flight (C-GEO): a gate, field or number pick is a choice set (shuffled); a drop is any crossing of 121 (no choices) */
    return B.levels.map(l => ({ id: l.id, name: l.name, items: range(l.items.length).map(i => { const a = B.item(l.id, i), b = B.item(l.id, i), c = B.item(l.id, i); if (!a) return null;
      const fixed = !!a.keys && JSON.stringify(a.keys) === JSON.stringify(b.keys) && JSON.stringify(b.keys) === JSON.stringify(c.keys);
      return { q: a.kind + ': ' + txt(a.t) + ' ' + JSON.stringify(l.items[i].d), right: txt(B.judge(l.id, i, '\u0000').right), choices: a.keys ? a.keys.map(txt) : null, fixed }; }).filter(Boolean) })); },
  /* The Trail Riders (G-MOTO): three ramp boards, shuffled each time (no place to learn); every wrong board a named lesson mistake */
  'trail': () => { const B = load('trail', ['bank.js'], 'TRAILBANK');
    return B.levels.map(l => ({ id: l.id, name: l.name, items: range(l.items.length).map(i => { const a = B.item(l.id, i); if (!a) return null;
      return { q: a.kind + ': ' + txt(a.t) + ' ' + JSON.stringify(a.pic), right: txt(B.judge(l.id, i, '\u0000').right), choices: a.keys.map(txt), fixed: false, math: true }; }).filter(Boolean) })); },
  'cedar-peak': () => { const B = load('cedar-peak', ['bank.js'], 'PEAKBANK');
    return B._all().map(l => ({ id: l.id, name: l.name, items: range(l.items.length).map(i => { const a = B.item(l.id, i); if (!a) return null;
      return { q: a.kind + ': ' + txt(a.q), right: txt(B.judge(l.id, i, '\u0000').right), choices: a.gates.map(txt), fixed: !!(a.x && a.x.fixed), math: true }; }).filter(Boolean) })); },
  'market': () => { const B = load('market', ['bank.js'], 'MARKETBANK');
    /* errands are made fresh each time, errand k of a run of 8 (game.js B.make(R.lv, R.done)): draw 60 per shop, and judge each choice */
    return B.levels.map(l => ({ id: l.id, name: l.name, drawn: true, items: range(60).map(k => { const e = B.make(l.id, k % 8); if (!e) return null;
      let ch = e.opts ? e.opts.map(String) : e.kind === 'len' ? e.lens.map((_, j) => String(j)) : null, right = null;
      if (ch) ch.forEach((o, j) => { const v = e.opts ? e.opts[j] : j; if (B.judge(e, v).ok) right = o; });
      else { const j = B.judge(e, null); right = j && j.right != null ? txt(typeof j.right === 'object' ? JSON.stringify(j.right) : j.right) : ''; }
      return { q: txt(e.ask) + ' ' + JSON.stringify(e.lens || e.v || e.shape && e.shape.name || [e.a, e.b, e.n, e.h, e.m, e.w]), right: right == null ? '' : right,
        choices: e.kind === 'len' ? null : ch, fixed: false, lenAns: e.kind === 'len' }; }).filter(Boolean) })); },
  /* The Last Cable Car (C-MEAS): jobs are made fresh (B.make(level, job k)); he turns the watch or types the number; only 'which is more?'
     has things to tap, the three signs < = > in a fixed order */
  'cable-car': () => { const B = load('cable-car', ['bank.js'], 'CABLEBANK');
    return B.levels.map(l => ({ id: l.id, name: l.name, drawn: true, items: range(60).map(i => { const e = B.make(l.id, i % l.jobs); if (!e) return null;
      return { q: e.kind + ': ' + txt(e.say), right: txt(e.ans), choices: e.kind === 'cmp' ? e.opts.slice() : null, fixed: e.kind === 'cmp', math: true }; }).filter(Boolean) }))
      /* G-CABLE 12-23: THE CABLE RUN's switch towers (run.js): the three signs, dealt in a fresh order every tower (Fisher-Yates, as the run does) */
      .concat(B.choices ? B.levels.map(l => ({ id: 'RUN-' + l.id, name: 'Cable Run from ' + l.name, drawn: true, items: range(60).map(i => { const e = B.make(l.id, i % 24); if (!e) return null;
        const c = B.choices(e).slice(); for (let k = c.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [c[k], c[j]] = [c[j], c[k]]; }
        return { q: 'run ' + e.kind + ': ' + txt(e.say), right: c.find(x => x.ok).label, choices: c.map(x => x.label), fixed: false, math: true }; }).filter(Boolean) })) : []); },
  'bakery': () => { const B = load('bakery', ['bank.js'], 'BAKEBANK');
    return B.levels.map(l => ({ id: l.id, name: l.name, items: l.items.map(d => ({ q: d[0] + ': ' + txt(d.find(x => typeof x === 'string' && x.length > 8) || '') + ' ' + JSON.stringify(d.filter(x => typeof x !== 'string')),
      right: d[0] === 'box' ? String(d[2]) : d[0] === 'big' ? String(Math.min(d[1][0], d[1][1])) : JSON.stringify(d.slice(1).filter(x => typeof x !== 'string')), math: true })) })); },
  'word-tower': () => { const B = load('word-tower', ['rr-bank.js', 'bank.js'], 'TOWERBANK');
    return B.levels.map(l => ({ id: l.id, name: l.name, items: l.items.map(d => ({ q: d[0] + ': ' + txt(d[1]) + ' / ' + txt(d[2]),
      right: d[0] === 'pick' ? txt(d[3][0]) : d[0] === 'word' ? d[3].map(txt).join(' / ') : txt(d[3]),
      choices: d[0] === 'pick' ? d[3].map(txt) : null, fixed: false })) })); },
  /* Quiz Show: teams answer out loud, the teacher taps right or wrong: no choices, so only G3f and G3d, per lesson and per board */
  'quiz-show': () => { const w = { Math }; w.window = w; const ctx = vm.createContext(w);
    for (const f of fs.readdirSync(path.join(G, 'quiz-show', 'boards')).filter(f => f.endsWith('.js')).sort()) vm.runInContext(fs.readFileSync(path.join(G, 'quiz-show', 'boards', f), 'utf8'), ctx, { filename: f });
    const out = [];
    for (const sj of (w.QS_BANK && w.QS_BANK.subjects) || []) for (const u of sj.units || []) for (const l of u.lessons || [])
      out.push({ id: l.id, name: l.name, items: (l.items || []).map(x => ({ q: txt(x.q), right: txt(x.a) })) });
    for (const b of w.QS_BOARDS || []) { const its = []; JSON.stringify(b, (k, v) => { if (v && typeof v === 'object' && typeof v.q === 'string' && v.a != null) its.push({ q: txt(v.q), right: txt(v.a) }); return v; });
      out.push({ id: 'board ' + b.id, name: b.id, items: its }); }
    /* a question that says its choices aloud ("The keys, the pad, or the screen?") has them in a fixed order: one level for all of them */
    const norm = t => t.toLowerCase().replace(/^(the|a|an) /, '').replace(/[.!]$/, '').trim(), sp = [];
    for (const l of out) for (const x of l.items) { const m = x.q.match(/\?\s*([^?]+), or ([^?]+)\?\s*$/); if (!m) continue;
      const ch = m[1].split(/, /).concat([m[2]]).map(norm), a = norm(x.right), i = ch.findIndex(c => c === a || c.includes(a) || a.includes(c));
      if (i >= 0 && ch.length >= 3) sp.push({ q: l.id + ': ' + x.q, right: ch[i], choices: ch, fixed: true }); }
    out.push({ id: 'spoken choices', name: 'questions that say their choices', said: true, items: sp });
    return out; },
  /* Midbar Dash: its play code is a built bundle (game.js), so only its data: the same letter or vowel twice (same picture, same sound) */
  'midbar-dash': () => { const D = require(path.join(G, 'midbar-dash', 'data.js'));
    return [{ id: 'items', name: 'all items', items: Object.values(D.items || {}).map(x => ({ q: txt(x.he) + ' ' + txt(x.kind), right: txt(x.say) })) }]; }
};

/* ---------- the checks, per level ---------- */
function check(lv) {
  /* --values (report only, MONDAY 7, 12-22 REV-G-SKI-3): number choices where the right one is the smallest, middle or biggest value in 75%+ of 6+ items,
     so 'always pick the smallest' passes without the skill. Not counted in the exit code; a level whose question asks for the biggest or smallest is fine. */
  if (VALUES) { const num = lv.items.filter(x => x.choices && x.choices.length >= 3 && x.choices.every(c => /^-?\d+(\.\d+)?$/.test(String(c).trim())) && x.choices.includes(x.right));
    if (num.length >= 6) { const rk = {}; num.forEach(x => { const v = x.choices.map(Number).sort((a, b) => a - b), r = Number(x.right), k = r === v[0] ? 'smallest' : r === v[v.length - 1] ? 'biggest' : 'middle'; rk[k] = (rk[k] || 0) + 1; });
      const top = Object.keys(rk).sort((a, b) => rk[b] - rk[a])[0]; if (rk[top] / num.length >= 0.75) VAL.push(GNOW + ' ' + lv.id + ' ' + (lv.name || '') + ': the right one is the ' + top + ' number in ' + rk[top] + ' of ' + num.length); } }
  const f = [], its = lv.items, n = its.length;
  if (lv.said) { lv = Object.assign({}, lv, { drawn: true }); }
  const ci = its.filter(x => x.choices && x.choices.length);
  /* G0b: two things to tap */
  const two = ci.filter(x => x.choices.length === 2);
  if (two.length) f.push(`G0b ${lv.id}: ${two.length} of ${n} items have 2 choices (${[...new Set(two.map(x => x.choices.join(' / ')))].slice(0, 3).join('; ')})`);
  /* G3: broken sets */
  for (const x of lv.said ? [] : ci) {   /* spoken choices are split at commas, so a date like July 4, 1776 would look like two */
    if (x.right !== '' && !x.choices.includes(x.right)) f.push(`G3 ${lv.id}: the right answer '${x.right}' is not a choice: ${x.q.slice(0, 80)} [${x.choices.join(' / ')}]`);
    if (new Set(x.choices).size < x.choices.length) f.push(`G3 ${lv.id}: two choices the same: ${x.q.slice(0, 80)} [${x.choices.join(' / ')}]`);
  }
  /* G3d: one answer most of the time (categorical answers only) */
  if (n >= 6 && !lv.said) { const c = {}; its.forEach(x => c[x.right] = (c[x.right] || 0) + 1); const ks = Object.keys(c);
    if (ks.length <= 4) { const top = ks.sort((a, b) => c[b] - c[a])[0];
      if (c[top] / n >= 0.75 && !(lv.drawn && ks.length > 1 && c[top] / n < 0.9)) f.push(`G3d ${lv.id}: '${top}' is right in ${c[top]} of ${n} items`); } }
  /* G118: a fixed button that is (almost) never right */
  const fx = ci.filter(x => x.fixed && x.choices.length >= 3);
  if (fx.length >= 6 && !lv.said) { const sets = {}; fx.forEach(x => { const k = x.choices.join('|'); (sets[k] = sets[k] || []).push(x); });
    for (const [k, xs] of Object.entries(sets)) if (xs.length >= 6) for (const o of k.split('|')) { const r = xs.filter(x => x.right === o).length;
      if (r / xs.length < 0.1) f.push(`G118 ${lv.id}: '${o}' is right in ${r} of ${xs.length} items with the buttons ${k.replace(/\|/g, ' / ')}`); } }
  /* G7c: the right one the only longest */
  /* not for fixed buttons (the same labels on every item, e.g. Noun / Verb / Describing): their length tells nothing */
  const lc = ci.filter(x => !x.fixed && x.choices.length >= 3 && new Set(x.choices.map(c => c.length)).size > 1);
  if (lc.length >= 6) { const k = lc.filter(x => { const m = Math.max(...x.choices.map(c => c.length)); return x.right.length === m && x.choices.filter(c => c.length === m).length === 1; }).length;
    if (k / lc.length > 0.5) f.push(`G7c ${lv.id}: the right choice is the only longest in ${k} of ${lc.length} items`); }
  /* G3f: the same question twice (banks, not drawn errands: a fresh errand may repeat by chance and the game guards that) */
  if (!lv.drawn) { const seen = {}; its.forEach((x, i) => { const k = x.q + '=>' + x.right; if (seen[k] != null) f.push(`G3f ${lv.id}: items ${seen[k]} and ${i} are the same: ${x.q.slice(0, 80)}`); else seen[k] = i; }); }
  /* G3c: fixed order, right always in one place */
  const fo = ci.filter(x => x.fixed && x.choices.length >= 3 && !x.choices.every((c, j, a) => j === 0 || c === a[0]));
  if (fo.length >= 6) { const pl = new Set(fo.map(x => x.choices.indexOf(x.right))); if (pl.size === 1) f.push(`G3c ${lv.id}: the right gate is always number ${[...pl][0] + 1} of ${fo[0].choices.length}`);
    /* or nearly always: one place holds 75%+ of 20+ items */
    else if (fo.length >= 20) { const c = {}; fo.forEach(x => { const k = x.choices.indexOf(x.right) === x.choices.length - 1 ? 'last' : 'number ' + (x.choices.indexOf(x.right) + 1); c[k] = (c[k] || 0) + 1; });
      const top = Object.keys(c).sort((a, b) => c[b] - c[a])[0]; if (c[top] / fo.length >= 0.75) f.push(`G3c ${lv.id}: the right one is ${top} in ${c[top]} of ${fo.length} items`); } }
  return f;
}

const rep = {};
for (const g of Object.keys(GAMES)) { GNOW = g;
  if (want.length && !want.includes(g)) continue;
  const r = rep[g] = { levels: 0, items: 0, codes: {}, fail: [], errors: [] };
  let lvs; try { lvs = GAMES[g](); } catch (e) { r.errors.push(String(e && e.stack || e).split('\n').slice(0, 2).join(' ')); continue; }
  for (const lv of lvs) { r.levels++; r.items += lv.items.length;
    let f; try { f = check(lv); } catch (e) { r.errors.push(lv.id + ': ' + e.message); continue; }
    for (const x of f) { const c = x.split(' ')[0]; r.codes[c] = (r.codes[c] || 0) + 1; r.fail.push(x); } }
}
if (JSON_OUT) { console.log(JSON.stringify(rep)); process.exit(0); }
let bad = 0;
for (const [g, r] of Object.entries(rep)) {
  const k = r.fail.length + r.errors.length; bad += k;
  console.log(`${g}: ${r.levels} levels, ${r.items} items: ${k ? Object.entries(r.codes).map(([c, n]) => c + ' ' + n).join(', ') : 'clean'}${r.errors.length ? ' (' + r.errors.length + ' errors)' : ''}`);
  if (V) { r.errors.forEach(x => console.log('  ERROR ' + x)); r.fail.forEach(x => console.log('  ' + x)); }
}
if (MD) {
  const L = ['# Game banks: MISTAKES.md checks (generated)', '', 'Made by `node docs/v2-all/program/game-mistakes.js --md docs/v2-all/GAME-MISTAKE-CHECKS.md` (seat claude/claim-v2fix-1). ' +
    'Codes: G0b two choices (MISTAKES 0b, 43) · G3 right answer missing or two same choices (3, 3b) · G3d one answer most of the time (3d, 94) · ' +
    'G118 a fixed button almost never right (118) · G7c right is the only longest (7c) · G3f the same question twice in a level (3f) · G3c fixed order, right always one place (3c, 97). ' +
    'Each game\'s owner fixes its own lines; the baseline (`game-mistakes-baseline.json`) may only go down.', ''];
  for (const [g, r] of Object.entries(rep)) { L.push(`## ${g}: ${r.levels} levels, ${r.items} items: ${r.fail.length ? Object.entries(r.codes).map(([c, n]) => c + ' ' + n).join(', ') : 'clean'}`, '');
    r.errors.forEach(x => L.push('- ERROR ' + x)); r.fail.forEach(x => L.push('- ' + x.replace(/\|/g, '/'))); L.push(''); }
  fs.writeFileSync(path.join(ROOT, MD), L.join('\n'));
}
if (VALUES) { console.log('Value habits (report only): ' + VAL.length); VAL.forEach(x => console.log('  ' + x)); }
process.exit(bad ? 1 : 0);
