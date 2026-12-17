/* Level 4 math batch A (ang5, shp5, efr5, mix5, afr5): every generated item, worked again from what the boy sees (seat 2L, PROMPT-V6 section 4).
   Loads each lesson in a vm with a stub engine, captures the practice ladder, the check set, the together, big-moment, oops and mixed items,
   draws each generator N times and recomputes the answer from the item's own numbers (its `short` line, which is the screen's numbers).
   Picks: the right choice has the answer's value and no other choice has it (the two-right test). Findall: every right card is right, every other card wrong.
   shp5: every shape's side labels match its drawn lengths, its pairs of parallel sides and its lines of symmetry are found again from its points.
   Run: node docs/v2-all/program/l6-checks/chkl4a.js   (prints items checked and every bad one; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
const N = +process.env.N || 400;
let items = 0, bad = [];
const fail = (pg, it, msg) => { if (bad.length < 60) bad.push(pg + ': ' + msg + ' | ' + (it.short || it.say)); else bad.length++; };
const strip = h => String(h).replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
/* a value from a choice or a card: '2 3 4' (mixed, stacked), '11/4', '2 and 3/4', '45°' */
const valOf = s => { s = strip(s).replace(/ cup$/, '').replace('°', ''); let m;
  if ((m = s.match(/^(\d+) and (\d+)\/(\d+)$/))) return +m[1] + m[2] / m[3];
  if ((m = s.match(/^(\d+)\/(\d+)$/))) return m[1] / m[2];
  if ((m = s.match(/^(\d+) (\d+) (\d+)$/))) return +m[1] + m[2] / m[3];
  if ((m = s.match(/^(\d+)$/))) return +m[1];
  return NaN; };
/* evaluate a short line like '1 and 2/5 + 2 and 1/5', '7/10 − 3/10', '3/4 + 2/4 cup' */
const evalExpr = s => { const t = s.replace(/^(pick|shade|tap = |line |not ) ?/, '').replace(/ cup$/, '').split(/ ([+−]) /); let v = valOf(t[0]);
  for (let i = 1; i < t.length; i += 2) v = t[i] === '+' ? v + valOf(t[i + 1]) : v - valOf(t[i + 1]); return v; };
