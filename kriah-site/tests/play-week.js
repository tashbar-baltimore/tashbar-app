// WEEK seat (PROMPT seat 4): one boy's real week, proven on the real screens. Three made-up boys, 7 days each, at phone size (390):
//   Moshe   starts at Alef ("He is just starting");
//   Dovid   reads some Hebrew: the checkup places him at Pasach (every letter and Kometz right; Pasach and every nekudah after it "Not yet");
//   Yosef   mixes Beis and Veis: knows the letters up to Samech (the checkup places him at Ayin); every Beis or Veis card he reads as the other one, until his second "Fix it" day.
// Each boy has his own browser, so what he did yesterday is saved on the device; each day the clock is set to that day (4 pm),
// he walks through his gate, the courtyard says what it says, he plays the golden door (warm-up + lesson, or a repair, or a
// land gate) to the end, and the grown-up opens the map's "In the course" card. Day 4 he does not come (a day missed).
// The story of every day is printed and written to OUT/week.md, with a picture of each screen at scale 1 (never in the repo).
//   node kriah-site/tests/play-week.js            BOYS=Dovid DAYS=7 SIZE=1366 OUT=/some/folder node kriah-site/tests/play-week.js
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
const C=require('../public/course.js'),T=require('../tools/item-check.js');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir();
const W=+(process.env.SIZE||390), VP=W>1000?{width:1366,height:768}:{width:W,height:844}, DAYS=+(process.env.DAYS||7), SPEED=+(process.env.SPEED||3), MISSED=4;
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):u.startsWith('/lib/')?path.join(__dirname,'../../web/vendor/three',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':f.endsWith('.png')?'image/png':'text/html'});fs.createReadStream(f).pipe(r);});
const bare = s => String(s||'').normalize('NFD').replace(/[\u0591-\u05C7]/g,'');
const hasBV = s => /[ב]/.test(bare(s));   // Beis or Veis on the card
const taughtBy = i => { const K=C.knownAfter(i); return w => w.split(/\s+/).filter(Boolean).every(x=>{ const cs=T.clusters(x); if(cs.length===1 && !/[\u05B0-\u05BB]/.test(cs[0].m)) return true; return C.can(x,K) && !(T.DOUBLE(x)&&!K.has('dagesh')); }); };
const BOYS=[
 {name:'Moshe', start:'new', expect:0, wrong:(heb,day,n)=>day===2 && n===2},   // one slip on day 2, the rest right
 {name:'Dovid', start:'place', miss:show=>/[\u05B0-\u05B7\u05B9-\u05BB]|\u05D5\u05BC/.test(show.normalize('NFD')),   /* every nekudah but Kometz is 'Not yet' (Pasach and on): a lone Pasach slip in a boy who reads Chirik is PLACE's lone hole, not this boy (WEEK 05:40) */ expect:C.SEQ.findIndex(s=>s.id==='n:pasach'), wrong:()=>false},
 {name:'Yosef', start:'place', miss:show=>/[עפףצץקרשת]/.test(bare(show)), expect:C.SEQ.findIndex(s=>s.id==='n:ע'), wrong:(heb,day,n,B)=>hasBV(heb) && (B.reps||0)<2, twin:true},   // he mixes until his second "Fix it" day: then he reads them right (the repair works)
].filter(B=>!process.env.BOYS || process.env.BOYS.split(',').includes(B.name));
const BASE=Date.UTC(2027,0,3,21,0,0);   // a Sunday, 4 pm in New York
const story=[];
(async()=>{await new Promise(r=>srv.listen(0,r)); const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
for(const B of BOYS){ const ctx=await b.newContext({viewport:VP, reducedMotion:'reduce'}), errs=[]; let first=true;
 story.push(`\n## ${B.name} (${B.start==='new'?'just starting':'placed by the checkup'})\n`);
 for(let day=1; day<=DAYS; day++){ const tag=`${B.name} day ${day}`;
  if(day===MISSED){ story.push(`- **Day ${day}:** he does not come.`); console.log('     '+tag+': missed'); continue; }
  await ctx.clock.setFixedTime(new Date(BASE+(day-1)*864e5));
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(tag+': '+e.message));
  await p.addInitScript(sp=>{ sessionStorage.setItem('kk:arrived','1'); const st=window.setTimeout; window.setTimeout=(f,d,...a)=>st(f,(d||0)/sp,...a); }, SPEED);
  const shot=k=>process.env.OUT ? p.screenshot({path:path.join(out,`week-${B.name}-d${day}-${k}.png`)}) : Promise.resolve();   // pictures only when asked for (OUT)
  await p.goto('http://localhost:'+srv.address().port+'/'); const D={day};
  if(first){ first=false; await KK.start(p,'parent'); 
   await p.waitForSelector('#bn'); await p.fill('#bn', B.name); await p.click('[data-grade="1"]'); await p.click('#addb'); await KK.mic(p);
   await p.waitForSelector('[data-start]',{timeout:20000}); await p.click(`[data-start=${B.start}]`);
   if(B.start==='place'){ let n=0; await p.waitForSelector('#fgo, .place .big',{timeout:20000}); if(await p.$('#fgo')){ await shot('intro'); D.intro=(await p.textContent('#app .panel')).replace(/\s+/g,' ').trim(); await p.click('#fgo'); } await p.waitForSelector('.place .big',{timeout:20000});
    for(; n<200 && await p.$('.place .big'); n++){ const show=await p.textContent('.place .big'); await p.click(B.miss(show)?'.place .answers [data-a="0"]:not([data-c])':'.place [data-a="1"]'); }
    await p.waitForSelector('#placego'); D.placed=(await p.textContent('.placeend')).replace(/\s+/g,' ').trim(); await shot('placed'); D.asked=n;
    await p.click('#placego'); } }
  await p.waitForSelector('[data-boy], .kkname, .kkdoor',{timeout:25000}); if(await p.$('[data-boy]')){ await p.waitForTimeout(600); D.who=true; await shot('who'); await p.click('[data-boy]',{force:true}); }
  await KK.passGate(p).catch(async e=>{ await shot('NOGATE'); D.nogate=await p.evaluate(()=>document.body.innerText.slice(0,300)); throw e; }); await p.waitForTimeout(800);
  const yard=await p.evaluate(()=>{ const g=document.querySelector('.kkguide'), d=document.querySelector('.kkdock [data-door=read], .kkdoor[data-door=read]'), S=window.__kriah.K.S;
    const day=(()=>{ const d=new Date(); return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5); })(), t=KriahSystem.today(S, day);
    return {guide:g?g.innerText.replace(/\s+/g,' ').trim():'', door:d?d.innerText.replace(/\s+/g,' ').trim():'', line:t.line, warm:t.warm.map(x=>x.show), repair:t.repair?t.repair.id:null, at:KriahCourse.at(S)}; });
  Object.assign(D, yard); await shot('yard');
  if(yard.repair) B.reps=(B.reps||0)+1;
  D.doorTxt=await p.evaluate(()=>{ const d=document.querySelector('.kkdock [data-door=read], .kkdoor[data-door=read]'); return d?(d.getAttribute('aria-label')||'')+' '+d.textContent:''; });
  if(day===1 && B.start==='place') ok(yard.at===B.expect, `${tag}: the checkup starts him at ${C.SEQ[B.expect].t} (he starts at ${C.SEQ[yard.at].t}; asked ${D.asked}): ${D.placed}`);
  if(day===1 && B.start==='new') ok(yard.at===0, `${tag}: a new boy starts at ${C.SEQ[0].t}`);
  // the golden door: play it to the end the way a parent beside him would tap
  await p.click(W>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true}); await p.waitForSelector('.qgo.in',{timeout:20000});
  D.banner=(await p.textContent('.qbanner')).replace(/\s+/g,' ').trim(); D.seen=[]; D.nos=[]; let reads=0, n=0, done=false, stuck=0, golds=0, adGone=0, shots={};
  for(;n<500;n++){
   const st=await p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out):not(.won):not(.slip)'), big=q&&q.querySelector('.qbig'), ad=document.querySelector('.qadult:not([hidden])');
    const vis=e=>{ const r=e.getBoundingClientRect(), cs=getComputedStyle(e); return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>0.05; };
    return {cls:q?q.className:'', heb:big&&!big.classList.contains('ear')&&!q.querySelector('.qtwins')&&!(ad&&/^Ask:/.test(ad.innerText.trim()))?(big.querySelector('.qfull')||big).textContent.trim():'',   /* an opening tile draws the plain letter, then the full one drops onto it (CLEAR-3): he sees the full one */   /* a look-alike beside it, or a "point to" card: decided / a rebbe question */ ad:ad?ad.innerText.trim():'', orb:!!document.querySelector('.qorb:not(.on)'), ok:!!document.querySelector('.qadult:not([hidden]) .qok'),
     tws:[...document.querySelectorAll('[data-tw]')].filter(vis).map(x=>({c:x.dataset.tw, t:x.textContent.trim()})), go:document.querySelector('.qgo.in:not([disabled])')?document.querySelector('.qgo').textContent:'',
     golds:[...document.querySelectorAll('.qgo.in:not(.gone), button.gold')].filter(vis).length}; });
   golds=Math.max(golds, st.golds); if(st.heb) D.seen.push(st.heb);
   const kind=(st.cls.match(/\b(meet|model|together|check|fixit|end|stretch|breathe)\b/)||[])[1]||(st.cls?'read':'');
   if(st.cls && kind!=='end' && kind!=='stretch' && kind!=='breathe' && !st.ad) adGone++;
   if(kind && !shots[kind]){ shots[kind]=1; await shot('card-'+kind); }
   if(st.orb){ for(let k=0;k<3;k++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(40);} await p.waitForTimeout(400); stuck=0; continue; }
   if(st.tws.length){ B.tw=(B.tw||0)+1; const bv=B.twin && B.tw%2 && st.tws.find(x=>/^TWIN:(ב\|בּ|בּ\|ב)$/.test(x.c));   /* every other slip the parent taps the Beis/Veis choice (when there is one), else "Something else" */ await p.click(bv?`[data-tw="${bv.c}"]`:'[data-tw=""]',{force:true}); await p.waitForTimeout(400); stuck=0; continue; }
   if(st.ok){ reads++; const no=B.wrong(st.heb, day, reads, B); if(no) D.nos.push(st.heb); await p.click(no?'.qno':'.qok',{force:true}); await p.waitForTimeout(no?500:450); stuck=0; continue; }
   if(st.go){ if(/courtyard|chest/i.test(st.go)){ done=true; break; } await p.click('.qgo',{force:true}); await p.waitForTimeout(250); stuck=0; continue; }
   if(++stuck>60){ await shot('STUCK'); break; }
   await p.waitForTimeout(150); }
  ok(done, `${tag}: "${D.banner}" plays to the end (${n} steps)`);
  { const want = yard.repair ? 'Fix it: '+C.skillName(yard.repair) : C.SEQ[yard.at].t; ok(D.doorTxt.includes(want) && D.banner.includes(want), `${tag}: the gold door names what he plays (door: "${D.doorTxt.trim()}", plays: "${D.banner}", want "${want}")`); }
  ok(golds<=1, `${tag}: one gold button at a time`);
  ok(!adGone, `${tag}: the grown-up has a line on every card (${adGone} without)`);
  const bad1=[...new Set(D.seen)].filter(x=>!taughtBy(yard.repair ? yard.at-1 : yard.at)(x));
  ok(!bad1.length, `${tag}: every card uses only what he has been taught (${bad1.join(' ')})`);
  if(done){ D.end=(await p.textContent('.qcard.end')).replace(/\s+/g,' ').trim(); D.praise=(await p.evaluate(()=>{ const a=document.querySelector('.qadult:not([hidden])'); return a?a.innerText.replace(/\s+/g,' ').trim():''; }));
   await shot('end'); if(/chest/i.test(await p.textContent('.qgo'))){ D.chest=true; await p.click('.qgo',{force:true}); for(let k=0;k<40 && !/courtyard/i.test(await p.textContent('.qgo').catch(()=>'')); k++){ await p.click('.qgo',{force:true}).catch(()=>{}); await p.waitForTimeout(300); } }
   await p.click('.qgo',{force:true}); await p.waitForSelector('.kkdoor',{timeout:15000}); }
  // the grown-up's card: the map's "In the course" card, as the parent reads it at the end of the day
  await p.waitForTimeout(600); D.after=await p.evaluate(()=>{ const S=window.__kriah.K.S; return {at:KriahCourse.at(S), next:KriahCourse.next(S), jewels:(S.sys.jewels||[]).map(j=>j.id+'@'+j.day), solid:Object.keys(S.sys.r).filter(id=>KriahSystem.state(S,id)==='solid'), rB:JSON.stringify(S.sys.r['L:בּ'])}; });
  await p.click('.kktop [data-door=grownups]',{force:true}).catch(()=>{}); await p.waitForTimeout(800);
  await p.evaluate(()=>{ const b=[...document.querySelectorAll('[data-go=map]')].find(x=>x.offsetParent); if(b) b.click(); }); await p.waitForTimeout(600);
  D.btns=await p.evaluate(()=>[...document.querySelectorAll('#app button')].filter(x=>x.offsetParent).map(x=>x.textContent.trim().slice(0,30)+'['+(x.dataset.go||x.id||'')+']').join(' | '));
  D.card=await p.evaluate(()=>{ const c=document.querySelector('.panel.course'); if(c) c.scrollIntoView(); return c?c.innerText.replace(/\n+/g,' | ').replace(/\s+/g,' ').trim():''; }); await shot('card');
  ok(!!D.card, `${tag}: the grown-up's "In the course" card is there${D.card?'':' (buttons: '+D.btns+')'}`);
  ok(!/\b(L|N|B|RU|PH|PS|rep):|undefined|NaN|null|\[object/.test(D.card+D.praise+D.guide), `${tag}: no codes or blanks on what the grown-up and the boy read`);
  ok(D.card.includes('Now: '+C.SEQ[D.after.at].t), `${tag}: the card says where he is now (${C.SEQ[D.after.at].t})`);
  ok(!done || /Done today: |He read today\. /.test(D.card), `${tag}: read in the evening, the card says what he did today`);
  ok(!/Today: /.test(D.card) || !done, `${tag}: the evening card never calls tomorrow's plan "Today"`);
  story.push(`- **Day ${day}:**${D.placed?` checkup (${D.asked} cards): "${D.placed}"`:''} courtyard: "${D.guide}" · door: "${D.door}" · plan: "${D.line}"${D.warm.length?` · warm-up (${D.warm.length}): ${D.warm.join(' · ')}`:''}`,
   `  - played "${D.banner}": ${[...new Set(D.seen)].length} things read${D.nos.length?`, Not yet on ${D.nos.join(' ')}`:''}; end: "${(D.end||'did not end').slice(0,140)}"${D.chest?' (a treasure chest)':''}`,
   `  - grown-up at the end: "${D.praise||''}"`, `  - card: "${D.card.slice(0,400)}"${(D.card.match(/Worth checking[^.]*\./)||[''])[0] ? ' ... ' + D.card.match(/Worth checking[^.]*\./)[0] : ''}`);
  console.log(`     ${tag}: ${D.guide.slice(0,70)} | ${D.banner} -> ${(D.end||'').slice(0,60)} | now ${C.SEQ[D.after.at].t}${D.after.next!==D.after.at?' (next: '+D.after.next+')':''}`);
  if(process.env.DEBUG) console.log(JSON.stringify(D.after), await p.evaluate(()=>{ const S=window.__kriah.K.S, Y=S.sys; return JSON.stringify({miss:(Y.miss||[]).slice(-6), reps:Y.reps, signs:Y.signs, k:Y.r['N:kometz'], v:Y.r['L:ב'], b:Y.r['L:בּ']}); })); B.days=(B.days||[]).concat([D]); await p.close(); }
 // the week as a whole: what a rebbe would expect of each boy
 const Ds=B.days||[], last=Ds[Ds.length-1];
 if(B.name==='Moshe') ok(last && last.after.at>=4, `Moshe: after a week of lessons with one slip he is ${C.SEQ[last.after.at].t} (lesson ${last.after.at+1})`);
 if(B.name==='Dovid') ok(Ds.some(d=>!d.repair && C.SEQ[d.at].check), 'Dovid: his week reaches a land gate ('+Ds.map(d=>d.banner).join(', ')+')');
 if(B.name==='Dovid'){ const most=Math.max(0,...Ds.map(d=>+((d.end||'').match(/(\d+) new crown jewels?/)||[0,0])[1])); ok(most<=6, `Dovid: what the checkup found he knew goes in his treasury quietly, never a pile of "new crown jewels" (most in a day: ${most}; WEEK W7)`); }
 if(B.name==='Yosef'){ ok(Ds.some(d=>d.repair), 'Yosef: mixing Beis and Veis brings a repair lesson ('+Ds.map(d=>d.repair||'-').join(', ')+')');
  ok(Ds.some(d=>/Beis|Veis/.test(d.card)), 'Yosef: the grown-up\'s card names Beis or Veis');
  { const k=Ds.findIndex((d,j)=>d.repair && /You have it/.test(d.end||'')); ok(k>=0 && Ds[k].after.at===Ds[k].at && Ds.slice(k+1).some(d=>!d.repair && /You have it/.test(d.end||'')), 'Yosef: a repair he passes sends him straight back to his lesson, and he passes it ('+Ds.map(d=>(d.repair?'fix ':'')+(/You have it/.test(d.end||'')?'P':'-')).join(' ')+')'); }
  ok(Ds.filter(d=>d.repair).every(d=>/^L:(ב|בּ)$/.test(d.repair)), 'Yosef: every repair he gets is Beis or Veis, never a skill he reads well ('+Ds.map(d=>d.repair||'-').join(', ')+')'); }
 ok(Ds.some(d=>d.day===MISSED+1) ? /welcome|back|tricky|today/i.test(Ds.find(d=>d.day===MISSED+1).guide) : true, `${B.name}: after the missed day the guide greets him (${(Ds.find(d=>d.day===MISSED+1)||{}).guide||''})`);
 ok(!errs.length, `${B.name}: no page errors ${errs.slice(0,3).join(' | ')}`);
 await ctx.close(); }
fs.writeFileSync(path.join(out,'week.md'), `# A week on the real screens (${W} wide, ${new Date().toISOString().slice(0,16)} UTC)\n`+story.join('\n')+'\n');
await b.close(); srv.close(); console.log('     the week: '+path.join(out,'week.md'));
if(bad){ console.log('FAIL '+bad); process.exit(1);} console.log('ok   a week of three boys plays'); })();
