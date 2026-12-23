// PRIVATE PROOF, "fresh from placement" (reviewer session, not a seat). Runs the SAME made-up boys on two builds of kriah-site:
//   BASE  = claude/kriyah-system 7baf8576b, unchanged
//   PROTO = the same commit + proto.patch (system.js warmup: what he got right TODAY, with no miss today, is not asked again today)
// Usage: node compare.js <base kriah-site dir> <proto kriah-site dir> [out.json]
// Each build is served on its own local port, local mode (saves on this device only; no account, no cloud, no recording).
// Microphone: Chromium's synthetic fake device only (--use-fake-device-for-media-stream); nothing is recorded or kept.
// Boys (made up): DOV reads every letter right in the checkup and nothing after (placed at Meet Kometz and Pasach);
//                 GAP is the same but says "Not yet" to ט and ס (both must still come back in his warm-up).
// Inputs: 1366 mouse, 1366 keyboard (Tab focus + Enter on the grown-up's Right), 390 touch (tap), 390 touch with a resize to 1366 and back mid-lesson.
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const [BASE, PROTO, OUTF] = process.argv.slice(2);
function serve(site){ const root = path.join(site, 'public'), pics = path.join(site, '..', 'art', 'pics');
  const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'};
  const s = http.createServer((q,r)=>{ const u = q.url.split('?')[0]; const f = u.startsWith('/art/') ? path.join(pics, path.basename(u)) : path.join(root, u==='/'?'index.html':u);
    if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type': u.startsWith('/art/') ? 'image/webp' : types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(r); });
  return new Promise(ok => s.listen(0, () => ok({s, url:'http://localhost:'+s.address().port+'/'}))); }

async function run(b, site, url, boy, mode){
  const phone = /390/.test(mode), touch = /touch/.test(mode), vp = phone ? {width:390, height:844} : {width:1366, height:768};
  const ctx = await b.newContext({viewport:vp, hasTouch:touch, isMobile:false}), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  const KK = require(path.join(site, 'tests', 'kk.js'));
  await p.goto(url); await KK.start(p, 'parent'); await KK.named(p, boy); await KK.adult(p);
  await p.click('[data-go=check]'); if(await p.$('#fgo')) await p.click('#fgo'); await p.waitForSelector('.place .big');
  const NOT = boy === 'Gap' ? /[טס]/ : null; let cards = 0;
  for(; cards < 200 && await p.$('.place .big'); cards++){ const sec = await p.textContent('.place .hud .top'), big = (await p.textContent('.place .big').catch(()=>'')) || '';
    const right = /Letters/.test(sec) && !(NOT && NOT.test(big) && big.trim().length <= 2);
    await p.click(right ? '.place [data-a="1"]' : '.place .answers [data-a="0"]:not([data-c])'); }
  await p.waitForSelector('.placeend'); const placedAt = (await p.textContent('.placeline').catch(()=>'')).replace(/\s+/g,' ').trim();
  await p.click('#placego'); await KK.passGate(p).catch(()=>{});
  const warm = await p.evaluate(() => { const S = __kriah.K.S, Y = window.KriahSystem, r = S.sys.r, k0 = Object.keys(r)[0], day = r[k0][r[k0].length-1][0];
    return Y.warmup(S, day, KriahCourse.at(S)).map(x => x.show.replace(/\s+/g,' ')); });
  const tap = async sel => { if(touch) await p.tap(sel, {force:true}); else await p.click(sel, {force:true}); };
  const right = async () => { if(mode === '1366-keyboard'){ await p.focus('.qadult:not([hidden]) .qok'); await p.keyboard.press('Enter'); } else await tap('.qadult:not([hidden]) .qok'); };
  await tap(phone ? '.kkdock [data-door=read]' : '.kkdoor[data-door=read]'); await p.waitForSelector('.qgo.in, .qadult', {timeout:20000});
  const t0 = Date.now(); let warmCards = 0, scored = 0, firstNew = null, firstNewCard = null, n = 0, last = '', boxes = [], lag = [], resized = false;
  for(let k = 0; k < 500; k++){
    const st = await p.evaluate(() => ({ph:(document.querySelector('.qpath i.on')||{dataset:{}}).dataset.ph||'', orb:!!document.querySelector('.qorb:not(.on)'),
      ok:!!document.querySelector('.qadult:not([hidden]) .qok'), go:(document.querySelector('.qgo.in')||{}).textContent||'', tw:!!document.querySelector('[data-tw]:not([data-tw=""])'),
      line:((document.querySelector('.qadult:not([hidden])')||{}).innerText||'').replace(/\s+/g,' ').slice(0,80)}));
    if(st.line && st.line !== last){ last = st.line; n++; if(st.ph === 'review') warmCards++; else if(firstNew === null && st.ph && st.ph !== 'review'){ firstNew = Date.now() - t0; firstNewCard = n; } }
    if(/resize/.test(mode) && !resized && n >= 6){ resized = true; await p.setViewportSize({width:1366, height:768}); await p.waitForTimeout(500); boxes.push(await box(p, '1366 after resize')); await p.setViewportSize(vp); await p.waitForTimeout(500); boxes.push(await box(p, '390 back')); }
    if(st.orb){ await tap('.qorb:not(.on)').catch(()=>{}); await p.waitForTimeout(250); continue; }
    if(st.tw){ await tap('[data-tw]:not([data-tw=""])'); await p.waitForTimeout(250); continue; }
    if(st.ok){ if(st.ph !== 'review') scored++; if(boxes.length < 3) boxes.push(await box(p, st.ph)); const a = Date.now(); await right();
      await p.waitForFunction(l => ((document.querySelector('.qadult:not([hidden])')||{}).innerText||'').replace(/\s+/g,' ').slice(0,80) !== l || !!document.querySelector('.qgo.in'), st.line, {timeout:8000}).catch(()=>{});
      lag.push(Date.now() - a); await p.waitForTimeout(150); continue; }
    if(st.go){ if(/courtyard|Garden!/.test(st.go)) break; await tap('.qgo'); await p.waitForTimeout(250); continue; }
    await p.waitForTimeout(150); }
  const total = Date.now() - t0, stars = (await p.textContent('.qend, .qdone, body').catch(()=>'')).match(/(\d+) of (\d+) on the first try/);
  lag.sort((a,b)=>a-b); await ctx.close();
  return {boy, mode, placement_cards: cards, placedAt, warmup_items: warm, warm_cards_in_lesson: warmCards, first_new_skill_card: firstNewCard, first_new_skill_ms: firstNew,
    cards_in_lesson: n, lesson_ms: total, first_try: stars ? stars[0] : null, right_to_next_card_ms_median: lag[Math.floor(lag.length/2)] || null, right_to_next_card_ms_max: lag[lag.length-1] || null, boxes, errors: errs}; }

async function box(p, tag){ return p.evaluate(t => { const r = s => { const e = document.querySelector(s); if(!e) return null; const q = e.getBoundingClientRect(); return [Math.round(q.left), Math.round(q.top), Math.round(q.width), Math.round(q.height)]; };
  const ok = r('.qadult:not([hidden]) .qok'), no = r('.qadult:not([hidden]) .qno'), W = innerWidth, H = innerHeight, inside = b => !b || (b[0] >= 0 && b[1] >= 0 && b[0]+b[2] <= W && b[1]+b[3] <= H);
  return {tag:t, vw:W, right:ok, notyet:no, on_screen: inside(ok) && inside(no)}; }, tag); }

(async () => { const b = await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']}); const out = [];
  const A = await serve(BASE), B = await serve(PROTO);
  for(const [boy, mode] of [['Dov','1366-mouse'], ['Dov','1366-keyboard'], ['Dov','390-touch'], ['Dov','390-touch-resize'], ['Gap','1366-mouse']])
    for(const [name, site, srv] of [['BASE', BASE, A], ['PROTO', PROTO, B]]){ const r = await run(b, site, srv.url, boy, mode); r.build = name; out.push(r);
      console.log([name, boy, mode, 'placement '+r.placement_cards, 'warm-up items '+r.warmup_items.length, 'new skill at card '+r.first_new_skill_card+' ('+(r.first_new_skill_ms/1000).toFixed(1)+' s)',
        r.cards_in_lesson+' cards, '+(r.lesson_ms/1000).toFixed(0)+' s', r.first_try, 'Right->next '+r.right_to_next_card_ms_median+'/'+r.right_to_next_card_ms_max+' ms',
        'buttons on screen '+r.boxes.every(x=>x.on_screen), 'errors '+r.errors.length].join(' | ')); }
  if(OUTF) fs.writeFileSync(OUTF, JSON.stringify(out, null, 1)); await b.close(); A.s.close(); B.s.close(); })();
