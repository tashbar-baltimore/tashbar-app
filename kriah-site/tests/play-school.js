// School mode (docs/kriah/INTO-2.0.md section 4, step 4): Kriyah Kingdom opened inside Tashbar Learning 2.0 (?from=v2, in its frame).
// A stand-in 2.0 page (made here, never served by the site) answers hello with a made-up boy. He sees no sign-in and no readers' gate:
// a new boy gets "Where does he start?", then his gate and his first lesson's golden door; every save goes to the 2.0 page, and the
// next day the 2.0 page hands the record back and he opens at his gate with his lesson kept. Back to my path tells the 2.0 page.
// A message from another site is ignored. Both sizes, 0 page errors. Run: node kriah-site/tests/play-school.js [screenshot folder]
const {chromium} = require('playwright'); const KK = require('./kk.js'); const path = require('path'), http = require('http'), fs = require('fs');
const root = path.join(__dirname, '..', 'public'), shots = process.argv[2], pics = path.join(__dirname, '..', '..', 'art', 'pics');
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'};
// the stand-in 2.0 page: frames the kingdom, keeps what it is sent in window.got, answers every save
const HOST = `<!DOCTYPE html><html><body style="margin:0"><iframe id="kk" src="/?from=v2" style="border:0;width:100vw;height:100vh" allow="microphone"></iframe><script>
window.got = {hello:0, states:[], summaries:[], exit:0}; window.record = JSON.parse(sessionStorage.getItem('rec') || 'null');
addEventListener('message', e => { const m = e.data || {}, f = document.getElementById('kk').contentWindow; if(e.source !== f) return;
  if(m.kk === 'hello'){ got.hello++; f.postMessage({kk:'boy', v:1, boy:{id:'v2-test-boy', name:'Shmuli', grade:'K', kk:{units:[1,2,3]}}, state:window.record}, location.origin); }
  if(m.kk === 'state'){ got.states.push(m); window.record = m.S; sessionStorage.setItem('rec', JSON.stringify(m.S)); f.postMessage({kk:'saved', v:1, seq:m.seq, ok:true}, location.origin); }
  if(m.kk === 'summary') got.summaries.push(m.sum);
  if(m.kk === 'exit') got.exit++; });
</script></body></html>`;
const srv = http.createServer((q,r)=>{ const u=q.url.split('?')[0];
  if(u === '/v2-host.html'){ r.writeHead(200, {'content-type':'text/html'}); return r.end(HOST); }
  if(u.startsWith('/art/')){ const f=path.join(pics, path.basename(u)); if(!fs.existsSync(f)){ r.writeHead(404); return r.end(); } r.writeHead(200,{'content-type':'image/webp'}); return fs.createReadStream(f).pipe(r); }
  const f = path.join(root, u==='/'?'index.html':u); if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); }
  r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(r); });
