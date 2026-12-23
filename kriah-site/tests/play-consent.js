// STEP 4 (Meir 2026-12-22 1:59 PM ET): the microphone stays required; the permission to record (a) and the optional yes to train
// the listener (b) are separate screens; the microphone has a setup and a recovery; recordings follow the answers.
// Made-up grown-ups and readers only; the "voice" is Chromium's synthetic test tone (never a real child).
// Runs against the Firebase emulators; the Firebase browser files come from the npm package (FBDIR), not the internet:
//   npm pack firebase@10.14.1 && tar xzf firebase-10.14.1.tgz   (FBDIR=<that>/package)
//   npx firebase emulators:exec --only firestore,auth,storage --project demo-kriah "FBDIR=... node tests/play-consent.js"
// SHOTS=<folder> keeps a picture of each screen (scale 1, for your own look).
const {chromium} = require('playwright'); const KK = require('./kk.js'); const path = require('path'), http = require('http'), fs = require('fs');
const root = path.join(__dirname, '..', 'public'), art = path.join(__dirname, '..', '..', 'art'), FB = process.env.FBDIR, SHOTS = process.env.SHOTS;
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.ogg':'audio/ogg','.svg':'image/svg+xml'};
const cfg = 'window.KRIAH_FIREBASE={apiKey:"demo-key",authDomain:"demo-kriah.firebaseapp.com",projectId:"demo-kriah",storageBucket:"demo-kriah.appspot.com",database:"kriyah",bucket:"demo-kriah-kriyah",emulator:true};';
const srv = http.createServer((q,r)=>{ const u=decodeURIComponent(q.url.split('?')[0]); if(u==='/config.js'){ r.writeHead(200,{'content-type':'text/javascript'}); return r.end(cfg); }
  const f = u.startsWith('/sfx/') ? path.join(art, 'sounds', path.basename(u)) : u.startsWith('/art/') ? path.join(art, 'pics', path.basename(u)) : path.join(root, u==='/'?'index.html':u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); }
  r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(r); });
