const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const dist='' + (process.env.DIST || 'dist') + '';

const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.json':'application/json','.mp3':'audio/mpeg','.glb':'model/gltf-binary','.svg':'image/svg+xml','.woff2':'font/woff2','.ogg':'audio/ogg','.jpg':'image/jpeg'};
const rates=(process.env.RATES||'1,4,8,12').split(',').map(Number), HOLD=+(process.env.HOLD||140), GAP=+(process.env.GAP||120);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const rate of rates){const ctx=await b.newContext({viewport:{width:1366,height:768},deviceScaleFactor:1}),pg=await ctx.newPage(),errs=[];pg.on('pageerror',e=>errs.push(String(e).slice(0,120)));
await pg.addInitScript(()=>{if(window.speechSynthesis)window.speechSynthesis.speak=()=>{};});
await pg.addInitScript(b=>{window.__busy=0;const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>raf(t=>{if(window.__busy){const e=performance.now()+window.__busy;while(performance.now()<e){}}f(t);});},0);
await pg.route('**/*',r=>{const u=new URL(r.request().url());if(u.host==='v2.test'){const f=path.join(dist,decodeURIComponent(u.pathname.slice(1)));if(f.startsWith(dist)&&fs.existsSync(f))return r.fulfill({body:fs.readFileSync(f),contentType:T[path.extname(f)]||'application/octet-stream'});}return r.abort();});
await pg.goto('http://v2.test/games/snowline/index.html');await pg.waitForFunction(()=>window.__snow&&document.querySelector('#go'),null,{timeout:60000});

await pg.click('#go');await pg.waitForSelector('.gk-skip',{timeout:15000}).catch(()=>{});await pg.click('.gk-skip').catch(()=>{});
await pg.waitForFunction(()=>window.__snow.state().R,null,{timeout:60000});await pg.evaluate(()=>window.__snow.W.speed(40));await pg.evaluate(r=>{window.__busy=r;},rate);
let res=[];
for(let g=0;g<(+process.env.NG||4);g++){await pg.waitForFunction(()=>{const s=window.__snow.state();return !s.R||(s.armed&&window.__snow.W.gatesUp());},null,{timeout:120000});
 const s=await pg.evaluate(()=>{const s=window.__snow.state();return {cur:s.cur,words:window.__snow.W.stats().gates}});const right=await pg.evaluate(c=>window.__snow.B?null:null,s.cur);
 const rr=await pg.evaluate(c=>{try{return (window.__snow.B||window.SB).judge(c.lv,c.i,'').right}catch(e){return null}},s.cur);
 let lane=s.words.indexOf(rr);if(lane<0)lane=0;
 const fps=await pg.evaluate(()=>new Promise(r=>{const f0=window.__snow.W.stats().frames;setTimeout(()=>r((window.__snow.W.stats().frames-f0)),1000)}));
 const at0=await pg.evaluate(()=>window.__snow.W.lineLane());
 let taps=0,log=[];
 if(g>=1&&at0!==lane){for(let k=0;k<40;k++){const at=await pg.evaluate(()=>window.__snow.W.lineLane());if(at===lane)break;const key=at>lane?'ArrowLeft':'ArrowRight';const f0=await pg.evaluate(()=>window.__snow.W.stats().frames);
   await pg.keyboard.down(key);await pg.waitForTimeout(HOLD);await pg.keyboard.up(key);await pg.waitForTimeout(GAP);taps++;const f1=await pg.evaluate(()=>({f:window.__snow.W.stats().frames,x:window.__snow.W.stats().x}));if(k<6)log.push((f1.f-f0)+'f');}
  await pg.waitForTimeout(500);const fin=await pg.evaluate(()=>window.__snow.W.lineLane());res.push({g,fps,from:at0,lane,taps,ok:fin===lane,framesPerTap:log.join(' ')});}
 else res.push({g,fps,from:at0,lane,skip:true});
 await pg.keyboard.press(String(lane+1));await pg.waitForTimeout(300);
 if(await pg.evaluate(()=>!!window.__snow.W.free)){await pg.keyboard.press('Space').catch(()=>{});}
 await pg.waitForTimeout(1500);if(await pg.$('#skion:visible')){await pg.click('#skion').catch(()=>{});}
}
console.log('BUSY ms/frame '+rate,JSON.stringify(res),'errors',errs.length);await ctx.close();}
await b.close();})();
