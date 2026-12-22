/* SPACE FOR THE CURRICULUM (HoS 2026-12-01: "I just don't want to run out of space ... I'm going to try to have space for a curriculum
   than from old screenshots"). About 5,500 proof screenshots (530 MB, more than half the project) were taken out of docs/ that day.
   From the date below, no picture file may sit under docs/ except the few kept that day: proof pictures go in the pull request instead
   (commit them on the work branch, link them by commit address, delete them in the last commit; master prompt 5, part 8).
   Real art belongs in art/ (art/README.md), never in docs/. */
const fs = require('fs'), path = require('path');
const FROM = Date.parse('2026-12-02T12:00:00Z');
const KEEP = [];   // the last kept samples were deleted on 2026-12-18 (HoS: "keep this whole program as light as possible")
module.exports = function () {
  const out = { fails: [], oks: [] }, root = path.join(__dirname, '..', '..'), found = [];
  (function walk(d) { let e = []; try { e = fs.readdirSync(path.join(root, d), { withFileTypes: true }); } catch (x) { return; }
    e.forEach(f => { const r = d + '/' + f.name; if (f.isDirectory()) walk(r); else if (/\.(jpe?g|png|webp|gif|bmp|tiff?)$/i.test(f.name) && !KEEP.some(k => k.test(r))) found.push(r); }); })('docs');
  if (!found.length) out.oks.push('no screenshots stored under docs/ (proof pictures live in pull requests)');
  else if (Date.now() < FROM && !process.env.NOPICS_NOW) out.oks.push(found.length + ' picture file(s) under docs/: allowed until 2026-12-02 12:00 UTC, then they must go (master prompt 5)');
  else out.fails.push(found.length + ' picture file(s) under docs/, e.g. ' + found.slice(0, 3).join(', ') + ': screenshots never go into the project; put them in the pull request (master prompt 5, part 8). Real art goes in art/.');
  return out;
};
