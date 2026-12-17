/* Level 4 math batch C (neg5, grid5): every generated item, worked again from what the boy sees (seat 2L, PROMPT-V6 section 4).
   Loads each lesson in a vm with a stub engine (as chkl4b.js) and works each answer from the SCREEN: the thermometer's red line read against its
   own printed labels, the number line's dots read against its labels, the words of a story, the grid's dots read against its printed axis numbers,
   and the plot kind's points and its spoken directions. Picks: the right choice has the answer and no other choice has it (the two-right test).
   Run: N=300 node docs/v2-all/program/l6-checks/chkl4c.js   (prints items checked and every bad one; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
const N = +process.env.N || 300;
let items = 0, bad = [];
const per = {};
const fail = (pg, it, msg) => { per[pg] = (per[pg] || 0) + 1; if (bad.length < 60) bad.push(pg + ': ' + msg + ' | ' + (it.short || it.say)); else bad.length++; };
const strip = h => String(h == null ? '' : h).replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const deg = s => { const m = String(s).replace(/\u00a0/g, ' ').match(/^\s*(−?)(\d+(?:\.\d+)?)°?\s*$/); return m ? (m[1] ? -m[2] : +m[2]) : NaN; };
function load(page) {
  const cap = { screens: null, levels: null, check: null, asked: [] };
  const PV = { rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], show() {}, next(t, f) { if (f) f(); }, go() {}, info() {},
    ladder(sc, L) { cap.levels = L; }, ask(sc, it, mode, done) { cap.asked.push(it); if (done && /What went wrong/.test(it.say || '')) done(true); }, run(L) { cap.screens = L.screens; }, log: { product: [] } };
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, a) { a.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    bigHead: () => ({}), oopsShow: (p, n, t) => '<p>' + t + '</p>' };
  const win = { addEventListener(e, f) { f(); } };
  const ctx = { window: win, PV, G4, STAGE: { say: s => s, item() {}, speak() {} }, Math, Object, Array, String, JSON, console };
  vm.runInNewContext(fs.readFileSync(path.join(APP, page + '.js'), 'utf8'), ctx);
  return cap;
}
/* a linear scale from two printed labels: [[pos, value], ...] -> value at pos */
const scale = L => { if (L.length < 2) return null; const [a, b] = [L[0], L[L.length - 1]]; return p => a[1] + (p - a[0]) * (b[1] - a[1]) / (b[0] - a[0]); };
/* the thermometer: labels at x=114 (y is label y - 6), the red column's top */
const thermOf = h => { const sv = (String(h).match(/<svg[^>]*aria-label="a thermometer"[\s\S]*?<\/svg>/) || [])[0]; if (!sv) return null;
  const L = [...sv.matchAll(/<text x="114" y="([\d.]+)"[^>]*>([^<]*)<\/text>/g)].map(m => [+m[1] - 6, deg(m[2])]), f = scale(L);
  const r = sv.match(/<rect x="71" y="([\d.]+)"/); if (!f || !r) return null; const v = f(+r[1]); return Math.abs(v - Math.round(v)) < 1e-6 ? Math.round(v) : v; };
