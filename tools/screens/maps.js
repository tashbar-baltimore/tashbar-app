/* THE MAP TOWER look harness (Games row G-E6, docs/games/designs/G-E6.md; gates 2, 3 and 6): a made-up Grade 3 boy plays levels of
   The Map Tower on the kid page with the real kit files (three.js, pictures, models, sounds) served; pictures of the story, the map,
   an item, a focused key, a landing and a miss, at Chromebook and phone size. Pictures go to OUT (default: a folder in the system
   temp folder), never into the project (master prompt: no screenshots stored in the project).
   Run: node tools/screens/maps.js                 (levels A1 and A3)
        LV=A2,B1 node tools/screens/maps.js        (other levels)
        FLAT=1 node tools/screens/maps.js          (reduced motion: the flat version) */
const P=require('path').join(__dirname,'..','..')+'/';
const OUT=process.env.OUT||require('path').join(require('os').tmpdir(),'map-tower-shots'), EXTRA=process.env.QUERY||'';
const fs=require('fs'),path=require('path'),vm=require('vm'); fs.mkdirSync(OUT,{recursive:true});
const { chromium } = require('playwright'); const B=require(P+'tests/lib/build.js'), FAKE=require(P+'tools/audit/fake.js');
const { createRuntime } = require(P+'server/runtime.js');
const rt=createRuntime({store:{books:{},props:{}}});
const VIEW=JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES.maps; G.id = "maps"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GM3", 3, "2026-12-08"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
const TYPES={'.js':'text/javascript','.webp':'image/webp','.glb':'model/gltf-binary','.ogg':'audio/ogg','.mp3':'audio/mpeg','.png':'image/png'};
(async()=>{ const K=B.kid(), br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 for (const [nm,w,h] of [['wide',1366,768],['phone',390,844]]) {
  const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:process.env.FLAT?'reduce':'no-preference'}); await ctx.addInitScript(FAKE,{tools:K.tools,parts:K.parts}); await ctx.addInitScript('window.__LV='+JSON.stringify(process.env.LV||'A1,A3'));
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e).slice(0,200)));
  await pg.route('**/*', r=>{ const u=new URL(r.request().url()); if(u.href==='http://app.test/') return r.fulfill({contentType:'text/html',body:K.page});
    const m=u.pathname.match(/^\/(vendor|pics|models|sounds)\/(.+)$/); if(u.host==='app.test'&&m){ const f=m[1]==='vendor'?P+'web/vendor/'+m[2]:P+'art/'+m[1]+'/'+m[2]; if(fs.existsSync(f)) return r.fulfill({body:fs.readFileSync(f),contentType:TYPES[path.extname(f)]||'application/octet-stream'}); }
    return r.abort(); });
  await pg.goto('http://app.test/'+(EXTRA?'?'+EXTRA:'')); await pg.waitForFunction(()=>window.TLGAME&&window.TLGAME.has&&TLGAME.has('maps')&&typeof A!=='undefined'&&typeof SRV!=='undefined',null,{timeout:180000});
  let done=false; const runP=pg.evaluate(async(V0)=>{ const out={bad:[],log:[]}, bad=m=>out.bad.push(m), sleep=ms=>new Promise(x=>setTimeout(x,ms)), Q=s=>document.querySelector(s);
   const V=JSON.parse(JSON.stringify(V0)), orig=window.google.script.run;
   const chain=(okf,nof)=>new Proxy({},{get(_,k){ if(k==='withSuccessHandler')return f=>chain(f,nof); if(k==='withFailureHandler')return f=>chain(okf,f); if(k==='withUserObject')return ()=>chain(okf,nof);
     return (...a)=>setTimeout(()=>{ if(k==='gcMine')return okf&&okf(JSON.parse(JSON.stringify(V))); if(k==='gcStart')return okf&&okf({ok:true,id:'mtest'+Math.random().toString(36).slice(2,10)});
       if(k==='gcSave')return okf&&okf({ok:true,paid:[],cents:0,qualified:true,newBest:false,best:5000,mastered:[],cur:V.cur,levels:V.levels,today:V.today,boss:{},masteredSkills:[]});
       return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); },20); }});
   window.google.script.run=chain(null,null);
   SRV.token='t'; A.st=loadStudent({id:'TEST-GM3',name:'Made-up Boy'}); A.st.grade=3; A.st.skills={}; A.st.balance=5; A.view='hub'; V.placed=true;
   window.__shots=[]; const shot=async(tag)=>{ window.__want=tag; while(window.__want) await sleep(50); };
   const waitFor=async(fn,ms)=>{const t=Date.now(); while(Date.now()-t<(ms||6000)){ if(fn())return true; await sleep(50);} return false; };
   const playing=()=>TLGAME.state()&&TLGAME.state().round&&!TLGAME.state().round.lock&&TLGAME.state().screen==='play';
   for (const lv of (window.__LV||'A1,A3').split(',')) { V.cur=lv; V.levels.forEach(l=>{ l.state=l.id===lv?'working':(l.id<lv?'mastered':'new'); });
    TLGAME.open('maps',{from:'test'}); if(lv==='A1'){ await waitFor(()=>Q('#tlg [data-tlg="go"]')||Q('#tlg [data-tlg="play"]')); await shot(lv+'-0-story'); }
    if(Q('#tlg [data-tlg="go"]')) Q('#tlg [data-tlg="go"]').click();
    if(!(await waitFor(()=>Q('#tlg [data-tlg="play"]')))){ bad(lv+': no map'); TLGAME.close(); continue; } if(lv==='A1') await shot(lv+'-1-map');
    Q('#tlg [data-tlg="play"]').click(); if(!(await waitFor(playing))){ bad(lv+': no round'); TLGAME.close(); continue; }
    await sleep(2500); let R=TLGAME.state().round; out.log.push(lv+' input '+R.input+' item '+JSON.stringify(R.item.d||R.item).slice(0,120)); await shot(lv+'-2-item');
    /* tap the right target through the core's world api */
    const a=String(R.item.a!=null?R.item.a:(R.item.d||[])[2]); const okw=await new Promise(res=>{ res(true); }); 
    const keys=[...document.querySelectorAll('#tlg [data-tlg="wt"]')]; out.log.push(lv+' keys '+keys.length);
    const wi=(R.world||[]).findIndex(t=>String(t.v)===a); const k=keys.find(b=>b.getAttribute('data-wt')===String(wi))||keys[0]; if(k){ k.focus(); await sleep(400); await shot(lv+'-3-focus'); k.click(); }
    await sleep(700); await shot(lv+'-4-fly'); await sleep(1800);
    if(await waitFor(playing)){ R=TLGAME.state().round; const kk=[...document.querySelectorAll('#tlg [data-tlg="wt"]')]; const a2=String(R.item.a!=null?R.item.a:(R.item.d||[])[2]); const wi2=(R.world||[]).findIndex(t=>String(t.v)===a2); const wrong=kk.find(b=>b.getAttribute("data-wt")!==String(wi2)); if(wrong){ wrong.click(); await sleep(900); await shot(lv+'-5-miss'); } }
    await sleep(3000); TLGAME.close(); await sleep(300); }
   return out; }, VIEW).catch(e=>({bad:['eval '+e]})).then(r=>{done=true; return r;});
  while(!done){ const t=await pg.evaluate(()=>window.__want).catch(()=>null); if(t){ await pg.screenshot({path:OUT+'/'+nm+'-'+t+'.png'}); await pg.evaluate(()=>{window.__want=null;}); } await new Promise(r=>setTimeout(r,80)); }
  const res=await runP;
  console.log(nm, JSON.stringify(res).slice(0,1500), 'errors', errs.length, errs.slice(0,4).join(' | '));
  await ctx.close(); }
 await br.close(); })();
