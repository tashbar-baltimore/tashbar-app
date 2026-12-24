// Lane C look at the Royal Flight inside A's combined Royal Journey: A's own play-royal readers (new and older, keys and real touch,
// 1366x768 and 390x844) are played; this watches each page from outside and
//   - photographs every flight screen (each sign far and close, a repair card, the gate opening, the end card) into a folder,
//   - measures overlap of A's own top bar, guide, "For grown-ups" button and any other A control with the flight's goal line and scrolls,
//   - once per run opens A's "For grown-ups" panel with a real click or a real touch tap: the flight must stand still (no approach, no attempt
//     from a tap or key on a scroll) and go on after the panel is closed.
// Emulation only (headless Chromium, made-up readers); nothing is recorded or sent.
// Run: node kriah-site/tests/flight-look-combined.js <checkout of the combined candidate> <shots folder>
const path = require('path'), fs = require('fs'), pw = require('playwright');
const ROOT = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3] || 'flight-look'); fs.mkdirSync(OUT, {recursive:true});
const A = path.join(ROOT, 'kriah-site', 'public', 'royal', 'tests', 'play-royal.js');
let fails = 0, runs = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + 'C-look ' + m); if(!c) fails++; };
const sample = p => p.evaluate(() => { const f = window.RoyalJourney && window.RoyalJourney.flight, rf = document.querySelector('.rf');
  if(!f || !rf || !rf.isConnected) return null; const s = f.state, R = e => { const r = e.getBoundingClientRect(); return {l:r.left, t:r.top, r:r.right, b:r.bottom}; };
  const vis = e => { if(!e.getClientRects().length) return false; for(let x = e; x && x !== document.body; x = x.parentElement){ const cs = getComputedStyle(x); if(cs.visibility === 'hidden' || +cs.opacity < .05) return false; } return true; };
  const mine = [document.querySelector('.rf-goal')].concat([...document.querySelectorAll('.rf-sign')]).filter(vis).map(e => Object.assign(R(e), {n:e.className.split(' ')[0]}));
  const theirs = [...document.querySelectorAll('.rj-top, .rj-guide img, .rj-guide p, .rj-grown, .rj-scene button, header button, body > button')].filter(e => !rf.contains(e) && vis(e)).map(e => Object.assign(R(e), {n:e.className.split(' ')[0] || e.tagName}));
  /* every frame of the fly-through (it lasts .6 s, between two samples): the zoomed scroll against A's bar and buttons */
  if(!window.__cxOn){ window.__cxOn = 1; window.__cxHits = window.__cxHits || []; const mon = () => { try { const g = window.RoyalJourney && window.RoyalJourney.flight, q = document.querySelector('.rf');
      if(g && q && q.isConnected && g.state.phase === 'cross'){ const d = document.querySelectorAll('.rf-sign')[g.state.crossK]; if(d && vis(d)){ const a = R(d);
        [...document.querySelectorAll('.rj-top, .rj-guide img, .rj-guide p, .rj-grown, .rj-scene button, header button, body > button')].filter(e => !q.contains(e) && vis(e)).forEach(e => { const b = R(e), w = Math.min(a.r, b.r) - Math.max(a.l, b.l), h = Math.min(a.b, b.b) - Math.max(a.t, b.t);
          if(w > 1 && h > 1 && window.__cxHits.length < 20) window.__cxHits.push('fly-through x ' + (e.className.split(' ')[0] || e.tagName) + ' ' + Math.round(w) + 'x' + Math.round(h)); }); } } } catch(e){} requestAnimationFrame(mon); }; requestAnimationFrame(mon); }
  const hits = (window.__cxHits || []).slice(); mine.forEach(a => theirs.forEach(b => { const w = Math.min(a.r, b.r) - Math.max(a.l, b.l), h = Math.min(a.b, b.b) - Math.max(a.t, b.t); if(w > 1 && h > 1) hits.push(a.n + ' x ' + b.n + ' ' + Math.round(w) + 'x' + Math.round(h)); }));
  const card = document.querySelector('.rf-card.in'); return {ph:s.phase, gate:s.gate, of:s.of, p:s.p, retry:!!s.retry, card:card ? (card.querySelector('.rf-sum') ? 'end' : 'repair') : '', arrive:rf.classList.contains('rf-arrive'),
    hits, land:rf.dataset.land, n:document.querySelectorAll('.rf-sign').length, panel:!!document.querySelector('.rj-panel'), W:innerWidth}; });
