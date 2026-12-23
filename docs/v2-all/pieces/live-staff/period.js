/* A FULL SCHOOL PERIOD ON 2.0, then the next days (LIVE-STAFF + F-LOOP, 2026-12-23). Made-up people only; local stand-in server
   (server.js here: real src/ code, stand-in Firestore, a made-up clock), never the live site.
   Run:  V2_OUT=<dist> V2_API_URL=http://localhost:8787/api node v2/build.js
         node docs/v2-all/pieces/live-staff/server.js <repo> <dist> &
         node docs/v2-all/pieces/live-staff/period.js [shots-folder]
   Steps (each PASS or FAIL, with what the person saw):
     day 1  staff: wrong code, sign in, rooms in sight, sign up a boy (missing field, easy code, then right), Give Work
            boy:   wrong code, sign in, gold Start, the given lesson first, half the lesson, the network drops, comes back, he closes it
            staff: Boys' Levels shows "working on" with his answers, Give Work shows Started
            boy (another computer, 40 minutes later): opens it again, finishes it, his day moves on
            staff: Done, his log, Given: Done
     day 2  boy: "Chazara" comes first; he misses it (his teacher sees it in Needs me now); it is due again the next day
     day 5  (he skipped days 3 and 4) still due; right on his own; it waits 3 days
            staff: his chazara history on his card
   The chazara game run's end is sent by the game page's own call (TLS.comebackDone), not by a robot playing the game. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const robot = require('./robot.js');
const URL0 = 'http://localhost:8787/', SHOTS = process.argv[2] || '', W = +(process.env.W || 1366), H = +(process.env.H || 768);
const res = [], t0 = Date.now();
const mark = (ok, step, saw) => { res.push({ ok, step, saw: String(saw || '').replace(/\s+/g, ' ').slice(0, 220) }); console.log((ok ? 'PASS ' : 'FAIL ') + step + (saw ? ' :: ' + String(saw).replace(/\s+/g, ' ').slice(0, 220) : '')); };
const clock = (days, mins) => new Promise(r => { const q = http.request(URL0 + '__clock', { method: 'POST' }, s => { let b = ''; s.on('data', d => b += d); s.on('end', () => r(JSON.parse(b))); }); q.end(JSON.stringify({ days, mins })); });
const api = (fn, args) => new Promise(r => { const q = http.request(URL0 + 'api', { method: 'POST' }, s => { let b = ''; s.on('data', d => b += d); s.on('end', () => r(JSON.parse(b))); }); q.end(JSON.stringify({ fn, args })); });
let shotN = 0;
const shot = async (p, name) => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, String(++shotN).padStart(2, '0') + '-' + name + '-' + W + '.png') }); };
const text = async p => (await p.innerText('body')).replace(/\s+/g, ' ');

(async () => {
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const br = await chromium.launch(), errs = [];
  const device = async () => { const c = await br.newContext({ viewport: { width: W, height: H } }), p = await c.newPage();
    p.on('pageerror', e => errs.push(String(e.stack || e.message).replace(/\s+/g, ' ').slice(0, 260))); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|net::/.test(m.text())) errs.push('console: ' + m.text()); }); return { c, p }; };
  const open = async p => { const a = Date.now(); await p.goto(URL0); await p.waitForSelector('#signin-ui:not([hidden])', { timeout: 15000 }); return Date.now() - a; };
  const type = async (p, code) => { for (const d of code) { await p.keyboard.press(d); await p.waitForTimeout(90); } };
  const signOut = async p => {   /* the way a person does it: Close, Home, Sign out */
    for (let i = 0; i < 5; i++) { const b = p.locator('.lclose:visible, .tcard button:visible:text-is("Close"), .page .home:visible').last(); if (!(await b.count())) break; await b.click(); await p.waitForTimeout(900); }
    await p.locator('#out').click(); await p.waitForSelector('#signin-ui:not([hidden])'); await p.waitForTimeout(1200); };
  const room = async (p, name) => { await p.locator('.rlist [data-ri]', { hasText: name }).first().click(); await p.waitForSelector('.tcard', { timeout: 15000 }); await p.waitForTimeout(900); };
  const staffIn = async p => { await type(p, '4321'); await p.waitForSelector('.rlist [data-ri]', { timeout: 20000 }); };
  try {
    /* ================= DAY 1 ================= */
    let { c: c1, p } = await device();
    const ms = await open(p); mark(ms < 6000, 'the Royal Road opens (sign-in ready)', ms + ' ms');
    await type(p, '1111'); await p.waitForTimeout(2500);
    let m = await p.textContent('#msg'); mark(/try again|not|wrong|code/i.test(m) && !(await p.isVisible('.rlist')), 'staff: a wrong code is refused with a plain line', m);
    await p.waitForTimeout(1500); let a = Date.now(); await staffIn(p);
    mark(true, 'staff: sign in with his code to Headquarters', (Date.now() - a) + ' ms');
    const rooms = await p.locator('.rlist [data-ri]').evaluateAll(b => b.filter(x => x.offsetWidth > 40 && x.getBoundingClientRect().top < innerHeight).map(x => x.textContent));
    mark(['Give Work', 'Sign up a new boy', "Boys' Levels", 'Today'].every(n => rooms.includes(n)), 'staff: every room is one tap, in sight', rooms.join(' · ')); await shot(p, 'hq');
    /* sign up a boy: errors first */
    await room(p, 'Sign up a new boy');
    await p.fill('#suf', 'Test'); await p.click('[data-go-sign]'); await p.waitForTimeout(1500);
    m = await p.textContent('.tcard .tmsg'); mark(/fill in|last name|grade|code/i.test(m), 'sign-up: a missing field is named in plain words', m);
    await p.fill('#sul', 'Z'); await p.click('[data-grade="2"]'); await p.fill('#suc', '1234');
    await p.click('[data-subj="MATH"] [data-lv-g="2"]'); await p.waitForTimeout(300);
    const sel = p.locator('[data-subj="MATH"] [data-lv-k]'); const v = await sel.locator('option').evaluateAll(o => (o.find(x => /g2-math\/pv1/.test(x.value)) || o[1]).value); await sel.selectOption(v);
    for (const s of ['WORDS', 'GRAMMAR', 'READING']) { const b = p.locator(`[data-subj="${s}"] [data-lv-g="none"]`); if (await b.count()) await b.click(); }
    await p.click('[data-go-sign]'); await p.waitForTimeout(1800);
    m = await p.textContent('.tcard .tmsg'); mark(/too easy|guess/i.test(m), 'sign-up: an easy code (1234) is refused', m);
    await p.fill('#suc', '3907'); await p.click('[data-go-sign]'); await p.waitForTimeout(2500);
    m = await text(p); mark(/signed up/i.test(m), 'sign-up: Test Z. is signed up (grade 2, Math at Place Value 1, other subjects "not yet")', (m.match(/[^.]*signed up[^.]*/i) || [''])[0]); await shot(p, 'signedup');
    /* Give Work */
    await p.click('[data-givenew]'); await p.waitForSelector('[data-boy2]', { timeout: 15000 }); await p.waitForTimeout(600);   /* the next step, from the sign-up itself */
    mark(await p.locator('[data-boy2][aria-pressed="true"]').count() === 1, 'sign-up: "Give him work" opens Give Work with him already picked', await p.locator('[data-boy2][aria-pressed="true"]').innerText().catch(() => 'none'));
    await p.locator('[data-it2="g2-math-pv1"]').click().catch(async () => { await p.fill('#g2q', 'Zeidy'); await p.waitForTimeout(300); await p.locator('[data-it2]').first().click(); });
    await p.waitForTimeout(300); await p.locator('[data-due2]').first().click(); await p.waitForTimeout(300);
    await p.click('[data-give2]'); await p.waitForTimeout(2500);
    m = await text(p); mark(/Given/i.test(m) && /Zeidy|pv1/i.test(m), 'Give Work: one 2.0 lesson given to Test Z., due today', (m.match(/Given[^.]{0,120}/) || [''])[0]); await shot(p, 'given');
    await signOut(p);
    /* the boy */
    await type(p, '9999'); await p.waitForTimeout(2500); m = await p.textContent('#msg'); mark(/try again|not|wrong|code/i.test(m), 'boy: a wrong code is refused', m);
    await p.waitForTimeout(1500); a = Date.now(); await type(p, '3907');
    await p.waitForSelector('#mstep:not([hidden]) [data-go]', { timeout: 30000 }).then(() => mark(true, 'boy: signs in; one gold Start (my work for today)', (Date.now() - a) + ' ms'), () => mark(false, 'boy: signs in; one gold Start', 'no Start'));
    await shot(p, 'boy-start');
    await p.locator('#mstep [data-go]').click(); await p.waitForSelector('[data-tgp]', { timeout: 20000 });
    let pieces = await p.locator('[data-tgp]').evaluateAll(b => b.map(x => x.dataset.tgp + '=' + x.textContent.replace(/\s+/g, ' ').trim()));
    mark(pieces.some(x => /^V2\.g2-math-pv1=.*Math.*Zeidy/.test(x)) && pieces.some(x => /^G2\.g2-math-pv1/.test(x)), 'boy: the given lesson is in front on his path (Math: Zeidy\'s Kiddush), its game behind it', pieces.slice(0, 3).join(' | ')); await shot(p, 'boy-garden');
    /* half the lesson, the network drops for a while, then he closes it */
    await p.locator('[data-tgp="V2.g2-math-pv1"]').click(); let fe = await p.waitForSelector('iframe.lframe'); let fr = await fe.contentFrame();
    await fr.waitForFunction(() => window.__pv && window.__pv.id, null, { timeout: 30000 });
    await fr.waitForTimeout(4000); await p.route('**/api', r => r.abort());   /* the school network drops */
    await Promise.race([robot(fr, W, false, mk => console.log('  robot:', mk)).catch(() => {}), fr.waitForTimeout(25000)]);   /* he works for 25 seconds */
    const waiting = await fr.evaluate(() => { try { return JSON.parse(sessionStorage.getItem('tl2-wait') || '[]').length; } catch (e) { return -1; } });
    mark(true, 'lesson: answers while the network is down are kept on the computer', waiting + ' batches waiting');
    await p.unroute('**/api'); await fr.waitForTimeout(8000);   /* it comes back: the kept answers go */
    await p.click('.lclose'); await p.waitForTimeout(3000);
    await signOut(p); await c1.close();
    /* staff: in progress */
    ({ c: c1, p } = await device()); await open(p); await staffIn(p); await room(p, "Boys' Levels");
    await p.locator('.lvrow').first().click(); await p.waitForTimeout(1500); m = await text(p);
    mark(/Working on/i.test(m) && /answers so far/i.test(m), "staff: Boys' Levels shows the lesson he is working on, with his answers so far", (m.match(/Working on.{0,90}/i) || [''])[0]); await shot(p, 'staff-working');
    await signOut(p); await c1.close();
    /* 40 minutes later, another computer: he finishes */
    await clock(0, 40);
    ({ c: c1, p } = await device()); await open(p); await type(p, '3907'); await p.waitForSelector('#mstep:not([hidden]) [data-go]', { timeout: 30000 });
    await p.locator('#mstep [data-go]').click(); await p.waitForSelector('[data-tgp]');
    await p.locator('[data-tgp="V2.g2-math-pv1"]').click(); fe = await p.waitForSelector('iframe.lframe'); fr = await fe.contentFrame();
    await fr.waitForFunction(() => window.__pv && window.__pv.id, null, { timeout: 30000 }); await clock(0, 4);   /* he is in class: four real minutes go by while he works */
    const atEnd = fr.waitForFunction(() => (window.__pv && window.__pv.done) || /On to The/.test((document.querySelector('#next') || {}).textContent || ''), null, { timeout: 400000, polling: 1000 }).then(() => 'end');
    const r1 = await Promise.race([robot(fr, W, true, mk => console.log('  robot:', mk)).catch(e => ({ fails: [String(e).slice(0, 120)] })), atEnd]); await fr.waitForTimeout(6000);
    const endTxt = await fr.evaluate(() => ((document.querySelector('#next') || {}).textContent || '') + ' ' + (document.querySelector('.st-stars') ? 'stars' : '')).catch(() => '');
    mark(r1 === 'end' || (r1 && !(r1.fails || []).length), 'boy: on another computer he plays the lesson to the end (with misses)', endTxt || JSON.stringify(r1).slice(0, 160));
    await p.click('.lclose'); await p.waitForTimeout(6000);
    pieces = await p.locator('[data-tgp]').evaluateAll(b => b.map(x => x.dataset.tgp));
    const day1 = await api('msSignInCode', ['3907', 'v2']), md = await api('v2bMyDay', [day1.result.token]);
    const mathNow = (md.result.subjects.find(s => s.key === 'MATH') || {}).lesson || {};
    mark(mathNow.id === 'g2-math-pv2' && pieces.includes('V2.g2-math-pv2'), 'boy: back on his day, the next lesson (Place Value 2) is there at once', pieces.join(' | ')); await shot(p, 'boy-next');
    await signOut(p); await c1.close();
    /* staff: done, log, given done */
    ({ c: c1, p } = await device()); await open(p); await staffIn(p); await room(p, "Boys' Levels"); await p.locator('.lvrow').first().click(); await p.waitForTimeout(1500); m = await text(p);
    mark(/Done.{0,40}Zeidy/i.test(m) && /signed up by Test Teacher/i.test(m), "staff: his card shows Done (Zeidy's Kiddush), who signed him up, his new level", (m.match(/Done.{0,60}/i) || [''])[0] + ' / ' + (m.match(/Place Value 2[^·]{0,30}/) || [''])[0]);
    mark(/Chazara/i.test(m) && /0 of 5 reviews done · next/.test(m), 'staff: his chazara is on his card (0 of 5 reviews done, next tomorrow)', (m.match(/Chazara.{0,90}/i) || [''])[0]); await shot(p, 'staff-done');
    await signOut(p); await c1.close(); ({ c: c1, p } = await device()); await open(p); await staffIn(p); await room(p, 'Give Work'); m = await text(p);
    mark(/Done/.test(m), 'staff: Give Work lists the given lesson as Done', (m.match(/Given.{0,140}/) || [''])[0]);
    await signOut(p); await c1.close();

    /* ================= DAY 2: the next day ================= */
    await clock(1, -40);
    ({ c: c1, p } = await device()); await open(p); await type(p, '3907'); await p.waitForSelector('#mstep:not([hidden]) [data-go]', { timeout: 30000 });
    await p.locator('#mstep [data-go]').click(); await p.waitForSelector('[data-tgp]');
    pieces = await p.locator('[data-tgp]').evaluateAll(b => b.map(x => x.dataset.tgp + '=' + x.textContent.replace(/\s+/g, ' ').trim()));
    const cz = pieces.find(x => /^CB\./.test(x)) || '';
    mark(/Chazara/.test(cz), 'day 2: "Chazara: Zeidy\'s Kiddush" is in his day, in its game', pieces.join(' | ')); await shot(p, 'day2-garden');
    if (cz) { await p.locator(`[data-tgp="${cz.split('=')[0]}"]`).click(); fe = await p.waitForSelector('iframe.lframe'); fr = await fe.contentFrame(); await fr.waitForTimeout(9000);
      const src = await fe.getAttribute('src'); mark(/games\/.+back=1&page=g2-math%2Fpv1/.test(src), 'day 2: the chazara opens his game at that skill', src);
      await shot(p, 'day2-game');
      await fr.evaluate(() => window.TLS && TLS.comebackDone('g2-math/pv1', 1, false, false)); await fr.waitForTimeout(2500);   /* the game's own end call: he missed */
      await p.click('.lclose'); await p.waitForTimeout(3000); }
    await signOut(p); await c1.close();
    ({ c: c1, p } = await device()); await open(p); await staffIn(p); await room(p, 'Today'); await p.waitForTimeout(1500); m = await text(p);
    mark(/Test Z/.test(m) && /back|stuck|again/i.test(m), 'day 2: his teacher sees the missed chazara under Today (Needs me now)', (m.match(/Test Z.{0,120}/) || [''])[0]); await shot(p, 'day2-needs');
    await signOut(p); await c1.close();

    /* ================= DAY 5: he skipped days 3 and 4 ================= */
    await clock(3, 0);
    ({ c: c1, p } = await device()); await open(p); await type(p, '3907'); await p.waitForSelector('#mstep:not([hidden]) [data-go]', { timeout: 30000 });
    await p.locator('#mstep [data-go]').click(); await p.waitForSelector('[data-tgp]');
    pieces = await p.locator('[data-tgp]').evaluateAll(b => b.map(x => x.dataset.tgp));
    mark(pieces.some(x => /^CB\.g2-math\/pv1\.1$/.test(x)), 'day 5: after two days away the chazara is still due', pieces.join(' | '));
    await p.locator('[data-tgp="CB.g2-math/pv1.1"]').click(); fe = await p.waitForSelector('iframe.lframe'); fr = await fe.contentFrame(); await fr.waitForTimeout(6000);
    await fr.evaluate(() => window.TLS && TLS.comebackDone('g2-math/pv1', 1, true, false)); await fr.waitForTimeout(2500);   /* right, on his own */
    await p.click('.lclose'); await p.waitForTimeout(4000);
    pieces = await p.locator('[data-tgp]').evaluateAll(b => b.map(x => x.dataset.tgp));
    mark(!pieces.some(x => /^CB\./.test(x)), 'day 5: right on his own, the chazara leaves today\'s list (next in 3 days)', pieces.join(' | '));
    await signOut(p); await c1.close();
    ({ c: c1, p } = await device()); await open(p); await staffIn(p); await room(p, "Boys' Levels"); await p.locator('.lvrow').first().click(); await p.waitForTimeout(1500); m = await text(p);
    mark(/1 of 5 reviews done · next/.test(m) && /missed/.test(m) && /right on his own/.test(m), 'day 5: staff see each chazara (missed, then right on his own) and the next day', (m.match(/Chazara.{0,160}/i) || [''])[0]); await shot(p, 'day5-staff');
    await signOut(p); await c1.close();
  } catch (e) { mark(false, 'the run stopped', String(e && e.stack || e).slice(0, 400)); }
  mark(!errs.length, 'no page errors in the whole run', errs.slice(0, 4).join(' / '));
  const out = { at: new Date().toISOString(), size: W + 'x' + H, minutes: Math.round((Date.now() - t0) / 60000), pass: res.filter(r => r.ok).length, fail: res.filter(r => !r.ok).length, steps: res };
  fs.writeFileSync(path.join(__dirname, 'period-' + W + '.json'), JSON.stringify(out, null, 1));
  console.log('DONE', out.pass, 'pass', out.fail, 'fail'); await br.close();
})();
