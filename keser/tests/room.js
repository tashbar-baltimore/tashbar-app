/* Keser Girls 3.0, HER CROWN & TROPHY ROOM (keser/app/room/; M. Heinemann 2026-12-01: "gems and badges and trophies, and ... their own place where
   they could go and look at all the things that they've earned so far"; "a combo with the crown room and the trophy room"; jewel levels).
   Played by a MADE-UP girl at Chromebook (1366x768) and phone size, against the real girls' records code (server/keser.js) on a stand-in database:
   - her room shows her crown with a jewel for each jewel level she reached (shining at Crown), her jewel level and how close the next one is, days in a row, lessons,
     right answers, the twelve badges (earned and how close) and the trophies (earned and locked);
   - finishing her 10th lesson pops up "New badge! Busy Bee", a tap opens her room, and the new jewel is in her crown;
   - her world and home have a door to the room; without a sign-in the room asks her to sign in;
   - nothing off the screen or wider than it; no page errors. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const ROOT = path.join(__dirname, '..', '..');
const K = require(path.join(ROOT, 'server', 'keser.js')), { fake } = require(path.join(ROOT, 'server', 'fakefs.js'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
module.exports = async (browser) => {
  const fails = [], oks = [], out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-room-'));
  cp.execFileSync(process.execPath, [path.join(__dirname, '..', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const shots = path.join(ROOT, 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  try {
    for (const [tag, w, h] of [['chromebook', 1366, 768], ['phone', 390, 844]]) {
      const db = fake(); db.databaseId = 'keser';
      const api = (fn, args) => K.route({ api: 1, keser: fn, args }, '10.0.5.' + (tag === 'phone' ? 2 : 1), () => db, '');
      const su = (await api('signUp', [{ first: 'Tova', last: 'Made-up', grade: '5', code: '2468', house: 'torah' }])).result;
      const gd = db.docs.get('girls/' + su.me.id), fin = {}; for (let i = 0; i < 9; i++) fin['lesson' + i] = 1;
      Object.assign(gd, { gems: 420, fin, rights: 57, best: 3, goals: 1, chests: 0, badges: { first: 1, goal: 1, streak3: 1 } });
      const say = m => fails.push('Keser My Room (' + tag + '): ' + m);
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: tag === 'phone' }), errs = [];
      await ctx.addInitScript(() => { window.KESER_API = 'http://keser-api.test/'; });
      await ctx.route('http://keser-api.test/**', async rt => { const res = await K.route(JSON.parse(rt.request().postData() || '{}'), '10.0.5.9', () => db, ''); await rt.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(res) }); });
      const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/WebGL|GL Driver/i.test(m.text())) errs.push(m.text()); });
      const fits = async where => { const r = await pg.evaluate(() => { const bad = []; document.querySelectorAll('button,a.k-btn,a.k-chip,.badge,.trophy').forEach(b => { if (b.closest('[hidden]') || b.hidden) return; const q = b.getBoundingClientRect(); if (!q.width) return;
          if (q.right > innerWidth + 1 || q.left < -1) bad.push((b.textContent || b.id).trim().slice(0, 40) + ' is off the screen'); }); return { bad, wide: document.documentElement.scrollWidth > innerWidth + 1 }; });
        r.bad.forEach(b => say(where + ': ' + b)); if (r.wide) say(where + ': wider than the screen'); };
      /* without a sign-in */
      await pg.goto(url + 'room/'); await pg.waitForTimeout(400);
      if (!/Sign in to see your room/.test(await pg.textContent('#room'))) say('without a sign-in the room does not ask her to sign in');
      /* signed in */
      await pg.evaluate(([t, me]) => { sessionStorage.setItem('keser.girl', t); sessionStorage.setItem('keser.me', JSON.stringify(me)); }, [su.token, su.me]);
      await pg.goto(url + 'room/'); await pg.waitForSelector('.badge', { timeout: 8000 }).catch(() => say('the room did not open'));
      const R = await pg.evaluate(() => ({ jewels: document.querySelectorAll('.crown .jw.on').length, sockets: document.querySelectorAll('.crown .jw').length, lvl: document.querySelector('.lvlhead b').textContent,
        next: document.querySelectorAll('.tonext')[1].textContent, badges: document.querySelectorAll('.badge').length, on: [...document.querySelectorAll('.badge.on')].map(b => b.dataset.b).join(),
        busy: document.querySelector('.badge[data-b="lessons10"]').textContent, tro: document.querySelectorAll('.trophy').length, tOn: [...document.querySelectorAll('.trophy.on')].map(t => t.dataset.t).join(),
        stats: document.querySelector('.stats').innerText.replace(/\s+/g, ' '), count: document.querySelector('.count').textContent }));
      if (R.sockets !== 5 || R.jewels !== 2) say('her crown should have 5 settings and 2 level jewels, Amethyst and Sapphire (got ' + R.sockets + ', ' + R.jewels + ')');
      if (R.lvl !== 'Sapphire' || !/280 more gems to Emerald/.test(R.next)) say('her level should be Sapphire, 280 more gems to Emerald (got ' + R.lvl + ' / ' + R.next + ')');
      if (R.badges !== 12 || R.on !== 'first,streak3,goal' || !/9 of 10/.test(R.busy)) say('the badge wall is wrong: ' + JSON.stringify([R.badges, R.on, R.busy]));
      if (R.tro !== 7 + (await pg.evaluate(() => document.querySelectorAll('.trophy.empty').length)) || R.tOn !== 'level-amethyst,level-sapphire') say('the trophies are wrong: ' + JSON.stringify([R.tro, R.tOn]));
      if (!/57 right answers/.test(R.stats) || !/9 lessons finished/.test(R.stats) || !/2 trophies/.test(R.stats)) say('her numbers are wrong: ' + R.stats);
      if (!/Tova, your crown has 2 of 5 jewels\. Reach Emerald to add the next jewel/.test(R.count)) say('the crown line is wrong: ' + R.count);
      await fits('the room'); await pg.waitForTimeout(1600); await pg.screenshot({ path: path.join(shots, 'keser-room-' + tag + '-1-room.png'), fullPage: true });
      /* HER GEM SHOP (M. Heinemann 2026-12-02): she buys a daybed with her gems; it goes into her room; her level and house points stay */
      const sp = async () => (await pg.textContent('#shop .spend b')).trim();
      if (await sp() !== '420' || (await pg.$$('#items .item')).length !== 5 || !/30 more gems/.test(await pg.textContent('[data-item="wall-gold"]'))) say('the Gem Shop should open on the 5 walls with 420 gems to spend, Royal gold 30 more gems away');
      await pg.click('[data-tab="bed"]'); await pg.click('[data-buy="bed-day"]');
      if (!(await pg.isVisible('#ask')) || !/Buy the Daybed with pillows\?/.test(await pg.textContent('#askT')) || !/350.*70 left/.test(await pg.textContent('#askS'))) say('tapping Buy does not ask "Buy the Daybed with pillows?" with its price and what is left');
      if (!(await pg.$('#askPic svg.scene'))) say('the Buy card does not show her room with the daybed in it');
      await fits('the Buy card'); await pg.screenshot({ path: path.join(shots, 'keser-room-' + tag + '-5-buy.png') });
      await pg.click('#askYes'); await pg.waitForSelector('#toast.on', { timeout: 8000 }).catch(() => say('buying gave her no message'));
      const g1 = db.docs.get('girls/' + su.me.id);
      if (g1.spent !== 350 || !g1.owned['bed-day'] || g1.placed.bed !== 'bed-day' || g1.gems !== 420) say('the daybed was not bought on the server (spent ' + g1.spent + ', gems ' + g1.gems + ')');
      if (await sp() !== '70' || !(await pg.$('.item.up[data-item="bed-day"]')) || !/daybed with pillows is in your room/i.test(await pg.textContent('#toast'))) say('after buying: 70 to spend, the daybed marked "In my room", and a message (got ' + await sp() + ')');
      if ((await pg.textContent('.lvlhead b')) !== 'Sapphire') say('spending changed her level');
      await pg.waitForTimeout(1300); await pg.screenshot({ path: path.join(shots, 'keser-room-' + tag + '-6-bought.png') });
      await pg.click('[data-use="bed-simple"]'); await pg.waitForSelector('.item.up[data-item="bed-simple"]', { timeout: 8000 }).catch(() => say('she cannot switch back to her first bed'));
      await pg.click('[data-use="bed-day"]'); await pg.waitForSelector('.item.up[data-item="bed-day"]', { timeout: 8000 }).catch(() => say('she cannot put her daybed back up'));
      if (await sp() !== '70') say('switching beds cost gems');
      await pg.click('[data-tab="plant"]'); if (await pg.$('[data-buy="plant-tree"]') || !/90 more gems/.test(await pg.textContent('[data-item="plant-tree"]'))) say('the lemon tree (160) should say 90 more gems, with no Buy');
      if (await pg.$('[data-item="plant-none"]')) say('a free "No plant" card with no picture should not be in the shop');
      await pg.click('[data-buy="plant-pot"]'); await pg.click('#askNo');
      if (await pg.isVisible('#ask') || await sp() !== '70') say('"Not now" should close the Buy card and spend nothing');
      await fits('the Gem Shop');
      /* her 10th lesson: a new badge pops up, a tap opens her room, the jewel is there */
      await pg.goto(url + 'home.html'); await pg.waitForTimeout(500);
      if (await pg.isHidden('#roombtn')) say('home has no door to her room');
      await pg.evaluate(() => { KGIRL.step('Made-up lesson ten', 'q', true); KGIRL.done('Made-up lesson ten'); });
      if (!(await pg.waitForSelector('.k-award.on', { timeout: 8000 }).then(() => true, () => false))) say('finishing her 10th lesson did not pop up a new badge');
      else { if (!/New badge!.*Busy Bee/s.test(await pg.textContent('.k-award'))) say('the pop-up does not say "New badge! Busy Bee"');
        await pg.screenshot({ path: path.join(shots, 'keser-room-' + tag + '-2-newbadge.png') });
        await pg.click('.k-award'); await pg.waitForSelector('.badge', { timeout: 8000 }).catch(() => say('tapping the pop-up did not open her room'));
        const j = await pg.evaluate(() => [document.querySelectorAll('.crown .jw.on').length, !!document.querySelector('.badge.on[data-b="lessons10"]')]);
        if (j[0] !== 2 || !j[1]) say('Busy Bee is not earned on her badge wall, or her crown changed without a new level (' + j + ')'); }
      /* a new level sets a new jewel; the Crown level makes the crown shine */
      for (const [gems, n, shine] of [[800, 3, false], [6500, 5, true]]) { db.docs.get('girls/' + su.me.id).gems = gems; await pg.reload(); await pg.waitForSelector('.crown');
        const c = await pg.evaluate(() => [document.querySelectorAll('.crown .jw.on').length, document.querySelector('.crown').classList.contains('shine'), document.querySelector('.count').textContent]);
        if (c[0] !== n || c[1] !== shine) say('at ' + gems + ' gems her crown should have ' + n + ' jewels' + (shine ? ' and shine' : '') + ' (got ' + c + ')');
        if (shine) await pg.waitForTimeout(1600), await pg.screenshot({ path: path.join(shots, 'keser-room-' + tag + '-4-crown-level.png') }); }
      /* her world has the door */
      await pg.goto(url + 'world.html'); await pg.waitForTimeout(1500);
      if (await pg.isHidden('#roombtn')) say('her world has no door to her room');
      else if ((await pg.textContent('#gemN')).trim() !== '6,150') say('her world\'s gem counter should show the 6,150 gems she can spend (got ' + (await pg.textContent('#gemN')) + ')');
      else { await fits('her world'); await pg.screenshot({ path: path.join(shots, 'keser-room-' + tag + '-3-world.png') }); }
      errs.forEach(e => say('page error: ' + e.slice(0, 160)));
      await ctx.close();
    }
  } finally { srv.close(); }
  if (!fails.length) oks.push('Keser My Room: the Gem Shop (buy a daybed, it goes in her room, switch back free, Not now spends nothing, too-dear things say how many more); her crown with a jewel per level (shining at Crown), jewel level and the next one, days in a row, the badge wall and trophy shelves; a new badge pops up and opens her room; doors from her world and home; Chromebook and phone');
  return { fails, oks };
};
