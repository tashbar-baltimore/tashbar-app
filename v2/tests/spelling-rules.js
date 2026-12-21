/* v2/tests/spelling-rules.js: A SPELLING RULE IS NEVER SAID AS ALWAYS WHEN IT IS ONLY MOSTLY (audit lead 2026-12-20: Grade 2 Word Study
   "Short a or i, then l at the end? Write ll." while pal, gal and nil have one l; Grade 1 ws5b already says "often, not always").
   In every Word Study file, a general line about a doubled last letter (then l, f or s at the end ... ll, ff or ss, with no word after
   it) must say "most often", "often" or "usually". A line that explains one word ("ll. will.") is true as it stands.
   Run alone: node v2/tests/spelling-rules.js. Returns { fails, oks }. */
const fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app');
module.exports = async function () {
  const out = { fails: [], oks: [] }; let lines = 0, files = 0;
  const RULE = /then [lfs] at the end[?:]\s*(most often,?\s*|often,?\s*|usually,?\s*)?(write\s*)?(<b>)?(ll|ff|ss)(<\/b>)?\.?$/i, HEDGE = /\b(most often|often|usually|most short words)\b/i;
  for (const d of fs.readdirSync(APP).filter(x => /-words$/.test(x))) for (const f of fs.readdirSync(path.join(APP, d)).filter(x => x.endsWith('.js'))) {
    files++; const t = fs.readFileSync(path.join(APP, d, f), 'utf8'), re = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/g; let m;
    while ((m = re.exec(t))) { const s = (m[1] != null ? m[1] : m[2]).trim(); if (!RULE.test(s)) continue; lines++;
      if (!HEDGE.test(s)) out.fails.push(`${d}/${f}: "${s.slice(0, 90)}" says it as always (pal, gal and nil have one l): say "most often"`); }
  }
  if (!files) out.fails.push('spelling-rules: no Word Study files found');
  if (!out.fails.length) out.oks.push(`spelling rules: ${lines} doubled-ending rule lines in ${files} Word Study files, each says "most often"`);
  return out;
};
if (require.main === module) module.exports().then(r => { console.log(r.fails.length ? 'FAILS\n' + r.fails.join('\n') : r.oks.join('\n')); process.exit(r.fails.length ? 1 : 0); });
