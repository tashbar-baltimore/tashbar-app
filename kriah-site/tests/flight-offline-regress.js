// Lane C regression of the Royal Flight inside A's OFFLINE SINGLE-FILE bundle (made-up readers, emulation only, nothing recorded or sent).
// 1. builds A's bundle folder with A's own tests/bundle.js, puts in this branch's flight.js + flight.css, and inlines everything
//    (css, scripts, every picture as a data URL) into ONE index.html in a temp folder; the file is never committed or published
// 2. opens that file from disk with the network switched off (Playwright offline + every http(s) request refused), fresh storage
// 3. walks a made-up new reader to the flight and checks:
//    fresh offline launch (no errors, every picture drawn from the file), touch: tap vs swipe vs cancel on a sign,
//    keyboard after the grown-ups panel (flight paused while it is open, keys still steer and fly after Escape),
//    the target stays readable on screen through resizes (1366x768, 800x600, 390x844, 844x390) and with reduced motion
// Run: node kriah-site/tests/flight-offline-regress.js <checkout of claude/kriyah-2-royal-journey> [keep folder]
const fs = require('fs'), path = require('path'), os = require('os'), {execFileSync} = require('child_process'), {chromium} = require('playwright');
const AROOT = path.resolve(process.argv[2] || '.'), KEEP = process.argv[3] || null;
const FLIGHT = path.join(__dirname, '..', 'public', 'royal', 'flight');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) fails++; };

