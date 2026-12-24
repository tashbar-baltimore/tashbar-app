/* Level 6 math batch 3 (MATH-L6-C: g6-math ratio7, fdp7, pct7, stat7, area7): every generated item worked again from what the boy SEES
   (seat 2L, PROMPT-V6 section 4, MISTAKES 86). Same stub engine as chkcg6.js; the big moment is played to its end (each step answered right).
   Two-right test: for every pick, the choices are worked one by one and exactly one may be right, the marked one.
   Run: node docs/v2-all/program/l6-checks/chkl6c.js [g6-math/ratio7 ...]   (N=300 by default; exit 1 on any bad) */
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
function checkItem(it) {
  items++;
  const show = strip(it.show || ''), say = strip(it.say || ''); let m;
  if (it.kind === 'who') { hand['who: ' + say.slice(0, 40)] = 1; return; }
  if (it.kind === 'pick' && new Set(it.opts).size < 3) fail(it, 'pick with fewer than 3 different choices');
  if (it.kind === 'pad' && String(it.n).replace('.', '').replace('-', '').length > it.max) fail(it, 'answer longer than the keypad');
  if (it.kind === 'pad' && it.n < 0 && !it.neg) fail(it, 'below zero with no minus key');
  if (it.kind === 'pad' && it.n % 1 && !it.dec) fail(it, 'decimal answer with no point key');
  const key = v => { if (it.kind !== 'pad' || !near(it.n, v)) fail(it, 'key ' + it.n + ' want ' + v); };
  /* ratio7 ---------------------------------------------------------------------------------- */
  if ((m = show.match(/^(\d+) hamantaschen (\d+) cookies$/))) {
    const a = +m[1], b = +m[2], tri = (it.show.match(/<polygon/g) || []).length, cir = (it.show.match(/r="13"/g) || []).length;
    if (tri !== a || cir !== b) fail(it, 'tray drawing ' + tri + '/' + cir + ' does not match ' + a + '/' + b);
    const v = { hamantaschen: a, cookies: b }, mm = say.match(/^Ratio of (hamantaschen|cookies) to (hamantaschen|cookies|all of them)\?$/);
    if (!mm) return fail(it, 'tray ask not read');
    const want = v[mm[1]] / (mm[2] === 'all of them' ? a + b : v[mm[2]]);
    return one(it, it.opts.map(o => near(rat(o), want) && String(o).split(':')[0] == v[mm[1]]), 'ratio order');
  }
  if ((m = say.match(/^Which ratio is equal to (\d+):(\d+)\?$/))) return one(it, it.opts.map(o => near(rat(o), m[1] / m[2])), 'equal ratio');
  if (/<table/.test(it.show || '') && /missing number/.test(say)) {
    const R = rows(it.show); if (R.length !== 2) return fail(it, 'table rows ' + R.length);
    const top = R[0].slice(1), bot = R[1].slice(1); let q = -1, row = -1;
    top.forEach((c, i) => { if (c === '?') q = i, row = 0; }); bot.forEach((c, i) => { if (c === '?') q = i, row = 1; });
    if (q < 0) return fail(it, 'table with no ?');
    const r0 = +top[0] / +bot[0];
    top.forEach((c, i) => { if (i !== q && !near(+c / +bot[i], r0)) fail(it, 'table column ' + i + ' not the same ratio'); });
    return key(row ? +top[q] / r0 : +bot[q] * r0);
  }
  if (say === 'What does 1 cost?' && (m = show.match(/^(?:A box of )?(\d+)(?: \w+)?(?: for|:) \$([\d.]+)$/) || show.match(/A box of (\d+): \$([\d.]+)$/))) return key(+m[2] / +m[1]);
  if (say === 'How many miles in 1 hour?' && (m = show.match(/^(\d+) miles in (\d+) hours$/))) return key(m[1] / m[2]);
  if ((m = show.match(/^Store A: (\d+) cans for \$([\d.]+)\. Store B: (\d+) cans for \$([\d.]+)\.$/))) {
    const u1 = m[2] / m[1], u2 = m[4] / m[3];
    return one(it, it.opts.map(o => o === 'Store A' ? u1 < u2 - 1e-9 : o === 'Store B' ? u2 < u1 - 1e-9 : o === 'They cost the same' ? near(u1, u2) : (fail(it, 'unknown choice ' + o), false)), 'better buy');
  }
  if ((m = show.match(/1 cm stands for (\d+) miles\. Two towns are (\d+) (cm|miles) apart/))) {
    if (m[3] === 'cm' && /really/.test(say)) return key(m[1] * m[2]);
    if (m[3] === 'miles' && /on the map/.test(say)) return key(m[2] / m[1]);
    return fail(it, 'scale ask not read');
  }
  if ((m = show.match(/courtyard was 100 amos long and 50 amos wide\. Draw it with 1 cm for (\d+) amos\./))) return key((/wide/.test(say) ? 50 : 100) / m[1]);
  /* a rate written 'a cups → b things' with 'for N' asked */
  if ((m = show.match(/^(\d+) cups → (\d+) \w+$/)) && (m.q = say.match(/for (\d+)\?$/))) { const want = m[1] * m.q[1] / m[2];
    if (it.kind === 'pick') return one(it, it.opts.map(o => near(num(o.split(' ')[0]), want)), 'scale up'); return key(want); }
  /* Zaidy's recipe card */
  if ((m = show.match(/recipe: (\d+) cups of flour and (\d+) eggs make (\d+) hamantaschen\./))) { const f = +m[1], e = +m[2], h = +m[3]; let q;
    if (/ratio of flour to eggs/.test(say)) return one(it, it.opts.map(o => near(rat(o), f / e) && o.split(':')[0] == f), 'recipe ratio');
    if ((q = say.match(/eggs for (\d+) hamantaschen/))) return key(e * q[1] / h);
    if ((q = say.match(/flour for (\d+) hamantaschen/))) return key(f * q[1] / h);
    if (/hamantaschen from 1 cup/.test(say)) return key(h / f);
    if ((q = show.match(/A box of (\d+)(?: \w+)?: \$([\d.]+)/)) && /what does 1 (?:\w+ )?cost/.test(say)) return key(q[2] / q[1]);
    return fail(it, 'recipe step not read');
  }
  /* fdp7 ------------------------------------------------------------------------------------ */
  const val = o => { o = String(o).replace(/^[A-Za-z]+: /, ''); let q; if ((q = o.match(/^(\d+)\/(\d+)$/))) return 100 * q[1] / q[2]; if ((q = o.match(/^([\d.]+)%$/))) return +q[1]; if (/^\d*\.\d+$/.test(o)) return 100 * o; return NaN; };
  if (/^What (percent|decimal) is shaded\?$/.test(say)) { const p = (it.show.match(/fill="#e8a33a"/g) || []).length; if (!new RegExp(', ' + p + ' shaded').test(it.show)) fail(it, 'grid label');
    return key(/percent/.test(say) ? p : p / 100); }
  if ((m = show.match(/^(\d+)\/(\d+) = \?%$/))) return key(100 * m[1] / m[2]);
  if ((m = show.match(/^(\d*\.\d+) = \?%$/))) return key(Math.round(m[1] * 1e6) / 1e4);
  if ((m = show.match(/^(\d+)% = \?$/))) return key(m[1] / 100);
  if ((m = show.match(/^(\d+)% = \?\/(\d+)$/))) { const t = m[1] * m[2] / 100; if (t % 1 || gcd(t, +m[2]) !== 1) fail(it, 'not one simplest top'); return key(t); }
  if ((m = show.match(/^(\d+)% = (\d+)\/\?$/))) { const b = 100 * m[2] / m[1]; if (b % 1 || gcd(+m[2], b) !== 1) fail(it, 'not one simplest bottom'); return key(b); }
  if ((m = show.match(/^(\d+)\/(\d+) = \?\/100$/))) return key(100 * m[1] / m[2]);
  if ((m = show.match(/^(\d+)\/(\d+) = \?$/))) return key(m[1] / m[2]);
  if (say === 'Which percent is equal?' && (m = show.match(/^(\d*\.\d+)$/))) return one(it, it.opts.map(o => near(val(o), 100 * m[1])), 'equal percent');
  if (/^(Which is the (biggest|smallest)\?|Who gave the biggest part\?|Step 5: who gave the biggest part\?)$/.test(say)) {
    const vs = show.split(' ').map(val); if (vs.some(isNaN)) return fail(it, 'values not read'); const want = /smallest/.test(say) ? Math.min(...vs) : Math.max(...vs);
    if (vs.filter(v => near(v, want)).length !== 1) fail(it, 'two the same at the top');
    it.opts.forEach(o => { if (!vs.some(v => near(v, val(o)))) fail(it, 'choice not on the screen ' + o); });
    return one(it, it.opts.map(o => near(val(o), want)), 'order');
  }
  if ((m = show.match(/^(?:Maaser is (1)\/(10) of the money you earn|Chazal say: give at most (1)\/(5) of your money to tzedakah)\.$/))) { const t = +(m[1] || m[3]), b = +(m[2] || m[4]);
    return key(/percent/.test(say) ? 100 * t / b : t / b); }
  if ((m = show.match(/^(\d+)n = (\d+)$/))) return key(m[2] / m[1]);
  /* pct7 ------------------------------------------------------------------------------------ */
  if ((m = say.match(/^Find (\d+)% of (\d+)\.$/))) { const p = +m[1], N = +m[2];
    if (/<svg/.test(it.show || '')) { const k = (it.show.match(/fill="#e8a33a"/g) || []).length, lab = [...it.show.matchAll(/>([\d.]+)<\/text>/g)].map(x => +x[1]);
      if (k * 10 !== p) fail(it, 'bar shades ' + k + ' blocks for ' + p + '%'); if (lab.length !== 10 || lab.some(v => !near(v, N / 10))) fail(it, 'bar block labels'); if (!new RegExp('100% = ' + N + '<').test(it.show)) fail(it, 'bar end label'); }
    return key(N * p / 100); }
  if ((m = show.match(/\$([\d.]+)(?:\. Today:|\. It is|,) (\d+)% off\.?$/))) { const want = m[1] * (100 - m[2]) / 100;
    if (it.kind === 'pick') return one(it, it.opts.map(o => near(num(o), want)), 'sale'); return key(want); }
  if ((m = show.match(/cost \$([\d.]+)\. The tax is (\d+)%\.$/))) return key(m[1] * (100 + +m[2]) / 100);
  if (/^(Step 5: w|W)hich esrog costs the least\?$/.test(say)) { const L = [...show.matchAll(/Esrog ([ABC]): \$([\d.]+), (?:(\d+)% off|no sale)/g)].map(x => [x[1], x[2] * (100 - (+x[3] || 0)) / 100]);
    if (L.length !== 3) return fail(it, 'esrogim not read'); const lo = Math.min(...L.map(x => x[1]));
    return one(it, it.opts.map(o => L.some(x => 'Esrog ' + x[0] === o && near(x[1], lo))), 'least'); }
  if ((m = show.match(/^Dovi earned \$(\d+) shoveling snow\. He gives 10% as maaser\.$/))) return key(/keep/.test(say) ? m[1] * 0.9 : m[1] / 10);
  if ((m = show.match(/^(\d+):(\d+) = (\d+):\?$/))) return key(m[2] * m[3] / m[1]);
  if ((m = show.match(/^n − (\d+) = (\d+)$/))) return key(+m[1] + +m[2]);
  /* stat7 ------------------------------------------------------------------------------------ */
  const srt = a => a.slice().sort((x, y) => x - y), md = a => { const s2 = srt(a), n = s2.length; return n % 2 ? s2[(n - 1) / 2] : (s2[n / 2 - 1] + s2[n / 2]) / 2; }, sm = a => a.reduce((x, y) => x + y, 0);
  if ((m = show.match(/Mishnayos learned: ([\d, ]+)\.$/)) || (/^Even them out/.test(say) && (m = [0, show.split(' ').join(', ')]))) { const a = m[1].split(', ').map(Number);
    if (/mean|Even them out/.test(say)) { const want = sm(a) / a.length; if (it.kind === 'pick') return one(it, it.opts.map(o => near(+o, want)), 'mean'); return key(want); }
    if (/median/i.test(say)) return key(md(a));
    if (/range/.test(say)) return key(Math.max(...a) - Math.min(...a));
    if (/mode/.test(say)) { const c = {}; a.forEach(v => c[v] = (c[v] || 0) + 1); const top = Math.max(...Object.values(c)), ms = Object.keys(c).filter(k => c[k] === top);
      if (top < 2 || ms.length !== 1) fail(it, 'no single mode'); return key(+ms[0]); }
    if (/outlier/.test(say)) { const isOut = o => { const i = a.indexOf(o); if (i < 0) return false; const rest = a.filter((v, j) => j !== i), sp = Math.max(...rest) - Math.min(...rest), d = Math.min(...rest.map(v => Math.abs(v - o))); return d > 2 * sp; };
      it.opts.forEach(o => { if (!a.includes(+o)) fail(it, 'choice not in the list ' + o); }); return one(it, it.opts.map(o => isOut(+o)), 'outlier'); }
    return fail(it, 'list ask not read');
  }
  if ((m = show.match(/^4 boys have a mean of (\d+)\. Three learned ([\d, ]+)\.$/))) return key(4 * m[1] - sm(m[2].split(', ').map(Number)));
  if (/<svg[^>]*box plot/.test(it.show || '')) { const X = t => (t - 10) / 15, h = it.show;
    const rc = h.match(/<rect x="([\d.]+)" y="14" width="([\d.]+)"/), red = h.match(/<line x1="([\d.]+)" y1="14" x2="[\d.]+" y2="50" stroke="#e0452b"/), ends = [...h.matchAll(/<line x1="([\d.]+)" y1="22" x2="[\d.]+" y2="42"/g)].map(x => X(+x[1]));
    const labs = [...h.matchAll(/<text x="([\d.]+)"[^>]*>(\d+)<\/text>/g)]; labs.forEach(l => { if (!near(X(+l[1]), +l[2])) fail(it, 'tick label off'); }); if (labs.length !== 11) fail(it, 'tick labels ' + labs.length);
    if (!rc || !red || ends.length !== 2) return fail(it, 'box plot not read');
    const q1 = X(+rc[1]), q3 = X(+rc[1] + +rc[2]), mdn = X(+red[1]); if (!(ends[0] < q1 && q1 < mdn && mdn < q3 && q3 < ends[1])) fail(it, 'box plot out of order');
    if (/median/.test(say)) return key(mdn); if (/range/.test(say)) return key(ends[1] - ends[0]); if (/long is the box/.test(say)) return key(q3 - q1); return fail(it, 'box ask not read'); }
  if ((m = show.match(/^Pesukim in each parsha: (.+)\.$/))) { const F = { Bereishis: 146, Noach: 153, 'Lech Lecha': 126, Vayeira: 147, 'Chayei Sarah': 105, Toldos: 106, Vayeitzei: 148, Vayishlach: 153, Vayeishev: 112, Mikeitz: 146, Vayigash: 106, Vayechi: 85 };
    if (sm(Object.values(F)) !== 1533) fail(it, 'fact table');
    const a = m[1].split(', ').map(t => { const q = t.match(/^(.+) (\d+)$/); if (F[q[1]] !== +q[2]) fail(it, 'pesukim count ' + t); return +q[2]; });
    return key(/range/.test(say) ? Math.max(...a) - Math.min(...a) : md(a)); }
  if ((m = show.match(/^Halfway from (\d+) to (\d+) = \?$/))) return key((+m[1] + +m[2]) / 2);
  /* area7: the shape is read from its drawing (corner points, the dashed height, the labels in inches) -------------------------- */
  const shape = h => { if (!/data-shape/.test(h || '')) return null; const H = String(h), hyp = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const L = [...H.matchAll(/>(\d+(?:\.\d+)?) in<\/text>/g)].map(x => +x[1]), poly = H.match(/<polygon points="([^"]+)"/);
    const dl = H.match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#e0452b"/), dln = dl ? Math.hypot(dl[3] - dl[1], dl[4] - dl[2]) : 0;
    if (!poly) { if (!/<circle cx="150" cy="86" r="70"/.test(H) || L.length !== 1) return { bad: 'circle not read' }; return { t: 'circle', r: dln > 100 ? L[0] / 2 : L[0], dia: dln > 100 }; }
    const P = poly[1].split(' ').map(q => q.split(',').map(Number)), same = (vals, px) => { const k = vals[0] / px[0]; return vals.every((v, i) => Math.abs(v / px[i] - k) < 0.02 * k); };
    if (P.length === 3) { const b = P[1][0] - P[0][0], hh = P[0][1] - P[2][1], sl = hyp(P[0], P[2]); if (L.length !== 3 || !same(L, [b, hh, sl])) return { bad: 'triangle labels do not fit the drawing' };
      if (!dl || Math.abs(dln - hh) > 1) return { bad: 'height line' }; return { t: 'tri', b: L[0], h: L[1], s: L[2] }; }
    if (Math.abs(P[3][0] - P[0][0]) < 1) { const b = P[1][0] - P[0][0], a = P[2][0] - P[3][0], hh = P[0][1] - P[3][1]; if (L.length !== 3 || !same(L, [b, a, hh])) return { bad: 'trapezoid labels do not fit the drawing' };
      return { t: 'trap', b: L[0], a: L[1], h: L[2] }; }
    const b = P[1][0] - P[0][0], hh = P[0][1] - P[3][1], sl = hyp(P[1], P[2]); if (L.length !== 3 || !same(L, [b, hh, sl])) return { bad: 'parallelogram labels do not fit the drawing' };
    if (!dl || Math.abs(dln - hh) > 1) return { bad: 'height line' }; if (Math.abs((P[1][0] - P[0][0]) - (P[2][0] - P[3][0])) > 1) return { bad: 'not a parallelogram' };
    return { t: 'para', b: L[0], h: L[1], s: L[2] }; };
  const area = g => g.t === 'para' ? g.b * g.h : g.t === 'tri' ? g.b * g.h / 2 : g.t === 'trap' ? (g.a + g.b) / 2 * g.h : Math.round(314 * g.r * g.r) / 100;
  const sh = shape(it.show);
  if (sh) { if (sh.bad) return fail(it, sh.bad);
    if (/What went wrong/.test(say)) { hand['oops: ' + show.slice(-20)] = 1; return; }
    if (say === 'Which rule finds its area?') { const fits = { 'base × height': 'para', 'base × height ÷ 2': 'tri', '3.14 × radius × radius': 'circle' };
      it.opts.forEach(o => { if (!fits[o]) fail(it, 'unknown rule ' + o); }); return one(it, it.opts.map(o => fits[o] === sh.t), 'rule'); }
    if (it.kind === 'pick' && /square inches/.test(say)) return one(it, it.opts.map(o => near(+o, area(sh))), 'area pick');
    if (/^(What is the area|Area in square inches|Piece \d|Fix it\. What is the area)/.test(say)) return key(area(sh));
    return fail(it, 'shape ask not read'); }
  if ((m = show.match(/^A (triangle|parallelogram) has a base of (\d+) in\. Its area is (\d+) square in\.$/))) return key((m[1] === 'triangle' ? 2 : 1) * m[3] / m[2]);
  if ((m = show.match(/^The (Aron|Shulchan) was (\S+) amos long and (\S+) (?:amos|amah) wide\.$/))) { const f = t => t.replace('½', '.5').replace(/^\./, '0.'); const F = { Aron: [2.5, 1.5], Shulchan: [2, 1] }[m[1]];
    if (+f(m[2]) !== F[0] || +f(m[3]) !== F[1]) fail(it, 'Torah fact ' + m[1]); return key(f(m[2]) * f(m[3])); }
  if ((m = show.match(/^Shlomo's Yam was round, (\d+) amos across\.$/))) { if (m[1] !== '10') fail(it, 'Torah fact Yam'); return key(Math.round(314 * (m[1] / 2) ** 2) / 100); }
  if ((m = show.match(/^n ÷ (\d+) = (\d+)$/))) return key(m[1] * m[2]);
  /* shared: arithmetic, equations, GCF, a rule ------------------------------------------------ */
  if ((m = show.match(/^Rule: times (\d+)\. x = (\d+), y = \?$/)) || ((m = show.match(/^x = (\d+), y = \?$/)) && (m.r = say.match(/times (\d+)/)))) { if (m.r) return key(m.r[1] * m[1]); return key(m[1] * m[2]); }
  if ((m = show.match(/^n \+ (\d+) = (\d+)$/))) return key(m[2] - m[1]);
  if ((m = show.match(/^(\d+) and (\d+)$/)) && /biggest factor/.test(say)) return key(gcd(+m[1], +m[2]));
  if ((m = show.match(/^(.+) = \?$/))) { const v = calc(m[1]); if (isNaN(v)) return fail(it, 'sum not read'); return key(v); }
  hand[it.kind + ': ' + say.slice(0, 50)] = 1;
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g6-math/ratio7'];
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
