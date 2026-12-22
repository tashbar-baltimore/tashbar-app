// A new family starts alone (pre-live goal 1): sign-up, then "Where does he start?". Just starting: the gate, then lesson 1.
// Reads some Hebrew: the 30-second "before you start", the checkup (placement), his start, then his own gate. Both sizes, 0 page errors.
// Run: node kriah-site/tests/play-start.js [screenshot folder]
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
  for (const vp of [{width:1366,height:768},{width:390,height:844}]) for (const reads of [false, true]) {
    const ctx = await b.newContext({viewport:vp}), p = await ctx.newPage(); p.on('pageerror', e=>errs.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort()); await p.route(/\/sfx\//, r=>r.abort());
    const snap = async n => shots && p.screenshot({path:path.join(shots, vp.width+(reads?'-reads-':'-new-')+n+'.png')});
    await p.goto(url); await KK.start(p, 'parent');
    await p.waitForSelector('#bn'); await p.fill('#bn', 'Shmuli'); await p.click(`[data-grade="${reads?'3':'K'}"]`); await p.click('#addb');
    await p.waitForSelector('#micon, #mict:not([hidden])'); if (await p.$('#micon:not([hidden])')) await p.click('#micon'); await p.waitForSelector('#mict:not([hidden])', {timeout:15000}); { const mt = await p.textContent('#mict'); ok(/"ah!"/.test(mt) && !/[\u0590-\u05FF]/.test(mt), vp.width+': the microphone card shows the sound to say ("ah!") and no Hebrew he has not been taught (PICTURES-TRUE ae72911)'); }
    await p.waitForSelector('#micgo:not([hidden]):not([disabled])', {timeout:15000}); await p.click('#micgo'); await p.waitForSelector('[data-start]'); await snap('1-where');
    ok(/Where does Shmuli start\?/.test(await p.textContent('.joincard h2')) && (await p.$$('[data-start]')).length===2 && (await p.$$('.joincard .gold')).length===0, vp.width+': "Where does Shmuli start?" with two plain choices, no second gold button');
    if(!reads){
      await p.click('[data-start=new]'); await KK.passGate(p); await p.waitForTimeout(800); await snap('2-court');
      ok(/Alef, Beis/.test(await p.textContent(vp.width>1000 ? '.kkdoor[data-door=read]' : '.kkdock .first')), vp.width+': just starting: the golden door is his first lesson, Meet Alef, Beis and Kometz');
    } else {
      await p.click('[data-start=place]'); await p.waitForSelector('#fgo'); await snap('2-before'); ok(/Before you start/.test(await p.textContent('.panel h2')), vp.width+': reads some: the 30-second "before you start" first');
      await p.click('#fgo'); await p.waitForSelector('.place .big'); await snap('3-checkup');
      // he reads every letter and nekudah right, then slips three times on the first rule
      let n = 0; for (; n<300 && await p.$('.place .big'); n++){ const s = await p.textContent('.place .top'); await p.click(/Letters|Nekud/i.test(s) ? '.place [data-a="1"]' : '.place [data-a="0"]:not([data-c])'); }
      await p.waitForSelector('.placeend'); await snap('4-end'); const at = await p.evaluate(()=>((__kriah.K.S.course||{}).at||0));
      ok(at===0 && !!await p.$('#placego'), vp.width+': the checkup ends with his start offered, nothing moved by itself ('+n+' read)');
      const t = (await p.textContent('#placego')).replace('Start him at ','').trim(); await p.click('#placego');
      await KK.passGate(p); await p.waitForTimeout(800); await snap('5-court');
      const at2 = await p.evaluate(()=>((__kriah.K.S.course||{}).at||0)), door = await p.textContent(vp.width>1000 ? '.kkdoor[data-door=read]' : '.kkdock .first');
      ok(at2>0 && door.includes(t.split(' ').slice(-1)[0]), vp.width+': after the checkup he walks through his own gate and the golden door is his start ('+t+', lesson '+(at2+1)+')');
    }
    await ctx.close();
  }
  ok(!errs.length, '0 page errors '+errs.slice(0,3).join(' | ')); await b.close(); srv.close();
})().catch(e=>{ console.log('FAIL', e.message); process.exitCode=1; process.exit(1); });
