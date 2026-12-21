/* Level 6 math batch 4 (M2: g6-math vol7, prob7, quad7): every generated item worked again from what the boy SEES
   (seat M2, PROMPT-V6 section 4). Stub engine copied from l8-checks/chkl8b.js; the big moment is played to its end.
   Boxes are read from their drawn labels (aria-label 'a box L long, W wide, H high'); bags from the 'N colour' labels under the tiles;
   the two-dreidel table from its cells; number lines from the dot (cx, fill) and the ray, against the tick labels; grid points
   from the dot's cx/cy (0 at 135, 24 px a unit). Two-right test: every pick's choices are worked one by one; exactly one may be right.
   Run: node docs/v2-all/program/l6-checks/chkl6d.js g6-math/vol7 g6-math/prob7 g6-math/quad7   (N=300 by default; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
let PG = '';
const N = +process.env.N || 300;
let items = 0, bad = [], hand = {};
const strip = h => String(h).replace(/<br\s*\/?>/g, ' ').replace(/<\/?[a-zA-Z!][^>]*>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim().replace(/\? ([%/])/g, '?$1').replace(/\/ \?/g, '/?').replace(/: \?/g, ':?');
const fail = (it, msg) => { if (bad.length < 60) bad.push(PG + ': ' + msg + ' | ' + strip(it.say) + ' | ' + strip(it.show || '').slice(0, 140)); };
const near = (a, b) => Math.abs(a - b) < 1e-6;
function load() {
  const cap = { screens: null, levels: null, check: null, asked: [] }, win = { addEventListener(e, f) { f(); } };
  const PV = { rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], show() {}, next(t, f) { if (f) f(); }, go() {}, fmt: v => String(v), signed: v => v < 0 ? '−' + (-v) : String(v),
    ladder(sc, L) { cap.levels = L; },
    ask(sc, it, mode, done) { cap.asked.push(it); if (!done) return; if (/What went wrong/.test(it.say || '')) return done(true); if (win.__big) { win.__big = null; done(true); } },
    run(L) { cap.screens = L.screens; }, log: { product: [] }, gridDemo() {}, sceneDemo() {}, sceneGrid: () => '' };
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, its) { its.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    shuf: it => it, bigHead: () => ({}), oopsShow: (p, n, t) => '<div class="num">' + t + '</div>' };
  vm.runInNewContext(fs.readFileSync(path.join(APP, PG + '.js'), 'utf8'), { window: win, PV, G4, STAGE: { say: s => s, item() {}, speak() {}, tone() {} }, document: { querySelector: () => ({ innerHTML: '', classList: { add() {} }, insertAdjacentHTML() {} }), querySelectorAll: () => [] }, setTimeout() {}, Math, Object, Array, String, JSON, Number, Set, console });
  return cap;
}
const num = s => +String(s).replace(/[$,%]/g, '').replace(/−/g, '-');
const one = (it, tr, what) => { if (tr.filter(Boolean).length !== 1 || !tr[it.right]) fail(it, what + ': right choices ' + tr.map((t, i) => t ? it.opts[i] : '').filter(Boolean).join(' / ') + ', marked ' + it.opts[it.right]); };
const calc = e => { e = e.replace(/(\d+)% of (\d+)/g, '($1*$2/100)').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); if (!/^[\d.()+\-*/ ]+$/.test(e)) return NaN; return Function('return (' + e + ')')(); };
const frac = s => { const m = String(s).match(/^(\d+)\/(\d+)$/); return m ? +m[1] / +m[2] : NaN; };
const sgn = s => +String(s).replace(/−/g, '-');
/* what the screen shows */
const boxOf = h => { const m = String(h).match(/aria-label="a box ([\d.]+) long, ([\d.]+) wide, ([\d.]+) high"/); return m ? [+m[1], +m[2], +m[3]] : null; };
const bagOf = h => { const c = {}; for (const m of String(h).matchAll(/<b style="font-size:18px">(\d+) (red|blue|green|yellow)<\/b>/g)) c[m[2]] = +m[1];
  /* and count the drawn tiles of each colour: they must match their labels */
  return Object.keys(c).length ? c : null; };
