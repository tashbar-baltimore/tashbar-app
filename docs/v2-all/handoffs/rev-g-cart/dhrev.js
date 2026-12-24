// Independent Downhill Run review robot (REV-G-CART). node dhrev.js <site> <out> <W> <H> <keys|pad|touch> <lv> [secs]
// Solves each gate from the card text and the lane labels (its own math), then chooses with real input:
// keys = arrows + Space gas + B brake + T turbo; pad = number pad 4/6 + 0 gas + . brake + + turbo; touch = taps on the answers, Gas/Brake/Turbo pads.
// Plan by gate number: n%6==2 wrong on purpose; n%8==5 idle (no input at all); n%5==3 slow thinker (brake held 3 s before choosing).
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [DIST, out, W, H, MODE, LV, SECS] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const SP = [-3.7, 0, 3.7], sleep = ms => new Promise(r => setTimeout(r, ms));
const KEY = MODE === 'pad' ? { l: 'Numpad4', r: 'Numpad6', gas: 'Numpad0', brake: 'NumpadDecimal', turbo: 'NumpadAdd' } : { l: 'ArrowLeft', r: 'ArrowRight', gas: 'Space', brake: 'KeyB', turbo: 'KeyT' };
function solve(card, chips) {
  const t = card.replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ');
  let m;
  if ((m = t.match(/Count by (\d+): ([\d, ]+)/))) { const k = +m[1], seq = m[2].split(',').map(s => +s.trim()).filter(Boolean); return { how: 'skip', v: String(seq[seq.length - 1] + k) }; }
  if ((m = t.match(/(\d+) × \? = (\d+)/))) return { how: 'miss', v: String(+m[2] / +m[1]) };
  if ((m = t.match(/\? × (\d+) = (\d+)/))) return { how: 'miss', v: String(+m[2] / +m[1]) };
  if ((m = t.match(/\? = (\d+)/))) { const p = +m[1]; const k = chips.findIndex(c => c && /×/.test(c) && c.split('×').reduce((a, b) => a * +b.trim(), 1) === p); return { how: 'make', k }; }
  const all = [...t.matchAll(/(\d+) × (\d+) = \?/g)]; if (all.length) { const z = all[all.length - 1]; return { how: all.length && /=\s*\d+\./.test(t) ? 'given' : 'fact', v: String(+z[1] * +z[2]) }; }
  if ((m = t.match(/^(\d+) [a-z ]+\. (\d+) [a-z ]+ (in|on) each/i))) return { how: 'story', v: String(+m[1] * +m[2]) };
  return { how: '?', v: null };
}
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const T = MODE === 'touch'; const ctx = await br.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: T, isMobile: T });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: ({ '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' })[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
  let k = 0; const shot = n => pg.screenshot({ path: path.join(out, String(k++).padStart(2, '0') + '-' + n + '.png') });
  await pg.goto('http://v2.test/games/focus-cart/index.html?lv=' + LV + '&fresh=1&nomoney=0'); await pg.waitForSelector('#go', { timeout: 30000 });
  const startTxt = await pg.evaluate(() => document.getElementById('ui').innerText.replace(/\s+/g, ' ').slice(0, 400)); await shot('start');
  if (T) await pg.tap('#go'); else { await pg.focus('#go'); await pg.keyboard.press('Enter'); }
  await pg.waitForFunction(() => window.__run.R && window.__run.G.started, null, { timeout: 60000 });
  const tStart = Date.now();
  const st = () => pg.evaluate(() => { const G = window.__run.G, R = window.__run.R, c = document.getElementById('card');
    const gi = c && c.className !== 'hide' && c.dataset.gate != null ? +c.dataset.gate : null, cur = gi != null && G.cur[gi];
    return { end: !!window.__runEnd, gi, card: c ? c.innerText.replace(/\s+/g, ' ') : '', cls: c && c.className, kind: cur && cur.q.kind, re: cur && cur.re,
      judge: cur ? cur.q.items.findIndex(x => x.right) : -1, chips: [].map.call(document.querySelectorAll('#lanes span'), e => e.style.display === 'none' ? null : e.textContent),
      off: R.P.off, v: R.P.v, s: R.P.s, place: R.P.place, bank: R.P.bank || 0, turbo: R.P.turbo || 0, log: G.log.length, idle: G.idle || 0, howto: !!document.querySelector('.dr-cover .st-go'), paused: !!R.paused,
      rivals: R.ctx.rivals.map(x => +(x.s - R.P.s).toFixed(0)), say: (document.getElementById('toast') || {}).innerText || '' }; });
  const gas = async on => { if (T) { const b = await pg.$('#gas'); if (!b) return; const bb = await b.boundingBox(); if (!bb) return; await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else if (on) await pg.keyboard.down(KEY.gas); else await pg.keyboard.up(KEY.gas); };
  const R = { mode: MODE, lv: LV, size: W + 'x' + H, startTxt, gates: [], solveMismatch: [], pause: null, turbo: [], brakeTest: null, idleSeen: [], howto: 0, errs };
  if (!T) await gas(true);
  let n = 0, cur = null, didPause = false, lastFire = 0;
  while (Date.now() - tStart < (+SECS || 300) * 1000) {
    const s = await st(); if (s.end) break;
    if (s.howto) { R.howto++; if (R.howto === 1) await shot('howto'); const txt = await pg.evaluate(() => document.querySelector('.dr-cover').innerText.replace(/\s+/g, ' ').slice(0, 200)); R.gates.push({ howto: txt });
      if (T) await pg.tap('.dr-cover .st-go'); else await pg.keyboard.press('Enter'); await sleep(400); if (!T) { await pg.keyboard.up(KEY.gas); await gas(true); } continue; }
    /* pause once, mid-race, after gate 3: the craft must hold still */
    if (!didPause && s.log >= 3 && s.gi == null) { didPause = true;
      if (T) await pg.tap('#pause'); else await pg.keyboard.press(MODE === 'pad' ? 'Escape' : 'KeyP');
      await sleep(300); const a = await st(); await sleep(1500); const b = await st(); await shot('paused');
      const ptxt = await pg.evaluate(() => (document.getElementById('paused') || {}).innerText || '');
      if (T) await pg.tap('#goon'); else await pg.click('#goon'); await sleep(200);
      if (!T) { await pg.keyboard.up(KEY.gas); await gas(true); }
      const c = await st(); R.pause = { paused: a.paused, held: +(b.s - a.s).toFixed(2), resumed: !c.paused, text: ptxt.replace(/\s+/g, ' ').slice(0, 120) }; continue; }
    /* turbo: fire a saved one on the next straight (not mid-gate) */
    if (s.bank > 0 && s.gi == null && Date.now() - lastFire > 2500) { lastFire = Date.now(); const v0 = s.v;
      if (T) { const b = await pg.$('#turbo'); const bb = b && await b.boundingBox(); if (bb) await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await pg.keyboard.press(KEY.turbo);
      await sleep(700); const a = await st(); R.turbo.push({ bank0: s.bank, bank1: a.bank, on: a.turbo > 0, v0: +v0.toFixed(1), v1: +a.v.toFixed(1) }); continue; }
    if (s.gi != null && (!cur || cur.gi !== s.gi) && s.cls !== 'ok' && s.cls !== 'why') {
      n++; const sol = solve(s.card, s.chips); let mine = sol.k != null ? sol.k : s.chips.indexOf(sol.v);
      if (mine !== s.judge) R.solveMismatch.push({ gi: s.gi, card: s.card, chips: s.chips, sol, judge: s.judge });
      const plan = process.env.PLAN === 'perfect' ? 'right' : n % 8 === 5 ? 'idle' : n % 6 === 2 ? 'wrong' : n % 5 === 3 ? 'slow' : 'right';
      let want = mine; if (plan === 'wrong') want = [0, 1, 2].find(j => j !== mine && s.chips[j] != null);
      cur = { gi: s.gi, kind: s.kind, re: s.re, card: s.card, chips: s.chips.filter(c => c != null), solveHow: sol.how, plan, want, t0: Date.now(), log0: s.log, idle0: s.idle, v0: +s.v.toFixed(1), place0: s.place };
      if (n === 2 || (s.kind !== 'fact' && !R.gates.some(g => g.kind === s.kind))) { await shot('card-' + s.kind); }
      if (plan === 'slow') { const vb = s.v; if (T) { const b = await pg.$('#brake'); const bb = await b.boundingBox(); await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); }
        else { await pg.keyboard.up(KEY.gas); await pg.keyboard.down(KEY.brake); await sleep(1500); }
        const a = await st(); if (!T) { await pg.keyboard.up(KEY.brake); await gas(true); }
        if (!R.brakeTest) R.brakeTest = { v0: +vb.toFixed(1), v1: +a.v.toFixed(1), gateStillOpen: a.gi === s.gi && a.log === s.log }; }
      if (plan === 'idle') { if (!T) await pg.keyboard.up(KEY.gas); }
      else if (T) { await pg.tap('#lanes span[data-k="' + want + '"]').catch(() => {}); cur.how = 'tap'; }
      else cur.how = MODE;
    }
    if (cur && s.log === cur.log0 && s.idle === cur.idle0 && cur.plan !== 'idle' && !T) {
      const d = SP[cur.want] - s.off; if (Math.abs(d) > 0.6) { const key = d > 0 ? KEY.r : KEY.l; await pg.keyboard.down(key); await sleep(Math.min(250, 60 + Math.abs(d) * 50)); await pg.keyboard.up(key); }
    }
    if (cur && !cur.done && s.gi == null && s.log === cur.log0 && s.idle === cur.idle0 && Date.now() - cur.t0 > 1500) { cur.done = true; cur.result = 'none'; cur.secs = +((Date.now() - cur.t0) / 1000).toFixed(1); cur.say = s.say; R.gates.push(cur); if (!T && cur.plan === 'idle') await gas(true); }
    if (cur && !cur.done && (s.log > cur.log0 || s.idle > cur.idle0)) { cur.done = true; cur.secs = +((Date.now() - cur.t0) / 1000).toFixed(1);
      await sleep(300); const a = await pg.evaluate(() => { const G = window.__run.G, l = G.log[G.log.length - 1], c = document.getElementById('card'); return { l, card: c.innerText.replace(/\s+/g, ' '), cls: c.className, say: (document.getElementById('toast') || {}).innerText || '', idle: G.idle || 0, back: G.back.slice() }; });
      if (s.idle > cur.idle0 || a.idle > cur.idle0) { cur.result = 'idle'; cur.say = a.say; cur.back = a.back; R.idleSeen.push({ gi: cur.gi, say: a.say.slice(0, 80), back: a.back }); if (!T) { await gas(true); } }
      else { cur.result = a.l.ok ? 'right' : 'wrong'; cur.lane = a.l.lane; cur.after = a.card.slice(0, 160); }
      if (cur.result === 'wrong' && !R.gates.some(g => g.result === 'wrong')) await shot('why');
      R.gates.push(cur); }
    await sleep(70);
  }
  const tEnd = Date.now(); await sleep(2500); await shot('end');
  const end = await pg.evaluate(() => ({ end: window.__runEnd, box: (document.querySelector('.dr-end') || document.getElementById('ui')).innerText.replace(/\s+/g, ' ').slice(0, 600), cents: (window.STAGE && STAGE.cents) || null }));
  R.end = end; R.raceSecs = +((tEnd - tStart) / 1000).toFixed(0);
  const g = R.gates.filter(x => x.kind); R.summary = { gates: g.length, perMin: +(g.length / (R.raceSecs / 60)).toFixed(1), kinds: g.reduce((o, x) => (o[x.kind] = (o[x.kind] || 0) + 1, o), {}),
    planVsResult: g.filter(x => (x.plan === 'wrong') !== (x.result === 'wrong') && x.plan !== 'idle').map(x => x.gi + ':' + x.plan + '->' + x.result), idle: g.filter(x => x.plan === 'idle').map(x => x.result), avgSecs: +(g.reduce((a, x) => a + (x.secs || 0), 0) / Math.max(1, g.length)).toFixed(1) };
  fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify(R, null, 1));
  console.log(JSON.stringify({ lv: LV, mode: MODE, size: R.size, ...R.summary, solveMismatch: R.solveMismatch.length, pause: R.pause, turbo: R.turbo, brake: R.brakeTest, howto: R.howto, errs: errs.length, place: end.end && end.end.place, right: end.end && end.end.right, secs: R.raceSecs }));
  await br.close();
})();
