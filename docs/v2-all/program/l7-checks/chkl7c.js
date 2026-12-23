/* Level 7 math batch 3 (MATH-L7-C: g7-math circ8, geo8): every generated item worked again from what the boy SEES
   (seat 2L2, PROMPT-V6 section 4, MISTAKES 86). Same stub engine as l6-checks/chkl6c.js; the big moment is played to its end.
   Two-right test: for every pick, the choices are worked one by one and exactly one may be right, the marked one.
   Run: node docs/v2-all/program/l7-checks/chkl7c.js g7-math/circ8 g7-math/geo8   (N=300 by default; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
let PG = '';
const N = +process.env.N || 300;
let items = 0, bad = [], hand = {};
const strip = h => String(h).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim().replace(/\? ([%/])/g, '?$1').replace(/\/ \?/g, '/?').replace(/: \?/g, ':?');
const fail = (it, msg) => { if (bad.length < 60) bad.push(PG + ': ' + msg + ' | ' + strip(it.say) + ' | ' + strip(it.show || '').slice(0, 140)); };
const near = (a, b) => Math.abs(a - b) < 1e-6;
function load() {
  const cap = { screens: null, levels: null, check: null, asked: [] }, win = { addEventListener(e, f) { f(); } };
  const PV = { rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], show() {}, next(t, f) { if (f) f(); }, go() {}, signed: v => v < 0 ? '−' + (-v) : String(v),
    ladder(sc, L) { cap.levels = L; },
    ask(sc, it, mode, done) { cap.asked.push(it); if (!done) return; if (/What went wrong/.test(it.say || '')) return done(true); if (win.__big) { win.__big = null; done(true); } },
    run(L) { cap.screens = L.screens; }, log: { product: [] } };
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, its) { its.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    shuf: it => it, bigHead: () => ({}), oopsShow: (p, n, t) => '<div class="num">' + t + '</div>' };
  vm.runInNewContext(fs.readFileSync(path.join(APP, PG + '.js'), 'utf8'), { window: win, PV, G4, STAGE: { say: s => s, item() {} }, Math, Object, Array, String, JSON, Number, Set, console });
  return cap;
}
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const rat = s => { const m = String(s).match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/); return m ? +m[1] / +m[2] : NaN; };
const num = s => +String(s).replace(/[$,%]/g, '').replace('−', '-');
/* arithmetic as written on the screen: a op b (op × ÷ + −), powers written ², ³ */
const calc = e => { e = e.replace(/(\d+)\/(\d+)/g, '($1/$2)').replace(/(\d+)²/g, '($1*$1)').replace(/(\d+)³/g, '($1*$1*$1)').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  if (!/^[\d.()+\-*/ ]+$/.test(e)) return NaN; return Function('return (' + e + ')')(); };
/* the rows of a table drawn on the screen: [[name, cells...], ...] */
const rows = h => [...String(h).matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r => [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(c => strip(c[1])));
/* "the one right choice" check for a pick: tr[i] says whether choice i is right */
const one = (it, tr, what) => { if (tr.filter(Boolean).length !== 1 || !tr[it.right]) fail(it, what + ': right choices ' + tr.map((t, i) => t ? it.opts[i] : '').filter(Boolean).join(' / ') + ', marked ' + it.opts[it.right]); };
const P = v => Math.round(3.14 * v * 1000) / 1000;
const unit = s => +String(s).replace(/ (square )?(cm|feet|m)$/, '');
function checkItem(it) {
  items++;
  const show = strip(it.show || ''), say = strip(it.say || ''); let m;
  if (it.kind === 'who') { hand['who: ' + say.slice(0, 40)] = 1; return; }
  if (it.kind === 'pick' && new Set(it.opts).size < 3) fail(it, 'pick with fewer than 3 different choices');
  if (it.kind === 'pick' && it.opts.every(o => !isNaN(unit(o))) && new Set(it.opts.map(unit)).size < it.opts.length) fail(it, 'two choices equal in value');
  if (it.kind === 'pad' && String(it.n).replace('.', '').replace('-', '').length > it.max) fail(it, 'answer longer than the keypad');
  if (it.kind === 'pad' && it.n % 1 && !it.dec) fail(it, 'decimal answer with no point key');
  const key = v => { if (it.kind !== 'pad' || !near(it.n, v)) fail(it, 'key ' + it.n + ' want ' + v); };
  /* circ8 ----------------------------------------------------------------------------------------- */
  const r = (m = show.match(/\br = (\d+) cm\./)) ? +m[1] : null, d = (m = show.match(/\bd = (\d+) cm\./)) ? +m[1] : null, C = (m = show.match(/\bC = ([\d.]+) cm\./)) ? +m[1] : null;
  if ((r != null || d != null || C != null) && /<svg/.test(it.show || '') && !/ h = \d+ cm\./.test(show)) {
    const D = d != null ? d : r != null ? 2 * r : null;
    if (D != null && it.show.indexOf((r != null ? 'r = ' + r : 'd = ' + d) + '</text>') < 0) fail(it, 'the drawing label does not match the words');
    if (/^Find the circumference\.$/.test(say)) { if ((m = show.match(/3\.14 × (\d+) = \?/)) && +m[1] !== D) fail(it, 'shown rule uses ' + m[1] + ' not d ' + D); return key(P(D)); }
    if (/^What is the area\?$/.test(say)) return key(P((D / 2) * (D / 2)));
    if (/^Find the diameter\.$/.test(say)) return key(Math.round(C / 3.14 * 1000) / 1000);
    if (/^Which is the circumference\?$/.test(say)) return one(it, it.opts.map(o => near(unit(o), P(D)) && / cm$/.test(o) && !/square/.test(o)), 'around pick');
    if (/^Which is the area\?$/.test(say)) return one(it, it.opts.map(o => near(unit(o), P((D / 2) * (D / 2))) && /square cm$/.test(o)), 'area pick');
  }
  /* geo8 ----------------------------------------------------------------------------------------- */
  if (/(r|d) = (\d+) cm\. h = (\d+) cm\./.test(show)) {
    const mm = show.match(/(r|d) = (\d+) cm\. h = (\d+) cm\./), rr = mm[1] === 'r' ? +mm[2] : mm[2] / 2, h = +mm[3], want = Math.round(3.14 * rr * rr * h * 1000) / 1000;
    if (!new RegExp('>' + mm[1] + ' = ' + mm[2] + '<').test(it.show) || !new RegExp('>h = ' + h + '<').test(it.show)) fail(it, 'cylinder drawing labels do not match the words');
    if ((m = show.match(/3\.14 × (\d+) × (\d+) × (\d+) = \?/)) && (+m[1] !== rr || +m[2] !== rr || +m[3] !== h)) fail(it, 'shown rule does not match');
    if (/^Which is the volume\?$/.test(say)) return one(it, it.opts.map(o => near(+o.replace(' cubic cm', ''), want)), 'cylinder pick');
    return key(want); }
  if ((m = show.match(/The triangle: (\d+) cm wide, (\d+) cm high\. The prism is (\d+) cm long\.$/))) {
    const want = m[1] * m[2] / 2 * m[3];
    if (!new RegExp('>' + m[1] + ' wide<').test(it.show) || !new RegExp('>' + m[2] + '<').test(it.show) || !new RegExp('>length ' + m[3] + '<').test(it.show)) fail(it, 'prism drawing labels do not match');
    if (/^Which is the volume\?$/.test(say)) return one(it, it.opts.map(o => near(+o.replace(' cubic cm', ''), want)), 'prism pick');
    return key(want); }
  if (it.kind === 'pad' && (m = show.match(/r = (\d+) cm\. Volume = ([\d.]+) cubic cm\.$/))) return key(Math.round(m[2] / (3.14 * m[1] * m[1]) * 1000) / 1000);
  if ((m = show.match(/The water tower is a cylinder\. r = (\d+) m\. It is (\d+) m tall\.$/))) return key(Math.round(3.14 * m[1] * m[1] * m[2] * 1000) / 1000);
  if ((m = show.match(/^(The water tower|The horse trough|The rain barrel|The round tank|The water tank): (.+)\. Find (the volume|the height)\./))) {
    const F = { 'The water tower': [/r = (\d+) m, h = (\d+) m/, a => 3.14 * a[1] * a[1] * a[2]], 'The horse trough': [/triangle (\d+) feet wide, (\d+) feet high\. It is (\d+) feet long/, a => a[1] * a[2] / 2 * a[3]],
      'The rain barrel': [/d = (\d+) feet, h = (\d+) feet/, a => 3.14 * (a[1] / 2) * (a[1] / 2) * a[2]], 'The round tank': [/r = (\d+) cm, volume = (\d+) cubic cm/, a => a[2] / (3.14 * a[1] * a[1])],
      'The water tank': [/(\d+) m by (\d+) m, (\d+) m tall/, a => a[1] * a[2] * a[3]] }[m[1]];
    const a = m[2].match(F[0]); if (!a) return fail(it, 'holder not read');
    const want = Math.round(F[1](a) * 1000) / 1000;
    if (it.kind === 'pick') return one(it, it.opts.map(o => near(calc(o), want)), 'holder pick');
    if ((m = show.match(/Find [^.]+\. (.+) = \?$/)) && !near(calc(m[1]), want)) fail(it, 'shown way ' + m[1] + ' does not give ' + want);
    return key(want); }
  if ((m = show.match(/^\$(\d+) → \$(\d+)$/))) return key((m[2] - m[1]) / m[1] * 100);
  if ((m = show.match(/^(\d+)n − (\d+) = (\d+)$/))) return key((+m[3] + +m[2]) / m[1]);
  if ((m = show.match(/bike wheel is (\d+) cm across\. One turn lays its whole edge on the road\.$/))) return key(P(+m[1]));
  /* the big moment of circ8: "Name: d = 60 cm. Find the circumference." */
  if ((m = show.match(/^(.+): (d|r|C) = ([\d.]+) (cm|feet|m)\. Find (the circumference|the area|the diameter)\./))) {
    const v = +m[3], D = m[2] === 'd' ? v : m[2] === 'r' ? 2 * v : v / 3.14;
    const want = m[5] === 'the circumference' ? P(D) : m[5] === 'the area' ? P((D / 2) * (D / 2)) : Math.round(D * 1000) / 1000;
    if (it.kind === 'pick') return one(it, it.opts.map(o => near(calc(o), want)), 'round thing pick');
    if ((m = show.match(/Find [^.]+\. (.+) = \?$/)) && !near(calc(m[1]), want)) fail(it, 'shown way ' + m[1] + ' does not give ' + want);
    return key(want);
  }
  if ((m = show.match(/On the map, 1 cm is (\d+) (km|m)\. Two (?:towns|shuls) are ([\d.]+) cm apart\./))) return key(m[1] * m[3]);
  if ((m = show.match(/^(\d+) pens for \$(\d+(?:\.\d+)?)$/))) return key(m[2] / m[1]);
  if ((m = show.match(/^\$(\d+) → \$(\d+)$/))) return key((m[2] - m[1]) / m[1] * 100);
  if ((m = show.match(/^(\d+)n \+ (\d+) = (\d+)$/))) return key((m[3] - m[2]) / m[1]);
  if ((m = show.match(/(.+) = \?$/))) { const v = calc(m[1].replace(/^.*: /, '').replace(/^[rd] = \d+ /, '').replace(/^[rdC] = /, '')); if (isNaN(v)) return fail(it, 'sum not read'); return key(v); }
  hand[it.kind + ': ' + say.slice(0, 50) + ' | ' + show.slice(0, 60)] = 1;
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g7-math/circ8', 'g7-math/geo8'];
PAGES.forEach(pg => { PG = pg;
  for (let r = 0; r < N; r++) {
    const cap = load();
    cap.screens.forEach(sc => { if (!/^(practice|check|done)$/.test(sc.id)) sc.run({}); });
    cap.screens.find(s => s.id === 'practice').run({}); cap.screens.find(s => s.id === 'check').run({});
    cap.asked.forEach(checkItem);
    cap.levels.forEach(L => { for (let k = 0; k < L.n; k++) checkItem(L.gen(k)); });
    cap.check().forEach(checkItem);
  }
});
console.log('pages', PAGES.join(' '), '| items', items, '| bad', bad.length); bad.forEach(b => console.log('  BAD', b));
const hk = Object.keys(hand); if (hk.length) { console.log('worked by hand:'); hk.forEach(s => console.log('  ', s)); }
process.exit(bad.length ? 1 : 0);
