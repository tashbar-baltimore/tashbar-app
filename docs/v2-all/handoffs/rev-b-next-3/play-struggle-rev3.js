// Royal Journey (2.0, lane A): play three made-up readers at 1366x768 and 390x844, keyboard and touch; microphone denied and
// unplugged with Chromium's synthetic test device (nothing is recorded). Run: node kriah-site/public/royal/tests/play-royal.js [shots dir]
// Each run starts from an empty device. Prints time and taps to the first real read and to the first right read.
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const PUB = path.join(__dirname, '..', '..'), PICS = path.join(PUB, '..', '..', 'art', 'pics'), SHOTS = process.argv[2] || null;
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const BUNDLE = process.env.BUNDLE || null;   // test the private bundle (tests/bundle.js) instead of the source folder
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = BUNDLE && u.startsWith('/royal/') ? path.join(BUNDLE, u.slice(7) || 'index.html') : u.startsWith('/art/') ? path.join(PICS, path.basename(u)) : path.join(PUB, u.endsWith('/') ? u + 'index.html' : u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':types[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) fails++; };
const out = [];
async function ctxFor(b, phone, opts){ const ctx = await b.newContext(Object.assign({viewport:phone ? {width:390, height:844} : {width:1366, height:768}, hasTouch:phone}, opts || {}));
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.addInitScript(() => { window.__said = []; const fake = {speak:u => window.__said.push(u.text), cancel:() => {}, getVoices:() => [], speaking:false};   // capture what the machine voice would say (never plays sound)
    try{ Object.defineProperty(window, 'speechSynthesis', {value:fake, configurable:true}); }catch(e){} window.SpeechSynthesisUtterance = function(t){ this.text = t; }; });
  await p.addInitScript(() => { addEventListener('pointerdown', e => { if(e.isTrusted) sessionStorage.setItem('taps', +(sessionStorage.getItem('taps') || 0) + 1); }, true);
    addEventListener('keydown', e => { if(e.isTrusted && !/INPUT/.test((e.target||{}).tagName||'')) sessionStorage.setItem('taps', +(sessionStorage.getItem('taps') || 0) + 1); }, true); });
  return {ctx, p}; }
const taps = p => p.evaluate(() => +(sessionStorage.getItem('taps') || 0));
async function shot(p, name){ if(SHOTS){ await p.waitForTimeout(500); await p.screenshot({path:path.join(SHOTS, name + '.png')}); } }
async function act(p, how, sel){ if(how === 'touch') await p.tap(sel); else if(how === 'keys'){ await p.focus(sel); await p.keyboard.press('Enter'); } else await p.click(sel); }
async function scoreIt(p, how, right){ await p.waitForSelector('.rj-strip.on', {timeout:8000}); if(how === 'keys') await p.keyboard.press(right ? 'r' : 'n'); else await act(p, how, right ? '.rj-ok' : '.rj-no'); await p.waitForTimeout(120); }
const step = p => p.evaluate(() => (window.RoyalJourney.step() || {}).t || null);

/* LANE C cold play of the road run with royal/run (bare): idle, his keys, one move per press, help, Not yet, reload, grown-up panel */
async function roadProbe(p, how, tag){
  const W = () => p.evaluate(() => { const w = document.querySelector('.rj-walker'), r = window.RoyalJourney.run, R = window.RoyalJourney.reader();
    return {x:w ? Math.round(parseFloat(w.style.left) || 0) : null, bare:!!(w && w.classList.contains('rj-rrun')), alive:!!(r && r.alive), st:r ? r.stats() : null, ev:R.events.length, last:R.events.slice(-6).map(e => [e.attemptId, e.mode, e.verifiedBy, e.result, !!e.aidUsed, e.itemId, e.skillId])}; });
  await p.waitForTimeout(900); let a = await W();
  ok(a.bare && a.alive && a.st && a.st.presses === 0, `${tag} road: lane C run is the one movement path (bare, on Shmuli), nothing counted yet`);
  await p.waitForTimeout(3000); await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('x');
  const sc = await p.$('.rj-scene'); if(sc){ const bb = await sc.boundingBox(); await p.mouse.click(bb.x + bb.width * .15, bb.y + bb.height * .6); } await p.waitForTimeout(500);
  let b = await W(); ok(b.x === a.x && b.ev === a.ev && b.st.presses === 0, `${tag} road: 3 s idle, his keys and a tap on the scene: Shmuli stays (x ${a.x} -> ${b.x}), no event`);
  await scoreIt(p, how, true); await p.waitForTimeout(900); let c = await W(); const ids = new Set(c.last.slice(-(c.ev - b.ev)).map(x => x[0]));
  const re = await p.evaluate(n => { const R = window.RoyalJourney.reader(); return R.events.slice(-n).map(e => window.RoyalJourney.run.advance(e)); }, c.ev - b.ev); await p.waitForTimeout(600); const c2 = await W();
  ok(c.st.presses === 1 && c.st.rights === 1 && c.x > b.x && ids.size === 1 && re.every(x => x === false) && c2.x === c.x && c2.st.presses === 1 && c2.st.dup === c.ev - b.ev, `${tag} road: one Right = ${c.ev - b.ev} skill event(s), one attemptId, one step (x ${b.x} -> ${c.x}); all ${c.ev - b.ev} sent again: none moves (x ${c2.x}, ${c2.st.dup} dup)`);
  await scoreIt(p, how, false); await p.waitForTimeout(700); let d = await W();
  await p.waitForSelector('.rj-strip.on'); await scoreIt(p, how, true); await p.waitForTimeout(900); let e = await W();
  ok(d.x === c.x && e.x === c.x && d.st.notyet === 1 && e.st.aided === 1 && e.st.rights === 1 && e.last[e.last.length - 1][4] === true, `${tag} road: Not yet, then read together (help): Shmuli does not move (x ${c.x}, ${d.x}, ${e.x}); help counted as help, never his own step`);
  /* reload in the middle of the road: same place at once, nothing sent again */
  await p.reload(); await p.waitForSelector('.rj-go'); await act(p, how, '.rj-go'); await p.waitForTimeout(300); let f = await W();
  ok(f.alive && Math.abs(f.x - e.x) <= 2 && f.ev === e.ev && f.st.rights === 1 && f.st.aided === 1 && f.st.presses === e.st.presses, `${tag} road: reload -> CONTINUE: Shmuli at the same place at once (x ${e.x} -> ${f.x}), no event sent again, the same counts`);
  /* grown-up panel: the run pauses, closes back */
  await act(p, how === 'keys' ? 'mouse' : how, '.rj-grown'); await p.waitForSelector('.rj-panel'); await p.waitForTimeout(300); await p.keyboard.press('Escape'); await p.waitForTimeout(300); let g = await W();
  ok(g.alive && g.x === f.x && g.ev === f.ev, `${tag} road: grown-up panel open and closed: nothing moved or counted`); }
async function strip(p){ return p.evaluate(() => { const a = document.querySelector('.rj-ok').getBoundingClientRect(), b = document.querySelector('.rj-no').getBoundingClientRect(); return [a.x, a.y, a.width, a.height, b.x, b.y].map(Math.round).join(','); }); }
/* RIGHT TO LEFT (Dot 14:10 UTC): a gate of letters he names. Read the letters' ACTUAL places on screen from right to left, turn them into names
   (KriahCourse.NAME) and compare with the names the grown-up strip asks for, in order. (A row drawn right to left from data in the wrong order
   still looks "right to left", so only this comparison catches it.) */
async function gateOrder(p){ return p.evaluate(() => { const e = document.querySelector('.rj-gatesign .rj-heb'), C = window.KriahCourse; if(!e || !C || !C.NAME) return null;
  const tn = [...e.childNodes].find(n => n.nodeType === 3); if(!tn) return null; const t = tn.textContent;
  const at = [...t].map((ch, i) => ({ch, i})).filter(x => /[\u05D0-\u05EA]/.test(x.ch)); if(at.length < 2) return null;
  const vis = at.map(x => { const r = document.createRange(); r.setStart(tn, x.i); r.setEnd(tn, x.i + 1); const b = r.getBoundingClientRect(); const g = t.slice(x.i, x.i + 2).replace(/[^\u05D0-\u05EA\u05BC]/g, '');
    return {x: b.left + b.width / 2, name: C.NAME[g] || C.NAME[g[0]] || g}; }).sort((a, b) => b.x - a.x).map(v => v.name);
  const strip = ((document.querySelector('.rj-strip b') || {}).textContent || '').split(/,\s*/).map(s => s.trim()).filter(Boolean);
  if(strip.length !== vis.length) return null;
  return {ok: vis.every((n, k) => n === strip[k]), seen: vis.join(', '), want: strip.join(', ')}; }); }
async function onScreen(p){ return p.evaluate(() => [...document.querySelectorAll('.rj-on .rj-heb, .rj-sign, .rj-gatesign, .rj-ok, .rj-no, .rj-go')].filter(e => e.offsetParent).every(e => { const r = e.getBoundingClientRect(); return r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1; })); }

// play the chapter from wherever it is; misses: set of step kinds to answer Not yet once
async function playChapter(p, how, tag, o){ o = o || {}; const seen = {}, positions = new Set(); let missed = false, missedFly = false, firstRight = null;
  for(let n = 0; n < 60; n++){ const t = await step(p); if(!t) break;
    if(o.stopAt && t === o.stopAt && !seen[t]){ return {stopped:t}; }
    seen[t] = (seen[t] || 0) + 1; if(seen[t] === 1) await shot(p, tag + '-' + t);
    if(t === 'fly' && await p.$('.rj-flight')){ // lane C's Royal Flight (royal/flight/): steer the ring with arrows + Space, or tap the shield
      const tapSel = async sel => { const e = await p.$(sel); if(!e) return false; if(how === 'touch'){ const bb = await e.boundingBox(); await p.touchscreen.tap(bb.x + bb.width/2, bb.y + bb.height/2); } else if(how === 'keys') await p.keyboard.press('Enter'); else await e.click({force:true}); return true; };
      let flown = 0, shotA = false;
      for(let k = 0; k < 120; k++){ const st = await p.evaluate(() => { const f = window.RoyalJourney.flight; if(!f) return null; const s = f.state, it = f.items[s.gate];
          return {ph:s.phase, gate:s.gate, of:s.of, p:s.p, k:it ? [...document.querySelectorAll('.rf-sign')].findIndex(d => d.dataset.letter === it.answer) : -1, sum:!!document.querySelector('.rf-card.in .rf-sum'), card:!!document.querySelector('.rf-card.in .rf-go')}; });
        if(!st){ await p.waitForTimeout(200); continue; }
        if(st.sum){ await shot(p, tag + '-fly-end'); await tapSel('.rf-card.in .rf-go'); break; }
        if(st.card){ if(!seen.flyrepair){ seen.flyrepair = 1; await shot(p, tag + '-fly-repair'); } await tapSel('.rf-card.in .rf-go'); await p.waitForTimeout(300); continue; }
        if(st.ph !== 'fly' || st.k < 0){ await p.waitForTimeout(200); continue; }
        if(!shotA && st.p > .5){ shotA = true; await shot(p, tag + '-fly-arches'); }
        const want = (o.flyMiss && !missedFly) ? (st.k + 1) % 2 : st.k; if(want !== st.k) missedFly = true;
        if(how === 'keys'){ for(let pass = 0; pass < 2; pass++){ if(pass) await p.waitForFunction(() => { const f = window.RoyalJourney.flight; return !f || f.state.p > .6 || f.state.phase !== 'fly'; }, null, {timeout:6000}).catch(() => {}); for(let i = 0; i < 60; i++){ const d = await p.evaluate(k => { const s = document.querySelectorAll('.rf-sign')[k]; if(!s) return null; const a = s.getBoundingClientRect(), r = document.querySelector('.rf-ring').getBoundingClientRect();
              return {dx:(a.left + a.width/2) - (r.left + r.width/2), dy:(a.top + a.height/2) - (r.top + r.height/2), near:s.classList.contains('near')}; }, want);
            if(!d) break; if(d.near && Math.abs(d.dx) < 30 && Math.abs(d.dy) < 30) break; const ks = []; if(d.dx > 20) ks.push('ArrowRight'); if(d.dx < -20) ks.push('ArrowLeft'); if(d.dy > 20) ks.push('ArrowDown'); if(d.dy < -20) ks.push('ArrowUp');
            if(!ks.length) break; for(const x of ks) await p.keyboard.down(x); await p.waitForTimeout(90); for(const x of ks) await p.keyboard.up(x); } }
          await p.keyboard.press('Space'); }
        else { const e = await p.$('.rf-sign[data-k="' + want + '"]'); if(e){ if(how === 'touch'){ const bb = await e.boundingBox(); await p.touchscreen.tap(bb.x + bb.width/2, bb.y + bb.height/2); } else await p.dispatchEvent('.rf-sign[data-k="' + want + '"]', 'pointerdown'); } }
        flown++; await p.waitForFunction(g => { const f = window.RoyalJourney.flight; return !f || f.state.gate !== g || f.state.phase !== 'fly' || !!document.querySelector('.rf-card.in'); }, st.gate, {timeout:8000}).catch(async () => { if(process.env.DEBUG) console.log('flight wait', JSON.stringify(await p.evaluate(() => { const s = window.RoyalJourney.flight.state; return {ph:s.phase, gate:s.gate, p:s.p, rx:s.rx, ry:s.ry, tx:s.tx, commit:s.commit, spots:s.spots}; }))); }); }
      await p.waitForTimeout(400); continue; }
    if(t === 'run'){ if(await p.$('.rj-runsay .rj-go')){ await act(p, how, '.rj-go'); await p.waitForTimeout(300); continue; }   // the road run (after the lamp): each Right is a step to the gate
      if(!(await p.$('.rj-strip.on'))){ await p.waitForTimeout(300); continue; }
      if(!o.ranSeen){ o.ranSeen = 1; const v = await p.evaluate(() => { const W = innerWidth, H = innerHeight, bx = s => { const e = document.querySelector(s); return e ? e.getBoundingClientRect() : null; }, inV = b => b && b.left >= -1 && b.top >= -1 && b.right <= W + 1 && b.bottom <= H + 1 && b.width > 0;
          const hb = bx('.rj-runon .rj-heb'), wk = bx('.rj-walker i'), gt = bx('.rj-bg img.on'), ok = bx('.rj-ok'), no = bx('.rj-no'), top = bx('.rj-top'), over = (a, b) => a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
          const why = ['sign', 'walker', 'right', 'notyet'].filter((n, j) => !inV([hb, wk, ok, no][j])).concat(gt && /-closed/.test(document.querySelector('.rj-bg img.on').src) ? [] : ['gate']).concat(over(hb, wk) ? ['sign/walker'] : [], over(hb, top) ? ['sign/goal'] : [], over(wk, ok) ? ['walker/right'] : []);
          return {why:why.join(' '), inv:[hb, wk, ok, no].every(inV) && !!gt && /-closed/.test(document.querySelector('.rj-bg img.on').src), clash:over(hb, wk) || over(hb, top) || over(wk, ok), fs:hb ? parseFloat(getComputedStyle(document.querySelector('.rj-runon .rj-heb')).fontSize) : 0}; });
        ok(v.inv && !v.clash && v.fs >= 40, `${tag} run: the sign (${Math.round(v.fs)}px), Shmuli in front of the closed gate, Right / Not yet all on screen, nothing on top of the sign${v.why ? ' (' + v.why + ')' : ''}`); if(SHOTS) await p.screenshot({path:path.join(SHOTS, tag + '-run.png')}); }
      if(!o.rcProbe){ o.rcProbe = 1; await roadProbe(p, how, tag); continue; }
      await scoreIt(p, how, true); await p.waitForTimeout(150); continue; }
    if(['open', 'fly'].includes(t)){ await p.waitForSelector('.rj-go', {timeout:8000}).catch(()=>{}); if(await p.$('.rj-go')) await act(p, how, '.rj-go'); else await p.waitForTimeout(400); continue; }
    if(t === 'pick'){ const ans = await p.evaluate(() => { const q = document.querySelector('.rj-line b'); return q ? q.textContent : ''; });
      // the grown-up asks "Which one is X?": tap the right sign (once, the wrong one first, to see the hint)
      const right = await p.evaluate(() => { const s = window.RoyalJourney.reader().ch.steps[window.RoyalJourney.reader().ch.k], its = s.its.filter(Boolean); return its[(s.n || 0) % its.length].answer; });
      if(o.pickMiss && !missed){ missed = true; const wrong = await p.$(`.rj-sign:not([data-o="${right}"])`); if(wrong){ await (how === 'touch' ? wrong.tap() : wrong.click()); await p.waitForTimeout(2200); continue; } }
      await act(p, how, `.rj-sign[data-o="${right}"]`); await p.waitForTimeout(800); continue; }
    if(['teach', 'together', 'read', 'row', 'repair', 'gate'].includes(t)){ positions.add(await strip(p)); ok(await onScreen(p), `${tag} ${t}: Hebrew, signs and buttons all on screen`); if(t === 'gate'){ const g = await gateOrder(p); if(g) ok(g.ok, `${tag} gate: the letters from right to left are the names the grown-up reads (screen ${g.seen}; strip ${g.want})`); }
      await p.waitForTimeout(450);   // after the scene's fade-in
      const cover = await p.evaluate(() => { const g = document.querySelector('.rj-guide:not([hidden]) p'); if(!g) return []; const b = g.getBoundingClientRect();
        return [...document.querySelectorAll('.rj-on, .rj-say, .rj-peg, .rj-track, .rj-blend')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.left < b.right - 2 && r.right > b.left + 2 && r.top < b.bottom - 2 && r.bottom > b.top + 2; }).map(e => e.className); });
      ok(!cover.length, `${tag} ${t}: the guide's bubble covers nothing he reads${cover.length ? ' (covers ' + cover.join(', ') + ')' : ''}`);
      let miss = o.missRead && (t === 'read' || t === 'row') && (seen.missDone || 0) < (o.missTwice ? 2 : 1); if(miss) seen.missDone = (seen.missDone || 0) + 1;
      if(o.allMiss && (t === 'read' || t === 'row')) miss = true;
      if(o.gapMiss && t === 'read' && seen.gateMissed && await p.evaluate(() => { const c = window.RoyalJourney.reader().ch; return !!(c.steps[c.k] && c.steps[c.k].easy); })) { miss = true; seen.gapMissed = (seen.gapMissed || 0) + 1; }   // REV-B-NEXT-3: he misses the gap reads too   // REV-B-NEXT-2: a struggling reader: every read alone is Not yet
      if(o.gateMiss && t === 'gate' && (seen.gateMissed || 0) < o.gateMiss){ miss = true; seen.gateMissed = (seen.gateMissed || 0) + 1; }
      await scoreIt(p, how, !miss); if((t === 'read' || t === 'row') && !miss && firstRight === null) firstRight = Date.now(); await p.waitForTimeout(t === 'gate' ? 1900 : 650); continue; }
    if(t === 'end'){ await shot(p, tag + '-end'); break; }
    await p.waitForTimeout(300); }
  return {seen, positions:[...positions], firstRight}; }

