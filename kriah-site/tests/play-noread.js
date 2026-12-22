// THE NO-READING TEST (WORLD-PLAN section 8, HoS 2026-12-17: "a 4 or 5 or 6-year-old kid ... who can't read ... probably can't read English either").
// A made-up boy, at Chromebook and phone size: the gate, the courtyard, a lesson (through its end), Catch the letter, and "Who is reading today?".
// Checks: every line the General shows him is also handed to the voice (say.js); the machine voice never says Hebrew,
// a letter's or a nekudah's name, or his name; the voice speaks; pointing at a door says its name; a first game opens
// with the hand that shows what to do; on "Who is reading today?" his shield is on his button; 0 page errors.
// Run: node kriah-site/tests/play-noread.js
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art');
// Hebrew words in English letters (REVIEW 2026-12-17): an English machine voice says them wrong, so it never says one. This list is the
// test's own (not say.js's): every picture word's meaning (quest.js says it aloud) that is a Hebrew word stays silent; English ones speak.
const HEBEN=/\b(Kriyah|Shabbos|Pesach|Purim|Chanukah|Torah|Siddur|Chumash|sefer|shofar|sukkah|challah|matzah|bimah|midbar|mon|tefillah|Abba|Zaidy|Moshe|Bereishis|Modeh|Shema|mitzvah|bracha)\b/i;
{ const SAY=require('../public/say.js').KKSay, src=fs.readFileSync(path.join(root,'course.js'),'utf8'), WPIC=eval('('+src.match(/const WPIC = (\{[^;]*\});/)[1]+')');
  const heb=Object.keys(WPIC).filter(m=>HEBEN.test(m)), en=Object.keys(WPIC).filter(m=>!HEBEN.test(m));
  const said=heb.filter(m=>SAY.machineOk(m+'!')), mute=en.filter(m=>!SAY.machineOk(m+'!'));
  ok(heb.length>=10 && !said.length, `the machine never says a Hebrew picture word (${heb.length} silent)${said.length?' (said: '+said.join(', ')+')':''}`);
  ok(!mute.length, `every English picture word is spoken (${en.length})${mute.length?' (silent: '+mute.join(', ')+')':''}`);
  const w=SAY.machineOk('Welcome to the Kriyah Kingdom! Every child here is royalty.'); ok(w && !/Kriyah/.test(w), 'the welcome is spoken without the Hebrew word ('+w+')'); 
  // a boy whose name is also a Hebrew word on the list (Moshe): his lines are still spoken, without his name, and the ceremony says "You are"
  SAY.name('Moshe'); const wd=SAY.machineOk('Well done, Moshe! A new jewel for your crown.'), rk=SAY.machineOk('Make way! Moshe is a Knight!'); SAY.name('');
  ok(wd==='Well done! A new jewel for your crown.' && rk==='Make way! You are a Knight!', `a boy named Moshe still hears his lines (${wd} / ${rk})`);
  // a name typed in Hebrew letters (משה): \b never saw it, so every line with his name was silent (REVIEW 2026-12-17)
  SAY.name('משה'); const hw=SAY.machineOk('Welcome back, משה! Tap the gold sign.'), hp=SAY.machineOk("משה's palace"); SAY.name('');
  ok(hw==='Welcome back! Tap the gold sign.' && hp==='Your palace', `a name typed in Hebrew is left out, the line still spoken (${hw} / ${hp})`); }
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg','.json':'application/json'};
const srv=http.createServer((q,r)=>{ const u=q.url.split('?')[0];
  const f=u.startsWith('/sfx/')?path.join(art,'sounds',path.basename(u)):u.startsWith('/art/')?path.join(art,'pics',path.basename(u)):u.startsWith('/lib/')?path.join(__dirname,'../../web/vendor/three',path.basename(u)):path.join(root,u==='/'?'index.html':u);
  if(!fs.existsSync(f)){ r.writeHead(404); return r.end(); } r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(r); });
