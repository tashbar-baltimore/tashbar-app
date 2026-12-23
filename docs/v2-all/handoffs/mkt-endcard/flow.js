// node flow.js <site> <out> <w> <h> <mode keys|touch> <entry standalone|lesson> [speed]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [DIST, out, W, H, MODE, ENTRY, SPD] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const win = {}; new Function('window', fs.readFileSync('' + (process.env.MK_BANK || 'v2/app/games/market/bank.js') + '', 'utf8'))(win); const B = win.MARKETBANK, T = B.T;
const TOUCH = MODE === 'touch';
async function PRESS(pg, sel) { if (TOUCH) return pg.tap(sel); await pg.focus(sel); return pg.keyboard.press('Enter'); }
eval(fs.readFileSync(__dirname + '/mkact2.js', 'utf8').replace('async function act', 'var act = async function'));
const R = { entry: ENTRY, mode: MODE, size: W + 'x' + H, steps: [], fails: [] };
const ok = (c, m) => { R.steps.push((c ? 'ok ' : 'FAIL ') + m); if (!c) R.fails.push(m); };
(async () => {
  const br = await chromium.launch(); const ctx = await br.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: TOUCH, isMobile: TOUCH });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(s => { if (s) window.GKIT_SPEED = +s; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.__msgs = []; addEventListener('message', e => window.__msgs.push(typeof e.data === 'string' ? e.data : e.data && e.data.type)); }, SPD || '');
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f) }); } return r.abort(); });
  let k = 0; const shot = n => pg.screenshot({ path: path.join(out, String(k++).padStart(2, '0') + '-' + n + '.png') });
  const tapBtn = async sel => { if (TOUCH) { await pg.waitForSelector(sel, { timeout: 15000 }); const c = await pg.evaluate(s => { const b = document.querySelector(s); b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel); return pg.touchscreen.tap(c[0], c[1]); } // keyboard: Tab until it has focus, then Enter
    for (let i = 0; i < 12; i++) { if (await pg.evaluate(s => document.activeElement === document.querySelector(s), sel)) return pg.keyboard.press('Enter'); await pg.keyboard.press('Tab'); }
    ok(false, 'could not reach ' + sel + ' with Tab'); await pg.focus(sel); return pg.keyboard.press('Enter'); };
  async function skipStory() { await pg.waitForTimeout(900); for (let i = 0; i < 3; i++) { const s = await pg.$('.gk-skip'); if (s) { await (TOUCH ? s.tap({ timeout: 2000 }) : s.click({ timeout: 2000 })).catch(() => {}); await pg.waitForTimeout(400); } } }
  async function playShop(tag, misses) {
    let missed = 0, seen = 0, rights = 0, cardWrong = 0;
    for (let step = 0; step < 60; step++) {
      await pg.waitForFunction(() => (document.querySelector('.mk-card .mk-ask') && !document.querySelector('.gk-miss')) || document.querySelector('.gk-pay, .mk-end') || (window.MKDRIVE && window.MKDRIVE.running), null, { timeout: 40000 }).catch(() => {});
      if (await pg.$('.gk-pay')) { await pg.waitForTimeout(400); await tapBtn('.gk-payok'); continue; }
      if (await pg.$('.mk-end')) break;
      const st = await pg.evaluate(() => window.__market.state());
      if (st.drive && st.drive.running) { let n = 0; const t0 = Date.now();
        while (await pg.evaluate(() => window.MKDRIVE.running) && Date.now() - t0 < 30000) {
          if (TOUCH) { const r = await pg.evaluate(() => { const c = document.querySelector('.mk-drive').getBoundingClientRect(); return [c.left, c.top, c.width, c.height]; }); await pg.touchscreen.tap(r[0] + r[2] / 2, r[1] + r[3] * (0.55 + 0.12 * ((n % 3) - 1))); }
          else await pg.keyboard.press(n % 2 ? 'ArrowUp' : 'ArrowDown'); n++; await pg.waitForTimeout(450); }
        continue; }
      if (!st.cur) { await pg.waitForTimeout(300); continue; }
      /* visible choices match the action: every pick button on the card is one the bank judges */
      const vis = await pg.evaluate(() => [].map.call(document.querySelectorAll('.mk-card .mk-pick, .mk-card .mk-key, .mk-card .mk-coin'), b => { const r = b.getBoundingClientRect(); const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { v: b.dataset.v || b.dataset.k || b.dataset.c, seen: r.width > 20 && r.height > 20 && r.bottom <= innerHeight + 1 && (top === b || b.contains(top)) }; }));
      if (vis.some(x => !x.seen)) cardWrong++;
      if (seen === 0) await shot(tag + '-card-' + st.cur.e.kind);
      const miss = missed < misses && seen % 3 === 1;
      try { await act(pg, st.cur.e, miss); } catch (x) { ok(false, tag + ' act ' + st.cur.e.kind + ' ' + String(x).slice(0, 90)); return {}; }
      if (miss) { missed++; await pg.waitForSelector('.gk-miss', { timeout: 6000 }).catch(() => ok(false, tag + ' miss card did not show'));
        const why = await pg.evaluate(() => (document.querySelector('.gk-miss') || {}).innerText || ''); if (missed === 1) { R.missWhy = why.replace(/\s+/g, ' ').slice(0, 160); await shot(tag + '-miss'); }
        await tapBtn('.gk-miss .gk-gotit'); await pg.waitForTimeout(500); if (await pg.$('.mk-again button')) await tapBtn('.mk-again button'); }
      else rights++;
      seen++; await pg.waitForFunction(q => (window.__market.state().cur || {}).seq !== q || document.querySelector('.gk-pay, .mk-end') || (window.MKDRIVE && window.MKDRIVE.running), st.cur.seq, { timeout: 15000 }).catch(() => {});
    }
    await pg.waitForSelector('.mk-end button', { timeout: 15000 }).catch(() => {}); await pg.waitForTimeout(1300);
    const end = await pg.evaluate(() => ({ text: (document.querySelector('.mk-end') || {}).innerText || '', btns: [].map.call(document.querySelectorAll('.mk-end button'), b => b.id + ':' + b.textContent), race: window.__market.state().race, lv: window.__market.state().lv }));
    await shot(tag + '-end'); return Object.assign(end, { seen, missed, rights, cardWrong });
  }
  const t0 = Date.now();
  if (ENTRY === 'lesson') {
    await pg.goto('http://v2.test/games/market/index.html?skill=MATH.MEAS.L02.03&from=lesson'); await pg.waitForSelector('#go'); await tapBtn('#go'); await skipStory();
    const e = await playShop('lesson', 4); R.end1 = e;
    ok(e.btns && e.btns.length === 1 && /back:Back to the lesson/.test(e.btns[0]), 'lesson entry: end card has only Back to the lesson (' + (e.btns || []).join(' | ') + ')');
    const before = await pg.evaluate(() => window.__msgs.slice());
    await tapBtn('#back'); await pg.waitForTimeout(500);
    const msgs = await pg.evaluate(() => window.__msgs.slice()); ok(msgs.includes('half-done'), 'lesson entry: Back to the lesson sends half-done (msgs ' + msgs.join(',') + ')');
    const taught = await pg.evaluate(() => window.__market.state().taught); ok(taught ? before.includes('half-teach') : !before.includes('half-teach'), 'lesson entry: half-teach sent exactly when he was taught again (taught ' + taught + ')');
  } else {
    await pg.goto('http://v2.test/games/market/index.html'); await pg.waitForSelector('#go'); await tapBtn('#go'); await skipStory();
    await pg.waitForSelector('.mk-shop', { state: 'attached', timeout: 10000 }); await pg.waitForTimeout(1200); await shot('map');
    /* the coins shop from the street (flat list or ring) */
    const lv = B.levels.find(l => l.id === 'c-coins'); const idx = B.levels.indexOf(lv);
    const flatShown = await pg.evaluate(() => { const b = document.querySelector('.mk-shop[data-lv="c-coins"]'); const r = b.getBoundingClientRect(); return r.width > 10 && getComputedStyle(b).visibility !== 'hidden' && r.bottom < innerHeight; });
    if (flatShown) await tapBtn('.mk-shop[data-lv="c-coins"]');
    else { for (let i = 0; i < 20 && (await pg.evaluate(() => document.getElementById('rn').textContent)) !== lv.name; i++) { await tapBtn('#rr'); await pg.waitForTimeout(500); }
      ok((await pg.evaluate(() => document.getElementById('rn').textContent)) === lv.name, 'street ring turns to ' + lv.name);
      const c = await pg.evaluate(() => { const r = document.getElementById('rcv').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * 0.5]; });
      if (TOUCH) await pg.touchscreen.tap(c[0], c[1]); else await pg.mouse.click(c[0], c[1]); }
    await skipStory();
    const e1 = await playShop('shop1', 1); R.end1 = e1; const won1 = e1.race && e1.race.rival < 8;
    const redoTxt = (e1.btns || []).find(b => b.startsWith('redo:')) || '';
    ok(/nx:Next shop: /.test((e1.btns || []).join('|')) && /street:The street/.test((e1.btns || []).join('|')) && !/back:/.test((e1.btns || []).join('|')), 'standalone: end card offers Next shop, The street, replay and no Back to the lesson (' + (e1.btns || []).join(' | ') + ')');
    ok(won1 ? /Play this shop again/.test(redoTxt) : /Race Dovi again/.test(redoTxt), 'replay button matches the race (' + (won1 ? 'won' : 'lost') + '): ' + redoTxt);
    ok(won1 ? !/got there first/.test(e1.text) : /got there first/.test(e1.text), 'race line matches the result');
    const r0 = Date.now(); await tapBtn('#redo'); await skipStory();
    await pg.waitForFunction(() => (window.__market.state().cur) || (window.MKDRIVE && window.MKDRIVE.running), null, { timeout: 15000 }).catch(() => {});
    R.replayMs = Date.now() - r0; const s2 = await pg.evaluate(() => window.__market.state());
    ok(s2.lv === 'c-coins' && s2.done === 0 && s2.race.rival < 0, 'replay restarts the same shop fresh (lv ' + s2.lv + ', done ' + s2.done + ', Dovi ' + (s2.race && s2.race.rival.toFixed(2)) + ') in ' + R.replayMs + ' ms');
    const e2 = await playShop('shop1-again', 0); R.end2 = e2;
    const nxName = B.levels[idx + 1].name; ok((e2.btns || []).some(b => b === 'nx:Next shop: ' + nxName), 'Next shop names ' + nxName);
    await tapBtn('#nx'); await skipStory();
    await pg.waitForFunction(() => window.__market.state().cur || (window.MKDRIVE && window.MKDRIVE.running), null, { timeout: 15000 }).catch(() => {});
    const B_next = B.levels[idx + 1].id; const s3 = await pg.evaluate(() => window.__market.state()); ok(s3.lv === B_next, 'Next shop opens ' + s3.lv);
    const e3 = await playShop('shop2', 0); R.end3 = e3;
    await tapBtn('#street'); await pg.waitForTimeout(1500); await shot('street-after');
    const m = await pg.evaluate(() => ({ map: !!document.querySelector('.mk-map'), sub: (document.querySelector('.mk-map .mk-sub') || {}).textContent, done: [].map.call(document.querySelectorAll('.mk-shop.done'), b => b.dataset.lv) }));
    ok(m.map && m.done.includes('c-coins') && m.done.includes(B.levels[idx + 1].id), 'The street returns to the map with both shops starred (' + m.done.join(',') + '; ' + m.sub + ')');
  }
  if (ENTRY !== 'lesson') { const msgs = await pg.evaluate(() => window.__msgs.slice()); ok(!msgs.includes('half-teach') && !msgs.includes('half-done'), 'standalone: no lesson messages sent (' + msgs.join(',') + ')'); }
  R.errs = errs; R.secs = Math.round((Date.now() - t0) / 1000); ok(!errs.length, 'no page errors');
  ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2)), 'no sideways scroll');
  fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify(R, null, 1)); console.log(R.steps.join('\n')); console.log('replayMs', R.replayMs, 'secs', R.secs, 'missWhy', R.missWhy);
  for (const k of ['end1', 'end2', 'end3']) if (R[k]) console.log(k, R[k].lv, 'seen', R[k].seen, 'missed', R[k].missed, 'cardWrong', R[k].cardWrong, 'rival', R[k].race && R[k].race.rival.toFixed(2), '|', R[k].btns.join(' | '));
  await br.close();
})();
