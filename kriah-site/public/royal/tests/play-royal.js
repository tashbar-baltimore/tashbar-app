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
  await p.addInitScript(() => { addEventListener('pointerdown', e => { if(e.isTrusted) sessionStorage.setItem('taps', +(sessionStorage.getItem('taps') || 0) + 1); }, true);
    addEventListener('keydown', e => { if(e.isTrusted && !/INPUT/.test((e.target||{}).tagName||'')) sessionStorage.setItem('taps', +(sessionStorage.getItem('taps') || 0) + 1); }, true); });
  return {ctx, p}; }
const taps = p => p.evaluate(() => +(sessionStorage.getItem('taps') || 0));
async function shot(p, name){ if(SHOTS){ await p.waitForTimeout(500); await p.screenshot({path:path.join(SHOTS, name + '.png')}); } }
async function act(p, how, sel){ if(how === 'touch') await p.tap(sel); else if(how === 'keys'){ await p.focus(sel); await p.keyboard.press('Enter'); } else await p.click(sel); }
async function scoreIt(p, how, right){ await p.waitForSelector('.rj-strip.on', {timeout:8000}); if(how === 'keys') await p.keyboard.press(right ? 'r' : 'n'); else await act(p, how, right ? '.rj-ok' : '.rj-no'); await p.waitForTimeout(120); }
const step = p => p.evaluate(() => (window.RoyalJourney.step() || {}).t || null);
async function strip(p){ return p.evaluate(() => { const a = document.querySelector('.rj-ok').getBoundingClientRect(), b = document.querySelector('.rj-no').getBoundingClientRect(); return [a.x, a.y, a.width, a.height, b.x, b.y].map(Math.round).join(','); }); }
async function onScreen(p){ return p.evaluate(() => [...document.querySelectorAll('.rj-on .rj-heb, .rj-sign, .rj-gatesign, .rj-ok, .rj-no, .rj-go')].filter(e => e.offsetParent).every(e => { const r = e.getBoundingClientRect(); return r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1; })); }

