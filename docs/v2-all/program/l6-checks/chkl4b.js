/* Level 4 math batch B (dec5, adec5, unit5, area5, plot5): every generated item, worked again from what the boy sees (seat 2L, PROMPT-V6 section 4).
   Loads each lesson in a vm with a stub engine (as chkl4a.js), captures the ladder, the check set and every other asked item, draws them N times,
   and works each answer out again from the SCREEN, not from the lesson's own numbers: the place chart's digits, the columns of a sum, the side labels
   of a rectangle, the X's of a line plot (read from their positions), the words of a story, the units table, and the labels of a compare.
   Picks: the right choice has the answer and no other choice has it (the two-right test); the line-up pick has exactly one layout with the points in one column.
   Run: N=300 node docs/v2-all/program/l6-checks/chkl4b.js   (prints items checked and every bad one; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
const N = +process.env.N || 300;
let items = 0, bad = [];
const per = {}, RANGES = new Set();
const fail = (pg, it, msg) => { per[pg] = (per[pg] || 0) + 1; if (bad.length < 60) bad.push(pg + ': ' + msg + ' | ' + (it.short || it.say)); else bad.length++; };
const strip = h => String(h == null ? '' : h).replace(/<\/?span[^>]*>/g, '').replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const near = (a, b) => Math.abs(a - b) < 1e-9;
const num = s => +String(s).replace(/,/g, '').replace('$', '');
/* the facts, written out here (not taken from the lesson) */
const FACT = { ft: ['in', 12], yd: ['ft', 3], lb: ['oz', 16], hr: ['min', 60], min: ['sec', 60], m: ['cm', 100], km: ['m', 1000], kg: ['g', 1000], L: ['mL', 1000] };
const LONG = { foot: 'ft', feet: 'ft', yard: 'yd', yards: 'yd', pound: 'lb', pounds: 'lb', hour: 'hr', hours: 'hr', minute: 'min', minutes: 'min', meter: 'm', meters: 'm', kilometer: 'km', kilometers: 'km', kilogram: 'kg', kilograms: 'kg', liter: 'L', liters: 'L' };
const SMALLW = { inches: 'in', inch: 'in', feet: 'ft', ounces: 'oz', minutes: 'min', seconds: 'sec', centimeters: 'cm', meters: 'm', grams: 'g', milliliters: 'mL' };
function load(page) {
  const cap = { screens: null, levels: null, check: null, asked: [] };
  const PV = { rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], fbarH: () => '', fmt: n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','), show() {}, next(t, f) { if (f) f(); }, go() {}, info() {},
    ladder(sc, L) { cap.levels = L; }, ask(sc, it, mode, done) { cap.asked.push(it); if (done && /What went wrong/.test(it.say || '')) done(true); },   /* the oops screen's fix item is checked too */ run(L) { cap.screens = L.screens; }, log: { product: [] }, $: () => null, $$: () => [] };
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, items) { items.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    bigHead: () => ({}), oopsShow: (p, n, t) => '<p>' + t + '</p>' };
  const win = { addEventListener(e, f) { f(); } };
  const ctx = { window: win, PV, G4, STAGE: { say: s => s, item() {}, speak() {} }, Math, Object, Array, String, JSON, console };
  win.PV = PV; win.G4 = G4;
  vm.runInNewContext(fs.readFileSync(path.join(APP, page + '.js'), 'utf8'), ctx);
  return cap;
}
/* the place chart: the 4 digits in the <td> cells (skipping the point), and which cell is lit */
const chartOf = h => { const tds = [...String(h).matchAll(/<td style="([^"]*)">([^<]*)<\/td>/g)].filter(m => m[2] !== '.'); if (tds.length !== 4) return null;
  return { d: tds.map(m => +m[2]), lit: tds.findIndex(m => /#ffe08a/.test(m[1])) }; };
/* the columns of a sum: the rows of white-space:pre text */
const rowsOf = h => [...String(h).matchAll(/white-space:pre[^>]*>([^<]*)</g)].map(m => m[1]);
/* a rectangle's labels: 'l ft' along the bottom, 'w ft' at the side, '?' for a missing one (in drawing order: length, then width) */
const rectsOf = h => { const out = []; String(h).split('<svg').slice(1).forEach(sv => { const t = [...sv.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]); if (t.length >= 2) out.push(t.slice(0, 2).map(x => x === '?' ? null : parseFloat(x))); }); return out; };
/* a line plot: tick labels and X's by their x position */
const plotOf = h => { const T = [...String(h).matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)<\/text>/g)].map(m => ({ x: +m[1], y: +m[2], t: m[3] }));
  const ticks = T.filter(o => /^\d+$/.test(o.t)), xs = T.filter(o => o.t === 'X'), c = {}; ticks.forEach(o => { c[+o.t] = 0; });
  xs.forEach(o => { const k = ticks.find(q => Math.abs(q.x - o.x) < 1); if (k) c[+k.t]++; else c.bad = 1; }); return c; };
