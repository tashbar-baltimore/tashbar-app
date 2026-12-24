// Hover Run proof 12 (lab/race12) real-input driver (play11 + check facts, tutskip, twice, skipprac, WRONG=qn list, TILES=1 number-key picks, SUSTAIN=1 whole path, OPEN=n opened levels, tile/pedal overlap). node play12.js <url> <w> <h> <mode> [secs] [shotPrefix]
// modes: right | wrong2 | numpad | touch (tile taps + Gas/Turbo buttons) | pause (right + pause mid-question + skip) | gasonly (tiles, gas held, never turbo) | idle
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const [url, w, h, mode, secs, shot] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5] || 'right', +(process.argv[6] || 150), process.argv[7]];
global.WHY = []; global.RS = []; global.TW = []; global.OV = 0;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const touch = mode === 'touch';
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  if (process.env.OPEN) await p.addInitScript((n) => { localStorage.setItem('hover-hangar', JSON.stringify({ has: ['rescue', 'red'], pick: 'rescue', log: [], races: 0, lvlOpen: n })); }, +process.env.OPEN);   /* OPEN=4: a boy who has opened every level */
  await p.goto(url); await p.waitForTimeout(1200);
  const NP = mode === 'numpad', K = NP ? { l: 'Numpad4', r: 'Numpad6', up: 'Numpad8', dn: 'Numpad2', gas: 'Numpad0', brake: 'NumpadDecimal', turbo: 'NumpadAdd' } : { l: 'ArrowLeft', r: 'ArrowRight', up: 'ArrowUp', dn: 'ArrowDown', gas: 'Space', brake: 'KeyB', turbo: 'KeyT' };
  const down = {}; const key = async (k, on) => { if (on && !down[k]) { await p.keyboard.down(K[k]); down[k] = 1; } if (!on && down[k]) { await p.keyboard.up(K[k]); down[k] = 0; } };
  const cdp = touch ? await ctx.newCDPSession(p) : null; let gasT = false;
  const tapEl = async (sel, hold) => { const r = await p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, sel); if (!r) return;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x, y: r.y, id: 7 }] }); if (!hold) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }).catch(() => {}); };
  const t0 = Date.now(); let qn = 0, lastQ = null, paused = null, skipped = 0, firedAt = []; const picks = [], tut = [], samp = [], races = [], pracSeen = []; let pracCard = null;
  const startSeen = []; let checks = [];
  const doStart = async () => { const on = await p.evaluate(() => { const e = document.getElementById('start'); return e && e.style.display !== 'none' ? document.getElementById('stT').textContent : null; }); if (!on) return false; startSeen.push(on); if (touch) await tapEl('#stGo'); else await p.keyboard.press('Enter'); await p.waitForTimeout(300); return true; };
  const doCheck = async (wrongN) => { const go = await p.evaluate(() => { const b = document.getElementById('checkgo'); return b && b.style.display !== 'none' && document.getElementById('end').style.display === 'flex'; }); if (!go) return null;
    if (touch) await tapEl('#checkgo'); else await p.click('#checkgo'); await p.waitForTimeout(400);
    const facts = await p.evaluate(() => window.__check.q.map((x) => x.it.a + 'x' + x.it.b + (x.it.review ? 'R' : '')));
    for (let k = 0; k < 6; k++) { const r = await p.evaluate(() => { const C = window.__check; return C.done || !C.q[C.k] ? null : C.q[C.k].items.findIndex((x) => x.right); }); if (r == null) break; const j = k < wrongN ? (r + 1) % 3 : r;
      await p.waitForTimeout(1200 + k * 400);   // thinking time: no clock in the check
      if (touch) await tapEl('#ckA button[data-j="' + j + '"]'); else await p.keyboard.press('Digit' + (j + 1)); await p.waitForTimeout(200); }
    const res = await p.evaluate(() => ({ head: document.getElementById('ckN').textContent, q: document.getElementById('ckQ').textContent, msg: document.getElementById('ckMsg').textContent, hg: JSON.parse(localStorage.getItem('hover-hangar')) }));
    if (shot) await p.screenshot({ path: shot + '-check' + (checks.length + 1) + '.png' });
    checks.push({ facts, head: res.head, q: res.q, msg: res.msg, lvlOpen: res.hg.lvlOpen, medals: res.hg.medals }); return res; };
  while (Date.now() - t0 < secs * 1000) {
    if (await doStart()) continue;
    const st = await p.evaluate(() => { const R = window.__race, g = R.G.cur, P = R.P, help = document.getElementById('help');
      return { P: { s: P.s, off: P.off, y: P.y, v: P.v, done: P.done, bank: P.bank || 0, turbo: P.turbo, held: !!P.turboHeld, place: P.place }, paused: R.paused,
        ring: g && g.q && !g.done ? { i: g.i, sp: g.sp.slice(), hy: g.hy.slice(), right: g.q.items.findIndex(x => x.right), ahead: g.s - P.s, prac: !!g.q.practice, aimK: g.aimK } : null,
        tut: help.classList.contains('tut') ? help.textContent : null, end: !!window.__raceLog, card: document.getElementById('card').textContent, cry: ((window.__cry || []).find((c) => !c.done && c.s > P.s && c.s - P.s < 70) || null) && (() => { const c = window.__cry.find((c) => !c.done && c.s > P.s && c.s - P.s < 70); return { off: c.off, y: c.y }; })() }; });
    if (st.end || st.P.done) { if ((mode === 'sustain' || mode === 'checkfail' || process.env.SUSTAIN) && races.length < 4) { await p.waitForTimeout(4200); races.push(await p.evaluate(() => ({ log: { right: window.__raceLog.right, asked: window.__raceLog.asked, place: window.__raceLog.place, time: +window.__raceLog.time.toFixed(1) }, hg: JSON.parse(localStorage.getItem('hover-hangar')), end: document.getElementById('endT').textContent + ' ' + document.getElementById('endL').textContent })));
        const ck = await doCheck(mode === 'checkfail' ? 2 : 0); if (races.length < (+process.env.RACES || 4)) { if (ck) await p.click('#ckGo'); else await p.click('#again'); await p.waitForTimeout(2500); lastQ = null; qn = 0; continue; } }
      else if (mode !== 'sustain' && mode !== 'idle') { await p.waitForTimeout(4200); await doCheck(mode === 'checkfail' ? 2 : 0); } break; }
    { const cc = await p.evaluate(() => { const c = document.getElementById('card'); return { why: c.className.includes('why'), t: c.innerText.replace(/\s+/g, ' ').trim(), pic: !!c.querySelector('.gx,.gx0') }; });
      if (cc.why && !global.WHY.some(x => x.t === cc.t)) { global.WHY.push(cc); if (shot && global.WHY.length <= 2) await p.screenshot({ path: shot + '-why' + global.WHY.length + '.png' }); }
      if (shot && st.ring && global.RS.length < 3) { const want = [130, 45, 11][global.RS.length]; if (st.ring.ahead <= want && st.ring.ahead > want - (global.RS.length === 2 ? 6 : 12)) { global.RS.push(Math.round(st.ring.ahead)); await p.screenshot({ path: shot + '-ring' + Math.round(st.ring.ahead) + '.png' }); } } }
    { const tw = await p.evaluate(() => { const e = document.getElementById('twice'); return e && e.style.display === 'flex' ? document.getElementById('twF').textContent : null; });
      if (tw) { global.TW.push({ fact: tw, at: Math.round((Date.now() - t0) / 1000) }); if (shot && global.TW.length === 1) await p.screenshot({ path: shot + '-twice.png' }); await p.waitForTimeout(800); if (touch) await tapEl('#twGo'); else await p.keyboard.press('Enter'); await p.waitForTimeout(300); continue; } }
    if (touch) { const ov = await p.evaluate(() => { const g = document.getElementById('gas').getBoundingClientRect(), b = document.getElementById('brake').getBoundingClientRect(); let m = 0; document.querySelectorAll('#lanes button').forEach((x) => { const r = x.getBoundingClientRect(); if (!r.width) return; [g, b].forEach((q) => { const w = Math.min(r.right, q.right) - Math.max(r.left, q.left), h = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top); if (w > 0 && h > 0) m = Math.max(m, w * h); }); }); return m; }); global.OV = Math.max(global.OV, ov); }
    if (mode === 'tutskip' && st.tut) { global.TS = (global.TS || 0) + 1; await p.waitForTimeout(400); continue; }
    samp.push({ t: Date.now() - t0, ah: st.ring ? st.ring.ahead : null, turbo: st.P.turbo > 0 && !st.P.held, v: st.P.v });
    if (mode === 'idle') { await p.waitForTimeout(400); continue; }
    let want = {}, gas = false, brake = false;
    if (st.tut) { tut.push(st.tut);
      if (touch) { if (/steer/.test(st.tut)) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: w * 0.9, y: h * 0.45, id: 7 }] }); await p.waitForTimeout(500); }
        else await tapEl(/Gas/.test(st.tut) ? '#gas' : '#brake', true); await p.waitForTimeout(500); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }).catch(() => {}); await p.waitForTimeout(200); continue; }
      if (/steer/.test(st.tut)) want = { r: 1 }; else if (/faster|Gas/.test(st.tut)) gas = true; else brake = true; }
    else if (st.ring) {
      if (st.ring.i !== lastQ) { lastQ = st.ring.i; if (!st.ring.prac) qn++; }
      const wrong = (process.env.WRONG && !st.ring.prac && process.env.WRONG.split(',').includes(String(qn))) || (mode === 'wrong2' && (qn === 2 || qn === 5) && !st.ring.prac) || (mode === 'twice' && !st.ring.prac && (() => { const m = /(\d+) × (\d+|\?)(?: = (\d+))?/.exec(st.card || ''); if (!m) return false; const key = m[1] + 'x' + (m[2] === '?' ? (+m[3] / +m[1]) : m[2]); if (global.TWC) return key === global.TWC; if (qn === 2) { global.TWC = key; return true; } return false; })());
      if (mode === 'pracwrong' && st.ring.prac && st.ring.i !== pracSeen.slice(-1)[0]) pracSeen.push(st.ring.i);
      if (mode === 'pracwrong' && !st.ring.prac && !pracCard) { pracCard = st.card; break; }
      const k = (mode === 'pracwrong' && st.ring.prac && pracSeen.length === 1) ? (st.ring.right + 1) % 3 : wrong ? (st.ring.right + 1) % 3 : st.ring.right; if (!picks.length || picks[picks.length - 1].i !== st.ring.i) picks.push({ i: st.ring.i, k, wrong, q: st.card });
      // PAUSE test: on question 3, when the ring is 90-120 m ahead, pause 4 s, check nothing moved, go on
      if (mode === 'pause' && qn === 3 && !paused && st.ring.ahead < 120) { await p.keyboard.press('KeyP'); const a = await p.evaluate(() => ({ s: window.__race.P.s, t: window.__race.P.t, card: document.getElementById('card').textContent }));
        await p.waitForTimeout(4000); const z = await p.evaluate(() => ({ s: window.__race.P.s, t: window.__race.P.t, card: document.getElementById('card').textContent, shown: document.getElementById('paused').className }));
        await p.keyboard.press('KeyP'); await p.waitForTimeout(600); const c = await p.evaluate(() => window.__race.P.s);
        paused = { sBefore: +a.s.toFixed(2), sAfter4s: +z.s.toFixed(2), clockBefore: +a.t.toFixed(2), clockAfter4s: +z.t.toFixed(2), sameCard: a.card === z.card, overlay: z.shown, movedAfterGoOn: +(c - z.s).toFixed(1) }; continue; }
      if (((mode === 'pause' && qn === 5) || (mode === 'skipprac' && st.ring.prac)) && !skipped) { skipped = 1; await p.click('#pause'); await p.waitForTimeout(500); await p.click('#skipq'); await p.waitForTimeout(400); continue; }
      const useTiles = touch || mode === 'gasonly' || !!process.env.TILES;
      if (useTiles) { if (st.ring.aimK == null) { if (touch) await tapEl('#lanes button[data-k="' + k + '"]'); else await p.keyboard.press('Digit' + (k + 1)); } }
      else { const cr = mode === 'hint' && st.cry, tx = cr ? cr.off : st.ring.sp[k], ty = cr ? cr.y : st.ring.hy[k] + 2.8 - 1.25, dx = tx - st.P.off, dy = ty - st.P.y; want = { l: dx < -0.35, r: dx > 0.35, up: dy > 0.35, dn: dy < -0.35 }; }
      gas = st.ring.ahead > 45 && mode !== 'wrong2';   // gas on the approach, let go near the ring
      if (mode !== 'gasonly' && mode !== 'slow' && st.P.bank > 0 && st.P.turbo <= 0 && st.ring.ahead > 110) { if (touch) await tapEl('#turbo'); else await p.keyboard.press(K.turbo); firedAt.push(Math.round(st.ring.ahead)); }
      if (shot && picks.length === 4 && !shot.done && st.ring.ahead < 40) { shot.done = 1; await p.screenshot({ path: shot + '-ring.png' }); }
    }
    if (mode === 'gasonly') gas = true;
    if (mode === 'slow') { gas = false; brake = true; }   // a boy who needs thinking time: brakes all the way, never fires a turbo
    if (touch) { if (gas !== gasT) { if (gas) await tapEl('#gas', true); else await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }).catch(() => {}); gasT = gas; } }
    else { for (const k of ['l', 'r', 'up', 'dn']) await key(k, !!want[k]); await key('gas', gas); await key('brake', brake); }
    await p.waitForTimeout(50);
  }
  for (const k of Object.keys(down)) await key(k, false);
  const r = await p.evaluate(() => ({ r: window.__r7, log: window.__raceLog, fps: window.__race.M.fps, worst: Math.round(window.__race.M.worst), place: window.__race.P.place, turbos: (window.__race.stats || {}).turbo || 0, audio: window.__audio && window.__audio.stats, ended: document.getElementById('endL').textContent, lvl: window.__lvl, shows9: (window.__r7.shows || []).slice(0, 6).map((x) => x.q) }));
  if (shot) await p.screenshot({ path: shot + '-end.png' });
  const cr = r.r.crosses, sh = r.r.shows; const win = cr.map((c) => { const s0 = sh.filter((x) => x.t <= c.t).pop(); return s0 ? +(c.t - s0.t).toFixed(1) : null; }).filter((x) => x != null);
  const tNear = samp.filter((x) => x.turbo && x.ah != null && x.ah < 70).length, tMin = Math.min(...samp.filter((x) => x.turbo && x.ah != null).map((x) => x.ah));
  const mins = cr.length ? (cr[cr.length - 1].t - (sh[0] || { t: 0 }).t) / 60 : 1;
  console.log(JSON.stringify({ why: global.WHY.map((x) => x.t), twice: global.TW, tileUnderPedalPx2: global.OV, tutWaitTicks: global.TS || 0, tutAuto: await p.evaluate(() => window.__tutAuto || 0), raceLog: await p.evaluate(() => window.__raceLog && { asked: window.__raceLog.asked, firstTry: window.__raceLog.firstTry, right: window.__raceLog.right, empty: window.__raceLog.empty }), lvl: await p.evaluate(() => window.__lvl) }));
  console.log(JSON.stringify({ startSeen, checks, lvl: r.lvl, shows9: r.shows9, ended: r.ended, mode, w, h, secs: +((Date.now() - t0) / 1000).toFixed(0), done: !!r.log, place: r.place, crosses: cr.length, right: cr.filter(x => x.ok).length, wrong: cr.filter(x => !x.ok).length, nones: (r.r.nones || []).length, skips: r.r.skips || 0,
    perMin: +(cr.length / mins).toFixed(1), answerWindowS: { min: Math.min(...win), median: win.sort((a, b) => a - b)[win.length >> 1] }, turbosFired: r.turbos, firedAtAhead: firedAt.slice(0, 8), turboBurnInside70m: tNear, turboBurnMinAheadM: Math.round(tMin), paused, tut: [...new Set(tut)],
    races: races.length ? races : undefined, pracSeen: pracSeen.length || undefined, pracMiss: r.r.practiceMiss, firstReal: pracCard || undefined, fps: r.fps, worstMs: r.worst, audio: r.audio, end: r.ended, errs }));
  await b.close(); })();
