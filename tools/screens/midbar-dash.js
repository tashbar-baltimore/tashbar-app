/* MIDBAR DASH look-and-speed harness (docs/games/midbar-dash.md): plays the game as a MADE-UP boy in its sealed frame, the way the app opens it,
   with the real pictures from art/pics handed in (like src/MidbarDash.html does), and no real student data.
   Run:  node tools/screens/midbar-dash.js <out dir> [--fps] [--slow 4] [--w 1366 --h 768] [--focus] [--reduce] [--level W2.3]
     saves a picture of every screen (title, map, meet, trace, gates of each kind, Gold Rush, a How-to card, the end) to <out dir>;
     --fps measures frames a second while running (with --slow N the processor is slowed N times, like a school Chromebook).
   Also used as a library: require(...).open({ w, h, focus, reduce, slow }) -> { browser, pg, f (the game frame), close }. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const TYPES = { html: 'text/html', js: 'text/javascript', woff2: 'font/woff2', json: 'application/json', webp: 'image/webp', mp3: 'audio/mpeg', txt: 'text/plain' };
const PARENT = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;background:#2A1A0C}iframe{position:fixed;inset:0;width:100%;height:100%;border:0}</style>
<iframe id="f" sandbox="allow-scripts" allow="autoplay" src="/games/midbar-dash/index.html"></iframe><script>
var f=document.getElementById('f'),Q=new URLSearchParams(location.search),saved=null;window.__ev=[];window.__ready=0;
function send(m,t){f.contentWindow.postMessage(Object.assign({dash:1},m),'*',t||[]);}
addEventListener('message',function(e){if(e.source!==f.contentWindow)return;var d=e.data;if(!d||d.dash!==1)return;
 if(d.t==='hello')send({t:'init',p:saved,test:true,sound:false,reduce:Q.get('reduce')==='1',focus:Q.get('focus')==='1',grade:'3',mastered:[]});
 else if(d.t==='ready')window.__ready=1;else if(d.t==='fail')console.error('GAME FAIL '+d.why);else if(d.t==='save')saved=d.p;else if(d.t==='ev')window.__ev.push(d);
 else if(d.t==='say')setTimeout(function(){send({t:'spoke',id:d.id});},300);
 else if(d.t==='pics')d.names.forEach(function(n){fetch('/pics/'+n+'.webp').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer();}).then(function(b){send({t:'pic',name:n,buf:b},[b]);},function(){send({t:'pic',name:n,buf:null});});});
 else if(d.t==='clips')d.names.forEach(function(n){send({t:'clip',name:n,buf:null});});});
</script>`;
function serve() {
  const F = require(path.join(ROOT, 'web', 'games', 'build-games.js')).files();
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); let b = null;
    if (u === '/') b = Buffer.from(PARENT); else if (u.startsWith('/games/')) b = F[u.slice(7)]; else if (/^\/(pics|sounds)\/[a-z0-9-]+\.(webp|mp3)$/.test(u)) { const p = path.join(ROOT, 'art', u.slice(1)); if (fs.existsSync(p)) b = fs.readFileSync(p); }
    if (!b) { r.writeHead(404); return r.end(); } r.writeHead(200, Object.assign({ 'content-type': TYPES[u.split('.').pop()] || 'text/html' }, /\.woff2$/.test(u) ? { 'access-control-allow-origin': '*' } : {})); r.end(b); });
  return new Promise(res => srv.listen(0, '127.0.0.1', () => res(srv)));
}
async function open(o) {
  o = o || {}; const { chromium } = require('playwright'), srv = await serve(), port = srv.address().port;
  const browser = await chromium.launch({ args: o.gpu ? [] : [] }), ctx = await browser.newContext({ viewport: { width: o.w || 1366, height: o.h || 768 }, deviceScaleFactor: o.dpr || 1 }), pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  if (o.slow) { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: o.slow }); }
  const t0 = Date.now(); await pg.goto('http://127.0.0.1:' + port + '/?focus=' + (o.focus ? 1 : 0) + '&reduce=' + (o.reduce ? 1 : 0));
  try { await pg.waitForFunction(() => window.__ready === 1, null, { timeout: 30000 }); } catch (e) { console.log('not ready; errors:', errs.slice(0, 5)); await browser.close(); srv.close(); throw e; } const readyMs = Date.now() - t0;
  const f = pg.frames().find(x => /midbar-dash/.test(x.url()));
  return { browser, pg, f, errs, readyMs, close: async () => { await browser.close(); srv.close(); } };
}
/* steer toward the right lane until the next gate is crossed (a strong reader) or toward a wrong one (miss=true) */
async function playGates(f, n, miss) { for (let i = 0; i < 1200; i++) { const s = await f.evaluate(m => { const R = MD_GAME.run(); if (!R) return { done: 1 }; const w = MD_GAME.laneOfRight(); if (w != null) { const want = m ? (w === 1 ? 0 : w + 1) : w; if (R.target !== want) MD_GAME.steer(Math.sign(want - R.target)); } return { n: R.n, scr: MD_GAME.S.screen }; }, miss);
  if (s.done || s.n >= n) return s; await new Promise(r => setTimeout(r, 30)); } }
