/* Level 8 math batch d (M2: g8-math est9, rep9, pyth9): every generated item worked again from what the boy SEES (seat M2,
   PROMPT-V6 section 4). Stub engine as in l6-checks/chkl6d.js; the big moment is played to its end.
   Square roots are read from '√n' on the screen and worked with Math.sqrt; repeating decimals are read digit by digit: the
   checker finds the shortest repeat the digits show (at least two times through) and makes the exact fraction from it, so a
   wrong digit on the screen or a wrong key both fail. Two-right test: every pick's choices are worked one by one; exactly one may
   be right. Run: node docs/v2-all/program/l8-checks/chkl8d.js g8-math/est9 g8-math/rep9   (N=300 by default; exit 1 on any bad) */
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
    run(L) { cap.screens = L.screens; }, log: { product: [] } };
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, its) { its.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    shuf: it => it, bigHead: () => ({}), oopsShow: (p, n, t) => '<div class="num">' + t + '</div>' };
  vm.runInNewContext(fs.readFileSync(path.join(APP, PG + '.js'), 'utf8'), { window: win, PV, G4, STAGE: { say: s => s, item() {}, speak() {} }, document: { querySelector: () => ({ insertAdjacentHTML() {}, classList: { add() {} } }), querySelectorAll: () => [] }, setTimeout() {}, Math, Object, Array, String, JSON, Number, Set, console });
  return cap;
}
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const one = (it, tr, what) => { if (tr.filter(Boolean).length !== 1 || !tr[it.right]) fail(it, what + ': right choices ' + tr.map((t, i) => t ? it.opts[i] : '').filter(Boolean).join(' / ') + ', marked ' + it.opts[it.right]); };
/* a decimal as the boy sees it -> [top, bottom] exact.  '0.272727...' repeats; '0.[27]' has a bar; '0.27' ends */
const dec = s => { s = String(s).trim(); let m;
  if ((m = s.match(/^0\.(\d*)\[(\d+)\]$/))) { const pre = m[1], rp = m[2]; return fr(pre, rp); }
  if ((m = s.match(/^0\.(\d+)$/))) return [+m[1], Math.pow(10, m[1].length)];
  if (!(m = s.match(/^0\.(\d+)\.\.\.$/))) return null; const d = m[1];
  for (let tot = 1; tot <= 4; tot++) for (let per = 1; per <= tot; per++) { const pre = tot - per; if (d.length < pre + 2 * per) continue;
    let ok = true; for (let i = pre + per; i < d.length; i++) if (d[i] !== d[i - per]) ok = false; if (ok) return fr(d.slice(0, pre), d.slice(pre, pre + per)); }
  return null; };