// play the chapter from wherever it is; misses: set of step kinds to answer Not yet once
async function playChapter(p, how, tag, o){ o = o || {}; const seen = {}, positions = new Set(); let missed = false, firstRight = null;
  for(let n = 0; n < 60; n++){ const t = await step(p); if(!t) break;
    if(o.stopAt && t === o.stopAt && !seen[t]){ return {stopped:t}; }
    seen[t] = (seen[t] || 0) + 1; if(seen[t] === 1) await shot(p, tag + '-' + t);
    if(t === 'fly' && await p.$('.rj-flight')){ // lane C's Royal Flight: fly through the arch with the named sign (keys: arrows + Up; else tap)
      for(let k = 0; k < 30; k++){ if(await p.$('.rf-go')){ await shot(p, tag + '-fly-end'); await act(p, how === 'keys' ? 'keys' : how, '.rf-go'); break; }
        const tgt = await p.evaluate(() => { if(!document.querySelector('.rf-arch')) return null; const nm = document.querySelector('.rf-name').textContent.trim(), s = window.RoyalJourney.reader().ch.steps[window.RoyalJourney.reader().ch.k];
          const it = s.its.find(x => x.say === nm); const arches = [...document.querySelectorAll('.rf-arch')]; return {i:arches.findIndex(a => a.querySelector('span').textContent === (it || {}).answer), n:arches.length}; });
        if(!tgt || tgt.i < 0){ await p.waitForTimeout(250); continue; }
        if(k === 0) await shot(p, tag + '-fly-arches');
        if(how === 'keys'){ for(let j = 0; j < tgt.n; j++) await p.keyboard.press('ArrowLeft'); for(let j = 0; j < tgt.i; j++) await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowUp'); }
        else { const a = (await p.$$('.rf-arch'))[tgt.i]; if(how === 'touch') await a.tap(); else await a.click(); }
        await p.waitForTimeout(1400); }
      await p.waitForTimeout(400); continue; }
    if(['open', 'fly'].includes(t)){ await p.waitForSelector('.rj-go', {timeout:8000}).catch(()=>{}); if(await p.$('.rj-go')) await act(p, how, '.rj-go'); else await p.waitForTimeout(400); continue; }
    if(t === 'pick'){ const ans = await p.evaluate(() => { const q = document.querySelector('.rj-line b'); return q ? q.textContent : ''; });
      // the grown-up asks "Which one is X?": tap the right sign (once, the wrong one first, to see the hint)
      const right = await p.evaluate(() => { const s = window.RoyalJourney.reader().ch.steps[window.RoyalJourney.reader().ch.k], its = s.its.filter(Boolean); return its[(s.n || 0) % its.length].answer; });
      if(o.pickMiss && !missed){ missed = true; const wrong = await p.$(`.rj-sign:not([data-o="${right}"])`); if(wrong){ await (how === 'touch' ? wrong.tap() : wrong.click()); await p.waitForTimeout(2200); continue; } }
      await act(p, how, `.rj-sign[data-o="${right}"]`); await p.waitForTimeout(800); continue; }
    if(['teach', 'together', 'read', 'repair', 'gate'].includes(t)){ positions.add(await strip(p)); ok(await onScreen(p), `${tag} ${t}: Hebrew, signs and buttons all on screen`);
      const miss = o.missRead && t === 'read' && !seen.missDone; if(miss) seen.missDone = 1;
      await scoreIt(p, how, !miss); if(t === 'read' && !miss && firstRight === null) firstRight = Date.now(); await p.waitForTimeout(t === 'gate' ? 1900 : 650); continue; }
    if(t === 'end'){ await shot(p, tag + '-end'); break; }
    await p.waitForTimeout(300); }
  return {seen, positions:[...positions], firstRight}; }

(async () => { await new Promise(r => srv.listen(0, r)); const url = 'http://localhost:' + srv.address().port + '/royal/index.html';
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required']});
  if(SHOTS) fs.mkdirSync(SHOTS, {recursive:true});

  for(const [phone, how, name, profile] of [[false, 'keys', 'Ari', 'novice'], [true, 'touch', 'Moshe', 'remedial'], [false, 'mouse', 'Dovid', 'remedial'], [true, 'touch', 'Yossi', 'novice']]){
    const W = phone ? 390 : 1366, tag = `${W}-${profile}-${how}`, {ctx, p} = await ctxFor(b, phone);
    await p.goto(url); await p.evaluate(() => window.RoyalJourney.reset()); await p.waitForSelector('.rj-go'); await shot(p, tag + '-0-home');
    const t0 = Date.now(); await act(p, how, '.rj-go'); await p.waitForSelector('#rjname'); await p.fill('#rjname', name); await shot(p, tag + '-1-name'); await act(p, how, '.rj-go');
    await p.waitForSelector('.rj-meter'); await shot(p, tag + '-2-mic'); await act(p, how, '.rj-go');
    await p.waitForSelector('.rj-scroll .rj-heb', {timeout:12000}); const tSetup = Date.now(), cSetup = await taps(p); await shot(p, tag + '-3-probe');
    // probe: novice says Not yet to Alef and Beis; remedial reads 10 letters and misses Kometz/Pasach
    let probes = 0; while(!(await p.$('.rj-card .rj-big'))){ const t = await p.textContent('.rj-on .rj-heb'); const right = profile === 'remedial' && !/[\u05B7\u05B8]/.test(t);
      await scoreIt(p, how, right); probes++; await p.waitForTimeout(150); if(probes > 14) break; }
    const placed = (await p.textContent('.rj-card .rj-big').catch(() => '')).trim(); await shot(p, tag + '-4-placed');
    ok(profile === 'novice' ? /Alef and Beis/.test(placed) : /Kometz and Pasach/.test(placed), `${tag}: placed at "${placed}" after ${probes} probe reads`);
    await act(p, how, '.rj-go'); const tBegin = Date.now(), cBegin = await taps(p);
    const half = await playChapter(p, how, tag, {stopAt:profile === 'remedial' ? 'read' : null, missRead:profile === 'novice', pickMiss:profile === 'novice'});
    let res = half, resumed = null;
    if(half.stopped){ // RETURNING: reload in the middle of the chapter, CONTINUE goes back to the same step
      const before = await p.evaluate(() => window.RoyalJourney.step()); await p.reload(); await p.waitForSelector('.rj-go'); const lbl = (await p.textContent('.rj-go')).trim(); await shot(p, tag + '-5-continue');
      const tR = Date.now(); await act(p, how, '.rj-go'); await p.waitForTimeout(400); const after = await p.evaluate(() => window.RoyalJourney.step());
      resumed = {label:lbl, before, after, ms:Date.now() - tR}; ok(lbl === 'CONTINUE' && before.k === after.k && before.t === after.t, `${tag}: reload -> ${lbl} -> same step (${after.t} #${after.k}) in ${resumed.ms} ms`);
      res = await playChapter(p, how, tag + '-ret', {}); }
    const rd = await p.evaluate(() => { const r = window.RoyalJourney.reader(), st = window.RoyalJourney.resolve(r.events);
      return {events:r.events.length, reads:r.events.filter(e => e.mode === 'read').length, readRight:r.events.filter(e => e.mode === 'read' && e.result === 'right').length,
        recog:r.events.filter(e => e.mode === 'recognize').length, unaidedRight:r.events.filter(e => e.mode === 'read' && !e.aidUsed && e.result === 'right').length,
        passed:!!r.ch && r.ch.passed, status:Object.fromEntries(Object.entries(st).map(([k, v]) => [k, v.status])), contract:r.events.every(e => ['syntheticReaderKey','skillId','itemId','mode','aidUsed','verifiedBy','result','version','at'].every(k => k in e))}; });
    const endTxt = (await p.textContent('.rj-card').catch(() => '')).replace(/\s+/g, ' ').trim();
    ok(/gate is open/i.test(endTxt), `${tag}: chapter ends with the gate open: "${endTxt.slice(0, 90)}"`);
    ok(rd.contract, `${tag}: every one of ${rd.events} events has the contract's 9 fields`);
    ok((res.positions || []).length <= 1 && (half.positions || []).every(x => !res.positions.length || x === res.positions[0]), `${tag}: Right / Not yet at one fixed place on every scored screen (${[...new Set([].concat(half.positions || [], res.positions || []))].join(' | ')})`);
    if(profile === 'novice') ok(res.seen && res.seen.repair >= 1, `${tag}: the deliberate miss got a repair card, then a fresh read`);
    ok(!Object.values(rd.status).includes('independent') || rd.unaidedRight >= 3, `${tag}: no skill called independent without 3 unaided reads`);
    // the grown-ups panel opens and closes
    await act(p, how === 'keys' ? 'mouse' : how, '.rj-grown'); await p.waitForSelector('.rj-pin'); await shot(p, tag + '-6-grownups'); const rep = (await p.textContent('.rj-pin')).replace(/\s+/g, ' ');
    await p.keyboard.press('Escape'); ok(!(await p.$('.rj-panel')), `${tag}: grown-ups panel closes with Escape`);
    const row = {tag, name, placed, probes, setup_s:((tSetup - t0) / 1000).toFixed(1), setup_taps:cSetup, first_real_read_after_setup_s:0, first_right_unaided_read_s:res.firstRight || half.firstRight ? (((half.firstRight || res.firstRight) - tBegin) / 1000).toFixed(1) : null,
      chapter_s:((Date.now() - tBegin) / 1000).toFixed(0), chapter_taps:(await taps(p)) - cBegin, reads_scored:rd.reads, read_right:rd.readRight, unaided_right:rd.unaidedRight, recognition:rd.recog, resumed, report:rep.slice(0, 260), errors:p.errs};
    out.push(row); console.log(JSON.stringify(row)); ok(!p.errs.length, `${tag}: no page errors ${p.errs.join(' / ')}`); await ctx.close(); }

  // MICROPHONE: blocked (no permission) and unplugged (no device): plain help, Try again, or the grown-up listens; nothing recorded
  for(const [kind, setup] of [['blocked', {permissions:[]}], ['unplugged', null]]){
    const {ctx, p} = await ctxFor(b, false); if(kind === 'blocked') await p.addInitScript(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(Object.assign(new Error('denied'), {name:'NotAllowedError'})); });
    else await p.addInitScript(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(Object.assign(new Error('none'), {name:'NotFoundError'})); });
    await p.goto(url); await p.evaluate(() => window.RoyalJourney.reset()); await p.click('.rj-go'); await p.fill('#rjname', 'Test' + kind); await p.click('.rj-go'); await p.click('.rj-go');
    await p.waitForFunction(() => /Try again/.test((document.querySelector('.rj-go') || {}).textContent || '')); const msg = (await p.textContent('.rj-card p')).trim(); await shot(p, '1366-mic-' + kind);
    ok(kind === 'blocked' ? /blocked/.test(msg) : /No microphone/.test(msg), `mic ${kind}: "${msg}"`);
    await p.click('.rj-adult'); await p.waitForSelector('.rj-scroll .rj-heb'); const m = await p.evaluate(() => window.RoyalJourney.reader().mic); ok(m === 'adult', `mic ${kind}: the grown-up listens, the probe starts (mic=${m})`); await ctx.close(); }

  if(SHOTS) fs.writeFileSync(path.join(SHOTS, 'results.json'), JSON.stringify(out, null, 1));
  console.log(fails ? fails + ' FAIL' : 'all ok'); await b.close(); srv.close(); process.exit(fails ? 1 : 0); })();
