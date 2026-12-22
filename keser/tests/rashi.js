/* Keser Girls 3.0, רש״י (keser/app/rashi/; M. Heinemann 2026-12-01: her Rashi Script Lab, brought in as its own place).
   Played as a made-up girl at Chromebook (1366x768) and phone size: it opens from home and from her world (Enter at רש״י); the Rashi font
   loads from the site (no outside fonts); every station opens (her seven practice and learn stations, never the two she left out:
   "Find Rashi on the page" and "Read real Rashi"); a right answer in Letter match is marked right and, signed in, goes to her records as a
   right step (a gem); a finished round is a finished lesson; Final letters and Memory can be finished; the shapes and the nekudos button work;
   the Divine Name is never written; Back goes to her world; nothing off the screen or too small to tap; no page errors. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain' };
module.exports = async (browser) => {
  const fails = [], oks = [], out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-rashi-'));
  cp.execFileSync(process.execPath, [path.join(__dirname, '..', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const dir = path.join(__dirname, '..', 'app', 'rashi'), src = fs.readFileSync(path.join(dir, 'lab.js'), 'utf8') + fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  if (/יְהֹוָה|יהוה|אֱלֹהִים|אלהים/.test(src)) fails.push('Keser רש״י: the Divine Name is written out (use ה׳ / אלקים)');
  if (/vFind|vRead|id:"find"|id:"read"/.test(src)) fails.push('Keser רש״י: the two stations M. Heinemann left out are back');
  if (/fonts\.googleapis|base64,/.test(src)) fails.push('Keser רש״י: fonts must come from the site (noto-rashi-hebrew.woff2), not from outside or packed in the code');
  if (!fs.existsSync(path.join(dir, 'OFL.txt'))) fails.push('Keser רש״י: the font licence (OFL.txt) must ship with the font');
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const shots = path.join(__dirname, '..', '..', 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  try {
    for (const [tag, w, h] of [['chromebook', 1366, 768], ['phone', 390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h } }), pg = await ctx.newPage(), errs = [], sent = [];
      pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/WebGL|GL Driver|fonts\.g/i.test(m.text())) errs.push(m.text()); });
      /* a made-up girl, signed in: her answers go to a stand-in server, which pays 1 gem for each right one */
      await ctx.route(/a\.run\.app|cloudfunctions/, async r => { let b = {}; try { b = JSON.parse(r.request().postData() || '{}'); } catch (e) {}
        if (b.keser === 'saveSteps') { const st = b.args[1] || []; sent.push(...st); return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, result: { saved: st.length, gems: st.filter(x => x.right).length } }) }); }
        if (b.keser === 'myGems') return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, result: { gems: 0, house: '', toNext: 1000, perPoint: 1000, houses: { torah: 0, malchus: 0, kehuna: 0 } } }) });
        return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, result: {} }) }); });
      await ctx.addInitScript(() => { try { sessionStorage.setItem('keser.girl', 'T'.repeat(40)); sessionStorage.setItem('keser.me', JSON.stringify({ first: 'Test', grade: 6 })); } catch (e) {} });
      const say = m => fails.push('Keser רש״י (' + tag + '): ' + m);
      const fits = async where => { const r = await pg.evaluate(() => ({ wide: document.documentElement.scrollWidth > innerWidth + 1, small: [...document.querySelectorAll('#app button,#app a,.head button,#kback')].filter(b => { const x = b.getBoundingClientRect(); return x.width && (x.height < 36 || x.width < 30); }).map(b => (b.getAttribute('aria-label') || b.textContent).trim().slice(0, 14)) }));
        if (r.wide) say(where + ' is wider than the screen'); if (r.small.length) say(where + ': too small to tap: ' + r.small.slice(0, 4).join(', ')); };
      /* from home */
      await pg.goto(url + 'home.html'); await pg.waitForFunction(() => window.KHOME);
      await pg.click('.choice[data-go="rashi"]');
      if (!(await pg.waitForURL(/rashi\/$/, { timeout: 8000 }).then(() => true, () => false))) { say('home does not open the Rashi Lab'); await ctx.close(); continue; }
      await pg.waitForFunction(() => window.KRASHI);
      await pg.evaluate(() => document.fonts.ready);
      if (!(await pg.evaluate(() => document.fonts.check('40px RashiScript', 'א')))) say('the Rashi font did not load');
      const K = await pg.evaluate(() => ({ views: KRASHI.views, n: document.querySelectorAll('.station').length, letters: KRASHI.LETTERS.length }));
      if (K.views.join() !== 'chart,look,finals,flash,letters,words,odd,names,memory' || K.n !== 9) say('expected her nine stations, got ' + K.views + ' (' + K.n + ' on the screen)');
      if (K.letters !== 27) say('expected all 22 letters and the 5 final letters, got ' + K.letters);
      await fits('The Rashi Lab'); await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-1-home.png') });
      /* Practice is locked until the three Learn steps are done (M. Heinemann 2026-12-01) */
      const lockedN = () => pg.evaluate(() => document.querySelectorAll('.station.locked').length);
      if ((await lockedN()) !== 6) say('the six Practice stations are not locked at the start (' + (await lockedN()) + ' locked)');
      await pg.click('.station[data-go="letters"]', { force: true }); await pg.waitForTimeout(200);
      if (await pg.$('#back')) say('tapping a locked Practice station opened it');
      else if (!/Finish the 3 Learn steps first/.test(await pg.textContent('#locknote'))) say('tapping a locked station does not say to finish the Learn steps');
      await pg.evaluate(() => { location.hash = 'letters'; }); await pg.waitForTimeout(200);
      if (await pg.$('#back')) say('a locked Practice station opens from its address');
      await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-0-locked.png'), fullPage: true });
      await pg.evaluate(() => KRASHI.go('chart')); await pg.waitForTimeout(150); await pg.evaluate(() => KRASHI.go('')); await pg.waitForTimeout(150);
      if ((await lockedN()) !== 6 || !(await pg.$('.station.learned[data-go="chart"]'))) say('after step 1 (Letter chart) it is not marked done, or Practice opened too soon');
      /* a quick check with 2 wrong (4 of 6) does not finish Step 2; 6 of 6 does (M. Heinemann: "should know it well") */
      const quick = async wrong => { for (let i = 0; i < 6; i++) { await pg.waitForSelector('#act .choice:not([disabled])');
          const want = (await pg.textContent('#act .ask .bl')).trim();
          const i2 = await pg.evaluate(([w, bad]) => [...document.querySelectorAll('#act .choice')].findIndex(b => bad ? b.textContent.trim() !== w : b.textContent.trim() === w), [want, i < wrong]);
          if (i2 < 0) { say('Lookalikes quick check: no choice matches the letter asked'); break; }
          await pg.click('#act .choice[data-i="' + i2 + '"]'); if (i < wrong) await pg.click('#nb'); else await pg.waitForTimeout(950); }
        await pg.waitForSelector('#act .done'); };
      await pg.evaluate(() => KRASHI.go('look')); await pg.click('#chk'); await quick(2);
      if (!/Get 5 out of 6 right to finish Step 2/.test(await pg.textContent('#act .done'))) say('4 of 6 in the quick check does not say she needs 5 of 6');
      await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-0-notyet.png') });
      await pg.evaluate(() => KRASHI.go('')); await pg.waitForTimeout(150);
      if (await pg.$('.station.learned[data-go="look"]')) say('4 of 6 in the quick check checked off Step 2');
      await pg.evaluate(() => KRASHI.go('look')); await pg.click('#chk'); await quick(0);
      if (!/Step 2 done/.test(await pg.textContent('#act .done'))) say('6 of 6 in the quick check does not say Step 2 is done');
      await pg.evaluate(() => KRASHI.go('')); await pg.waitForTimeout(150);
      if ((await lockedN()) !== 6 || !(await pg.$('.station.learned[data-go="look"]'))) say('after step 2 (a Lookalikes quick check) it is not marked done, or Practice opened too soon');
      /* final letters with 2 mistakes do not finish Step 3; Mix them up and match them with none does */
      await pg.evaluate(() => KRASHI.go('finals')); await pg.waitForSelector('[data-l]');
      for (let i = 0; i < 5; i++) { const c = await pg.evaluate(() => document.querySelector('[data-l]:not([disabled])').dataset.l); await pg.click('[data-l="' + c + '"]');
        if (i < 2) { const o = await pg.evaluate(c => document.querySelector('[data-r]:not([disabled]):not([data-r="' + c + '"])').dataset.r, c); await pg.click('[data-r="' + o + '"]'); await pg.waitForTimeout(450); }
        await pg.click('[data-r="' + c + '"]'); }
      if (!/To finish Step 3/.test(await pg.textContent('#fb'))) say('2 mistakes in Final letters does not say how to finish Step 3');
      await pg.evaluate(() => KRASHI.go('')); await pg.waitForTimeout(150);
      if ((await lockedN()) !== 6 || await pg.$('.station.learned[data-go="finals"]')) say('2 mistakes in Final letters checked off Step 3');
      await pg.evaluate(() => KRASHI.go('finals')); await pg.waitForSelector('[data-l]');
      for (let i = 0; i < 5; i++) { const c = await pg.evaluate(() => document.querySelector('[data-l]:not([disabled])').dataset.l); await pg.click('[data-l="' + c + '"]'); await pg.click('[data-r="' + c + '"]'); }
      if (!/Step 3 done/.test(await pg.textContent('#fb'))) say('Final letters with no mistakes does not say Step 3 is done');
      await pg.evaluate(() => KRASHI.go('')); await pg.waitForTimeout(150);
      if ((await lockedN()) !== 0) say('Practice did not open after the three Learn steps');
      await fits('The Rashi Lab, Practice open'); await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-0-open.png'), fullPage: true });
      /* every station opens with something to do */
      for (const v of K.views) { await pg.evaluate(v => KRASHI.go(v), v); await pg.waitForTimeout(150);
        if (!(await pg.$('#back')) || !(await pg.evaluate(() => document.querySelector('#act').children.length))) say('the "' + v + '" station is empty'); await fits('The "' + v + '" station'); }
      await pg.evaluate(() => KRASHI.go('chart')); await pg.waitForTimeout(150); await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-2-chart.png') });
      /* Letter match: answer all ten right; each is marked right; the round finishes */
      await pg.evaluate(() => KRASHI.go('letters')); await pg.waitForSelector('#act .choice');
      await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-3-letters.png') });
      for (let i = 0; i < 10; i++) { await pg.waitForSelector('#act .choice:not([disabled])');
        const right = await pg.evaluate(() => { const q = document.querySelector('#act .prompt'), big = q.querySelector('.rs.big'), ask = q.querySelector('.ask .bl');
          const want = big ? big.textContent : ask.textContent; return [...document.querySelectorAll('#act .choice')].findIndex(b => b.textContent.trim() === want.trim()); });
        if (right < 0) { say('Letter match: no choice matches the letter asked'); break; }
        await pg.click('#act .choice[data-i="' + right + '"]');
        if (!(await pg.evaluate(() => /Yes!|Right!|You got it!|Great reading!/.test(document.querySelector('#fb').textContent)))) { say('a right answer in Letter match is not marked right'); break; }
        await pg.waitForTimeout(950); }
      if (!(await pg.waitForSelector('.done', { timeout: 3000 }).then(() => true, () => false))) say('Letter match does not finish after ten answers');
      else if (!/10 out of 10/.test(await pg.textContent('.done'))) say('ten right answers do not show 10 out of 10');
      await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-4-done.png') });
      /* a wrong answer is marked, shows the right one, and Next goes on */
      await pg.click('#ag'); await pg.waitForSelector('#act .choice:not([disabled])');
      await pg.evaluate(() => { const q = document.querySelector('#act .prompt'), big = q.querySelector('.rs.big'), ask = q.querySelector('.ask .bl'), want = (big ? big.textContent : ask.textContent).trim();
        [...document.querySelectorAll('#act .choice')].find(b => b.textContent.trim() !== want).click(); });
      if (!(await pg.$('#act .choice.wrong')) || !(await pg.$('#act .choice.right')) || !(await pg.$('#nb'))) say('a wrong answer does not show the right one and a Next button');
      /* Final letters: match all five */
      await pg.evaluate(() => KRASHI.go('finals')); await pg.waitForSelector('[data-l]');
      for (let i = 0; i < 5; i++) { const c = await pg.evaluate(() => document.querySelector('[data-l]:not([disabled])').dataset.l); await pg.click('[data-l="' + c + '"]'); await pg.click('[data-r="' + c + '"]'); }
      if (!/All matched/.test(await pg.textContent('#fb'))) say('matching all five final letters does not finish');
      await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-5-finals.png') });
      /* Memory: find every pair */
      await pg.evaluate(() => KRASHI.go('memory')); await pg.waitForSelector('.mc');
      for (let guard = 0; guard < 40 && !(await pg.$('.done')); guard++) {
        /* the cards are hidden, so peek by turning two at a time and remembering (as a girl would) */
        const map = await pg.evaluate(() => window.__seen || {});
        const open = await pg.$$eval('.mc:not(.got)', bs => bs.map(b => +b.dataset.i));
        let pairAt = null; const byLetter = {};
        for (const i of open) if (map[i]) { (byLetter[map[i]] = byLetter[map[i]] || []).push(i); if (byLetter[map[i]].length === 2) { pairAt = byLetter[map[i]]; break; } }
        const pick = pairAt || open.filter(i => !map[i]).slice(0, 2).concat(open).slice(0, 2);
        for (const i of pick) { await pg.click('.mc[data-i="' + i + '"]'); const t = await pg.evaluate(i => { const b = document.querySelector('.mc[data-i="' + i + '"]'); return (b.getAttribute('aria-label') || '').replace(/^(Rashi|Block) /, ''); }, i);
          await pg.evaluate(([i, t]) => { window.__seen = window.__seen || {}; window.__seen[i] = t; }, [i, t]); }
        await pg.waitForTimeout(1200); }
      if (!(await pg.$('.done'))) say('the Memory game cannot be finished'); else await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-6-memory.png') });
      /* the shapes and nekudos */
      await pg.evaluate(() => KRASHI.go('words')); await pg.waitForSelector('#act .choice');
      await pg.click('#lv-t'); await pg.waitForSelector('#act .choice');
      if ((await pg.$$('#act .choice')).length !== 4) say('the triangle shape does not give four choices');
      await pg.click('#nik'); if (await pg.evaluate(() => /[ְ-ׇ]/.test([...document.querySelectorAll('#act .choice')].map(b => b.textContent).join('')))) say('Nekudos off still shows nekudos');
      await pg.click('#nik'); await pg.click('#lv-c'); await pg.waitForSelector('#act .choice');
      if ((await pg.$$('#act .choice')).length !== 2) say('the circle shape does not give two choices');
      await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-7-words.png') });
      /* her records: right steps (gems) and finished lessons went to the server */
      await pg.waitForTimeout(3000);
      const rights = sent.filter(s => s.right && /^Rashi-Letter-match$/.test(s.lesson)).length, ends = sent.filter(s => s.done).map(s => s.lesson);
      if (rights < 10) say('her ten right answers in Letter match did not all go to her records (' + rights + ')');
      if (!ends.includes('Rashi-Letter-match') || !ends.includes('Rashi-Final-letters') || !ends.includes('Rashi-Memory')) say('finished rounds are not saved as finished lessons (' + ends.join(', ') + ')');
      if (!(await pg.$('.k-gempop'))) say('no gem popped up for a right answer');
      /* Back to her world, and in again from her world */
      await pg.click('#kback'); if (!(await pg.waitForURL(/world\.html/, { timeout: 8000 }).then(() => true, () => false))) say('Back does not go to her world');
      await pg.waitForFunction(() => window.KWORLD, null, { timeout: 15000 }); await pg.evaluate(() => { const i = KWORLD.places.indexOf('rashi'); KWORLD.go(i); });
      await pg.waitForTimeout(600); await pg.screenshot({ path: path.join(shots, 'keser-rashi-' + tag + '-8-world.png') }); await pg.evaluate(() => KWORLD.enter());
      if (!(await pg.waitForURL(/rashi\/$/, { timeout: 8000 }).then(() => true, () => false))) say('Enter at רש״י in her world does not open the Rashi Lab');
      if (errs.length) say('page errors: ' + errs.slice(0, 3).join(' | '));
      await ctx.close();
    }
  } finally { srv.close(); }
  if (!fails.length) oks.push('Keser Girls 3.0 רש״י: opens from home and her world, its own Rashi font (licence with it), her nine stations and not the two she left out, Letter match ten right in a row, a wrong answer shows the right one, Final letters and Memory finish, shapes and nekudos work, right answers and finished rounds go to her records (gems), Back to her world, at Chromebook and phone size');
  return { fails, oks };
};
