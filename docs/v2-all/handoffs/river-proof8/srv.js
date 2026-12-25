// shared helper: open the built Word Tower in a page served from the local build
const path=require('path'),fs=require('fs');
const dist=process.env.WTB||'/tmp/claude-0/s/324797888978/scratchpad/wtb';
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg','.woff2':'font/woff2','.glb':'model/gltf-binary','.png':'image/png','.json':'application/json'};
module.exports=async function(browser,w,h,url,opts){opts=opts||{};
 const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:!!opts.touch});const pg=await ctx.newPage();pg.errs=[];
 pg.on('pageerror',e=>pg.errs.push(String(e).slice(0,200)));
 if(process.env.SPEECHLOG){pg.on('console',m=>{const t=m.text();if(t.startsWith('SPK '))console.log(t);});
 await pg.addInitScript(()=>{const ss=window.speechSynthesis;if(!ss)return;let busy=0,tm=null,cur=null;const t0=Date.now();
  Object.defineProperty(ss,'speaking',{get:()=>!!busy});Object.defineProperty(ss,'pending',{get:()=>false});
  ss.cancel=()=>{if(busy){console.log('SPK '+(Date.now()-t0)+' CUT '+(cur&&cur.text));}busy=0;clearTimeout(tm);};
  ss.speak=u=>{ss.cancel();busy=1;cur=u;console.log('SPK '+(Date.now()-t0)+' SAY '+u.text);tm=setTimeout(()=>{busy=0;console.log('SPK '+(Date.now()-t0)+' END');if(u.onend)u.onend({});},400+55*String(u.text).length);};});}
 await pg.addInitScript(()=>{if(window.speechSynthesis&&!Object.getOwnPropertyDescriptor(window.speechSynthesis,'speaking'))window.speechSynthesis.speak=()=>{};window.__posted=[];window.parent.postMessage=function(m){window.__posted.push(m)};});
 await pg.route('**/*',r=>{const u=new URL(r.request().url());if(u.host==='v2.test'){const f=path.join(dist,decodeURIComponent(u.pathname.slice(1)));if(f.startsWith(dist)&&fs.existsSync(f))return r.fulfill({body:fs.readFileSync(f),contentType:TYPES[path.extname(f)]||'application/octet-stream'});return r.fulfill({status:404,body:'no'});}return r.abort();});
 await pg.goto('http://v2.test'+url);return pg;};
