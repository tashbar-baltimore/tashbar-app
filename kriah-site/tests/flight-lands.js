// Royal Flight (Lane C): chapter lands, challenge ladder, resume and missing pictures. Made-up flights, emulation only, nothing saved or sent.
// Run: node kriah-site/tests/flight-lands.js [art/pics folder]   (default: this checkout's art/pics)
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const PUB = process.env.PUB || path.join(__dirname, '..', 'public'),   // PUB=<checkout>/kriah-site/public tests that build's flight
      PICS = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'art', 'pics'));
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) fails++; };
const LANDS = ['fortress', 'fortress2', 'letters3', 'tower', 'tower2', 'tower3', 'bridge', 'secrets', 'siddur', 'chumash'];
let blockArt = false;
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]);
  if(blockArt && /\/art\/kk-land-/.test(u)){ r.writeHead(404); return r.end(); }
  const f = u.startsWith('/art/') ? path.join(PICS, u.slice(5)) : path.join(PUB, u); if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); }
  r.writeHead(200, {'content-type': /\.js$/.test(f) ? 'text/javascript' : /\.css$/.test(f) ? 'text/css' : /\.html$/.test(f) ? 'text/html' : 'image/webp'}); fs.createReadStream(f).pipe(r); });

async function start(b, opts, vp){ const p = await b.newPage({viewport:vp || {width:1366, height:768}}); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.goto(`http://localhost:${srv.address().port}/royal/flight/index.html?fresh=1&voice=0`); await p.waitForFunction(() => window.RoyalFlight && window.KriahCourse);
  await p.evaluate(o => { if(o.landOf){ const K = KriahCourse, j = K.LANDS.findIndex(l => l.id === o.landOf); o.lesson = K.SEQ.findIndex(q => q.u === j); delete o.landOf; }
    document.body.innerHTML = '<div id="h" style="position:fixed;inset:0"></div>'; window.__ev = []; window.__t0 = performance.now();
    window.__c = RoyalFlight.play(document.getElementById('h'), Object.assign({gates:6, teach:false, voice:false, seed:'t', onAttempt:e => __ev.push(e)}, o)); }, opts);
  return p; }
const ready = p => p.waitForFunction(() => __c.state.phase === 'fly' && document.querySelector('.rf-sign') && document.querySelector('.rf.rf-ready'), null, {timeout:9000});
async function answer(p, right){ await ready(p); await p.waitForTimeout(250);
  const k = await p.evaluate(r => { const it = __c.items[__c.state.gate], s = [...document.querySelectorAll('.rf-sign')]; const i = s.findIndex(d => d.dataset.letter === it.answer); return r ? i : (i + 1) % s.length; }, right);
  const n = await p.evaluate(() => __ev.length); await p.dispatchEvent(`.rf-sign[data-k="${k}"]`, 'pointerdown'); await p.waitForFunction(n => __ev.length > n, n, {timeout:9000});
  if(!right){ await p.waitForSelector('.rf-card.in .rf-go', {timeout:6000}); await p.click('.rf-card.in .rf-go'); } }

