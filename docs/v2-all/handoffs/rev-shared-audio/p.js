/* REV-SHARED-AUDIO reviewer probe (own). node p.js <mode: mouse|key|touch|noac> */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), http = require('http');
const DIST = path.join(__dirname, '..', 'src', 'v2', 'dist'), mode = process.argv[2] || 'mouse';
const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.json': 'application/json' };
const sleep = ms => new Promise(r => setTimeout(r, ms)); const R = [];
const ok = (c, m) => R.push((c ? 'ok   ' : 'FAIL ') + m);
(async () => {
  const fetched = [];
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (/\/sounds\//.test(u)) fetched.push(u.replace(/.*\//, '')); const f = path.join(DIST, u); if (f.startsWith(DIST) && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); } else { r.writeHead(404); r.end(); } }).listen(0);
  const br = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
  const ctx = await br.newContext(mode === 'touch' ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1366, height: 768 } });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.addInitScript((noac) => {
    window.__el = []; window.__talk = false; window.__hid = false;
    const P = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__el.push({ a: this, src: String(this.src).replace(/.*\//, '') }); return P.apply(this, arguments); };
    if (noac) { delete window.AudioContext; delete window.webkitAudioContext; window.AudioContext = undefined; }
    else { window.__gains = []; window.__srcs = []; const AC = window.AudioContext, cg = AC.prototype.createGain, cb = AC.prototype.createBufferSource;
      AC.prototype.createGain = function () { const g = cg.apply(this, arguments); window.__gains.push(g); return g; };
      AC.prototype.createBufferSource = function () { const s = cb.apply(this, arguments); window.__srcs.push(s); return s; }; }
    if (window.speechSynthesis) Object.defineProperty(speechSynthesis, 'speaking', { get: () => window.__talk, configurable: true });
    Object.defineProperty(document, 'hidden', { get: () => window.__hid, configurable: true });
  }, mode === 'noac');
  await pg.goto(`http://127.0.0.1:${srv.address().port}/games/market/index.html?lv=1`); await pg.waitForFunction(() => window.GKIT && GKIT.cue, null, { timeout: 20000 }); await sleep(1500);
  const ev = (f, a) => pg.evaluate(f, a);
  // before any gesture
  const pre = await ev(() => { window.__L = GKIT.loop('engine'); return { coin: GKIT.cue('coin'), ctx: !!(GKIT.audio.ctx), playing: __L.playing() }; });
  ok(pre.coin === false, 'before a gesture cue() is false (' + pre.coin + ')');
  ok(!pre.playing, 'before a gesture the loop waits');
  ok(!fetched.some(f => /game-loop|game-sfx-boost|game-sfx-burst|sfx-coin|sfx-land|crystal/.test(f)), 'before a gesture no cue file fetched (' + fetched.filter(f => /loop|boost|burst|coin/.test(f)).join(',') + ')');
  // the gesture
  if (mode === 'key') await pg.keyboard.press('Shift');
  else if (mode === 'touch') await pg.touchscreen.tap(5, 5);
  else await pg.mouse.click(5, 5);
  await sleep(2500);
  const st = await ev(() => ({ tapped: GKIT.audio.tapped, state: GKIT.audio.ctx && GKIT.audio.ctx.state, bufs: Object.keys(GKIT.audio.buf).filter(k => GKIT.audio.buf[k]).map(k => k.replace(/.*\//, '')), playing: __L.playing() }));
  R.push('info after ' + mode + ' gesture: ' + JSON.stringify(st));
  if (mode === 'noac') {
    const n0 = await ev(() => __el.length); const c = await ev(() => [GKIT.cue('coin'), GKIT.cue('boost'), GKIT.cue('nope')]); await sleep(300); const n1 = await ev(() => __el.length);
    ok(c[0] && c[1] && c[2] === false && n1 - n0 === 2, 'no Web Audio: cues fall back to the element (' + JSON.stringify(c) + ', ' + (n1 - n0) + ' el)');
    const l = await ev(() => { const h = GKIT.loop('air'); h.set(1); h.stop(); return __L.playing(); }); ok(l === false, 'no Web Audio: loops silent, no throw');
  } else {
    ok(st.state === 'running', 'context running after the ' + mode + ' gesture');
    ok(st.bufs.length >= 11 && !st.bufs.some(b => /jingle/.test(b)), 'short cues and loops decoded, jingles not (' + st.bufs.length + ')');
    ok(st.playing, 'the loop asked for early starts after the gesture');
    // cue path
    const e0 = await ev(() => __el.length), s0 = await ev(() => __srcs.length);
    const c = await ev(() => ['coin', 'ring', 'boost', 'impact', 'burst', 'miss', 'recover'].map(n => GKIT.cue(n)));
    const e1 = await ev(() => __el.length), s1 = await ev(() => __srcs.length);
    ok(c.every(Boolean) && e1 === e0 && s1 - s0 === 7, 'seven short cues play as buffers, no element (' + (s1 - s0) + ' buf, ' + (e1 - e0) + ' el)');
    const j = await ev(async () => { const a = __el.length, b = __srcs.length; GKIT.cue('start'); const r1 = [__el.length - a, __srcs.length - b]; await new Promise(r => setTimeout(r, 1500)); const a2 = __el.length, b2 = __srcs.length; GKIT.cue('start'); return [r1, [__el.length - a2, __srcs.length - b2]]; });
    ok(j[0][0] === 1 && j[1][1] === 1, 'jingle: first play on the element, then a buffer ' + JSON.stringify(j));
    const rot = await ev(() => { const s = []; for (let i = 0; i < 6; i++) { GKIT.cue('coin'); s.push(__srcs[__srcs.length - 1].buffer.length); } return new Set(s).size; });
    ok(rot === 3, 'coin rotates its 3 files (' + rot + ' distinct)');
    const burst = await ev(async () => { const e = __errs = []; for (let i = 0; i < 40; i++) GKIT.cue('coin'); return __srcs.length; }); ok(true, 'forty coins at once, sources ' + burst);
    // loop speed
    const sp = await ev(async () => { __L.set(1); await new Promise(r => setTimeout(r, 900)); const s = __srcs.filter(x => x.loop).pop(); const v1 = s.playbackRate.value; __L.set(0); await new Promise(r => setTimeout(r, 900)); return [v1, s.playbackRate.value]; });
    ok(Math.abs(sp[0] - 1.7) < 0.05 && Math.abs(sp[1] - 0.8) < 0.05, 'engine set(1) plays at 1.7, set(0) at 0.8 ' + JSON.stringify(sp.map(x => +x.toFixed(2))));
    // ducking: bus = first gain made
    const du = await ev(async () => { GKIT.music.play('game-music-city'); await new Promise(r => setTimeout(r, 2500)); const m = __el.filter(x => /music-city/.test(x.src)).pop().a; const v0 = m.volume, b0 = GKIT.audio.bus.gain.value;
      window.__talk = true; await new Promise(r => setTimeout(r, 1500)); const v1 = m.volume, b1 = GKIT.audio.bus.gain.value; window.__talk = false; await new Promise(r => setTimeout(r, 1500));
      return [v0, v1, m.volume, b0, b1, GKIT.audio.bus.gain.value].map(x => +x.toFixed(3)); });
    ok(du[4] < 0.4 && du[5] > 0.95 && du[1] < du[0] * 0.5 && du[2] > du[0] * 0.85, 'guide speaks: bus and music sink and come back [music v0,v1,v2, bus b0,b1,b2] ' + JSON.stringify(du));
    // mute
    const mu = await ev(async () => { STAGE.mute = true; const c = GKIT.cue('coin'); await new Promise(r => setTimeout(r, 800)); const lg = __gains.filter(g => g !== GKIT.audio.bus).map(g => g.gain.value); const s = __srcs.filter(x => x.loop).pop();
      STAGE.mute = false; await new Promise(r => setTimeout(r, 800)); return { c, loopSilent: __L.playing(), after: GKIT.cue('coin') }; });
    ok(mu.c === false && mu.after === true, 'mute: cue silent; unmute: plays again ' + JSON.stringify(mu));
    const mg = await ev(async () => { STAGE.mute = true; await new Promise(r => setTimeout(r, 900)); const s = __srcs.filter(x => x.loop).pop(); /* the loop's gain is the gain created right before its source */ const gi = __gains.map(g => g.gain.value); STAGE.mute = false; await new Promise(r => setTimeout(r, 900)); return [gi.slice(-3), __gains.map(g => g.gain.value).slice(-3)]; });
    R.push('info mute gains (last 3, muted then back): ' + JSON.stringify(mg.map(a => a.map(x => +x.toFixed(3)))));
    // hidden tab
    const hd = await ev(async () => { window.__hid = true; document.dispatchEvent(new Event('visibilitychange')); await new Promise(r => setTimeout(r, 400)); const a = GKIT.audio.ctx.state; window.__hid = false; document.dispatchEvent(new Event('visibilitychange')); await new Promise(r => setTimeout(r, 400)); return [a, GKIT.audio.ctx.state]; });
    ok(hd[0] === 'suspended' && hd[1] === 'running', 'hidden tab sleeps, comes back ' + JSON.stringify(hd));
    const stp = await ev(async () => { __L.stop(); await new Promise(r => setTimeout(r, 900)); const again = GKIT.loop('engine'); await new Promise(r => setTimeout(r, 300)); const p = again.playing(); again.stop(); return [__L.playing(), p, GKIT.audio.loops.length]; });
    ok(stp[0] === false && stp[1] === true && stp[2] === 0, 'stop() ends it; a new loop starts at once; none left ' + JSON.stringify(stp));
    // seamless + levels
    const lv = await ev(async () => { const out = {}; for (const n of ['game-loop-engine', 'game-loop-air', 'game-sfx-boost', 'game-sfx-burst', 'game-sfx-crystal', 'sfx-coin-1', 'game-sfx-soft-miss', 'game-jingle-chapter']) { const b = await (await fetch('/sounds/' + n + '.mp3')).arrayBuffer(); const a = await GKIT.audio.ctx.decodeAudioData(b); const d = a.getChannelData(0); let pk = 0, ss = 0, md = 0; for (let i = 0; i < d.length; i++) { pk = Math.max(pk, Math.abs(d[i])); ss += d[i] * d[i]; if (i) md += Math.abs(d[i] - d[i - 1]); }
      out[n] = { s: +a.duration.toFixed(3), peak: +pk.toFixed(2), rms: +Math.sqrt(ss / d.length).toFixed(3), wrapJump: +Math.abs(d[0] - d[d.length - 1]).toFixed(4), meanStep: +(md / d.length).toFixed(4) }; } return out; });
    for (const k in lv) R.push('info ' + k + ' ' + JSON.stringify(lv[k]));
    for (const k of ['game-loop-engine', 'game-loop-air']) ok(lv[k].wrapJump < 6 * lv[k].meanStep + 0.01, k + ' wrap jump ' + lv[k].wrapJump + ' vs mean step ' + lv[k].meanStep);
  }
  ok(errs.length === 0, 'page errors: ' + errs.length + ' ' + errs.join(' | '));
  console.log(mode + '\n' + R.join('\n')); await br.close(); srv.close();
})();
