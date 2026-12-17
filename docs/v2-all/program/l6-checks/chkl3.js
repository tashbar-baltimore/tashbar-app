/* Level 3 math answer checks (batch MATH-L3-G: g3-math time3, per3, unit3, dec3, geo3).
   Runs every generator of each lesson 3,000 times and works each answer again on its own, from what the boy sees (the say line and the picture):
   time3: the clock's hands; per3: the side labels, and that the drawing's sides match them; unit3: the facts; dec3: the shaded squares;
   geo3: every corner's angle worked from the drawing (a right angle is 90 degrees; every other corner at least 15 degrees away from 90).
   Also: every pick has 3 different choices and only the key is right.  Run: node docs/v2-all/program/l6-checks/chkl3.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shp = (() => { const s = fs.readFileSync(path.join(ROOT, 'v2/app/stage/pv.js'), 'utf8'); const i = s.indexOf('PV.SHP = {'); return eval('(' + s.slice(s.indexOf('{', i), s.indexOf('};', i) + 1) + ')'); })();
function load(file) {
  const ctx = { window: {}, document: {}, Math, String, Number, Array, Object, JSON, console };
  ctx.window.addEventListener = () => {};
  ctx.PV = { rnd: R, tstr: (h, m) => h + ':' + ('0' + m).slice(-2), clock: (h, m) => '[CLK ' + h + ':' + m + ']', pick: a => a[R(0, a.length - 1)], SHP: shp, signed: n => String(n), next() {}, show() {}, ask() {}, go() {}, log: { product: [] } };
  ctx.G4 = { big: s => s, shuf: o => { const p = o.opts.map((x, i) => [x, i]).sort(() => Math.random() - .5); o.right = p.map(x => x[1]).indexOf(o.right); o.opts = p.map(x => x[0]); return o; }, worked() {}, mixed() {}, checkScreen() {}, done() {}, bigHead() { return {}; }, oopsShow() { return ''; } };
  ctx.STAGE = { say: s => s, item() {} };
  ctx.addEventListener = () => {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8').replace('var LEVELS', 'window.__I = I; var LEVELS'), ctx);
  return ctx.window.__I;
}
let bad = 0, n = 0;
const fail = (l, k, msg, it) => { bad++; if (bad < 12) console.log('BAD', l, k, msg, JSON.stringify(it).slice(0, 240)); };
const picks = (l, k, it, right) => { if (new Set(it.opts).size !== it.opts.length || it.opts.length < 3) fail(l, k, 'choices not 3 different', it);
  it.opts.forEach((o, i) => { if ((i === it.right) !== right(o)) fail(l, k, 'choice ' + o + (i === it.right ? ' is the key but wrong' : ' is also right'), it); }); };
const txt = s => String(s || '').replace(/<[^>]+>/g, ' ');
const T = n => 3000;

/* time3 */
(() => { const I = load('v2/app/g3-math/time3.js'), L = 'time3';
  const clocks = s => [...String(s).matchAll(/\[CLK (\d+):(\d+)\]/g)].map(m => [+m[1], +m[2]]);
  const tot = t => (t[0] % 12) * 60 + t[1];
  for (let t = 0; t < T(); t++) for (const k of ['mins', 'read', 'set', 'later', 'long']) { const it = I[k](); n++;
    if (k === 'mins') { const c = clocks(it.show)[0]; if (it.n !== c[1] || c[1] % 5 === 0) fail(L, k, 'minutes', it); }
    if (k === 'read') { const c = clocks(it.show)[0]; picks(L, k, it, o => o === c[0] + ':' + ('0' + c[1]).slice(-2)); }
    if (k === 'set') { const m = txt(it.say).match(/(\d+):(\d\d)/); if (+m[1] !== it.h || +m[2] !== it.m) fail(L, k, 'set', it); }
    if (k === 'later') { const m = txt(it.say).match(/at (\d+):(\d\d)\. It takes (\d+) minutes/); const e = (tot([+m[1], +m[2]]) + +m[3]) % 720;
      if (e !== tot([it.h, it.m]) || it.sh !== +m[1] || it.sm !== +m[2]) fail(L, k, 'end time', it); }
    if (k === 'long') { const c = clocks(it.show); if ((tot(c[1]) - tot(c[0]) + 720) % 720 !== it.n || it.n < 10 || it.n > 59) fail(L, k, 'how long', it);
      const dg = txt(it.show.replace(/\[CLK[^\]]*\]/g, '')).match(/\d+:\d\d/g); if (dg[0] !== c[0][0] + ':' + ('0' + c[0][1]).slice(-2) || dg[1] !== c[1][0] + ':' + ('0' + c[1][1]).slice(-2)) fail(L, k, 'digital times', it); }
  }
  /* the fixed ones */
  [I.long([9, 55], 25), I.long([12, 10], 35), I.long([3, 50], 20), I.long([5, 45], 30)].forEach(it => { n++; const c = clocks(it.show); if ((tot(c[1]) - tot(c[0]) + 720) % 720 !== it.n) fail(L, 'long fixed', '', it); });
  [I.later([9, 15], 40), I.later([1, 35], 50)].forEach(it => { n++; if (!((it.h === 9 && it.m === 55) || (it.h === 2 && it.m === 25))) fail(L, 'later fixed', '', it); });
})();

