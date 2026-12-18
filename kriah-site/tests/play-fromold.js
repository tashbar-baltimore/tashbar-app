// A boy who practiced on the live site before the course (an old record: the checkup done, practices, items; no course record)
// is never sent back to Alef: his golden door and the grown-up's gold button open placement ("Find his place"); when placement
// ends he starts where it says, and from then on his golden door opens his lesson. A new boy is not touched. (PROMPT tonight's goal 4.)
//   node kriah-site/tests/play-fromold.js
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':'text/html'});fs.createReadStream(f).pipe(r);});
const door=(p,d)=>p.click(((p.viewportSize()||{}).width>1000?'.kkdoor[data-door=':'.kkdock [data-door=')+d+']',{force:true});
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
const url='http://localhost:'+srv.address().port+'/';
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const W=vp.width;const p=await b.newPage({viewport:vp, reducedMotion:'reduce'});p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n').slice(1,3).join(' ')));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto(url);await KK.start(p,'parent');await KK.named(p,'Moshe');await KK.passGate(p);
 ok(!await p.evaluate(()=>window.__kriah.K.S.fromOld), W+': a new boy is not marked as coming from before');
 // make his saved record the live site's kind: the old checkup done, 12 practices, items read; no course, no one record
 await p.evaluate(()=>{ const db=JSON.parse(localStorage.getItem('kriahsite:db')); Object.values(db.states).forEach(S=>{ const K=window.__kriah.K, t=Math.floor(Date.now()/864e5);
   delete S.course; delete S.sys; delete S.heart; delete S.withToday; S.checkupDone=true; S.sessions=12; S.items={}; K.BANK.slice(0,12).forEach(i=>{ S.items[i.id]={h:[{ok:true,day:t-3}]}; }); });
   localStorage.setItem('kriahsite:db', JSON.stringify(db)); });
 await p.goto(url); await p.waitForSelector('[data-boy], .kkname, .kkdoor',{timeout:20000}); if(await p.$('[data-boy]')) await p.click('[data-boy]',{force:true}); await KK.passGate(p); await p.waitForTimeout(2600);
 ok(await p.evaluate(()=>window.__kriah.K.S.fromOld===1), W+': a boy with an old record and no course is marked as coming from before');
 const g=(await p.textContent('.kkguide')||'').trim(); ok(/Show what you can read/.test(g), W+': the guide asks him to show what he reads ('+g+')');
 await door(p,'read'); ok(await p.waitForSelector('.place .answers',{timeout:15000}).then(()=>true,()=>false), W+': his golden door opens placement, not lesson 1');
 await p.screenshot({path:out+'/fromold-place-'+W+'.png'});
 await p.click('[data-go=home]'); await p.waitForSelector('.kkdoor',{timeout:20000}); await p.waitForTimeout(800); await p.click('.kktop [data-door=grownups]',{force:true}); await p.waitForSelector('#app .panel h2',{timeout:15000});
 const h=await p.textContent('#app .panel h2'), gold=await p.$$eval('#app .gold',xs=>xs.map(x=>x.textContent.trim()));
 ok(/find his place/i.test(h) && gold.length===1 && gold[0]==='Find his place', W+': the grown-up page: one gold button, "Find his place" ('+h+')');
 await p.screenshot({path:out+'/fromold-adult-'+W+'.png'});
 const sm=await p.evaluate(()=>window.__kriah.summaryOf()); ok(sm.at===undefined && /Finding his place/.test(sm.lesson), W+': his summary for his rebbe and parent: "'+sm.lesson+'", and no place in the course yet (the group lesson is not cut to Alef)');
 // placement: he reads the first 8 right, then slips; where it says he starts, he starts
 await p.click('[data-go=check]'); await p.waitForSelector('.place .answers',{timeout:15000});
 for(let k=0;k<400 && !await p.$('.placeend');k++){ const t=(await p.textContent('.place .big')).trim(); await p.click(k<8 || /^[\u05D0-\u05EA][\u05B8\u05BC]{1,2}$/.test(t)?'.place [data-a="1"]':'.place .answers [data-a="0"]:last-child'); await p.waitForTimeout(20); }   // he also reads the Kometz cards (בָּ, אָ: PLACE asks Kometz with the letters it is taught with)
 ok(!!await p.$('.placeend #placego'), W+': placement ends with "Start him at ..."');
 await p.click('#placego'); await p.waitForSelector('.kkdoor',{timeout:20000}); await p.waitForTimeout(2600);
 const st=await p.evaluate(()=>({old:window.__kriah.K.S.fromOld, at:KriahCourse.at(window.__kriah.K.S)}));
 ok(st.old===undefined && st.at>0, W+': after placement he is no longer marked, and starts past lesson 1 (lesson '+(st.at+1)+')');
 await door(p,'read'); ok(await p.waitForSelector('.qgo.in',{timeout:20000}).then(()=>true,()=>false), W+': now his golden door opens his lesson');
 await p.close();}
ok(!errs.length,'no page errors '+errs.join('|')); await b.close();srv.close(); if(bad){console.log('FAIL');process.exit(1);} console.log('ok   a boy from before finds his place');})();
