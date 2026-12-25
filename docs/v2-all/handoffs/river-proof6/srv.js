// shared helper: open the built Word Tower in a page served from the local build
const path=require('path'),fs=require('fs');
const dist=process.env.WTB||'/tmp/claude-0/s/324797888978/scratchpad/wtb';
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg','.woff2':'font/woff2','.glb':'model/gltf-binary','.png':'image/png','.json':'application/json'};
module.exports=async function(browser,w,h,url,opts){opts=opts||{};
 const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:!!opts.touch});const pg=await ctx.newPage();pg.errs=[];
 pg.on('pageerror',e=>pg.errs.push(String(e).slice(0,200)));
 await pg.addInitScript(()=>{if(window.speechSynthesis)window.speechSynthesis.speak=()=>{};window.__posted=[];window.parent.postMessage=function(m){window.__posted.push(m)};});
 await pg.route('**/*',r=>{const u=new URL(r.request().url());if(u.host==='v2.test'){const f=path.join(dist,decodeURIComponent(u.pathname.slice(1)));if(f.startsWith(dist)&&fs.existsSync(f))return r.fulfill({body:fs.readFileSync(f),contentType:TYPES[path.extname(f)]||'application/octet-stream'});return r.fulfill({status:404,body:'no'});}return r.abort();});
 await pg.goto('http://v2.test'+url);return pg;};
