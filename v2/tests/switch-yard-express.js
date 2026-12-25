/* 2.0 TEST: The Runaway Express (v2/app/games/switch-yard/express/), the railway flagship of the grammar game, played as a made-up boy.
   Builds v2/ and drives the whole run with real keys and taps (the answers come from the bank's judge, as a boy who knows them):
   1366x768, the showcase run (S1 sentence or fragment, AV2 how / when / where, E10 the word that fits):
     - the title opens; Drive! starts; the first junction is the worked move: only the right switch is live, a wrong key does nothing;
     - NO IDLE CREDIT: at the next junction he lets go of Go and sets nothing: the train stops at the red signal, nothing is paid or counted;
     - a WRONG switch: the train takes that branch and stops at its buffer, the why shows, he picks the right track, the train backs up
       and takes it (with help, no first-try count);
     - the bridge-keeper's manifest twice: a right line tapped first is "That line is right" (a miss), then the wrong line is fixed;
     - the three stages are entered in order; the run reaches the city and the end card (on your own vs with help).
   390x844, a skill from a lesson (?skill=GRAM.L02.01&from=lesson): the first three junctions by taps; the card and the switch buttons do not
   overlap; every switch is at least 56px tall; nothing wider than the screen; Pause stops the train and Go on starts it.
   Checks everywhere: no page errors. The test plays at low graphics (?q=0) and runs the world clock faster (window.__rxSpeed, test only).
   Run alone: node v2/tests/switch-yard-express.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'switch-yard');
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.SWBANK;
  const src = fs.readFileSync(path.join(D, 'express', 'express.js'), 'utf8');
  if (/Math\.random\(\)[^;]*(judge|right)/.test(src)) out.fails.push('Express: an answer must never be random');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2rx-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Express: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg' };
  async function open(w, h, q) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 700 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.__rxSpeed = 4; try { localStorage.clear(); } catch (e) {} });
    await pg.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/games/switch-yard/express/index.html' + q); await pg.waitForFunction(() => window.__rx && window.__rx.ready, null, { timeout: 60000 });
    return { ctx, pg, errs };
  }
  const st = (pg) => pg.evaluate(() => window.__rx.state());
  const rightK = (j) => j.levers.indexOf(String(B.judge(j.lv, j.i, '').right));
  const waitArmed = (pg, ms) => pg.waitForFunction(() => { const s = window.__rx.state(); return s.done || s.m || (s.j && ((s.j.set == null && s.j.took == null) || s.j.retry)); }, null, { timeout: ms || 120000 });

  /* ---- 1366: the whole run ---- */
  let dbl = '', key4 = '', held = '';
  try {
    const { ctx, pg, errs } = await open(1366, 768, '?q=0&hump=0');
    await pg.click('#go'); await pg.keyboard.down('ArrowUp');
    let nj = 0, nm = 0, idle = '', worked = '', miss = '', man = '', stages = [], goat = '', brake = '';
    for (let guard = 0; guard < 40; guard++) {
      await waitArmed(pg); const s = await st(pg); if (stages[stages.length - 1] !== s.stage) stages.push(s.stage);
      if (s.done) break;
      if (s.m && nm === 1) { /* MUST (REV-FLAG-RAIL): key 4 on a 3-line manifest: no page error, no try used; then his first tap still counts first */
        nm++; const e0 = errs.length, a0 = await st(pg); await pg.keyboard.press('4'); await pg.keyboard.press('Numpad4'); await pg.waitForTimeout(200); const a1 = await st(pg);
        if (errs.length > e0) key4 = 'key 4 made a page error: ' + errs[e0]; else if (!a1.m || a1.mtries !== a0.mtries || a1.asked !== a0.asked) key4 = 'key 4 used a try (tries ' + a0.mtries + ' -> ' + a1.mtries + ')';
        await pg.keyboard.press(String(s.m.bad + 1)); const a2 = await st(pg);
        if (a2.first !== a0.first + 1 || a2.asked !== a0.asked + 1) key4 = (key4 ? key4 + '; ' : '') + 'the right line after key 4 did not count first try (' + a0.first + '/' + a0.asked + ' -> ' + a2.first + '/' + a2.asked + ')';
        if (!key4) key4 = 'ok'; await pg.waitForFunction(() => !window.__rx.state().m); continue; }
      if (s.m) { nm++; const other = (s.m.bad + 1) % 3; await pg.click('.rx-mrow[data-m="' + other + '"]');
        { const b0 = await st(pg); await pg.keyboard.press(String(other + 1)); await pg.keyboard.press('4'); const b1 = await st(pg);
          if (b1.asked !== b0.asked || b1.mtries !== b0.mtries) man = 'a line already ruled out (or key 4) counted again'; }
        const t = await pg.textContent('#card'); if (nm === 1 && !/That line is right/.test(t)) man = 'a right line tapped did not say "That line is right"';
        await pg.click('.rx-mrow[data-m="' + s.m.bad + '"]'); const t2 = await pg.textContent('#card');
        if (!/Fixed!/.test(t2)) man = 'the fixed manifest did not say Fixed! (' + nm + ': ' + t2.slice(-160) + ')'; await pg.waitForFunction(() => !window.__rx.state().m); continue; }
      if (s.j.retry) { await pg.click('.rx-sw[data-k="' + rightK(s.j) + '"]'); await pg.waitForFunction(() => { const j = window.__rx.state().j; return !j || !j.retry; }); continue; }
      nj++; const k = rightK(s.j);
      if (nj === 1) { if (!s.j.worked) worked = 'the first junction is not the worked move';
        const bad = (k + 1) % s.j.levers.length; await pg.keyboard.press(String(bad + 1)); await pg.waitForTimeout(150);
        const s1 = await st(pg); if (s1.j && s1.j.set === bad) worked = 'a wrong key set the switch on the worked move'; }
      if (nj === 2) { const before = await st(pg); await pg.keyboard.up('ArrowUp');
        await pg.waitForFunction(() => window.__rx.state().v === 0, null, { timeout: 90000 }); await pg.waitForTimeout(1200);
        const after = await st(pg), money = await pg.evaluate(() => (window.STAGE && window.STAGE.earned) || 0);
        if (after.asked !== before.asked || after.first !== before.first) idle = 'waiting at the signal changed the count';
        if (!after.j || after.j.took != null) idle = 'the train passed the red signal with no switch set';
        const sig = await pg.textContent('#gauge b'); if (!/Set the switch/.test(sig)) idle = (idle ? idle + '; ' : '') + 'the gauge does not say "Set the switch" (' + sig + ')';
        await pg.keyboard.down('ArrowUp'); void money; }
      if (nj === 3) { const bad = (k + 1) % s.j.levers.length, f0 = s.first; await pg.keyboard.press(String(bad + 1));
        await pg.waitForFunction(() => { const j = window.__rx.state().j; return j && j.retry; }, null, { timeout: 90000 });
        const t = await pg.textContent('#card'); if (!/Back up and take that track/.test(t)) miss = 'the miss card does not show the way back';
        await pg.click('.rx-sw[data-k="' + k + '"]');
        await pg.waitForFunction((lv) => { const s = window.__rx.state(); return !s.j || s.j.lv !== lv || s.j.took != null && !s.j.stop; }, s.j.lv, { timeout: 90000 }).catch(() => {});
        const s3 = await st(pg); if (s3.first !== f0) miss = (miss ? miss + '; ' : '') + 'the fixed miss counted as first try'; continue; }
      if (nj > 3 && !dbl && !s.j.worked && s.j.levers.length >= 3) { /* MUST (REV-FLAG-RAIL): wrong A, back up onto wrong B: no credit, no car; only C delivers */
        const n = s.j.levers.length, A = (k + 1) % n, B2 = (k + 2) % n, c0 = await st(pg); dbl = 'stuck';
        await pg.keyboard.press(String(A + 1)); await pg.waitForFunction(() => { const j = window.__rx.state().j; return j && j.retry; }, null, { timeout: 90000 });
        await pg.keyboard.press(String(A + 1)); await pg.waitForTimeout(150); if (!(await st(pg)).j.retry) dbl = 'the same wrong branch was taken again';
        else { await pg.keyboard.press(String(B2 + 1));
          await pg.waitForFunction(() => { const j = window.__rx.state().j; return j && j.retry && j.wrong >= 2; }, null, { timeout: 90000 }).catch(() => {});
          const c1 = await st(pg), t = await pg.textContent('#card');
          if (!c1.j || !c1.j.retry || c1.j.ok) dbl = 'the second wrong branch was praised and counted (' + JSON.stringify(c1.j && { ok: c1.j.ok, retry: c1.j.retry, wrong: c1.j.wrong }) + ')';
          else if (c1.fix !== c0.fix || c1.coupled !== c0.coupled || c1.delivered !== c0.delivered || c1.first !== c0.first) dbl = 'the second wrong branch gave credit or a car';
          else if (!/Back up and take that track/.test(t)) dbl = 'no why card after the second wrong branch';
          else if (await pg.evaluate((ks) => ks.some((x) => !document.querySelector('.rx-sw[data-k="' + x + '"]').disabled), [A, B2])) dbl = 'a wrong branch is still open on the retry';
          else { await pg.click('.rx-sw[data-k="' + k + '"]');
            await pg.waitForFunction(() => { const j = window.__rx.state().j; return !j || j.ok; }, null, { timeout: 90000 });
            const c2 = await st(pg); dbl = c2.fix === c0.fix + 1 && c2.first === c0.first ? 'ok' : 'the right branch after two misses: with help ' + c0.fix + ' -> ' + c2.fix; } }
        continue; }
      if (!held && s.stage === 0 && !s.j.worked) { /* MUST (REV-FLAG-RAIL): Pause right after a right crossing: no car couples while paused; it couples after Go on */
        await pg.keyboard.press(String(k + 1)); held = 'never paused';
        await pg.waitForFunction(() => { const j = window.__rx.state().j; if (j && j.took != null && j.ok) { window.__rx.pause(true); return true; } return !j; }, null, { timeout: 90000, polling: 'raf' });
        const h0 = await st(pg);
        if (h0.paused) { await pg.waitForTimeout(1500); const h1 = await st(pg);
          await pg.evaluate(() => window.__rx.pause(false));
          if (h1.coupled !== h0.coupled || h1.cars !== h0.cars || h1.delivered !== h0.delivered) held = 'a car coupled while paused (' + h0.coupled + ' -> ' + h1.coupled + ')';
          else { await pg.waitForFunction((c) => window.__rx.state().coupled > c, h0.coupled, { timeout: 15000 }).then(() => { held = 'ok'; }, () => { held = 'the car never coupled after Go on'; }); } }
        continue; }
      await pg.keyboard.press(String(k + 1));
      await pg.waitForFunction(() => { const j = window.__rx.state().j; return !j || j.took != null; }, null, { timeout: 90000 });
      /* MUST (Dot 03:04 ET): a goat on the line: he lets go of Go and holds Brake; the train stops clean; Pause freezes it there; then on */
      if (s.stage === 1 && !goat) { const h = (await st(pg)).hz;
        if (h && h.d < 140) { goat = 'no clean stop'; await pg.keyboard.up('ArrowUp');
          await pg.waitForFunction(() => { const h = window.__rx.state().hz; return !h || h.d < 55; }, null, { timeout: 60000 });
          await pg.keyboard.down('ArrowDown'); await pg.waitForFunction(() => window.__rx.state().v < 0.05, null, { timeout: 30000 });
          await pg.keyboard.press('p'); const a = await st(pg); await pg.waitForTimeout(1500); const b = await st(pg);
          if (a.s !== b.s || JSON.stringify(a.hzr) !== JSON.stringify(b.hzr) || JSON.stringify(a.hz) !== JSON.stringify(b.hz)) goat = 'the goat moved or counted while paused';
          await pg.keyboard.press('p'); await pg.keyboard.up('ArrowDown'); await pg.keyboard.down('ArrowUp');
          await pg.waitForFunction(() => window.__rx.state().hzr.smooth > 0 || window.__rx.state().hzr.hit > 0, null, { timeout: 30000 });
          const c = await st(pg); if (c.hzr.smooth > 0 && goat === 'no clean stop') goat = 'ok'; } }
      /* MUST: the brake always wins, even over a boost */
      if (s.stage === 1 && goat === 'ok' && !brake) { const c = await st(pg);
        if (c.earn.boost && c.steam > 0) { await pg.keyboard.press('t'); await pg.waitForTimeout(300); brake = 'brake lost to the boost';
          await pg.keyboard.up('ArrowUp'); await pg.keyboard.down('ArrowDown'); await pg.waitForTimeout(2500); const d = await st(pg);
          if (d.v < 1) brake = 'ok'; await pg.keyboard.up('ArrowDown'); await pg.keyboard.down('ArrowUp'); } }
    }
    await pg.keyboard.up('ArrowUp');
    await pg.waitForSelector('.rx-endcard', { timeout: 120000 });
    const res = await pg.evaluate(() => window.__rx.result), endT = await pg.textContent('.rx-endcard');
    [worked, idle, miss, man].filter(Boolean).forEach((x) => out.fails.push('Express 1366: ' + x));
    if (goat !== 'ok') out.fails.push('Express 1366: goat: ' + (goat || 'never met'));
    if (dbl !== 'ok') out.fails.push('Express 1366: two wrong branches: ' + (dbl || 'no 3-way junction met'));
    if (key4 !== 'ok') out.fails.push('Express 1366: manifest key 4: ' + (key4 || 'no manifest met'));
    if (held !== 'ok') out.fails.push('Express 1366: pause after a right crossing: ' + (held || 'never tried'));
    if (brake && brake !== 'ok') out.fails.push('Express 1366: ' + brake);
    /* MUST: rewards come from unaided accuracy, once: per-stage counts on the card; a paint only for mastery, and only the first time */
    if (!res.st || res.st.length !== 3 || !/The Yard: \d+ of \d+/.test(endT)) out.fails.push('Express 1366: no per-stage on-your-own counts');
    const ownAll = res.first / res.asked, wantP = ownAll >= 0.8 ? [1] : [];
    if (res.st.every((t) => t.asked >= 2 && t.first / t.asked >= 0.9)) wantP.push(2);
    if (JSON.stringify(res.fresh) !== JSON.stringify(wantP)) out.fails.push('Express 1366: paints ' + JSON.stringify(res.fresh) + ' for ' + res.first + '/' + res.asked + ' (want ' + JSON.stringify(wantP) + ')');
    if (stages.join() !== '0,1,2') out.fails.push('Express 1366: stages entered ' + stages.join());
    if (nm !== 2) out.fails.push('Express 1366: ' + nm + ' manifests (want 2)');
    if (!/On your own/.test(endT) || !res || res.fix < 1) out.fails.push('Express 1366: end card without on-your-own / with-help: ' + endT.slice(0, 120));
    if (errs.length) out.fails.push('Express 1366: page errors ' + errs.slice(0, 3).join(' | '));
    if (!out.fails.some((x) => /1366/.test(x))) out.oks.push('Express 1366: whole run (' + nj + ' junctions, 2 manifests, stages 1-3): worked move, no idle credit at the red signal, miss + back up, wrong-wrong-right judged each time, key 4 harmless, pause holds the payoff, clean goat stop frozen by Pause, brake' + (brake === 'ok' ? ' beats boost' : '') + ', end card ' + res.first + '/' + res.asked + ' on his own, ' + res.fix + ' with help');
    await ctx.close();
  } catch (e) { out.fails.push('Express 1366: ' + String(e).slice(0, 240) + ' [two wrong branches: ' + (dbl || '-') + '; key 4: ' + (key4 || '-') + '; pause after right: ' + (held || '-') + ']'); }

  /* ---- 390: a lesson's skill, taps, layout ---- */
  try {
    const { ctx, pg, errs } = await open(390, 844, '?q=0&hump=0&skill=GRAM.L02.01');
    await pg.click('#go'); const lay = [];
    for (let n = 0; n < 3; n++) {
      await waitArmed(pg); const s = await st(pg); if (!s.j || s.j.retry) break;
      const g = await pg.evaluate(() => { const c = document.querySelector('#card').getBoundingClientRect(), b = [].map.call(document.querySelectorAll('.rx-sw'), (x) => x.getBoundingClientRect());
        return { cb: c.bottom, st: Math.min.apply(null, b.map((r) => r.top)), minH: Math.min.apply(null, b.map((r) => r.height)), wide: document.documentElement.scrollWidth > innerWidth + 1 }; });
      if (g.cb > g.st + 1) lay.push('the card covers the switches'); if (g.minH < 56) lay.push('a switch ' + Math.round(g.minH) + 'px tall'); if (g.wide) lay.push('wider than the screen');
      if (n === 1) { await pg.click('#tpause'); const v0 = (await st(pg)).s; await pg.waitForTimeout(800); const v1 = (await st(pg)).s; if (v1 !== v0) lay.push('Pause did not stop the train');
        await pg.click('#unpause'); }
      await pg.click('.rx-sw[data-k="' + rightK(s.j) + '"]');
      await pg.waitForFunction(() => { const j = window.__rx.state().j; return !j || j.took != null; }, null, { timeout: 90000 });
    }
    lay.filter((x, i, a) => a.indexOf(x) === i).forEach((x) => out.fails.push('Express 390: ' + x));
    if (errs.length) out.fails.push('Express 390: page errors ' + errs.slice(0, 3).join(' | '));
    if (!out.fails.some((x) => /390/.test(x))) out.oks.push('Express 390: GRAM.L02.01 by taps, 3 junctions, card clear of the switches, Pause holds the train');
    await ctx.close();
  } catch (e) { out.fails.push('Express 390: ' + String(e).slice(0, 240)); }
  /* ---- the Sorting Yard (hump) before the run: 1366 keys, 390 taps ---- */
  async function hump(w, h) {
    const tap = w < 700, tag = 'Express sorting yard ' + w;
    try {
      const { ctx, pg, errs } = await open(w, h, '?q=0'); await pg.click('#go');
      await pg.waitForFunction(() => window.__hump, null, { timeout: 30000, polling: 200 });
      const lv = await pg.evaluate(() => new URLSearchParams(location.search).get('lv') || 'S1'); let backed = 0, kept = 0;
      for (let k = 0; k < 6; k++) {
        const s = await pg.evaluate(() => window.__hump.state()); const right = B.judge(lv, s.item, '').right; const ok = s.levers.indexOf(String(right));
        if (ok < 0) { out.fails.push(tag + ': no lever for the right track'); break; }
        const pick = k === 1 ? (ok + 1) % s.levers.length : ok;
        if (tap) await pg.tap('.hx-sws .rx-sw[data-k="' + pick + '"]'); else await pg.keyboard.press(String(pick + 1));
        await pg.waitForTimeout(150); if (tap) await pg.tap('#hxroll'); else await pg.keyboard.press('Space');
        if (k === 1) { await pg.waitForSelector('#hxback', { timeout: 30000 }); backed++;
          if (tap) await pg.tap('#hxback'); else await pg.click('#hxback');
          await pg.waitForFunction(() => { const t = window.__hump.state(); return !t.rolling && t.set == null; }, null, { timeout: 30000, polling: 200 });
          if (s.levers.length > 2 && await pg.isEnabled('.hx-sws .rx-sw[data-k="' + pick + '"]')) out.fails.push(tag + ': with 3+ tracks the wrong lever stays open after Pull it back');
          if (tap) await pg.tap('.hx-sws .rx-sw[data-k="' + ok + '"]'); else await pg.keyboard.press(String(ok + 1));
          await pg.waitForTimeout(150); if (tap) await pg.tap('#hxroll'); else await pg.keyboard.press('Space'); }
        await pg.waitForFunction((c) => { const t = window.__hump.state(); return t.cur > c || t.done; }, k, { timeout: 40000, polling: 200 });
        if (k === 0) { const g = await pg.evaluate(() => ({ wide: document.documentElement.scrollWidth > innerWidth + 1, btn: [].map.call(document.querySelectorAll('.hx-sws .rx-sw'), (x) => x.getBoundingClientRect()).every((r) => r.bottom <= innerHeight && r.height >= 48) }));
          if (g.wide) out.fails.push(tag + ': wider than the screen'); if (!g.btn) out.fails.push(tag + ': a lever is off the screen or too small'); }
      }
      const end = await pg.evaluate(() => window.__hump.state()); kept = end.first;
      if (!end.done) out.fails.push(tag + ': the yard did not finish');
      await pg.click('#hxgo'); await pg.waitForFunction(() => !document.querySelector('.hx'), null, { timeout: 20000, polling: 200 });
      if (errs.length) out.fails.push(tag + ': page errors ' + errs.slice(0, 3).join(' | '));
      if (!out.fails.some((x) => x.indexOf(tag) === 0)) out.oks.push(tag + ': 6 cars by ' + (tap ? 'taps' : 'keys') + ', worked first car, a wrong track pulled back (' + backed + '), ' + kept + ' right the first time, then the run');
      await ctx.close();
    } catch (e) { out.fails.push(tag + ': ' + String(e).slice(0, 240)); }
  }
  if (process.env.RX_ONLY !== 'run') { await hump(1366, 768); await hump(390, 844); }
  return out;
};
if (require.main === module) { (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach((x) => console.log('ok  ', x)); r.fails.forEach((x) => console.log('FAIL', x)); process.exit(r.fails.length ? 1 : 0); })(); }