const MISSING = [];
function build(){
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rf-offline-')), B = path.join(dir, 'bundle'), OUT = path.join(dir, 'single');
  if(process.env.FROM) fs.cpSync(process.env.FROM, B, {recursive:true});   // a bundle folder already built (for example the private preview's)
  else execFileSync('node', [path.join(AROOT, 'kriah-site', 'public', 'royal', 'tests', 'bundle.js'), B], {stdio:'pipe'});   // this checkout's page, every loader file inlined
  /* this branch's flight.js and flight.css replace the bundle's copies (as the header says), wherever the bundle keeps them */
  let swapped = 0; const walk = d => fs.readdirSync(d, {withFileTypes:true}).forEach(e => { const f = path.join(d, e.name); if(e.isDirectory()) return walk(f);
    if(e.name === 'flight.js' || e.name === 'flight.css'){ fs.copyFileSync(path.join(FLIGHT, e.name), f); swapped++; } }); walk(B);
  if(swapped < 2) throw new Error('the bundle has no flight.js / flight.css to replace (' + swapped + ')');
  const read = f => fs.readFileSync(path.join(B, f), 'utf8'), js = t => t.replace(/<\/script/gi, '<\\/script');
  const art = {}; fs.readdirSync(path.join(B, 'art')).forEach(f => { art[f] = 'data:image/' + (/\.png$/.test(f) ? 'png' : 'webp') + ';base64,' + fs.readFileSync(path.join(B, 'art', f)).toString('base64'); });
  const shim = `(function(){ var M = ${JSON.stringify(art)};
  function fix(u){ if(typeof u !== 'string') return u; var m = u.match(/(?:^|\\/)art\\/([^\\/?#]+)$/); return m && M[m[1]] ? M[m[1]] : u; }
  var d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src'); Object.defineProperty(HTMLImageElement.prototype, 'src', {get:d.get, set:function(v){ d.set.call(this, fix(v)); }, configurable:true});
  var sa = Element.prototype.setAttribute; Element.prototype.setAttribute = function(n, v){ return sa.call(this, n, (n === 'src' && this.tagName === 'IMG') ? fix(v) : v); };
  new MutationObserver(function(ms){ ms.forEach(function(m){ [].forEach.call(m.addedNodes || [], function(n){ if(n.nodeType !== 1) return; (n.tagName === 'IMG' ? [n] : [].slice.call(n.querySelectorAll('img'))).forEach(function(i){ var s = i.getAttribute('src'), f = fix(s); if(f !== s) sa.call(i, 'src', f); }); }); }); }).observe(document.documentElement, {childList:true, subtree:true});
  })();`;
  let h = read('index.html');
  h = h.replace(/<link rel="preconnect"[^>]*>\s*/g, '').replace(/<link href="https:\/\/fonts[^>]*>\s*/g, '');
  h = h.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, f) => '<style>\n' + read(f) + '\n</style>');
  h = h.replace(/<script src="([^"]+)"><\/script>/g, (_, f) => '<script>\n' + js(read(f)) + '\n</script>');
  const before = h; h = h.replace(/<script>(?:(?!<\/script>)[\s\S])*?document\.write\((?:(?!<\/script>)[\s\S])*?<\/script>/, m => { const fl = (m.match(/\[([^\]]*)\]/) || ['',''])[1].match(/'[^']+'/g).map(x => x.slice(1, -1)); return fl.map(f => { if(!fs.existsSync(path.join(B, f))){ MISSING.push(f); return ''; } return '<script>\n' + js(read(f)) + '\n</script>'; }).join('\n'); });   // a file the page names but the bundle lacks is left out, as the page's own loader does (onerror), and reported
  if(h === before || /document\.write/.test(h.replace(/<script>\n[\s\S]*?\n<\/script>/g, ''))) throw new Error('the flight loader was not replaced: the single file would have no flight');
  h = h.replace(/<head>/, () => '<head>\n<script>' + js(shim) + '</script>');
  if(/src="(?!data:)[^"]+\.js"/.test(h) || /href="[^"]+\.css"/.test(h)) throw new Error('a file was not inlined');
  fs.mkdirSync(OUT); fs.writeFileSync(path.join(OUT, 'index.html'), h);
  if(KEEP){ fs.mkdirSync(KEEP, {recursive:true}); fs.copyFileSync(path.join(OUT, 'index.html'), path.join(KEEP, 'royal-offline.html')); }
  return {file:path.join(OUT, 'index.html'), kb:Math.round(h.length / 1024), files:fs.readdirSync(OUT)};
}

async function open(b, vp, touch, reduced){
  const ctx = await b.newContext({viewport:vp, hasTouch:!!touch, reducedMotion:reduced ? 'reduce' : 'no-preference', offline:true});
  const p = await ctx.newPage(), errs = [], nets = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if(m.type() === 'error' && !/net::ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await ctx.route(/^https?:/, r => { nets.push(r.request().url()); r.abort('internetdisconnected'); });
  await p.addInitScript(() => { window.SpeechSynthesisUtterance = function(t){ this.text = t; }; Object.defineProperty(window, 'speechSynthesis', {configurable:true, value:{speak(){}, cancel(){}, getVoices:() => []}}); });
  return {ctx, p, errs, nets};
}
const step = p => p.evaluate(() => (window.RoyalJourney.step() || {}).t || null);
const fl = p => p.evaluate(() => { const f = window.RoyalJourney.flight, rf = document.querySelector('.rf'); if(!f || !rf) return null; const s = f.state, it = f.items[s.gate];
  return {ph:s.phase, gate:s.gate, p:s.p, rx:s.rx, ry:s.ry, retry:s.retry, answer:it && it.answer, k:it ? [...document.querySelectorAll('.rf-sign')].findIndex(d => d.dataset.letter === it.answer) : -1}; });
const flyEvents = p => p.evaluate(() => (window.RoyalJourney.reader() || {events:[]}).events.filter(e => /^fly:/.test(e.itemId)).map(e => e.result + (e.aidUsed ? '+aid' : '')));

// a new made-up reader, grown-up listens (no microphone), says Not yet to the probe, then the chapter up to the flight
async function toFlight(p, how){
  await p.evaluate(() => window.RoyalJourney.reset()); await p.waitForSelector('.rj-go');
  await p.click('.rj-go'); await p.waitForSelector('#rjname'); await p.fill('#rjname', 'Testflight'); await p.click('.rj-go');
  await p.waitForSelector('.rp-teacher, .rj-adult, .rj-meter', {timeout:8000}); if(await p.$('.rp-teacher')){ await p.click('.rp-teacher'); }
  await p.waitForSelector('.rj-adult, .rj-meter', {timeout:8000}); if(await p.$('.rj-adult')) await p.click('.rj-adult'); else await p.click('.rj-go');
  /* placement as it is now (A cf5c86297): a reading scroll (the grown-up says Not yet) OR a look-alike pair he taps; a new reader is placed at the start */
  await p.waitForSelector('.rj-scroll .rj-heb, .rj-signs .rj-sign', {timeout:12000});
  for(let n = 0; n < 15 && !(await p.$('.rj-card .rj-big')); n++){
    await p.waitForSelector('.rj-on .rj-heb, .rj-signs .rj-sign:not([disabled]), .rj-card .rj-big', {timeout:8000}); if(await p.$('.rj-card .rj-big')) break;
    if(await p.$('.rj-signs .rj-sign:not([disabled])')){   // the pair: he taps the one the grown-up did NOT name (a new reader does not know it yet)
      const w = await p.evaluate(() => { const m = ((document.querySelector('.rj-line') || {}).textContent || '').match(/Which one is ([^?]+)\?/), N = (window.KriahCourse && window.KriahCourse.NAME) || {}, o = [...document.querySelectorAll('.rj-signs .rj-sign:not([disabled])')].map(b => b.dataset.o);
        const r = o.find(x => N[x] === (m && m[1].trim())) || o[0]; return o.find(x => x !== r) || o[0]; });
      await p.click(`.rj-signs .rj-sign[data-o="${w}"]`); await p.waitForTimeout(700); continue; }
    await p.waitForSelector('.rj-strip.on', {timeout:8000}); await p.keyboard.press('n'); await p.waitForTimeout(150); }
  await p.click('.rj-go');
  for(let n = 0; n < 60; n++){ const t = await step(p);
    if(t === 'fly' && await p.$('.rj-flight .rf-sign')) return true;
    if(['open', 'fly'].includes(t)){ if(await p.$('.rj-go')) await p.click('.rj-go'); else await p.waitForTimeout(300); continue; }
    if(t === 'pick'){ const right = await p.evaluate(() => { const r = window.RoyalJourney.reader(), s = r.ch.steps[r.ch.k], its = s.its.filter(Boolean); return its[(s.n || 0) % its.length].answer; });
      await p.click(`.rj-sign[data-o="${right}"]`); await p.waitForTimeout(800); continue; }
    if(['teach', 'together', 'read', 'repair', 'gate'].includes(t)){ await p.waitForSelector('.rj-strip.on', {timeout:8000}); await p.keyboard.press('r'); await p.waitForTimeout(t === 'gate' ? 1900 : 650); continue; }
    await p.waitForTimeout(300); }
  return false; }
const waitFly = async (p, ms) => { const end = Date.now() + (ms || 8000);   // past a repair card (Fly again) to the next sign
  while(Date.now() < end){ const r = await p.evaluate(() => { const f = window.RoyalJourney.flight; if(f && f.state.phase === 'fly' && document.querySelectorAll('.rf-sign').length) return 'fly'; const b = document.querySelector('.rf-card.in .rf-go'); if(b && f && f.state.phase === 'card'){ b.click(); return 'card'; } return 'wait'; });
    if(r === 'fly') return; await p.waitForTimeout(150); } throw new Error('flight not ready'); };
async function signCenter(p, k){ const bb = await (await p.$(`.rf-sign[data-k="${k}"]`)).boundingBox(); return {x:bb.x + bb.width / 2, y:bb.y + bb.height / 2}; }
async function readable(p, tag){   // goal and signs on screen and readable, target named in English for the grown-up
  const r = await p.evaluate(() => { const W = innerWidth, H = innerHeight, g = document.querySelector('.rf-goal'), n = g && g.querySelector('.rf-name'), gr = g && g.getBoundingClientRect(), nr = n && n.getBoundingClientRect();
    const signs = [...document.querySelectorAll('.rf-sign')].map(d => { const a = d.getBoundingClientRect(), b = d.querySelector('b'); return {l:a.left, t:a.top, r:a.right, btm:a.bottom, fs:parseFloat(b.style.fontSize || getComputedStyle(b).fontSize)}; });
    return {W, H, name:n ? n.textContent : '', nfs:n ? parseFloat(getComputedStyle(n).fontSize) : 0, g:gr && [gr.left, gr.top, gr.right, gr.bottom], n:nr && [nr.left, nr.top, nr.right, nr.bottom],
      vis:g ? getComputedStyle(g).visibility !== 'hidden' && getComputedStyle(g).display !== 'none' && +getComputedStyle(g).opacity > .5 : false, signs, calm:document.querySelector('.rf').classList.contains('rf-calm')}; });
  const inV = b => b && b[0] >= 0 && b[1] >= 0 && b[2] <= r.W + .5 && b[3] <= r.H + .5;
  const good = r.vis && r.name && !/[\u0590-\u05FF]/.test(r.name) && r.nfs >= 20 && inV(r.g) && inV(r.n) && r.signs.length >= 2 && r.signs.every(s => s.fs >= 30 && s.l >= -1 && s.t >= r.g[3] - 2 && s.r <= r.W + 1 && s.btm <= r.H + 1);
  ok(good, `${tag}: ${r.W}x${r.H} target "${r.name}" ${r.nfs}px on screen, ${r.signs.length} signs ${Math.min(...r.signs.map(s => s.fs))}px+ on screen below the goal${r.calm ? ', calm' : ''}` + (good ? '' : ' ' + JSON.stringify(r).slice(0, 400)));
  return good; }

(async () => {
  const B = build(); console.log(`single file: ${B.files.join(', ')} (${B.kb} KB), flight from ${path.relative(process.cwd(), FLIGHT) || FLIGHT}`);
  if(MISSING.length) console.log(`note: the page names ${MISSING.join(", ")} but A's bundle.js does not copy it (left out, as the page's own loader does when a file is missing): for A/B, not the flight`);
  const url = 'file://' + B.file, b = await chromium.launch();

  /* 1. fresh launch offline, touch at 390x844 */
  { const {ctx, p, errs, nets} = await open(b, {width:390, height:844}, true);
    await p.goto(url); await p.waitForSelector('.rj-go');
    const pics = await p.evaluate(() => [...document.images].filter(i => i.getAttribute('src')).map(i => ({ok:i.complete && i.naturalWidth > 0, data:/^data:/.test(i.src)})));
    ok(pics.length > 0 && pics.every(x => x.ok && x.data), `offline 390: fresh launch from the one file, ${pics.length} pictures drawn from inside the file`);
    ok(await toFlight(p, 'touch'), 'offline 390: a new made-up reader reaches the flight (grown-up listens, no microphone)');
    await waitFly(p); await readable(p, 'offline 390 at the flight');
    const imgs = await p.evaluate(() => [...document.querySelectorAll('.rf img')].filter(i => i.getAttribute('src')).map(i => i.complete && i.naturalWidth > 0));
    const sky = await p.evaluate(() => { const c = document.querySelector('.rf-sky'), x = c.getContext('2d').getImageData(c.width / 2 | 0, c.height / 3 | 0, 1, 1).data; return [x[0], x[1], x[2]]; });
    ok(imgs.length && imgs.every(Boolean) && String(sky) !== '143,184,224', `offline 390: flight pictures drawn offline (${imgs.length} shields/gate pictures, Dot's fortress on the sky canvas ${sky})`);

    /* 2. touch: swipe that starts on a sign, a cancelled touch, then a tap */
    const cdp = await ctx.newCDPSession(p), touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', {type, touchPoints:pts});
    let s = await fl(p); const e0 = (await flyEvents(p)).length, wrongK = (s.k + 1) % 2; const a = await signCenter(p, wrongK), c = await signCenter(p, s.k);
    await touch('touchStart', [{x:a.x, y:a.y}]); for(let i = 1; i <= 8; i++){ await touch('touchMove', [{x:a.x + (c.x - a.x) * i / 8, y:a.y + (c.y - a.y) * i / 8}]); await p.waitForTimeout(30); }
    const mid = await fl(p); await touch('touchEnd', []); await p.waitForTimeout(250);
    const e1 = await flyEvents(p), after = await fl(p);
    ok(e1.length === e0 && mid.gate === s.gate, `touch 390: a swipe that starts on the wrong sign steers the ring and flies nothing (events ${e0}->${e1.length}, ring ${s.rx.toFixed(2)},${s.ry.toFixed(2)} -> ${mid.rx.toFixed(2)},${mid.ry.toFixed(2)})`);
    await waitFly(p); s = await fl(p); const e2 = (await flyEvents(p)).length, w = await signCenter(p, (s.k + 1) % 2);
    await touch('touchStart', [{x:w.x, y:w.y}]); await p.waitForTimeout(80); await touch('touchCancel', []); await p.waitForTimeout(300);
    ok((await flyEvents(p)).length === e2 && (await fl(p)).gate === s.gate, `touch 390: a touch on a sign that the browser cancels flies nothing (events ${e2}->${(await flyEvents(p)).length})`);
    await waitFly(p); s = await fl(p); const e3 = (await flyEvents(p)).length, t = await signCenter(p, s.k);
    await touch('touchStart', [{x:t.x, y:t.y}]); await p.waitForTimeout(60); await touch('touchEnd', []);
    await p.waitForFunction(n => (window.RoyalJourney.reader() || {events:[]}).events.filter(e => /^fly:/.test(e.itemId)).length > n, e3, {timeout:6000}).catch(() => {});
    const e4 = await flyEvents(p); ok(e4.length === e3 + 1 && /^right/.test(e4[e4.length - 1]), `touch 390: a plain tap on the right sign flies through it (${e4.slice(e3).join(',') || 'no event'})`);
    /* the cold bundle, a phone: a boy who touches nothing answers nothing; a miss, the repair, Fly again (the ring at once), and the retry by a finger
       drag that starts on a scroll and rests on the right one: exactly notyet then right+aid, no attempt lost or added */
    { await waitFly(p); s = await fl(p); const e5 = (await flyEvents(p)).length; await p.waitForTimeout(7000); const e6 = (await flyEvents(p)).length;
      const dbg = e6 === e5 ? '' : ' ' + JSON.stringify(await p.evaluate(() => { const f = window.RoyalJourney.flight, s = f.state, r = window.RoyalJourney.reader(); return {last:r.events.slice(-1)[0], ph:s.phase, gate:s.gate, acted:s.acted, pick:s.pick, commit:s.commit, tx:s.tx}; })).slice(0, 500);
      ok(e6 === e5, `bundle 390: 7 s with no touch counts no attempt (${e5}->${e6})` + dbg);
      const tapAt = async (x, y, id) => { await touch('touchStart', [{x, y, id}]); await p.waitForTimeout(60); await touch('touchEnd', []); };
      const wr = await signCenter(p, (s.k + 1) % 2); await tapAt(wr.x, wr.y, 3);
      await p.waitForSelector('.rf-card.in .rf-pair', {timeout:8000}); const rp = await p.$eval('.rf-card', c => c.textContent.replace(/\s+/g, ' ').trim());
      const go = await (await p.$('.rf-card.in .rf-go')).boundingBox(); await tapAt(go.x + go.width / 2, go.y + go.height / 2, 4);
      const shown = await p.evaluate(() => new Promise(res => { const t0 = performance.now(), f = () => { const g = window.RoyalJourney.flight; if(g && g.state.phase === 'fly'){ const r = document.querySelector('.rf-ring'); return res(!!(r && r.getClientRects().length)); } if(performance.now() - t0 > 5000) return res(null); requestAnimationFrame(f); }; f(); }));
      s = await fl(p); const rr = await (await p.$('.rf-ring')).boundingBox(); await touch('touchStart', [{x:rr.x + rr.width / 2, y:rr.y + rr.height / 2, id:5}]);
      for(let i = 0; i < 40; i++){ const c2 = await signCenter(p, s.k); await touch('touchMove', [{x:c2.x, y:c2.y, id:5}]); await p.waitForTimeout(80); if(await p.$(`.rf-sign[data-k="${s.k}"].near`)) break; }
      await touch('touchEnd', []); for(let i = 0; i < 60 && (await flyEvents(p)).length < e5 + 2; i++) await p.waitForTimeout(200); await p.waitForTimeout(800);
      const ev = (await flyEvents(p)).slice(e5);
      ok(shown === true && ev.join(',') === 'notyet,right+aid' && /Fly again/.test(rp), `bundle 390: miss -> repair "${rp.slice(0, 70)}" -> Fly again (ring shown at once: ${shown}) -> finger drag rests on the right scroll: ${ev.join(',') || 'no event'}`); }
    ok(!errs.length, `offline 390: no page errors ${errs.slice(0, 2).join(' / ')}`);
    ok(!nets.length, `offline 390: no network request at all (${nets.length}${nets.length ? ': ' + nets.slice(0, 2).join(', ') : ''})`);
    await ctx.close(); }

  /* 3. keyboard at 1366x768: grown-ups panel during the flight, then keys; resizing; reduced motion switched on mid-flight */
  { const {ctx, p, errs, nets} = await open(b, {width:1366, height:768}, false);
    await p.goto(url); await p.waitForSelector('.rj-go'); ok(await toFlight(p, 'keys'), 'offline 1366: a new made-up reader reaches the flight');
    await waitFly(p); let s = await fl(p); const e0 = (await flyEvents(p)).length;
    await p.click('.rj-grown'); await p.waitForSelector('.rj-panel'); await p.waitForTimeout(100); s = await fl(p); const g0 = s.gate;
    await p.waitForTimeout(3500); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400);
    const inPanel = await fl(p), eP = (await flyEvents(p)).length;
    ok(!!(await p.$('.rj-panel')) && eP === e0 && inPanel.gate === g0 && inPanel.p <= s.p + .05, `keys 1366: while the grown-ups panel is open the flight waits (3.5 s + Space + Arrow: events ${e0}->${eP}, approach ${s.p.toFixed(2)}->${inPanel.p.toFixed(2)})`);
    await p.keyboard.press('Escape'); await p.waitForTimeout(200); ok(!(await p.$('.rj-panel')), 'keys 1366: Escape closes the grown-ups panel');
    const focus = await p.evaluate(() => { const a = document.activeElement; return a ? (a.className || a.tagName) : 'none'; });
    await waitFly(p); s = await fl(p); const rx0 = s.rx; await p.keyboard.down(s.rx > 0 ? 'ArrowLeft' : 'ArrowRight'); await p.waitForTimeout(350); await p.keyboard.up(s.rx > 0 ? 'ArrowLeft' : 'ArrowRight');
    const s2 = await fl(p); ok(Math.abs(s2.rx - rx0) > .15, `keys 1366: after Escape the arrows still steer (focus on ${focus}; ring x ${rx0.toFixed(2)} -> ${s2.rx.toFixed(2)})`);
    for(let i = 0; i < 40; i++){ const d = await p.evaluate(() => { const f = window.RoyalJourney.flight, it = f.items[f.state.gate], s = [...document.querySelectorAll('.rf-sign')].find(x => x.dataset.letter === it.answer), a = s.getBoundingClientRect(), r = document.querySelector('.rf-ring').getBoundingClientRect();
        return {dx:(a.left + a.width / 2) - (r.left + r.width / 2), dy:(a.top + a.height / 2) - (r.top + r.height / 2)}; });   // steer onto the right sign with the arrows
      const ks = []; if(d.dx > 18) ks.push('ArrowRight'); if(d.dx < -18) ks.push('ArrowLeft'); if(d.dy > 18) ks.push('ArrowDown'); if(d.dy < -18) ks.push('ArrowUp'); if(!ks.length) break;
      for(const x of ks) await p.keyboard.down(x); await p.waitForTimeout(70); for(const x of ks) await p.keyboard.up(x); }
    const eK = (await flyEvents(p)).length; await p.keyboard.press('Space'); await p.waitForTimeout(200); const sp = await fl(p);
    await p.waitForFunction(n => (window.RoyalJourney.reader() || {events:[]}).events.filter(e => /^fly:/.test(e.itemId)).length > n, eK, {timeout:8000}).catch(() => {});
    ok((await flyEvents(p)).length === eK + 1 && !(await p.$('.rj-panel')), `keys 1366: after Escape Space flies through (one attempt, the panel does not open again)` + ` [after Space: ${JSON.stringify(sp)}, events ${(await flyEvents(p)).join(',')}, panel ${!!(await p.$('.rj-panel'))}]`);
    await waitFly(p);
    for(const vp of [{width:800, height:600}, {width:390, height:844}, {width:844, height:390}, {width:1366, height:768}]){ await p.setViewportSize(vp); await p.waitForTimeout(350); await waitFly(p).catch(() => {}); await readable(p, `resize`); if(process.env.SHOTS) await p.screenshot({path:process.env.SHOTS + '/rs-' + vp.width + 'x' + vp.height + '.png'}); }
    await p.emulateMedia({reducedMotion:'reduce'}); await p.waitForTimeout(400); await waitFly(p).catch(() => {}); await readable(p, 'reduced motion switched on mid-flight');
    const calm = await p.evaluate(() => document.querySelector('.rf').classList.contains('rf-calm')); ok(calm, `reduced motion switched on mid-flight: the flight turns calm (${calm})`);
    ok(!errs.length, `offline 1366: no page errors ${errs.slice(0, 2).join(' / ')}`); ok(!nets.length, `offline 1366: no network request at all (${nets.length})`);
    await ctx.close(); }

  /* 4. reduced motion from the start, phone */
  { const {ctx, p, errs} = await open(b, {width:390, height:844}, true, true);
    await p.goto(url); await p.waitForSelector('.rj-go'); ok(await toFlight(p, 'touch'), 'offline 390 reduced motion: reaches the flight'); await waitFly(p);
    await readable(p, 'reduced motion from the start'); await p.setViewportSize({width:844, height:390}); await p.waitForTimeout(350); await readable(p, 'reduced motion, phone turned sideways');
    ok(!errs.length, `offline 390 reduced motion: no page errors ${errs.slice(0, 2).join(' / ')}`); await ctx.close(); }

  await b.close(); console.log(fails ? fails + ' FAIL' : 'all ok'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