const ok = (c,m) => { if(!c){ console.log('FAIL', m); process.exitCode = 1; } else console.log('ok  ', m); };
(async()=>{
  await new Promise(r=>srv.listen(0,r)); const url='http://localhost:'+srv.address().port+'/v2-host.html';
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs = [];
  for (const vp of [{width:1366,height:768},{width:390,height:844}]) {
    const ctx = await b.newContext({viewport:vp}), p = await ctx.newPage(); p.on('pageerror', e=>errs.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)|gstatic\.com\/firebasejs/, r=>r.abort()); await p.route(/\/sfx\//, r=>r.abort());
    const snap = async n => shots && p.screenshot({path:path.join(shots, 'school-'+vp.width+'-'+n+'.png')});
    await p.goto(url); const fr = () => p.frame({url:/from=v2/});
    await p.waitForFunction(() => window.got && window.got.hello > 0); let f = fr();
    await f.waitForSelector('[data-start], .kkname, .kkdoor', {timeout:20000}); await snap('1-start');
    ok(await f.evaluate(() => KriahStore.mode) === 'school', vp.width+': ?from=v2 in a frame runs the school store');
    ok(!await f.$('[data-role], #em, #g, .kkdock [data-kk=join]') && /Where does Shmuli start\?/.test(await f.textContent('.joincard h2')) && !await f.$('#jback'),
      vp.width+': no sign-in, no "Who is bringing him?": a new boy gets only "Where does Shmuli start?" (no Back)');
    ok(/passed units 1 to 3/.test(await f.textContent('.joincard')) && /He reads some Hebrew/.test(await f.textContent('.kkdone')), vp.width+': his 2.0 K Kriyah units show on the start card, pointing to the checkup (never sent back)');
    await f.click('[data-start=new]'); await KK.passGate(f); await f.waitForTimeout(800); await snap('2-court');
    ok(/Alef/.test(await f.textContent(vp.width>1000 ? '.kkdoor[data-door=read]' : '.kkdock .first')), vp.width+': his gate, then the golden door is his first lesson');
    await p.waitForFunction(() => got.states.length > 0, null, {timeout:15000});
    const g = await p.evaluate(() => ({n:got.states.length, id:got.states[got.states.length-1].id, grade:(window.record||{}).grade, sum:got.summaries.length, w:!!(window.record||{}).withToday}));
    ok(g.id==='v2-test-boy' && g.grade==='K' && g.w && g.sum>0, vp.width+': every save goes to the 2.0 page under his 2.0 id, with his grade and today ('+g.n+' saves)');
    ok(!await f.evaluate(() => !!localStorage.getItem('kriahsite:db')), vp.width+': nothing about him is kept on the Chromebook by the kingdom');
    // a message from another site is ignored
    await f.evaluate(() => window.postMessage({kk:'saved', v:1, seq:1, ok:false}, '*'));
    // the next day: the 2.0 page hands his record back; he opens at his gate, his lesson kept
    await p.evaluate(() => { const r = window.record; r.withToday = {day:1, who:'Abba'}; sessionStorage.setItem('rec', JSON.stringify(r)); });
    await p.reload(); await p.waitForFunction(() => window.got && window.got.hello > 0); f = fr();
    await f.waitForSelector('[data-start], .kkname, .kkdoor', {timeout:20000});
    ok(!await f.$('[data-start]'), vp.width+': next day: no "Where does he start?" again; his saved record opens');
    await KK.passGate(f); await f.waitForTimeout(800); await snap('3-nextday');
    ok(/Alef/.test(await f.textContent(vp.width>1000 ? '.kkdoor[data-door=read]' : '.kkdock .first')), vp.width+': next day: the same golden door');
    // Back to my path: the 2.0 page is told (after a last save)
    const before = await p.evaluate(() => got.states.length);
    await f.evaluate(() => document.querySelector('[data-go=signout]').click());
    await p.waitForFunction(() => got.exit > 0, null, {timeout:5000}).catch(()=>{});
    ok(await p.evaluate(() => got.exit) > 0 && await p.evaluate(() => got.states.length) > before, vp.width+': "Back to my path" saves, then tells the 2.0 page');
    await ctx.close();
  }
  // opened alone (not inside 2.0): a plain line to open it from his path, no sign-in
  { const ctx = await b.newContext({viewport:{width:1366,height:768}}), p = await ctx.newPage(); p.on('pageerror', e=>errs.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)|gstatic\.com\/firebasejs/, r=>r.abort());
    await p.goto(url.replace('v2-host.html', '?from=v2')); await p.waitForSelector('.panel h2', {timeout:10000});
    ok(/Open Kriyah from your path/.test(await p.textContent('.panel h2')) && !await p.$('#em'), '?from=v2 opened alone: "Open Kriyah from your path", no sign-in'); await ctx.close(); }
  ok(!errs.length, '0 page errors '+errs.slice(0,3).join(' | ')); await b.close(); srv.close();
})().catch(e=>{ console.log('FAIL', e.message); process.exitCode=1; process.exit(1); });
