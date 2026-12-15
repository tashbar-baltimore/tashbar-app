// Plays the signed-in site against the Firebase emulators (auth + Firestore):
//   npx firebase emulators:exec --only firestore,auth --project demo-kriah "node tests/play-cloud.js"
// Parent and rebbe are two separate made-up accounts in two browsers.
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const root = path.join(__dirname, '..', 'public'), types = {'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const cfg = 'window.KRIAH_FIREBASE={apiKey:"demo-key",authDomain:"demo-kriah.firebaseapp.com",projectId:"demo-kriah",storageBucket:"demo-kriah.appspot.com",emulator:true};';
const srv = http.createServer((q,r)=>{ const u=q.url.split('?')[0]; if(u==='/config.js'){ r.writeHead(200,{'content-type':'text/javascript'}); return r.end(cfg); }
  const f=path.join(root, u==='/'?'index.html':u); if(!f.startsWith(root)||!fs.existsSync(f)){ r.writeHead(404); return r.end(); }
  r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(r); });
const ok = (c,m) => { if(!c){ console.log('FAIL', m); process.exitCode = 1; } else console.log('ok  ', m); };
(async()=>{
  await new Promise(r=>srv.listen(0,r)); const url='http://localhost:'+srv.address().port+'/';
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs = [];
  const open = async () => { const c = await b.newContext({viewport:{width:1366,height:768}}), p = await c.newPage();
    p.on('pageerror', e=>errs.push(e.message)); p.on('console', m=>{ if(m.type()==='warning'||m.type()==='error') console.log('     console:', m.text().slice(0,300)); }); await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort()); await p.goto(url); return p; };
  const account = async (p, email) => { await p.waitForSelector('#su'); await p.fill('#em', email); await p.fill('#pw', 'test-pass-123'); await p.click('#su'); await p.waitForSelector('#bn'); };
  const R = await open(); await account(R, 'rebbe@example.com');
  await R.fill('#cn','Kitah Alef'); await R.click('#addc'); await R.waitForSelector('.code'); const code = (await R.textContent('.code')).trim();
  ok(/^[A-Z2-9]{6}$/.test(code), 'rebbe made a class: '+code);
  const P = await open(); await account(P, 'parent@example.com');
  await P.fill('#bn','Moshe'); await P.click('#addb'); await P.waitForSelector('[data-go=check]'); await P.click('[data-go=check]');
  for (let n=0; n<12; n++) { if (await P.$('#tdone')) await P.click('#tdone'); else await P.click('[data-a=RIGHT]'); }
  await P.click('[data-go=home]'); await P.waitForTimeout(2500);
  await P.reload(); await P.waitForSelector('[data-boy]'); await P.click('[data-boy]'); await P.waitForSelector('[data-go=check], [data-go=today]');
  ok(await P.evaluate(()=>Object.keys(window.__kriah.K.S.items).length) >= 10, 'his answers were saved on the server and came back');
  await P.click('[data-go=boys]'); await P.waitForSelector('[data-join]'); await P.fill('[data-code]', 'WRONG2'); await P.click('[data-join]');
  await P.waitForFunction(()=>/not found/.test(document.getElementById('err2').textContent)); ok(true, 'a wrong code is refused kindly');
  await P.fill('[data-code]', code); await P.click('[data-join]'); await P.waitForSelector('[data-leave]');
  await P.waitForFunction(()=>/is in Kitah Alef/.test(document.body.textContent)); ok(true, 'parent joined the class');
  await R.reload(); await R.waitForSelector('[data-class]'); await R.click('[data-class]'); await R.waitForSelector('.group');
  ok(/Moshe/.test(await R.textContent('#app')), 'rebbe sees him in his class');
  await R.click('[data-cboy]'); await R.waitForSelector('[data-go=check]'); ok(true, 'rebbe can practice with him');
  // recording, saved on the server, heard by his rebbe
  await P.reload(); await P.waitForSelector('[data-boy]'); await P.click('[data-boy]'); await P.waitForSelector('[data-go=voice]');
  await P.click('[data-go=voice]'); await P.check('#vrec'); await P.click('#vsave'); await P.waitForSelector('[data-go=listen]');
  await P.click('[data-go=check], [data-go=today]'); await P.waitForSelector('[data-a=RIGHT], #tdone');
  for (let n=0; n<6; n++) { if (await P.$('#tdone')) { await P.click('#tdone'); continue; } if(!await P.$('[data-a=RIGHT]')) break; await P.waitForTimeout(700); await P.click('[data-a=RIGHT]'); }
  await P.waitForTimeout(3000); await P.click('[data-go=home]'); await P.click('[data-go=listen]'); await P.waitForSelector('h2');
  console.log('     saved-note:', await P.textContent('#saved'), '|', (await P.textContent('#app')).slice(0,200));
  const pc = (await P.$$('[data-clip]')).length; ok(pc >= 2, pc+' recordings saved on the server');
  await R.click('[data-go=boys]'); await R.waitForSelector('[data-class]'); await R.click('[data-class]'); await R.waitForSelector('[data-cboy]'); await R.click('[data-cboy]');
  await R.waitForSelector('[data-go=listen]'); ok(!(await R.$('[data-go=voice]')), 'only the parent can change recording');
  await R.click('[data-go=listen]'); await R.waitForSelector('h2'); ok((await R.$$('[data-clip]')).length === pc, 'his rebbe hears the same recordings');
  await R.click('[data-play]'); await R.waitForTimeout(800);
  await R.click('[data-clip] [data-mark=WRONG]'); await R.waitForFunction(()=>/Not right/.test(document.querySelector('[data-mk]').textContent)); ok(true, 'his rebbe marks one');
  const X = await open(); await account(X, 'other@example.com'); ok(!/Moshe/.test(await X.textContent('#app')), 'another parent does not see him');
  await X.click('[data-go=signout]'); await X.waitForSelector('#su'); ok(true, 'sign out goes back to sign in');
  ok(errs.length===0, 'no page errors '+errs.join(' | '));
  await b.close(); srv.close();
})().catch(e=>{ console.log('FAIL', e.message.split('\n')[0]); process.exit(1); });