const plotList = c => { const l = []; Object.keys(c).filter(k => k !== 'bad').map(Number).sort((a, b) => a - b).forEach(v => { for (let i = 0; i < c[v]; i++) l.push(v); }); return l; };
const PLACE = ['tenths', 'hundredths', 'thousandths'];
function want(pg, it) {
  const say0 = strip(it.say), show = strip(it.show), s = it.short || '', say = /tstory/.test(it.show || '') ? show + ' ' + say0 : say0; let m;
  if (pg.endsWith('dec5')) {
    if (/Write the (number on the chart|chart number)/.test(say)) { const c = chartOf(it.show); return c ? (c.d[0] * 1000 + c.d[1] * 100 + c.d[2] * 10 + c.d[3]) / 1000 : NaN; }
    if ((m = show.match(/^(\d+) (tenths|hundredths|thousandths) = \?/))) return m[1] / { tenths: 10, hundredths: 100, thousandths: 1000 }[m[2]];
  }
  if (pg.endsWith('adec5') || /Line up the points|Take away|Give the whole/.test(say)) {
    if (it.show && /white-space:pre/.test(it.show)) { const r = rowsOf(it.show), a = num(r[0].trim()), op = r[1].trim()[0], b = num(r[1].trim().slice(1).trim()); return Math.round((op === '+' ? a + b : a - b) * 1000) / 1000; }
    if ((m = show.match(/^([\d.]+) ([+−]) ([\d.]+) = \?$/))) return Math.round((m[2] === '+' ? +m[1] + +m[3] : m[1] - m[3]) * 1000) / 1000;
    if (/Round each to a whole/.test(say) && (m = show.match(/^([\d.]+) \+ ([\d.]+)$/))) return Math.round(+m[1]) + Math.round(+m[2]);
    const $ = [...say.matchAll(/\$(\d+\.\d\d)/g)].map(x => +x[1]);
    if ($.length === 2) { if (/in all/.test(say)) return Math.round(($[0] + $[1]) * 100) / 100; if (/change/.test(say)) return Math.round(($[0] - $[1]) * 100) / 100;
      if (/How much more/.test(say)) return Math.round(Math.abs($[0] - $[1]) * 100) / 100; if (/at first/.test(say)) return Math.round(($[0] + $[1]) * 100) / 100; }
  }
  if (pg.endsWith('unit5') || /inches|centimeters|grams/.test(say)) {
    if (/Fill in the table/.test(say)) { const r = [...String(it.show).matchAll(/<td[^>]*>([^<]*)<\/td>/g)].map(x => x[1]); const top = r.slice(0, 4).map(Number), bot = r.slice(4); const k = bot.findIndex(x => x === '?'), j = bot.findIndex(x => x !== '?'); return num(bot[j]) / top[j] * top[k]; }
    if ((m = show.match(/^(\d+) (\w+) (\d+) (\w+) = \? (\w+)$/))) { const f = FACT[m[2]]; if (!f || f[0] !== m[4] || f[0] !== m[5]) return NaN; return +m[1] * f[1] + +m[3]; }
    if ((m = show.match(/^(\d+) (\w+) = \? (\w+)$/))) { const u = LONG[m[2]] || m[2], f = FACT[u]; if (!f || f[0] !== m[3]) return NaN; return +m[1] * f[1]; }
    if ((m = say.match(/is (\d+) ft (\d+) in\. He (saws off|ties on) (\d+) in/))) { const L = +m[1] * 12 + +m[2]; return m[3] === 'saws off' ? L - +m[4] : L + +m[4]; }
    if ((m = say.match(/(\d+) yards\. How many feet/))) return +m[1] * 3;
  }
  if (pg.endsWith('area5') || /area|perimeter|square feet|fence/i.test(say)) {
    const rs = rectsOf(it.show);
    if (rs.length === 1) { const [l, w] = rs[0];
      if ((m = say.match(/The area is (\d+) square feet\. Find the missing side/))) return l == null ? +m[1] / w : NaN;
      if ((m = say.match(/The perimeter is (\d+) feet\. Find the missing side/))) return l == null ? (+m[1] - 2 * w) / 2 : NaN;
      if (/Find the area|Count the squares/.test(say)) return l * w;
      if (/Find the perimeter|Add every side/.test(say)) return 2 * (l + w); }
    if ((m = show.match(/a (\d+) ft by (\d+) ft rug/)) && /perimeter/.test(say)) return 2 * (+m[1] + +m[2]);
  }
  if (pg.endsWith('plot5') && /<svg/.test(it.show || '')) { const c = plotOf(it.show), l = plotList(c); if (c.bad) return NaN;
    if ((m = say.match(/How many seedlings are (\d+) cm/))) return c[+m[1]];
    if (/in all/.test(say)) return l.length;
    if ((m = say.match(/taller than (\d+) cm/))) return l.filter(v => v > +m[1]).length;
    if (/mode|most X/.test(say)) { const mx = Math.max(...Object.values(c)), tops = Object.keys(c).filter(k => c[k] === mx); return tops.length === 1 ? +tops[0] : NaN; }
    if (/middle height|median/.test(say)) { if (l.length % 2 === 0) return NaN; const md = l[(l.length - 1) / 2], mx = Math.max(...Object.values(c));
      if (c[md] === mx) fail(pg, it, 'the median is also the mode: the tallest-stack slip gives the right answer (3G2)'); return md; }
    if (/range/.test(say)) { RANGES.add(l[l.length - 1] - l[0]); return l[l.length - 1] - l[0]; }
  }
  if ((m = show.match(/^(\d+) (tenths|hundredths|thousandths) = \?/))) return m[1] / { tenths: 10, hundredths: 100, thousandths: 1000 }[m[2]];
  if (/Which number is in the middle/.test(say)) { const l = show.split(', ').map(Number); return l[(l.length - 1) / 2]; }
  if ((m = show.match(/^(\d+) × (\d+) = \?$/))) return m[1] * m[2];
  if ((m = show.match(/^(\d+) \+ (\d+) = \?$/))) return +m[1] + +m[2];
  if ((m = show.match(/^(\d+) − (\d+) = \?$/))) return m[1] - m[2];
  if ((m = show.match(/^(\d+)\/(\d+) = \?\/(\d+)$/))) return m[1] * m[3] / m[2];
  if ((m = show.match(/^(\d+)\/(\d+) = (\d+)\/\?$/))) return m[3] * m[2] / m[1];
  if ((m = show.match(/^(\d+) and (\d+)\/(\d+) = \?\/(\d+)$/))) return +m[1] * m[3] + +m[2];
  if ((m = show.match(/^(\d+)\/(\d+) \+ (\d+)\/(\d+) = \?\/(\d+)$/))) return +m[1] + +m[3];
  if ((m = show.match(/^How much taller is (\d+) than (\d+)/)) || (m = say.match(/How much taller is (\d+) than (\d+)/))) return m[1] - m[2];
  return undefined;
}
/* a compare label: '0.4', '6 ft', '70 in', '3 kg' as a number in the small unit */
const labVal = (s, other) => { const m = String(s).match(/^([\d.,]+)(?: (\w+))?$/); if (!m) return NaN; const v = num(m[1]), u = m[2]; if (!u) return v;
  const o = String(other).match(/ (\w+)$/), u2 = o && o[1]; return FACT[u] && FACT[u][0] === u2 ? v * FACT[u][1] : v; };   /* the bigger unit is changed into the other's unit */
