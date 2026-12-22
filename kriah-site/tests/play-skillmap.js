// The grown-up's live skill map (HoS 2026-12-22 11:30 ET, FIX-PROMPT item 5): expected skill, his unaided right answers, the gap, the next
// action, time. A NEW made-up boy: nothing expected yet, lesson 1 is "today". The same boy RETURNING (a reload: his record saved) after
// reading lesson 1 right on two days and slipping on a letter 3 times: a solid row, a gap with "Repair lesson next", minutes read.
// Both sizes, 0 page errors.  Run: node kriah-site/tests/play-skillmap.js [screenshot folder]
const {chromium} = require('playwright'); const KK = require('./kk.js'); const path = require('path'), http = require('http'), fs = require('fs');
const root = path.join(__dirname, '..', 'public'), shots = process.argv[2], pics = path.join(__dirname, '..', '..', 'art', 'pics');
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'};
const srv = http.createServer((q,r)=>{ const u=q.url.split('?')[0];
  if(u.startsWith('/art/')){ const f=path.join(pics, path.basename(u)); if(!fs.existsSync(f)){ r.writeHead(404); return r.end(); } r.writeHead(200,{'content-type':'image/webp'}); return fs.createReadStream(f).pipe(r); }
  const f = path.join(root, u==='/'?'index.html':u); if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); }
  r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(r); });
const ok = (c,m) => { if(!c){ console.log('FAIL', m); process.exitCode = 1; } else console.log('ok  ', m); };
(async()=>{
  await new Promise(r=>srv.listen(0,r)); const url='http://localhost:'+srv.address().port+'/';
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs = [];
  for (const vp of [{width:1366,height:768},{width:390,height:844}]) {
    const ctx = await b.newContext({viewport:vp}), p = await ctx.newPage(); p.on('pageerror', e=>errs.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort()); await p.route(/\/sfx\//, r=>r.abort());
    const snap = async n => shots && p.screenshot({path:path.join(shots, 'skillmap-'+vp.width+'-'+n+'.png'), fullPage:true});
    await p.goto(url); await KK.start(p, 'parent'); await KK.named(p, 'Dovi'); await KK.passGate(p);
    await KK.adult(p); await p.click('[data-go=map]'); await p.waitForSelector('.skillmap'); await snap('1-new');
    { const t = await p.textContent('.skillmap'), rows = await p.$$eval('.skillmap > table tr.now', r=>r.length);
      ok(/0 of 0 expected skills solid/.test(t) && /0 gaps/.test(t) && rows >= 2 && /Today's lesson teaches it/.test(t) && /0 min today/.test(t), vp.width+': new boy: nothing expected yet, lesson 1\'s skills are today, 0 minutes'); }
    // he reads: lesson 1's first letter right 3 times yesterday and today; its second letter right once, then slips 3 times; lessons 1-3 passed
    await p.evaluate(()=>{ const C=window.KriahCourse, S=window.__kriah.K.S, d=Math.floor(Date.now()/864e5), [a, b2]=C.SEQ[0].n; let t=Date.now()-300000;
      const rd=(show, ok, day)=>{ t+=8000; C.mark(S, show, ok, {day, src:'l', now:t}); };
      for(const day of [d-1, d]) for(let k=0;k<3;k++) rd(a, true, day); rd(b2, true, d); rd(b2, false, d); rd(b2, false, d); rd(b2, false, d);
      C.SEQ.slice(0,3).forEach(s=>{ S.course.done[s.id]=d; });
      const db=JSON.parse(localStorage.getItem('kriahsite:db')), id=Object.keys(db.boys)[0]; db.states[id]=KriahStoreTools.pack(S); localStorage.setItem('kriahsite:db', JSON.stringify(db)); });   // saved, as the app saves it
    await p.click('[data-go=home]'); await p.waitForTimeout(500);
    // RETURNING: reload; his saved record opens
    await p.reload(); await p.waitForSelector('[data-boy]', {timeout:20000});
    ok((await p.$$('[data-boy]')).length === 1, vp.width+': returning: the readers\' gate shows his name once');
    await p.click('[data-boy]', {force:true}); await KK.passGate(p);
    await KK.adult(p); await p.click('[data-go=map]'); await p.waitForSelector('.skillmap'); await snap('2-returning');
    { const t = await p.textContent('.skillmap'), gap = await p.$$eval('.skillmap > table tr.gap', r=>r.map(x=>x.textContent));
      const solid = await p.$$eval('.skillmap tr.ok', r=>r.map(x=>x.textContent));
      ok(/expected skills solid/.test(t) && !/0 of 0/.test(t), vp.width+': returning: his expected skills are counted ('+(/(\d+ of \d+) expected/.exec(t)||[])[1]+')');
      ok(gap.length===1 && /1 of 4/.test(gap[0]) && /slipping/.test(gap[0]) && /warm-up|Repair/.test(gap[0]), vp.width+': the slipped letter is the one gap: 1 of 4 right with no help, slipping, and what the app does next ('+(gap[0]||'').replace(/\s+/g,' ').trim()+')');
      ok(solid.some(x=>/6 of 6/.test(x) && /solid/.test(x)), vp.width+': the letter read right on two days is solid, 6 of 6');
      ok(/[1-9] min today/.test(t) && /Next:.*lesson 4/.test(t), vp.width+': minutes read today, and the next step is lesson 4 ('+(/Next:[^(]*/.exec(t)||[''])[0].trim()+')'); }
    await ctx.close();
  }
  ok(!errs.length, '0 page errors '+errs.slice(0,3).join(' | ')); await b.close(); srv.close();
})().catch(e=>{ console.log('FAIL', e.message); process.exitCode=1; process.exit(1); });
