/* 2.0 TEST: the voice reads a fraction as a fraction (G-WATER 2026-12-22, MONDAY section 3: "the voice says 7/12 as a date").
   STAGE.sayable runs inside STAGE.speak, so every lesson, game, help and miss line goes through it. Real dates stay dates.
   Run alone: node v2/tests/sayable.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), vm = require('vm');
module.exports = async function () {
  const out = { fails: [], oks: [] };
  const src = fs.readFileSync(path.join(__dirname, '..', 'app', 'stage', 'stage.js'), 'utf8');
  const box = { document: { querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, documentElement: {} },
    localStorage: { getItem: () => null, setItem() {} }, setTimeout, console };
  box.window = box; vm.createContext(box);
  try { vm.runInContext(src, box); } catch (e) { out.fails.push('stage.js did not load: ' + e.message); return out; }
  const S = box.STAGE;
  if (!S || typeof S.sayable !== 'function') { out.fails.push('STAGE.sayable is missing'); return out; }
  const CASES = [
    ['Steer to 7/12.', 'Steer to 7 twelfths.'], ['1/4 of the rope', '1 fourth of the rope'], ['2 3/4 is 11/4.', '2 and 3 fourths is 11 fourths.'],
    ['Pick 1/2 or 3/2.', 'Pick 1 half or 3 halves.'], ['4.8 / 4 = 1.2', '4.8 divided by 4 = 1.2'], ['3/100 and 7/1000', '3 hundredths and 7 thousandths'],
    ['On 12/21/2026 we go.', 'On 12/21/2026 we go.'], ['Dec 7/12 trip', 'Dec 7/12 trip'], ['−5/8', '−5 eighths']
  ];
  for (const [a, b] of CASES) { const got = S.sayable(a); if (got !== b) out.fails.push('sayable("' + a + '") gave "' + got + '", want "' + b + '"'); }
  if (!out.fails.length) out.oks.push('sayable: fractions read as fractions, dates stay dates (' + CASES.length + ' lines)');
  return out;
};
if (require.main === module) module.exports().then(r => { console.log(JSON.stringify(r, null, 1)); process.exit(r.fails.length ? 1 : 0); });
