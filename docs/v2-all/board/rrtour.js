const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),crypto=require('crypto'),http=require('http');
const ROOT=process.argv[2],OUT=process.argv[3],LIST=JSON.parse(fs.readFileSync(process.argv[4]));fs.mkdirSync(OUT,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);const f=path.join(ROOT,p);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(8733);
const GO=/^\s*(open the case|start|let'?s|go|next|continue|begin|ok|done|check|i'?m ready|ready|try|show me|see|got it|on to)/i;
(async()=>{const b=await chromium.launch();const res=[];let k=0;
 async function one(ctx,u){const key=u.replace(/[^a-z0-9]+/gi,'_').replace(/^_|_$/g,'');if(fs.existsSync(path.join(OUT,key+'_0.jpg')))return;
  const pg=await ctx.newPage();pg.on('dialog',d=>d.dismiss().catch(()=>{}));const hs=new Set();let n=0;
  try{await pg.goto('http://localhost:8733'+u,{waitUntil:'load',timeout:20000})}catch(e){}
  for(let i=0;i<45&&n<14;i++){await pg.waitForTimeout(i?900:2200);
   const box=await pg.evaluateHandle(()=>{const r=[...document.querySelectorAll('button')].find(x=>/Read to me/.test(x.innerText));let e=r;while(e&&e.parentElement&&e.getBoundingClientRect().height<300)e=e.parentElement;return e&&e.parentElement?e.parentElement:document.body});
   let buf;try{buf=await box.asElement().screenshot({type:'jpeg',quality:55,timeout:8000})}catch(e){break}
   const h=crypto.createHash('md5').update(buf).digest('hex');if(!hs.has(h)){hs.add(h);fs.writeFileSync(path.join(OUT,key+'_'+(n++)+'.jpg'),buf)}
   const pt=await pg.evaluate(([GOs,el])=>{const GO=new RegExp(GOs,'i');const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>6&&r.height>6&&s.visibility!=='hidden'&&s.display!=='none'&&!e.disabled};
    const els=[...el.querySelectorAll('button,[role=button],[onclick],.tap,.s,[data-i],[data-k],[data-v]')].filter(vis).filter(e=>!/read to me|start over|tomorrow|🔊/i.test(e.innerText||''));
    let t=els.find(e=>GO.test((e.innerText||'').trim()));if(!t)t=els[Math.floor(Math.random()*Math.min(els.length,3))];if(!t)return null;t.scrollIntoView({block:'center'});const r=t.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}},[GO.source,box]);
   if(!pt)break;await pg.mouse.click(pt.x,pt.y)}
  await pg.close()}
 async function w(){const ctx=await b.newContext({viewport:{width:1366,height:768}});while(k<LIST.length){const u=LIST[k++];try{await one(ctx,u)}catch(e){}}await ctx.close()}
 await Promise.all([w(),w(),w(),w()]);await b.close();srv.close();console.log('done')})();
