/* 2.0 TEST (run by tests/run.js): the QA account's live play of Grade 2 place value (PV1-PV3, 2026-12-23), each finding held so it cannot come back.
   - PV1 opening says what a stone is worth.
   - Together (any lesson): a miss is fixed by him; the answer is not shown on the first miss.
     PV1 build 416: the line follows his yard; a wrong Done keeps the yard. PV2 build 618 (he built 610) and stretch 734 (he typed 3): Try again, no answer.
     PV3 compare 756 / 289, wrong sign: Try again, no answer.
   - Practice: the sign of a compare counts only after he taps the bin that decides (PV3: Enter on a sign skipped it and earned credit).
   - The check gives no hints: a wrong bin in a compare is a wrong answer with no hint line (PV3 718 / 847); no lit bin (PV1 items 3 and 5, PV2 item 2).
   - A game opened from a no-money lesson opens with no money (Cedar Peak showed $0.00). */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
module.exports = async function (browser) {
  const fails = [], oks = [], R = path.join(__dirname, '..', '..');
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2pq-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { return { fails: ['PV live QA: the 2.0 build failed: ' + String(e.stderr || e).slice(0, 200)], oks }; }
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.route('**/*', r => { const u = new URL(r.request().url());
    if (u.host === 'v2.test') { let f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (u.pathname.endsWith('/')) f = path.join(f, 'index.html');
      if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); }
    return r.fulfill({ status: 204, body: '' }); });
  const bad = (m) => fails.push('PV live QA: ' + m), good = (m) => oks.push('PV live QA: ' + m);
  const open = async page => { await pg.goto('http://v2.test/g2-math/' + page + '.html?in=2&nomoney=1'); await pg.waitForFunction(() => window.PV && PV.L && window.Y2, null, { timeout: 30000 }); await pg.waitForTimeout(400); };
  const screen = id => pg.evaluate(id => { const sc = PV.L.screens.find(x => x.id === id); sc.run(sc); }, id);
  const rl = () => pg.evaluate(() => { const r = document.querySelector('#rl'); return r ? r.innerText : ''; });
  const cmd = () => pg.evaluate(() => { const c = document.querySelector('.st-cmd'); return c ? c.innerText : ''; });
  const nextTxt = () => pg.evaluate(() => { const n = document.querySelector('#next'); return n && n.offsetParent ? n.innerText.trim() : ''; });
  try {
    /* PV1 */
    await open('pv1');
    const hl = await pg.evaluate(() => (document.querySelector('.hline') || {}).textContent || '');
    (/A stone is 1/.test(hl) ? good : bad)('PV1 opening says "A stone is 1" (' + hl + ')');
    await screen('we1'); await pg.waitForTimeout(300);
    const g0 = await rl(); for (let i = 0; i < 4; i++) await pg.click('#y2a0'); const g1 = await rl();
    await pg.click('#y2a1'); await pg.click('#y2a2'); await pg.click('#y2dn'); await pg.waitForTimeout(200);
    const g2 = await rl(), kept = await pg.isVisible('#y2a2');
    (/\+ 100/.test(g0) && /\+ 10\b/.test(g1) && /411/.test(g2) && /Fix it/.test(g2) && kept && !/416/.test(g2) ? good : bad)
      ('PV1 Together 416: the line follows his yard ("' + g0 + '" then "' + g1 + '"); a wrong Done keeps the yard ("' + g2 + '", buttons ' + (kept ? 'stay' : 'gone') + ')');
    /* the check: no lit bin */
    const lit = await pg.evaluate(async () => { const n = () => [...document.querySelectorAll('*')].filter(e => /rgba\(242, ?182, ?44, ?(0)?\.25\)/.test(e.getAttribute('style') || '')).length, out = {};
      for (const m of ['check', 'learn']) { PV.ask({ sec: m === 'check' ? 'check' : 'practice' }, { kind: 'pad', n: 50, max: 3, say: 'What is the 5 in 356 worth?', show: '', short: 'w',
        keepDraw: function () { Y2.mat({ rows: [[3, 5, 6], null], glow: [1], labels: ['356'] }); }, why: 'x' }, m, function () {}); await new Promise(r => setTimeout(r, 250)); out[m] = n(); }
      return out; });
    (lit.check === 0 && lit.learn > 0 ? good : bad)('the check lights no bin (check ' + lit.check + ', practice ' + lit.learn + ')');
    /* after a check, Learn it again shows its lit bin again (the check's no-hint flag ends with the check) */
    const relit = await pg.evaluate(async () => { const n = () => [...document.querySelectorAll('*')].filter(e => /rgba\(242, ?182, ?44, ?(0)?\.25\)/.test(e.getAttribute('style') || '')).length;
      PV.ask({ sec: 'check' }, { kind: 'pad', n: 5, max: 1, say: 'x', show: '', short: 'x', why: 'x' }, 'check', function () {}); await new Promise(r => setTimeout(r, 200));
      const sc = PV.L.screens.find(x => x.id === 'teach1'); sc.run(sc); let best = 0;
      for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 300)); best = Math.max(best, n()); if (best) break; }   /* Watch me moves on by itself */
      return best; });
    (relit > 0 ? good : bad)('after a check, Watch me lights its bin again (' + relit + ' lit)');
    /* PV2 */
    await open('pv2');
    await screen('we1'); await pg.waitForTimeout(300);
    for (let i = 0; i < 6; i++) await pg.click('#y2a0'); await pg.click('#y2a1'); await pg.click('#y2dn'); await pg.waitForTimeout(250);
    const p21 = await rl(), p21k = await pg.isVisible('#y2a2');
    (/610/.test(p21) && /Fix it/.test(p21) && !/618/.test(p21) && p21k ? good : bad)('PV2 Together 618, he built 610: he fixes it, 618 is not shown ("' + p21 + '")');
    await screen('we2'); await pg.waitForTimeout(400);
    const hasPad = await pg.evaluate(() => !!document.querySelector('[data-k="3"]'));
    if (!hasPad) bad('PV2 Together stretch 734: no keypad found');
    else { await pg.click('[data-k="3"]'); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(400);
      const t = await nextTxt(), c = await cmd(); await pg.click('#next'); await pg.waitForTimeout(400); const pad2 = await pg.evaluate(() => !!document.querySelector('[data-k="3"]'));
      (t === 'Try again' && !/\b30\b/.test(c) && pad2 ? good : bad)('PV2 Together stretch 734, he typed 3: Try again (' + t + '), 30 not shown, the keypad comes back (' + pad2 + ')'); }
    /* PV3 */
    await open('pv3');
    await screen('we1'); await pg.waitForTimeout(300);
    await pg.click('button[data-y2m="0-0"]'); await pg.waitForTimeout(150); await pg.click('button[data-y2sg="0"]'); await pg.waitForTimeout(300);
    const t3 = await nextTxt(); (t3 === 'Try again' ? good : bad)('PV3 Together 756 / 289, wrong sign: Try again, no answer (' + t3 + ')');
    const ft0 = await pg.evaluate(() => STAGE.firstTry); await pg.click('#next'); await pg.waitForTimeout(300);
    await pg.click('button[data-y2m="0-0"]'); await pg.waitForTimeout(150); await pg.click('button[data-y2sg="2"]'); await pg.waitForTimeout(300);
    const ft1 = await pg.evaluate(() => STAGE.firstTry);
    (ft1 === ft0 ? good : bad)('PV3 Together: fixed on the second try is not counted or paid as a first-try right answer (first-try ' + ft0 + ' -> ' + ft1 + ')');
    const skip = await pg.evaluate(async () => { let called = false; PV.ask({ sec: 'practice' }, Y2.cmp({ a: 594, b: 968, say: 'Compare 594 and 968.', short: 'c', why: 'w' }), 'learn', function () { called = true; });
      await new Promise(r => setTimeout(r, 250)); document.querySelector('button[data-y2sg="0"]').click(); await new Promise(r => setTimeout(r, 250));
      const n = document.querySelector('#next'); return { called, next: n && n.offsetParent ? n.innerText.trim() : '' }; });
    (!skip.called && !skip.next ? good : bad)('PV3 practice 594 / 968: a sign before the deciding bin does nothing (finished: ' + skip.called + ', button: "' + skip.next + '")');
    const ck = await pg.evaluate(async () => { let res = null; PV.ask({ sec: 'check' }, Y2.cmp({ a: 718, b: 847, say: 'Compare 718 and 847.', short: 'c', why: 'w' }), 'check', function (ok) { res = ok; });
      await new Promise(r => setTimeout(r, 250)); document.querySelector('button[data-y2m="0-1"]').click(); await new Promise(r => setTimeout(r, 250));
      return { res, text: document.body.innerText }; });
    (ck.res === false && !/hundreds first/i.test(ck.text) ? good : bad)('PV3 check 718 / 847, wrong bin: a wrong answer with no hint (result ' + ck.res + ')');
    /* no money in the game */
    await open('pv1');
    const gu = await pg.evaluate(() => HALF.url(PV.half()));
    (/[?&]nomoney=1(&|$)/.test(gu) ? good : bad)('a game opened from a no-money lesson has nomoney=1 (' + gu + ')');
    errs.forEach(e => bad('page error: ' + e));
  } catch (e) { bad('crashed: ' + String(e).slice(0, 200)); }
  await ctx.close(); try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return { fails, oks };
};