const NAMES=/\b(Alef|Beis|Veis|Gimmel|Daled|Hei|Vov|Zayin|Ches|Tes|Yud|Kaf|Chaf|Lamed|Mem|Nun|Samech|Ayin|Pei|Fei|Tzadi|Kuf|Reish|Shin|Sin|Tuf|Suf|Kometz|Pasach|Chirik|Segol|Tzeirei|Cholam|Kubutz|Shuruk|Sheva|Chataf|Dagesh)\b/;
(async()=>{ await new Promise(r=>srv.listen(0,r)); const url='http://localhost:'+srv.address().port+'/?debug';
  const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs=[];
  for(const vp of [{width:1366,height:768},{width:390,height:844}]){ const p=await b.newPage({viewport:vp}); const W=vp.width;
    p.on('pageerror',e=>errs.push(W+': '+e.message)); await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    await p.addInitScript(()=>{ sessionStorage.setItem('kk:arrived','1'); window.__machine=[]; window.__given=[]; window.__shown=[];
      const sp=speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak=u=>{ __machine.push(u.text); try{ sp(u); }catch(e){} };
      let S; Object.defineProperty(window,'KKSay',{configurable:true, get:()=>S, set:v=>{ S=v; const f=v.speak.bind(v); v.speak=(t,h)=>{ __given.push(String(t)); return f(t,h); }; }});
      setInterval(()=>{ document.querySelectorAll('.kkscroll p').forEach(e=>{ const t=e.textContent.replace(/\s+/g,' ').trim(); if(t && !__shown.includes(t)) __shown.push(t); }); }, 80); });
    await p.goto(url); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p); await p.waitForTimeout(2500);
    // today's lesson, through to its end card
    await p.click(W>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true}); await p.waitForSelector('.qgo.in',{timeout:30000});
    for(let n=0;n<220;n++){ const st=await p.evaluate(()=>({end:!!document.querySelector('.qcard.end'), orb:!!document.querySelector('.qorb:not(.on)'), okb:!!document.querySelector('.qadult:not([hidden]) .qok'), go:!!document.querySelector('.qgo.in:not([disabled])')}));
      if(st.end) break;
      if(st.orb){ for(let k=0;k<3;k++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(60);} await p.waitForTimeout(500); continue; }
      if(st.okb){ await p.click('.qadult .qok',{force:true}); await p.waitForTimeout(900); continue; }
      if(st.go){ await p.click('.qgo',{force:true}); await p.waitForTimeout(900); continue; }
      await p.waitForTimeout(300); }
    await p.waitForTimeout(1500);
    const r=await p.evaluate(()=>({machine:__machine, given:__given, shown:__shown}));
    const missing=r.shown.filter(t=>!r.given.some(g=>g.replace(/\s+/g,' ').trim()===t));
    ok(r.shown.length>=8 && !missing.length, `${W}: every line the General shows (${r.shown.length}) goes to the voice${missing.length?' (not: '+missing.slice(0,3).join(' | ')+')':''}`);
    const badM=r.machine.filter(t=>/[\u0590-\u05FF]/.test(t) || NAMES.test(t) || /Moshe/.test(t) || /^Listen:/.test(t) || HEBEN.test(t));
    ok(!badM.length, `${W}: the machine voice never says Hebrew, a letter's or nekudah's name, a Hebrew sound or his name${badM.length?' (said: '+badM.slice(0,3).join(' | ')+')':''}`);
    ok(r.machine.length>=5, `${W}: the voice speaks (${r.machine.length} lines)`);
    // Catch the letter, his first round: the hand shows him what to do
    await p.goto(url); await p.waitForSelector('[data-boy], .kkname, .kkdoor',{timeout:20000}); if(await p.$('[data-boy]')) await p.click('[data-boy]',{force:true}); await KK.passGate(p); await KK.garden(p,'catch'); await p.waitForSelector('.crownbox');
    ok(await p.waitForSelector('.kkhand.on',{timeout:4000}).then(()=>true,()=>false), `${W}: Catch the letter opens with the hand that shows what to catch`);
    await p.waitForTimeout(3500); ok((await p.$$('.orb')).length>0, `${W}: then the game starts`);
    // the ear on the game says the game's direction again, not the courtyard's last line (REVIEW 2026-12-17)
    await p.evaluate(()=>{ __given.length=0; }); await p.click('#kkear',{force:true}).catch(()=>{});
    ok(await p.waitForFunction(()=>__given.some(t=>/Catch this one/.test(t)), null, {timeout:3000}).then(()=>true,()=>false), `${W}: the ear in Catch says "Catch this one! Not this one!" again`);
    // "Who is reading today?": he finds himself by his shield
    await p.evaluate(async()=>{ const K=__kriah.K; KriahHeart.setShield(K.S,'lion'); const bs=await __kriah.Store.boys(); await __kriah.Store.putSummary(bs[0].id, __kriah.summaryOf()); await __kriah.Store.putState(bs[0].id, K.S); });
    await p.goto(url); await p.waitForSelector('[data-boy]',{timeout:20000});
    ok(!!await p.$('[data-boy] .kkshield'), `${W}: his own shield is on his button at "Who is reading today?"`);
    // on a touch screen the first tap on a door says its name and makes it glow; the same tap again goes (WORLD-PLAN 8.2)
    const touch=sel=>p.evaluate(s=>{ const e=[...document.querySelectorAll(s)].find(x=>x.offsetParent) || document.querySelector(s); const r=e.getBoundingClientRect();
      e.dispatchEvent(new PointerEvent('pointerdown',{pointerType:'touch',bubbles:true,cancelable:true,button:0,clientX:r.x+r.width/2,clientY:r.y+r.height/2})); }, sel);
    await p.click('[data-boy]',{force:true}); await KK.passGate(p); await p.waitForTimeout(2500); await p.evaluate(()=>{ __machine.length=0; });
    await KK.openDoors(p); const gsel=W>1000?'.kkdoor[data-door=garden]':'.kkdock [data-door=garden]';
    if(W>1000){ await p.waitForTimeout(800); await p.hover('.kkdoor[data-door=library]',{force:true}); await p.waitForTimeout(400); ok((await p.evaluate(()=>__machine.slice())).includes('Library'), `${W}: pointing at a door says its name`); await p.mouse.move(0,0); await p.evaluate(()=>{ __machine.length=0; }); }   // an open door: before his lesson a shut one is part of the painting (CLEAR)
    await touch(gsel); await p.waitForTimeout(700);
    const t1=await p.evaluate(s=>({arm:!!document.querySelector(s+'.kkarm'), going:!!document.querySelector('[data-going]'), said:__machine.slice()}), gsel);
    ok(t1.arm && !t1.going && t1.said.includes('Garden'), `${W}: touch: the first tap on the Garden door says "Garden" and makes it glow; he stays (${JSON.stringify(t1)})`);
    await touch(gsel); ok(await p.waitForSelector('[data-g]',{timeout:8000}).then(()=>true,()=>false), `${W}: touch: the same door tapped again takes him into the Garden`);
    await touch('[data-g=catch]'); await p.waitForTimeout(500); ok(!!await p.$('[data-g=catch].kkarm') && !await p.$('.crownbox'), `${W}: touch: a garden game's first tap says its name and glows`);
    await touch('[data-g=catch]'); ok(await p.waitForSelector('.crownbox',{timeout:8000}).then(()=>true,()=>false), `${W}: touch: the second tap starts the game`);
    // walking into the Treasury, My palace and the Library: the General says where he is (VOICE-LINES room-*)
    for(const [d,want] of [['treasury','Your treasure!'],['map','Your palace!'],['library','Your library!']]){
      await p.goto(url); await p.waitForSelector('[data-boy], .kkdoor',{timeout:20000}); if(await p.$('[data-boy]')) await p.click('[data-boy]',{force:true}); await KK.passGate(p); await p.waitForTimeout(2500);
      await p.evaluate(()=>{ __given.length=0; __machine.length=0; }); await p.click(W>1000?`.kkdoor[data-door=${d}]`:`.kkdock [data-door=${d}]`,{force:true});
      const got=await p.waitForFunction(w=>__given.some(t=>t.startsWith(w)) && __machine.some(t=>t.startsWith(w)), want, {timeout:10000}).then(()=>true,()=>false);
      ok(got, `${W}: walking into ${d} the General says "${want} ..." aloud`);
      if(d==='treasury'){ await p.waitForTimeout(400); const vis=await p.$eval('#kkear',e=>!e.hidden && e.getBoundingClientRect().width>40).catch(()=>false); await p.evaluate(()=>{ __given.length=0; });
        if(vis) await p.click('#kkear'); const again=await p.waitForFunction(w=>__given.some(t=>t.startsWith(w)), want, {timeout:3000}).then(()=>true,()=>false);
        ok(vis && again, `${W}: a screen with no General has the ear, and a tap says the line again`); } }
    // the one-minute race, his first time: the hand shows him first and the clock waits; the end is spoken (WORLD-PLAN 8.4, 8.5)
    if(W>1000){ await p.evaluate(()=>{ const si=window.setInterval; window.__si=si; window.setInterval=(f,ms,...a)=>si(f, ms===1000?100:ms, ...a); });   // the race's clock runs 10 times faster here (the whole race: 6 seconds)
      await p.evaluate(()=>{ const K=__kriah.K, d=Math.floor(Date.now()/864e5)-1; K.BANK.filter(i=>i.step!=='ear').slice(0,12).forEach(i=>{ K.record(i.id,true,null,900,d-2); K.record(i.id,true,null,900,d); }); K.S.races=[];
        __given.length=0; const g=document.createElement('button'); g.dataset.go='race'; document.getElementById('app').appendChild(g); g.click(); });
      const shown=await p.waitForSelector('.kkhand.on',{timeout:4000}).then(()=>true,()=>false), t0=await p.$eval('.timer',e=>e.textContent).catch(()=>'');
      await p.waitForTimeout(1500); const t1=await p.$eval('.timer',e=>e.textContent).catch(()=>'');
      ok(shown && t0==='60' && t1==='60', `${W}: the race opens with the hand showing what to do, and the clock waits (${t0}/${t1})`);
      await p.waitForFunction(()=>!document.querySelector('.kkhand'),null,{timeout:15000}).catch(()=>{}); await p.waitForTimeout(2500);
      ok(+(await p.$eval('.timer',e=>e.textContent).catch(()=>'60'))<60, `${W}: then the clock runs`);
      await p.evaluate(()=>{ __given.length=0; }); await p.click('#kkear').catch(()=>{});
      ok(await p.waitForFunction(()=>__given.some(t=>t==='Read it out loud! Fast, before the clock!'),null,{timeout:3000}).then(()=>true,()=>false), `${W}: the ear says the hand's whole instruction again`);
      const said=await p.waitForFunction(()=>__given.some(t=>/Well done|A new best/.test(t)),null,{timeout:20000}).then(()=>true,()=>false);
      ok(said, `${W}: the race's end is spoken`); await p.evaluate(()=>{ window.setInterval=window.__si; }); }
    await p.close(); }
  ok(!errs.length, 'no page errors'+(errs.length?' ('+errs.slice(0,3).join(' | ')+')':''));
  await b.close(); srv.close(); process.exit(bad?1:0); })();
