/* 2.0 Math status (docs/review-room/STOP-THE-FAILS.md, applied to the 2.0 math lessons; HoS 15 Dec 2026: "how do we stop these fails from happening").
   Only the checks can say ready. For every lesson in v2/tests/g2-math-pv.js this:
     a. plays it with the test kit at 1366x768 (all right) and 390x844 (missing answers on purpose) and counts FAILs;
     b. reads its outside review from docs/v2-math/REVIEWS.json; the review counts only for the same lesson version, a reviewer who did not write it,
        every score 3 or more, no wrong answers, and a proofCheck line for every question with "yes" (does the "How to do it" line alone show the answer?);
     c. checks the multiple-choice questions it met: the right answer may be the longest choice in at most a third of them.
   A lesson is shown "PREVIEW READY" only when a, b and c all pass; otherwise "DRAFT, not reviewed". Nothing typed by hand can make it ready.
   Writes docs/v2-math/STATUS.json and docs/v2-math/STATUS.md. Run it after any change to the engine, the test or the rules, and before every look-page republish:
     node v2/tests/math-status.js            (all lessons; about 40 seconds a lesson)
     MATH_ONLY=g3-math/frac3e node v2/tests/math-status.js   (some lessons; the others keep their last line) */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const R = path.join(__dirname, '..', '..'), TEST = path.join(__dirname, 'g2-math-pv.js');
const OUTJ = path.join(R, 'docs', 'v2-math', 'STATUS.json'), OUTM = path.join(R, 'docs', 'v2-math', 'STATUS.md'), REV = path.join(R, 'docs', 'v2-math', 'REVIEWS.json');
const sha = files => { const h = crypto.createHash('sha256'); files.forEach(f => h.update(fs.readFileSync(f))); return h.digest('hex').slice(0, 12); };
const pages = [...fs.readFileSync(TEST, 'utf8').matchAll(/\{ page: '([^']+)', minPaid/g)].map(m => m[1]);
const fileOf = p => path.join(R, 'v2', 'app', p.includes('/') ? p : 'g2-math/' + p);
const engine = sha(['v2/app/g2-math/pv.js', 'v2/app/g2-math/pv.css', 'v2/app/stage/stage.js', 'v2/app/stage/stage.css'].map(f => path.join(R, f)));

function reviewOk(rv, version) {
  if (!rv) return 'no outside review';
  if (rv.version !== version) return 'review is for an older version';
  if (!rv.by || rv.wroteIt !== false) return 'reviewer must be a session that did not write it';
  const sc = Object.values(rv.scores || {}); if (sc.length < 9) return 'review needs all 9 scores';
  if (sc.some(v => v < 3)) return 'a score is below 3';
  if (rv.wrongAnswers !== 0) return 'review found a wrong answer';
  if (!Array.isArray(rv.proofCheck) || !rv.proofCheck.length) return 'proofCheck missing';
  if (rv.proofCheck.some(q => q.yes !== true)) return 'a "How to do it" line does not show the answer';
  return '';
}

(async () => {
  const { chromium } = require('playwright');
  const only = process.env.MATH_ONLY ? process.env.MATH_ONLY.split(',') : null;
  const prev = fs.existsSync(OUTJ) ? JSON.parse(fs.readFileSync(OUTJ, 'utf8')) : { lessons: {} };
  const reviews = fs.existsSync(REV) ? JSON.parse(fs.readFileSync(REV, 'utf8')) : {};
  const mod = require(TEST), b = await chromium.launch(), lessons = prev.lessons || {};
  for (const p of pages.filter(p => !only || only.includes(p))) {
    process.env.G2ONLY = p;
    const version = sha([fileOf(p) + '.js', fileOf(p) + '.html']);
    let r; try { r = await mod(b); } catch (e) { r = { fails: ['test crashed: ' + String(e.message).slice(0, 120)], oks: [], picks: [] }; }
    const picks = r.picks || [], longest = picks.filter(q => { const L = q.opts.map(o => String(o.name ? o.say : o).length); return L[q.right] === Math.max(...L) && L.filter(x => x === L[q.right]).length === 1; }).length;
    const longOk = !picks.length || longest <= picks.length / 3;
    if (process.env.SHOW_LONGEST) picks.forEach(q => { const L = q.opts.map(o => String(o.name ? o.say : o).length); if (L[q.right] === Math.max(...L)) console.log('  LONGEST', q.id, '|', q.say, '|', q.opts.map((o, i) => (i === q.right ? '*' : '') + (o.name ? o.say : o)).join(' / ')); });
    const why = reviewOk(reviews[p], version), played = r.fails.length === 0;
    const ready = played && !why && longOk;
    lessons[p] = { version, engine, fails: r.fails.length, failList: r.fails.slice(0, 5), played: played ? { by: 'v2/tests/g2-math-pv.js', sizes: '1366x768 all right; 390x844 with misses', date: new Date().toISOString().slice(0, 10) } : null,
      reviewed: !why, reviewNote: why || 'ok', picks: picks.length, rightIsLongest: longest, longestOk: longOk, shown: ready ? 'PREVIEW READY' : 'DRAFT, not reviewed' };
    console.log(p, lessons[p].shown, 'fails', r.fails.length, 'review:', why || 'ok', 'longest', longest + '/' + picks.length);
  }
  await b.close();
  for (const p of Object.keys(lessons)) if (lessons[p].engine !== engine && !(only && only.includes(p))) { lessons[p].shown = 'DRAFT, not reviewed'; lessons[p].reviewNote = 'engine changed since its last run: run math-status again'; }
  fs.writeFileSync(OUTJ, JSON.stringify({ engine, lessons }, null, 1) + '\n');
  const rows = Object.keys(lessons).sort().map(p => { const l = lessons[p]; return `| ${p} | ${l.version} | ${l.fails} | ${l.reviewed ? 'yes' : 'no'} | ${l.played ? 'yes' : 'no'} | ${l.rightIsLongest}/${l.picks}${l.longestOk ? '' : ' (too often)'} | **${l.shown}** | ${l.reviewNote} |`; });
  const ready = Object.values(lessons).filter(l => l.shown === 'PREVIEW READY').length;
  fs.writeFileSync(OUTM, `# 2.0 Math lesson status (written by v2/tests/math-status.js; do not edit by hand)\n\n${ready} ready, ${rows.length - ready} drafts.\n\n| Lesson | Version | FAILs | Reviewed | Played | Right answer longest | Shown | Note |\n|---|---|---|---|---|---|---|---|\n${rows.join('\n')}\n`);
  console.log(`${ready} ready, ${rows.length - ready} drafts`);
})();
