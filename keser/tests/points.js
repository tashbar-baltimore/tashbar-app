/* Keser Girls 3.0, THE TEACHERS' HOUSE POINTS APP (keser/app/points/; M. Heinemann 2026-12-01: "a teacher can have the app open on her phone,
   or I can have an app open on my Chromebook ... I can add points accordingly ... it automatically adds on to the keser Learning app").
   With MADE-UP staff and girls on a stand-in database and the real girls' records code (server/keser.js), at Chromebook (1366x768) and phone size:
   a teacher signs in with her staff code; the three banners show the houses' points; +1 / +5 / +10 add to a house; Undo takes it back; "You gave today" counts only her own points;
   the classroom board (/board.html) shows the same totals; a teacher cannot undo another teacher's points; she stays signed in after a reload;
   Sign out goes back to the code pad; nothing off the screen or too small to tap; no girl's name or gems; no page errors. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const ROOT = path.join(__dirname, '..', '..');
const K = require(path.join(ROOT, 'server', 'keser.js')), { fake } = require(path.join(ROOT, 'server', 'fakefs.js'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
module.exports = async (browser) => {
  const fails = [], oks = [], out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-points-'));
  cp.execFileSync(process.execPath, [path.join(__dirname, '..', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const base = 'http://127.0.0.1:' + srv.address().port;
  const shots = path.join(ROOT, 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  try {
    for (const [tag, w, h] of [['chromebook', 1366, 768], ['phone', 390, 844]]) {
      const db = fake(); db.databaseId = 'keser'; const KEY = 'made-up-admin-key-for-tests-0123456789';
      const api = (fn, args) => K.route({ api: 1, keser: fn, args, key: KEY }, '10.0.3.1', () => db, KEY);
      const lead = (await api('firstLead', ['Mrs. Made-up Lead'])).result, LT = (await api('staffSignIn', [lead.code])).result.token;
      const teach = (await api('addStaff', [LT, 'Mrs. Made-up Teacher'])).result;
      [['Shira', 'torah', 2500], ['Ayelet', 'malchus', 1200], ['Malka', 'kehuna', 300]].forEach(([first, house, gems], i) =>
        db.docs.set('girls/g' + i + 'madeup', { first, last: 'Made-up', grade: '4', house, gems }));
      await api('addPoints', [LT, 'kehuna', 10]);   /* the lead added 10 earlier */
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: tag === 'phone' }), pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      await pg.addInitScript(() => { window.KESER_API = 'http://keser-api.test/'; });
      await ctx.route('http://keser-api.test/**', async rt => { const res = await K.route(JSON.parse(rt.request().postData() || '{}'), '10.0.3.2', () => db, ''); await rt.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(res) }); });
      const say = m => fails.push('Keser House Points app (' + tag + '): ' + m);
      const snap = name => pg.waitForTimeout(500).then(() => pg.screenshot({ path: path.join(shots, 'keser-points-' + tag + '-' + name + '.png'), fullPage: true }));
      const nums = () => pg.evaluate(() => [...document.querySelectorAll('.house')].map(x => x.dataset.h + ':' + x.querySelector('.num').textContent).join());
      const tidy = async where => { const r = await pg.evaluate(() => { const vw = innerWidth, bad = [];
          for (const el of document.querySelectorAll('section.on button, .top button, .toast:not([hidden]) button')) { const b = el.getBoundingClientRect(); if (!b.width || el.hidden) continue;
            if (b.left < -1 || b.right > vw + 1) bad.push((el.textContent.trim() || el.getAttribute('aria-label')) + ' is off the screen');
            if (b.height < 40 || b.width < 40) bad.push((el.textContent.trim() || el.getAttribute('aria-label')) + ' is too small to tap'); }
          return { bad, wide: document.documentElement.scrollWidth > vw + 1, text: document.body.innerText }; });
        if (r.wide) say(where + ': the page is wider than the screen'); r.bad.forEach(b => say(where + ': ' + b));
        if (/Shira|Ayelet|Malka|\bgems?\b|\$/i.test(r.text)) say(where + ': a girl\'s name or gems show on the teachers\' screen'); };
      const pad = async code => { for (const d of code) await pg.click('#pad button[data-k="' + d + '"]'); await pg.waitForTimeout(500); };
      const on = () => pg.evaluate(() => (document.querySelector('section.on') || {}).id);

      await pg.goto(base + '/points/'); await pg.waitForSelector('#pad button'); if ((await on()) !== 'signin') say('it does not open on the code pad'); await tidy('sign in'); await snap('1-signin');
      await pad('00000000'); if (!/did not open/.test(await pg.textContent('#msg'))) say('a wrong staff code did not say so');
      await pad(teach.code); await pg.waitForFunction(() => [...document.querySelectorAll('.house .num')].every(b => b.textContent !== '–'), null, { timeout: 8000 }).catch(() => say('the points did not load after sign-in'));
      if ((await nums()) !== 'torah:2,malchus:1,kehuna:10') say('the houses\' points are wrong after sign-in (' + (await nums()) + '): gems points plus the lead\'s +10');
      if (!/Mrs\. Made-up Teacher/.test(await pg.textContent('#whoName')) && tag !== 'phone') say('her name does not show');
      await tidy('the banners'); await snap('2-banners');
      await pg.click('.house[data-h="torah"] button[data-n="5"]'); await pg.waitForFunction(() => document.querySelector('.house[data-h="torah"] .num').textContent === '7', null, { timeout: 5000 }).catch(() => say('+5 did not add to כֶּתֶר תּוֹרָה'));
      if (await pg.isHidden('#toast') || !/\+5 to/.test(await pg.textContent('#toast'))) say('no note "+5 to ..." with Undo after adding');
      await tidy('after +5'); await snap('3-added');
      const board = await (await api('houses', [])).result.houses; if (board.torah !== 7) say('the classroom board did not get the teacher\'s points (' + board.torah + ')');
      await pg.click('.house[data-h="malchus"] button[data-n="1"]'); await pg.waitForTimeout(400);
      await pg.click('#toastUndo'); await pg.waitForFunction(() => document.querySelector('.house[data-h="malchus"] .num').textContent === '1', null, { timeout: 5000 }).catch(() => say('Undo did not take the +1 back'));
      const list = await pg.evaluate(() => [...document.querySelectorAll('#list li')].map(li => li.className + '|' + li.innerText.replace(/\s+/g, ' ') + '|' + !!li.querySelector('[data-undo]')));
      if (list.length !== 3 || !/^undone\|\+1/.test(list[0]) || !/^\|\+5 .*You.*\|true$/.test(list[1]) || !/^\|\+10 .*Mrs\. Made-up Lead.*\|false$/.test(list[2])) say('the latest points list is wrong: ' + JSON.stringify(list));
      await pg.click('.house[data-h="kehuna"] button[data-n="10"]'); await pg.waitForTimeout(400);
      if ((await nums()) !== 'torah:7,malchus:1,kehuna:20') say('the totals are wrong after +10 (' + (await nums()) + ')');
      const today = (await pg.textContent('#today')).replace(/\s+/g, ' ');
      if (!/You gave today: 15 points/.test(today) || !/תּוֹרָה 5/.test(today) || !/מַלְכוּת 0/.test(today) || !/כְּהֻנָּה 10/.test(today)) say('"You gave today" is wrong (her own +5 and +10, not the undone +1 or the lead\'s +10): ' + today);
      await snap('4-latest');
      await pg.reload(); await pg.waitForTimeout(1000); if ((await on()) !== 'points') say('after a reload (opening the app again), she was not kept signed in');
      await pg.click('#out'); await pg.waitForTimeout(300); if ((await on()) !== 'signin') say('Sign out did not go back to the code pad');
      const bd = await ctx.newPage(); await bd.addInitScript(() => { window.KESER_API = 'http://keser-api.test/'; });
      await bd.goto(base + '/board.html'); await bd.waitForFunction(() => [...document.querySelectorAll('.house b')].every(b => b.textContent !== '–'), null, { timeout: 8000 }).catch(() => say('the classroom board did not load'));
      const bn = await bd.evaluate(() => [...document.querySelectorAll('.house')].map(x => x.dataset.h + ':' + x.querySelector('b').textContent).join());
      if (bn !== 'torah:7,malchus:1,kehuna:20') say('the classroom board does not show the teachers\' points (' + bn + ')');
      if (!fs.existsSync(path.join(out, 'points', 'manifest.json')) || !/"start_url": "\/points\/"/.test(fs.readFileSync(path.join(out, 'points', 'manifest.json'), 'utf8'))) say('the app cannot be added to a home screen (no manifest)');
      errs.forEach(e => say('page error: ' + e.slice(0, 160)));
      await ctx.close();
    }
  } finally { srv.close(); }
  if (!fails.length) oks.push('Keser House Points app: a teacher signs in, the three banners show the points, +1/+5/+10 add, Undo takes back, the classroom board shows the same, stays signed in, Sign out; fits a Chromebook and a phone; no girl\'s name or gems');
  return { fails, oks };
};
