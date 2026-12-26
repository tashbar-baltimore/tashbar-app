// 3CC cold play of Skyline Parkour (not the builder's harness): real keys (laptop) or taps (touch) on the game's own buttons.
// node pkplay.cjs <w> <h> <keys|touch> <mission R|U|F> [zoom]   env WRONG=1 (one wrong per job), IDLE=secs (once, at the first alone call), SHOTS=prefix, MAXS
const { chromium } = require('playwright'); const [W, H, mode, mis = 'U', zoom = '1'] = process.argv.slice(2); const touch = mode === 'touch', Z = +zoom, E = process.env; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext({ viewport: { width: Math.round(+W / Z), height: Math.round(+H / Z) }, deviceScaleFactor: Z, hasTouch: touch, isMobile: touch })).newPage(); const errs = [], O = { W, mode, mis, zoom: Z, notes: [], cards: [] };
  p.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  await p.goto(`http://localhost:8473/games/parkour/index.html?skipopen=1&m=${mis}`); await p.waitForSelector('#go', { timeout: 30000 }); await sleep(800);
  if (E.SHOTS) await p.screenshot({ path: E.SHOTS + '-title.png' });
  const tap = async (sel) => { try { if (touch) await p.tap(sel, { timeout: 2500 }); else await p.click(sel, { timeout: 2500 }); return true; } catch (e) { O.notes.push('could not press ' + sel + ': ' + String(e).split('\n')[0].slice(0, 120)); return false; } };
  await tap('#go'); const t0 = Date.now(); const st = () => p.evaluate(() => window.__parkour.state());
  let lastKey = '', wrongDone = {}, idleDone = false, shot = {}, lastCard = '';
  while (Date.now() - t0 < (+E.MAXS || 900) * 1000) {
    const s = await st(); if (!s) { await sleep(300); continue; }
    const end = await p.evaluate(() => window.__pkEnd || null); if (end || s.state === 'done') { O.end = end; break; }
    const cardT = await p.evaluate(() => { const c = document.getElementById('card'); const m = document.querySelector('.gk-miss'); return (c ? c.innerText.replace(/\s+/g, ' ').slice(0, 110) : '') + (m && !m.hidden && m.offsetHeight ? ' || MISS: ' + m.innerText.replace(/\s+/g, ' ').slice(0, 140) : ''); });
    if (cardT !== lastCard) { O.cards.push(((Date.now() - t0) / 1000).toFixed(0) + 's ' + s.job + '/' + s.state + ' ' + cardT); lastCard = cardT; }
    if (s.state === 'miss') { if (E.SHOTS && !shot['miss' + s.job]) { shot['miss' + s.job] = 1; await p.screenshot({ path: `${E.SHOTS}-miss-${s.job}.png` }); } await sleep(2500); try { const g = p.getByRole('button', { name: 'Got it' }).first(); if (touch) await g.tap({ timeout: 2500 }); else await g.click({ timeout: 2500 }); } catch (e) { O.notes.push('Got it not pressable: ' + String(e).split('\n')[0].slice(0, 100)); } await sleep(500); continue; }
    if (s.state !== 'ask' || !s.cur || s.cur.model) { await sleep(200); continue; }
    const it = s.cur, key = s.job + ':' + s.k + ':' + (it.tries || 0); const alone = !it.model && !it.coach && !it.tries;
    if (E.IDLE && !idleDone && alone) { idleDone = true; const a = await st(); await sleep(+E.IDLE * 1000); const a2 = await st(); O.idle = { secs: +E.IDLE, job: s.job, before: [a.first, a.total, a.misses], after: [a2.first, a2.total, a2.misses], state: a2.state }; }
    let ans = it.ans; const wrongNow = E.WRONG && alone && !wrongDone[s.job]; if (wrongNow) { wrongDone[s.job] = 1; ans = s.job === 'zip' ? -it.ans : s.job === 'run' ? (s.run.doors.find((v) => v !== it.ans)) : it.ans + (it.ans > 0 ? 3 : -3); O.notes.push(`WRONG on purpose ${s.job} ${it.q} = ${it.ans}, gave ${ans}`); }
    if (E.SHOTS && !shot[s.job]) { shot[s.job] = 1; await p.screenshot({ path: `${E.SHOTS}-${s.job}.png` }); }
    if (s.job === 'lift') { // step one floor per press
      for (let n = 0; n < 120; n++) { const q = await st(); if (q.state !== 'ask') break; const f = q.lift.f; if (f === ans) break;
        if (touch) { await p.evaluate((up) => { const el = document.getElementById(up ? 'lu' : 'ld'), r = el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerType: 'touch', clientX: r.x + 5, clientY: r.y + 5 })); el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerType: 'touch' })); }, ans > f); }
        else await p.keyboard.press(ans > f ? 'ArrowUp' : 'ArrowDown'); await sleep(60); }
      await sleep(250); if (touch) await tap('#ldel'); else await p.keyboard.press('Space'); await sleep(700); continue; }
    if (s.job === 'zip') { const txt = String(ans); if (touch) { for (const ch of txt) await tap(`.pk-k[data-k="${ch === '-' ? '\u2212' : ch}"]`); await tap('#zgo'); } else { for (const ch of txt) await p.keyboard.press(ch === '-' ? 'Minus' : 'Digit' + ch); await sleep(150); await p.keyboard.press('Enter'); } await sleep(2500); continue; }
    if (s.job === 'run') { const want = s.run.doors.indexOf(ans);
      for (let n = 0; n < 400; n++) { const q = await st(); if (!q.run || q.state !== 'ask' || q.run.state === 'leap') break; const r = q.run;
        if (r.tier !== want && !r.climb) { if (touch) await tap(want < r.tier ? '#ru' : '#rd'); else await p.keyboard.press(want < r.tier ? 'ArrowUp' : 'ArrowDown'); await sleep(300); continue; }
        const ob = r.obs.find((o) => !o.cleared && !o.hit && o.x > r.x && o.x - r.x < 70); if (ob && !r.jump) { if (touch) await tap('#rj'); else await p.keyboard.press('Space'); }
        if (r.state === 'edge' && r.tier === want && !r.climb) { await sleep(400); if (touch) await tap('#rj'); else await p.keyboard.press('Space'); await sleep(1500); break; }
        await sleep(60); }
      continue; }
    await sleep(200); }
  O.secs = +((Date.now() - t0) / 1000).toFixed(0); O.final = await st(); O.errs = errs;
  O.endText = await p.evaluate(() => { const c = document.getElementById('card'); return c ? c.innerText.replace(/\s+/g, ' ').slice(0, 500) : null; });
  if (E.SHOTS) await p.screenshot({ path: E.SHOTS + '-end.png' });
  console.log(JSON.stringify(O, null, 1)); await b.close(); })().catch((e) => { console.error('DRIVER', e); process.exit(1); });
