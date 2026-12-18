/* v2/tests/game-mistakes.js: MISTAKES.md as checks on every 2.0 game bank (seat claude/claim-v2fix-1, 2026-12-18; Prompt A step 1).
   docs/v2-all/program/game-mistakes.js reads every item of every level through the bank's own item()/judge() and finds: two choices
   (G0b), a missing right answer or two same choices (G3), one answer most of the time (G3d), a fixed button almost never right (G118),
   the right one the only longest (G7c), the same question twice in a level (G3f), fixed order with the right one in one place (G3c).
   What is already built is the baseline (game-mistakes-baseline.json): a game may not get worse, and the numbers may only go down.
   A game's list: node docs/v2-all/program/game-mistakes.js <game> -v */
const path = require('path'), cp = require('child_process'), fs = require('fs');
const P = path.join(__dirname, '..', '..', 'docs', 'v2-all', 'program');
module.exports = async function () {
  const out = { fails: [], oks: [] };
  let rep;
  try { rep = JSON.parse(cp.execFileSync(process.execPath, [path.join(P, 'game-mistakes.js'), '--json'], { encoding: 'utf8', maxBuffer: 1 << 26 })); }
  catch (e) { out.fails.push('Game MISTAKES check could not run: ' + String(e.message || e).slice(0, 200)); return out; }
  const base = JSON.parse(fs.readFileSync(path.join(P, 'game-mistakes-baseline.json'), 'utf8'));
  let n = 0, worse = 0;
  for (const [g, r] of Object.entries(rep)) {
    if (r.errors.length) { worse++; out.fails.push(`Game MISTAKES ${g}: the check could not read its bank (${r.errors[0].slice(0, 160)}); node docs/v2-all/program/game-mistakes.js ${g} -v`); }
    const b = base[g] || {};
    for (const [code, k] of Object.entries(r.codes)) { n += k;
      if (k > (b[code] || 0)) { worse++; out.fails.push(`Game MISTAKES ${g}: ${k} × ${code} (allowed ${b[code] || 0}): ` + r.fail.filter(x => x.startsWith(code + ' ')).slice(0, 3).join(' | ').slice(0, 500) + ` (node docs/v2-all/program/game-mistakes.js ${g} -v)`); } }
  }
  if (!worse) out.oks.push(`Game MISTAKES check: ${Object.keys(rep).length} game banks, ${n} left to fix, none new`);
  return out;
};
if (require.main === module) module.exports().then(r => { r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); });
