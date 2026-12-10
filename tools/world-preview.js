/* THE ACADEMY PREVIEW (docs/world-home/README.md): packs the real boys' page, with the new home switched on (SH_WORLDHOME 'on'),
   a MADE-UP boy and made-up server answers, into one folder that works on its own (a private claude.ai page for the HoS to play with).
   Nothing here touches the live app. Usage: node tools/world-preview.js <out-dir> [pics-list.txt]
   - index.html: the boy page; /pics/ and /vendor/ become relative paths; a small boot script answers the server calls from files.
   - parts-<n>.json: the page's add-ons (every lesson), split so no file passes 20 MB.
   - vendor/three/: three.js from web/vendor; pics/: the pictures named in pics-list.txt (default: every ycw-* and ycb-* world picture). */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.resolve(process.argv[2] || 'world-preview');
const B = require(path.join(ROOT, 'tests', 'lib', 'build.js')), K = B.kid();
const rel = s => s.split('"/pics/').join('"pics/').split("'/pics/").join("'pics/").split('`/pics/').join('`pics/').split('\\"/pics/').join('\\"pics/')
  .split("'/vendor/").join("'./vendor/").split('"/vendor/').join('"./vendor/').split('\\"/vendor/').join('\\"./vendor/').split('url(/pics/').join('url(pics/');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(path.join(OUT, 'vendor', 'three'), { recursive: true }); fs.mkdirSync(path.join(OUT, 'pics'), { recursive: true });
/* the add-ons, in chunks */
const chunks = [[]]; let size = 0;
K.parts.order.forEach(h => { const n = JSON.stringify(rel(JSON.stringify(K.parts.parts[h]))).length; if (size + n > 20e6 && chunks[chunks.length - 1].length) { chunks.push([]); size = 0; } chunks[chunks.length - 1].push(h); size += n; });
chunks.forEach((hs, i) => { const o = {}; hs.forEach(h => { o[h] = JSON.parse(rel(JSON.stringify(K.parts.parts[h]))); }); fs.writeFileSync(path.join(OUT, `parts-${i + 1}.json`), JSON.stringify(o)); });
const map = require(path.join(ROOT, 'tests', 'lib', 'kidmap.js'))().map;
const boot = `<script>/* PREVIEW ONLY: a made-up boy, made-up server answers, the new home on */
window.SH_WORLDHOME='on'; window.SW_PICS='pics/'; window.SW_VENDOR='./vendor/three/';
(function(){ const TOOLS=${JSON.stringify(JSON.parse(rel(JSON.stringify(K.tools))))}, ORDER=${JSON.stringify(K.parts.order)}, N=${chunks.length}, MAP=${JSON.stringify(map)};
 let PARTS=null; const parts=()=>PARTS||(PARTS=Promise.all(Array.from({length:N},(_,i)=>fetch('parts-'+(i+1)+'.json').then(r=>r.json()))).then(a=>Object.assign({},...a)));
 let rev=0; const api={ msBootstrap:()=>({version:'t',students:[]}), msAppUrl:()=>'', msQuestTools:()=>TOOLS,
  msQuestToolsParts:have=>parts().then(P=>{ const got={}; (have||[]).forEach(h=>got[h]=1); const send={}; ORDER.forEach(h=>{ if(!got[h]) send[h]=P[h]; }); return {v:2,order:ORDER,parts:send}; }),
  msSignInCode:()=>({ok:true,token:'t',role:'kid',sid:MAP.sid,name:'Preview Boy'}), msLoad:()=>({role:'kid',sid:MAP.sid,roster:[{id:MAP.sid,name:'Preview Boy'}],states:{}}),
  msSave:(t,sid,st)=>({ok:true,balance:Number(st&&st.balance)||0,ledger:(st&&st.ledger)||[],rev:++rev}), soundLoad:()=>null, pfHello:()=>({show:false}) };
 const chain=(okf,nof)=>new Proxy({},{get(_,k){ if(k==='withSuccessHandler') return f=>chain(f,nof); if(k==='withFailureHandler') return f=>chain(okf,f); if(k==='withUserObject') return ()=>chain(okf,nof);
  return (...a)=>{ setTimeout(()=>{ Promise.resolve().then(()=>api[k]?api[k](...a):null).then(r=>{ try{ okf&&okf(r); }catch(e){ console.error(k,e); } },e=>{ nof&&nof(e); }); },20); }; }});
 window.google={script:{run:chain(null,null),host:{close(){},setHeight(){}}}};
 /* once every lesson is in, the made-up boy is signed in on his home */
 const t=setInterval(()=>{ try{ if(window.TLT&&typeof BANK_ALL!=='undefined'&&Object.keys(BANK_ALL).length>500&&typeof loadStudent==='function'){ clearInterval(t);
  setTimeout(()=>{ SRV.token='t'; window.TL_MAP=MAP; A.st=loadStudent({id:MAP.sid,name:'Preview Boy'}); A.session=0; A.view='hub'; A.overlay=null; render(); },1500); } }catch(e){} },400);
})();</script>`;
let page = rel(K.page); page = page.replace(/<head([^>]*)>/i, m => m + '\n<title>The Academy preview</title><meta name="claude:search" content="A playable preview of a new home screen for a school learning app for boys: a bright royal 3D academy floating above the clouds with four halls. Made-up boy, made-up data.">' + boot);
fs.writeFileSync(path.join(OUT, 'index.html'), page);
['three.module.min.js', 'LICENSE'].forEach(f => fs.copyFileSync(path.join(ROOT, 'web', 'vendor', 'three', f), path.join(OUT, 'vendor', 'three', f)));
const list = process.argv[3] ? fs.readFileSync(process.argv[3], 'utf8').split(/\s+/).filter(Boolean) : fs.readdirSync(path.join(ROOT, 'art', 'pics')).filter(f => /^(yc[wb]-|core-gm-|dash-(run|moves)-ari-)/.test(f));
let n = 0; list.forEach(f => { const s = path.join(ROOT, 'art', 'pics', f); if (fs.existsSync(s)) { fs.copyFileSync(s, path.join(OUT, 'pics', f)); n++; } });
console.log('preview in', OUT, '| parts files', chunks.length, '| pictures', n);
