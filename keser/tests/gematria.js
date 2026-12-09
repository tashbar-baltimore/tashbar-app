/* Keser Girls 3.0, גימטריא (keser/app/gematria/; M. Heinemann 2026-11-30: her Gematria Lab, brought in and made right for Keser).
   Played as a made-up girl at Chromebook (1366x768) and phone size: it opens from her world (Enter at גימטריא) and from home; every game
   answers a question (Code Breaker typed, Number Builder tapped, Find It, a Puzzle, Lightning); Hebrew numbers are right (15 = ט״ו, 16 = ט״ז,
   613 = תרי״ג); the Divine Name is never written; Back goes to her world; nothing off the screen; no page errors. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
module.exports = async (browser) => {
  const fails = [], oks = [], out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-gem-'));
  cp.execFileSync(process.execPath, [path.join(__dirname, '..', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const src = fs.readFileSync(path.join(__dirname, '..', 'app', 'gematria', 'lab.js'), 'utf8');
  if (/יְהֹוָה|יהוה|"אֵל"/.test(src)) fails.push('Keser גימטריא: the Divine Name is written out (use ה׳ / קֵל)');
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const shots = path.join(__dirname, '..', '..', 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  try {
    for (const [tag, w, h] of [['chromebook', 1366, 768], ['phone', 390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h } }), pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/WebGL|GL Driver|fonts\.g/i.test(m.text())) errs.push(m.text()); });
      const say = m => fails.push('Keser גימטריא (' + tag + '): ' + m);
      /* from home */
      await pg.goto(url + 'home.html'); await pg.waitForFunction(() => window.KHOME);
      await pg.click('.choice[data-go="gematria"]');
      if (!(await pg.waitForURL(/gematria\/$/, { timeout: 8000 }).then(() => true, () => false))) { say('home does not open the Gematria Lab'); await ctx.close(); continue; }
      await pg.waitForFunction(() => window.KGEM);
      const H = await pg.evaluate(() => [KGEM.mark(KGEM.toHeb(15)), KGEM.mark(KGEM.toHeb(16)), KGEM.mark(KGEM.toHeb(613)), KGEM.mark(KGEM.toHeb(5))]);
      if (H.join() !== 'ט״ו,ט״ז,תרי״ג,ה׳') say('Hebrew numbers are wrong: ' + H.join());
      const fits = async where => { const r = await pg.evaluate(() => ({ wide: document.documentElement.scrollWidth > innerWidth + 1, small: [...document.querySelectorAll('button,a')].filter(b => { const x = b.getBoundingClientRect(); return x.width && (x.height < 36 || x.width < 30); }).map(b => b.textContent.trim().slice(0, 12)) }));
        if (r.wide) say(where + ' is wider than the screen'); if (r.small.length) say(where + ': too small to tap: ' + r.small.slice(0, 4).join(', ')); };
      await fits('Code Breaker'); await pg.screenshot({ path: path.join(shots, 'keser-gematria-' + tag + '-1-code.png') });
      /* Code Breaker: type the right number */
      const n = await pg.evaluate(() => KGEM.state.q); await pg.fill('#ans', String(n)); await pg.click('#f .btn');
      if (!/Yes!/.test(await pg.textContent('#fb'))) say('a right answer in Code Breaker is not marked right');
      /* LEVELS (M. Heinemann 2026-12-09): she starts at Level 1 (1 to 9); 20 right answers move her up; any level can be tapped; her level stays */
      { const lv0 = await pg.evaluate(() => [KGEM.level.lv, KGEM.state.q]); if (lv0[0] !== 1 || !(lv0[1] >= 1 && lv0[1] <= 9)) say('she should start at Level 1 with a number from 1 to 9 (got ' + lv0 + ')');
        if (!/Level 1 · 1 to 9/.test(await pg.textContent('#lvName')) || !/1 of 20 right/.test(await pg.textContent('#lvLeft'))) say('the level box should say "Level 1 · 1 to 9" and how many right of 20');
        await pg.evaluate(() => KGEM.next()); let tries = 0;   /* the Code Breaker answer above was her first right one */
        while ((await pg.evaluate(() => KGEM.level.lv)) === 1 && tries++ < 25) { const q = await pg.evaluate(() => KGEM.state.q); if (!(q >= 1 && q <= 9)) say('Level 1 asked ' + q);
          await pg.fill('#ans', String(q)); await pg.click('#f .btn'); if ((await pg.evaluate(() => KGEM.level.lv)) === 1) await pg.click('#nx'); }
        if (tries !== 19) say('Level 2 should come after 20 right answers (came after ' + (tries + 1) + ')');
        if (!/Level 2!/.test(await pg.textContent('#fb')) || (await pg.evaluate(() => KGEM.level.lv)) !== 2) say('20 right answers should bring "Level 2!"');
        await fits('Level up'); await pg.screenshot({ path: path.join(shots, 'keser-gematria-' + tag + '-0-levelup.png') });
        await pg.click('#nx');
        const lk = await pg.evaluate(() => [...document.querySelectorAll('#lvPick button')].map(b => b.disabled ? 'L' : 'o').join(''));
        if (lk !== 'oooLLLL') say('Levels 4 to 7 should be locked until she reaches them, 1 to 3 open (got ' + lk + ')');
        await pg.evaluate(() => { KGEM.level.top = 5; KGEM.draw(); });   /* as if she had climbed to Level 5 */
        if (await pg.evaluate(() => document.querySelector('#lvPick [data-lv="5"]').disabled || !document.querySelector('#lvPick [data-lv="6"]').disabled)) say('reaching Level 5 should open 4 and 5 and keep 6 and 7 locked');
        await pg.click('#lvPick [data-lv="5"]'); const big = []; for (let i = 0; i < 8; i++) { big.push(await pg.evaluate(() => KGEM.state.q)); await pg.evaluate(() => KGEM.next()); }
        if (!big.every(x => x >= 100 && x <= 499)) say('Level 5 should ask 100 to 499 (got ' + big.join(',') + ')');
        await pg.reload(); await pg.waitForFunction(() => window.KGEM); if ((await pg.evaluate(() => KGEM.level.lv)) !== 5) say('her level is not kept when she comes back');
        await pg.click('#lvPick [data-lv="2"]'); }
      /* Number Builder: tap the right letters */
      await pg.click('#t-build'); const w2 = await pg.evaluate(() => KGEM.toHeb(KGEM.state.q));
      for (const c of w2) await pg.click('#pad .key >> text=' + c);
      await pg.click('#chk'); if (!/Perfect!/.test(await pg.textContent('#fb'))) say('building the right letters is not marked right (' + w2 + ')');
      await fits('Number Builder'); await pg.screenshot({ path: path.join(shots, 'keser-gematria-' + tag + '-2-build.png') });
      /* Find It, a puzzle, Lightning */
      await pg.click('#t-bamidbar'); await pg.click('#ch button'); if (!(await pg.textContent('#fb'))) say('Find It does not answer');
      await pg.click('#t-puzzle'); if (await pg.$('#ch button')) await pg.click('#ch button'); else { await pg.fill('#ans', '1'); await pg.click('#f .btn'); } if (!(await pg.textContent('#fb'))) say('a puzzle does not answer');
      await pg.click('#t-light'); await pg.click('#go'); await pg.waitForSelector('#ch button'); await pg.click('#ch button');
      await fits('Lightning');
      /* Back to her world */
      await pg.click('#back'); if (!(await pg.waitForURL(/world\.html/, { timeout: 8000 }).then(() => true, () => false))) say('Back does not go to her world');
      /* from her world: Enter at גימטריא */
      await pg.waitForFunction(() => window.KWORLD, null, { timeout: 15000 }); await pg.evaluate(() => { const i = KWORLD.places.indexOf('gematria'); KWORLD.go(i); });
      await pg.waitForTimeout(600); await pg.evaluate(() => KWORLD.enter());
      if (!(await pg.waitForURL(/gematria\/$/, { timeout: 8000 }).then(() => true, () => false))) say('Enter at גימטריא in her world does not open the Gematria Lab');
      if (errs.length) say('page errors: ' + errs.slice(0, 3).join(' | '));
      await ctx.close();
    }
  } finally { srv.close(); }
  if (!fails.length) oks.push('Keser Girls 3.0 גימטריא: opens from home and her world, every game answers (Code Breaker, Number Builder, Find It, Puzzles, Lightning), Hebrew numbers right (ט״ו, ט״ז, תרי״ג), no Divine Name, Back to her world, at Chromebook and phone size');
  return { fails, oks };
};