/* the number line: labels at y=70, dots (circles) */
const lineOf = h => { const sv = (String(h).match(/<svg[^>]*aria-label="a number line[\s\S]*?<\/svg>/) || [])[0]; if (!sv) return null;
  const f = scale([...sv.matchAll(/<text x="([\d.]+)" y="70"[^>]*>([^<]*)<\/text>/g)].map(m => [+m[1], deg(m[2])]));
  const d = [...sv.matchAll(/<circle cx="(-?[\d.]+)"/g)].map(m => Math.round(f(+m[1]) * 1e6) / 1e6); if (d.some(v => v < -10 || v > 10)) return 'a dot off the number line'; if (d.some((v, i) => d.some((w, j) => j !== i && Math.abs(v - w) < 3))) return 'two dots under 3 apart: their labels touch (MATH-L4-C)'; return d; };
/* the grid: bottom labels (text-anchor middle, a number) give x, left labels (text-anchor end) give y; dots with a letter */
const gridOf = h => { const sv = (String(h).match(/<svg[^>]*aria-label="a grid[\s\S]*?<\/svg>/) || [])[0]; if (!sv) return null;
  const T = [...sv.matchAll(/<text x="([\d.]+)" y="([\d.]+)" text-anchor="(middle|end)"[^>]*>(\d+)<\/text>/g)];
  const fx = scale(T.filter(m => m[3] === 'middle').map(m => [+m[1], +m[4]])), fy = scale(T.filter(m => m[3] === 'end').map(m => [+m[2] - 5, +m[4]]));
  const C = [...sv.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="7"[^>]*\/><text[^>]*>([^<]*)<\/text>/g)];
  return C.map(m => ({ x: Math.round(fx(+m[1]) * 1e6) / 1e6, y: Math.round(fy(+m[2]) * 1e6) / 1e6, l: m[3] })); };
const pair = s => { const m = strip(s).match(/^\((\d+), (\d+)\)$/); return m ? [+m[1], +m[2]] : null; };
function want(pg, it) {
  const say = strip(it.say), story = strip((String(it.show || '').match(/<div class="tstory">([\s\S]*?)<\/div>/) || [])[1] || ''); let m;
  if (/thermometer say|Read the thermometer/.test(say)) return thermOf(it.show);
  if ((m = story.match(/^From (−?\d+)° to (−?\d+)°\.$/))) { const l = lineOf(it.show); if (typeof l === 'string') return l; if (!l || l.join() !== [deg(m[1]), deg(m[2])].join()) return 'the line does not show the story';
    if (/warmer/.test(say)) return deg(m[2]) - deg(m[1]); }
  if ((m = story.match(/^It was (−?\d+)°\. It (dropped|rose) (\d+) degrees\.$/))) { if (thermOf(it.show) !== deg(m[1])) return 'the thermometer does not show the start'; return deg(m[1]) + (m[2] === 'rose' ? +m[3] : -m[3]); }
  if (/How many steps from A to B/.test(say)) { const g = gridOf(it.show), A = g.find(p => p.l === 'A'), B = g.find(p => p.l === 'B'); if (!A || !B) return undefined;
    if (A.x !== B.x && A.y !== B.y) return 'A and B are not on one line'; return Math.abs(A.x - B.x) + Math.abs(A.y - B.y); }
  if ((m = strip(it.show).match(/^(\d+) → (\d+)$/))) return +m[2] - +m[1];
  if ((m = strip(it.show).match(/^a (\d+) ft by (\d+) ft rug$/))) return /area/.test(say) ? m[1] * m[2] : 2 * (+m[1] + +m[2]);
  if ((m = strip(it.show).match(/^(\d+) kg = \? g$/))) return m[1] * 1000;
  if ((m = strip(it.show).match(/^(\d+) hr (\d+) min = \? min$/))) return m[1] * 60 + +m[2];
  if ((m = strip(it.show).match(/^([\d.]+) \+ ([\d.]+) = \?$/))) return Math.round((+m[1] + +m[2]) * 1000) / 1000;
  return undefined;
}
function checkItem(pg, it) {
  items++;
  const say = strip(it.say);
  if (it.kind === 'sign') { const a = /°|^−?\d/.test(it.la) ? deg(it.la) : NaN, b = deg(it.lb); const g = a > b ? '>' : a < b ? '<' : '=';
    if (isNaN(a) || isNaN(b)) { fail(pg, it, 'labels not read'); return; } if (it.n !== g) fail(pg, it, 'sign ' + it.n + ' but the labels give ' + g);
    if ((it.a > it.b ? '>' : it.a < it.b ? '<' : '=') !== g) fail(pg, it, 'engine (a, b) disagree with the labels'); if (a === b) fail(pg, it, 'equal temperatures'); return; }
  if (it.kind === 'pad') { if (String(Math.abs(it.n)).replace('.', '').length > it.max) fail(pg, it, 'answer longer than the keypad allows');
    if (it.n < 0 && !it.neg) fail(pg, it, 'a below-zero answer with no minus key'); if (!it.dec && !Number.isInteger(it.n)) fail(pg, it, 'a decimal answer with no point key');
    const w = want(pg, it); if (typeof w === 'string') { fail(pg, it, w); return; } if (w === undefined || w === null) { fail(pg, it, 'no way to work this from the screen'); return; }
    if (Math.abs(w - it.n) > 1e-9) fail(pg, it, 'answer ' + it.n + ' but the screen gives ' + w); return; }
  if (it.kind === 'plot') { const at = it.at, M = it.max || 10, P = it.pts || []; if (!at || at.some(v => !Number.isInteger(v) || v < 0 || v > M)) { fail(pg, it, 'target off the grid'); return; }
    if (P.some(p => p[0] === at[0] && p[1] === at[1])) fail(pg, it, 'the target already has a dot');
    if ((m = say.match(/^Put a dot at \((\d+), (\d+)\)\.$/)) || (m = say.match(/at \((\d+), (\d+)\)\. Put a dot there\.$/))) { if (+m[1] !== at[0] || +m[2] !== at[1]) fail(pg, it, 'said ' + m[1] + ',' + m[2] + ' but the target is ' + at);
      if (at[0] === at[1] && !/Fix/.test(say)) fail(pg, it, 'across = up: the swap mistake cannot show'); return; }
    if ((m = say.match(/From S, go (\d+) right and (\d+) up\./))) { const S = P.find(p => p[2] === 'S'); if (!S || S[0] + +m[1] !== at[0] || S[1] + +m[2] !== at[1]) fail(pg, it, 'walk ends at ' + (S && [S[0] + +m[1], S[1] + +m[2]]) + ' not ' + at);
      if (at[0] === at[1]) fail(pg, it, 'walk ends at across = up'); return; }
    if (/rectangle/.test(say)) { if (P.length !== 3) { fail(pg, it, 'not 3 corners'); return; }
      const xs = P.map(p => p[0]), ys = P.map(p => p[1]), odd = a => a.find(v => a.filter(w => w === v).length === 1);
      const c = [odd(xs), odd(ys)]; if (c[0] == null || c[1] == null || c[0] !== at[0] || c[1] !== at[1]) fail(pg, it, 'the 4th corner is ' + c + ' not ' + at); return; }
    if (/Fix it\. Put a dot at \(3, 5\)/.test(say)) { if (at.join() !== '3,5') fail(pg, it, 'fix target'); return; }
    fail(pg, it, 'plot with no way to work it'); return; }
  if (it.kind === 'pick') { if (!it.opts || it.opts.length < 3) fail(pg, it, 'pick with fewer than 3 choices');
    const O = it.opts.map(strip); if (new Set(O).size !== O.length) fail(pg, it, 'two choices look the same');
    if (it.right == null || it.right < 0 || it.right >= O.length) { fail(pg, it, 'no right choice'); return; } let m2;
    if (/coldest/.test(say)) { const l = lineOf(it.show); if (typeof l === 'string') { fail(pg, it, l); return; } const lo = Math.min(...l), v = O.map(deg), srt = a => a.slice().sort((x, y) => x - y).join(); if (srt(v) !== srt(l)) fail(pg, it, 'choices are not the dots');
      if (v[it.right] !== lo || v.filter(x => x === lo).length !== 1) fail(pg, it, 'coldest: want ' + lo); return; }
    if (/Where is (point )?A\?|Clue 1: across|Clue 2 is at A/.test(say)) { const g = gridOf(it.show), A = g.find(p => p.l === 'A'), P = O.map(pair);
      if (!A) { fail(pg, it, 'no A'); return; } const ok = P.map(p => p && p[0] === A.x && p[1] === A.y); if (!ok[it.right] || ok.filter(x => x).length !== 1) fail(pg, it, 'name: ' + ok.filter(x => x).length + ' right');
      if (A.x === A.y) fail(pg, it, 'across = up'); if (!P.some(p => p && p[0] === A.y && p[1] === A.x)) fail(pg, it, 'no swapped decoy'); return; }
    if ((m2 = say.match(/Which point is at \((\d+), (\d+)\)\?/))) { const g = gridOf(it.show), at = g.filter(p => p.x === +m2[1] && p.y === +m2[2]);
      if (new Set(g.map(p => p.x + ',' + p.y)).size !== g.length) fail(pg, it, 'two letters on one point');
      if (at.length !== 1 || O[it.right] !== at[0].l) fail(pg, it, 'which: want ' + (at[0] && at[0].l)); return; }
    if (/The line is 6 under/.test(say)) { if (thermOf(it.show) !== -6 || deg(O[it.right]) !== -6) fail(pg, it, 'hook read'); return; }
    return;   /* word picks (what went wrong) are read by the reviewer */ }
}
const PAGES = (process.env.PAGES || 'g4-math/neg5,g4-math/grid5').split(',');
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
console.log('items', items, 'bad', bad.length); if (bad.length) console.log('bad per lesson', JSON.stringify(per)); bad.slice(0, 60).forEach(b => console.log(' ', b));
process.exit(bad.length ? 1 : 0);
