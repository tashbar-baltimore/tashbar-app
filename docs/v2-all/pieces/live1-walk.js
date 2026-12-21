/* LIVE1 walk (preview, made-up people only): staff signs up a student, gives a lesson, sees Given; the student opens it (Started) and finishes it (Done);
   reopens it; staff sees Done with the score and the log. W/H env for the size. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const dist = process.env.V2_OUT || 'dist-v2', SH = (process.env.SHOTS || '.') + '/';   /* build first: V2_OUT=<dir> node v2/build.js */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.mp3':'audio/mpeg', '.glb':'model/gltf-binary' };
const LESSON = process.env.LESSON || 'g2-math-pv1';
(async () => {
  const W = +(process.env.W || 1366), H = +(process.env.H || 768), tag = W + '';
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: W, height: H } });
  await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.host !== 'v2.test') return r.abort();
    let f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
  const res = [], step = (ok, m) => { res.push((ok ? 'PASS ' : 'FAIL ') + m); };
  const shot = async n => pg.screenshot({ path: SH + tag + '-' + n + '.png' });
  const txt = async () => (await pg.locator('.tcard').last().innerText().catch(() => '')).replace(/\s+/g, ' ');
  const card = () => pg.locator('.tcard').last();
  const click = async (sel, opt) => { await card().locator(sel, opt).first().click(); await pg.waitForTimeout(500); };
  const room = async name => { const ok = await pg.evaluate(n => { const b = [...document.querySelectorAll('.room3d button')].find(x => x.textContent.trim().startsWith(n)); if (b) { b.click(); return 1; } return 0; }, name); if (!ok) throw new Error('no room ' + name); await pg.waitForTimeout(1500); };
  const signin = async c => { for (const k of c) await pg.keyboard.press(k); await pg.waitForTimeout(3500); };
  const signout = async () => { await pg.evaluate(() => document.querySelector('.tool .tclose')?.click()); await pg.waitForTimeout(400); await pg.evaluate(() => document.querySelector('.lplay .lclose')?.click()); await pg.waitForTimeout(300);
    await pg.evaluate(() => document.getElementById('out').click()); await pg.waitForTimeout(2500); };
  await pg.goto('http://v2.test/?demo'); await pg.waitForTimeout(2500);
  // STAFF: add a student
  await signin('7777'); await room('Sign up a new boy');
  await card().locator('#suf').fill('Testy'); await card().locator('#sul').fill('Q'); await click('[data-grade="2"]'); await card().locator('#suc').fill('3907');
  for (const k of ['MATH', 'WORDS', 'GRAMMAR', 'READING']) {
    if (k === 'MATH') { await click(`[data-subj="${k}"] [data-lv-g="2"]`); await card().locator(`[data-subj="${k}"] select`).selectOption('/g2-math/pv1.html'); await pg.waitForTimeout(300); }
    else await click(`[data-subj="${k}"] [data-lv-g="none"]`); }
  await shot('1-signup-filled'); await click('[data-go-sign]'); await pg.waitForTimeout(800); await shot('2-signed-up');
  step(/Testy Q\. is signed up/i.test(await txt()), 'staff signs up a test student (Testy Q., Grade 2, code 3907)');
  // STAFF: give work (from the done screen's Give Work)
  await click('[data-givev2]'); await pg.waitForTimeout(1200);
  let t = await txt(); step(/2\.0 students/.test(t) && await card().locator('[data-v2boy][aria-pressed="true"]').count() === 1, 'Give Work opens with "2.0 students" and the new student picked');
  await card().locator('#gq').fill('Kiddush'); await pg.waitForTimeout(400);
  const it = card().locator('[data-it^="V2."]'); step(await it.count() >= 1, 'the approved 2.0 lesson is on the list: ' + (await it.first().innerText().catch(() => 'none')));
  await it.first().click(); await pg.waitForTimeout(400); await shot('3-give'); await click('[data-give]'); await pg.waitForTimeout(800); await shot('4-given');
  t = await txt(); step(/Given: one lesson/.test(t) && /Testy Q\. · .*Given not opened yet/.test(t), 'given; progress shows Given, not opened yet');
  await signout();
  // STUDENT: his day, open, finish
  await signin('3907'); const start = pg.locator('#mstep [data-go]'); await start.waitFor({ state: 'visible', timeout: 20000 }).catch(() => {}); await pg.waitForTimeout(1500); await shot('5-student-home');
  step(await start.isVisible(), 'the student sees the gold Start (given work)');
  await start.click(); const piece = pg.locator('button:visible', { hasText: "Zeidy" }).first(); await piece.waitFor({ timeout: 20000 }).catch(() => {}); await pg.waitForTimeout(800); await shot('6-today');
  step(await piece.count() > 0, 'the given lesson is in his day');
  await piece.click(); await pg.waitForTimeout(4000); await shot('7-lesson-open');
  const fr = pg.frameLocator('iframe.lframe'); step(await pg.locator('iframe.lframe').count() === 1, 'the lesson opens');
  /* the lesson's Done screen posts {tl2:'done'}; here it is sent from inside the lesson frame (play to Done is v2/tests/g2-math-pv.js) */
  await pg.frames().find(f => /pv1/.test(f.url())).evaluate(() => parent.postMessage({ tl2: 'done', passed: true, right: 16, of: 18 }, '*'));
  await pg.waitForTimeout(1500); await shot('8-done'); step(/You did it!/.test(await pg.locator('.ldone').innerText()), 'Done screen: You did it! 16 of 18');
  await pg.locator('.ldone button').click(); await pg.waitForTimeout(1500);
  // reopen: sign out, sign back in as the student: the finished lesson is done, the next one is there
  await signout(); await signin('3907'); await start.waitFor({ state: 'visible', timeout: 20000 }).catch(() => {}); await start.click();
  const nxt = pg.locator('button:visible', { hasText: "Zeidy's Slips" }).first(); await nxt.waitFor({ timeout: 20000 }).catch(() => {}); await pg.waitForTimeout(800); await shot('9-reopen-day');
  const old = await pg.locator('button:visible', { hasText: "Zeidy's Kiddush" }).count();
  step(await nxt.count() > 0 && old === 0, 'signed in again: Zeidy\'s Kiddush is done and gone; his next lesson (Zeidy\'s Slips) is there');
  await nxt.click(); await pg.waitForTimeout(3000); step(await pg.locator('iframe.lframe').count() === 1, 'he opens his next lesson');
  await signout();
  await signin('7777'); await room('Give Work'); await pg.waitForTimeout(1500); await card().locator('h3', { hasText: 'how far they got' }).scrollIntoViewIfNeeded(); await shot('10-staff-progress');
  t = await txt(); step(/Testy Q\. · Zeidy's Kiddush Done 16 of 18 right/.test(t) && /0 given · 0 started · 1 done/.test(t), 'staff progress: Done, 16 of 18 right');
  await pg.evaluate(() => document.querySelector('.tool .tclose')?.click()); await room("Boys' Levels"); await card().locator('[data-boy]', { hasText: 'Testy' }).click(); await pg.waitForTimeout(1200);
  await card().locator('h3', { hasText: 'Changes' }).scrollIntoViewIfNeeded(); await shot('11-staff-card-log');
  t = await txt(); step(/Work given/i.test(t) && /Done, 16 of 18 right/.test(t), 'the student card shows the work: Done, 16 of 18 right');
  const lg = (await card().locator('.trow').allInnerTexts()).map(x => x.replace(/\s+/g, ' ')); console.log('LOG ROWS:\n ' + lg.map(x => x.replace(/\s+/g, ' ')).join('\n '));
  step(["Zeidy's Kiddush given · Preview Rebbe", "Zeidy's Kiddush opened · Testy Q.", "Zeidy's Kiddush finished 16 of 18 · Testy Q.", "Zeidy's Slips opened · Testy Q.", 'finished Zeidy\'s Kiddush'].every(w => lg.some(x => x.includes(w))), 'the log: given (by the teacher), opened, finished 16 of 18, moved up, next lesson opened (each with who and when)');
  await b.close(); console.log(res.join('\n')); if (errs.length) console.log('PAGE ERRORS', errs);
})().catch(e => { console.error(e); process.exit(1); });
