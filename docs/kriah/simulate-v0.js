/* Made-up boys for the Kriah brain (no real student data). Each boy has ONE hidden problem; the brain never sees it.
   We let each boy learn for 21 days and check that the brain names his real hole, and that a boy with no problem gets
   no false alarm. Run: node docs/kriah/simulate.js   (add -v to see each boy's sessions and gap map) */
const Kriah = require('./engine-v0.js');
const L = require('./ladder-v0.js');
const STEP = Object.fromEntries(L.STEPS.map(s => [s.id, s]));
let seed = +(process.argv.find(a => /^\d+$/.test(a)) || 7); const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// A boy: what he already knows (by stage), how fast he learns, and his hidden problem.
function boy(name, hidden, startStage) {
  const k = {}, last = {};
  const know = it => { if (k[it.id] == null) k[it.id] = STEP[it.step].stage <= startStage ? 0.9 : 0.05; return k[it.id]; };
  return { name, hidden, answer(it, mode, day, options) {
    let kn = know(it);
    if (hidden === 'FORGET' && last[it.id] != null && day - last[it.id] >= 2) kn = k[it.id] = kn * 0.45;
    last[it.id] = day;
    k[it.id] = kn + 0.3 * (1 - kn);                  // every time he sees it, he learns a bit
    if (mode === 'teach') return null;
    let p = 0.3 + 0.67 * kn;
    const t = STEP[it.step].target * 1000; let ms = t * (1.6 - 0.9 * kn) * (0.85 + 0.3 * rnd());
    let wrongCode = null;
    const isTwin = x => ['ב', 'כ'].includes(x) || ['kometz', 'patach'].includes(x);
    if (hidden === 'TWIN' && (isTwin(it.letter) || isTwin(it.nekuda))) { p = Math.min(p, 0.5); wrongCode = options.find(o => /TWIN/.test(o.code) && /[בכ]|kometz|patach/.test(o.code)); }
    if (hidden === 'EAR' && (it.step === 'E3' || it.step === 'E4' || it.step[0] === 'B')) p = Math.min(p, 0.35);
    if (hidden === 'MEMORY' && it.real === false) { p = Math.min(p, 0.35); wrongCode = options.find(o => o.code === 'GUESS'); }
    if (hidden === 'MEMORY' && it.real === true && /^[CRF]/.test(it.step)) p = 0.95;
    if (hidden === 'SLOW') ms *= 2.2;
    const ok = rnd() < p;
    if (!ok && !wrongCode) { const wrong = options.filter(o => o.code !== 'RIGHT'); wrongCode = wrong[(rnd() * wrong.length) | 0]; }
    return { ok, ms: Math.round(ms), code: ok ? null : wrongCode && wrongCode.code };
  } };
}

function run(b, days, verbose) {
  const K = Kriah.create(); const orig = Math.random; Math.random = rnd;
  for (let day = 1; day <= days; day++) {
    if (day % 7 === 6) continue;                      // Shabbos: no practice (gaps are real life, and they test memory)
    const plan = K.plan(day, { adult: true });
    plan.forEach(p => { const it = K.items.find(i => i.id === p.item); const r = b.answer(it, p.mode, day, K.options(p.item));
      K.record(Object.assign({ item: p.item, mode: p.mode, day }, r || { ok: true, ms: 0 })); });
    if (!K.state.placed) K.finishPlacement();
    if (verbose && day % 5 === 0) console.log('  day ' + day + ': ' + plan.length + ' items; top hole now: ' + ((K.holes()[0] || {}).type || 'none'));
  }
  Math.random = orig; return K;
}

const BOYS = [boy('Boy A (no problem)', null, 2), boy('Boy B', 'TWIN', 2), boy('Boy C', 'EAR', 2), boy('Boy D', 'MEMORY', 3), boy('Boy E', 'SLOW', 2), boy('Boy F', 'FORGET', 2)];
if (process.argv.includes('--all')) {   // 15 classes of 6 boys each: how often does the brain read a boy right?
  const { execFileSync } = require('child_process'); let miss = 0, n = 0;
  [7, 11, 23, 99, 5, 42, 1234, 777, 31, 2026, 8, 64, 300, 4096, 55].forEach(sd => { let out = '';
    try { out = execFileSync(process.execPath, [__filename, String(sd)]).toString(); } catch (e) { out = e.stdout.toString(); }
    out.split('\n').forEach(l => { if (/^(OK|MISS)/.test(l)) { n++; if (/^MISS/.test(l)) { miss++; console.log('seed ' + sd + ': ' + l); } } }); });
  console.log((n - miss) + ' of ' + n + ' boys read right.'); process.exit((n - miss) / n >= 0.95 ? 0 : 1);
}
const verbose = process.argv.includes('-v'); let bad = 0;
BOYS.forEach(b => {
  const K = run(b, 21, verbose); const H = K.holes(); const types = [...new Set(H.map(h => h.type))];
  const found = b.hidden ? types.includes(b.hidden) || (b.hidden === 'SLOW' && types.includes('ASK-ADULT')) : !types.some(t => t !== 'SLOW');
  if (!found) bad++;
  console.log((found ? 'OK   ' : 'MISS ') + b.name + (b.hidden ? ' (hidden: ' + b.hidden + ')' : '') + ' -> brain found: ' + (types.join(', ') || 'no hole'));
  H.slice(0, 2).forEach(h => console.log('       ' + h.type + ' at ' + h.where + ': ' + h.evidence));
  if (verbose) K.report().map.forEach(m => console.log('       ' + m.light.padEnd(8) + m.step + '  ' + m.can));
});
console.log(bad ? bad + ' boy(s) misread' : 'All boys read right.'); process.exit(bad ? 1 : 0);
