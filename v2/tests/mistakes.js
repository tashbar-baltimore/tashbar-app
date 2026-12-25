/* v2/tests/mistakes.js: J1 (2026-12-18): MISTAKES.md as checks, on every 2.0 lesson on the engine.
   1. docs/v2-all/program/mistakes.js draws every lesson's questions many times, no browser, and finds: a wrong choice that is
      also right; the answer always in one place, the middle number or (too often) the longest; an answer that never changes;
      today's skill missing from the mixed review; an answer the keypad cannot type; the same question twice in a row.
      A lesson may not have more of any kind than docs/v2-all/program/mistakes-baseline.json lists for it (what was already
      built on 2026-12-18; it may only go down). A new lesson must have none. A lesson the check cannot read fails too.
   2. docs/v2-all/program/decodable.py: no Word Study Level 2 word a boy reads that his book has not taught yet (MISTAKES 0a).
   How to see a lesson's list: node docs/v2-all/program/mistakes.js g3-math/col3 -v */
const path = require('path'), cp = require('child_process'), fs = require('fs');
const R = path.join(__dirname, '..', '..'), P = path.join(R, 'docs', 'v2-all', 'program');
module.exports = async function () {
  const out = { fails: [], oks: [] };
  let rep;
  try { rep = JSON.parse(cp.execFileSync(process.execPath, [path.join(P, 'mistakes.js'), '--json'], { encoding: 'utf8', maxBuffer: 1 << 26 })); }
  catch (e) { try { rep = JSON.parse(e.stdout); } catch (e2) { out.fails.push('MISTAKES check could not run: ' + String(e.message || e).slice(0, 200)); return out; } }
  const base = JSON.parse(fs.readFileSync(path.join(P, 'mistakes-baseline.json'), 'utf8'));
  let n = 0, worse = 0;
  for (const [pg, r] of Object.entries(rep)) {
    if (r.errors.length) { worse++; out.fails.push(`MISTAKES ${pg}: the check could not read it (${r.errors[0].slice(0, 160)}); make it load in node docs/v2-all/program/mistakes.js ${pg} -v`); }
    const b = base[pg] || {};
    for (const [code, k] of Object.entries(r.codes)) { n += k;
      if (k > (b[code] || 0)) { worse++; out.fails.push(`MISTAKES ${pg}: ${k} × ${code} (allowed ${b[code] || 0}): ` + r.fail.filter(x => x.startsWith(code + ' ')).slice(0, 3).join(' | ').slice(0, 500) + ` (node docs/v2-all/program/mistakes.js ${pg} -v)`); } }
  }
  const was = Object.values(base).reduce((s, o) => s + Object.values(o).reduce((a, c) => a + c, 0), 0);
  if (!worse) out.oks.push(`MISTAKES check: ${Object.keys(rep).length} lessons, ${n} left to fix (baseline ${was}), none new`);
  /* words not taught yet (Word Study Level 2) */
  /* FIX-WS2-0A-2: only a missing python3 skips; decodable.py failing (e.g. its word list is not in this checkout) is a FAIL, never a quiet skip */
  let dec = null, broke = ''; try { dec = cp.execFileSync('python3', [path.join(P, 'decodable.py')], { encoding: 'utf8', maxBuffer: 1 << 24, stdio: ['ignore', 'pipe', 'pipe'] }); }
  catch (e) { if (e.code !== 'ENOENT') broke = String(e.stderr || e.message).trim().split('\n').pop(); }
  if (broke) out.fails.push('Words not taught yet: decodable.py did not run (' + broke.slice(0, 200) + ')');
  else if (dec == null) out.oks.push('Words not taught yet: python3 not found here, skipped');
  else { const bad = [...dec.matchAll(/^## (.+?): (\d+) words he reads/gm)].filter(m => +m[2] > 0);
    if (bad.length) out.fails.push('Words not taught yet (MISTAKES 0a): ' + bad.map(m => `${m[1]}: ${m[2]}`).join('; ').slice(0, 400) + ' (python3 docs/v2-all/program/decodable.py)');
    else out.oks.push('Words not taught yet: none in Word Study Level 2'); }
  return out;
};
if (require.main === module) module.exports().then(r => { r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); });