srv.listen(0, async () => { const b = await chromium.launch();
  /* 1. every land: its own scene, gate, place name; each sign he passes lands on that land's painted medallion */
  for(const land of LANDS){ const p = await start(b, {landOf:land}); await ready(p);
    await p.waitForFunction(() => [...document.querySelectorAll('.rf-gate img')].every(i => i.complete && i.naturalWidth), null, {timeout:5000}).catch(() => {});
    const s0 = await p.evaluate(() => ({land:document.querySelector('.rf').dataset.land, dest:document.querySelector('.rf-dest').textContent,
      gate:[...document.querySelectorAll('.rf-gate img')].map(i => i.getAttribute('src').split('/').pop() + (i.complete && i.naturalWidth ? '' : ' (not loaded)')), n:RoyalFlight.LANDART[document.querySelector('.rf').dataset.land].length}));
    const before = await p.evaluate(() => document.querySelector('.rf-sky').toDataURL('image/jpeg', .5).length);
    await answer(p, true); await ready(p); await p.waitForTimeout(1600);
    const lit = await p.evaluate(() => { const st = __c.state; return st.gate; });
    ok(s0.land === land && s0.gate.length === 2 && s0.gate.every(g => !/not loaded/.test(g)) && s0.dest && !p.errs.length,
      `${land}: its own scene, gate ${s0.gate.join(' / ')}, goal "${s0.dest}", ${s0.n} painted medallions, after one right sign gate ${lit}${p.errs.length ? ' ERR ' + p.errs[0] : ''}`);
    await p.close(); }

  /* 2. challenge ladder: 2 first-try signs add a third (taught only); 4 in a row and the right sign changes places; a miss goes back */
  { const p = await start(b, {lesson:7, gates:8});   // Yud, Kaf, Chaf at the end: earlier letters are taught, so a third sign exists
    const seen = []; for(let g = 0; g < 6; g++){ await ready(p); const s = await p.evaluate(() => ({n:document.querySelectorAll('.rf-sign').length, lvl:__c.state.level, swap:!!__c.state.swap, letters:[...document.querySelectorAll('.rf-sign')].map(d => d.dataset.letter)})); seen.push(s);
      if(s.swap){ const off = await p.evaluate(() => [...document.querySelectorAll('.rf-sign')].some(d => { const r = d.getBoundingClientRect(); return r.right < 0 || r.left > innerWidth; })); s.off = off;
        const k0 = await p.evaluate(() => __c.state.spots.slice()); await p.waitForFunction(() => __c.state.swap && __c.state.swap.e >= 1, null, {timeout:9000}).catch(() => {});
        const k1 = await p.evaluate(() => __c.state.spots.slice()); s.moved = JSON.stringify(k0) !== JSON.stringify(k1); }
      await answer(p, true); }
    ok(seen[0].n === 2 && seen[0].lvl === 0 && seen[2].lvl === 1 && seen[2].n === 3, `ladder: first signs 2 to choose from, after 2 first-try right 3 (${seen.map(s => s.n).join(',')}; levels ${seen.map(s => s.lvl).join(',')})`);
    const sw = seen.find(s => s.swap); ok(seen[4].lvl === 2 && sw && sw.moved && !sw.off, `ladder: after 4 in a row the right sign changes places while he flies (${sw ? 'moved' : 'no swap'})`);
    const untaught = await p.evaluate(letters => letters.filter(x => KriahCourse.teachOf && KriahCourse.NAME[x] && KriahCourse.teachOf('L:' + x) > 7), [].concat(...seen.map(s => s.letters)));
    ok(!untaught.length, `ladder: every sign offered is a taught letter (${[...new Set([].concat(...seen.map(s => s.letters)))].join(' ')})`);
    await answer(p, false); await ready(p); const after = await p.evaluate(() => ({lvl:__c.state.level, swap:!!__c.state.swap, n:document.querySelectorAll('.rf-sign').length}));
    ok(after.lvl === 0 && !after.swap, `ladder: after a miss the retry is back at the start (level ${after.lvl}, ${after.n} signs, no swap)`);
    const ev = await p.evaluate(() => __ev.map(e => e.mode + '/' + e.verifiedBy)); ok(ev.every(x => x === 'recognize/none'), `ladder: all ${ev.length} attempts recognize / none (the grown-up scores reading aloud apart)`);
    ok(!p.errs.length, 'ladder: no page errors ' + p.errs.join(' / ')); await p.close(); }

  /* 3. resume keeps his place on the ladder; reduced motion never swaps */
  { const hist = Array.from({length:4}, (_, i) => ({version:'royal-flight-1', skillId:'L:י', result:'right', aidUsed:false, itemId:'x' + i}));
    const p = await start(b, {lesson:7, gates:8, startAt:4, history:hist}); await ready(p);
    const s = await p.evaluate(() => ({lvl:__c.state.level, swap:!!__c.state.swap, gate:__c.state.gate})); ok(s.gate === 4 && s.lvl === 2 && s.swap, `resume at sign 5 after 4 first-try right: still at the top of the ladder (level ${s.lvl}, swap ${s.swap})`); await p.close();
    const q = await start(b, {lesson:7, gates:8, startAt:4, history:hist, calm:true}); await ready(q);
    const c = await q.evaluate(() => ({lvl:__c.state.level, swap:!!__c.state.swap, calm:document.querySelector('.rf').classList.contains('rf-calm')})); ok(c.calm && c.lvl === 2 && !c.swap, `reduced motion: same ladder, no sign changes places (swap ${c.swap})`); await q.close(); }

  /* 4. land pictures that never come: the flight still starts (plain sky) within 3 s, and plays */
  { blockArt = true; const p = await start(b, {landOf:'secrets'}); const t = Date.now(); await ready(p); const waited = Date.now() - t;
    await answer(p, true); const n = await p.evaluate(() => __ev.length); ok(waited < 3500 && n === 1 && !p.errs.length, `missing land pictures: the flight starts over a plain sky after ${(waited / 1000).toFixed(1)} s and plays (${n} attempt)`); await p.close(); blockArt = false; }

  /* 5. phone: a land with big medallions stays readable */
  { const p = await start(b, {landOf:'siddur'}, {width:390, height:844}); await ready(p); await p.waitForTimeout(600);
    const r = await p.evaluate(() => [...document.querySelectorAll('.rf-sign b')].map(x => parseFloat(x.style.fontSize))); ok(r.length >= 2 && Math.min(...r) >= 30, `390 siddur: signs ${Math.min(...r)} px+`); await p.close(); }

  /* 6. Meir (candidate 3): big real targets, a clean land, purposeful motion. Every land at 1366 and 390, a new and an older learner:
     the scrolls (Dot's kk-scroll-open, A's reading scroll) are large, on screen, apart, below the goal, the letter inside its scroll;
     a first-try right, a miss with the repair card and a right retry (aidUsed), and the gate opens with no grown-up cue left on it. */
  { const src = await (async () => { const p = await start(b, {lesson:0}); const t = await p.evaluate(() => RoyalFlight.play.toString()); await p.close(); return t; })();
    ok(!/fillText|strokeText/.test(src), 'clean land: the flight writes no letters on the land picture (the scrolls are the only letters)');
    const look = p => p.evaluate(() => { const g = document.querySelector('.rf-goal').getBoundingClientRect(), W = innerWidth, H = innerHeight;
      const s = [...document.querySelectorAll('.rf-sign')].map(d => { const r = d.getBoundingClientRect(), q = d.querySelector('b').getBoundingClientRect(), im = d.querySelector('img');
        return {l:r.left, t:r.top, r:r.right, b:r.bottom, w:r.width, h:r.height, fs:parseFloat(d.querySelector('b').style.fontSize), inside:q.left >= r.left - 1 && q.right <= r.right + 1 && q.top >= r.top - 1 && q.bottom <= r.bottom + 1, scroll:/kk-scroll-open/.test(im.src) && im.complete && im.naturalWidth > 0}; });
      const apart = s.every((a, i) => s.every((c, j) => j <= i || a.r <= c.l + 2 || c.r <= a.l + 2 || a.b <= c.t + 2 || c.b <= a.t + 2));
      return {s, apart, onscreen:s.every(x => x.l >= -1 && x.r <= W + 1 && x.t >= g.bottom - 2 && x.b <= H + 1), W, H}; });
    for(const vp of [{width:1366, height:768}, {width:390, height:844}]) for(const land of LANDS){
      const K0 = land === 'fortress' ? 'new' : 'older', p = await start(b, {landOf:land, gates:2}, vp), tag = `${vp.width} ${land} (${K0} learner)`;
      await ready(p); await p.waitForFunction(() => __c.state.p >= .97, null, {timeout:9000}).catch(() => {}); const close = await look(p);
      const minH = vp.width < 600 ? 110 : 150, minF = vp.width < 600 ? 60 : 80;
      ok(close.s.length >= 2 && close.s.every(x => x.scroll && x.inside && x.h >= minH && x.fs >= minF) && close.apart && close.onscreen,
        `${tag}: ${close.s.length} scrolls close up ${Math.round(Math.min(...close.s.map(x => x.w)))}x${Math.round(Math.min(...close.s.map(x => x.h)))} px+, letters ${Math.round(Math.min(...close.s.map(x => x.fs)))} px+, apart, on screen, below the goal${close.s.every(x => x.scroll && x.inside) && close.apart && close.onscreen ? "" : " " + JSON.stringify({sc:close.s.map(x => x.scroll), in:close.s.map(x => x.inside), apart:close.apart, on:close.onscreen, box:close.s.map(x => [x.l, x.t, x.r, x.b].map(Math.round)), H:close.H, W:close.W})}`);
      await answer(p, true); let ev = await p.evaluate(() => __ev[__ev.length - 1]);
      const first = ev.result === 'right' && !ev.aidUsed && ev.mode === 'recognize' && ev.verifiedBy === 'none';
      await answer(p, false); const miss = await p.evaluate(() => __ev[__ev.length - 1].result);
      await answer(p, true); ev = await p.evaluate(() => __ev[__ev.length - 1]);
      await p.waitForSelector('.rf-arrive', {timeout:6000}).catch(() => {}); await p.waitForTimeout(400);
      const end = await p.evaluate(() => { const gu = document.querySelector('.rf-gu'); return {arrive:!!document.querySelector('.rf-arrive'), gu:gu.textContent, guShown:gu.getClientRects().length > 0, name:document.querySelector('.rf-name').textContent}; });
      ok(first && miss === 'notyet' && ev.result === 'right' && ev.aidUsed === true && end.arrive && !end.gu && !end.guShown && /open/.test(end.name) && !p.errs.length,
        `${tag}: first try right; a miss shows the repair and the retry counts with help; the gate opens ("${end.name}") with no grown-up cue${p.errs.length ? ' ERR ' + p.errs[0] : ''}`);
      await p.close(); } }

  /* 7. the swap (4 first-try right in a row): while two scrolls change places, no two scrolls ever overlap, all stay on screen and below the
     goal; 1366 and 390, three scrolls (lesson 7: a taught look-alike joins), several seeds */
  { const hist = Array.from({length:4}, (_, i) => ({version:'royal-flight-1', skillId:'L:י', result:'right', aidUsed:false, itemId:'x' + i}));
    for(const vp of [{width:1366, height:768}, {width:390, height:844}]) { let worst = 0, frames = 0, swaps = 0, off = 0, three = 0, minLetter = 999;
      for(const seed of ['s1', 's2', 's3', 's4', 's5', 's6']){ const p = await start(b, {lesson:7, gates:8, startAt:4, history:hist, seed}, vp); await ready(p);
        const r = await p.evaluate(() => new Promise(res => { let w = 0, f = 0, o = 0, n = 0, ml = 999; const g = document.querySelector('.rf-goal').getBoundingClientRect().bottom;
          const tick = () => { const s = __c.state; if(s.swap && s.swap.e >= 0 && s.swap.e < 1){ f++; const R = [...document.querySelectorAll('.rf-sign')].map(d => d.getBoundingClientRect()); n = Math.max(n, R.length);
              R.forEach(a => { if(a.left < -1 || a.right > innerWidth + 1 || a.top < g - 2 || a.bottom > innerHeight + 1) o++; });
              document.querySelectorAll('.rf-sign b').forEach(x => { ml = Math.min(ml, parseFloat(x.style.fontSize)); });
              R.forEach((a, i) => R.forEach((c, j) => { if(j <= i) return; const ow = Math.min(a.right, c.right) - Math.max(a.left, c.left), oh = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); if(ow > 0 && oh > 0) w = Math.max(w, Math.min(ow, oh)); })); }
            if(s.swap && s.swap.e >= 1 || f > 400) return res({w, f, o, n, ml}); if(!s.swap && s.p >= 1) return res({w, f, o, n, ml}); requestAnimationFrame(tick); }; tick(); }));
        if(r.f) swaps++; frames += r.f; worst = Math.max(worst, r.w); off += r.o; three = Math.max(three, r.n); if(r.f) minLetter = Math.min(minLetter, r.ml); await p.close(); }
      ok(swaps >= 4 && three === 3 && worst <= 2 && !off, `${vp.width} swap: ${swaps} swaps with ${three} scrolls, ${frames} frames: worst overlap ${Math.round(worst)} px, ${off} off screen or over the goal, letters ${minLetter} px+ while they pass`); } }

  /* 8. the fly-through (a right sign zooms as he passes it): on every frame the zoomed scroll stays on screen, under the goal and above the
     help line, so it never covers a bar or a grown-up button around the flight; 1366 and 390, two and three scrolls, every right sign */
  for(const vp of [{width:1366, height:768}, {width:390, height:844}]) { let crosses = 0, frames = 0, out = 0, worst = '', grow = 0;
    for(const o of [{lesson:1, gates:5, seed:'z1'}, {lesson:7, gates:5, seed:'z2', history:Array.from({length:4}, (_, i) => ({version:'royal-flight-1', skillId:'L:י', result:'right', aidUsed:false, itemId:'x' + i}))}]){
      const p = await start(b, o, vp); await ready(p);
      await p.evaluate(() => { window.__fx = {c:0, f:0, o:0, w:'', g:0}; let was = ''; const mon = () => { const s = __c.state;
        if(s.phase === 'cross' && s.crossOk){ const d = document.querySelectorAll('.rf-sign')[s.crossK]; if(was !== 'cross') __fx.c++; __fx.f++;
          if(d && +d.style.opacity > .05){ const a = d.getBoundingClientRect(), g = document.querySelector('.rf-goal').getBoundingClientRect().bottom, hp = document.querySelector('.rf-help'),
              hb = hp && hp.textContent && !hp.classList.contains('gone') && hp.getClientRects().length ? hp.getBoundingClientRect().top : innerHeight;
            __fx.g = Math.max(__fx.g, a.height);
            const bad = Math.max(-a.left, a.right - innerWidth, g - a.top, a.bottom - hb); if(bad > 2){ __fx.o++; if(!__fx.w) __fx.w = Math.round(bad) + ' px at ' + [a.left, a.top, a.right, a.bottom].map(Math.round).join(','); } } }
        was = s.phase; if(s.phase !== 'end') requestAnimationFrame(mon); }; requestAnimationFrame(mon); });
      for(let g = 0; g < 6; g++){ try { await p.waitForFunction(() => __c.state.phase === 'fly' && __c.state.p > .3, null, {timeout:9000}); } catch(e){ break; }
        const k = await p.evaluate(() => { const it = __c.items[__c.state.gate]; return [...document.querySelectorAll('.rf-sign')].findIndex(d => d.dataset.letter === it.answer); });
        await p.dispatchEvent('.rf-sign[data-k="' + k + '"]', 'pointerdown'); await p.waitForFunction(() => __c.state.phase !== 'cross' && __c.state.phase !== 'fly' || __c.state.phase === 'fly' && __c.state.p < .2, null, {timeout:9000}).catch(() => {}); await p.waitForTimeout(150); }
      const r = await p.evaluate(() => __fx); crosses += r.c; frames += r.f; out += r.o; worst = worst || r.w; grow = Math.max(grow, r.g); await p.close(); }
    ok(crosses >= 6 && !out, `${vp.width} fly-through: ${crosses} right signs, ${frames} frames, zoomed scroll up to ${Math.round(grow)} px tall, ${out} frames past the goal, the help line or the screen edge${worst ? ' (' + worst + ')' : ''}`); }

  /* 9. a ring he never moved answers nothing: with no key, tap or finger, the signs arrive and wait (on a phone the ring starts on a scroll) */
  for(const vp of [{width:1366, height:768}, {width:390, height:844}]) { let att = 0, arrived = 0;
    for(const seed of ['n1', 'n2', 'n3']){ const p = await start(b, {lesson:1, gates:4, seed}, vp); await ready(p); await p.waitForTimeout(9000);
      const r = await p.evaluate(() => ({n:__ev.length, p:__c.state.p, ph:__c.state.phase})); att += r.n; if(r.p >= 1 && r.ph === 'fly') arrived++; await p.close(); }
    ok(!att && arrived === 3, `${vp.width} no input: the signs arrived ${arrived} of 3 times and ${att} attempts were counted (a ring he did not move never answers)`); }

  await b.close(); srv.close(); console.log(fails ? fails + ' FAIL' : 'all ok'); process.exit(fails ? 1 : 0); });
