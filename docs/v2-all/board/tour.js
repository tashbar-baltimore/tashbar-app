const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const ROOT=process.argv[2],OUT=process.argv[3];
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp3':'audio/mpeg','.json':'application/json','.glb':'model/gltf-binary','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(8731);
function walk(d,b=''){let o=[];for(const n of fs.readdirSync(d)){const f=path.join(d,n),rel=b+'/'+n;if(fs.statSync(f).isDirectory()){if(/^(art|audio|all|img|pics)$/.test(n))continue;o=o.concat(walk(f,rel))}else if(n.endsWith('.html'))o.push(rel)}return o}
let pages=walk(ROOT).filter(p=>p!=='/k-kriyah/play.html');if(process.argv[4]){pages=JSON.parse(fs.readFileSync(process.argv[4]));}
const kr=fs.readFileSync(ROOT+'/k-kriyah/units.js','utf8').match(/u\d+g\d+/g);if(!process.argv[4])[...new Set(kr)].forEach(g=>pages.push('/k-kriyah/play.html?g='+g));
const GO=/^\s*(start|play|let'?s|go|next|continue|begin|ok|okay|done|check|i'?m ready|ready|try|tap to start|▶|→|›)/i;
async function tour(ctx,u){try{return await tour1(ctx,u)}catch(e){return {u,shots:[],err:['fail']}}}
async function tour1(ctx,u){const kk=u.replace(/[^a-z0-9]+/gi,'_').replace(/^_|_$/g,'');if(fs.existsSync(path.join(OUT,kk+'_0.jpg')))return {u,shots:[],err:['skip']};const pg=await ctx.newPage();pg.on('dialog',d=>d.dismiss().catch(()=>{}));const shots=[];const hs=new Set();let err=[];pg.on('pageerror',e=>err.push(String(e.message).slice(0,120)));
 try{await pg.goto('http://localhost:8731'+u,{waitUntil:'load',timeout:20000})}catch(e){err.push('load')}
 const start=pg.url();
 for(let i=0;i<16&&shots.length<10;i++){await pg.waitForTimeout(i?1300:(u.includes('reading')?6000:1800));
  let buf;try{buf=await pg.screenshot({type:'jpeg',quality:55,timeout:8000})}catch(e){err.push('shot');break}const h=crypto.createHash('md5').update(buf).digest('hex');
  if(!hs.has(h)){hs.add(h);const n=shots.length;const f=u.replace(/[^a-z0-9]+/gi,'_').replace(/^_|_$/g,'')+'_'+n+'.jpg';fs.writeFileSync(path.join(OUT,f),buf);shots.push(f)}
  let did=false;try{did=await pg.evaluate((GOs)=>{const GO=new RegExp(GOs,'i');const vis=e=>{const r=e.getBoundingClientRect();if(r.width<8||r.height<8||r.bottom<0||r.top>innerHeight)return false;const s=getComputedStyle(e);return s.visibility!=='hidden'&&s.display!=='none'&&s.opacity!=='0'&&!e.disabled};
   const els=[...document.querySelectorAll('button,[role=button],a,[onclick],.tile,.card,.opt,.choice,[data-v],[data-ans],[data-i]')].filter(vis).filter(e=>!(e.tagName==='A'&&e.getAttribute('href')&&!e.getAttribute('href').startsWith('#')));
   let t=els.find(e=>GO.test((e.innerText||e.getAttribute('aria-label')||'').trim()));
   if(!t)t=els.find(e=>!/help|\?|sound|mute|back|home|exit|close|parent|staff|menu|settings|hear|🔊/i.test((e.innerText||e.getAttribute('aria-label')||'').trim()));
   if(!t)return false;const r=t.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}},GO.source)}catch(e){err.push('step')}
  if(!did)break;try{await pg.mouse.click(did.x,did.y)}catch(e){};if(pg.url().split('#')[0]!==start.split('#')[0]){break}}
 await pg.close();return {u,shots,err:[...new Set(err)].slice(0,3)}}
(async()=>{const b=await chromium.launch();const res=[];let k=0;const N=6;
 async function worker(){const ctx=await b.newContext({viewport:{width:1366,height:768}});while(k<pages.length){const u=pages[k++];res.push(await tour(ctx,u));if(res.length%25==0)console.log(res.length+'/'+pages.length)}await ctx.close()}
 await Promise.all(Array.from({length:N},worker));fs.writeFileSync(path.join(OUT,'tour.json'),JSON.stringify(res));await b.close();srv.close()})();
