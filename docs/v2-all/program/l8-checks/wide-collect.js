/* MISTAKES 108: every white-space:nowrap line a g7/g8 math lesson can make, longest 6 per lesson, to OUT (json).
   Then measure them in main.st-card at 390: V2_OUT=<dist> node v2/build.js; node docs/v2-all/program/l8-checks/wide-measure.js <dist> <OUT>
   Run: OUT=/path/wide.json N=100 node docs/v2-all/program/l8-checks/wide-collect.js g7-math/scale8 g8-math/slope9 ... */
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
  const PV = { rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], show() {}, next(t, f) { if (f) f(); }, go() {}, fmt: v => String(v), signed: v => v < 0 ? '−' + (-v) : String(v),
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
const top = {};
function checkItem(it) { items++; const h = String(it.show || '') + ' ' + String(it.why || '');
  for (const m of h.matchAll(/<span style="font-size:([.\d]+)em;white-space:nowrap">([\s\S]*?)<\/span>/g)) { const k = PG + '|' + m[1] + '|' + m[2]; const t = top[PG] = top[PG] || {}; t[k] = (m[2].replace(/<[^>]*>/g, '')).length; } }
const PAGES = process.argv.slice(2);
PAGES.forEach(pg => { PG = pg;
  for (let r = 0; r < (+process.env.N || 150); r++) { let cap; try { cap = load(); } catch (e) { console.log('LOADFAIL', pg, e.message); return; }
    try { cap.screens.forEach(sc => { if (!/^(practice|check|done)$/.test(sc.id)) sc.run({}); });
    cap.screens.find(s => s.id === 'practice').run({}); cap.screens.find(s => s.id === 'check').run({});
    cap.asked.forEach(checkItem); cap.levels.forEach(L => { for (let k = 0; k < L.n; k++) checkItem(L.gen(k)); }); cap.check().forEach(checkItem); } catch (e) { console.log('RUNFAIL', pg, e.message); return; } }
});
const out = []; for (const p in top) Object.entries(top[p]).sort((a, b) => b[1] - a[1]).slice(0, 6).forEach(([k]) => out.push(k));
fs.writeFileSync(process.env.OUT, JSON.stringify(out)); console.log('items', items, 'kept', out.length);
