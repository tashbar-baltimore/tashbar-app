/* Keser Girls 3.0, דקדוק (keser/app/dikduk/; M. Heinemann 2026-12-10: "i would like to create a new lab for Dikduk").
   Played as a made-up girl at Chromebook (1366x768) and phone size: it opens from home and from her world (Enter at דקדוק); Level 1 opens with
   its Learn card; every kind of practice answers (Sort it, Build it, Find the clue, When and who); a wrong answer gets a hint and one more try,
   the second shows the answer; 20 right on the first try open the next level (Levels 2-5 locked until then); her level stays when she comes back;
   the Hebrew forms are right; Back goes to her world; nothing off the screen; no page errors. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const N = s => String(s).normalize('NFC');
module.exports = async (browser) => {
  const fails = [], oks = [], out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-dik-'));
  cp.execFileSync(process.execPath, [path.join(__dirname, '..', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const src = fs.readFileSync(path.join(__dirname, '..', 'app', 'dikduk', 'lab.js'), 'utf8');
  if (/יְהֹוָה|יהוה/.test(src)) fails.push('Keser דקדוק: the Divine Name is written out (use ה׳)');
  if (/\bbite\b/i.test(src)) fails.push('Keser דקדוק: the word "bite"');
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const shots = path.join(__dirname, '..', '..', 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  /* answer the question on the screen the right way */
  const solve = pg => pg.evaluate(() => { const q = KDIK.state.q, c = s => document.querySelector(s).click();
    if (q.kind === 'sort') c('#bins [data-id="' + q.right.find(r => document.querySelector('#bins [data-id="' + r + '"]')) + '"]');
    else if (q.kind === 'build') c('#tiles [data-id="' + q.right[0] + '"]');
    else if (q.kind === 'clue') { q.clue.forEach(i => c('#letters [data-i="' + i + '"]')); c('#chk'); }
    else { c('#whens [data-id="' + q.when + '"]'); c('#bins [data-id="' + q.right.find(r => document.querySelector('#bins [data-id="' + r + '"]')) + '"]'); c('#chk'); }
    return q.kind; });
  try {
    for (const [tag, w, h] of [['chromebook', 1366, 768], ['phone', 390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h } }), pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/WebGL|GL Driver|fonts\.g/i.test(m.text())) errs.push(m.text()); });
      const say = m => fails.push('Keser דקדוק (' + tag + '): ' + m);
      const fits = async where => { const r = await pg.evaluate(() => ({ wide: document.documentElement.scrollWidth > innerWidth + 1,
        small: [...document.querySelectorAll('.wrap button, .wrap a, .top a')].filter(b => { const x = b.getBoundingClientRect(); return x.width && (x.height < 36 || x.width < 30); }).map(b => b.textContent.trim().slice(0, 20)) }));
        if (r.wide) say(where + ' is wider than the screen'); if (r.small.length) say(where + ': too small to tap: ' + r.small.slice(0, 4).join(', ')); };
      /* from home */
      await pg.goto(url + 'home.html'); await pg.waitForFunction(() => window.KHOME);
      if (tag === 'chromebook') await pg.screenshot({ path: path.join(shots, 'keser-dikduk-' + tag + '-0-home.png') });
      await pg.click('.choice[data-go="dikduk"]');
      if (!(await pg.waitForURL(/dikduk\/$/, { timeout: 8000 }).then(() => true, () => false))) { say('home does not open the Dikduk Lab'); await ctx.close(); continue; }
      await pg.waitForFunction(() => window.KDIK);
      /* the Hebrew forms */
      const F = await pg.evaluate(() => { const r = KDIK.roots[0][0], z = KDIK.roots[1][0];
        return [KDIK.past(r, 'ani').w, KDIK.past(r, 'hi').w, KDIK.past(r, 'hem').w, KDIK.past(r, 'at').w, KDIK.future(r, 'ani').w, KDIK.future(r, 'at').w, KDIK.future(z, 'hu').w, KDIK.present(r, 'fs').w, KDIK.present(z, 'mp').w]; });
      const want = ['שָׁמַרְתִּי', 'שָׁמְרָה', 'שָׁמְרוּ', 'שָׁמַרְתְּ', 'אֶשְׁמֹר', 'תִּשְׁמְרִי', 'יִזְכֹּר', 'שׁוֹמֶרֶת', 'זוֹכְרִים'];
      F.forEach((f, i) => { if (N(f) !== N(want[i])) say('form ' + (i + 1) + ' should be ' + want[i] + ' (got ' + f + ')'); });
      /* Level 1 starts with its Learn card */
      if (!(await pg.$('.learn #go'))) say('Level 1 should open with its Learn card');
      await fits('Learn card'); await pg.screenshot({ path: path.join(shots, 'keser-dikduk-' + tag + '-1-learn.png') });
      await pg.click('#go');
      const lk = await pg.evaluate(() => [...document.querySelectorAll('#lvPick button')].map(b => b.disabled ? 'L' : 'o').join(''));
      if (lk !== 'oLLLL') say('Levels 2 to 5 should be locked at first (got ' + lk + ')');
      /* a wrong answer: a hint and one more try; then the answer */
      { let q = await pg.evaluate(() => KDIK.state.q.kind), n = 0; while (q !== 'sort' && n++ < 30) { await pg.evaluate(() => KDIK.show()); q = await pg.evaluate(() => KDIK.state.q.kind); }
        const bad = () => pg.evaluate(() => { const q = KDIK.state.q, b = [...document.querySelectorAll('#bins button')].find(x => q.right.indexOf(x.dataset.id) < 0 && !x.classList.contains('no')); b.click(); });
        await bad(); if (!/Not yet/.test(await pg.textContent('#fb')) || await pg.$('#nx')) say('a first wrong answer should give a hint and one more try');
        await fits('A hint'); await pg.screenshot({ path: path.join(shots, 'keser-dikduk-' + tag + '-2-hint.png') });
        await bad(); if (!/Here is how/.test(await pg.textContent('#fb')) || !(await pg.$('#nx'))) say('a second wrong answer should show the answer');
        if ((await pg.evaluate(() => KDIK.level.n)) !== 0) say('a wrong answer should not count toward the 20');
        await pg.click('#nx'); }
      /* 20 right on the first try open Level 2; every kind answers */
      const kinds = new Set(); let tries = 0;
      while ((await pg.evaluate(() => KDIK.level.lv)) === 1 && tries++ < 25) { const k = await solve(pg); kinds.add(k);
        if (!/Yes!/.test(await pg.textContent('#fb'))) { say('a right answer (' + k + ') is not marked right'); break; }
        if (tag === 'chromebook' && k === 'build' && !kinds.has('shotb')) { kinds.add('shotb'); await pg.screenshot({ path: path.join(shots, 'keser-dikduk-' + tag + '-3-build.png') }); }
        if (k === 'clue' && !kinds.has('shotc')) { kinds.add('shotc'); await fits('Find the clue'); await pg.screenshot({ path: path.join(shots, 'keser-dikduk-' + tag + '-4-clue.png') }); }
        if ((await pg.evaluate(() => KDIK.level.lv)) === 1) await pg.click('#nx'); }
      if (tries !== 20) say('Level 2 should open after 20 right (opened after ' + tries + ')');
      ['sort', 'build', 'clue'].forEach(k => { if (!kinds.has(k)) say('Level 1 never asked a ' + k + ' question in 20'); });
      if (!/Level 2 is open/.test(await pg.textContent('#fb'))) say('20 right should say "Level 2 is open!"');
      await fits('Level up'); await pg.screenshot({ path: path.join(shots, 'keser-dikduk-' + tag + '-5-levelup.png') });
      await pg.click('#nx');
      if (!(await pg.$('.learn #go'))) say('Level 2 should open with its Learn card'); else await pg.screenshot({ path: path.join(shots, 'keser-dikduk-' + tag + '-6-learn2.png') });
      /* every level answers (as if she had opened them all) */
      await pg.evaluate(() => { KDIK.level.top = 5; KDIK.draw(); });
      for (const v of [2, 3, 4, 5]) { await pg.click('#lvPick [data-lv="' + v + '"]'); if (await pg.$('.learn #go')) await pg.click('#go');
        for (let i = 0; i < 6; i++) { const k = await solve(pg); if (!/Yes!/.test(await pg.textContent('#fb'))) { say('Level ' + v + ': a right answer (' + k + ') is not marked right'); break; } await pg.click('#nx'); }
        await fits('Level ' + v); }
      await pg.evaluate(() => { const q = KDIK.state.q; return q; }); await pg.screenshot({ path: path.join(shots, 'keser-dikduk-' + tag + '-7-level5.png') });
      await pg.reload(); await pg.waitForFunction(() => window.KDIK); if ((await pg.evaluate(() => KDIK.level.lv)) !== 5) say('her level is not kept when she comes back');
      /* Back to her world, then Enter at דקדוק */
      await pg.click('#back'); if (!(await pg.waitForURL(/world\.html/, { timeout: 8000 }).then(() => true, () => false))) say('Back does not go to her world');
      await pg.waitForFunction(() => window.KWORLD, null, { timeout: 15000 }); await pg.evaluate(() => KWORLD.go(KWORLD.places.indexOf('dikduk')));
      await pg.waitForTimeout(900); await pg.screenshot({ path: path.join(shots, 'keser-dikduk-' + tag + '-8-world.png') }); await pg.evaluate(() => KWORLD.enter());
      if (!(await pg.waitForURL(/dikduk\/$/, { timeout: 8000 }).then(() => true, () => false))) say('Enter at דקדוק in her world does not open the Dikduk Lab');
      /* her teacher's one switch (M. Heinemann 2026-12-15): with it on, every level shows open in Dikduk and Gematria */
      await pg.evaluate(() => { localStorage.clear(); sessionStorage.setItem('keser.me', JSON.stringify({ id: 'made-up', first: 'Tova', openAll: true })); });
      for (const [page, sel] of [['dikduk/', '#lvPick button'], ['gematria/', '#lvPick button']]) { await pg.goto(url + page); await pg.waitForSelector(sel);
        const lk = await pg.evaluate(s => [...document.querySelectorAll(s)].map(b => b.disabled ? 'L' : 'o').join(''), sel);
        if (/L/.test(lk)) say(page + ': with the teacher\'s switch on, every level should be open (got ' + lk + ')'); }
      await pg.evaluate(() => sessionStorage.removeItem('keser.me'));
      if (errs.length) say('page errors: ' + errs.slice(0, 3).join(' | '));
      await ctx.close();
    }
  } finally { srv.close(); }
  if (!fails.length) oks.push('Keser Girls 3.0 דקדוק: opens from home and her world, Learn card first, Sort it / Build it / Find the clue / When and who all answer, hint then answer on a miss, 20 right open the next level (2-5 locked), level kept, Hebrew forms right, at Chromebook and phone size');
  return { fails, oks };
};