const near = (a, b) => Math.abs(a - b) < 1e-9;
function load(page) {
  const cap = { screens: null, levels: null, check: null, asked: [] };
  const PV = { rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], fbarH: () => '', show() {}, next(t, f) { if (f) f(); }, go() {}, info() {},
    ladder(sc, L) { cap.levels = L; }, check(sc, mk) { cap.check = mk; }, ask(sc, it, mode, done) { cap.asked.push(it); if (done && /What went wrong/.test(it.say || '')) done(true); },   /* the oops screen's fix item is checked too */ run(L) { cap.screens = L.screens; }, log: { product: [] }, $: () => null, $$: () => [] };
  PV.nextHint = null;
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, items) { items.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    bigHead: () => ({}), oopsShow: () => '' };
  const win = { addEventListener(e, f) { f(); } };
  const ctx = { window: win, PV, G4, STAGE: { say: s => s, item() {}, speak() {} }, Math, Object, Array, String, JSON, console };
  win.PV = PV; win.G4 = G4;
  vm.runInNewContext(fs.readFileSync(path.join(APP, page + '.js'), 'utf8'), ctx);
  return cap;
}
const GEO = {};
function checkItem(pg, it) {
  items++;
  const s = it.short || '';
  if (it.kind === 'pick') {
    if (!it.opts || it.opts.length < 3) fail(pg, it, 'pick with fewer than 3 choices');
    if (new Set(it.opts.map(strip)).size !== it.opts.length) fail(pg, it, 'two choices look the same');
    const vals = it.opts.map(valOf);
    if (vals.every(v => !isNaN(v))) {
      let want = NaN;
      if (/^read \d+/.test(s)) want = +s.split(' ')[1];
      else if (/^not /.test(s)) { const t = evalExpr(s); const eqs = vals.map(v => near(v, t)); if (eqs[it.right] || eqs.filter(x => x).length !== 2) fail(pg, it, 'not-equal pick: right one equal, or not exactly 2 equal decoys'); return; }
      else if (/[+−]/.test(s) || /^\d+\/\d+$/.test(s)) want = evalExpr(s);
      if (!isNaN(want)) { if (!near(vals[it.right], want)) fail(pg, it, 'right choice ' + strip(it.opts[it.right]) + ' is not ' + want);
        vals.forEach((v, i) => { if (i !== it.right && near(v, want)) fail(pg, it, 'second right choice ' + strip(it.opts[i])); }); }
    }
    if (it.right == null || it.right < 0 || it.right >= it.opts.length) fail(pg, it, 'no right choice');
    return;
  }
  if (it.kind === 'pad') {
    if (!(Number.isInteger(it.n) && it.n >= 0)) fail(pg, it, 'pad answer not a whole number ' + it.n);
    if (String(it.n).length > it.max) fail(pg, it, 'answer longer than the keypad allows');
    let m, want = NaN;
    if ((m = s.match(/^(\d+)\/(\d+) = \?\/(\d+)$/))) want = m[1] * m[3] / m[2];
    else if ((m = s.match(/^(\d+)\/(\d+) = (\d+)\/\?$/))) want = m[3] * m[2] / m[1];
    else if ((m = s.match(/^(\d+) and (\d+)\/(\d+) = \?\/(\d+)$/))) want = (+m[1] + m[2] / m[3]) * m[4];
    else if ((m = s.match(/^wholes in (\d+)\/(\d+)$/))) want = Math.floor(m[1] / m[2]);
    else if ((m = s.match(/^(\d+)\/(\d+) = (\d+)\/(\d+) \+ \?$/))) want = m[1] - m[3];
    else if ((m = s.match(/^(\d+)° \+ (\d+)°$/))) want = +m[1] + +m[2];
    else if ((m = s.match(/^(\d+)° − (\d+)°$/))) want = m[1] - m[2];
    else if ((m = s.match(/^measure (\d+)$/))) want = +m[1];
    else if (/[+−]/.test(s) && /\//.test(s)) { const v = evalExpr(s), b = +s.match(/\/(\d+)/)[1]; want = Math.round(v * b * 1e6) / 1e6; }
    if (!isNaN(want) && want !== it.n) fail(pg, it, 'pad answer ' + it.n + ', worked again ' + want);
    if (!Number.isInteger(want) && !isNaN(want)) fail(pg, it, 'answer not whole: ' + want);
    if (it.n === 0 && !/symmetry|parallel|right angles|pairs/.test(it.say + s)) fail(pg, it, 'answer 0');
    return;
  }
  if (it.kind === 'findall') {
    if (new Set(it.cards).size !== it.cards.length) fail(pg, it, 'two cards look the same');
    if (!it.find.length || it.find.some(f => it.cards.indexOf(f) < 0)) fail(pg, it, 'a right card is not on the table');
    if (it.find.length === it.cards.length) fail(pg, it, 'every card is right');
    let m;
    if ((m = s.match(/^tap = (.+)$/))) { const t = evalExpr(m[1]); it.cards.forEach(c => { const v = valOf(c), r = it.find.indexOf(c) >= 0; if (isNaN(v)) fail(pg, it, 'card unreadable ' + strip(c)); else if (near(v, t) !== r) fail(pg, it, 'card ' + strip(c) + (r ? ' marked right but is not ' : ' is equal but marked wrong ') + t); }); }
    if ((m = s.match(/^tap (obtuse|acute)$/))) it.cards.forEach(c => { const d = +strip(c).replace('°', ''), r = it.find.indexOf(c) >= 0, ok = m[1] === 'obtuse' ? d > 90 && d < 180 : d < 90; if (ok !== r) fail(pg, it, 'card ' + d + '°'); });
    return;
  }
  if (it.kind === 'fbar') { if (it.n !== it.a * it.d / it.b || it.d > 12) fail(pg, it, 'fbar n ' + it.n); return; }
  if (it.kind === 'trays') { const m = s.match(/^shade (.+)$/); if (m) { const v = evalExpr(m[1].replace(' trays', '')); if (!near(v * it.b, it.n)) fail(pg, it, 'trays n ' + it.n + ' for ' + v); } if (it.n > it.w * it.b) fail(pg, it, 'not enough trays'); if (it.n === it.w * it.b) fail(pg, it, 'every piece shaded'); return; }
  if (it.kind === 'fline') { const m = s.match(/^line (.+)$/); if (m && !near(evalExpr(m[1]) * it.d, it.a)) fail(pg, it, 'fline mark'); if (it.a >= it.d * it.wn || it.a <= 0) fail(pg, it, 'mark off the line'); return; }
  if (it.kind === 'fcmp') { const want = it.a1 * it.b2 > it.a2 * it.b1 ? '>' : it.a1 * it.b2 < it.a2 * it.b1 ? '<' : '='; if (it.n !== want) fail(pg, it, 'fcmp n ' + it.n + ', the sign is ' + want); if (/^half/.test(s) && (near(it.a1 / it.b1, .5) || near(it.a2 / it.b2, .5))) fail(pg, it, 'exactly one half'); return; }
  if (it.kind === 'who') { if (it.opts.length < 3) fail(pg, it, 'who with 2 people'); return; }
}
/* shp5 geometry: labels match lengths; parallel pairs; symmetry lines (each listed line reflects the shape onto itself, and no other line does) */
function shapes() {
  const src = fs.readFileSync(path.join(APP, 'g4-math/shp5.js'), 'utf8'), body = src.slice(src.indexOf('var SH = {') + 9, src.indexOf('};', src.indexOf('var SH = {')) + 1);
  const SH = vm.runInNewContext('(' + body + ')', { PV: { SHP: {} } });
  const out = [];
  Object.keys(SH).forEach(k => { const s = SH[k], p = s.p, n = p.length, len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (s.L) { const r = p.map((a, i) => len(a, p[(i + 1) % n]) / parseFloat(s.L[i])); const lo = Math.min(...r), hi = Math.max(...r); if (hi / lo > 1.03) out.push(k + ': labels do not match the lengths (' + r.map(x => x.toFixed(1)).join(', ') + ')'); }
    s.RA.forEach(i => { const a = p[i], b = p[(i + 1) % n], c = p[(i + n - 1) % n], d = (b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1]); if (Math.abs(d) > 1) out.push(k + ': corner ' + i + ' is not square'); });
    let rc = 0; p.forEach((a, i) => { const b = p[(i + 1) % n], c = p[(i + n - 1) % n], d = (b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1]); if (Math.abs(d) / (len(a, b) * len(a, c)) < 0.02) rc++; });
    if (rc !== s.RA.length) out.push(k + ': ' + rc + ' square corners, ' + s.RA.length + ' marked');
    if (s.pp != null && n === 4) { let pp = 0; for (let i = 0; i < 2; i++) { const a = p[i], b = p[i + 1], c = p[i + 2], d = p[(i + 3) % 4], cr = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]); if (Math.abs(cr) / (len(a, b) * len(c, d)) < 0.02) pp++; } if (pp !== s.pp) out.push(k + ': ' + pp + ' parallel pairs, says ' + s.pp); }
    /* symmetry: try every line through the centre (0.5 degree steps); count lines that map the point set onto itself */
    const cx = p.reduce((t, q) => t + q[0], 0) / n, cy = p.reduce((t, q) => t + q[1], 0) / n, refl = (q, t) => { const c = Math.cos(2 * t), sn = Math.sin(2 * t), x = q[0] - cx, y = q[1] - cy; return [cx + x * c + y * sn, cy + x * sn - y * c]; };
    let found = 0, prev = false;
    for (let d = 0; d < 180; d += 0.5) { const t = d * Math.PI / 180, ok = p.every(q => { const r = refl(q, t); return p.some(z => Math.hypot(z[0] - r[0], z[1] - r[1]) < 1.6); }); if (ok && !prev) found++; prev = ok; }
    if (prev && p.every(q => { const r = refl(q, 0); return p.some(z => Math.hypot(z[0] - r[0], z[1] - r[1]) < 1.6); })) found--;   /* the 0 and 180 ends are one line */
    if (found !== s.sym.length) out.push(k + ': ' + found + ' lines of symmetry by reflection, lists ' + s.sym.length);
    if (s.side != null) { const L = p.map((a, i) => len(a, p[(i + 1) % n])), eqs = [[0, 1], [1, 2], [0, 2]].filter(x => Math.abs(L[x[0]] - L[x[1]]) < 1.5).length, kind = eqs === 3 ? 0 : eqs ? 1 : 2; if (kind !== s.side) out.push(k + ': sides kind ' + kind + ', says ' + s.side); }
    if (s.ang != null) { const A = p.map((a, i) => { const b = p[(i + 1) % n], c = p[(i + n - 1) % n]; return Math.acos(((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])) / (len(a, b) * len(a, c))) * 180 / Math.PI; }), mx = Math.max(...A), kind = mx < 85 ? 0 : Math.abs(mx - 90) < 1 ? 1 : mx > 95 ? 2 : -1; if (kind !== s.ang) out.push(k + ': biggest angle ' + mx.toFixed(1) + ', says kind ' + s.ang); }
  });
  return out;
}
const PAGES = ['g4-math/ang5', 'g4-math/shp5', 'g4-math/efr5', 'g4-math/mix5', 'g4-math/afr5'];
PAGES.forEach(pg => {
  for (let r = 0; r < N; r++) {
    const cap = load(pg);
    cap.screens.forEach(sc => { if (sc.id === 'big') { for (let i = 0; i < 5; i++) { try { sc.run({}); } catch (e) {} } } else if (!/^(practice|check|done)$/.test(sc.id)) { try { sc.run({}); } catch (e) { fail(pg, { short: sc.id }, 'screen error ' + e.message); } } });
    cap.screens.find(s => s.id === 'practice').run({}); cap.screens.find(s => s.id === 'check').run({});
    cap.asked.forEach(it => checkItem(pg, it));
    cap.levels.forEach(L => { for (let k = 0; k < L.n; k++) checkItem(pg, L.gen(k)); });
    cap.check().forEach(it => checkItem(pg, it));
  }
});
const g = shapes(); g.forEach(x => bad.push('shp5 geometry: ' + x));
console.log('items', items, 'bad', bad.length); bad.slice(0, 60).forEach(b => console.log(' ', b));
process.exit(bad.length ? 1 : 0);