/* per3: the labels, the drawing, the key */
(() => { const I = load('v2/app/g3-math/per3.js'), L = 'per3';
  const shape = svg => { const p = svg.match(/<polygon points="([^"]+)"/)[1].trim().split(' ').map(q => q.split(',').map(Number)); const labs = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]); return { p, labs }; };
  const sides = p => p.map((a, i) => { const b = p[(i + 1) % p.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); });
  const fits = (p, labs) => { const s = sides(p), u = []; labs.forEach((l, i) => { const v = parseFloat(l); if (!isNaN(v)) u.push(s[i] / v); }); return u.every(x => Math.abs(x - u[0]) < 1e-6); };
  for (let t = 0; t < T(); t++) for (const k of ['rect', 'two', 'tri', 'ell', 'trap', 'which', 'miss']) { const it = I[k](); n++;
    if (k === 'which') { const per = c => { const g = shape(c), s = sides(g.p), a = parseFloat(g.labs[0]), b = parseFloat(g.labs[1]); return fits(g.p, g.labs) ? 2 * (a + b) : -1; };
      it.cards.forEach(c => { if ((per(c) === 20) !== it.find.includes(c)) fail(L, k, 'card', per(c)); }); continue; }
    const g = shape(it.show), labs = g.labs.map(parseFloat), s = sides(g.p);
    if (k !== 'tri' && !fits(g.p, g.labs)) fail(L, k, 'drawing does not match labels', g.labs);
    if (k === 'rect' || k === 'tri' || k === 'ell') { if (labs.length !== g.p.length || labs.reduce((a, b) => a + b) !== it.n) fail(L, k, 'sum', it); }
    if (k === 'two') { if (2 * (labs[0] + labs[1]) !== it.n) fail(L, k, 'two', it); }
    if (k === 'trap') { const P = 2 * (labs[0] + labs[1]); picks(L, k, it, o => parseFloat(o) === P); }
    if (k === 'miss') { const P = +txt(it.say).match(/string is (\d+)/)[1], w = labs[0], h = P / 2 - w; if (h !== it.n || h >= w) fail(L, k, 'missing side', it);
      if (Math.abs(s[1] / s[0] - h / w) > 1e-6) fail(L, k, 'drawing', it); }
    if (k === 'tri') { const [a, b, c] = labs; if (!(a < b + c && b < a + c && c < a + b)) fail(L, k, 'not a triangle', labs); }
  }
})();

/* unit3 */
(() => { const I = load('v2/app/g3-math/unit3.js'), L = 'unit3';
  const FACT = { feet: ['inches', 12], yards: ['feet', 3], gallons: ['quarts', 4], quarts: ['pints', 2], pounds: ['ounces', 16] };
  const big = w => ({ foot: 'feet', yard: 'yards', gallon: 'gallons', quart: 'quarts', pound: 'pounds' }[w] || w);
  for (let t = 0; t < T(); t++) for (const k of ['table', 'down', 'up', 'know', 'cmp']) { const it = I[k](); n++; const s = txt(it.show);
    if (k === 'down') { const m = s.match(/(\d+) (\w+) =\s+\S+\s+(\w+)/), f = FACT[big(m[2])]; if (f[0] !== m[3] || +m[1] * f[1] !== it.n) fail(L, k, '', it); }
    if (k === 'up') { const m = s.match(/(\d+) (\w+) =\s+\S+\s+(\w+)/), f = FACT[m[3]]; if (f[0] !== (m[2] === 'inch' ? 'inches' : m[2] === 'foot' ? 'feet' : m[2]) || +m[1] / f[1] !== it.n) fail(L, k, '', it); }
    if (k === 'table') { const rows = [...it.show.matchAll(/<th[^>]*>(\w+)<\/th>/g)].map(m => m[1]), f = FACT[rows[0]], cells = [...it.show.matchAll(/<td[^>]*>([^<]*(?:<span[^>]*>\?<\/span>)?)<\/td>/g)].map(m => m[1]), half = cells.length / 2;
      const q = cells.slice(half).findIndex(c => /\?/.test(c)); if (f[0] !== rows[1] || +cells[q] * f[1] !== it.n) fail(L, k, '', it);
      cells.slice(half).forEach((c, i) => { if (i !== q && +c !== +cells[i] * f[1]) fail(L, k, 'table cell', it); }); }
    if (k === 'know') { const m = txt(it.say).match(/many (\w+) are in 1 (\w+)/), f = FACT[big(m[2])]; picks(L, k, it, o => +o === f[1]); }
    if (k === 'cmp') { const m = s.match(/(\d+) (\w+)\s+\S+\s+(\d+) (\w+)/), f = FACT[big(m[2])], a = +m[1] * f[1], b = +m[3]; picks(L, k, it, o => o === (a < b ? '<' : a > b ? '>' : '=')); }
  }
})();

