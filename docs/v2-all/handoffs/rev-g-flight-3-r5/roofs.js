const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const DIST=path.join(__dirname,process.argv[5]||'dist2');const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg','.woff2':'font/woff2','.glb':'model/gltf-binary','.png':'image/png','.json':'application/json'};
const [w,h,N]=[+process.argv[2],+process.argv[3],+process.argv[4]||8];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true,isMobile:w<500});
await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host==='v2.test'){const f=path.join(DIST,decodeURIComponent(u.pathname.slice(1)));if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({body:fs.readFileSync(f),contentType:TYPES[path.extname(f)]||'application/octet-stream'});return r.fulfill({status:404,body:''});}return r.abort();});
await ctx.addInitScript(()=>{if(window.speechSynthesis)window.speechSynthesis.speak=()=>{};});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto('http://v2.test/games/flight/index.html?lv=R1');await pg.waitForFunction(()=>window.__flight&&window.__flight.state().R,null,{timeout:60000});
let ok=0,tot=0,minVis=1;
for(let k=0;k<N;k++){await pg.waitForFunction(()=>{const s=window.__flight.state();return s.armed&&s.cur&&s.cur.ok==null},null,{timeout:60000});
 await pg.waitForTimeout(600);
 const r=await pg.evaluate(()=>{const F=window.__flight,c=F.state().cur,rs=F.W.roofScreen();const a=c.d.at;const me=rs.find(q=>q.p[0]===a[0]&&q.p[1]===a[1]);
  // how much of my roof box is covered by houses nearer the camera (higher ground y = nearer)
  const area=b=>Math.max(0,b.x1-b.x0)*Math.max(0,b.y1-b.y0);let cov=0;rs.forEach(q=>{if(q===me||q.ground.y<=me.ground.y)return;const i={x0:Math.max(q.box.x0,me.box.x0),x1:Math.min(q.box.x1,me.box.x1),y0:Math.max(q.box.y0,me.box.y0),y1:Math.min(q.box.y1,me.box.y1)};cov+=area(i);});
  return {n:rs.length,vis:1-Math.min(1,cov/area(me.box)),roofs:rs.map(q=>q.p.join(','))};});
 if(k<3)await pg.screenshot({path:'shots/patched-R1-'+w+'-'+k+'.png'});
 // tap my roof
 const t=await pg.evaluate(()=>{const F=window.__flight,c=F.state().cur,a=c.d.at;const q=F.W.roofScreen().find(q=>q.p[0]===a[0]&&q.p[1]===a[1]);return q.roof;});
 await pg.touchscreen.tap(t.x,t.y);
 await pg.waitForFunction(()=>{const s=window.__flight.state();return !s.armed||(s.cur&&s.cur.ok!=null)},null,{timeout:30000}).catch(()=>{});
 const res=await pg.evaluate(()=>window.__flight.state().cur&&window.__flight.state().cur.ok);tot++;if(res)ok++;minVis=Math.min(minVis,r.vis);console.log('turn',k,r.n,'houses; my roof visible',(100*r.vis).toFixed(0)+'%','tap ->',res,r.roofs.join(' '));
 if(res===false){await pg.waitForTimeout(800);const bb=await pg.evaluate(()=>{const b=[...document.querySelectorAll('.gk-miss button')].find(b=>b.offsetParent);if(!b)return null;const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}});if(bb)await pg.touchscreen.tap(bb.x,bb.y);}
}
console.log(JSON.stringify({w,tot,ok,minVis,errs}));await b.close();})();
