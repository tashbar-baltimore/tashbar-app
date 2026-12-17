// Plays the signed-in site against the Firebase emulators (auth + Firestore):
//   npx firebase emulators:exec --only firestore,auth,storage --project demo-kriah "node tests/play-cloud.js"
// Parent and rebbe are two separate made-up accounts in two browsers.
const {chromium} = require('playwright'); const KK = require('./kk.js'); const path = require('path'), http = require('http'), fs = require('fs');
const root = path.join(__dirname, '..', 'public'), types = {'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const cfg = 'window.KRIAH_FIREBASE={apiKey:"demo-key",authDomain:"demo-kriah.firebaseapp.com",projectId:"demo-kriah",storageBucket:"demo-kriah.appspot.com",database:"kriyah",bucket:"demo-kriah-kriyah",emulator:true};';
const srv = http.createServer((q,r)=>{ const u=q.url.split('?')[0]; if(u==='/config.js'){ r.writeHead(200,{'content-type':'text/javascript'}); return r.end(cfg); }
  const f=path.join(root, u==='/'?'index.html':u); if(!f.startsWith(root)||!fs.existsSync(f)){ r.writeHead(404); return r.end(); }
  r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(r); });
const ok = (c,m) => { if(!c){ console.log('FAIL', m); process.exitCode = 1; } else console.log('ok  ', m); };
(async()=>{
  await new Promise(r=>srv.listen(0,r)); const url='http://localhost:'+srv.address().port+'/';
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs = [];
  const open = async () => { const c = await b.newContext({viewport:{width:1366,height:768}}), p = await c.newPage();
    p.on('pageerror', e=>errs.push(e.message)); p.on('console', m=>{ if(m.type()==='warning'||m.type()==='error') console.log('     console:', m.text().slice(0,300)); }); if(process.env.FIREBASE_SDK_DIR) await p.route(/www\.gstatic\.com\/firebasejs\/[^/]+\/([a-z-]+\.js)/, r => { const f = path.join(process.env.FIREBASE_SDK_DIR, r.request().url().split('/').pop());   // a machine that cannot reach gstatic: the same files from the npm firebase package (10.14.1)
      return fs.existsSync(f) ? r.fulfill({status:200, contentType:'text/javascript', body:fs.readFileSync(f)}) : r.abort(); });
    await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort()); await p.goto(url); return p; };
  const account = async (p, email, role) => { await KK.start(p, role); await p.waitForSelector('#su'); await p.fill('#em', email); await p.fill('#pw', 'test-pass-123'); await p.click('#su'); await p.waitForSelector('#bn, #bns'); };
  const R = await open(); await account(R, 'rebbe@example.com', 'rebbe');
  await R.fill('#cname','Kitah Alef'); await R.click('#addb'); await R.waitForSelector('.code'); const code = (await R.textContent('.code')).trim();
  ok(/^[A-Z2-9]{6}$/.test(code), 'rebbe made a class: '+code);
  const P = await open(); await account(P, 'parent@example.com');
  await KK.named(P, 'Moshe'); ok(true, 'sign-up on a signed-in copy: who, account, his name, the microphone and the agreement'); await KK.adult(P); await P.waitForSelector('[data-go=check]'); await P.click('[data-go=check]'); await P.click('#fgo');
  await KK.place(P);   // THE ONE SYSTEM placement: all right, then the grown-up starts him at the first lesson
  await P.waitForTimeout(2500);
  await P.reload(); await P.waitForSelector('[data-boy]'); await P.click('[data-boy]', {force:true}); await KK.adult(P); await P.waitForSelector('[data-go=check], [data-go=lesson]');
  ok(await P.evaluate(()=>{ const S=window.__kriah.K.S; return S.checkupDone && Object.keys((S.sys||{}).r||{}).length >= 10; }), 'his answers (THE ONE SYSTEM record, S.sys.r) were saved on the server and came back');   // REVIEW 2026-12-17: a list inside a list could not be saved
  await P.click('[data-go=boys]'); await P.waitForSelector('[data-join]'); await P.fill('[data-code]', 'WRONG2'); await P.click('[data-join]');
  await P.waitForFunction(()=>/not found/.test(document.getElementById('err2').textContent)); ok(true, 'a wrong code is refused kindly');
  await P.fill('[data-code]', code); await P.click('[data-join]'); await P.waitForSelector('[data-leave]');
  await P.waitForFunction(()=>/is in Kitah Alef/.test(document.body.textContent)); ok(true, 'parent joined the class');
  await R.reload(); await R.waitForSelector('[data-class]'); await R.click('[data-class]'); await R.waitForSelector('.group');
  ok(/Moshe/.test(await R.textContent('#app')), 'rebbe sees him in his class');
  // the rebbe's 5-minute group lesson: boys with the same gap get one lesson, with their names and the two memory pictures
  await P.evaluate(async()=>{ const b=(await KriahStore.boys())[0];
    await KriahStore.putSummary(b.id, {top:[{type:'TWIN',t:'Look-alikes',where:'Veis and Chaf',a:'ב',b:'כ',nek:false,cue:'Veis has a floor at the bottom.'}], step:'Letters', stepId:'let', g:5, y:2, r:3, sessions:2, best:4, checkup:true, day:1, rank:"King's Guest"}); });
  await R.click('[data-go=boys]'); await R.waitForSelector('[data-class]'); await R.click('[data-class]'); await R.waitForSelector('.lessonbox');
  const les = await R.textContent('.lessonbox');
  ok(/I do/.test(les) && /We do/.test(les) && /You do/.test(les) && /Moshe/.test(les) && /Veis has a floor/.test(les), 'the rebbe gets a ready 5-minute lesson for the group: I do, we do, you do, with each boy\'s turn');
  ok((await R.$$('.lessonbox .pegcard')).length === 2 && (await R.$$('.lessonbox .lcard')).length >= 8, 'the lesson shows both memory pictures and cards to read');
  await R.click('[data-cboy]'); await KK.adult(R); await R.waitForSelector('[data-go=lesson]'); ok(true, 'rebbe can practice with him (his placement came from the server: today\'s lesson, not the checkup)');
  // every practice is recorded; recordings carry no name (read here with the emulator's admin key)
  await P.reload(); await P.waitForSelector('[data-boy]'); await P.click('[data-boy]', {force:true}); await KK.adult(P); await P.click('[data-go=lesson]');
  await P.waitForSelector('.qgo.in', {timeout:20000}); let sawDot = false;   // today's lesson (the course), with his voice recorded
  for (let n=0, r=0; n<200 && r<6; n++) {
    if (await P.$('.qorb:not(.on)')) { for (let i=0;i<3;i++) { await P.click('.qorb:not(.on)', {force:true, timeout:3000}).catch(()=>{}); await P.waitForTimeout(60); } await P.waitForTimeout(700); continue; }
    if (await P.$('.qadult:not([hidden]) .qok')) { await P.waitForTimeout(700); sawDot = sawDot || !!(await P.$('.qadult:not([hidden]) .kkmic'));
      if(process.env.SHOT && sawDot && !P.__shot){ P.__shot = 1; await P.screenshot({path:process.env.SHOT+'/mic-1366.png'}); await P.setViewportSize({width:390,height:844}); await P.waitForTimeout(500); await P.screenshot({path:process.env.SHOT+'/mic-390.png'}); await P.setViewportSize({width:1366,height:768}); await P.waitForTimeout(500); } await P.click(r===3?'.qno':'.qok', {force:true, timeout:3000}).catch(()=>{}); r++; await P.waitForTimeout(900); continue; }
    if (await P.$('.qgo.in')) { await P.click('.qgo', {force:true, timeout:3000}).catch(()=>{}); await P.waitForTimeout(450); continue; }
    await P.waitForTimeout(250); }
  ok(sawDot, 'the glowing microphone shows while he practices');
  await P.waitForTimeout(1500); const L = await P.evaluate(()=>__kriah.Store.library());
  ok(L && L.clips>0 && L.readers>0 && Object.keys(L.steps).length>0, 'the Voice Library counts the recordings and readers, with no names: '+JSON.stringify({clips:L&&L.clips, readers:L&&L.readers}));
  await P.waitForTimeout(3000);
  const res = await (await fetch('http://127.0.0.1:8085/v1/projects/demo-kriah/databases/kriyah/documents/clips?pageSize=50', {headers:{Authorization:'Bearer owner'}})).json();
  const docs = res.documents || []; ok(docs.length >= 2, docs.length+' recordings saved on the server');
  const keys = [...new Set(docs.flatMap(d=>Object.keys(d.fields)))].sort().join(',');
  ok(keys === 'at,item,mark,ms,path,say,step,type', 'recordings carry no name, account or class ('+keys+')');
  ok(docs.some(d=>d.fields.mark.stringValue==='WRONG') && docs.some(d=>d.fields.mark.stringValue==='RIGHT'), 'the adult\'s tap (Right / Not yet) is saved with the recording');   // today's lesson marks RIGHT or WRONG (the old practice's STUCK picker is gone)
  const X = await open(); await account(X, 'other@example.com'); ok(!/Moshe/.test(await X.textContent('#app')), 'another parent does not see him');
  // a tutor or the other parent joins with a code the parent makes
  await P.goto(P.url().split('#')[0]); await P.waitForSelector('.kkdock [data-kk=grownups], .kktop [data-kk=grownups]'); await P.click('[data-kk=grownups]', {force:true}); await P.waitForSelector('[data-share]'); await P.click('[data-share]');
  await P.waitForFunction(()=>{ const e=document.querySelector('[data-shown]'); return e && !e.hidden && e.textContent.length>=6; });
  const share = (await P.textContent('[data-shown]')).trim(); ok(/^[A-Z2-9]{6}$/.test(share), 'the parent makes a code for a tutor: '+share);
  await X.fill('#sc', 'WRONG3'); await X.click('#joinb'); await X.waitForFunction(()=>/not found/.test(document.getElementById('err4').textContent)); ok(true, 'a wrong tutor code is refused kindly');
  await X.fill('#sc', share); await X.click('#joinb'); await KK.mic(X); await X.waitForSelector('.kkdock [data-boy]');
  ok(/Moshe/.test(await X.textContent('.kkdock')), 'the tutor typed the code at sign-up, passed the microphone check, and sees his shield');
  await X.click('[data-kk=grownups]', {force:true}); await X.waitForFunction(()=>document.querySelector('.boys') && /Moshe/.test(document.querySelector('.boys').textContent));
  ok(!!(await X.$('[data-step]')) && !(await X.$('[data-rm]')), 'the tutor sees him, can practice, and cannot erase him');
  await X.click('[data-step]'); await X.click('[data-step]'); await X.waitForFunction(()=>!/Moshe/.test(document.getElementById('app').textContent));
  ok(true, 'the tutor can step away');
  // the principal: makes the school, a rebbe adds his class with its code, the principal sees every class on one page
  const H = await open(); await account(H, 'head@example.com', 'rebbe'); await H.click('#jskip'); await H.waitForSelector('#sn'); await H.fill('#sn','Our School'); await H.click('#adds'); await H.waitForSelector('[data-school]');
  const scode = (await H.$$eval('.code', es=>es.map(e=>e.textContent.trim()))).pop();
  ok(/^[A-Z2-9]{6}$/.test(scode), 'the principal made a school: '+scode);
  await R.click('[data-go=boys]'); await R.waitForSelector('[data-class]'); await R.click('[data-class]'); await R.waitForSelector('#schc');
  await R.fill('#schc','WRONG4'); await R.click('#lnk'); await R.waitForFunction(()=>/not found/.test(document.getElementById('err6').textContent)); ok(true, 'a wrong school code is refused kindly');
  await R.fill('#schc', scode); await R.click('#lnk'); await R.waitForSelector('#unl'); ok(/Our School/.test(await R.textContent('.schoolline')), 'the rebbe added his class to the school');
  await P.evaluate(async()=>{ const b=(await KriahStore.boys())[0];
    await KriahStore.putSummary(b.id, {top:[{type:'EAR',t:'Hearing sounds',where:'with no page'}], step:'Letters', stepId:'let', g:5, y:2, r:3, sessions:9, best:4, checkup:true, day:1, rank:"King's Guest", signs:['Hearing sounds, even with no page'], move:'steady'}); });
  await H.click('[data-school]'); await H.waitForSelector('table.school');
  const sp = await H.textContent('#app');
  ok(/Kitah Alef/.test(sp) && /Moshe/.test(sp) && /Hearing sounds, even with no page/.test(sp), 'the principal sees the class and the boy with a sign worth checking');
  ok((await H.textContent('table.school td.warn')).trim()==='1', 'the principal sees one boy with no new step in 3 weeks');
  if(process.env.SHOT){ await H.screenshot({path:process.env.SHOT+'/school-1366.png', fullPage:true}); await H.setViewportSize({width:390,height:844}); await H.screenshot({path:process.env.SHOT+'/school-390.png', fullPage:true}); await H.setViewportSize({width:1366,height:768}); }
  ok(!(await H.$('[data-cboy]')) && !(await H.$('[data-boy]')), 'the principal sees, but has no practice buttons');
  await R.click('#unl'); await R.click('#unl'); await R.waitForSelector('#schc');
  await H.click('[data-go=boys]'); await H.waitForSelector('[data-school]'); await H.click('[data-school]'); await H.waitForFunction(()=>/No classes yet/.test(document.getElementById('app').textContent));
  ok(true, 'when the rebbe takes his class out, the principal no longer sees it');
  await X.click('[data-go=signout]'); await X.waitForSelector('.kkdock [data-kk=signin]'); ok(true, 'sign out goes back to the welcome gate');
  ok(errs.length===0, 'no page errors '+errs.join(' | '));
  await b.close(); srv.close();
})().catch(e=>{ console.log('FAIL', e.message.split('\n')[0]); process.exit(1); });