/* a tour of every screen (used for docs/screens/midbar-dash/ and the pull request) */
async function tour(H, OUT, pre) { const { pg, f } = H, P = pre || '', shot = async n => { await pg.waitForTimeout(200); await pg.screenshot({ path: path.join(OUT, P + n + '.jpg'), quality: 80 }); console.log('  ' + P + n); };
  const scr = () => f.evaluate(() => MD_GAME.S.screen);
  await pg.waitForTimeout(1500); await shot('title');
  await f.evaluate(() => { MD_GAME.S.p.pl = 1; });
  await f.evaluate(() => document.querySelector('[data-md="start"]').click()); await pg.waitForTimeout(900);
  if (await scr() === 'story') { await shot('story'); await f.evaluate(() => document.querySelector('[data-md="story"]').click()); await pg.waitForTimeout(900); }
  if (await scr() === 'meet') { await shot('meet'); await f.evaluate(() => MD_GAME.meetNext()); await f.evaluate(() => MD_GAME.meetNext()); await pg.waitForTimeout(300);
    /* trace half of it by hand so the gold trail and sparkles show */
    const c = await f.evaluate(() => { const r = document.getElementById('trace').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }), fb = await pg.$('iframe'), ob = await fb.boundingBox();
    await pg.mouse.move(ob.x + c[0] + c[2] * 0.3, ob.y + c[1] + c[3] * 0.25); await pg.mouse.down(); for (let k = 0; k <= 16; k++) await pg.mouse.move(ob.x + c[0] + c[2] * (0.3 + k * 0.025), ob.y + c[1] + c[3] * (0.25 + k * 0.03));
    await shot('meet-trace'); await pg.mouse.up();
    for (let i = 0; i < 30 && await scr() === 'meet'; i++) { await f.evaluate(() => { MD_GAME.traceFill(); MD_GAME.meetNext(); }); await pg.waitForTimeout(80); } }
  const waitGate = async (zmax) => { for (let i = 0; i < 400; i++) { const z = await f.evaluate(() => { const R = MD_GAME.run(); const g = R && R.gates[0]; return g && !g.crossed ? g.rows[0].z : 99; }); if (z < zmax) return; await pg.waitForTimeout(25); } };
  await waitGate(31); await pg.waitForTimeout(120); await shot('gate-rising'); await waitGate(12); await shot('gate');
  await playGates(f, 1); await pg.waitForTimeout(60); await shot('gate-open');
  for (let k = 0; k < 8; k++) { await waitGate(12); const gl = await f.evaluate(() => { const R = MD_GAME.run(); return !R || !R.gates[0] || R.gates[0].glow || R.gates[0].G.magnet; }); const n0 = await f.evaluate(() => MD_GAME.run() ? MD_GAME.run().n : 0);
    if (!gl) { await playGates(f, n0 + 1, true); await pg.waitForTimeout(120); await shot('miss-crumble'); await pg.waitForTimeout(900); await shot('miss-howto'); break; } await playGates(f, n0 + 1); }
  /* play on as a strong reader until the run's own Gold Rush, then to the end */
  let gr = 0, gg = 0;
  for (let k = 0; k < 4000; k++) { const st = await f.evaluate(() => { const R = MD_GAME.run(); if (!R) return { done: 1 }; const w = MD_GAME.laneOfRight(); if (w != null && R.target !== w) MD_GAME.steer(Math.sign(w - R.target));
      const g = R.gates[0]; return { gold: R.phase === MD_GAME.T.gold, cele: !!(MD_GAME.app() && R.phase === MD_GAME.T.gold && !g), z: g && !g.crossed ? g.rows[0].z : 99, end: R.ended }; });
    if (st.done || st.end) break;
    if (st.gold && !gr) { gr = 1; await pg.waitForTimeout(380); await shot('gold-rush'); }
    if (st.gold && gr && !gg && st.z < 11) { gg = 1; await shot('gold-run'); }
    await pg.waitForTimeout(30); }
  await pg.waitForTimeout(3500); await shot('end');
  /* the Gold Rush comes at the end of a run once he knows some of the sounds: play again (as the same boy) to see it */
  if (!gr) { await f.evaluate(() => { const b = document.querySelector('[data-md="again"]'); if (b) b.click(); }); await pg.waitForTimeout(800); if (await scr() === 'story') { await f.evaluate(() => document.querySelector('[data-md="story"]').click()); await pg.waitForTimeout(800); }
    for (let i = 0; i < 30 && await scr() === 'meet'; i++) { await f.evaluate(() => { MD_GAME.traceFill(); MD_GAME.meetNext(); }); await pg.waitForTimeout(80); }
    for (let k = 0; k < 6000 && !gg; k++) { const st = await f.evaluate(() => { const R = MD_GAME.run(); if (!R) return { done: 1 }; const w = MD_GAME.laneOfRight(); if (w != null && R.target !== w) MD_GAME.steer(Math.sign(w - R.target));
        const g = R.gates[0]; return { gold: R.phase === MD_GAME.T.gold, z: g && !g.crossed ? g.rows[0].z : 99 }; });
      if (st.done) break; if (st.gold && !gr) { gr = 1; await f.evaluate(() => MD_GAME.fast(1)); await pg.waitForTimeout(380); await shot('gold-rush'); }
      if (st.gold && !gg && st.z < 11) { gg = 1; await shot('gold-run'); } await pg.waitForTimeout(25); }
    await f.evaluate(() => MD_GAME.fast(5)); await playGates(f, 999); await pg.waitForTimeout(3500); await shot('end-2'); }
  await f.evaluate(() => { const b = document.querySelector('[data-md="map"]'); if (b) b.click(); }); await pg.waitForTimeout(1500); await shot('map');
}
module.exports = { open, serve, playGates, tour };
if (require.main === module) (async () => {
  const A = process.argv.slice(2), OUT = A[0] || '.', opt = k => { const i = A.indexOf('--' + k); return i < 0 ? null : (A[i + 1] && !A[i + 1].startsWith('--') ? A[i + 1] : true); };
  fs.mkdirSync(OUT, { recursive: true });
  const H = await open({ w: +(opt('w') || 1366), h: +(opt('h') || 768), focus: !!opt('focus'), reduce: !!opt('reduce'), slow: +(opt('slow') || 0) }), { pg, f } = H;
  console.log('ready in ' + H.readyMs + ' ms');
  const shot = async n => { await pg.waitForTimeout(250); await pg.screenshot({ path: path.join(OUT, n + '.jpg'), quality: 82 }); };
  await pg.waitForTimeout(1500); await shot('title');
  if (opt('tour')) { const pre = opt('pre'); await tour(H, OUT, typeof pre === 'string' ? pre : ''); }
  if (opt('fps')) { await f.evaluate(lv => { MD_GAME.S.p.pl = 1; if (lv) MD_GAME.start(lv); else document.querySelector('[data-md="start"]').click(); }, opt('level') || '');
    await pg.waitForTimeout(600); if (await f.evaluate(() => MD_GAME.S.screen === 'story')) { await shot('story'); await f.evaluate(() => document.querySelector('[data-md="story"]').click()); await pg.waitForTimeout(800); }
    for (let i = 0; i < 40 && await f.evaluate(() => MD_GAME.S.screen === 'meet'); i++) { await f.evaluate(() => { MD_GAME.traceFill(); MD_GAME.meetNext(); }); await pg.waitForTimeout(80); }
    await pg.waitForTimeout(1500); const fps = await f.evaluate(() => new Promise(res => { let n = 0, t0 = performance.now(); const k = () => { n++; if (performance.now() - t0 < 6000) requestAnimationFrame(k); else res({ fps: Math.round(n / ((performance.now() - t0) / 1000)), r: MD_GAME.S.renderer, mem: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null }); }; requestAnimationFrame(k); }));
    console.log('running: ' + JSON.stringify(fps)); await shot('fps-run'); }
  if (H.errs.length) console.log('errors:', H.errs.slice(0, 5)); await H.close();
})();
