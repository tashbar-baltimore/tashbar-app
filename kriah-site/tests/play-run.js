// SHIP 12-22: the grown-ups' corner and the Royal Run (public/grown.js, public/dash.js). A new boy, lesson 1, at 1366x768 and 390x844:
// - the grown-up's one key (bar.js, GATE) is in the same place on the gate, the courtyard, the lesson, the Run and the Garden; nothing else for the grown-up at the top;
// - the lesson's end card says "Run to the Garden!"; the Run shows a memory picture on the shield and two gates of letters he was taught;
// - a miss is quiet: the right gate glows, the lamp lights silver; every right one lights gold; 6 gates, then the Garden ring;
// - the courtyard after the Garden keeps its praise ("Great work today").  node kriah-site/tests/play-run.js [pictures folder]
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
const root=path.join(__dirname,'../public'),pics=path.join(__dirname,'../../art/pics'),shots=process.argv[2];
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/art/')?path.join(pics,path.basename(u)):path.join(root,u==='/'?'index.html':u);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r);});
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
(async()=>{ await new Promise(r=>srv.listen(0,r)); const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs=[];
 for(const W of [1366,390]){ const vp=W>1000?{width:1366,height:768}:{width:390,height:844};
  const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(W+': '+e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort()); await p.route(/\/sfx\//, r=>r.abort());
  await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
  const corner=()=>p.$eval('.kkbarkey',e=>{ const r=e.getBoundingClientRect(); return e.hidden?'hidden':Math.round(r.left)+','+Math.round(r.top); }).catch(()=>'none');   // GATE 12-22: the grown-up's one key (bar.js), bottom-left
  const seen=[];
  await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p); await p.waitForTimeout(800);
  seen.push(['courtyard', await corner()]); ok(!!(await p.$('.kkbarkey:not([hidden])')), W+': the grown-up\'s one key is there');
  await p.click(W>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true}); await p.waitForSelector('.qgo.in',{timeout:20000});
  seen.push(['lesson', await corner()]); ok(!!(await p.$('.qx.kkbk')), W+': the lesson\'s way out is under the grown-up\'s key');
  let n=0, label='';
  for(;n<400;n++){ const st=await p.evaluate(()=>({orb:!!document.querySelector('.qorb:not(.on)'), ok:!!document.querySelector('.qadult:not([hidden]) .qok'), tw:!!document.querySelector('[data-tw]:not([data-tw=""])'), other:!!document.querySelector('[data-tw=""]'), go:document.querySelector('.qgo.in:not([disabled])')?document.querySelector('.qgo').textContent:''}));
   if(st.orb){ if(/3 times/.test(st.go)) await p.click('.qgo',{force:true}); else for(let k=0;k<3;k++) await p.click('.qorb:not(.on)',{force:true}).catch(()=>{}); await p.waitForTimeout(400); continue; }
   if(st.tw||st.other){ await p.click(st.tw?'[data-tw]:not([data-tw=""])':'[data-tw=""]',{force:true}); await p.waitForTimeout(350); continue; }
   if(st.ok){ await p.click('.qok',{force:true}); await p.waitForTimeout(400); continue; }
   if(st.go){ if(/courtyard|Garden!/.test(st.go)){ label=st.go; break; } await p.click('.qgo',{force:true}); await p.waitForTimeout(250); continue; }
   await p.waitForTimeout(150); }
  ok(/Run to the Garden!/.test(label), W+': the end card says "Run to the Garden!" ('+label.trim()+')');
  await p.click('.qgo',{force:true}); await p.waitForSelector('.kkrun .kr-gate',{timeout:15000});
  seen.push(['run', await corner()]);
  ok(!!(await p.$('.kkrun .kr-shield img')), W+': the shield shows the memory picture');
  const taught=['א','בּ'], letters=new Set(); let k=0, missed=false;
  for(let t=0;t<200 && await p.$('.kkrun:not(.home)');t++){ const gs=await p.$$('.kkrun .kr-gate:not(.thru)'); if(gs.length<2){ await p.waitForTimeout(100); continue; }
   (await p.$$eval('.kkrun .kr-gate .tile bdi',xs=>xs.map(x=>x.textContent))).forEach(x=>letters.add(x));
   if(!missed){ await p.waitForTimeout(600); await p.click('.kkrun .kr-gate[data-right="0"]',{force:true}); missed=true; await p.waitForTimeout(250);
    ok(!!(await p.$('.kkrun .kr-gate.hint[data-right="1"]')), W+': a miss is quiet: the right gate glows and waits'); if(shots) await p.screenshot({path:path.join(shots,'run-'+W+'-miss.png')}); }
   if(k===5) ok(!!(await p.$('.kkrun .kr-gate.royal:not(.thru)')), W+': the last gate is the Royal Gate (suspense)');
   await p.click('.kkrun .kr-gate[data-right="1"]:not(.thru)',{force:true}); k++; await p.waitForTimeout(520); }
  await p.waitForSelector('.kr-end.on',{timeout:8000}).catch(()=>{}); ok(!(await p.$('.kr-crown')), W+': a first run with a miss claims no record (no crown)');
  ok(k===6, W+': six gates ('+k+')'); ok([...letters].every(x=>taught.includes(x)), W+': only letters he was taught on the gates ('+[...letters].join(' ')+')');
  const lamps=await p.$$eval('.kr-lamps i',xs=>xs.map(x=>x.className)); ok(lamps.filter(x=>x==='silver').length===1 && lamps.filter(x=>x==='gold').length===5, W+': one silver lamp for the miss, gold for the rest ('+lamps+')');
  if(shots) await p.screenshot({path:path.join(shots,'run-'+W+'-home.png')});
  await p.waitForSelector('.kkring [data-g]',{timeout:20000}).then(()=>ok(true,W+': then the Garden')).catch(()=>ok(false,W+': then the Garden'));
  seen.push(['garden', await corner()]);
  ok(await p.evaluate(()=>(window.__kriah.K.S.runs||[]).length===1), W+': the run is kept (it never counts as reading)');
  await p.waitForTimeout(2500); { const r=await p.$eval('.kkringback',b=>{ const q=b.getBoundingClientRect(); return [q.left+q.width/2,q.top+q.height/2]; }); await p.mouse.click(r[0],r[1]); } await p.waitForSelector('.kkgames',{state:'detached',timeout:20000}); await p.waitForSelector('.kkdoor',{state:'attached',timeout:20000}); await p.waitForTimeout(1500);
  ok(/Great work|well done|yours/i.test(await p.textContent('.kkguide')), W+': back in the courtyard, the General still praises him ('+(await p.textContent('.kkguide')).trim().slice(0,60)+')');
  const spots=new Set(seen.map(x=>x[1])); ok(spots.size===1 && !spots.has('hidden') && !spots.has('none'), W+': the grown-up\'s key is in one place on every screen ('+seen.map(x=>x.join(' ')).join('; ')+')');
  await p.click('.kkbarkey',{force:true}).catch(()=>p.click('.kktop [data-door=grownups]',{force:true})); await p.waitForSelector('#app .panel',{timeout:15000}).then(()=>ok(true,W+': one tap on the key opens the grown-ups\' page')).catch(()=>ok(false,W+': the key opens the grown-ups\' page'));
  await p.close(); }
 ok(!errs.length, 'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
 await b.close(); srv.close(); process.exitCode=bad?1:0; })();
