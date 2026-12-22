// GATE 12-22 proof (FIX-PROMPT HoS 11:30 item 7): a NEW and a RETURNING learner, 1366 + 390, time and taps, a deliberate miss,
// save/reopen, placement result. Run: node kriah-site/tests/measure-journey.js [url]   (no url: this folder's site, local mode)
const {chromium} = require('playwright'); const KK = require('./kk.js'); const path = require('path'), http = require('http'), fs = require('fs');
const root = path.join(__dirname, '..', 'public'), types = {'.html':'text/html','.js':'text/javascript','.css':'text/css'}, pics = path.join(__dirname, '..', '..', 'art', 'pics');
const srv = http.createServer((q,r)=>{ const u=q.url.split('?')[0]; const f = u.startsWith('/art/') ? path.join(pics, path.basename(u)) : path.join(root, u==='/'?'index.html':u);
  if(!fs.existsSync(f) || (!u.startsWith('/art/') && !f.startsWith(root))){ r.writeHead(404); return r.end(); } r.writeHead(200,{'content-type':u.startsWith('/art/')?'image/webp':types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(r); });
// on a signed-in copy (pre-live: the test database kriyah-test only) the sign-up asks for an account: a made-up test email
const account = async p => { await p.waitForSelector('#su, #bn', {timeout:20000}); if(await p.$('#su')){ await p.fill('#em', 'kk-gate-'+Date.now()+'-'+Math.floor(Math.random()*1e6)+'@example.com'); await p.fill('#pw', 'test-only-'+Date.now()); await p.click('#su'); } };
const out = []; const row = (...a) => { out.push(a); console.log(a.join(' | ')); };
(async()=>{ let url = process.argv[2]; if(!url){ await new Promise(r=>srv.listen(0,r)); url='http://localhost:'+srv.address().port+'/'; }
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs=[];
  for (const vp of [{width:1366,height:768},{width:390,height:844}]) { const W = vp.width;
    const ctx = await b.newContext({viewport:vp}), p = await ctx.newPage(); p.on('pageerror', e=>errs.push(W+' '+e.message));
    await p.addInitScript(()=>{ addEventListener('click', e=>{ if(e.isTrusted) sessionStorage.setItem('taps', +(sessionStorage.getItem('taps')||0)+1); }, true); });
    await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    const taps = () => p.evaluate(()=>+(sessionStorage.getItem('taps')||0)), T = () => Date.now();
    const lesson = async (missAt) => { let scored = 0, first = null, miss = false, n = 0;   // a lesson the way a grown-up plays it; one Not yet on purpose
      for(; n < 400; n++){ const st = await p.evaluate(()=>({orb:!!document.querySelector('.qorb:not(.on)'), ok:!!document.querySelector('.qadult:not([hidden]) .qok'), no:!!document.querySelector('.qadult:not([hidden]) .qno'), tw:!!document.querySelector('[data-tw]:not([data-tw=""])'), other:!!document.querySelector('[data-tw=""]'), go:document.querySelector('.qgo.in:not([disabled])')?document.querySelector('.qgo').textContent:''}));
        if(st.orb){ if(/3 times/.test(st.go)) await p.click('.qgo',{force:true}); else for(let k=0;k<3;k++) await p.click('.qorb:not(.on)',{force:true}).catch(()=>{}); await p.waitForTimeout(300); continue; }
        if(st.tw||st.other){ await p.click(st.tw?'[data-tw]:not([data-tw=""])':'[data-tw=""]',{force:true}); await p.waitForTimeout(300); continue; }
        if(st.ok){ scored++; if(first===null) first = T(); if(scored===missAt && st.no && !miss){ miss = true; await p.click('.qadult:not([hidden]) .qno',{force:true}); } else await p.click('.qadult:not([hidden]) .qok',{force:true}); await p.waitForTimeout(350); continue; }
        if(st.go){ if(/courtyard|Garden!/.test(st.go)) break; await p.click('.qgo',{force:true}); await p.waitForTimeout(250); continue; }
        await p.waitForTimeout(150); }
      return {scored, first, miss}; };
    // NEW learner
    await p.goto(url); await p.waitForSelector('[data-role], .kkdock [data-kk=join]', {timeout:40000}); let t0 = T();
    await KK.start(p, 'parent'); await account(p); await KK.named(p, 'Ari'); await KK.passGate(p);
    const tCourt = T(), cCourt = await taps();
    const strip = (await p.textContent('#kkjourney').catch(()=>'')).replace(/\s+/g,' ').trim();
    row(W, 'NEW: sign-up to the courtyard', ((tCourt-t0)/1000).toFixed(1)+' s', cCourt+' taps', 'road: '+strip);
    await p.click(W>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]'); await p.waitForSelector('.qgo.in',{timeout:20000});
    const L1 = await lesson(3); const tEnd = T(), at1 = await p.evaluate(()=>KriahCourse.at(__kriah.K.S)), title = await p.evaluate(i=>KriahCourse.SEQ[i].t, at1);
    row(W, 'NEW: first lesson', 'first scored card '+((L1.first-tCourt)/1000).toFixed(1)+' s after the courtyard', L1.scored+' scored cards, miss on purpose: '+L1.miss, 'lesson done in '+((tEnd-tCourt)/1000).toFixed(0)+' s, '+(await taps()-cCourt)+' taps', 'next: '+title);
    await KK.endLesson(p).catch(()=>{});
    // RETURNING: reopen (save/reopen), pick him, today's next lesson
    await p.waitForTimeout(1500); await p.reload(); await p.waitForSelector('.kkdock [data-boy], .kkname, .kkdoor', {timeout:25000}); const t1 = T(), c1 = await taps();
    if(await p.$('.kkdock [data-boy]')) await p.click('.kkdock [data-boy]'); await KK.passGate(p).catch(()=>{});
    const at2 = await p.evaluate(()=>KriahCourse.at(__kriah.K.S)), done2 = await p.evaluate(()=>Object.keys((__kriah.K.S.course||{}).done||{}).length);
    row(W, 'RETURNING: reopen to the courtyard', ((T()-t1)/1000).toFixed(1)+' s', (await taps()-c1)+' taps', 'progress kept: lesson '+(at2+1)+' (was '+(at1+1)+'), '+done2+' done', 'road: '+(await p.textContent('#kkjourney').catch(()=>'')).replace(/\s+/g,' ').trim());
    // PLACEMENT for a boy who knows his letters only (Right on Letters, Not yet after)
    await ctx.close(); const ctx2 = await b.newContext({viewport:vp}), q = await ctx2.newPage(); q.on('pageerror', e=>errs.push(W+' '+e.message)); await q.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    await q.addInitScript(()=>{ addEventListener('click', e=>{ if(e.isTrusted) sessionStorage.setItem('taps', +(sessionStorage.getItem('taps')||0)+1); }, true); });
    await q.goto(url); await q.waitForSelector('[data-role], .kkdock [data-kk=join]', {timeout:40000}); await KK.start(q, 'parent'); await account(q); await KK.named(q, 'Dov'); await KK.adult(q);
    { const p = q, taps = () => p.evaluate(()=>+(sessionStorage.getItem('taps')||0)); await p.waitForSelector('[data-go=check]'); const t2 = T(), c2 = await taps();
    await p.click('[data-go=check]'); if(await p.$('#fgo')) await p.click('#fgo'); await p.waitForSelector('.place .big');
    let cards = 0; for(; cards < 200 && await p.$('.place .big'); cards++){ const sec = await p.textContent('.place .hud .top'); await p.click(/Letters/.test(sec) ? '.place [data-a="1"]' : '.place .answers [data-a="0"]:not([data-c])'); }
    await p.waitForSelector('.placeend'); const pe = (await p.textContent('.placeline')).replace(/\s+/g,' ');
    row(W, 'PLACEMENT (knows letters only)', cards+' cards', ((T()-t2)/1000).toFixed(0)+' s', (await taps()-c2)+' taps', pe); }
    await ctx2.close(); }
  console.log('page errors:', errs.length ? errs : 'none'); fs.writeFileSync(path.join(require('os').tmpdir(), 'measure-journey.json'), JSON.stringify(out)); await b.close(); srv.close(); })();
