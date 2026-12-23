// STEP 4 (Meir 2026-12-22 1:59 PM ET), the record under the screens (seat ONE-COURSE): For grown-ups -> "Permission to record".
// A made-up boy on a copy that saves to the cloud (the store is stood in for: nothing leaves this computer, no real recording).
// Two separate questions, nothing ticked; Save waits for "who is answering" + question 1; question 2 is off while 1 is "no";
// a recording is saved only after the yes, and carries only the reader key and the training answer; a later "no" tells the school.
// Both sizes, 0 page errors.  Run: node kriah-site/tests/play-consent.js [screenshot folder]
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
    const snap = async n => shots && p.screenshot({path:path.join(shots, 'consent-'+vp.width+'-'+n+'.png'), fullPage:true});
    await p.goto(url); await KK.start(p, 'parent'); await KK.named(p, 'Dovi'); await KK.passGate(p);
    // stand in for the cloud: the same calls, kept on this page
    await p.evaluate(()=>{ window.__calls = {clips:[], opt:[], puts:0}; Store.mode = 'cloud';
      Store.addClip = async c => { window.__calls.clips.push(Object.keys(c).filter(k=>k!=='blob').sort().join(',') + '|' + c.rk + '|' + c.train); };
      Store.optOut = async (rk, w) => { window.__calls.opt.push(w); }; const put = Store.putState; Store.putState = async (...a) => { window.__calls.puts++; return put.apply(Store, a); };
      Voice.stop = async () => ({blob:new Blob(['x']), type:'audio/webm', ms:900, talk:[100, 600]}); });
    // no answer yet: a read card saves nothing
    await p.evaluate(()=>{ delete window.__kriah.K.S.consent; keepClip({id:'t1', say:'Alef', step:'let'}, 'RIGHT'); }); await p.waitForTimeout(100);
    ok((await p.evaluate(()=>window.__calls.clips.length)) === 0, vp.width+': no answer yet: the microphone listens, nothing is saved');
    // For grown-ups -> his report -> Permission to record
    await KK.adult(p); await p.evaluate(()=>grownups());
    const words = await p.textContent('#app b'), n = await p.evaluate(w => { const [t, o] = w.split('-'); return TENS.indexOf(t)*10 + (o ? ONES.indexOf(o) : 0); }, words);
    await p.fill('#gnum', String(n)); await p.click('#gopen'); await p.waitForSelector('#kkconsentbox');
    ok(/Not answered yet/.test(await p.textContent('#kkc-now')), vp.width+': the box says nothing is saved until his parent or guardian answers');
    ok(await p.$$eval('#kkconsentbox input:checked', x=>x.map(i=>i.name+'='+i.value).join()) === 'kkc-train=no', vp.width+': nothing is ticked for him (only the optional question 2 rests at "no")');
    ok(await p.$eval('#kkc-save', x=>x.disabled) && await p.$eval('#kkc-train', x=>x.disabled), vp.width+': Save waits; question 2 waits for a yes to question 1');
    await snap('1-asked');
    await p.check('input[name=kkc-rec][value=yes]');
    ok(await p.$eval('#kkc-save', x=>x.disabled), vp.width+': question 1 alone is not enough: who is answering?');
    await p.check('input[name=kkc-who][value=parent]');
    ok(!(await p.$eval('#kkc-save', x=>x.disabled)) && !(await p.$eval('#kkc-train', x=>x.disabled)), vp.width+': parent + yes: Save is on, question 2 opens');
    ok(await p.$eval('input[name=kkc-train][value=no]', x=>x.checked), vp.width+': question 2 starts at "no" (optional)');
    const box = await p.$eval('#kkc-save', e=>{ const r=e.getBoundingClientRect(); return {x:r.left, r:r.right, w:innerWidth}; });
    ok(box.x >= 0 && box.r <= box.w, vp.width+': Save fits on the screen');
    await p.click('#kkc-save'); await p.waitForFunction(()=>/Saved/.test(document.querySelector('#kkc-now').textContent));
    const c1 = await p.evaluate(()=>window.__kriah.K.S.consent);
    ok(c1 && c1.v === 3 && c1.rec.yes && c1.rec.by === 'parent' && !c1.train.yes && /^[A-Za-z0-9]{20}$/.test(c1.rk), vp.width+': saved: recording yes by his parent, training no, a reader key');
    ok(await p.evaluate(()=>window.__calls.puts) >= 1, vp.width+': his record was saved');
    await snap('2-saved');
    await p.evaluate(()=>keepClip({id:'t2', say:'Beis', step:'let'}, 'RIGHT')); await p.waitForFunction(()=>window.__calls.clips.length === 1);
    const clip = await p.evaluate(()=>window.__calls.clips[0]);
    ok(clip === 'cv,item,mark,ms,rk,say,step,talk,train,type|' + c1.rk + '|false', vp.width+': after the yes a recording is saved, with only the reader key and train:false (' + clip + ')');
    // later: no to recording at all -> the school is told to stop training and delete
    await p.check('input[name=kkc-rec][value=no]');
    ok(await p.$eval('#kkc-train', x=>x.disabled), vp.width+': "no" to recording turns question 2 off');
    await p.click('#kkc-save'); await p.waitForFunction(()=>window.__calls.opt.length >= 1);
    ok((await p.evaluate(()=>window.__calls.opt.sort().join(','))) === 'all,train', vp.width+': a later "no": the school\'s tools are told (delete his recordings, never train)');
    await p.evaluate(()=>keepClip({id:'t3', say:'Gimmel', step:'let'}, 'RIGHT')); await p.waitForTimeout(150);
    ok((await p.evaluate(()=>window.__calls.clips.length)) === 1, vp.width+': after the "no" nothing more is saved');
    await ctx.close();
  }
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.slice(0,3).join(' | ') : ''));
  await b.close(); srv.close();
})().catch(e=>{ console.log('FAIL', e.message); process.exit(1); });
