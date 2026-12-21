// A boy far along in the 67-lesson course (a v2 record) keeps his place in the new course; the lessons the new course put before
// his place are offered to the grown-up as "A catch-up lesson (N left)", an extra that never moves his place (FIX-PROMPT GATE 1).
//   node kriah-site/tests/play-catchup.js
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':'text/html'});fs.createReadStream(f).pipe(r);});
const door=(p,d)=>p.click(((p.viewportSize()||{}).width>1000?'.kkdoor[data-door=':'.kkdock [data-door=')+d+']',{force:true});
const OLD=require('./fixtures/course-v2-ids.json');
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
const url='http://localhost:'+srv.address().port+'/';
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const W=vp.width;const p=await b.newPage({viewport:vp, reducedMotion:'reduce'});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto(url);await KK.start(p,'parent');await KK.named(p,'Moshe');await KK.passGate(p);
 // his saved record: the 67-lesson course, the first 56 lessons done (through n:katan)
 await p.evaluate(ids=>{ const db=JSON.parse(localStorage.getItem('kriahsite:db')); Object.values(db.states).forEach(S=>{ const t=Math.floor(Date.now()/864e5), done={}; ids.forEach(id=>done[id]=t-3);
   S.checkupDone=true; S.sessions=40; S.course={at:ids.length,v:2,done,tries:{},h:{}}; }); localStorage.setItem('kriahsite:db', JSON.stringify(db)); }, OLD.slice(0,56));
 await p.goto(url); await p.waitForSelector('[data-boy], .kkname, .kkdoor',{timeout:20000}); if(await p.$('[data-boy]')) await p.click('[data-boy]',{force:true}); await KK.passGate(p); await p.waitForTimeout(2000);
 const before=await p.evaluate(()=>({at:KriahCourse.at(window.__kriah.K.S), cu:KriahCourse.catchUp(window.__kriah.K.S)}));
 ok(before.at>=90 && before.cu.length>0 && before.cu.every(i=>i<before.at), W+': his place is lesson '+(before.at+1)+'; '+before.cu.length+' catch-up lessons, all before it');
 await p.click('.kktop [data-door=grownups]',{force:true}); await p.waitForSelector('#app .panel h2',{timeout:15000});
 const gold=await p.$$eval('#app .gold',xs=>xs.map(x=>x.textContent.trim())), cb=await p.$('[data-go=catchup]');
 ok(gold.length===1 && gold[0]==="Today's lesson" && cb && /A catch-up lesson \(\d+ left\)/.test(await cb.textContent()), W+': one gold "Today\'s lesson"; a plain catch-up button beside it');
 await p.screenshot({path:out+'/catchup-adult-'+W+'.png'});
 await cb.click(); ok(await p.waitForSelector('.qgo.in',{timeout:20000}).then(()=>true,()=>false), W+': the catch-up button opens a lesson');
 await p.waitForTimeout(600); await p.screenshot({path:out+'/catchup-lesson-'+W+'.png'});
 const after=await p.evaluate(()=>KriahCourse.at(window.__kriah.K.S)); ok(after===before.at, W+': his place did not move ('+(after+1)+')');
 await p.close();}
ok(!errs.length,'no page errors '+errs.join('|')); await b.close();srv.close(); if(bad){console.log('FAIL');process.exit(1);} console.log('ok   catch-up offered, his place kept');})();
