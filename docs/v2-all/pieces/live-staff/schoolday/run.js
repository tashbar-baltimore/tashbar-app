/* SCHOOL-DAY RUN (LIVE-STAFF + F-LOOP, 2026-12-23): one school period and the days after, played with real taps on the built 2.0 site
   against the stand-in school server (server.js here). MADE-UP people only: Test Teacher (4321), Test Z. (3907, Grade 2), Test Y. (5826, Grade 3).
   Each "device" is a fresh browser (nothing kept between them, like another Chromebook). Results: results.json in OUT. Run: OUT=<dir> node run.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const OUT = process.env.OUT || '.', U = 'http://localhost:8787/', res = [], robot = require('../robot.js');
const log = (step, ok, what) => { res.push({ step, ok, what }); console.log((ok ? 'PASS ' : 'FAIL ') + step + ': ' + what); fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(res, null, 1)); };
const post = (u, j) => fetch(U + u, { method: 'POST', body: JSON.stringify(j || {}) }).then(r => r.json());
const run = (fn, ...args) => post('__run', { fn, args });
let shotN = 0;
async function device(name, w, h, fn) {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: w, height: h } }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR_FAILED/.test(m.text())) errs.push(m.text()); });
  p.shot = async n => p.screenshot({ path: path.join(OUT, String(++shotN).padStart(2, '0') + '-' + name + '-' + n + '.png') });
  p.txt = async () => (await p.innerText('body')).replace(/\s+/g, ' ');
  try { await p.goto(U); await p.waitForTimeout(2500); await fn(p); } catch (e) { log(name, false, 'stopped: ' + String(e.message || e).split('\n')[0].slice(0, 200)); await p.shot('stopped').catch(() => {}); }
  log(name + ' page errors', !errs.length, errs.length ? errs.slice(0, 3).join(' / ') : 'none'); await b.close();
}
const code = async (p, c, wait) => { for (const d of c) { await p.keyboard.press(d); await p.waitForTimeout(120); } await p.waitForTimeout(wait || 3000); };
const room = async (p, n) => { const c = p.locator('.tool button:has-text("Close"):visible').first(); if (await c.count()) { await c.click(); await p.waitForTimeout(800); } await p.locator('.rlist [data-ri]', { hasText: n }).first().click(); await p.waitForTimeout(2500); };
const tap = async (p, sel) => p.$eval(sel, e => e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
const today = async () => (await run('gcDay_')).result;

/* the Downhill review: open his day's review piece, Start, Skip the intro; answer the review gates as asked ('wrong' or 'right') */
async function downhill(p, plan) {
  const fe = await p.waitForSelector('iframe.lframe', { timeout: 20000 }); const g = await fe.contentFrame(); await g.waitForTimeout(3000);
  await g.click('button:has-text("Start")'); await g.waitForTimeout(1500); if (await g.$('button:has-text("Skip")')) await g.click('button:has-text("Skip")');
  const seen = []; let shot = false;
  for (let t = 0; t < 80 && seen.length < plan.length; t++) { await g.waitForTimeout(400);
    const f = await g.$eval('.fc-fact', e => e.innerText).catch(() => ''), m = /(\d+) × (\d+) = \?/.exec(f);
    if (m && seen[seen.length - 1] !== m[0]) { const r = String(+m[1] * +m[2]), gates = await g.$$eval('.fc-crate', bs => bs.map(x => x.dataset.v)); if (gates.length < 2) continue;
      const want = plan[seen.length]; seen.push(m[0]); const v = want === 'right' ? r : gates.find(x => x !== r);
      await g.$eval(`.fc-crate[data-v="${v}"]`, e => e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))); }
    if (!shot && await g.$('.fc-why')) { shot = true; await p.shot('downhill-model'); }
  }
  await g.waitForTimeout(2500); return { seen, cb: await g.evaluate(() => window.__cb || null) };
}
async function boyDay(p, c) { await code(p, c, 6000); await p.locator('[data-go="@today"]:visible').first().click(); await p.waitForTimeout(7000); }

