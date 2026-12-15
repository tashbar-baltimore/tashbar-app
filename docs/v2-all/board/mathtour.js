const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const ROOT=process.argv[2],OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(8734);
const pages=[];for(const d of fs.readdirSync(ROOT).filter(x=>/^g\d-(math|words)$/.test(x)))for(const f of fs.readdirSync(path.join(ROOT,d)))if(f.endsWith('.html')&&f!=='index.html')pages.push('/'+d+'/'+f);
(async()=>{const b=await chromium.launch();let k=0;const res={};
 async function one(ctx,u){const key=u.replace(/[^a-z0-9]+/gi,'_').replace(/^_|_$/g,'');const pg=await ctx.newPage();pg.on('dialog',d=>d.dismiss().catch(()=>{}));
  await pg.goto('http://localhost:8734'+u,{waitUntil:'load',timeout:20000}).catch(()=>{});await pg.waitForTimeout(1500);const shots=[];let last=-1;
  for(let i=0;i<45;i++){const idx=await pg.evaluate(()=>window.__pv?window.__pv.idx:-1);if(idx===last)break;last=idx;await pg.waitForTimeout(900);
   const f=key+'_'+String(i).padStart(2,'0')+'.jpg';await pg.screenshot({path:path.join(OUT,f),type:'jpeg',quality:55});shots.push(f);
   await pg.evaluate(()=>{try{window.PV&&PV.go&&PV.go()}catch(e){}});await pg.waitForTimeout(300)}
  res[u]=shots;await pg.close()}
 async function w(){const ctx=await b.newContext({viewport:{width:1366,height:768}});while(k<pages.length){const u=pages[k++];try{await one(ctx,u)}catch(e){}}await ctx.close()}
 await Promise.all([w(),w(),w(),w()]);fs.writeFileSync(path.join(OUT,'list.json'),JSON.stringify(res));await b.close();srv.close();console.log('done',Object.keys(res).length)})();
