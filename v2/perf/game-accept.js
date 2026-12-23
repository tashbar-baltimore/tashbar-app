/* GAMES 2.0 shared acceptance run (COORD 2026-12-23; docs/v2-all/GAMES-2-REBUILD.md "Quality gate" + the HoS play-test sections).
   Black box: needs NO change to the game. Every game owner runs it on the baseline and on the slice and pastes both reports in the seat row.
   It does NOT replace real play, sound checks or a Chromebook; it catches the faults the HoS and Dot keep finding.

   node v2/perf/game-accept.js <url> [outdir]
     url: the game page, e.g. http://localhost:8893/lab/race7/index.html?nomoney=1   (serve v2/dist first: python3 -m http.server 8893)
   At 1366x768 (keys) and 390x844 (touch) it reports:
     start     what is on screen after load (and the gold/start button it pressed, if any)
     idle30    30 s with NO input: "N right" and place words (1st, 2nd ...) before/after. Any gain = FAIL (no passive credit or rank).
     input     each key (Space hold, arrows, 1-3, Enter) and a tap: did the picture change? (a dead control = WARN)
     pause     a visible Pause / Break / Stop button? pressed: does the picture freeze for 2 s, and does text stop changing? (none = FAIL)
     question  the question line stays on screen for 3 s after it appears (the boost/answer-window rule)
     fps       frames a second while running (headless software GL: a floor only; the Chromebook number is the real one)
     errors    page errors
   Screenshots (scale 1) go to outdir. Exit code 1 if any FAIL. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const url = process.argv[2], out = process.argv[3] || path.join(process.cwd(), 'game-accept-out');
if (!url) { console.error('usage: node v2/perf/game-accept.js <game url> [outdir]'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const RIGHT = /(\d+)\s*(?:right|correct|in a row|of \d+)\b/i, PLACE = /\b(1st|2nd|3rd|[4-9]th)\b/;   /* a score or progress counter: '3 right', '2 in a row', '4 of 20' */
const ASK = /([^.!\n]{0,40}(=\s*\?|\?)|\b(Build|Make|Find|Put|Spell|Read|Choose|Fix|Sort|Which|What|How many)\b[^.!?\n]{1,40})/;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const report = { url, at: new Date().toISOString(), sizes: {} }; let fails = 0;
  for (const [tag, vp, touch] of [['1366', { width: 1366, height: 768 }, false], ['390', { width: 390, height: 844 }, true]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: touch, isMobile: touch }); const p = await ctx.newPage(); const errs = [], R = { verdicts: [] };
    p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    const text = () => p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
    const shot = async n => { const f = path.join(out, tag + '-' + n + '.png'); await p.screenshot({ path: f }); return fs.readFileSync(f); };
    const same = (a, c) => a.length === c.length && a.equals(c);
    const nums = t => ({ right: (t.match(RIGHT) || [])[1] != null ? +(t.match(RIGHT)[1]) : null, place: (t.match(PLACE) || [])[1] || null });
    const verdict = (ok, what) => { R.verdicts.push((ok === true ? 'ok   ' : ok === 'warn' ? 'WARN ' : 'FAIL ') + what); if (ok === false) fails++; };
    await p.goto(url); await p.waitForTimeout(4000);
    const pressed = await p.evaluate(() => { const g = [...document.querySelectorAll('button')].find(x => x.offsetParent && /start|play|go\b|fly|race|let'?s/i.test(x.innerText)); if (g) { g.click(); return g.innerText.trim().slice(0, 30); } return ''; });
    await p.waitForTimeout(2500); await shot('start'); R.start = { pressed, text: (await text()).slice(0, 200) };
    /* idle 30 s */
    const n0 = nums(await text()); await p.waitForTimeout(30000); const n1 = nums(await text()); await shot('idle30');
    const rankUp = n0.place && n1.place && parseInt(n1.place) < parseInt(n0.place);
    R.idle30 = { before: n0, after: n1 };
    verdict(!(n1.right > (n0.right || 0)) && !rankUp, 'idle 30 s: right ' + n0.right + ' -> ' + n1.right + ', place ' + n0.place + ' -> ' + n1.place + ' (no gain without input)');
    /* input */
    R.input = {};
    for (const k of ['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Digit1', 'Enter']) {
      const a = await shot('k'); if (k === 'Space') { await p.keyboard.down('Space'); await p.waitForTimeout(700); await p.keyboard.up('Space'); } else { await p.keyboard.down(k); await p.waitForTimeout(400); await p.keyboard.up(k); }
      await p.waitForTimeout(150); const c = await shot('k'); R.input[k] = same(a, c) ? 'no change' : 'moves'; }
    if (touch) { const a = await shot('k'); await p.touchscreen.tap(vp.width * 0.75, vp.height * 0.6); await p.waitForTimeout(400); const c = await shot('k'); R.input.tap = same(a, c) ? 'no change' : 'moves'; }
    const dead = Object.entries(R.input).filter(([, v]) => v === 'no change').map(([k]) => k);
    verdict(dead.length ? 'warn' : true, 'controls that changed nothing on screen: ' + (dead.join(', ') || 'none') + ' (a still scene can be normal; check by hand)');
    /* pause */
    const pb = await p.evaluate(() => { const x = [...document.querySelectorAll('button,[role=button]')].find(e => e.offsetParent && /pause|break|⏸|stop/i.test((e.innerText || '') + ' ' + (e.getAttribute('aria-label') || ''))); if (!x) return ''; x.click(); return (x.innerText || x.getAttribute('aria-label') || '').trim().slice(0, 30); });
    if (!pb) { R.pause = 'none'; verdict(false, 'pause: no visible Pause / Take a break button (HoS 2:33 PM: every game has one)'); }
    else { await p.waitForTimeout(600); const t0 = await text(), a = await shot('pause'); await p.waitForTimeout(2000); const t1 = await text(), c = await shot('pause2');
      R.pause = { button: pb, frozen: same(a, c), textSame: t0 === t1 }; verdict(same(a, c) && t0 === t1, 'pause "' + pb + '": picture frozen ' + same(a, c) + ', text unchanged ' + (t0 === t1));
      await p.evaluate(() => { const x = [...document.querySelectorAll('button,[role=button]')].find(e => e.offsetParent && /resume|go on|back|continue|play/i.test(e.innerText || '')); if (x) x.click(); }); }
    /* question stays up */
    const qs = []; for (let i = 0; i < 6; i++) { qs.push(((await text()).match(ASK) || [''])[0].trim().slice(-60)); await p.waitForTimeout(500); }
    R.question = qs; const shown = qs.filter(Boolean); verdict(shown.length === 0 ? 'warn' : shown.length === qs.length ? true : 'warn', 'question line in 6 looks over 3 s: ' + shown.length + ' of 6 (it must not flash by)');
    /* fps */
    R.fps = await p.evaluate(() => new Promise(r => { let n = 0; const s = performance.now(); const f = () => { n++; if (performance.now() - s < 3000) requestAnimationFrame(f); else r(Math.round(n / 3)); }; requestAnimationFrame(f); }));
    R.errors = errs; verdict(!errs.length, 'page errors: ' + errs.length);
    report.sizes[tag] = R; await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 1));
  for (const [t, R] of Object.entries(report.sizes)) { console.log('== ' + t + '  fps(headless) ' + R.fps); R.verdicts.forEach(v => console.log('  ' + v)); }
  console.log(fails ? fails + ' FAIL' : 'no FAIL (still play it yourself: sound, feel, a Chromebook)'); process.exit(fails ? 1 : 0);
})();
