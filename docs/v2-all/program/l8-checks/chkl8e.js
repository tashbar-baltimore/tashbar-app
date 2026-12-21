/* Level 8 math batch e (M2: g8-math tran9, then ang9, vol9, data9, table9): every generated item worked again from what the boy
   SEES (seat M2, PROMPT-V6 section 4). Stub engine as in chkl8d.js; the big moment is played to its end.
   Grid dots and shapes are read from their pixels (0 at 135, 24 px a unit) and the moves worked on them; the words under the grid
   must name the same point as the dot. The which-move pick is worked by testing the red shape against every slide, both flips and
   the half turn of the blue one: exactly one kind may fit. Two-right test: every pick's choices are worked one by one.
   Run: node docs/v2-all/program/l8-checks/chkl8e.js g8-math/tran9   (N=300 by default; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
let PG = '';
const N = +process.env.N || 300;
let items = 0, bad = [], hand = {};
const strip = h => String(h).replace(/<br\s*\/?>/g, ' ').replace(/<span style="border-top:3px solid currentColor;padding-top:2px">(\d+)<\/span>/g, '[$1]').replace(/<sup[^>]*>([^<]*)<\/sup>/g, '^$1').replace(/<\/div>/g, ' ').replace(/<\/?[a-zA-Z!][^>]*>/g, '').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const fail = (it, msg) => { if (bad.length < 60) bad.push(PG + ': ' + msg + ' | ' + strip(it.say) + ' | ' + strip(it.show || '').slice(0, 140)); };
const near = (a, b) => Math.abs(a - b) < 1e-9;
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
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const one = (it, tr, what) => { if (tr.filter(Boolean).length !== 1 || !tr[it.right]) fail(it, what + ': right choices ' + tr.map((t, i) => t ? it.opts[i] : '').filter(Boolean).join(' / ') + ', marked ' + it.opts[it.right]); };
const sgn = s => +String(s).replace(/−/g, '-');
const P = s => { const m = String(s).match(/\((−?\d+), (−?\d+)\)/); return m ? [sgn(m[1]), sgn(m[2])] : null; };
const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];
const dotsOf = h => [...String(h).matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="7"[^>]*data-pt="1"\/>(?:<text [^>]*>([^<]*)<\/text>)?/g)].map(m => ({ p: [(+m[1] - 135) / 24, (135 - +m[2]) / 24], l: m[3] || '' }));
const shapesOf = h => { const o = {}; for (const m of String(h).matchAll(/<polygon points="([^"]+)"[^>]*data-shape="(\w+)"/g)) o[m[2]] = m[1].split(' ').map(q => { const [x, y] = q.split(',').map(Number); return [(x - 135) / 24, (135 - y) / 24]; }); return o; };
const setEq = (A, B) => A.length === B.length && A.every(p => B.some(q => same(p, q)));
function checkItem(it) {
  if (!it || it.kind === 'who') return;
  items++;
  const say = strip(it.say), show = String(it.show || ''), txt = strip(show);
  const key = v => { if (it.kind === 'pad') { if (!near(+it.n, v)) fail(it, 'key ' + it.n + ' but the screen gives ' + v); } else fail(it, 'pick where a key was looked for'); };
  const pick = r => one(it, it.opts.map(o => same(P(o), r)), 'point');
  let m, m2;
  if (/What went wrong/.test(say)) return;
  /* ---- int8: simple interest, from the words ---- */
  const $ = t => +String(t).replace(/[$,]/g, '');
  /* int8 at the bank counter (2026-12-21): the stacks and the time worked again from the words */
  if (it.kind === 'yearstack') { const q = txt.match(/(\$[\d,]+) at (\d+)% a year for (\d+) (years?|months)\./); if (!q) return fail(it, 'words');
    const P0 = $(q[1]), r0 = +q[2], t0 = q[4] === 'months' ? q[3] / 12 : +q[3], Y = P0 * r0 / 100;
    if (!txt.includes('Build one year with $' + it.d + ' stacks')) fail(it, 'stack size'); if (it.k * it.d !== Y || it.k < 1 || it.k > 6) fail(it, 'stacks ' + it.k + ' × ' + it.d + ' for ' + Y);
    if (t0 * 2 % 1 || t0 < 0.5 || t0 > 5 || it.t !== t0) fail(it, 'time ' + t0 + ' not on the counter'); if (it.ans !== Y * t0) fail(it, 'key ' + it.ans + ' but ' + Y * t0); return; }
  if (it.kind === 'yeargoal') { const q = txt.match(/(\$[\d,]+) at (\d+)% a year\./), g = say.match(/When has it earned (\$[\d,]+)\?/); if (!q || !g) return fail(it, 'words');
    const Y = $(q[1]) * q[2] / 100, t0 = $(g[1]) / Y; if (it.k * it.d !== Y || it.k > 6) fail(it, 'stacks');
    if (!Number.isInteger(t0) || t0 < 1 || t0 > 5) fail(it, 'time ' + t0 + ' not a whole year on the counter'); if (it.ans !== t0) fail(it, 'key ' + it.ans + ' but ' + t0); return; }
  const ACC = [...txt.matchAll(/(?:(Account [ABC]): )?(\$[\d,]+) at (\d+)% a year for (\d+) (years?|months)\./g)].map(q => ({ name: q[1], p: $(q[2]), r: +q[3], t: q[5] === 'months' ? q[4] / 12 : +q[4] }));
  const II = a => a.p * a.r / 100 * a.t;
  if (ACC.length === 3 && /earns the most/.test(say)) { const e = ACC.map(II), mx = Math.max(...e); return one(it, it.opts.map(o => { const a = ACC.find(x => x.name === o); return a && II(a) === mx; }), 'best account'); }
  if (ACC.length === 1 && !/What went wrong/.test(say)) { const a = ACC[0];
    if ((m = txt.match(/I = (\$[\d,]+) × (\d+)% × (\d+) = \$\?$/)) && ($(m[1]) !== a.p || +m[2] !== a.r || +m[3] !== a.t)) fail(it, 'the sum does not match the story');
    if ((m = txt.match(/(\d+) months = ([\d.]+) years$/)) && Math.abs(m[1] / 12 - m[2]) > 1e-9) fail(it, 'months shown wrong');
    if (/in the account|How much after|total = \$\?/.test(say + ' ' + txt)) return key(a.p + II(a));
    if (/interest|I = \$\?/i.test(say + ' ' + txt)) return key(II(a)); }
  if ((m = txt.match(/(\$[\d,]+) earns? (\$[\d,]+) in (\d+) years?\. ?r = \?% a year$/)) || (m = txt.match(/(\$[\d,]+) earned (\$[\d,]+) in (\d+) years?\. ?r = \?% a year$/))) return key($(m[2]) * 100 / ($(m[1]) * m[3]));
  if ((m = txt.match(/(\$[\d,]+) at (\d+)% a year earned (\$[\d,]+)\. ?t = \? years$/))) return key($(m[3]) * 100 / ($(m[1]) * m[2]));
  if ((m = txt.match(/saves (\$[\d,]+) at (\d+)% a year\. ?([\d,]+) × (\d+)% = \$\?$/))) { if ($(m[1]) !== $(m[3]) || m[2] !== m[4]) fail(it, 'sum'); return key($(m[1]) * m[2] / 100); }
  if ((m = txt.match(/^(\$[\d,]+) for 1 year\.$/)) || (m = txt.match(/Moshe has (\$[\d,]+) in the bank for 1 year\./))) { const r = +say.match(/(\d+)% a year/)[1]; return one(it, it.opts.map(o => $(o) === $(m[1]) * r / 100), 'one year'); }
  if ((m = txt.match(/^(\d+)% of (\d+) = \?$/))) return key(m[1] * m[2] / 100);
  if ((m = txt.match(/^\$(\d+) → \$(\d+): \?% up$/))) return key((m[2] - m[1]) * 100 / m[1]);
  if ((m = txt.match(/^r = (\d+)\. A = \?π$/))) return key(m[1] * m[1]);
  if ((m = txt.match(/1 cm stands for (\d+) m\. ?(\d+) cm = \? m$/))) return key(m[1] * m[2]);
  if (/Solve\. What is x/.test(say)) { const e = txt.replace(/−/g, '-'); let sol = null; for (let x = -50; x <= 50; x++) { const [l, r] = e.split('=').map(q => Function('x', 'return ' + q.replace(/(\d)x/g, '$1*x'))(x)); if (l === r) sol = x; } return key(sol); }
  /* ---- table9: the two-way table's cells ---- */
  const TW = show.match(/<table data-table="tw"[\s\S]*?<\/table>/);
  if (TW) { const C = {}; for (const q of TW[0].matchAll(/<td [^>]*data-c="(\w+)">([\s\S]*?)<\/td>/g)) C[q[1]] = /\?/.test(q[2]) ? '?' : q[2] === '' ? null : +q[2];
    const rows = [['00', '01', '0t'], ['10', '11', '1t'], ['t0', 't1', 'tt']], cols = [['00', '10', 't0'], ['01', '11', 't1'], ['0t', '1t', 'tt']];
    for (const k in C) if (typeof C[k] === 'number' && (!Number.isInteger(C[k]) || C[k] < 0)) fail(it, 'cell ' + k + ' is not a whole count: ' + C[k]);
    /* check every full line adds up, then solve the ? from a line where it is the only unknown */
    [...rows, ...cols].forEach(L3 => { const v = L3.map(k => C[k]); if (v.every(x => typeof x === 'number') && v[0] + v[1] !== v[2]) fail(it, 'line ' + L3 + ' does not add up'); });
    const qk = Object.keys(C).filter(k => C[k] === '?');
    if (qk.length === 1 && it.kind === 'pad' && !/%$/.test(txt)) { let ans = null;
      for (const L3 of [...rows, ...cols]) { if (!L3.includes(qk[0])) continue; const v = L3.map(k => C[k]); if (v.some(x => x === null)) continue; const i = L3.indexOf(qk[0]); ans = i === 2 ? v[0] + v[1] : v[2] - v[1 - i]; break; }
      if (ans === null) return fail(it, 'cannot be solved from the table'); return key(ans); }
    if (qk.length === 0 || /%$/.test(txt)) {
      if (!qk.length && /%$/.test(txt) === false && !/linked/.test(say)) return fail(it, 'nothing asked');
      const g = { 'Grade 7': 0, 'Grade 8': 1 }, ch = { zoo: 0, museum: 1 };
      if ((m = say.match(/What percent of (Grade \d) chose the (zoo|museum)/))) { const r = g[m[1]], j = ch[m[2]]; return key(C['' + r + j] * 100 / C[r + 't']); }
      if ((m = say.match(/^(Zoo|Museum) boys: what percent are (Grade \d)\?/))) { const j = ch[m[1].toLowerCase()], r = g[m[2]]; return key(C['' + r + j] * 100 / C['t' + j]); }
      if (/linked/.test(say)) { const p = C['00'] / C['0t'], q2 = C['10'] / C['1t'], w = Math.abs(p - q2) < 0.1 ? 2 : p > q2 ? 0 : 1; if (Math.abs(p - q2) >= 0.1 && Math.abs(p - q2) < 0.25) fail(it, 'percents too close to call'); return one(it, it.opts.map((o, i) => o.startsWith(['Yes: a bigger percent of Grade 7', 'Yes: a bigger percent of Grade 8', 'No'][w])), 'link'); }
      if (/What went wrong/.test(say)) return; } }
  if ((m = txt.match(/Grade 7: (\d+) of (\d+) boys chose the zoo\. Grade 8: (\d+) of (\d+) boys chose the zoo\./))) { const p = m[1] / m[2], q2 = m[3] / m[4]; return one(it, it.opts.map(o => o === (p > q2 ? 'Grade 7' : p < q2 ? 'Grade 8' : 'The same')), 'likes more'); }
  if ((m = txt.match(/^(\d+) of (\d+) = \?%$/))) return key(m[1] * 100 / m[2]);
  /* ---- table9 on the board (scene mode, 2026-12-21): sort: each slip's card is its grade's row and its choice's column, so the key
     is the four counts; row %: the part is the asked grade and place, the whole that grade's total, and the percent is whole. ---- */
  if (it.kind === 'tsort') { const c = [[0, 0], [0, 0]]; it.slips.forEach(q => c[q[0]][q[1]]++); if (String(it.ans) !== [c[0][0], c[0][1], c[1][0], c[1][1]].join(',')) fail(it, 'key ' + it.ans); if (it.slips.length < 4) fail(it, 'few slips'); return; }
  if (it.kind === 'trow') { const m2 = say.match(/What percent of Grade (7|8) chose the (zoo|museum)\?/); if (!m2) return fail(it, 'words not read');
    const r = m2[1] === '7' ? 0 : 1, j = m2[2] === 'zoo' ? 0 : 1, part = it.c[r][j], tot = it.c[r][0] + it.c[r][1];
    if (String(it.ans) !== r + '' + j + ',' + r + 't') fail(it, 'key ' + it.ans); if ((part * 100) % tot) fail(it, 'percent not whole'); if (it.n !== part * 100 / tot + '%') fail(it, 'percent ' + it.n); return; }
  /* ---- data9 on the yard (scene mode, 2026-12-21): the stacks he sorts and taps. The key worked again from the numbers in the words
     (sort mode) or the stacks drawn (box mode): the median is the middle of the sorted seven; Q1 and Q3 the middles of the three
     below and above it. ---- */
  if (it.kind === 'stackmed') { const w = txt.match(/stacked bricks: ([\d, ]+)\./); if (!w) return fail(it, 'no list'); const L = w[1].split(', ').map(Number);
    if (L.length !== 7 || new Set(L).size !== 7) fail(it, 'not 7 different stacks'); const so = L.slice().sort((a, b) => a - b); if (so[3] !== it.ans) fail(it, 'key ' + it.ans + ' but the median is ' + so[3]); return; }
  if (it.kind === 'stackbox') { const L = it.vals.slice().sort((a, b) => a - b); if (L.length !== 7 || new Set(L).size !== 7 || L.some(v => v < 1 || v > 12)) fail(it, 'stacks ' + L);
    const m = txt.match(/median stack is (\d+)/); if (m && +m[1] !== L[3]) fail(it, 'words say median ' + m[1] + ' but it is ' + L[3]);
    if (String(it.ans) !== L[1] + ',' + L[5]) fail(it, 'key ' + it.ans + ' but Q1, Q3 are ' + L[1] + ', ' + L[5]); return; }
  /* ---- data9: box plots read from the drawn lines; lists from the words ---- */
  const BP = [...show.matchAll(/(?:<div style="font-weight:700;margin-top:2px">([^<]*)<\/div>)?<svg[^>]*aria-label="a box plot: min (\d+), Q1 (\d+), median (\d+), Q3 (\d+), max (\d+)">([\s\S]*?)<\/svg>/g)].map(q => {
    const V2 = x => Math.round((x - 20) * 30 / 260 * 1e6) / 1e6, sv = q[7], g = k => { const r = sv.match(new RegExp('<line x1="([\\d.]+)"[^>]*data-f="' + k + '"')); return r ? V2(+r[1]) : NaN; }, rc = sv.match(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/);
    const drawn = [g(0), V2(+rc[1]), g(2), V2(+rc[1] + +rc[2]), g(4)], lab = q.slice(2, 7).map(Number);
    if (drawn.some((d, i) => Math.abs(d - lab[i]) > 1e-6)) fail(it, 'plot drawn ' + drawn + ' but labelled ' + lab);
    return { name: q[1] || '', f: drawn }; });
  const nums = t => t.split(', ').map(Number);
  const fiveOf = a => { const s1 = a.slice().sort((x, y) => x - y), n = s1.length, h = (n - 1) / 2, lo = s1.slice(0, h), hi = s1.slice(h + 1); return [s1[0], lo[(lo.length - 1) / 2], s1[h], hi[(hi.length - 1) / 2], s1[n - 1]]; };
  if (BP.length) {
    if (/Which plot fits/.test(say)) { const L2 = nums(txt.match(/Bricks each boy laid: ([\d, ]+)\./)[1]), F = fiveOf(L2); return one(it, it.opts.map(o => { const b = BP.find(x => x.name === o); return b && b.f.every((v, i) => v === F[i]); }), 'which plot'); }
    if (/more spread out|more evenly/.test(say)) { const iq = BP.map(b => (/evenly/.test(say) ? -1 : 1) * (b.f[3] - b.f[1])), w = iq[0] > iq[1] ? 0 : iq[1] > iq[0] ? 1 : 2, nmz = o => o.replace(/^The /, '').replace(/ bed$/, '').toLowerCase();
      return one(it, it.opts.map(o => w === 2 ? /same/i.test(o) : nmz(o) === nmz(BP[w].name)), 'spread'); }
    const f = BP[0].f;
    if (/median/.test(say)) return key(f[2]); if (/What is Q1/.test(say)) return key(f[1]); if (/What is Q3/.test(say)) return key(f[3]);
    if (/range/.test(say)) return key(f[4] - f[0]); if (/IQR/.test(say)) return key(f[3] - f[1]); }
  if ((m = txt.match(/^(?:(?:Sorted )?[Hh]eights in cm:|Sun bed, in cm:|Bricks each boy laid(?:, sorted)?:)? ?([\d]+(?:, \d+){2,})$/)) && /median|Q1|Q3|IQR|mean/.test(say)) { const a = nums(m[1]), F = fiveOf(a);
    if (/^Sorted|sorted:/.test(txt) && a.some((v, i) => i && v < a[i - 1])) fail(it, 'sorted list not sorted');
    if (/mean/.test(say)) return key(a.reduce((x, y) => x + y, 0) / a.length);
    if (/IQR/.test(say)) return key(F[3] - F[1]); if (/Q1/.test(say)) return key(F[1]); if (/Q3/.test(say)) return key(F[3]); return key(F[2]); }
  if ((m = txt.match(/^Sorted: ([\d, ]+)\. Q3 − Q1 = \?$/))) { const F = fiveOf(nums(m[1])); return key(F[3] - F[1]); }
  if (/tallest seedling/.test(say)) { const sun = nums(txt.match(/Sun: ([\d, ]+)\./)[1]), sh = nums(txt.match(/Shade: ([\d, ]+)\./)[1]), a = Math.max(...sun), b = Math.max(...sh);
    return one(it, it.opts.map(o => o === 'The sun bed' ? a > b : o === 'The shade bed' ? b > a : a === b), 'tallest'); }
  if ((m = txt.match(/^r = (\d+), h = (\d+)\. V = \?π$/))) return key(m[1] * m[1] * m[2]);
  if ((m = txt.match(/A bag has (\d+) red and (\d+) blue tiles\. \?\/(\d+)$/))) { if (+m[3] !== +m[1] + +m[2]) fail(it, 'bottom'); return key(+m[1]); }
  /* ---- vol9 on the yard (scene mode, 2026-12-21): the tank; the key worked again from the words he reads. Water in a tank of radius r
     rises V ÷ r² metres (one metre holds πr²); a full cone fills a third of a tank with its radius and height; a ball of radius a holds
     ⁴⁄₃πa³. The height must be a whole metre on the gauge (1 .. the tank's height). ---- */
  if (it.kind === 'tanklevel') { const all = say + ' ' + txt; let want = null, n = null;
    if ((m = all.match(/(?:Pour in|pours) (\d+)π m³\..*tank: (r|d) = (\d+) m\. It is (\d+) m tall\./))) { const r = m[2] === 'r' ? +m[3] : m[3] / 2; want = +m[1] / (r * r); n = +m[4]; }
    else if ((m = all.match(/Pour (one|two|the) full hoppers? in\..*same height as the tank: (\d+) m\./))) { n = +m[2]; want = (m[1] === 'two' ? 2 : 1) * n / 3; }
    else if ((m = all.match(/The ball: r = (\d+) m\. The tank: r = (\d+) m, (\d+) m tall\./))) { n = +m[3]; want = 4 * m[1] ** 3 / 3 / (m[2] * m[2]); }
    else return fail(it, 'tank words not read: ' + all);
    if (n !== it.N) fail(it, 'the drawn tank is ' + it.N + ' m but the words say ' + n);
    if (!Number.isInteger(want) || want < 1 || want > n) fail(it, 'the water height ' + want + ' is not on the gauge 1..' + n);
    if (want !== it.ans) fail(it, 'key ' + it.ans + ' but the words give ' + want); return; }
  if (/½ V = \?π$/.test(txt) && (m = show.match(/aria-label="a sphere: radius (\d+)"/))) return key(2 * m[1] ** 3 / 3);
  /* ---- vol9: the shape's label, and the drawn text must agree ---- */
  const SHP = [...show.matchAll(/aria-label="a (cylinder|cone|sphere): (radius|diameter) (\d+)(?:, height (\d+))?"/g)];
  if (SHP.length) { for (const s1 of SHP) { const want = (s1[2] === 'radius' ? 'r = ' : 'd = ') + s1[3]; if (!show.includes('>' + want + '<')) fail(it, 'drawn ' + want + ' missing'); }
    const vol = s1 => { const r = s1[2] === 'radius' ? +s1[3] : s1[3] / 2, h = +s1[4]; return s1[1] === 'cylinder' ? r * r * h : s1[1] === 'cone' ? r * r * h / 3 : 4 * r * r * r / 3; };
    if (/Which holds more/.test(say)) { const a = vol(SHP[0]), b = vol(SHP[1]); return one(it, it.opts.map(o => o === 'The cylinder' ? (SHP[0][1] === 'cylinder' ? a > b : b > a) : o === 'The cone' ? (SHP[0][1] === 'cone' ? a > b : b > a) : a === b), 'more'); }
    if (/Which formula/.test(say)) return one(it, it.opts.map(o => o === { cylinder: 'πr²h', cone: '⅓πr²h', sphere: '⁴⁄₃πr³' }[SHP[0][1]]), 'formula');
    if (/What went wrong/.test(say)) return;
    const s1 = SHP[0], r = s1[2] === 'radius' ? +s1[3] : s1[3] / 2, h = +s1[4];
    if (/surface area/.test(say)) { if (!/SA = \?π$/.test(txt)) fail(it, 'no SA = ?π'); return key(2 * r * r + 2 * r * h); }
    if (/3\.14/.test(say)) return key(Math.round(vol(s1) * 314) / 100);
    if (/= \?π$/.test(txt)) return key(vol(s1)); }
  if ((m = txt.match(/The cylinder holds (\d+)π\. The cone has the same radius and height\..*= \?π$/))) return key(+m[1] / 3);
  if ((m = txt.match(/^(\d+)π ≈ \?$/)) && /3\.14/.test(say)) return key(Math.round(+m[1] * 314) / 100);
  if ((m = txt.match(/^r = (\d+)\. A = \?π$/))) return key(m[1] * m[1]);
  if ((m = txt.match(/^(\d+) × (\d+) × (\d+) = \?$/))) return key(m[1] * m[2] * m[3]);
  if ((m = txt.match(/^\((−?\d+), (−?\d+)\) → \(\?, (−?\d+)\)$/)) && /y-axis/.test(say)) { if (m[3] !== m[2]) fail(it, 'y shown'); return key(-sgn(m[1])); }
  /* ---- ang9 on the roof frame (scene mode, 2026-12-21): the key worked again from the frame's geometry. The rafter leans right at
     the sharp angle A; at each crossing the top-right and bottom-left wedges are A, the other two 180 − A; the beams are parallel, so
     both crossings are the same. Names from their meaning: same place on the other beam (corresponding), across the crossing
     (vertical), between the beams (top crossing's lower wedges, bottom crossing's upper wedges) on the other / same side of the rafter. */
  if (it.kind === 'angall' || it.kind === 'angname') { const A = it.A, size = q => [180 - A, A, A, 180 - A][q % 4];
    if (!(A > 0 && A < 90 && A % 5 === 0)) return fail(it, 'angle ' + A);
    const inside = q => q < 4 ? q % 4 >= 2 : q % 4 <= 1, left = q => q % 2 === 0, top = q => q < 4;
    const gm = txt.match(/gold angle is (\d+)°/); if (gm && +gm[1] !== size(it.p)) fail(it, 'story says the gold is ' + gm[1] + ' but it is ' + size(it.p));
    if (it.kind === 'angall') { const bm = say.match(/every (\d+)° angle|that is (\d+)°/); const b = +(bm[1] || bm[2]); const want = [];
      for (let q = 0; q < 8; q++) if (q !== it.p && size(q) === b) want.push(q);
      if (b !== size(it.p) && b !== 180 - size(it.p)) fail(it, 'asks for ' + b + '°, which is not on the frame');
      if (want.join(',') !== String(it.ans)) fail(it, 'key ' + it.ans + ' but the frame gives ' + want); return; }
    const p = it.p, W = /corresponding|same place below/.test(say) ? 'c' : /vertical/.test(say) ? 'v' : /alternate/.test(say) ? 'alt' : /same-side/.test(say) ? 'same' : null;
    if (!W) return fail(it, 'name not read: ' + say);
    const ok = []; for (let q = 0; q < 8; q++) { if (q === p) continue;
      if (W === 'c' && top(q) !== top(p) && q % 4 === p % 4) ok.push(q);
      if (W === 'v' && top(q) === top(p) && left(q) !== left(p) && (q % 4 >= 2) !== (p % 4 >= 2)) ok.push(q);
      if ((W === 'alt' || W === 'same') && inside(p) && inside(q) && top(q) !== top(p) && (W === 'alt' ? left(q) !== left(p) : left(q) === left(p))) ok.push(q); }
    if (/same place below/.test(say) && !top(p)) fail(it, 'gold is already below');
    if (ok.length !== 1 || ok[0] !== it.ans) fail(it, 'key ' + it.ans + ' but the frame gives ' + ok); return; }
  /* ---- ang9: the parallel-line drawing, read from the svg ---- */
  const PAR = show.match(/<svg[^>]*aria-label="two parallel lines cut by a slanted line">([\s\S]*?)<\/svg>/);
  if (PAR) { const sv = PAR[1], rails = [...sv.matchAll(/<line x1="10" y1="(\d+)" x2="280" y2="\1"/g)].map(q => +q[1]), sl = sv.match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#2f6fc0"/);
    if (rails.length !== 2) return fail(it, 'not two rails');
    const [x1, y1, x2, y2] = sl.slice(1).map(Number), cx = y => x1 + (x2 - x1) * (y - y1) / (y2 - y1), upRight = (x2 - x1) * (y2 - y1) < 0;
    const L = [...sv.matchAll(/<text x="([\d.]+)" y="([\d.]+)" text-anchor="middle" font-size="17"[^>]*>([^<]*)<\/text>/g)].map(q => { const x = +q[1], y = +q[2] - 6, r = Math.abs(y - rails[0]) < Math.abs(y - rails[1]) ? 0 : 1, iy = rails[r], ix = cx(iy);
      /* which side of the slant: compare with the slant at this height */
      const right = x > cx(y), above = y < iy, place = r * 4 + (above ? 0 : 2) + (right ? 1 : 0), sharp = upRight ? (above === right) : (above !== right);
      return { place, sharp, v: q[3] }; });
    const known = L.find(l => /^\d+°$/.test(l.v)), qs = L.filter(l => /\?/.test(l.v));
    if (!known) return fail(it, 'no angle given'); const a = known.sharp ? parseInt(known.v) : 180 - parseInt(known.v);
    if (a >= 90) fail(it, 'a ' + known.v + ' label sits on the wrong kind of angle');
    L.filter(l => /^\d+°$/.test(l.v)).forEach(l => { if (parseInt(l.v) !== (l.sharp ? a : 180 - a)) fail(it, 'labels disagree: ' + l.v); });
    const val = l => l.sharp ? a : 180 - a;
    if (/Why\?$/.test(say)) { const ls = L.filter(l => /^\d+°$/.test(l.v)); const [p, q] = ls.map(l => l.place);
      const K = (p < 4) === (q < 4) ? ((p % 4) + (q % 4) === 3 ? 'Vertical' : 'straight') : p % 4 === q % 4 ? 'Corresponding' : (() => { const A = p < 4 ? p : q, B2 = p < 4 ? q : p; return A % 4 >= 2 && B2 % 4 <= 1 ? ((A % 4 === 2) === (B2 % 4 === 1) ? 'Alternate inside' : 'Same-side') : 'other'; })();
      return one(it, it.opts.map(o => o.startsWith(K)), 'reason'); }
    if (/Which angle is the same/.test(say)) { const b = L.find(l => l.v === 'B'), qq = qs[0]; const w = [val(qq) === a ? 'The ? angle' : null, val(b) === parseInt(known.v) ? 'Angle B' : null].filter(Boolean); return one(it, it.opts.map(o => w.includes(o) || (o === 'Neither one' && !w.length)), 'same as'); }
    if (/What went wrong/.test(say)) return;
    if (qs.length === 1 && it.kind === 'pad') return key(val(qs[0]));
  }
  const TRI = show.match(/aria-label="a triangle: angle A (\?|\d+°), angle B (\?|\d+°), (angle C|the outside angle at C) (\?|\d+°)"/);
  if (TRI) { const A = parseInt(TRI[1]), B2 = parseInt(TRI[2]); if (TRI[4] !== '?') return fail(it, 'no ?'); return key(/outside/.test(TRI[3]) ? A + B2 : 180 - A - B2); }
  if ((m = txt.match(/Triangle ([A-Z]{3}) ≅ triangle ([A-Z]{3})\..*?([A-Z]{2}) = (\d+) cm/))) { const map = {}; [...m[1]].forEach((c, i) => map[c] = m[2][i]); const want = [...m[3]].map(c => map[c]);
    return one(it, it.opts.map(o => o.length === 2 && [...o].every(c => want.includes(c))), 'matching side'); }
  if ((m = txt.match(/^(\d+) − (\d+) = \?$/))) return key(m[1] - m[2]);
  if ((m = say.match(/Flip \((−?\d+), (−?\d+)\) over the (x|y)-axis/))) { const x = sgn(m[1]), y = sgn(m[2]); return pick(m[3] === 'x' ? [x, -y] : [-x, y]); }
  if ((m = txt.match(/^\((−?\d+), (−?\d+)\) → \(\?, (−?\d+)\)$/)) && /halfway/.test(say)) { if (sgn(m[3]) !== -sgn(m[2])) fail(it, 'y shown'); return key(-sgn(m[1])); }
  /* ---- tran9 ---- */
  const D = dotsOf(show), SH = shapesOf(show);
  /* the words under a single dot must name it */
  if (D.length === 1 && (m = txt.match(/[A-Z]\((−?\d+), (−?\d+)\)/)) && !same(D[0].p, [sgn(m[1]), sgn(m[2])])) fail(it, 'words name ' + m[0] + ' but the dot is at ' + D[0].p);
  if (SH.blue && SH.red && /Which move/.test(say)) { const A = SH.blue, Bt = SH.red, d = [Bt[0][0] - A[0][0], Bt[0][1] - A[0][1]];
    const isSlide = setEq(A.map(p => [p[0] + d[0], p[1] + d[1]]), Bt) && !(d[0] === 0 && d[1] === 0), isFlip = setEq(A.map(p => [p[0], -p[1]]), Bt) || setEq(A.map(p => [-p[0], p[1]]), Bt), isTurn = setEq(A.map(p => [-p[0], -p[1]]), Bt) || setEq(A.map(p => [p[1], -p[0]]), Bt) || setEq(A.map(p => [-p[1], p[0]]), Bt);
    /* a slide test with the matching corner: the corners are in the same order, so d from corner 0 is the only slide */
    return one(it, it.opts.map(o => o === 'A slide' ? isSlide : o === 'A flip' ? isFlip : o === 'A turn' ? isTurn : false), 'which move'); }
  const dir = s => { let dx = 0, dy = 0; for (const q of s.matchAll(/(\d+) (right|left|up|down)/g)) { const n = +q[1]; if (q[2] === 'right') dx += n; if (q[2] === 'left') dx -= n; if (q[2] === 'up') dy += n; if (q[2] === 'down') dy -= n; } return [dx, dy]; };
  /* tran9 on the hall floor (scene mode): he puts the moved tile; the key is worked again from A and the words */
  /* big move 4: two moves make one flip; only the sign that changed tells the axis */
  if (/make one flip\. Over which axis/.test(say) && (m = txt.match(/\((−?\d+), (−?\d+)\) → \((−?\d+), (−?\d+)\)/))) { const a = [sgn(m[1]), sgn(m[2])], c = [sgn(m[3]), sgn(m[4])];
    const ax = c[0] === -a[0] && c[1] === a[1] ? 'The y-axis' : c[0] === a[0] && c[1] === -a[1] ? 'The x-axis' : null; return one(it, it.opts.map(o => o === ax), 'one flip'); }
  if (it.kind === 'plot') { const A = (it.pts || []).find(q => q[2] === 'A'), p = A && [A[0], A[1]]; let r = null;
    if (!p) fail(it, 'a tile to move with no A');
    else if (/[Ss]lide/.test(say)) { const [dx, dy] = dir(say); r = [p[0] + dx, p[1] + dy]; }
    else if ((m = say.match(/[Ff]lip (?:it |the tile |the L )?over the (x|y)-axis/))) r = m[1] === 'x' ? [p[0], -p[1]] : [-p[0], p[1]];
    else if (/halfway/.test(say)) r = [-p[0], -p[1]];
    else if ((m = say.match(/[Qq]uarter turn round \(0, 0\), (clockwise|counterclockwise)/))) r = m[1] === 'clockwise' ? [p[1], -p[0]] : [-p[1], p[0]];
    if (r && !same(r, it.at)) fail(it, 'tile key ' + it.at + ' but the words give ' + r);
    /* the whole L (his piece and the see-through one) stays on the floor, -5..5 */
    (it.pinCells || []).forEach(c => { if (Math.abs(it.at[0] + c[0]) > 5 || Math.abs(it.at[1] + c[1]) > 5) fail(it, 'L cell off the floor'); });
    (it.pins || []).forEach(q => { if (Math.abs(q[0]) > 5 || Math.abs(q[1]) > 5) fail(it, 'shown tile off the floor'); });
    if (r) return; }
  if (D.length === 1 && /^Slide it/.test(say)) { const [dx, dy] = dir(say), r = [D[0].p[0] + dx, D[0].p[1] + dy];
    if ((m = say.match(/New (x|y)\?/))) { const wantQ = m[1] === 'x' ? /→ A′\(\?, (−?\d+)\)/ : /→ A′\((−?\d+), \?\)/, mm = txt.match(wantQ); if (!mm || sgn(mm[1]) !== (m[1] === 'x' ? D[0].p[1] : D[0].p[0])) fail(it, 'the kept number shown wrong'); return key(m[1] === 'x' ? r[0] : r[1]); }
    return pick(r); }
  if (D.length === 2 && /moves A to A′/.test(say)) { const A = D.find(d => d.l === 'A').p, A2 = D.find(d => d.l === 'A′').p, dx = A2[0] - A[0], dy = A2[1] - A[1];
    return one(it, it.opts.map(o => { const q = o.match(/\(x ([+−]) (\d+), y ([+−]) (\d+)\)/); return q && (q[1] === '+' ? 1 : -1) * q[2] === dx && (q[3] === '+' ? 1 : -1) * q[4] === dy; }), 'rule'); }
  if (D.length === 1 && (m = say.match(/[Ff]lip (?:it )?over the (x|y)-axis/))) { const p = D[0].p; return pick(m[1] === 'x' ? [p[0], -p[1]] : [-p[0], p[1]]); }
  if (D.length === 1 && /half ?(way|turn)/i.test(say)) { const p = D[0].p; return pick([-p[0], -p[1]]); }
  if (D.length === 1 && (m = say.match(/quarter turn about \(0, 0\), (clockwise|counterclockwise)/i))) { const p = D[0].p; return pick(m[1] === 'clockwise' ? [p[1], -p[0]] : [-p[1], p[0]]); }
  if (D.length === 1 && /slides? (\d+) (right|left|up|down)/.test(say)) { const [dx, dy] = dir(say); return pick([D[0].p[0] + dx, D[0].p[1] + dy]); }
  if (D.length === 1 && /Which quadrant/.test(say)) { const p = D[0].p, q = p[0] > 0 ? (p[1] > 0 ? 'I' : 'IV') : (p[1] > 0 ? 'II' : 'III'); return one(it, it.opts.map(o => o === q), 'quadrant'); }
  if ((m = txt.match(/angle A is (\d+)° and angle B is (\d+)°/)) || (m = txt.match(/angles of (\d+)° and (\d+)°/))) return key(180 - m[1] - m[2]);
  if ((m = txt.match(/\((−?\d+), (−?\d+)\) → \((−?\d+), \?\)$/)) && /new y/.test(say)) { const pre = strip(it.say); if (/x-axis|Fix it/.test(pre)) return key(-sgn(m[2])); }
  if ((m = txt.match(/started at \((−?\d+), (−?\d+)\)\. It ended at \((−?\d+), (−?\d+)\)\. ?(−?\d+) \+ \? = (−?\d+)$/))) { if (sgn(m[5]) !== sgn(m[1]) || sgn(m[6]) !== sgn(m[3]) || m[2] !== m[4]) fail(it, 'sum does not match the story'); return key(sgn(m[3]) - sgn(m[1])); }
  /* the mixed reviews and warm-ups */
  if ((m = txt.match(/^(−?\d+) \+ (\d+) = \?$/))) return key(sgn(m[1]) + +m[2]);
  if ((m = txt.match(/^(\d+)² \+ (\d+)² = c²$/))) return key(Math.hypot(+m[1], +m[2]));
  if ((m = txt.match(/^\? < √(\d+) < (\d+)$/))) { const k = Math.floor(Math.sqrt(+m[1])); if (+m[2] !== k + 1) fail(it, 'above shown'); return key(k); }
  if ((m = txt.match(/^0\.(\d)\1\1\.\.\. = \?\/9$/))) return key(+m[1]);
  if ((m = txt.match(/^\((−?\d+), (−?\d+)\) and \((−?\d+), (−?\d+)\)$/)) && /slope/.test(say)) return key((sgn(m[4]) - sgn(m[2])) / (sgn(m[3]) - sgn(m[1])));
  hand[say] = (hand[say] || 0) + 1; if (process.env.DBG && say === process.env.DBG) console.log('HAND', JSON.stringify(txt));
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g8-math/tran9', 'g8-math/ang9', 'g8-math/vol9', 'g8-math/data9', 'g8-math/table9'];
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