async function pauseProbe(p, touch, tag){
  const btn = await p.$('.rj-grown'); if(!btn || !(await btn.isVisible())) return ok(false, tag + ': no "For grown-ups" button to pause with');
  const bb = await btn.boundingBox(); if(touch) await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); else await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
  await p.waitForSelector('.rj-panel', {timeout:3000}).catch(() => {});
  const a = await p.evaluate(() => ({g:window.RoyalJourney.flight.state.gate, p:window.RoyalJourney.flight.state.p, n:(window.RoyalJourney.reader() || {}).events.length})); await p.screenshot({path:path.join(OUT, tag + '-pause.png')});
  await p.keyboard.press('ArrowLeft'); await p.keyboard.press('d'); await p.waitForTimeout(1200);   // not Space or Enter: those press the panel's focused Back button (A's own, correct)
  const b = await p.evaluate(() => ({p:window.RoyalJourney.flight.state.p, n:(window.RoyalJourney.reader() || {}).events.length, panel:!!document.querySelector('.rj-panel')}));
  await p.keyboard.press('Escape'); await p.waitForTimeout(250); if(await p.$('.rj-panel')){ const c = await p.$('.rj-panel button'); if(c) await c.click(); }
  await p.waitForTimeout(900); const c = await p.evaluate(() => ({g:window.RoyalJourney.flight.state.gate, p:window.RoyalJourney.flight.state.p, panel:!!document.querySelector('.rj-panel')}));
  ok(b.panel && Math.abs(b.p - a.p) < 1e-6 && b.n === a.n && !c.panel && (c.p > b.p || c.p >= 1 || c.g > a.g), `${tag}: "For grown-ups" opened by a real ${touch ? 'touch tap' : 'click'} pauses the flight (approach ${a.p.toFixed(3)} -> ${b.p.toFixed(3)} in 1.2 s, arrow keys counted no attempt), closed it goes on (sign ${a.g + 1} -> ${c.g + 1}, approach ${c.p.toFixed(3)})`); }
function watchPage(p, co){
  const touch = !!(co && co.hasTouch), vp = co && co.viewport ? co.viewport.width : 0, tag0 = vp + (touch ? '-touch' : '-keys') + '-r' + (++runs);
  const seen = new Set(), hits = new Set(); let flights = 0, shots = 0, last = null, probed = false, busy = false, lands = new Set(), maxN = 0, done = false;
  const tick = async () => { if(done || busy || p.isClosed()) return; busy = true;
    try { const s = await sample(p); if(!s){ last = null; return; } if(s !== null && last === null) flights++; last = s; lands.add(s.land); maxN = Math.max(maxN, s.n); s.hits.forEach(h => hits.add(h));
      const k = s.card ? 'card-' + s.card + '-' + s.gate : s.arrive ? 'gate' : s.ph === 'fly' ? (s.p >= .95 ? 'close' : s.p > .25 ? 'far' : '') + '-' + s.gate + (s.retry ? 'r' : '') : '';
      const key = flights + ':' + k; if(k && !/^-/.test(k) && !seen.has(key) && shots < 40){ seen.add(key); shots++; await p.screenshot({path:path.join(OUT, `${tag0}-f${flights}-${k}-${s.land}.png`)}); }
      if(!probed && s.ph === 'fly' && s.gate === 1 && s.p > .15 && s.p < .4 && !s.panel){ probed = true; await pauseProbe(p, touch, tag0); } }
    catch(e){} finally { busy = false; } };
  const iv = setInterval(tick, 120);
  return () => { done = true; clearInterval(iv); if(!flights) return;
    ok(!hits.size, `${tag0}: ${flights} flight(s) (${[...lands].join(', ')}, up to ${maxN} scrolls), ${shots} screens saved; A's bar, guide and buttons never touch the flight's goal line or scrolls${hits.size ? ': ' + [...hits].slice(0, 6).join('; ') : ''}`);
    if(!probed) console.log(`note C-look ${tag0}: no second sign to pause on`); }; }
const launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async o => { const b = await launch(o), nc = b.newContext.bind(b);
  b.newContext = async co => { const ctx = await nc(co); const np = ctx.newPage.bind(ctx), ends = [];
    ctx.newPage = async () => { const p = await np(); ends.push(watchPage(p, co)); return p; };
    const cl = ctx.close.bind(ctx); ctx.close = async () => { ends.forEach(f => f()); return cl(); }; return ctx; };
  return b; };
const exit = process.exit; process.exit = c => { console.log(fails ? `C-look: ${fails} FAIL` : 'C-look: all ok'); exit(c || (fails ? 1 : 0)); };
process.argv.splice(2, 2);
require(A);