const tableOf = h => { const m = String(h).match(/<table data-table="dd"[\s\S]*?<\/table>/); if (!m) return null; return [...m[0].matchAll(/<td [^>]*>([^<]*)<\/td>/g)].map(x => x[1]); };
const LET = { nun: 'נ', gimmel: 'ג', hei: 'ה', shin: 'ש' };
/* number lines: [{op, a}] read from the svg */
const linesOf = h => [...String(h).matchAll(/<svg width="300" height="72"[\s\S]*?<\/svg>/g)].map(m => { const s = m[0];
  const ticks = [...s.matchAll(/<text x="([\d.]+)" y="64"[^>]*>([^<]*)<\/text>/g)].map(t => [+t[1], sgn(t[2])]);
  const c = s.match(/<circle cx="([\d.]+)" cy="40" r="7" fill="([^"]+)"/), ray = s.match(/<line x1="([\d.]+)" y1="40" x2="([\d.]+)" y2="40" stroke="#2f6fc0"/);
  const x = +c[1], t0 = ticks[0], t1 = ticks[1], a = t0[1] + (x - t0[0]) / (t1[0] - t0[0]) * (t1[1] - t0[1]);
  const right = +ray[2] > +ray[1], filled = c[2] !== '#fff';
  return { a: Math.round(a * 1e6) / 1e6, op: right ? (filled ? '≥' : '>') : (filled ? '≤' : '<') }; });
