/* docs/v2-all/program/rr2stage.js (seat RD-CORE, 2026-12-22): each Review Room lesson (review-room/lessons/T-NNNN.json, the 2.0
   reading plan) becomes a page on the shared stage: v2/app/reading/tNNNN.html + tNNNN.js, played by v2/app/reading/rd-room.js.
   The lesson data is copied as it is (reviewed Review Room data); pictures become /pics/<name>.webp so v2/build.js ships them.
   Usage: node docs/v2-all/program/rr2stage.js [T-0001 ...]   (default: all but T-0002, the Grade 1 phonics draft) */
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..', '..'), RR = path.join(R, 'review-room', 'lessons'), OUT = path.join(R, 'v2', 'app', 'reading');
const ext = n => ['webp', 'png', 'jpg'].find(e => fs.existsSync(path.join(R, 'art', 'pics', n + '.' + e)));
const rows = {}; for (const x of JSON.parse(fs.readFileSync(path.join(RR, 'index.json'), 'utf8'))) rows[x.job] = { grade: String(x.grade) };
const want = process.argv.slice(2);
const FLOOR = {}; try { JSON.parse(fs.readFileSync(path.join(__dirname, 'rr-tower-map.json'), 'utf8')).forEach(m => { FLOOR[m[0]] = m[1]; }); } catch (e) {}   /* its Word Tower floor (rr2tower.js) */
const ids = fs.readdirSync(RR).filter(f => /^T-\d{4}\.json$/.test(f)).map(f => f.slice(0, 6)).filter(t => want.length ? want.includes(t) : t !== 'T-0002');
for (const t of ids) {
  const L = JSON.parse(fs.readFileSync(path.join(RR, t + '.json'), 'utf8')), name = 't' + t.slice(2), info = rows[t] || {};
  const fix = o => { if (Array.isArray(o)) return o.map(fix); if (o && typeof o === 'object') { const c = {}; for (const k of Object.keys(o)) c[k] = (k === 'pic' && typeof o[k] === 'string') ? (ext(o[k]) ? '/pics/' + o[k] + '.' + ext(o[k]) : (() => { throw new Error(t + ': no picture ' + o[k]); })()) : fix(o[k]); return c; } return o; };
  const data = { id: 'rd-' + name, rr: t, version: (L.meta || {}).version, skill: (L.skill || {}).iCan, builds: (L.skill || {}).buildsOn || (L.skill || {}).builds || '', grade: info.grade, home: (L.nextDay && (L.nextDay.home || L.nextDay.say)) || '', scenes: fix(L.scenes) };
  /* RR-PLAYER 2026-12-22: Tomorrow's story (unseen, today's skill, reviewed) joins the check bank, so a new set after a miss is new */
  const nd = [].concat(L.nextDay || []).filter(x => x && x.text && (x.asks || x.ask)); if (nd.length) data.next = fix(nd.map(x => ({ text: x.text, pic: x.pic, alt: x.alt, asks: x.asks || [x.ask] })));
  /* mixed review: one case question from each of the 3 lessons before it in his grade (index order), else the grade below */
  const idx = JSON.parse(fs.readFileSync(path.join(RR, 'index.json'), 'utf8')).filter(x => /^read/i.test(String(x.subject || '')) && x.job !== 'T-0002');
  const me = idx.findIndex(x => x.job === t), g = +info.grade, before = idx.slice(0, me).filter(x => +x.grade === g).reverse().concat(idx.filter(x => +x.grade === g - 1).reverse()).slice(0, 3);
  data.mix = before.map(x => { const o = JSON.parse(fs.readFileSync(path.join(RR, x.job + '.json'), 'utf8')), c = o.scenes.find(s => s.type === 'case'); if (!c) return null; const a = c.asks.find(a => a.choices) || c.asks[0]; return fix({ from: x.job, text: c.text, pic: c.pic, alt: c.alt, ask: a }); }).filter(Boolean);
  const title = (L.book && L.book.title) || (L.scenes[0] && L.scenes[0].title) || t;
  fs.writeFileSync(path.join(OUT, name + '.js'), `/* v2/app/reading/${name}.js: Reading Grade ${info.grade || '?'}, Review Room ${t} (version ${data.version}) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/${t}.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign(${FLOOR['reading/' + name] ? `{ code: '${FLOOR['reading/' + name]}', game: { game: 'word-tower', skill: '${FLOOR['reading/' + name]}' } }` : '{}'}, ${JSON.stringify(data, null, 1)}));
`);
  fs.writeFileSync(path.join(OUT, name + '.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Grade ${info.grade || ''} Reading · ${title.replace(/[<>&]/g, '')}</title>
<link rel="stylesheet" href="../stage/stage.css"><link rel="stylesheet" href="../stage/pv.css">
</head><body>
<div id="app"></div>
<script src="../stage/stage.js"></script><script src="../stage/pv.js"></script><script src="rd-room.js"></script><script src="${name}.js"></script>
</body></html>
`);
  console.log(name, 'grade', info.grade, title);
}