const ok = (c,m) => { if(!c){ console.log('FAIL', m); process.exitCode = 1; } else console.log('ok  ', m); };
const clips = async () => { const res = await (await fetch('http://127.0.0.1:8085/v1/projects/demo-kriah/databases/kriyah/documents/clips?pageSize=300', {headers:{Authorization:'Bearer owner'}})).json(); return res.documents || []; };
(async()=>{
  if(!FB || !fs.existsSync(path.join(FB, 'firebase-app.js'))){ console.log('FAIL FBDIR: the folder with firebase-app.js (see the top of this file)'); process.exit(1); }
  await new Promise(r=>srv.listen(0,r)); const url='http://localhost:'+srv.address().port+'/';
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required']}), errs = [];
  const open = async (w, h) => { const c = await b.newContext({viewport:{width:w,height:h}}), p = await c.newPage();
    await c.addInitScript(() => { const md = navigator.mediaDevices, real = md.getUserMedia.bind(md);   // the test turns the microphone "off" (blocked / missing) and on again
      md.getUserMedia = (o) => { const m = localStorage.getItem('test:mic'); if(m){ const e = new Error('test'); e.name = m; return Promise.reject(e); } return real(o); }; });
    p.on('pageerror', e=>errs.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    await p.route(/www\.gstatic\.com\/firebasejs\/[^/]+\/(firebase-[a-z]+\.js)/, r=>{ const n = r.request().url().match(/(firebase-[a-z]+\.js)/)[1]; r.fulfill({path:path.join(FB, n), contentType:'text/javascript'}); });
    await p.goto(url); return p; };
  const toLesson = async (p) => { if (await p.$('[data-go=court]')) await p.click('[data-go=court]'); await KK.toCourt(p); await KK.skipTour(p);   // today's lesson, through the read door
    await p.click(p.viewportSize().width>1000 ? '.kkdoor[data-door=read]' : '.kkdock [data-door=read]', {force:true}); };
  const shot = (p, tag) => SHOTS ? p.screenshot({path:path.join(SHOTS, tag+'.png')}) : null;
  const state = (p) => p.evaluate(async()=>{ const bs = await KriahStore.boys(); return Promise.all(bs.map(async x=>({name:x.name, S: await KriahStore.getState(x.id)}))); });
  const account = async (p, email, role) => { await KK.start(p, role); await p.waitForSelector('#su'); await p.fill('#em', email); await p.fill('#pw', 'test-pass-123'); await p.click('#su'); await p.waitForSelector('#bn, #bns'); };
  for (const [W, H, tag] of [[1366, 768, 'cb'], [390, 844, 'ph']]) {
    console.log(`-- ${W}x${H}`);
    // A. a parent signs up a made-up reader
    const P = await open(W, H); await account(P, `parent-${tag}@example.com`);
    await P.fill('#bn', 'Avi'); await P.click('[data-grade="1"]'); await P.click('#addb');
    await P.waitForSelector('[data-rec]'); await shot(P, tag+'-1-record');
    const a = await P.textContent('.joincard');
    ok(/What for/.test(a) && /How long/.test(a) && /Who hears it/.test(a) && /change this any time/.test(a), '(a) the permission to record says what, what for, how long, who hears it, and that it can change');
    ok(!/listener|train/i.test(a) && !/help other children/.test(a), '(a) says nothing about training or other children: that is its own question');
    ok(!(await P.$('#micon')) && !(await P.$('.joincard .gold')), '(a) is its own screen, before the microphone, with no answer picked for him (no gold button)');
    const fits = async () => P.evaluate(() => [...document.querySelectorAll('.joincard button')].every(x => { const r = x.getBoundingClientRect(); return r.width > 0 && r.right <= innerWidth + 1 && r.left >= -1; }));
    ok(await fits(), '(a) every answer fits the screen');
    await P.click('[data-rec=yes]'); await P.waitForSelector('[data-train]'); await shot(P, tag+'-2-train');
    const t = await P.textContent('.joincard');
    ok(/You may say no/.test(t) && /changes nothing for/.test(t), '(b) is separate, optional, and says no changes nothing for him');
    ok(!(await P.$('.joincard .gold')) && !(await P.$('[data-train].on')), '(b) has nothing picked: never assumed');
    // (b) left at "no"; the microphone blocked, then missing, then fixed
    await P.evaluate(() => localStorage.setItem('test:mic', 'NotAllowedError'));
    await P.click('[data-train=no]'); await P.waitForSelector('#micon'); await shot(P, tag+'-3-mic');
    ok(/must be on/.test(await P.textContent('.joincard')) && /Nothing he reads is recorded|His reading is recorded/.test(await P.textContent('#micrec')), 'the microphone step: required, and it says what is recorded');
    await P.click('#micon'); await P.waitForSelector('#micx:not([hidden])'); await shot(P, tag+'-4-blocked');
    ok(/blocked/.test(await P.textContent('#micx')) && !!(await P.$('#mictry')) && !(await P.$('#micskip')), 'microphone blocked: how to allow it, and Try again (no way around it on a signed-in copy)');
    await P.evaluate(() => localStorage.setItem('test:mic', 'NotFoundError')); await P.click('#mictry'); await P.waitForFunction(() => /No microphone was found/.test(document.getElementById('micx').textContent));
    ok(true, 'no microphone: it says to plug one in, and Try again');
    await P.evaluate(() => localStorage.removeItem('test:mic')); await P.click('#mictry');
    await P.waitForSelector('#micgo:not([hidden]):not([disabled])', {timeout:15000}); await shot(P, tag+'-5-heard');
    ok(/We heard him/.test(await P.textContent('#mics')), 'fixed: Try again listens, and it hears the test tone');
    await P.click('#micgo'); await P.waitForSelector('[data-start]'); await P.click('[data-start=new]'); await P.waitForSelector('.kkname, .kkdoor', {timeout:20000});
    let [A] = await state(P); const c = A.S.consent || {};
    ok(c.v === 3 && c.rec && c.rec.yes === true && c.rec.by === 'parent' && c.rec.at > 0, 'his record: the yes to record, by his parent, with its time');
    ok(c.train && c.train.yes === false && c.train.at > 0 && (c.log||[]).length === 1 && c.log[0].rec === true && c.log[0].train === false && /^[A-Za-z0-9]{20}$/.test(c.rk), 'his record: the no to the listener, with its time; both answers in the log; a random key (no name)');
    // B. scored cards, a grown-up judging, one deliberate miss; recordings carry train:false and his key
    await KK.adult(P); await P.waitForSelector('[data-go=consent]');
    ok(/Recording: yes/.test(await P.textContent('#app')), 'the grown-ups page shows Recording: yes, one tap to change it');
    await toLesson(P); await P.waitForSelector('.qgo.in, .qadult:not([hidden]) .qok', {timeout:20000});
    let r = 0; for (let n=0; n<260 && r<5; n++) {
      if (await P.$('.qorb:not(.on)')) { for (let i=0;i<3;i++) { await P.click('.qorb:not(.on)', {force:true, timeout:3000}).catch(()=>{}); await P.waitForTimeout(60); } await P.waitForTimeout(600); continue; }
      if (await P.$('.qadult:not([hidden]) .qok')) { await P.waitForTimeout(700); await P.click(r===2?'.qno':'.qok', {force:true, timeout:3000}).catch(()=>{}); r++; await P.waitForTimeout(900); continue; }
      if (await P.$('.qgo.in')) { await P.click('.qgo', {force:true, timeout:3000}).catch(()=>{}); await P.waitForTimeout(450); continue; }
      await P.waitForTimeout(250); }
    ok(r >= 5, `${r} scored cards judged by the grown-up (one Not yet on purpose)`);
    await P.waitForTimeout(3000);
    const mine = (await clips()).filter(d => d.fields.rk && d.fields.rk.stringValue === c.rk);
    ok(mine.length >= 3 && mine.every(d => d.fields.train.booleanValue === false), `${mine.length} recordings with his yes to record, each marked not for the listener`);
    ok(mine.some(d=>d.fields.mark.stringValue==='RIGHT') && mine.some(d=>d.fields.mark.stringValue!=='RIGHT'), 'the grown-up\'s Right and Not yet are on the recordings');
    const L = await P.evaluate(()=>KriahStore.library()); ok(!L || !L.clips, 'the listener\'s library counts none of his (he said no to the listener)');
    // B2. the microphone goes off in the middle of today's lesson (unplugged): he is told, the lesson stops (saved), Try again brings him back
    await P.click('.qx', {force:true}).catch(()=>{}); await KK.toCourt(P); await toLesson(P); await P.waitForSelector('.qgo.in, .qadult:not([hidden]) .qok, .qorb', {timeout:20000});
    await P.evaluate(() => { const t = KriahVoice.stream && KriahVoice.stream.getAudioTracks()[0]; t.onended(); });
    await P.waitForSelector('.micneed', {timeout:8000}); await shot(P, tag+'-5b-midlost');
    ok(/The microphone went off/.test(await P.textContent('.micneed h2')) && /unplugged or turned off/.test(await P.textContent('#mich')) && !(await P.$('.qx')), 'the microphone went off mid-lesson: he is told what happened (unplugged), and the lesson stopped');
    await P.click('#mtry'); await P.waitForSelector('.qgo.in, .qadult:not([hidden]) .qok, .qorb', {timeout:20000});
    ok(await P.evaluate(() => KriahVoice.on && !document.querySelector('.micneed')), 'Try again: back in today\'s lesson, listening');
    // C. save, close, reopen: his progress and his answers are there, and he is not asked again
    const before = await P.evaluate(() => Object.keys((window.__kriah.K.S.sys||{}).r||{}).length);
    await P.reload(); await P.waitForSelector('[data-boy]'); await P.click('[data-boy]', {force:true}); await P.waitForSelector('.kkname, .kkdoor, [data-rec]', {timeout:20000});
    ok(!(await P.$('[data-rec]')), 'reopened: not asked again');
    const after = await P.evaluate(() => Object.keys((window.__kriah.K.S.sys||{}).r||{}).length);
    ok(before > 0 && after === before, `reopened: his progress came back (${after} skills)`);
    // D. the parent changes his mind: no more recording, and the change is in the log with its time
    await KK.adult(P); await P.click('[data-go=consent]'); await P.waitForSelector('[data-rec]'); await shot(P, tag+'-6-change');
    ok(/Now: his reading is recorded; not used for the listener/.test(await P.textContent('.joincard')), 'Recording page: says what is true now');
    await P.click('[data-rec=no]'); await P.waitForSelector('[data-go=consent]');
    ok(/Recording: no/.test(await P.textContent('#app')) && await P.evaluate(() => !KriahVoice.keep), 'after No: nothing is recorded');
    [A] = await state(P); ok(A.S.consent.log.length === 2 && A.S.consent.log[1].rec === false && A.S.consent.log[1].at > A.S.consent.log[0].at && A.S.consent.rec.yes === false && A.S.consent.train.yes === false, 'the log keeps every answer with its time');
    const n0 = (await clips()).length;
    await toLesson(P); await P.waitForSelector('.qgo.in, .qadult:not([hidden]) .qok', {timeout:20000});
    r = 0; for (let n=0; n<200 && r<2; n++) {
      if (await P.$('.qorb:not(.on)')) { await P.click('.qorb:not(.on)', {force:true, timeout:3000}).catch(()=>{}); await P.waitForTimeout(600); continue; }
      if (await P.$('.qadult:not([hidden]) .qok')) { await P.waitForTimeout(700); await P.click('.qok', {force:true, timeout:3000}).catch(()=>{}); r++; await P.waitForTimeout(900); continue; }
      if (await P.$('.qgo.in')) { await P.click('.qgo', {force:true, timeout:3000}).catch(()=>{}); await P.waitForTimeout(450); continue; }
      await P.waitForTimeout(250); }
    await P.waitForTimeout(2500); ok(r >= 1 && (await clips()).length === n0, 'he still reads with the microphone on, and nothing new is recorded');
    // E. a rebbe signs up a boy: only a parent may say yes; "ask later" records nothing and asks no training question
    const R = await open(W, H); await account(R, `rebbe-${tag}@example.com`, 'rebbe');
    await R.fill('#bns', 'Dov'); await R.click('#addb'); await R.waitForSelector('[data-rec=later]'); await shot(R, tag+'-7-rebbe');
    ok(/Only his parent or guardian may answer this/.test(await R.textContent('.joincard')), 'a rebbe sees: only his parent or guardian may answer');
    await R.click('[data-rec=later]'); await R.waitForSelector('#micon'); ok(!(await R.$('[data-train]')), 'no training question without a yes to record');
    await R.click('#micon'); await R.waitForSelector('#micgo:not([hidden]):not([disabled])', {timeout:15000}); await R.click('#micgo'); await R.waitForTimeout(2500);
    const [D] = await state(R); ok(D && !D.S.consent && !!D.S.consentLater, 'his record: no answer (only his parent gives one), nothing recorded, asked again another day');
    // F. a reader from before the split (one bundled agreement): asked (a) once before he reads
    await P.evaluate(async()=>{ const x = (await KriahStore.boys())[0], S = await KriahStore.getState(x.id); S.consent = {v:2, role:'parent', at:Date.now(), heard:true, saves:true}; await KriahStore.putState(x.id, S); });
    await P.reload(); await P.waitForSelector('[data-boy]'); await P.click('[data-boy]', {force:true}); await P.waitForSelector('[data-rec]', {timeout:20000});
    ok(true, 'a reader with the old bundled agreement is asked again, before he reads');
    await P.click('[data-rec=yes]'); await P.click('[data-train=yes]'); await P.waitForSelector('.kkname, .kkdoor', {timeout:20000});
    ok(await P.evaluate(() => KKConsent.canTrain(window.__kriah.K.S) && KriahVoice.keep), 'yes and yes: recorded, and the listener may learn from it');
    await P.context().close(); await R.context().close();
  }
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.slice(0,3).join(' | ') : ''));
  await b.close(); srv.close();
})().catch(e=>{ console.log('FAIL', e.message); process.exit(1); });
