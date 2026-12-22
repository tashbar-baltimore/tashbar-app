/* v2/tests/trade-words.js: place-value trade words must be exact (audit lead 2026-12-20, Grade 2 One Van: "13 ones became a tray").
   Only 10 ones make a ten (a tray), and only 10 tens make a hundred (a box). A line that says any other number of ones or tens
   "became / make / turn into" one ten or hundred is wrong, and so is the bare shorthand "trade the ten" with no numbers.
   Scans every lesson and game file under v2/app. Run alone: node v2/tests/trade-words.js. Returns { fails, oks }. */
const fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app');
const ONE = '(?:a|one|1|a new)';
const BAD = [
  new RegExp('\\b(\\d+) ones? (?:became|become|becomes|make|makes|made|turn into|turned into|are|is) ' + ONE + ' (?:tray|ten|rod|stick)\\b(?! and \\d)', 'gi'),
  new RegExp('\\b(\\d+) tens? (?:became|become|becomes|make|makes|made|turn into|turned into|are|is) ' + ONE + ' (?:box|hundred|flat)\\b(?! and \\d)', 'gi')
];
const SHORT = /trade the (?:ten|hundred)\b|the traded 1\b/gi;
function scan(text) {
  const found = [];
  BAD.forEach(re => { re.lastIndex = 0; let m; while ((m = re.exec(text))) if (+m[1] !== 10) found.push(m[0]); });
  let m; SHORT.lastIndex = 0; while ((m = SHORT.exec(text))) found.push(m[0]);
  return found;
}
function walk(d, out) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p, out); else if (/\.(js|html)$/.test(e.name)) out.push(p); }); return out; }
module.exports = async function () {
  const out = { fails: [], oks: [] };
  /* the check itself: right lines pass, the known wrong lines fail */
  const good = ['13 ones: 10 make a new tray, 3 stay.', '10 ones make a tray.', '12 ones is 1 ten and 2 ones.', '10 tens make a box.'];
  const wrong = ['13 ones became a tray: 73.', '12 ones make 1 ten', '11 tens become a hundred', 'Write 2, trade the ten.', 'Tens: the traded 1, plus 4'];
  good.forEach(t => { if (scan(t).length) out.fails.push('trade-words check flags a right line: ' + t); });
  wrong.forEach(t => { if (!scan(t).length) out.fails.push('trade-words check misses a wrong line: ' + t); });
  let files = 0;
  walk(APP, []).forEach(f => { if (/LADDER\.json|program[\\/]data\.js/.test(f)) return; files++;
    scan(fs.readFileSync(f, 'utf8')).forEach(x => out.fails.push(path.relative(APP, f) + ': "' + x + '" (only 10 ones make a ten; say how many stay)')); });
  if (!out.fails.length) out.oks.push('trade words exact in ' + files + ' files');
  return out;
};
if (require.main === module) module.exports().then(r => { console.log(r.fails.length ? r.fails.join('\n') : r.oks.join('\n')); process.exit(r.fails.length ? 1 : 0); });