(async () => {
  const D1 = await today(); log('clock', true, 'school day 1 is ' + D1 + ' (the stand-in server\'s day)');
  /* ===== DAY 1, period starts: the teacher at the staff Chromebook ===== */
  await device('day1-staff', 1366, 768, async p => {
    await code(p, '9999'); log('staff wrong code', /didn't work/.test(await p.txt()), 'a wrong code is refused in plain words: "That code didn\'t work. Try again."');
    await code(p, '4321'); const rooms = await p.$$eval('.rlist [data-ri]', bs => bs.filter(b => b.offsetWidth > 20).map(b => b.innerText));
    log('staff sign-in', /Headquarters/i.test(await p.txt()) && rooms.length >= 8, 'Headquarters, every room a button in view: ' + rooms.join(', ')); await p.shot('hq');
    await room(p, 'Sign up a new boy'); await p.shot('signup-form');
    await p.click('[data-go-sign]').catch(() => {}); await p.waitForTimeout(1200); const e1 = await p.txt();
    log('sign-up with nothing filled', !/is signed up/i.test(e1), 'refused; the page says: ' + ((/[^.]*(first name|name|grade|code)[^.]*\./i.exec(e1) || [''])[0].slice(0, 120) || '(no message found)'));
    const fill = async (first, li, grade, c, rx) => { await p.fill('#suf', first); await p.fill('#sul', li); await p.click(`[data-grade="${grade}"]`); await p.fill('#suc', c);
      await p.click(`[data-subj="MATH"] [data-lv-g="${grade}"]`); await p.waitForTimeout(300); const sel = p.locator('[data-subj="MATH"] [data-lv-k]');
      const v = await sel.locator('option').evaluateAll((o, rx) => (o.find(x => new RegExp(rx).test(x.value)) || {}).value, rx); await sel.selectOption(v);
      for (const s of ['WORDS', 'GRAMMAR', 'READING']) await p.click(`[data-subj="${s}"] [data-lv-g="none"]`); await p.click('[data-go-sign]'); await p.waitForTimeout(2500); return v; };
    const v1 = await fill('Test', 'Z', 2, '3907', 'pv1'); log('sign up Test Z.', /Test Z\. is signed up/i.test(await p.txt()), 'Grade 2, Math ' + v1 + ', other subjects off'); await p.shot('signed-up');
    await p.click('button:has-text("Sign up another boy")'); await p.waitForTimeout(1500);
    await fill('Test', 'Y', 3, '3907', 'times1'); const e2 = await p.txt();
    log('a code already taken', !/Test Y\. is signed up/i.test(e2), 'refused: ' + ((/[^.]*(taken|in use|already)[^.]*\./i.exec(e2) || ['(no message found)'])[0].slice(0, 120)));
    await p.fill('#suc', '5826'); await p.click('[data-go-sign]'); await p.waitForTimeout(2500); log('sign up Test Y.', /Test Y\. is signed up/i.test(await p.txt()), 'Grade 3, Math times1 (Times 0, 1, 2, 5 and 10)');
    await room(p, 'Give Work'); await p.shot('give-work');
    const z = await p.$$eval('[data-boy2]', bs => bs.map(b => b.innerText.replace(/\s+/g, ' ').trim()));
    await p.locator('[data-boy2]', { hasText: 'Test Z.' }).click(); await p.click('[data-it2="g2-math-pv1"]'); await p.waitForTimeout(300);
    const due = p.locator('[data-due2]').first(); if (await due.count()) await due.click();
    await p.click('[data-give2]'); await p.waitForTimeout(2500); const g = await p.txt();
    log('give work', /Zeidy's Kiddush/.test(g) && /Given/.test(g), 'students listed: ' + z.join(' / ') + '; gave Zeidy\'s Kiddush to Test Z., due today; the Given list shows it'); await p.shot('given');
  });
  /* ===== DAY 1: Test Z. at a student Chromebook ===== */
  await device('day1-testZ', 1366, 768, async p => {
    await code(p, '3900'); log('student wrong code', /didn't work/.test(await p.txt()), 'refused in plain words');
    await boyDay(p, '3907'); const d = await p.txt(); await p.shot('his-day');
    log('his day', /Zeidy's Kiddush/.test(d), 'the given lesson is first: ' + ((/Zeidy's Kiddush[^]{0,80}/.exec(d) || [''])[0]));
    await p.locator('[data-tgp="V2.g2-math-pv1"]').first().click(); await p.waitForTimeout(4000);
    const fe = await p.waitForSelector('iframe.lframe'); const fr = await fe.contentFrame(); await fr.waitForTimeout(6000);
    /* an error mid-lesson: the school server cannot be reached for 20 seconds */
    let dropped = 0; await p.route('**/api', r => { dropped++; r.abort(); }); setTimeout(() => p.unroute('**/api').catch(() => {}), 20000);
    await post('__clock', { ms: 4 * 60000 });   /* the lesson takes him about 15 minutes in class; the robot is faster, so the server's clock moves 4 minutes */
    const bad = []; let r = {}; try { r = await robot(fr, 1366, true, m => bad.push(m)); } catch (e) { bad.push('robot: ' + String(e.message).split('\n')[0].slice(0, 120)); } await p.waitForTimeout(8000);
    const inGame = /Course|Gates|of 20/.test(await fr.evaluate(() => document.body.innerText).catch(() => '')) || await fr.evaluate(() => !!(window.__pv && window.__pv.done)).catch(() => false);
    log('play the lesson (with misses)', inGame, 'robot with real taps, misses on purpose; ' + (inGame ? 'lesson done, its game half (The Cedar Peak Cup) opened' : 'did not reach the end: ' + bad.join('; ')) + '; ' + dropped + ' server calls failed while the network was down (20 s)');
    await p.shot('lesson-end');
    const led = await run('v2mLedger_', (await run('v2bBoys_')).result.filter(b => b.first === 'Test' && b.li === 'Z')[0].id);
    const pass = (led.result || []).filter(x => /pv1:pass$/.test(x.key));
    log('the pass is saved on the server', pass.length === 1, pass.length ? 'g2-math/pv1 pass on ' + pass[0].day + ' (sent after the network came back)' : 'no pass in the 2.0 ledger: ' + JSON.stringify((led.result || []).map(x => x.key)).slice(0, 200));
  });
  /* ===== DAY 1, end of the period: the teacher checks ===== */
  await device('day1-staff-check', 1366, 768, async p => {
    await code(p, '4321'); await room(p, "Boys' Levels"); await p.locator('[data-boy]', { hasText: 'Test Z.' }).click(); await p.waitForTimeout(2000); const t = await p.txt(); await p.shot('testZ-card');
    log('staff see his work', /Done[^]*Zeidy's Kiddush/i.test(t) && /finished Zeidy's Kiddush/i.test(t), 'Test Z.\'s card: Done Zeidy\'s Kiddush, his log "finished Zeidy\'s Kiddush"; level now: ' + ((/Place Value \d[^·]*/.exec(t) || [''])[0].trim()));
    await room(p, 'Give Work'); const g = await p.txt(); log('Given list', /Test Z\.[^]{0,90}Done/i.test(g), 'Zeidy\'s Kiddush for Test Z.: ' + ((/Test Z\.[^]{0,90}/.exec(g) || [''])[0]));
  });
  /* the F-LOOP proof: Test Y. learned 2 x 5 today (times1). times1 is not on LESSONS.json yet, so its pass is seeded here, as the lesson would save it */
  const Y = (await run('v2bBoys_')).result.filter(b => b.first === 'Test' && b.li === 'Y')[0]; if (!Y) { log('Test Y.', false, 'not signed up: the rest cannot run'); return; }
  const sp = await post('__pass', { sid: Y.id, page: 'g3-math/times1', day: D1 }); if (!sp.result) { log('Test Y. learns 2 × 5', false, 'the seeded pass was not saved: ' + JSON.stringify(sp)); return; }
  log('Test Y. learns 2 × 5', true, 'g3-math/times1 passed on ' + D1 + ' (seeded: times1 waits for approval)');
  /* ===== DAY 2: another Chromebook ===== */
  await post('__clock', { days: 1 }); const D2 = await today();
  await device('day2-testY', 1366, 768, async p => {
    await boyDay(p, '5826'); const d = await p.txt(); await p.shot('his-day');
    const piece = await p.$('[data-tgp="CB.g3-math/times1.1"]'); log('next day: the review is in his day', !!piece, D2 + ': "' + ((/Review: [^·]{0,40}/.exec(d) || ['(not shown)'])[0].trim()) + '"');
    /* an error: he opens the review and leaves before the first gate: it stays due */
    await piece.click(); await p.waitForTimeout(5000); await p.goto(U); await p.waitForTimeout(2500);
    let due = (await run('v2lDue_', Y.id)).result; log('left before answering', due.length === 1, 'still due (' + due.map(x => x.page + ' day ' + x.window).join(', ') + ')');
    await boyDay(p, '5826'); await p.locator('[data-tgp="CB.g3-math/times1.1"]').click(); await p.waitForTimeout(3000);
    const r = await downhill(p, ['wrong', 'right']); await p.shot('downhill-after');
    log('fresh item, a miss, the model, a different item', r.cb && r.cb.first === false && r.cb.after === true && r.cb.item !== r.cb.item2, 'gates: ' + r.seen.join(' then ') + '; sent ' + JSON.stringify(r.cb));
    const h = (await run('v2lHistory_', Y.id)).result[0];
    log('a coached answer is not mastery', h && h.next === (await run('v2lAdd_', D2, 1)).result && !h.hist[0].mastered, 'next review ' + (h && h.next) + ' (tomorrow); "' + (h && h.hist[0].why) + '"');
  });
  await device('day2-testZ-phone', 390, 844, async p => {
    await boyDay(p, '3907'); const d = await p.txt(); await p.shot('his-day');
    log('day 2 on a phone: Test Z.', /Zeidy's Slips/.test(d) && !!(await p.$('[data-tgp^="CB.g2-math/pv1"]')), 'next lesson Zeidy\'s Slips; review of Zeidy\'s Kiddush in its game (The Cedar Peak Cup)');
  });
  /* ===== DAY 3: Test Y. is absent. DAY 4: the review is still due ===== */
  await post('__clock', { days: 2 }); const D4 = await today();
  await device('day4-testY', 1366, 768, async p => {
    await boyDay(p, '5826'); const piece = await p.$('[data-tgp="CB.g3-math/times1.1"]');
    log('skipped a day: still due', !!piece, D4 + ': the review waits for him');
    await piece.click(); await p.waitForTimeout(3000); const r = await downhill(p, ['right']);
    const seenBefore = (await run('v2lHistory_', Y.id)).result[0];
    log('a fresh item, right on his own', r.cb && r.cb.first === true && seenBefore.hist.length === 2 && [seenBefore.hist[0].item, seenBefore.hist[0].item2].indexOf(r.cb.item) < 0, 'gate ' + r.seen[0] + ' (not one he had); next review ' + seenBefore.next);
  });
  await device('day4-staff', 1366, 768, async p => {
    await code(p, '4321'); await room(p, "Boys' Levels"); await p.locator('[data-boy]', { hasText: 'Test Y.' }).click(); await p.waitForTimeout(2000); const t = await p.txt(); await p.shot('testY-card');
    log('staff see the review history', /Review/i.test(t) && /review \(day 1\)/.test(t), ((/Review [^]{0,120}/.exec(t) || [''])[0]) + ' | ' + ((t.match(/review \(day 1\)[^·]*/g) || []).join(' | ')).slice(0, 400));
  });
  const calls = JSON.parse(fs.readFileSync(path.join(process.env.CALLS || __dirname, 'calls.json'), 'utf8')), slow = calls.filter(c => c.ms > 1500), errs = calls.filter(c => !c.ok);
  log('server calls', true, calls.length + ' calls; ' + errs.length + ' answered with an error (' + [...new Set(errs.map(c => c.fn + ': ' + c.error))].slice(0, 6).join('; ') + '); slowest ' + Math.max(...calls.map(c => c.ms || 0)) + ' ms on the stand-in');
  console.log(res.filter(r => !r.ok).length + ' FAIL of ' + res.length);
})();