const fr = (pre, rp) => { const P = Math.pow(10, pre.length), Rr = Math.pow(10, rp.length) - 1; return [(+(pre || 0)) * Rr + +rp, P * Rr]; };
const val = f => f[0] / f[1];
const fracS = s => { const m = String(s).match(/^(\d+)\/(\d+)$/); return m ? [+m[1], +m[2]] : null; };
const digits = (a, b, n) => { let r = a % b, o = ''; for (let i = 0; i < n; i++) { r *= 10; o += Math.floor(r / b); r %= b; } return o; };
function checkItem(it) {
  if (!it || it.kind === 'who') return;
  items++;
  const say = strip(it.say), show = String(it.show || ''), txt = strip(show);
  const key = v => { if (it.kind === 'pad') { if (!near(+it.n, v)) fail(it, 'key ' + it.n + ' but the screen gives ' + v); } else fail(it, 'pick where a key was looked for'); };
  let m, f;
  if (/What went wrong/.test(say)) return;   /* oops reasons: by hand */
  /* ---- pyth9: the drawn triangle's labels ---- */
  /* the ladder act: the story's numbers are the two known sides; the key is worked from them alone */
  if (it.kind === 'ladder') { const ns = (txt.match(/\d+ ft/g) || []).map(x => parseInt(x)), t = it.t, sq = x => x * x;
    if (sq(t[0]) + sq(t[1]) !== sq(t[2])) return fail(it, 'not a right triangle ' + t);
    let k; if (it.mode === 'long') { if (ns.join() !== [t[0], t[1]].join()) fail(it, 'story ' + ns); k = Math.sqrt(sq(ns[0]) + sq(ns[1])); }
    else { if (ns.join() !== [t[2], it.mode === 'top' ? t[0] : t[1]].join()) fail(it, 'story ' + ns); k = Math.sqrt(sq(ns[0]) - sq(ns[1])); }
    if (!Number.isInteger(k) || k !== it.ans) fail(it, 'ladder key ' + it.ans + ' vs ' + k); if (/^(\d+)/.test(it.n) && +it.n.match(/^(\d+)/)[1] !== k) fail(it, 'n'); return; }
  const tr = show.match(/aria-label="a right triangle: legs (\?|\d+) and (\?|\d+), long side (\?|\d+)"/);
  if (tr) { const L = [tr[1], tr[2], tr[3]], q = L.indexOf('?'), v = L.map(Number), sq = x => x * x;
    if (L.filter(x => x === '?').length !== 1) return fail(it, 'triangle does not have one ?');
    const ans = q === 2 ? Math.sqrt(sq(v[0]) + sq(v[1])) : Math.sqrt(sq(v[2]) - sq(v[1 - q]));
    /* the drawn sides' text matches the labels, and the story's numbers are on the triangle */
    const tx = [...show.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(x => x[1]); if (tx.join(',') !== L.join(',')) fail(it, 'drawn text ' + tx + ' vs label ' + L);
    const st = (show.match(/<div class="tstory">([\s\S]*?)<\/div>/) || [])[1] || ''; for (const n of st.matchAll(/(\d+) ft/g)) if (!L.includes(n[1])) fail(it, 'story ' + n[1] + ' ft not on the triangle');
    if (/between which two/.test(say)) { const k = Math.floor(ans); if (Number.isInteger(ans)) return fail(it, 'a whole long side'); return one(it, it.opts.map(o => o === k + ' and ' + (k + 1)), 'tri pair'); }
    if (it.kind === 'pick') return one(it, it.opts.map(o => near(parseFloat(o), ans)), 'tri pick');
    return key(ans); }
  if ((m = txt.match(/^(\d+)² \+ (\d+)² = \?$/))) return key(m[1] * m[1] + m[2] * m[2]);
  if ((m = txt.match(/^(\d+)² \+ (\d+)² = (\d+)\. c = \?$/))) { if (+m[3] !== m[1] * m[1] + m[2] * m[2]) fail(it, 'sum shown'); return key(Math.sqrt(+m[3])); }
  if (/make a right triangle/.test(say)) return one(it, it.opts.map(o => { const [a, b, c] = o.split(', ').map(Number); return a * a + b * b === c * c; }), 'right?');
  if ((m = txt.match(/Mark (\d+) ft on one wall and (\d+) ft on the other/))) return key(Math.hypot(+m[1], +m[2]));
  if ((m = txt.match(/^\((\d+), (\d+)\) and \((\d+), (\d+)\)$/)) && /How far apart/.test(say)) return key(Math.hypot(m[3] - m[1], m[4] - m[2]));
  /* ---- est9 ---- */
  /* the floor acts: n tiles; the biggest square, the nearer square, the tenth (worked again from the tile count he is told) */
  if (/^(sqfit|sqnear|tenth)$/.test(it.kind)) { const n = it.tiles, k = Math.floor(Math.sqrt(n)), shown = +((txt.match(/(\d+) tiles/) || [])[1]);
    if (it.kind !== 'tenth' && shown !== n) return fail(it, 'tiles shown ' + shown + ' vs ' + n);
    if (k * k === n) return fail(it, 'a perfect square'); if (it.k !== k) return fail(it, 'k ' + it.k + ' vs ' + k);
    if (it.kind === 'sqfit') { if (it.ans !== k) fail(it, 'square key ' + it.ans); if (strip(it.why).indexOf('between ' + k + ' and ' + (k + 1)) < 0) fail(it, 'why pair'); return; }
    if (it.kind === 'sqnear') { const nr = n - k * k < (k + 1) * (k + 1) - n ? k : k + 1; if (n - k * k === (k + 1) * (k + 1) - n) fail(it, 'a tie'); if (it.ans !== nr) fail(it, 'nearer key ' + it.ans + ' vs ' + nr); return; }
    /* tenth: of all the tenths on the line, his key's square is nearest n, and clearly (the next best is 0.05 further away at least) */
    if ((m = say.match(/√(\d+)/)) && +m[1] !== n) fail(it, 'say names √' + m[1]);
    const d = []; for (let i = 0; i <= 10; i++) { const t = Math.round((k + i / 10) * 10) / 10; d.push([Math.abs(t * t - n), t]); } d.sort((x, y) => x[0] - y[0]);
    if (!near(d[0][1], it.ans)) fail(it, 'tenth key ' + it.ans + ' but nearest square is ' + d[0][1]); if (d[1][0] - d[0][0] < 0.05) fail(it, 'tenth nearly a tie'); return; }
  if ((m = txt.match(/^(\?|\d+) < √(\d+) < (\?|\d+)$/))) { const n = +m[2], k = Math.floor(Math.sqrt(n)); if (k * k === n) return fail(it, 'a perfect square');
    if (m[1] === '?') { if (+m[3] !== k + 1) fail(it, 'above shown ' + m[3]); return key(k); } if (+m[1] !== k) fail(it, 'below shown ' + m[1]); return key(k + 1); }
  if ((m = txt.match(/√(\d+) ≈ \?$/))) return key(Math.round(Math.sqrt(+m[1])));
  if ((m = txt.match(/√(\d+)$/)) && /between which two|Which two whole numbers/.test(say)) { const k = Math.floor(Math.sqrt(+m[1])); return one(it, it.opts.map(o => o === k + ' and ' + (k + 1)), 'pair'); }
  if ((m = txt.match(/^√(\d+)$/)) && /nearest to it/.test(say)) { const r = Math.sqrt(+m[1]), d = it.opts.map(o => Math.abs(+o - r)), mn = Math.min(...d);
    if (d.filter(x => x - mn < 0.05).length > 1) fail(it, 'two choices nearly as near'); return one(it, d.map(x => x === mn), 'tenth'); }
  if ((m = txt.match(/covers (\d+) square feet\. Its side is √(\d+) feet\. ?(\?|\d+) < √(\d+) < (\?|\d+)$/))) { if (m[1] !== m[2] || m[2] !== m[4]) fail(it, 'area and root differ'); const k = Math.floor(Math.sqrt(+m[1]));
    if (m[3] === '?') { if (+m[5] !== k + 1) fail(it, 'above shown'); return key(k); } if (+m[3] !== k) fail(it, 'below shown'); return key(k + 1); }
  if ((m = txt.match(/^√(\d+) = \?$/))) return key(Math.sqrt(+m[1]));
  if ((m = txt.match(/^∛(\d+) = \?$/))) return key(Math.round(Math.cbrt(+m[1])));
  if ((m = txt.match(/^(\d+)\^?² = \?$/))) return key(m[1] * m[1]);
  if (/What kind of number/.test(say)) { const v = (m = txt.match(/^√(\d+)$/)) ? Math.sqrt(+m[1]) : null, r = v === null ? dec(txt) : null;
    const k = v !== null ? (Number.isInteger(v) ? 'A whole number' : 'Irrational') : r ? (r[0] % r[1] === 0 ? 'A whole number' : 'Rational, not whole') : null; if (!k) return fail(it, 'kind not read');
    return one(it, it.opts.map(o => o === k), 'kind'); }
  if ((m = txt.match(/^\((−?\d+), (−?\d+)\) and \((−?\d+), (−?\d+)\)$/)) && /slope/.test(say)) return key((m[4] - m[2]) / (m[3] - m[1]));
  if (/Solve\. What is x/.test(say)) { const e = txt.replace(/−/g, '-'); let sol = null; for (let x = -50; x <= 50; x++) { const [l, r] = e.split('=').map(s => Function('x', 'return ' + s.replace(/(\d)x/g, '$1*x'))(x)); if (l === r) sol = x; } return key(sol); }
  if ((m = txt.match(/^2³ × 2² = 2\^\?$/))) return key(5);
  /* ---- rep9 ---- */
  /* the board acts, worked a second way: the digits before the repeat = the most 2s or 5s in the bottom; the repeat's length =
     the smallest k with 10^k - 1 a multiple of what is left of the bottom (number theory, not long division) */
  if (it.kind === 'barput' || it.kind === 'times10') { const g = gcd(it.a, it.b), b = it.b / g; let t = b, p2 = 0, p5 = 0; while (t % 2 === 0) { t /= 2; p2++; } while (t % 5 === 0) { t /= 5; p5++; }
    const pre = Math.max(p2, p5); let per = 1, x = 10 % t; while (x !== 1 % t) { x = x * 10 % t; per++; } if (t === 1) return fail(it, 'it ends');
    if (it.pre !== undefined && it.pre !== pre) fail(it, 'pre ' + it.pre + ' vs ' + pre); if (it.per !== per) fail(it, 'per ' + it.per + ' vs ' + per);
    const ds = digits(it.a, it.b, 12); if (!ds.startsWith(it.digits.slice(0, 9))) fail(it, 'digits shown ' + it.digits + ' vs ' + ds);
    if (it.kind === 'barput') { if (it.ans !== ds.substr(pre, per)) fail(it, 'bar key ' + it.ans); const st = txt.match(/Cut 1 m into (\d+)\. Take (\d+) piece/);
      if (st && (+st[1] !== it.b || +st[2] !== it.a)) fail(it, 'story ' + st[0]); if (!(m = txt.match(/(\d+) ÷ (\d+)$/)) || +m[1] !== it.a || +m[2] !== it.b) fail(it, 'a ÷ b shown'); return; }
    if (pre) fail(it, 'line up with a digit first'); if (it.ans !== per) fail(it, 'times key ' + it.ans);
    const tp = txt.match(/reads (0\.\d+\.\.\.) m/); if (tp) { const fq = dec(tp[1]); if (!fq || fq[0] * it.b !== fq[1] * it.a) fail(it, 'tape ' + tp[1] + ' is not ' + it.a + '/' + it.b); } return; }
  if ((m = txt.match(/^(\d+) ÷ (\d+)$/)) && /digits repeat/.test(say)) { const a = +m[1], b = +m[2], ds = digits(a, b, 12), r = dec('0.' + ds + '...');
    if (!r || !near(val(r), a / b)) return fail(it, 'no repeat found'); /* the repeating block */ for (let per = 1; per <= 2; per++) if (ds.slice(0, per).repeat(12).slice(0, 12) === ds) return key(+ds.slice(0, per)); return fail(it, 'repeat has a digit first'); }
  if ((m = txt.match(/^(\d+)\/(\d+) = 0\.\?\?\?\.\.\.$/))) { const ds = digits(+m[1], +m[2], 6); if (!/^(\d)\1+$/.test(ds)) return fail(it, 'not one repeating digit'); return key(+ds[0]); }
  if ((m = txt.match(/^(0\.[\d\[\]]+(?:\.\.\.)?) = (\?|\d+)\/(\?|\d+)$/))) { if (!(f = dec(m[1]))) return fail(it, 'decimal not read'); const v = val(f);
    if (m[2] === '?') return key(v * +m[3]); if (m[3] === '?') return key(+m[2] / v); }
  if (/simplest form/.test(say) && (f = dec(txt))) return one(it, it.opts.map(o => { const q = fracS(o); return q && gcd(q[0], q[1]) === 1 && q[0] * f[1] === q[1] * f[0]; }), 'simplest');
  if (/What does the bar mean/.test(say) && (f = dec(txt))) return one(it, it.opts.map(o => { const q = dec(o); return q && q[0] * f[1] === q[1] * f[0]; }), 'bar');
  hand[say] = (hand[say] || 0) + 1; if (process.env.DBG && say === process.env.DBG) console.log('HAND', JSON.stringify(txt));
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g8-math/est9', 'g8-math/rep9', 'g8-math/pyth9'];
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
