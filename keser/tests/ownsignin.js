/* Keser Girls 3.0, HER OWN SIGN-IN (M. Heinemann 2026-11-30: "Can the girls create their own sign-in codes? ... first name and their last name and
   what sign-in code ... so they could each choose their own"; she chose: in at once, a teacher OKs her; 4 numbers).
   Played by MADE-UP girls at Chromebook (1366x768) and phone size, against the real girls' records code (server/keser.js) on a stand-in database:
   - New here: names, grade, her house, 4 numbers, the same 4 again: she is in her world at once, with her name and Sign out;
   - two different 4-number entries are caught; Sign out; she signs in again with her name and code; a wrong code stays put;
   - a 6-number code from her teacher opens too; her work in the labs reaches her records and earns gems; the house points board shows the houses, hers, her gems;
   - nothing off the screen; no page errors. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const ROOT = path.join(__dirname, '..', '..');
const K = require(path.join(ROOT, 'server', 'keser.js')), { fake } = require(path.join(ROOT, 'server', 'fakefs.js'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
module.exports = async (browser) => {
  const fails = [], oks = [], out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-own-'));
  cp.execFileSync(process.execPath, [path.join(__dirname, '..', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const shots = path.join(ROOT, 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  const KEY = 'made-up-admin-key-for-the-own-sign-in-test';
  try {
    for (const [tag, w, h] of [['chromebook', 1366, 768], ['phone', 390, 844]]) {
      const db = fake(); db.databaseId = 'keser';
      const ctx = await browser.newContext({ viewport: { width: w, height: h } }), pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/WebGL|GL Driver/i.test(m.text())) errs.push(m.text()); });
      await pg.addInitScript(() => { window.KESER_API = 'http://keser-api.test/'; });
      await pg.route('http://keser-api.test/**', async rt => { const body = JSON.parse(rt.request().postData() || '{}');
        const res = await K.route(body, '10.0.1.' + (tag === 'phone' ? 2 : 1), () => db, KEY); await rt.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(res) }); });
      const say = m => fails.push('Keser own sign-in (' + tag + '): ' + m);
      const keys = async digits => { for (const d of digits) await pg.click('.key[data-k="' + d + '"]'); };
      const snap = name => pg.screenshot({ path: path.join(shots, 'keser-own-signin-' + tag + '-' + name + '.png') });
      const fits = () => pg.evaluate(() => { const bad = []; document.querySelectorAll('button:not([hidden]),input:not([hidden])').forEach(b => { if (b.closest('[hidden]')) return; const r = b.getBoundingClientRect(); if (!r.width) return;
        if (r.right > innerWidth + 1 || r.left < -1) bad.push((b.textContent || b.placeholder || b.id).trim() + ' is off the screen'); }); return { bad, wide: document.documentElement.scrollWidth > innerWidth + 1 }; });
      await pg.goto(url + 'signin.html'); await pg.waitForFunction(() => window.KSIGN && window.KGIRL);
      { const f = await fits(); f.bad.forEach(say); if (f.wide) say('the sign-in is wider than the screen'); }
      if (!(await pg.isVisible('#first')) || !(await pg.isVisible('#last'))) say('the sign-in does not ask for her first and last name');
      await snap('1-sign-in');
      /* new here */
      await pg.click('#toNew'); await pg.fill('#first', 'Rivka'); await pg.fill('#last', 'Made-up'); await pg.click('#grades button >> text=4');
      /* her house is not needed to make her sign-in (M. Heinemann 2026-12-10: "let someone create an account without clicking or choosing a house") */
      if (!(await pg.isVisible('#hnote'))) say('Make my sign-in does not say she may skip her house');
      { const f = await fits(); f.bad.forEach(say); if (f.wide) say('Make my sign-in is wider than the screen'); }
      await snap('2-new-here');
      await keys('2468'); await pg.waitForTimeout(200);
      if (!/again/i.test(await pg.textContent('#ask'))) say('with no house tapped, 4 numbers do not go on to "the same 4 again" (' + (await pg.textContent('#msg')) + ')');
      await keys('1111'); await pg.waitForTimeout(700);
      if (!/not the same/i.test(await pg.textContent('#msg'))) say('two different entries are not caught');
      await pg.click('#houses [data-h="malchus"]');   /* she may still tap it */
      await keys('2468'); await pg.waitForTimeout(200); await keys('2468');
      if (!(await pg.waitForURL(/world\.html/, { timeout: 10000 }).then(() => true, () => false))) { say('after Make my sign-in she does not go into her world (' + (await pg.textContent('#msg')) + ')'); await ctx.close(); continue; }
      await pg.waitForTimeout(800);
      if (!/Hi, Rivka/.test(await pg.textContent('#hi').catch(() => ''))) say('her world does not greet her by name');
      if (!(await pg.isVisible('#signout'))) say('her world has no Sign out');
      const girls = [...db.docs.entries()].filter(([k]) => k.indexOf('girls/') === 0).map(([, v]) => v);
      if (girls.length !== 1 || girls[0].pending !== true || girls[0].last !== 'Made-up' || girls[0].house !== 'malchus') say('her records were not made as a new girl in her house');
      /* her work reaches her records */
      await pg.evaluate(() => { KGIRL.step('Shorashim · Group 1 practice', 'Find the shoresh', true); KGIRL.done('Shorashim · Group 1 practice'); });
      await pg.waitForTimeout(150);
      { const p = await pg.evaluate(() => { const e = document.querySelector('.k-gempop.on'); return e ? e.innerText.replace(/\s+/g, ' ') : ''; }); if (!/\+1 gem/.test(p)) say('a right answer does not pop up "+1 gem" at once (' + p + ')'); }
      await snap('2b-gem-pop');
      await pg.waitForTimeout(3350);
      { const p = await pg.evaluate(() => { const e = document.querySelector('.k-gempop.on'); return e ? e.innerText.replace(/\s+/g, ' ') : ''; }); if (!/Lesson finished!.*\+10|Lesson finished, and a bonus!.*\+15/.test(p)) say('a finished lesson does not pop up "Lesson finished! +10" (or +15 with the First Step badge of the Crown & Trophy Room) (' + p + ')'); }
      await snap('2c-lesson-pop');
      const steps = [...db.docs.entries()].filter(([k]) => k.indexOf('steps/') === 0).map(([, v]) => v);
      if (steps.length !== 2 || !steps.some(x => x.done) || steps[0].lesson !== 'Shorashim.Group-1-practice') say('her lab work did not reach her records (' + JSON.stringify(steps) + ')');
      if (!/^1[0156]$/.test((await pg.textContent('#gemN')).trim())) say('her gem counter does not show the gems she just earned (' + (await pg.textContent('#gemN')) + ')');
      await snap('3-her-world');
      /* the house points board, from its own House Points button */
      if (!(await pg.isVisible('#housebtn'))) say('her world has no House Points button');
      await pg.click('#housebtn'); await pg.waitForFunction(() => document.querySelectorAll('#bHouses .house').length === 3, null, { timeout: 8000 }).catch(() => say('the house points board does not show the three houses'));
      { const b = await pg.evaluate(() => ({ mine: (document.querySelector('#bHouses .house.mine span') || {}).textContent, me: document.getElementById('bMe').textContent, wide: document.documentElement.scrollWidth > innerWidth + 1 }));
        if (b.mine !== 'כֶּתֶר מַלְכוּת' || !/You (have|earned) 1[0156] gems/.test(b.me) || !/more to win a point for כֶּתֶר מַלְכוּת/.test(b.me)) say('the board does not show her house, her gems and how close she is (' + JSON.stringify(b) + ')');
        if (b.wide) say('the house points board is wider than the screen'); }
      await pg.waitForTimeout(900); await snap('4-house-board'); { const ok = await pg.evaluate(() => { const x = document.getElementById('bClose').getBoundingClientRect(), e = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2); return !!e && !!e.closest('#bClose'); }); if (!ok) say('something covers the X on the House Points board, so a tap does not reach it'); }
      await pg.click('#bClose', { force: true }); if (!(await pg.evaluate(() => document.getElementById('board').hidden))) say('the X does not close the House Points board');
      /* her gems show inside each game too (M. Heinemann 2026-12-10) */
      await pg.goto(url + 'gematria/'); await pg.waitForFunction(() => window.KGEM);
      if (!(await pg.waitForFunction(() => { const c = document.querySelector('.k-gemchip'); return c && !c.hidden && /^\d+$/.test(c.querySelector('b').textContent); }, null, { timeout: 6000 }).then(() => true, () => false))) say('Gematria does not show her gems');
      else { const n = await pg.evaluate(() => document.querySelector('.k-gemchip b').textContent); if (n !== (await pg.evaluate(() => 0)) + '' && !/^1[0156]$/.test(n)) say('Gematria shows the wrong gem count (' + n + ')'); }
      await snap('4b-gems-in-gematria');
      if (!(await pg.evaluate(() => !!(window.SND && SND.keser && SND.right && SND.levelup)))) say('Gematria does not load the Keser sound kit (sound.js)');
      await pg.goto(url + 'rashi/'); await pg.waitForTimeout(1500);
      if (!(await pg.evaluate(() => { const c = document.querySelector('.k-gemchip'); return !!c && !c.hidden; }))) say('Rashi does not show her gems');
      await snap('4c-gems-in-rashi');
      await pg.goto(url + 'world.html'); await pg.waitForTimeout(800);
      await pg.goto(url + 'home.html'); await pg.waitForFunction(() => window.KHOME); await pg.click('.choice[data-go="kodesh"]'); await pg.waitForSelector('#clab', { timeout: 20000 }); await pg.waitForTimeout(1500);
      if (!(await pg.evaluate(() => { const c = document.querySelector('.k-gemchip'); return !!c && !c.hidden; }))) say('the Kodesh lab does not show her gems');
      await snap('4d-gems-in-kodesh'); await pg.evaluate(() => window.CLAB && CLAB.close && CLAB.close()); await pg.waitForTimeout(900); await pg.goto(url + 'world.html'); await pg.waitForTimeout(900);
      if (await pg.evaluate(() => { const c = document.querySelector('.k-gemchip'); return !!c && !c.hidden; })) say('the gem count stays on her world page after the lab closes (her world has its own)');
      /* sign out, then in again with her name and code */
      await pg.click('#signout'); if (!(await pg.waitForURL(/signin\.html/, { timeout: 8000 }).then(() => true, () => false))) say('Sign out does not go back to the sign-in');
      await pg.waitForFunction(() => window.KSIGN);
      await pg.fill('#first', 'rivka'); await pg.fill('#last', 'made-up'); await keys('9999'); await pg.waitForTimeout(800);
      if (!/did not open/i.test(await pg.textContent('#msg')) || !/signin/.test(pg.url())) say('a wrong code does not say so and stay put');
      await keys('2468');
      if (!(await pg.waitForURL(/world\.html/, { timeout: 10000 }).then(() => true, () => false))) say('she cannot sign in again with her name and code');
      /* a code from her teacher */
      const lead = await K.route({ api: 1, keser: 'firstLead', args: ['Mrs. Made-up'], key: KEY }, 'x', () => db, KEY);
      const st = await K.route({ api: 1, keser: 'staffSignIn', args: [lead.result.code] }, 'x', () => db, KEY);
      const add = await K.route({ api: 1, keser: 'addGirl', args: [st.result.token, { first: 'Tova', grade: '3' }] }, 'x', () => db, KEY);
      await pg.evaluate(() => KGIRL.signOut()); await pg.goto(url + 'signin.html?code-only=1'); await pg.waitForFunction(() => window.KSIGN);
      if (await pg.isVisible('#first') || await pg.isVisible('#last')) say('the code-only preview still asks for names');
      if (await pg.isVisible('#toNew') || await pg.isVisible('#toTeacher')) say('the code-only preview offers an extra sign-in mode');
      if (await pg.locator('#dots i').count() !== 6) say('the code-only page does not show six code digits');
      await snap('5-code-only');
      const validCode = String(add.result.code);
      await keys(validCode.slice(0, -1) + (validCode.endsWith('0') ? '1' : '0'));
      await pg.waitForFunction(() => KSIGN.state.code === '' && KSIGN.state.tries === 1);
      if (!/did not open/i.test(await pg.textContent('#msg')) || !/signin/.test(pg.url())) say('a wrong code should clear and stay on the code-only page');
      await keys(validCode);
      if (!(await pg.waitForURL(/world\.html/, { timeout: 10000 }).then(() => true, () => false))) say('a teacher-issued code does not open from the code-only page');
      else if (!(await pg.waitForFunction(() => /Hi, Tova/.test(document.getElementById('hi').textContent), null, { timeout: 8000 }).then(() => true, () => false))) say('code-only sign-in did not open the right student record');
      if (errs.length) say('page errors: ' + errs.slice(0, 3).join(' | '));
      await ctx.close();
    }
  } finally { srv.close(); }
  if (!fails.length) oks.push('Keser Girls 3.0 her own sign-in: New here (name, grade, 4 numbers twice) puts her straight in with her name and Sign out; different entries are caught; she signs in again with name and code; a wrong code stays put; the opt-in code-only screen rejects a wrong code and opens the right record for a teacher\'s 6-number code; her lab work reaches her records; at Chromebook and phone size');
  return { fails, oks };
};