const ptsOf = h => [...String(h).matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="7" fill="#d9473b"/g)].map(m => [(+m[1] - 135) / 24, (135 - +m[2]) / 24]);
const P = s => { const m = String(s).match(/^\((−?\d+), (−?\d+)\)$/); return m ? [sgn(m[1]), sgn(m[2])] : null; };
const holds = (op, v, a) => op === '>' ? v > a : op === '≥' ? v >= a : op === '<' ? v < a : v <= a;
function checkItem(it) {
  if (!it || it.kind === 'who') return;
  /* quad7 on the fair yard (scene mode): the booth he puts, worked again from the words; the line he draws, from the words */
  { const sg2 = v => +String(v).replace(/−/g, '-'), say0 = String(it.say || '').replace(/<[^>]+>/g, ''), shw = String(it.show || '').replace(/<\/?[a-z][^>]*>/gi, ' ').replace(/\s+/g, ' ').trim();
    if (it.kind === 'plot') { items++; let m, r = null;
      if ((m = say0.match(/at \((−?\d+), (−?\d+)\)\.$/))) r = [sg2(m[1]), sg2(m[2])];
      else if ((m = say0.match(/(\d+) steps? (right|left)/)) && it.pins && it.pins[0]) { const f = it.pins[0], d = +m[1] * (m[2] === 'right' ? 1 : -1); r = [f[0] + d, f[1]];
        const told = shw.match(/food booth at \((−?\d+), (−?\d+)\)/); if (told && (sg2(told[1]) !== f[0] || sg2(told[2]) !== f[1])) fail(it, 'the words name the food booth at ' + told[0] + ' but it stands at ' + f); }
      if (!r) fail(it, 'a booth to put with no place in the words'); else if (r[0] !== it.at[0] || r[1] !== it.at[1]) fail(it, 'booth key ' + it.at + ' but the words give ' + r);
      if (Math.abs(it.at[0]) > it.max || Math.abs(it.at[1]) > it.max) fail(it, 'the booth is off the yard');
      return; }
    if (it.kind === 'ineq') { items++; const W = { 'more than': '>', 'at least': '≥', 'less than': '<', 'at most': '≤' }; let m, op = null, a = null;
      if ((m = shw.match(/x ([><≥≤]) (−?\d+)/))) { op = m[1]; a = sg2(m[2]); }
      else if ((m = shw.match(/(more than|at least|less than|at most) (\d+)/))) { op = W[m[1]]; a = +m[2]; }
      if (op !== it.op || a !== it.a) fail(it, 'line key x ' + it.op + ' ' + it.a + ' but the words say x ' + op + ' ' + a);
      if (it.a < it.lo || it.a > it.lo + 10) fail(it, 'the number ' + it.a + ' is not on the line ' + it.lo + '..' + (it.lo + 10));
      return; } }
  items++;
  const say = strip(it.say), show = String(it.show || ''), txt = strip(show);
  const key = v => { if (it.kind === 'pad') { if (!near(+it.n, v)) fail(it, 'key ' + it.n + ' but the screen gives ' + v); } else one(it, it.opts.map(o => near(num(o), v)), 'value pick'); };
  let m, b, c, T;
  if (/What went wrong/.test(say)) return;   /* oops reasons: by hand (head of each lesson) */
  /* ---- vol7 at the prize booth (scene mode, 2026-12-21): layers: the candies in the words over one layer (l × w, drawn) give the layers,
     a whole number on the box's layer buttons; wrap: the surface area from the three sizes, each twice, and the three sizes differ. ---- */
  if (it.kind === 'layers') { const m2 = say.match(/^(\d+) candies fill the box/); if (!m2) return fail(it, 'words');
    const h = +m2[1] / (it.l * it.w); if (!Number.isInteger(h) || h < 1 || h > it.hmax) fail(it, 'layers ' + h + ' not a button 1..' + it.hmax); if (h !== it.ans) fail(it, 'key ' + it.ans + ' but ' + h); return; }
  /* ---- prob7 at the games booth (scene mode, 2026-12-21): the winners worked again from the marbles, the parts and the 16 pairs ---- */
  if (it.kind === 'marbles') { const T = it.list.length, F = { 'red': c => c === 'red', 'not blue': c => c !== 'blue', 'red or yellow': c => c === 'red' || c === 'yellow' }[it.ev];
    if (!F) return fail(it, 'event ' + it.ev); if (!say.includes(it.ev)) fail(it, 'words'); const w = it.list.filter(F).length;
    if (w === 0 || w === T) fail(it, 'no choice'); if (it.ans !== w + '/' + T || it.win !== w) fail(it, 'key ' + it.ans + ' but ' + w + '/' + T); return; }
  if (it.kind === 'spinline') { const n = it.parts.length, w = it.parts.filter(c => it.ev === 'blue' ? c === 'blue' : c !== 'green').length, v = w * 4 / n;
    if (!say.includes(it.ev)) fail(it, 'words'); if (!Number.isInteger(v)) return fail(it, 'chance ' + w + '/' + n + ' not on the line');
    if (it.ans !== ['0', '1/4', '1/2', '3/4', '1'][v]) fail(it, 'key ' + it.ans + ' but ' + w + '/' + n); return; }
  if (it.kind === 'pairs') { const L = ['nun', 'gimmel', 'hei', 'shin'], e = it.ev; let F, m;
    if (e === 'both land the same') F = (i, j) => i === j; else if (e === 'the two are different') F = (i, j) => i !== j;
    else if ((m = e.match(/^at least one is (\w+)$/))) { const s = L.indexOf(m[1]); F = (i, j) => i === s || j === s; }
    else if ((m = e.match(/^neither is (\w+)$/))) { const s = L.indexOf(m[1]); F = (i, j) => i !== s && j !== s; }
    else if ((m = e.match(/^the first is (\w+)$/))) { const s = L.indexOf(m[1]); F = i => i === s; }
    if (!F) return fail(it, 'event ' + e); if (!say.includes(e)) fail(it, 'words'); const win = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (F(i, j)) win.push('' + i + j);
    if (it.ans !== win.length || it.win.join() !== win.join()) fail(it, 'key ' + it.ans + ' but ' + win.length); return; }
  if (it.kind === 'wrap') { const { l, w, h } = it; if (new Set([l, w, h]).size !== 3) fail(it, 'two sides the same'); if (it.ans !== 2 * (l * w + l * h + w * h)) fail(it, 'SA'); if (it.order.slice().sort().join() !== 'lh,lw,wh') fail(it, 'pairs'); return; }
  /* ---- vol7 ---- */
  if ((b = boxOf(show))) { const [l, w, h] = b, SA = 2 * (l * w + l * h + w * h), V = l * w * h;
    if (/Which one finds the surface area/.test(say)) return one(it, it.opts.map(o => near(calc(o), SA)), 'SA sum');
    if (/[Ss]urface area|paper to wrap/.test(say)) return key(SA);
    if (/[Vv]olume|treats to fill|cubes fill/.test(say)) return key(V);
  }
  if ((m = txt.match(/A box is ([\d.]+) in long and ([\d.]+) in wide\. Its volume is ([\d.]+) cubic inches/)) || (m = txt.match(/Box 4 is (6) in long and (4) in wide/))) {
    const V = m[3] ? +m[3] : +say.match(/holds (\d+)/)[1]; return key(V / (m[1] * m[2])); }
  if ((m = txt.match(/A box is (\d+) in long, (\d+) in wide and (\d+) in high/))) return key(m[1] * m[2] * m[3]);
  if (/The Aron was 2½ amos long, 1½ wide and 1½ high/.test(txt)) return key(/Volume/.test(say) ? 2.5 * 1.5 * 1.5 : 2 * (2.5 * 1.5 * 2 + 1.5 * 1.5));
  if (/Which do you need to find/.test(say)) { const k = /paper|Paint|felt|all six/.test(txt) ? 0 : /Fill|Pack|fill/.test(txt) ? 1 : /around|edge/.test(txt) ? 2 : -1;
    if (k < 0) return fail(it, 'story not read'); return one(it, it.opts.map(o => o === ['The surface area', 'The volume', 'The length around'][k]), 'need'); }
  /* ---- prob7 ---- */
  if ((c = bagOf(show))) { T = Object.values(c).reduce((a, v) => a + v, 0);
    const drawn = {}; for (const t of show.matchAll(/background:(#[0-9a-f]{6});border/g)) drawn[t[1]] = (drawn[t[1]] || 0) + 1;
    const COL = { red: '#d9473b', blue: '#2f6fc0', green: '#3a9a4a', yellow: '#e8b52b' }; Object.keys(c).forEach(k => { if ((drawn[COL[k]] || 0) !== c[k]) fail(it, 'tiles drawn ' + drawn[COL[k]] + ' but label ' + c[k] + ' ' + k); });
    if ((m = say.match(/Chance of (red|blue|green|yellow)\?/))) { const f = txt.match(/(\?|\d+)\/(\?|\d+)$/); if (!f) return fail(it, 'no fraction');
      if (f[1] === '?') { if (+f[2] !== T) fail(it, 'bottom shown ' + f[2] + ' not ' + T); return key(c[m[1]]); } if (+f[1] !== c[m[1]]) fail(it, 'top shown'); return key(T); }
    if ((m = say.match(/NOT (red|blue|yellow)/))) return key(T - c[m[1]]);
    if ((m = txt.match(/put it back, (\d+) times/))) return key(+m[1] * c.red / T);
    if (/Chance of red\? Fill in the bottom/.test(say)) return key(T);
  }
  if ((m = say.match(/^Spin once\. Chance of (.*)\?$/))) { const e = m[1], v = /^not /.test(e) ? 3 / 4 : / or /.test(e) ? 1 / 2 : 1 / 4; return one(it, it.opts.map(o => near(frac(o), v)), 'dreidel'); }
  if (/How likely is it/.test(say)) { const sm = txt.match(/A bag has (.*) tiles\. Pick one\. It is (\w+)\./), parts = {}; for (const q of sm[1].matchAll(/(\d+) (\w+)/g)) parts[q[2]] = +q[1];
    const t = Object.values(parts).reduce((a, v) => a + v, 0), p = (parts[sm[2]] || 0) / t, W = { Impossible: 0, 'As likely as not': 0.5, Certain: 1 };
    return one(it, it.opts.map(o => near(W[o], p)), 'likely'); }
  const SIZE = s => /dreidel/.test(s) ? 4 : /coin/.test(s) ? 2 : /number cube/.test(s) ? 6 : (s.match(/(\d) equal parts/) || [])[1] ? +s.match(/(\d) equal parts/)[1] : NaN;
  if (/How many outcomes in all/.test(say) && (m = txt.match(/^Spin or toss (.*) and (.*)\.$/))) { const A = SIZE(m[1]), B2 = /another one/.test(m[2]) ? A : SIZE(m[2]); return key(A * B2); }
  if ((m = txt.match(/Spin or toss a (\w+(?: cube)?) and a (?:second )?(\w+(?: cube)?)\. You want/))) return key(SIZE(m[1]) * SIZE(m[2]));
  const tb = tableOf(show);
  if (tb && (m = say.match(/How many: (.*)\?$|How many outcomes|at least one (\w+)|show a (\w+)/))) { if (tb.length !== 16 || new Set(tb).size !== 16) return fail(it, 'table not 16 different');
    const e = say; let f;
    if (/both land the same/.test(e)) f = s => s[0] === s[1];
    else if ((m = e.match(/at least one (?:is )?(\w+)|show a (\w+)/))) { const L = LET[m[1] || m[2]]; f = s => s.includes(L); } else if (0) { const L = LET[m[1]]; f = s => s.includes(L); }
    else if ((m = e.match(/neither is (\w+)/))) { const L = LET[m[1]]; f = s => !s.includes(L); }
    else if ((m = e.match(/the first is (\w+)/))) { const L = LET[m[1]]; f = s => s[0] === L; }
    else if (/outcomes/.test(e)) f = () => true;
    return key(tb.filter(f).length); }
  if ((m = txt.match(/Spin a dreidel (\d+) times/)) || (m = txt.match(/spins one dreidel (\d+) times/))) return key(+m[1] / 4);
  if (/Zeidy and Yehuda each spin a dreidel/.test(txt)) return key(16);
  if (/both are nun/.test(say)) return key(16);
  if (/not shin\? Fill in the top/.test(say)) return key(3);
  /* ---- quad7 ---- */
  const NL = linesOf(show);
  if (/Which one does the line show/.test(say) && NL.length === 1) return one(it, it.opts.map(o => o === 'x ' + NL[0].op + ' ' + (NL[0].a < 0 ? '−' + -NL[0].a : NL[0].a)), 'read line');
  if ((m = say.match(/^Which graph shows x (\S) (−?\d+)\?$/))) { const op = m[1], a = sgn(m[2]); return one(it, it.opts.map((o, i) => NL[i] && NL[i].op === op && NL[i].a === a && o === 'Graph ' + 'ABC'[i]), 'graph'); }
  if (/Which number makes it true/.test(say) && (m = txt.match(/^x (\S) (−?\d+)$/))) return one(it, it.opts.map(o => holds(m[1], sgn(o), sgn(m[2]))), 'solution');
  if (/Which one says it|Which one matches the words|Which one\?$/.test(say)) { const W = [['more than', '>'], ['at least', '≥'], ['less than', '<'], ['at most', '≤']].find(w => txt.includes(w[0]) || say.includes(w[0]));
    const n = (txt.match(/(\d+) (?:years|boys|feet|hours|mile)/) || [])[1]; return one(it, it.opts.map(o => o === 'x ' + W[1] + ' ' + n), 'words'); }
  const PT = it.sceneGrid ? it.sceneGrid.pts.map(p => [p[0], p[1]]) : ptsOf(show);   /* quad7: the dots on the yard grid */
  if (/^Where is/.test(say) && PT.length === 1) return one(it, it.opts.map(o => { const p = P(o); return p && p[0] === PT[0][0] && p[1] === PT[0][1]; }), 'name point');
  if (/Which quadrant/.test(say)) { const p = P(strip((show.match(/<div class="num"[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '')) || (/\(−2, 3\)/.test(say) ? [-2, 3] : null); if (!p) return fail(it, 'no point');
    const q = p[0] > 0 ? (p[1] > 0 ? 'I' : 'IV') : (p[1] > 0 ? 'II' : 'III'); return one(it, it.opts.map(o => o === q), 'quadrant'); }
  if (/How far/.test(say) && PT.length === 2) { const [A, B2] = PT; if (A[0] !== B2[0] && A[1] !== B2[1]) return fail(it, 'not on one line'); return key(Math.abs(A[0] - B2[0]) + Math.abs(A[1] - B2[1])); }
  if (/How far across/.test(say) && PT.length === 1) return key(PT[0][0]);
  if (/Which is the biggest/.test(say)) { const v = it.opts.map(sgn), mx = Math.max(...v); return one(it, v.map(x => x === mx), 'biggest'); }
  /* the mixed reviews and warm-ups, from their words */
  const L = (txt.match(/: ([\d, ]+)\.$/) || [])[1]; const list = L ? L.split(', ').map(Number) : null;
  if (/What is the mean/.test(say) && list) return key(list.reduce((a, v) => a + v, 0) / list.length);
  if (/What is the median/.test(say) && list) { const q = list.slice().sort((a, v) => a - v); return key(q[(q.length - 1) / 2]); }
  if ((m = txt.match(/^(\d+)% of (\d+) = \?$/))) return key(m[1] * m[2] / 100);
  if ((m = txt.match(/^(\d+)\/(\d+) = \?%$/))) return key(m[1] / m[2] * 100);
  if ((m = txt.match(/^(\d+)\/(\d+) = \?\/(\d+)$/))) return key(m[1] / m[2] * m[3]);
  if ((m = txt.match(/^(\d+) : (\d+) = (\d+) ?:\?$/))) return key(m[2] * m[3] / m[1]);
  if ((m = txt.match(/A triangle has a base of (\d+) in and a height of (\d+) in/))) return key(m[1] * m[2] / 2);
  if ((m = txt.match(/A spinner has (\d+) equal parts\. (\d+) (?:is|are) green\. Spin it (\d+) times/))) return key(m[3] / m[1] * m[2]);
  if ((m = txt.match(/A box holds (\d+) layers\. Each layer is (\d+) by (\d+) cubes/))) return key(m[1] * m[2] * m[3]);
  if ((m = txt.match(/^(\d+) boxes of .* cost \$(\d+)\.$/)) && /What does 1 box cost/.test(say)) return key(m[2] / m[1]);
  if ((m = txt.match(/^n \+ (\d+) = (\d+)$/))) return key(m[2] - m[1]);
  if ((m = txt.match(/A bag has (\d+) red and (\d+) blue tiles\./)) && /Fill in the bottom/.test(say)) return key(+m[1] + +m[2]);
  if (/Warm-up! Area of a (\d+) by (\d+) rectangle/.test(say)) { m = say.match(/(\d+) by (\d+)/); return key(m[1] * m[2]); }
  /* plain arithmetic on the screen */
  if ((m = txt.match(/^(.*) = \?$/))) return key(calc(m[1]));
  hand[say] = (hand[say] || 0) + 1; if (process.env.DBG && say === process.env.DBG) console.log("HAND", JSON.stringify(txt));
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g6-math/vol7', 'g6-math/prob7', 'g6-math/quad7'];
PAGES.forEach(pg => { PG = pg;
  for (let r = 0; r < N; r++) {
    const cap = load();
    cap.screens.forEach(sc => { if (!/^(practice|check|done)$/.test(sc.id)) sc.run({}); });
    cap.screens.find(s => s.id === 'practice').run({}); cap.screens.find(s => s.id === 'check').run({});
    cap.asked.forEach(it => { try { checkItem(it); } catch (e) { fail(it, 'error ' + e.message); } });
    cap.levels.forEach(L => { for (let k = 0; k < L.n; k++) { const it = L.gen(k); try { checkItem(it); } catch (e) { fail(it, 'error ' + e.message); } } });
    cap.check().forEach(it => { try { checkItem(it); } catch (e) { fail(it, 'error ' + e.message); } });
  }
});
console.log('pages', PAGES.join(' '), '| items', items, '| bad', bad.length); bad.slice(0, 25).forEach(b => console.log('  BAD', b));
console.log('not worked by the checker (by hand):', Object.keys(hand).map(k => k + ' ×' + hand[k]).join(' | ').slice(0, 900));
process.exit(bad.length ? 1 : 0);
