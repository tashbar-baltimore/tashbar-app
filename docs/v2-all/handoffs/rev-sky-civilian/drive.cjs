// 3CC independent driver for REV-SKY-CIVILIAN (not the builder's). node drive.cjs <game valley|relief> <w> <h> <keys|touch> [n] [opts as env]
// env: WRONGAT=list of drop numbers to do wrong on purpose; FAST=1 first landing at speed; ACROSS=1 first landing straight across; IDLE=s; PAUSE=1; PLANE=id; ZOOM=1.5; SHOTS=prefix; MAXS
const { chromium } = require('playwright');
const [game, W, H, mode, n = '8'] = process.argv.slice(2); const touch = mode === 'touch';
const E = process.env, WRONGAT = (E.WRONGAT || '').split(',').filter(Boolean).map(Number), MAXS = +(E.MAXS || 420), Z = +(E.ZOOM || 1);
const wrap = (d) => { while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: Math.round(+W / Z), height: Math.round(+H / Z) }, deviceScaleFactor: Z, hasTouch: touch, isMobile: touch });
  const p = await ctx.newPage(); const errs = [], R = { game, W, H, mode, zoom: Z, n: +n, notes: [], cards: [], toasts: [] };
  p.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
  if (E.PLANE) await p.addInitScript((pl) => localStorage.setItem('sky-command', JSON.stringify({ lvlOpen: 4, best: {}, medals: ['supply', 'storm', 'master'], flights: 1, checks: [], veh: pl })), E.PLANE);
  await p.goto(`http://localhost:8471/lab/sky1/${game}.html?snd=0&n=${n}${E.Q || ''}`);
  const G = game === 'valley' ? '__valley' : '__relief';
  await p.waitForFunction(() => window.__models, null, { timeout: 90000 }); await sleep(1500);
  R.models = await p.evaluate(() => window.__models); R.planeName = await p.evaluate(() => document.getElementById('stP') && document.getElementById('stP').textContent);
  if (E.SHOTS) await p.screenshot({ path: E.SHOTS + '-start.png' });
  // start: phone taps the Go button, laptop presses Enter
  if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter');
  await sleep(500);
  const st = () => p.evaluate((g) => window[g].state(), G);
  const card = () => p.evaluate(() => { const c = document.getElementById('card') || document.querySelector('[id^=card]'); const t = document.getElementById('toast'); return { c: c ? c.textContent.trim().slice(0, 140) : '', t: t && t.classList.contains('on') ? t.textContent.trim() : '' }; });
  const held = {}; const KK = { l: 'ArrowLeft', r: 'ArrowRight', s: 'ArrowDown', f: 'ArrowUp' }, BT = { l: '#leftB', r: '#rightB', s: '#slowB', f: '#fastB' };
  const key = async (k, on) => { on = !!on; if (!!held[k] === on) return; held[k] = on;
    if (!touch) { on ? await p.keyboard.down(KK[k]) : await p.keyboard.up(KK[k]); return; }
    await p.evaluate(([id, on]) => { const el = document.querySelector(id); const r = el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent(on ? 'pointerdown' : 'pointerup', { bubbles: true, cancelable: true, pointerType: 'touch', clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 })); }, [BT[k], on]); };
  const allUp = async () => { for (const k of 'lrsf') await key(k, 0); };
  if (E.IDLE) { const a = await st(); await sleep(+E.IDLE * 1000); const a2 = await st(); R.idle = { secs: +E.IDLE, before: [a.delivered, a.askedFirst, a.misses], after: [a2.delivered, a2.askedFirst, a2.misses], moved: Math.hypot(a2.x - a.x, a2.z - a.z).toFixed(0) }; }
  if (E.PAUSE) { const a = await st(); if (touch) await p.tap('#pause'); else await p.keyboard.press('KeyP'); await sleep(300); const a1 = await st(); await p.keyboard.press('Space').catch(() => {}); await sleep(3000); const a2 = await st(); R.pause = { overlay: await p.evaluate(() => getComputedStyle(document.getElementById('paused')).display), moved: Math.hypot(a2.x - a1.x, a2.z - a1.z).toFixed(2), asked: [a1.askedFirst, a2.askedFirst] }; await p.click('#goon'); }
  const t0 = Date.now(); let drops = 0, landTries = 0, refused = [], lastLand = null, mode2 = null, lastCard = '';
  const strips = async () => { const s = await st(); return game === 'valley' ? s.posts : [{ k: 'home', cx: s.rw.cx, cz: s.rw.cz, dx: s.rw.dx, dz: s.rw.dz }]; };
  let bad = E.FAST ? 'fast' : E.ACROSS ? 'across' : null, badDone = false;
  while (Date.now() - t0 < MAXS * 1000) {
    const s = await st(); if (s.done) break;
    const cc = await card(); if (cc.c !== lastCard) { R.cards.push(+((Date.now() - t0) / 1000).toFixed(0) + 's ' + cc.c); lastCard = cc.c; } if (cc.t && R.toasts[R.toasts.length - 1] !== cc.t) R.toasts.push(cc.t);
    if (s.land || s.landing) { await allUp(); if (s.landing !== lastLand && s.land !== lastLand) { lastLand = s.land || s.landing; R.notes.push('land phase ' + lastLand + ' at ' + ((Date.now() - t0) / 1000).toFixed(0) + 's'); if (E.SHOTS && /touch|roll/.test(lastLand)) await p.screenshot({ path: E.SHOTS + '-land-' + lastLand + '.png' }); } await sleep(150); continue; }
    lastLand = null;
    if (s.hold.length) {   // go to a house: right one, or a wrong one on purpose
      const wrongNow = WRONGAT.includes(drops + 1); const tg = s.targets.filter((t) => (wrongNow ? !t.ok : t.ok)).sort((a, b) => Math.hypot(a.x - s.x, a.z - s.z) - Math.hypot(b.x - s.x, b.z - s.z))[0];
      if (!tg) { await sleep(150); continue; }
      const want = Math.atan2(tg.x - s.x, -(tg.z - s.z)), da = wrap(want - s.h), d = Math.hypot(tg.x - s.x, tg.z - s.z);
      await key('s', d < 70 && s.v > 16); await key('l', da < -0.07); await key('r', da > 0.07);
      if (s.aim === tg.v && d < 12) { await allUp(); const before = s.hold.length, mb = s.misses; if (touch) await p.tap('#dropB'); else await p.keyboard.press('Space'); drops++; await sleep(500); const a = await st(); const c2 = await card();
        R.notes.push(`drop ${drops} ${wrongNow ? 'WRONG' : 'right'} on ${tg.v}: hold ${before}->${a.hold.length} misses ${mb}->${a.misses} card "${c2.c}"`);
        if (E.SHOTS && (wrongNow || drops === 1)) await p.screenshot({ path: E.SHOTS + '-drop' + drops + '.png' }); }
      await sleep(80); continue; }
    // hold empty: land
    const S = (await strips()).sort((a, b) => Math.hypot(a.cx - s.x, a.cz - s.z) - Math.hypot(b.cx - s.x, b.cz - s.z))[0];
    if (!mode2 || mode2.k !== S.k) { // choose runway end: approach from the side we are on
      const e = ((s.x - S.cx) * S.dx + (s.z - S.cz) * S.dz) > 0 ? -1 : 1; mode2 = { k: S.k, e, leg: 0 }; }
    const ux = S.dx * mode2.e, uz = S.dz * mode2.e, ax = s.x - S.cx, az = s.z - S.cz, a = ax * ux + az * uz, bb = -ax * uz + az * ux;
    let tx, tz, slow = false;
    if (bad === 'across' && !badDone) { // out to the side of the strip, then straight across it at right angles, slow
      const px = -uz, pz = ux; if (!mode2.side) mode2.side = (ax * px + az * pz) > 0 ? 1 : -1; const sd = mode2.side;
      if (!mode2.cross) { tx = S.cx + px * sd * (+(process.env.SIDE || 170)); tz = S.cz + pz * sd * (+(process.env.SIDE || 170)); if (Math.hypot(s.x - tx, s.z - tz) < 25) { mode2.cross = 1; R.notes.push('at side point, turning to cross ' + S.k); } }
      else { tx = S.cx - px * sd * 250; tz = S.cz - pz * sd * 250; slow = true; const dd = Math.hypot(ax, az); if (dd < 60) { const c3 = await card(); R.notes.push(`crossing d=${dd.toFixed(0)} v=${s.v} ap=${JSON.stringify(s.ap)} land=${s.land || s.landing} card="${c3.c}" toast="${c3.t}"`); } if (dd < 8) mode2.passed = 1; if (mode2.passed && dd > 70) { badDone = true; R.notes.push('crossed ' + S.k + ' without landing: ' + !(s.land || s.landing)); } }
    } else if (mode2.leg === 0) { tx = S.cx - ux * 170; tz = S.cz - uz * 170; if (Math.hypot(s.x - tx, s.z - tz) < 30) mode2.leg = 1; }
    else { tx = S.cx - ux * (Math.min(-20, a) - (-a > 40 ? -50 : 0)) ; tx = S.cx + ux * (a + 45) - uz * 0; tz = S.cz + uz * (a + 45); slow = !(bad === 'fast' && !badDone); if (a > 30) { mode2.leg = 0; landTries++; if (bad) badDone = true; } }
    if (bad === 'fast' && !badDone && mode2.leg === 1) await key('f', 1); else await key('f', 0);
    const want = Math.atan2(tx - s.x, -(tz - s.z)), da = wrap(want - s.h);
    await key('s', slow && (mode2.leg === 1 || (bad === 'across' && !badDone))); await key('l', da < -0.06); await key('r', da > 0.06);
    await sleep(80);
  }
  await allUp(); await sleep(1500);
  R.secs = +((Date.now() - t0) / 1000).toFixed(0); R.end = await p.evaluate(() => window.__end || null); R.final = await st(); delete R.final.posts; delete R.final.rw; R.errs = errs;
  R.endTxt = await p.evaluate(() => { const e = document.getElementById('end'); return e && getComputedStyle(e).display !== 'none' ? e.innerText.replace(/\s+/g, ' ').slice(0, 300) : null; });
  if (E.SHOTS) await p.screenshot({ path: E.SHOTS + '-end.png' });
  // overlap/clip check of visible fixed controls
  R.clip = await p.evaluate(() => { const out = []; const vw = innerWidth, vh = innerHeight; document.querySelectorAll('button, #card, #hudN, #hold, .tg').forEach((el) => { const r = el.getBoundingClientRect(); if (!r.width || getComputedStyle(el).visibility === 'hidden') return; if (r.left < -1 || r.top < -1 || r.right > vw + 1 || r.bottom > vh + 1) if (!el.classList.contains('tg')) out.push((el.id || el.className) + ' off-screen ' + [r.left, r.top, r.right, r.bottom].map(Math.round)); }); return out; });
  console.log(JSON.stringify(R, null, 1)); await b.close();
})().catch((e) => { console.error('DRIVER FAIL', e); process.exit(1); });
