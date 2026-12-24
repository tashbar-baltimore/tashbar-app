// ROYAL RUN (Lane C, royal/run/): the moving world for A's reading mission, checked with a made-up reader at 1366x768 and 390x844.
// It moves only for a grown-up's verified read, once per press (attemptId); flight taps, help, other events and waiting move nothing;
// lifecycle: reload (history), pause, hidden page, leave (destroy), finish, second mount; fast reads are each shown at once;
// it records and awards nothing (the page keeps its own list only to compare). Emulation only: no hardware, no voice, nothing saved or sent.
// Run: node kriah-site/tests/run-check.js [art pics folder] [screenshot folder]
const {chromium} = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const PUB = process.env.PUB || path.join(__dirname, '..', 'public'), PICS = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'art', 'pics')), SHOTS = process.argv[3];
const T = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.webp':'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/art/') ? path.join(PICS, u.slice(5)) : path.join(PUB, u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':T[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) fails++; };
(async () => { await new Promise(r => srv.listen(0, r)); const base = 'http://localhost:' + srv.address().port + '/royal/run/index.html'; const b = await chromium.launch();
  for(const vp of [{width:1366, height:768}, {width:390, height:844}]) for(const land of ['fortress', 'tower2']) {
    const tag = vp.width + ' ' + land, p = await b.newPage({viewport:vp}), errs = [], bad = []; p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if(r.status() >= 400) bad.push(r.url().split('/').pop()); });
    await p.goto(base + '?land=' + land + '&goal=8'); await p.waitForFunction(() => window.__run); await p.waitForTimeout(900);
    const imgs = await p.evaluate(() => [...document.querySelectorAll('.rr img')].map(i => i.complete && i.naturalWidth > 0));
    ok(imgs.length === 11 && imgs.every(Boolean) && !bad.length, `${tag}: pictures from the library: ${imgs.filter(Boolean).length} of ${imgs.length} (8 plates, door frame and leaves)${bad.length ? ' missing ' + bad.join(',') : ''}`);
    const S = () => p.evaluate(() => ({...__run.stats(), pos:__run.state.pos, shown:__run.state.shown, gold:document.querySelectorAll('.rr-row i.gold').length}));
    await p.waitForTimeout(4000); let s = await S(); ok(s.presses === 0 && s.pos === 0 && s.filled === 0, `${tag}: 4 s with nothing: nothing moves (presses ${s.presses}, filled ${s.filled})`);
    /* not a grown-up's verified read: a flight tap, an unverified read, a missing verifier, a bad result, nothing, a read with no attemptId; and his keys and a tap */
    const ign = await p.evaluate(() => [{mode:'recognize', verifiedBy:'none', result:'right', attemptId:'att-t1'}, {mode:'read', verifiedBy:'none', result:'right', attemptId:'att-t2'}, {mode:'read', result:'right', attemptId:'att-t3'}, {mode:'read', verifiedBy:'adult', result:'maybe', attemptId:'att-t4'}, null, {mode:'read', verifiedBy:'adult', result:'right'}].map(e => __run.advance(e)));
    await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await p.mouse.click(vp.width / 2, vp.height / 3);
    s = await S(); ok(ign.every(x => x === false) && s.pos === 0 && s.filled === 0 && s.ignored === 6, `${tag}: a flight tap, unverified reads, a read with no attemptId, his keys and a tap on the world move nothing (${s.ignored} ignored, filled ${s.filled})`);
    /* a fluent reader: 5 presses 150 ms apart, each writing 3 skill events (L+N+B) with one attemptId: 5 moves, never 15 */
    await p.evaluate(() => { window.__trace = []; const f = () => { __trace.push(__run.state.shown); if(__trace.length < 400) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    for(let i = 0; i < 5; i++){ await p.keyboard.press('r'); await p.waitForTimeout(150); }
    const t5 = Date.now(); await p.waitForFunction(() => Math.abs(__run.state.shown - 5) < .02, null, {timeout:3000}); const lag = Date.now() - t5 + 150;
    const back = await p.evaluate(() => __trace.some((x, i) => i && x < __trace[i - 1] - 1e-6)); s = await S();
    ok(s.presses === 5 && s.rights === 5 && s.dup === 10 && s.filled === 5 && s.gold === 5 && !back && lag < 700, `${tag}: 5 quick presses, 3 skill events each (one attemptId): 5 moves (${s.dup} same-press events shown once), 5 gold plates, the world reaches them ${lag} ms after the last and never goes back`);
    if(SHOTS) await p.screenshot({path:path.join(SHOTS, `run-${vp.width}-${land}-5.png`)});
    let n0 = s; await p.keyboard.press('n'); await p.waitForTimeout(400); s = await S();
    ok(s.notyet === 1 && s.filled === n0.filled && s.pos === n0.pos, `${tag}: Not yet: nothing added, the world stops and sways (filled ${s.filled}, at ${s.pos})`);
    n0 = s; await p.keyboard.press('h'); const help = await p.evaluate(() => document.querySelector('.rr').classList.contains('rr-help')); await p.waitForTimeout(300); s = await S();
    if(SHOTS) await p.screenshot({path:path.join(SHOTS, `run-${vp.width}-${land}-help.png`)});
    ok(s.aided === 1 && s.pos === n0.pos && s.filled === n0.filled && s.gold === s.rights && s.pos === s.filled && help, `${tag}: read together (help): a blue thank-you glow, no step and no plate; gold plates = world steps = his own reads (${s.gold} = ${s.pos} = ${s.rights})`);
    const lay = await p.evaluate(() => { const R = e => e.getBoundingClientRect(), pl = [...document.querySelectorAll('.rr-row i')].map(R), h = R(document.querySelector('.rr'));
      const over = pl.some((a, i) => pl.some((c, j) => j > i && Math.min(a.right, c.right) - Math.max(a.left, c.left) > 1 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 1));
      return {in:pl.every(a => a.left >= h.left - 1 && a.right <= h.right + 1 && a.bottom <= h.bottom + 1), over, w:Math.round(pl[0].width), text:document.querySelector('.rr').innerText.trim()}; });
    ok(lay.in && !lay.over && lay.w >= 30 && !lay.text, `${tag}: the plates are on screen, apart, ${lay.w} px wide; no words or letters drawn by the run`);
    /* reload: A's saved events come back as history: the same place at once, no new movement, a saved press sent again moves nothing */
    await p.reload(); await p.waitForFunction(() => window.__run); await p.waitForTimeout(60);
    s = await S(); const again = await p.evaluate(() => __run.advance(__events[0]));
    ok(s.presses === 7 && s.filled === 5 && s.pos === 5 && s.shown === 5 && s.gold === 5 && again === false && !(await p.evaluate(() => __goals.length)), `${tag}: reload: back at the same place at once (at ${s.shown}, ${s.filled} plates, no new move); a saved press sent again moves nothing`);
    /* pause (grown-up panel): the goal press is taken, but onGoal waits for resume, then comes once */
    await p.keyboard.press('r'); await p.keyboard.press('r'); await p.evaluate(() => __run.pause()); await p.keyboard.press('r'); await p.waitForTimeout(1500);
    const paused = await p.evaluate(() => ({g:__goals.length, done:__run.stats().done}));
    await p.evaluate(() => __run.resume()); await p.waitForTimeout(1400); await p.keyboard.press('r'); await p.waitForTimeout(300);
    const open = await p.evaluate(() => ({open:document.querySelector('.rr').classList.contains('rr-open'), goals:__goals.map(g => g.reason), door:(() => { const r = document.querySelector('.rr-door').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; })()}));
    ok(paused.done && paused.g === 0 && open.open && open.goals.join() === 'goal' && open.door, `${tag}: 8th own read opens the land's door (on screen); paused, it waits; resumed, it tells A once (${open.goals.join()}); a read after it moves nothing`);
    if(SHOTS) await p.screenshot({path:path.join(SHOTS, `run-${vp.width}-${land}-door.png`)});
    await p.reload(); await p.waitForFunction(() => window.__run); await p.waitForTimeout(1500);
    const re = await p.evaluate(() => ({g:__goals.length, open:document.querySelector('.rr').classList.contains('rr-open'), done:__run.stats().done}));
    ok(re.g === 0 && re.open && re.done, `${tag}: reload after the goal: the door is open, no second onGoal`);
    const rec = await p.evaluate(() => ({ls:Object.keys(localStorage), ss:Object.keys(sessionStorage)}));
    ok(!rec.ls.length && rec.ss.join() === 'rr-test-events' && !errs.length, `${tag}: run.js saves nothing (only the test page's own made-up list: ${rec.ss.join()}); no page errors ${errs.slice(0, 2).join(' / ')}`);
    await p.close(); }
  { /* lifecycle: leave right at the goal, a hidden page, finish() with help, a second mount */
    const p = await b.newPage({viewport:{width:1366, height:768}}), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(base + '?goal=3'); await p.waitForFunction(() => window.__run); await p.evaluate(() => sessionStorage.clear());
    await p.evaluate(() => { __adult(true); __adult(true); __adult(true); __run.destroy(); });
    await p.waitForTimeout(1500); let x = await p.evaluate(() => ({g:__goals.length, alive:__run.alive, adv:__run.advance({mode:'read', verifiedBy:'adult', result:'right', attemptId:'att-late'}), html:document.getElementById('h').innerHTML, cls:document.getElementById('h').className}));
    ok(x.g === 0 && !x.alive && x.adv === false && !x.html && !x.cls, `leave at the goal (destroy within the same moment): no stale onGoal after 1.5 s, later reads ignored, the host is empty`);
    await p.evaluate(() => { sessionStorage.clear(); __events.length = 0; __goals.length = 0; __mount(); Object.defineProperty(document, 'hidden', {configurable:true, get:() => true}); document.dispatchEvent(new Event('visibilitychange')); __adult(true); __adult(true); __adult(true); });
    await p.waitForTimeout(1500); const hid = await p.evaluate(() => __goals.length);
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', {configurable:true, get:() => false}); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(1300);
    ok(hid === 0 && (await p.evaluate(() => __goals.length)) === 1, `hidden page at the goal: onGoal waits while hidden, then comes once when he is back`);
    await p.evaluate(() => { sessionStorage.clear(); __events.length = 0; __goals.length = 0; __mount(); __adult(true); __adult(true, true); __adult(true, true); __run.finish(); __run.finish(); });
    await p.waitForTimeout(1300); x = await p.evaluate(() => ({s:__run.stats(), g:__goals.map(g => g.reason + ':' + g.rights + '/' + g.aided + '/' + g.filled), gold:document.querySelectorAll('.rr-row i.gold').length}));
    ok(x.s.reason === 'end' && x.s.filled === 1 && x.gold === 1 && x.g.join() === 'end:1/2/1', `finish() after 1 own read and 2 read together: the door opens kindly ('end'), once; 1 gold plate, help never counted as his own (${x.g.join()})`);
    x = await p.evaluate(() => { const old = __run, h = document.getElementById('h'); __mount(); return {oldAlive:old.alive, one:h.querySelectorAll('canvas').length, same:h.__royalRun === __run}; });
    ok(!x.oldAlive && x.one === 1 && x.same && !errs.length, `a second mount on the same place stops the first: one world, one loop; no page errors ${errs.join(' / ')}`);
    await p.close(); }
  { /* bare mode (A's road): nothing drawn, move(f) eases Shmuli; same gate, ids and lifecycle */
    const p = await b.newPage({viewport:{width:1366, height:768}}), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(base + '?goal=3'); await p.waitForFunction(() => window.__run);
    const x = await p.evaluate(async () => { __run.destroy(); const w = document.createElement('div'); document.body.appendChild(w); const fs = [], goals = [], T = ms => new Promise(r => setTimeout(r, ms));
      const ev = (id, ok, aid) => ({mode:'read', verifiedBy:'adult', result:ok ? 'right' : 'notyet', aidUsed:!!aid, attemptId:id});
      const r = RoyalRun.mount(w, {goal:3, history:[ev('a1', true), ev('a1', true)], move:f => fs.push(f), onGoal:s => goals.push(s.reason)});
      await T(300); const f0 = fs[fs.length - 1], n0 = fs.length; await T(1500); const idle = fs.length === n0;
      r.advance({mode:'recognize', verifiedBy:'none', result:'right', attemptId:'t'}); r.advance(ev('a2', true, true)); r.advance(ev('a3', false)); await T(600); const f1 = fs[fs.length - 1];
      r.advance(ev('a4', true)); r.advance(ev('a4', true)); await T(700); const f2 = fs[fs.length - 1];
      r.advance(ev('a5', true)); r.destroy(); await T(1500);
      return {f0, idle, f1, f2, goals, html:w.innerHTML, cls:w.className, st:r.stats()}; });
    ok(Math.abs(x.f0 - 1 / 3) < .01 && x.idle && Math.abs(x.f1 - 1 / 3) < .01 && Math.abs(x.f2 - 2 / 3) < .02 && !x.goals.length && !x.html && !x.cls && x.st.dup === 2 && x.st.aided === 1 && !errs.length,
      `bare (A's road): history puts him at once (${x.f0.toFixed(2)}), idle calls nothing, a flight tap, help and Not yet do not move him (${x.f1.toFixed(2)}), one press twice = one step (${x.f2.toFixed(2)}), leave at the goal = no onGoal, nothing drawn`);
    await p.close(); }
  { const p = await b.newPage({viewport:{width:390, height:844}, reducedMotion:'reduce'}); await p.goto(base + '?goal=4'); await p.waitForFunction(() => window.__run); await p.waitForTimeout(500);
    await p.evaluate(() => sessionStorage.clear()); await p.keyboard.press('r'); await p.waitForTimeout(250); const s = await p.evaluate(() => ({calm:document.querySelector('.rr').classList.contains('rr-calm'), shown:__run.state.shown}));
    ok(s.calm && Math.abs(s.shown - 1) < .05, `reduced motion: calm, the step is shown at once (${s.shown.toFixed(2)}), no sparks or sway`); await p.close(); }
  await b.close(); srv.close(); console.log(fails ? fails + ' FAIL' : 'all ok'); process.exit(fails ? 1 : 0); })();