function checkItem(pg, it) {
  items++;
  const say = strip(it.say), show = strip(it.show);
  if (it.kind === 'sign') { const a = labVal(it.la != null ? it.la : String(it.a), it.lb), b = labVal(it.lb != null ? it.lb : String(it.b), it.la);
    const g = a > b + 1e-9 ? '>' : a < b - 1e-9 ? '<' : '='; if (it.n !== g) fail(pg, it, 'sign ' + it.n + ' but the labels give ' + g);
    const g2 = it.a > it.b ? '>' : it.a < it.b ? '<' : '='; if (g2 !== g) fail(pg, it, 'the engine (a, b) gives ' + g2 + ', the labels ' + g); return; }
  if (it.kind === 'rank') { if (new Set(it.nums).size !== it.nums.length) fail(pg, it, 'two equal numbers to order'); return; }
  if (it.kind === 'bset') { const l = strip(it.data).split(', ').map(Number), c = it.cats.map(x => l.filter(v => v === +x).length);
    if (c.join() !== it.vals.join()) fail(pg, it, 'plot counts ' + it.vals + ' but the list gives ' + c); if (l.some(v => it.cats.indexOf(String(v)) < 0)) fail(pg, it, 'a list height with no place on the plot');
    if (Math.max(...it.vals) > (it.top || 10)) fail(pg, it, 'a stack taller than the plot'); return; }
  if (it.kind === 'pad') {
    if (String(it.n).replace('.', '').replace(/^0(?=\d)/, '').length > it.max + 1 || String(it.n).replace('.', '').length > it.max) fail(pg, it, 'answer longer than the keypad allows');
    if (!it.dec && !Number.isInteger(it.n)) fail(pg, it, 'a decimal answer with no point key');
    const w = want(pg, it);
    if (w === undefined) { if (!/Warm-up|Fix it/.test(say)) fail(pg, it, 'no way to work this from the screen'); return; }
    if (!near(w, it.n)) fail(pg, it, 'answer ' + it.n + ' but the screen gives ' + w); return; }
  if (it.kind === 'pick') {
    if (!it.opts || it.opts.length < 3) fail(pg, it, 'pick with fewer than 3 choices');
    if (new Set(it.opts).size !== it.opts.length) fail(pg, it, 'two choices look the same');
    if (it.right == null || it.right < 0 || it.right >= it.opts.length) { fail(pg, it, 'no right choice'); return; }
    let m;
    if (/lined up right/.test(say)) { const ok = it.opts.map(o => { const r = rowsOf(o).slice(0, 2), p = r.map(x => x.indexOf('.')); return p.every(x => x >= 0) && p[0] === p[1]; });
      if (!ok[it.right] || ok.filter(x => x).length !== 1) fail(pg, it, 'line-up: ' + ok.filter(x => x).length + ' layouts with the points lined up'); return; }
    if ((m = say.match(/What is the (\d) worth/))) { const c = chartOf(it.show); if (!c || c.lit < 1 || c.d[c.lit] !== +m[1]) { fail(pg, it, 'the lit digit is not ' + m[1]); return; }
      const name = m[1] + ' ' + PLACE[c.lit - 1]; if (strip(it.opts[it.right]) !== name) fail(pg, it, 'worth: right is ' + strip(it.opts[it.right]) + ', the chart gives ' + name);
      if (c.d.filter(x => x === +m[1]).length !== 1) fail(pg, it, 'the digit is in the number twice'); return; }
    if ((m = say.match(/Which is the same as ([\d.]+)/))) { const v = +m[1], eq = it.opts.map(o => near(+strip(o), v)); if (!eq[it.right] || eq.filter(x => x).length !== 1) fail(pg, it, 'same-as: ' + eq.filter(x => x).length + ' equal choices'); return; }
    if ((m = say.match(/How many (\w+) in 1 (\w+)\?/))) { const u = LONG[m[2]], f = FACT[u], sm = SMALLW[m[1]]; if (!f || f[0] !== sm) { fail(pg, it, 'unknown fact'); return; }
      const vals = it.opts.map(o => num(strip(o))); if (vals[it.right] !== f[1] || vals.filter(v => v === f[1]).length !== 1) fail(pg, it, 'fact pick wrong'); return; }
    if (/rugs are \d+ square feet\. Which needs more trim/.test(say)) { const rs = rectsOf(it.show), P = rs.map(r => 2 * (r[0] + r[1])), A = rs.map(r => r[0] * r[1]);
      if (A[0] !== A[1]) fail(pg, it, 'the two rugs are not the same area'); const big = P[0] > P[1] ? rs[0] : rs[1], w = P[0] === P[1] ? 'The same' : big[0] + ' by ' + big[1];
      if (strip(it.opts[it.right]) !== w) fail(pg, it, 'trim: right is ' + strip(it.opts[it.right]) + ', want ' + w); return; }
    if (/covers|cover the|goes around|around the rug|How many feet\?|How many square feet\?/.test(say) && /<svg/.test(it.show || '')) { const [l, w] = rectsOf(it.show)[0], cover = /cover/.test(say), t = cover ? l * w : 2 * (l + w);
      const vals = it.opts.map(o => num(strip(o))); if (vals[it.right] !== t || vals.filter(v => v === t).length !== 1) fail(pg, it, 'job pick: want ' + t + ', choices ' + vals); return; }
    if ((m = say.match(/^\$([\d.]+) \+ \$([\d.]+)\. Which is right/))) { const t = Math.round((+m[1] + +m[2]) * 100) / 100, vals = it.opts.map(o => num(strip(o)));
      if (vals[it.right] !== t || vals.filter(v => v === t).length !== 1) fail(pg, it, 'sum pick'); return; }
    return;   /* word picks (what went wrong, angle kinds, shape names, fractions) are read by the reviewer */
  }
}
const PAGES = ['g4-math/dec5', 'g4-math/adec5', 'g4-math/unit5', 'g4-math/area5', 'g4-math/plot5'];
PAGES.forEach(pg => {
  for (let r = 0; r < N; r++) {
    const cap = load(pg);
    cap.screens.forEach(sc => { if (sc.id === 'big') { for (let i = 0; i < 5; i++) { try { sc.run({}); } catch (e) { fail(pg, { short: 'big' }, 'big error ' + e.message); } } } else if (!/^(practice|check|done)$/.test(sc.id)) { try { sc.run({}); } catch (e) { fail(pg, { short: sc.id }, 'screen error ' + e.message); } } });
    cap.screens.find(s => s.id === 'practice').run({}); cap.screens.find(s => s.id === 'check').run({});
    cap.asked.forEach(it => checkItem(pg, it));
    cap.levels.forEach(L => { for (let k = 0; k < L.n; k++) checkItem(pg, L.gen(k)); });
    cap.check().forEach(it => checkItem(pg, it));
  }
});
if (RANGES.size < 2) bad.push('plot5: the range is always ' + [...RANGES] + ' (3G2)');
console.log('items', items, 'bad', bad.length); if (bad.length) console.log('bad per lesson', JSON.stringify(per)); bad.slice(0, 60).forEach(b => console.log(' ', b));
process.exit(bad.length ? 1 : 0);