/* dec3 */
(() => { const I = load('v2/app/g3-math/dec3.js'), L = 'dec3';
  for (let t = 0; t < T(); t++) for (const k of ['shade', 'read', 'tw', 'hw', 'same', 'cents', 'pay']) { const it = I[k](); n++; const s = txt(it.show), say = txt(it.say);
    if (k === 'shade') { const v = +say.match(/Shade\s+([\d.]+)/)[1]; if (Math.round(v * 10) !== it.n || it.b !== 10 || it.w * 10 < it.n) fail(L, k, '', it); }
    if (k === 'read') { const sh = +it.show.match(/cut in 100, (\d+) shaded/)[1]; picks(L, k, it, o => Math.abs(parseFloat(o) - sh / 100) < 1e-9); }
    if (k === 'tw') { if (Math.abs(+s.match(/(\d+) tenths/)[1] / 10 - it.n) > 1e-9) fail(L, k, '', it); }
    if (k === 'hw') { if (Math.abs(+s.match(/(\d+) hundredths/)[1] / 100 - it.n) > 1e-9) fail(L, k, '', it); }
    if (k === 'same') { if (Math.round(parseFloat(s) * 100) !== it.n) fail(L, k, '', it); }
    if (k === 'cents') { const d = s.match(/(\d+) dollar/), c = +s.match(/(\d+) cent/)[1]; if (Math.abs((d ? +d[1] : 0) + c / 100 - it.n) > 1e-9) fail(L, k, '', it); }
    if (k === 'pay') { const m = say.match(/\$(\d+)\.(\d\d)/); if (+m[1] * 100 + +m[2] !== it.n) fail(L, k, '', it); }
  }
})();

/* geo3: angles from the drawings */
(() => { const I = load('v2/app/g3-math/geo3.js'), L = 'geo3';
  const corners = p => p.map((a, i) => { const b = p[(i + 1) % p.length], c = p[(i + p.length - 1) % p.length], u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - a[0], c[1] - a[1]];
    return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; });
  const info = svg => { const p = svg.match(/<polygon points="([^"]+)"/)[1].trim().split(' ').map(q => q.split(',').map(Number)), c = corners(p);
    if (c.some(x => Math.abs(x - 90) > 0.5 && Math.abs(x - 90) < 15)) fail(L, 'shape', 'a corner near a right angle: ' + c.map(Math.round), p);
    const labs = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => parseFloat(m[1]));
    return { n: p.length, ra: c.filter(x => Math.abs(x - 90) <= 0.5).length, eq: labs.length === 4 && labs.every(x => x === labs[0]) }; };
  for (let t = 0; t < T(); t++) for (const k of ['line', 'angle', 'count', 'name', 'tapRA', 'tapEq', 'tapTri']) { const it = I[k](); n++;
    if (k === 'line') { const kind = it.show.match(/aria-label="a (\w+)"/)[1]; picks(L, k, it, o => o === 'A ' + kind); }
    if (k === 'angle') { const m = it.show.match(/x2="210" y2="130".*?x2="([\d.e-]+)" y2="([\d.e-]+)"/), d = Math.atan2(130 - +m[2], +m[1] - 40) * 180 / Math.PI;
      if (Math.abs(d - 90) > 0.5 && Math.abs(d - 90) < 20) fail(L, k, 'angle too near 90: ' + d, it);
      picks(L, k, it, o => o === (Math.abs(d - 90) <= 0.5 ? 'A right angle' : d < 90 ? 'Smaller than a right angle' : 'Bigger than a right angle')); }
    if (k === 'count') { if (info(it.show).ra !== it.n) fail(L, k, '', it); }
    if (k === 'name') { const g = info(it.show), ok = o => o === 'pentagon' ? g.n === 5 : o === 'hexagon' ? g.n === 6 : o === 'rectangle' ? g.n === 4 && g.ra === 4 : o === 'rhombus' ? g.n === 4 && g.eq : false; picks(L, k, it, ok); }
    if (k.startsWith('tap')) it.cards.forEach(c => { const g = info(c), want = k === 'tapRA' ? g.ra === 4 : k === 'tapEq' ? g.eq : g.n === 3 && g.ra === 1; if (want !== it.find.includes(c)) fail(L, k, 'card', g); });
  }
})();
console.log('items', n, 'bad', bad);
