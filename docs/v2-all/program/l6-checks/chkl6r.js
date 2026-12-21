/* Level 6 math, the ratios unit (seat L-68: g6-math ratio7, pct7, int7a, int7b): every generated item worked again from the words the boy reads.
   Stub engine copied from chkl6d.js. Run: N=300 node docs/v2-all/program/l6-checks/chkl6r.js g6-math/ratio7 (exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
let PG = '';
const N = +process.env.N || 300;
const PV0 = { xval: t => typeof t === 'number' ? t : ((a, b) => ({ '+': a + b, '−': a - b, '×': a * b, '÷': a / b, '^': Math.pow(a, b) })[t.op])(PV0.xval(t.a), PV0.xval(t.b)) };
let items = 0, bad = [], hand = {};
const strip = h => String(h).replace(/<br\s*\/?>/g, ' ').replace(/<\/?[a-zA-Z!][^>]*>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim().replace(/\? ([%/])/g, '?$1').replace(/\/ \?/g, '/?').replace(/: \?/g, ':?');
const fail = (it, msg) => { if (bad.length < 60) bad.push(PG + ': ' + msg + ' | ' + strip(it.say) + ' | ' + strip(it.show || '').slice(0, 140)); };
const near = (a, b) => Math.abs(a - b) < 1e-6;
function load() {
  const cap = { screens: null, levels: null, check: null, asked: [] }, win = { addEventListener(e, f) { f(); } };
  const XV = t => typeof t === 'number' ? t : ((a, b) => ({ '+': a + b, '−': a - b, '×': a * b, '÷': a / b, '^': Math.pow(a, b) })[t.op])(XV(t.a), XV(t.b));
  const XT = t => typeof t === 'number' ? String(t) : t.op === '^' ? XT(t.a) + '^' + XT(t.b) : (t.p ? '(' : '') + XT(t.a) + ' ' + t.op + ' ' + XT(t.b) + (t.p ? ')' : '');
  const PV = { X: (op, a, b, p) => ({ op, a, b, p }), xval: XV, xtxt: XT, rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), shuf: a => a.slice().sort(() => Math.random() - .5), pick: a => a[Math.floor(Math.random() * a.length)], show() {}, next(t, f) { if (f) f(); }, go() {}, fmt: v => String(v), fbarH: () => '', signed: v => v < 0 ? '−' + (-v) : String(v),
    ladder(sc, L) { cap.levels = L; },
    ask(sc, it, mode, done) { cap.asked.push(it); if (!done) return; if (/What went wrong/.test(it.say || '')) return done(true); if (win.__big) { win.__big = null; done(true); } },
    run(L) { cap.screens = L.screens; }, log: { product: [] }, gridDemo() {}, sceneDemo() {}, sceneGrid: () => '' };
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, its) { its.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    shuf: it => it, bigHead: () => ({}), oopsShow: (p, n, t) => '<div class="num">' + t + '</div>' };
  vm.runInNewContext(fs.readFileSync(path.join(APP, PG + '.js'), 'utf8'), { window: win, PV, G4, STAGE: { say: s => s, item() {}, speak() {}, tone() {} }, document: { querySelector: () => ({ innerHTML: '', classList: { add() {} }, insertAdjacentHTML() {} }), querySelectorAll: () => [] }, setTimeout() {}, Math, Object, Array, String, JSON, Number, Set, console });
  return cap;
}
const num = s => +String(s).replace(/[$,%]/g, '').replace(/−/g, '-');
const calc = e => { e = e.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); if (!/^[\d.()+\-*/ ]+$/.test(e)) return NaN; return Function('return (' + e + ')')(); };
const T = h => strip(h);
const key = (it, v) => { items++; if (!near(+it.n, v)) fail(it, 'key ' + it.n + ' but worked ' + v); };
function checkItem(it) {
  if (!it || it.kind === 'who') return;
  const say = T(it.say), show = T(it.show || ''); let m;
  /* ratio7 at the bakery counter: worked again from the words he reads */
  if (it.kind === 'batch') { items++;
    m = show.match(/^(\d+) eggs? makes? (\d+) rolls: one box\.$/); if (!m) return fail(it, 'recipe not read');
    const a = +m[1], b = +m[2]; if (a !== it.a || b !== it.b) fail(it, 'recipe words differ from the drawing');
    if ((m = say.match(/^We need (\d+) rolls\. How many eggs\?$/))) { const k = +m[1] / b; if (k % 1 || k < 1 || k > 6) fail(it, 'rolls not a whole number of boxes on the counter');
      if (it.ans !== k * a || !new RegExp('^' + k * a + ' eggs$').test(it.n)) fail(it, 'eggs key ' + it.n + ', worked ' + k * a); if (k - 2 < 0) fail(it, 'no wrong column'); return; }
    if ((m = say.match(/^We have (\d+) eggs\. How many rolls\?$/))) { const k = +m[1] / a; if (k % 1 || k < 1 || k > 6) fail(it, 'eggs not a whole number of boxes');
      if (it.ans !== k * b) fail(it, 'rolls key ' + it.ans + ', worked ' + k * b); return; }
    return fail(it, 'batch ask not read'); }
  if (it.kind === 'write') { items++;
    m = say.match(/^Ratio of (eggs|rolls) to (rolls|eggs|all of them)\?$/); if (!m) return fail(it, 'write ask not read');
    const V = { eggs: it.a, rolls: it.b, 'all of them': it.a + it.b }, want = V[m[1]] + ':' + V[m[2]];
    if (it.ans !== want) fail(it, 'write key ' + it.ans + ', worked ' + want);
    if (it.a === it.b) fail(it, 'eggs = rolls: two right orders'); return; }
  if (it.kind === 'price') { items++;
    m = say.match(/^A box of (\d+) rolls costs \$([\d.]+)\. Price of 1\?$/); if (!m) return fail(it, 'price ask not read');
    const u = +m[2] / +m[1]; if (!near(u, it.ans)) fail(it, 'price key ' + it.ans + ', worked ' + u);
    if (Math.abs(u / 0.25 - Math.round(u / 0.25)) > 1e-9 || u <= 0.25) fail(it, 'the price of 1 cannot be set with 25¢ steps from $0.25'); return; }
  if (it.kind === 'buy') { items++;
    const ua = it.A[1] / it.A[0], ub = it.B[1] / it.B[0], w = near(ua, ub) ? 2 : ua < ub ? 0 : 1;
    if (w !== it.ans) fail(it, 'better buy key ' + it.n + ', worked ' + ['A', 'B', 'Same'][w]);
    if (it.A[0] === it.B[0]) fail(it, 'same size boxes'); return; }
  /* scale8: the ruler on the map; the copy */
  if (it.kind === 'ruler') { items++;
    if (it.mode === 'real') { if (say !== 'How far is the shul really?' || it.ans !== it.m * it.s) fail(it, 'ruler key ' + it.ans); }
    else { m = say.match(/^The shul is (\d+) m away\. Put it on the map\.$/); if (!m) return fail(it, 'ruler ask not read'); const want = +m[1] / it.s; if (want !== it.ans || (want * 2) % 1) fail(it, 'ruler map key ' + it.ans + ', worked ' + want); }
    return; }
  if (it.kind === 'copy') { items++; let W, H;
    if (it.mode === 'side') { m = say.match(/^The copy is (\d+) wide\. Make the same shape\.$/); if (!m) return fail(it, 'copy ask not read'); const k = +m[1] / it.w; W = +m[1]; H = it.h * k; }
    else { m = say.match(/^Make a copy, every side × ([\d.]+)\.$/); if (!m) return fail(it, 'copy ask not read'); W = it.w * +m[1]; H = it.h * +m[1]; }
    if (it.ans !== W + ' by ' + H || W % 1 || H % 1) fail(it, 'copy key ' + it.ans + ', worked ' + W + ' by ' + H); return; }
  /* pct8: the price bar */
  if (it.kind === 'bar') { items++; let want;
    if ((m = say.match(/^(\d+)% of \$(\d+)\. How much is it\?$/))) want = m[1] * m[2] / 100;
    else if ((m = say.match(/^.+ costs \$(\d+)\. It is (\d+)% off\. What does it cost now\?$/))) want = m[1] - m[1] * m[2] / 100;
    else if ((m = say.match(/^.+ went from \$(\d+) to \$(\d+)\. What is the percent of change\?$/))) want = (m[2] - m[1]) / m[1] * 100;
    else return fail(it, 'bar ask not read');
    if (Math.abs(want - it.ans) > 1e-9 || want % 1) fail(it, 'bar key ' + it.ans + ', worked ' + want); return; }
  /* prop8: the price table */
  if (it.kind === 'table') { items++; let q, c, t;
    if ((m = say.match(/^(\d+) cups? of flour make (\d+) challahs\. How many cups for (\d+)\?$/))) { c = +m[1]; q = +m[2]; t = +m[3]; }
    else if ((m = say.match(/^(\d+) [a-z ]+ cost \$(\d+\.\d\d)\. How much for (one|\d+)\?$/))) { q = +m[1]; c = +m[2]; t = m[3] === 'one' ? 1 : +m[3]; }
    else return fail(it, 'table ask not read');
    const want = Math.round(c / q * t * 100) / 100; if (Math.abs(want - it.ans) > 1e-9) fail(it, 'table key ' + it.ans + ', worked ' + want);
    if (Math.abs(c / q * 100 - Math.round(c / q * 100)) > 1e-9) fail(it, 'price for one is not whole cents: ' + c + ' / ' + q); if (t === q) fail(it, 'asks for the pack itself'); return; }
  /* story8: the height board; the map grid */
  if (it.kind === 'height') { items++; const H = { 'Har Meron': 1200, 'Yerushalayim': 750, "Be'er Sheva": 260, 'the sea': 0, 'the Kinneret': -210, 'the Yam HaMelach': -430 };
    m = it.mode === 'far' ? say.match(/^(.+) and (.+)\. How far apart\?$/) : say.match(/^From (.+) to (.+)\. What is the change\?$/); if (!m) return fail(it, 'height ask not read');
    const lc = s => s[0].toLowerCase() + s.slice(1), a = H[m[1]] != null ? H[m[1]] : H[lc(m[1])], b = H[m[2]]; if (a == null || b == null) return fail(it, 'height place not known: ' + m[1] + ' / ' + m[2]);
    const want = it.mode === 'far' ? Math.abs(b - a) : b - a; if (want !== it.ans || !want) fail(it, 'height key ' + it.ans + ', worked ' + want); return; }
  if (it.kind === 'grid') { items++; const T = { 'Teverya': [1, 4], 'Tzfas': [1, 5], 'the Yarden': [1, 2], 'Haifa': [-1, 4], 'Tel Aviv': [-2, 2], 'Ashkelon': [-3, -1], "Be'er Sheva": [-1, -2], 'the Yam HaMelach': [1, -1], 'the Arava': [1, -3] };
    const sgn = v => (v < 0 ? '−' + -v : String(v)), pr = q => '(' + sgn(q[0]) + ', ' + sgn(q[1]) + ')';
    if (it.mode === 'name') { m = say.match(/^Which pair names (.+)\?$/); if (!m || !T[m[1]]) return fail(it, 'grid town not read'); if (it.ans !== pr(T[m[1]])) fail(it, 'grid key ' + it.ans + ', town at ' + pr(T[m[1]])); }
    else { m = say.match(/^Drive the bus to (\(.+\))\.$/); if (!m || m[1] !== it.ans) fail(it, 'grid put key ' + it.ans); }
    if (it.X === it.Y) fail(it, 'pair turned round is the same point'); return; }
  /* ineq8: bags on both sides; the answer line */
  if (it.kind === 'bags2') { items++; m = say.match(/^Solve (\d*)n(?: \+ (\d+))? = (\d*)n \+ (\d+)\. Get n alone\.$/); if (!m) return fail(it, 'bags2 ask not read');
    const A = m[1] === '' ? 1 : +m[1], b = +(m[2] || 0), C = m[3] === '' ? 1 : +m[3], d = +m[4], n = (d - b) / (A - C);
    if (A <= C || n !== it.ans || n % 1 || n <= 0) fail(it, 'bags2 key ' + it.ans + ', worked ' + n); return; }
  if (it.kind === 'stretch') { items++; m = say.match(/^Solve (−?\d*)n(?: ([+−]) (\d+))? ([<>≤≥]) (−?\d+)\. Show every answer\.$/); if (!m) return fail(it, 'stretch ask not read');
    const num = function (s) { return +String(s).replace('−', '-'); }, A = m[1] === '' ? 1 : m[1] === '−' ? -1 : num(m[1]), b = m[2] ? (m[2] === '+' ? 1 : -1) * +m[3] : 0, c = num(m[5]);
    const k = (c - b) / A, FL = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }, sol = A < 0 ? FL[m[4]] : m[4], want = 'n ' + sol + ' ' + (k < 0 ? '−' + -k : k);
    if (k % 1 || it.ans !== want) fail(it, 'stretch key ' + it.ans + ', worked ' + want);
    const T = { '<': (x, y) => x < y, '>': (x, y) => x > y, '≤': (x, y) => x <= y, '≥': (x, y) => x >= y };   /* test by value on both sides of k */
    if (!T[m[4]](A * (k + (/>|≥/.test(sol) ? 1 : -1)) + b, c) || T[m[4]](A * (k + (/>|≥/.test(sol) ? -1 : 1)) + b, c)) fail(it, 'stretch direction wrong ' + it.ans);
    return; }
  /* eq8: two steps on the table */
  if (it.kind === 'sides2') { items++; m = say.match(/^Solve (\d+)n ([+−]) (\d+) = (\d+)\. Get one box alone\.$/); if (!m) return fail(it, 'sides2 ask not read');
    const n = ((m[2] === '+' ? +m[4] - +m[3] : +m[4] + +m[3])) / +m[1]; if (n !== it.ans || n % 1 || n <= 0) fail(it, 'sides2 key ' + it.ans + ', worked ' + n); return; }
  /* simp8: pack the bags; two piles */
  if (it.kind === 'bags' && it.s) { items++; m = say.match(/^Pack (\d+)\(n \+ (\d+)\)\. Then count the apples\.$/); if (!m) return fail(it, 'bags ask not read');
    if (it.ans !== +m[1] * +m[2] || it.n !== m[1] + 'n + ' + (+m[1] * +m[2])) fail(it, 'bags key ' + it.n); return; }
  if (it.kind === 'sort' && it.p) { items++; m = say.match(/^Simplify (\d+)n \+ (\d+) \+ (\d*)n \+ (\d+)\. Make two piles\.$/); if (!m) return fail(it, 'sort ask not read');
    const k = +m[1] + (m[3] ? +m[3] : 1), c = +m[2] + +m[4]; if (it.ans !== k + ',' + c) fail(it, 'sort key ' + it.ans + ', worked ' + k + ',' + c); return; }
  /* rat8b: the water post (tenths of a meter) */
  if (it.kind === 'hops' && it.y) { items++; const want = it.ago ? -it.y * it.d : it.y * it.d; if (want !== it.ans) fail(it, 'hops key ' + it.ans + ', worked ' + want);
    m = say.match(/^The water (drops|rises) ([\d.]+) m each year\. (?:Where was it (\d+) years ago|Where will it be in (\d+) years)\?$/); if (!m) return fail(it, 'water ask not read');
    const d = (m[1] === 'drops' ? -1 : 1) * Math.round(+m[2] * 10), y = +(m[3] || m[4]); if (d !== it.d || y !== it.y || !!m[3] !== it.ago) fail(it, 'words do not match the numbers');
    if (Math.abs(want) > 30) fail(it, 'off the post'); return; }
  if (it.kind === 'share' && it.y) { items++; m = say.match(/^In (\d+) years the water (dropped|rose) ([\d.]+) m\. How much each year\?$/); if (!m) return fail(it, 'share ask not read');
    const c = (m[2] === 'dropped' ? -1 : 1) * Math.round(+m[3] * 10), d = c / +m[1]; if (d !== it.ans) fail(it, 'share key ' + it.ans + ', worked ' + d); return; }
  /* rat8a: drive the bus; climb from low to high */
  if (it.kind === 'trip' && it.type) { items++; const dv = x => +String(x).replace(/−/g, '-').replace(/[()]/g, '');
    m = say.match(/^Find (\S+) ([+−]) (\(?−?[\d.]+\)?)\. Drive the bus\.$/); if (!m) return fail(it, 'trip ask not read');
    const w = Math.round((m[2] === '+' ? dv(m[1]) + dv(m[3]) : dv(m[1]) - dv(m[3])) * 10); if (w !== it.ans) fail(it, 'trip key ' + it.ans + ', worked ' + w);
    if (w < -10 || w > 10) fail(it, 'off the line'); return; }
  if (it.kind === 'far' && it.hi) { items++; const d = it.hi[1] - it.lo[1]; if (d <= 0 || d !== it.ans) fail(it, 'far key ' + it.ans + ', worked ' + d); return; }
  /* frac7: a part of a part; how many fit */
  if (it.kind === 'part' && it.p) { items++; m = say.match(/^Find (\d+)\/(\d+) of (\d+)\/(\d+)\.$/); if (!m) return fail(it, 'part ask not read');
    const top = +m[1] * +m[3], bot = +m[2] * +m[4]; if (it.ans !== top || it.n !== top + '/' + bot) fail(it, 'part key ' + it.n + ', worked ' + top + '/' + bot);
    if (+m[1] >= +m[2] || +m[3] >= +m[4]) fail(it, 'not a proper fraction'); return; }
  if (it.kind === 'fit' && it.D) { items++; m = say.match(/^How many (\d+)\/(\d+)s fit in (?:(\d+) )?(?:(\d+)\/(\d+)|(\d+))\?$/); if (!m) return fail(it, 'fit ask not read');
    const q = +m[1] / +m[2], p = m[6] ? +m[6] : (m[3] ? +m[3] : 0) + +m[4] / +m[5], N = p / q;
    if (Math.abs(N - Math.round(N)) > 1e-9 || Math.round(N) !== it.ans) fail(it, 'fit key ' + it.ans + ', worked ' + N); return; }
  /* stat7: the mishnayos chart */
  if (it.kind === 'chart') { items++; const a = it.a, srt2 = a.slice().sort((x, y) => x - y), tot = a.reduce((p, v) => p + v, 0), hi = Math.max(...a), lo = Math.min(...a);
    if (it.mode === 'even') { if (it.ans !== tot / a.length) fail(it, 'mean key ' + it.ans + ', worked ' + tot / a.length); if (new Set(a).size < 2) fail(it, 'already even'); return; }
    if (it.mode === 'order') { if (a.length % 2 === 0) fail(it, 'even count'); const md = srt2[(a.length - 1) / 2]; if (it.ans !== md) fail(it, 'median key ' + it.ans + ', worked ' + md);
      if (new Set(a).size !== a.length) fail(it, 'two columns the same'); if (a[(a.length - 1) / 2] === md) fail(it, 'middle already in place'); return; }
    if (it.mode === 'most') { const c = {}; a.forEach(v => c[v] = (c[v] || 0) + 1); const tp = Math.max(...Object.values(c)), ms = Object.keys(c).filter(k => c[k] === tp);
      if (ms.length !== 1 || tp < 2) fail(it, 'mode not single'); if (it.ans !== +ms[0]) fail(it, 'mode key ' + it.ans + ', worked ' + ms[0]); return; }
    if (it.mode === 'far') { if (it.ans !== hi - lo) fail(it, 'range key ' + it.ans + ', worked ' + (hi - lo)); if (a.filter(v => v === hi).length > 1 || a.filter(v => v === lo).length > 1) fail(it, 'two tallest or shortest'); return; }
    if (it.mode === 'out') { const rest = a.slice(); rest.splice(rest.indexOf(it.ans), 1); const rh = Math.max(...rest), rl = Math.min(...rest), d = rh - rl;
      if (a.filter(v => v === it.ans).length > 1) fail(it, 'outlier twice'); if (!(it.ans >= rh + 3 * d || it.ans <= rl - 3 * d) || d < 1) fail(it, 'outlier not far: ' + it.ans + ' vs ' + rl + '-' + rh); return; }
    return fail(it, 'chart mode ' + it.mode); }
  /* area7: the wood piece: which lengths, and its area */
  if (it.kind === 'cut' && it.g) { items++; const g = it.g;
    m = say.match(/^Find the area of the (parallelogram|triangle|trapezoid)\.$/); if (!m) return fail(it, 'cut ask not read');
    const A = m[1] === 'parallelogram' ? g.b * g.h : m[1] === 'triangle' ? g.b * g.h / 2 : (g.a + g.b) * g.h / 2;
    if (it.ans !== A) fail(it, 'area key ' + it.ans + ', worked ' + A);
    if (A % 1) fail(it, 'area not whole: ' + A);
    const off = m[1] === 'trapezoid' ? g.b - g.a : g.o; if (Math.abs(off * off + g.h * g.h - g.s * g.s) > 1e-9) fail(it, 'slant side ' + g.s + ' does not fit ' + off + ' and ' + g.h);
    if (g.s === g.h) fail(it, 'slant equals height'); if (m[1] === 'triangle' && !(g.o < g.b)) fail(it, 'apex outside the base'); return; }
  /* eq7: two sides, do the same to both until one box is alone */
  if (it.kind === 'sides') { items++; const sv = x => +String(x).replace(/−/g, '-');
    m = say.match(/^Solve (?:n ([+−]) (\d+)|(\d+)n) = (\d+)\. Get one box alone\.$/); if (!m) return fail(it, 'sides ask not read');
    const N = +m[4], n = m[3] ? N / +m[3] : m[1] === '+' ? N - +m[2] : N + +m[2];
    if (it.ans !== n || it.n !== 'n = ' + n) fail(it, 'sides key ' + it.ans + ', worked ' + n);
    if (!(n > 0) || n % 1) fail(it, 'n not a whole number of donuts: ' + n); return; }
  /* expr7: pack the words, open the boxes, the square tray */
  if (it.kind === 'pack') { items++; const v = it.v; let m2, w = null;
    if ((m2 = say.match(/^Pack it: "(\d+) more than ([nkmp])"$/))) w = [1, +m2[1], 0];
    else if ((m2 = say.match(/^Pack it: "(\d+) less than ([nkmp])"$/))) w = [1, 0, +m2[1]];
    else if ((m2 = say.match(/^Pack it: "(\d+) times ([nkmp])"$/))) w = [+m2[1], 0, 0];
    else if ((m2 = say.match(/^Pack it: "(\d+) times ([nkmp]), and (\d+) more"$/))) w = [+m2[1], +m2[3], 0];
    if (!w) return fail(it, 'pack words not read'); if (m2[2] !== v) fail(it, 'letter differs');
    if (it.ans !== w.join(',')) fail(it, 'pack key ' + it.ans + ', worked ' + w);
    const e = (w[0] > 1 ? w[0] + v : v) + (w[1] ? ' + ' + w[1] : '') + (w[2] ? ' − ' + w[2] : ''); if (it.n !== e) fail(it, 'expression ' + it.n + ', worked ' + e); return; }
  if (it.kind === 'open') { items++; const m2 = say.match(/^n = (\d+)\. How many is (.*)\?$/); if (!m2) return fail(it, 'open ask not read');
    const n = +m2[1], e = m2[2].replace(/(\d)n/g, '$1*' + n).replace(/n/g, String(n)).replace(/−/g, '-'), v = Function('return ' + e)();
    if (+it.n !== v) fail(it, 'open key ' + it.n + ', worked ' + v); if (v < 1) fail(it, 'not a count'); return; }
  if (it.kind === 'square') { items++; const m2 = say.match(/holds (\d+) donuts/); const r = Math.sqrt(+m2[1]); if (r % 1 || +it.n !== r || r > 10) fail(it, 'square key'); return; }
  if (it.kind === 'pad' && (m = show.match(/^(?:side × side = |√)(\d+) = \?$/))) return key(it, Math.sqrt(+m[1]));
  if (it.kind === 'pad' && (m = show.match(/^(\d+) 2 = \?$/))) return key(it, m[1] * m[1]);
  /* exp7: powers built from cubes; a donut order packed; the expression player's key is the value of its tree */
  if (it.kind === 'power') { items++; if (+it.n !== Math.pow(it.b, it.e)) fail(it, 'power key'); if (Math.pow(it.b, it.e) > 81 || it.e > 4) fail(it, 'too many cubes'); return; }
  if (it.kind === 'order') { items++; const c = it.sq ? it.c * it.c : it.c, v = it.form === 3 ? (it.a + it.b) * it.c : it.a + it.b * c;
    if (+it.n !== v) fail(it, 'order key ' + it.n + ', worked ' + v); const w = it.form === 3 ? [0, it.a + it.b] : [it.a, it.b];
    if (it.ans !== w.join(',')) fail(it, 'packing key'); if (w[1] > 6 || w[0] > 18) fail(it, 'more than the counter holds');
    const txt = say.replace(/^Pack this order: /, '').replace(/\^/g, '**'); let e; try { e = Function('return (' + txt.replace(/×/g, '*').replace(/−/g, '-') + ')')(); } catch (x) { e = NaN; }
    if (e !== v) fail(it, 'sign reads ' + txt + ' = ' + e + ', key ' + v); return; }
  if (it.kind === 'expr' && it.t) { return key(it, PV0.xval(it.t)); }
  if (it.kind === 'pad' && (m = show.match(/^10 (\d) = \?$/))) return key(it, Math.pow(10, +m[1]));
  if (it.kind === 'hops') { items++; const sv = x => +String(x).replace(/−/g, '-');
    let m2 = say.match(/^It (drops|rises) (\d+)° each hour\. It is 0° now\. What was it (\d+) hours ago\?$/), ago = true;
    if (!m2) { m2 = say.match(/^It is 0°\. It (drops|rises) (\d+)° each hour\. What is it in (\d+) hours\?$/); ago = false; }
    if (!m2) return fail(it, 'hops ask not read');
    const d = (m2[1] === 'drops' ? -1 : 1) * m2[2], h = +m2[3], want = (ago ? -h : h) * d;
    if (want !== it.want) fail(it, 'hops key ' + it.want + ', worked ' + want); if (Math.abs(want) > 30) fail(it, 'off the thermometer'); return; }
  if (it.kind === 'share') { items++;
    const m2 = say.match(/^It got (\d+)° (colder|warmer) in (\d+) hours\. The same each hour\. How much each hour\?$/); if (!m2) return fail(it, 'share ask not read');
    const want = (m2[2] === 'colder' ? -1 : 1) * m2[1] / m2[3]; if (want % 1) fail(it, 'not a whole change'); if (want !== it.want) fail(it, 'share key ' + it.want + ', worked ' + want); return; }
  if (it.kind === 'pick' && /^Is the answer positive, negative or zero\?$/.test(say)) { items++; const sv = x => +String(x).replace(/−/g, '-');
    const m2 = show.match(/^(−?[\d.]+) ([×÷]) \(?(−?[\d.]+)\)?$/), v = m2[2] === '×' ? sv(m2[1]) * sv(m2[3]) : sv(m2[1]) / sv(m2[3]);
    const r = v === 0 ? 'Zero' : v > 0 ? 'Positive' : 'Negative'; if (it.opts[it.right].toLowerCase() !== r.toLowerCase()) fail(it, 'sign key ' + it.opts[it.right] + ', worked ' + r); return; }
  if (it.kind === 'pad' && /^Follow the pattern/.test(say)) { const sv = x => +String(x).replace(/−/g, '-');
    const m2 = show.match(/(−?\d+) × \(?(−?\d+)\)? = \?/); return key(it, sv(m2[1]) * sv(m2[2])); }
  /* int7a / int7b on the thermometer: the temperature he sets, worked again from the words */
  { const sv = x => +String(x).replace(/−/g, '-'), N = '(−?[\\d.]+)';
  if (it.kind === 'set') { items++; let want = null;
    if ((m = say.match(new RegExp('^It is ' + N + '°\\. It (warms up|drops) (\\d+)°\\.$')))) { want = sv(m[1]) + (m[2] === 'drops' ? -m[3] : +m[3]); if (sv(m[1]) !== it.a) fail(it, 'start differs'); }
    else if ((m = show.match(new RegExp('^' + N + ' \\+ \\(?' + N + '\\)? = \\?$')))) { want = sv(m[1]) + sv(m[2]); if (sv(m[1]) !== it.a) fail(it, 'start differs'); }
    else if ((m = show.match(new RegExp('^' + N + ' − \\(?' + N + '\\)? = \\?$')))) { want = sv(m[1]) - sv(m[2]); if (sv(m[1]) !== it.a) fail(it, 'start differs'); }
    else if (it.set7b) want = it.set7b(say, show);
    if (want === null) return fail(it, 'set ask not read');
    if (want !== it.want) fail(it, 'temperature key ' + it.want + ', worked ' + want);
    if (want < (it.lo != null ? it.lo : -10) || want > (it.hi != null ? it.hi : 10)) fail(it, 'off the thermometer'); return; }
  if (it.kind === 'cold') { items++; const t = it.temps, want = it.warm ? Math.max(...t) : Math.min(...t);
    if (new Set(t).size !== 3) fail(it, 'two days the same'); if (t[it.ans] !== want) fail(it, 'day key wrong');
    if (!/^Which day was (warmest|coldest)\?$/.test(say) || (RegExp.$1 === 'warmest') !== !!it.warm) fail(it, 'ask differs'); return; }
  if (it.kind === 'pad') {
    if ((m = show.match(new RegExp('^Night: ' + N + '°\\. Noon: ' + N + '°\\.$')))) return key(it, sv(m[2]) - sv(m[1]));
    if ((m = show.match(new RegExp('^' + N + ' ([+−]) \\(?' + N + '\\)? = \\?$')))) return key(it, m[2] === '+' ? sv(m[1]) + sv(m[3]) : sv(m[1]) - sv(m[3]));
    if ((m = show.match(/^GCF of (\d+) and (\d+) = \?$/))) { const g = (a, b) => b ? g(b, a % b) : a; return key(it, g(+m[1], +m[2])); }
    if ((m = show.match(/^([\d,]+) − ([\d,]+) = \?$/))) return key(it, num(m[1]) - num(m[2]));
  }
  if (it.kind === 'pick' && /^Which addition is the same\?$/.test(say)) { items++;
    m = show.match(new RegExp('^' + N + ' − \\(?' + N + '\\)?$')); const v = sv(m[1]) - sv(m[2]);
    const tr = it.opts.map(o => { const q = o.match(new RegExp('^' + N + ' \\+ \\(?' + N + '\\)?$')); return q && Math.abs(sv(q[1]) + sv(q[2]) - v) < 1e-9 && sv(q[1]) === sv(m[1]); });
    if (tr.filter(Boolean).length !== 1 || !tr[it.right]) fail(it, 'same: right choices ' + tr); return; } }
  /* pct7 on the honey cake: the pieces he must tap, and the price, from the words */
  if (it.kind === 'part' || it.kind === 'off') { items++;
    m = it.kind === 'part' ? say.match(/^Find (\d+)% of \$(\d+)\.$/) : say.match(/^The cake costs \$(\d+)\. Today: (\d+)% off\.$/); if (!m) return fail(it, 'percent ask not read');
    const p = it.kind === 'part' ? +m[1] : +m[2], P = it.kind === 'part' ? +m[2] : +m[1], k = p * it.parts / 100;
    if (k % 1 || k < 1 || k >= it.parts) fail(it, p + '% is not a whole number of ' + it.parts + ' pieces');
    if (it.ans !== k) fail(it, 'pieces key ' + it.ans + ', worked ' + k);
    if (it.kind === 'part' && !/^Tap (\d+)%\.$/.test(show.replace(/^The cake is cut in \d+ equal pieces\. /, ''))) fail(it, 'show not read');
    if (it.kind === 'part' && +show.match(/cut in (\d+)/)[1] !== it.parts) fail(it, 'pieces in the words differ from the cake');
    const part = P * p / 100, want = it.kind === 'part' ? part : P - part; if (!near(num(it.n), Math.round(want * 100) / 100)) fail(it, 'price key ' + it.n + ', worked ' + want); return; }
  if (it.kind === 'least') { items++;
    const f = it.cakes.map(c => c.P * (100 - c.p) / 100), lo = Math.min(...f);
    if (f.filter(v => v - lo < 1).length !== 1) fail(it, 'two cakes within $1 of the least'); if (f[it.ans] !== lo) fail(it, 'least key ' + it.n); return; }
  if (it.kind === 'pad') {
    if ((m = say.match(/^Find (\d+)% of (\d+)\.$/))) return key(it, m[1] * m[2] / 100);
    if ((m = show.match(/costs \$([\d.]+)\. The tax is 6%\./))) return key(it, Math.round(m[1] * 106) / 100);
    if ((m = show.match(/earned \$(\d+) shoveling snow\. He gives 10% as maaser\./))) return key(it, /keep/.test(say) ? m[1] * 0.9 : m[1] / 10);
    if ((m = show.match(/^(\d+)\/(\d+) = \?%$/))) return key(it, m[1] / m[2] * 100);
    if ((m = show.match(/^(\d+)% = \?$/))) return key(it, m[1] / 100);
  }
  if (it.kind === 'pad') {
    if ((m = show.match(/On the map, 1 cm stands for (\d+) miles\. Two towns are (\d+) cm apart on the map\./))) return key(it, m[1] * m[2]);
    if ((m = show.match(/On the map, 1 cm stands for (\d+) miles\. Two towns are (\d+) miles apart\./))) return key(it, m[2] / m[1]);
    if ((m = show.match(/100 amos long and 50 amos wide\. Draw it with 1 cm for (\d+) amos\./))) return key(it, (/wide/.test(say) ? 50 : 100) / m[1]);
    if ((m = say.match(/Rule: times (\d+)\. Find y\./)) && (m = [m[1], show.match(/x = (\d+)/)[1]])) return key(it, m[0] * m[1]);
    if ((m = show.match(/(?:A diver goes down|The water rises) ([\d.]+) m each (?:minute|day)\. (?:He goes|It rises) for (\d+) (?:minutes|days)\./))) return key(it, Math.round((/diver/.test(show) ? -1 : 1) * m[1] * m[2] * 10) / 10);   /* story8 */
    if ((m = show.match(/At night it is (−?[\d.]+)°\. By (?:noon|morning) it is ([\d.]+)° (warmer|colder)\./))) return key(it, Math.round((+m[1].replace('−', '-') + (m[3] === 'warmer' ? 1 : -1) * +m[2]) * 10) / 10);   /* story8 */
    if ((m = show.match(/^(.*) = \?$/))) return key(it, calc(m[1]));
  }
  hand[say] = (hand[say] || 0) + 1;
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g6-math/ratio7', 'g6-math/pct7', 'g6-math/int7a', 'g6-math/int7b', 'g6-math/exp7', 'g6-math/expr7'];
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