(async () => { await new Promise(r => srv.listen(0, r)); const url = 'http://localhost:' + srv.address().port + '/royal/index.html';
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required']});
  if(SHOTS) fs.mkdirSync(SHOTS, {recursive:true});
  // REV-B-NEXT MUST-1: three gate misses: after the 2nd, back to the teaching, then the gate again (still last); after the 3rd the lamp waits and the chapter ends on an easy success
  { const {ctx, p} = await ctxFor(b, false); await p.goto(url); await p.evaluate(() => window.RoyalJourney.reset()); await p.click('.rj-go'); await p.fill('#rjname', 'Struggle'); await p.click('.rj-go');
    let n = 0; while(!(await p.$('.rj-banner .rj-big')) && n < 16){ await p.waitForSelector('.rj-on .rj-heb, .rj-signs .rj-sign:not([disabled]), .rj-banner .rj-big', {timeout:8000}); if(await p.$('.rj-banner .rj-big')) break;
      if(await p.$('.rj-signs .rj-sign:not([disabled])')){ await p.click('.rj-signs .rj-sign'); n++; await p.waitForTimeout(700); continue; } await scoreIt(p, 'mouse', !!process.env.PLACE_RIGHT); n++; await p.waitForTimeout(150); }
    await act(p, 'mouse', '.rj-go'); const res = await playChapter(p, 'mouse', '1366-struggle', Object.assign({gateMiss:3, allMiss:true}, process.env.SOPTS ? JSON.parse(process.env.SOPTS) : {}));
    const g = await p.evaluate(() => { const c = window.RoyalJourney.reader().ch, st = c.steps, gi = st.map((x, i) => x && x.t === 'gate' ? i : -1).filter(i => i >= 0), lastGate = gi[gi.length - 1];
      const after2 = st.slice(gi[1] - 3 < 0 ? 0 : gi[0] + 1, gi[2] || st.length).some(x => x && x.t === 'teach' && x.back), easy = st.slice(lastGate + 1).filter(x => x && x.t === 'read' && x.easy);
      const ev = window.RoyalJourney.reader().events, lastRead = ev.filter(e => e.mode === 'read').slice(-1)[0];
      const said = [...document.querySelectorAll('.rj-guide p')].map(x => x.textContent).join(' | '); return {gap1: st.slice(gi[0] + 1, gi[1] != null ? gi[1] : st.length).map(x => x && (x.t + (x.easy ? ':easy' : '') + (x.it && x.it.show ? ' ' + x.it.show : ''))), said, steps: st.slice(lastGate).map(x => x && (x.t + (x.easy ? ':easy' : '') + (x.it && x.it.show ? ' ' + x.it.show : ''))), unaidedRight: ev.filter(e => e.mode === 'read' && e.result === 'right' && !e.aidUsed).length, reads: ev.filter(e => e.mode === 'read').map(e => e.result + (e.aidUsed ? '+aid' : '')).join(','), gates:gi.length, after2, easy:easy.length, passed:c.passed, last:lastRead ? lastRead.result + ' ' + lastRead.itemId : null}; });
    console.log("SEEN " + JSON.stringify(res.seen)); console.log(JSON.stringify(g)); ok(g.gates === 3 && g.after2 && g.passed === false && g.easy >= 1 && /^right/.test(g.last || ''), `1366 STRUGGLING (every read alone Not yet) + three gate misses: teaching again after the 2nd, the gate 3 times, the lamp waits, and he ends on an easy success read (${JSON.stringify(g)})`);
    await shot(p, '1366-struggle-end'); await ctx.close(); }

  // REV-B-NEXT MUST-1: three gate misses: after the 2nd, back to the teaching, then the gate again (still last); after the 3rd the lamp waits and the chapter ends on an easy success
  { const {ctx, p} = await ctxFor(b, true); await p.goto(url); await p.evaluate(() => window.RoyalJourney.reset()); await p.click('.rj-go'); await p.fill('#rjname', 'Struggle390'); await p.click('.rj-go');
    let n = 0; while(!(await p.$('.rj-banner .rj-big')) && n < 16){ await p.waitForSelector('.rj-on .rj-heb, .rj-signs .rj-sign:not([disabled]), .rj-banner .rj-big', {timeout:8000}); if(await p.$('.rj-banner .rj-big')) break;
      if(await p.$('.rj-signs .rj-sign:not([disabled])')){ await p.click('.rj-signs .rj-sign'); n++; await p.waitForTimeout(700); continue; } await scoreIt(p, 'mouse', !!process.env.PLACE_RIGHT); n++; await p.waitForTimeout(150); }
    await act(p, 'mouse', '.rj-go'); const res = await playChapter(p, 'touch', '390-struggle', Object.assign({gateMiss:3, allMiss:true}, process.env.SOPTS ? JSON.parse(process.env.SOPTS) : {}));
    const g = await p.evaluate(() => { const c = window.RoyalJourney.reader().ch, st = c.steps, gi = st.map((x, i) => x && x.t === 'gate' ? i : -1).filter(i => i >= 0), lastGate = gi[gi.length - 1];
      const after2 = st.slice(gi[1] - 3 < 0 ? 0 : gi[0] + 1, gi[2] || st.length).some(x => x && x.t === 'teach' && x.back), easy = st.slice(lastGate + 1).filter(x => x && x.t === 'read' && x.easy);
      const ev = window.RoyalJourney.reader().events, lastRead = ev.filter(e => e.mode === 'read').slice(-1)[0];
      const said = [...document.querySelectorAll('.rj-guide p')].map(x => x.textContent).join(' | '); return {gap1: st.slice(gi[0] + 1, gi[1] != null ? gi[1] : st.length).map(x => x && (x.t + (x.easy ? ':easy' : '') + (x.it && x.it.show ? ' ' + x.it.show : ''))), said, steps: st.slice(lastGate).map(x => x && (x.t + (x.easy ? ':easy' : '') + (x.it && x.it.show ? ' ' + x.it.show : ''))), unaidedRight: ev.filter(e => e.mode === 'read' && e.result === 'right' && !e.aidUsed).length, reads: ev.filter(e => e.mode === 'read').map(e => e.result + (e.aidUsed ? '+aid' : '')).join(','), gates:gi.length, after2, easy:easy.length, passed:c.passed, last:lastRead ? lastRead.result + ' ' + lastRead.itemId : null}; });
    console.log("SEEN " + JSON.stringify(res.seen)); console.log(JSON.stringify(g)); ok(g.gates === 3 && g.after2 && g.passed === false && g.easy >= 1 && /^right/.test(g.last || ''), `390 STRUGGLING (every read alone Not yet) + three gate misses: teaching again after the 2nd, the gate 3 times, the lamp waits, and he ends on an easy success read (${JSON.stringify(g)})`);
    await shot(p, '390-struggle-end'); await ctx.close(); }

  console.log(fails ? fails + ' FAIL' : 'all ok'); await b.close(); srv.close(); process.exit(fails ? 1 : 0); })();
