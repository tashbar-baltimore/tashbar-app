/* v2/tests/tworight.js: CHECK2 (PROMPT-V6 2b): the two-right check on every grammar, reading and Word Study lesson
   (docs/v2-all/program/tworight.js). A lesson may not have more "also right?" builds, sort cards or tap cards than
   docs/v2-all/program/tworight-baseline.json lists for it (that list holds what was already built on 2026-12-18 and may only go down);
   a new lesson must have none. Fix: add the other right answer to alt, or put it in the lesson's C.notRight with why it is not right,
   or mark a build whose order is fixed by its meaning { one: 'time order' }. No browser needed. */
const path = require('path'), cp = require('child_process'), fs = require('fs');
const R = path.join(__dirname, '..', '..'), P = path.join(R, 'docs', 'v2-all', 'program');
module.exports = async function () {
  const out = { fails: [], oks: [] };
  let rep; try { rep = JSON.parse(cp.execFileSync(process.execPath, [path.join(P, 'tworight.js'), '--json'], { encoding: 'utf8', maxBuffer: 1 << 26 })); }
  catch (e) { out.fails.push('Two-right check could not run: ' + String(e).slice(0, 200)); return out; }
  const base = JSON.parse(fs.readFileSync(path.join(P, 'tworight-baseline.json'), 'utf8'));
  let n = 0, worse = 0;
  for (const [pg, r] of Object.entries(rep)) { const k = r.fail.length, b = base[pg] || 0; n += k;
    if (k > b) { worse++; out.fails.push(`Two-right ${pg}: ${k} builds or cards that may have a second right answer (allowed ${b}): ` + r.fail.slice(0, 3).map(x => x.replace(/^C\./, '')).join(' | ').slice(0, 600) + ' (node docs/v2-all/program/tworight.js ' + pg + ' -v)'); } }
  if (!worse) out.oks.push(`Two-right check: ${Object.keys(rep).length} lessons, ${n} left to fix (baseline ${Object.values(base).reduce((a, b) => a + b, 0)}), none new`);
  return out;
};
if (require.main === module) module.exports().then(r => { r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); });
