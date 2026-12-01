/* Keser Girls 3.0, THE CLASSROOM BOARD (keser/app/board.html; M. Heinemann 2026-11-30: a big House Points screen for the classroom board).
   With MADE-UP girls on a stand-in database and the real girls' records code (server/keser.js), at a classroom board size (1920x1080),
   Chromebook (1366x768) and phone size: the three houses with their points (every 1,000 of a girl's gems = 1 point), a crown on the leader,
   no girl's name anywhere, nothing off the screen, no page errors. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const ROOT = path.join(__dirname, '..', '..');
const K = require(path.join(ROOT, 'server', 'keser.js')), { fake } = require(path.join(ROOT, 'server', 'fakefs.js'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
module.exports = async (browser) => {
  const fails = [], oks = [], out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-board-'));
  cp.execFileSync(process.execPath, [path.join(__dirname, '..', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = 'http://127.0.0.1:' + srv.address().port + '/board.html';
  const shots = path.join(ROOT, 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  const db = fake(); db.databaseId = 'keser';
  [['Shira', 'torah', 2500], ['Rivky', 'torah', 1200], ['Ayelet', 'malchus', 4100], ['Malka', 'kehuna', 999], ['Gone', 'kehuna', 9000]].forEach(([first, house, gems], i) =>
    db.docs.set('girls/g' + i + 'madeup', { first, last: 'Made-up', grade: '4', house, gems, off: first === 'Gone' }));
  try {
    for (const [tag, w, h] of [['board', 1920, 1080], ['chromebook', 1366, 768], ['phone', 390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h } }), pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      await pg.addInitScript(() => { window.KESER_API = 'http://keser-api.test/'; });
      await pg.route('http://keser-api.test/**', async rt => { const res = await K.route(JSON.parse(rt.request().postData() || '{}'), '10.0.2.1', () => db, ''); await rt.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(res) }); });
      const say = m => fails.push('Keser classroom board (' + tag + '): ' + m);
      await pg.goto(url); await pg.waitForFunction(() => [...document.querySelectorAll('.house b')].every(b => b.textContent !== '–'), null, { timeout: 10000 }).catch(() => say('the points did not load'));
      const v = await pg.evaluate(() => ({ pts: [...document.querySelectorAll('.house')].map(x => x.dataset.h + ':' + x.querySelector('b').textContent), lead: [...document.querySelectorAll('.house.lead')].map(x => x.dataset.h),
        text: document.body.innerText, wide: document.documentElement.scrollWidth > innerWidth + 1, tall: document.documentElement.scrollHeight > innerHeight + 1,
        off: [...document.querySelectorAll('.house,button,h1')].filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.left < -1; }).length }));
      if (v.pts.join() !== 'torah:3,malchus:4,kehuna:0') say('the points are wrong (' + v.pts.join() + '); every 1,000 of a girl\'s gems is 1 point, a removed girl counts nothing');
      if (v.lead.join() !== 'malchus') say('the crown is not on the house in the lead (' + v.lead.join() + ')');
      if (/Shira|Rivky|Ayelet|Malka|Made-up/.test(v.text)) say('a girl\'s name shows on the board');
      if (v.wide || v.off) say('something is off the screen'); if (tag !== 'phone' && v.tall) say('the board does not fit the screen');
      if (errs.length) say('page errors: ' + errs.slice(0, 2).join(' | '));
      await pg.waitForTimeout(500); await pg.screenshot({ path: path.join(shots, 'keser-board-' + tag + '.png') });
      await ctx.close();
    }
  } finally { srv.close(); }
  if (!fails.length) oks.push('Keser Girls 3.0 classroom board: the three houses\' points (1,000 gems = 1 point), a crown on the leader, no names, fits a classroom board, a Chromebook and a phone');
  return { fails, oks };
};
