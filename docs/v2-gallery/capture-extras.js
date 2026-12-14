// Captures every screen of every Extras Review Room lesson, unlocked, for the 2.0 gallery.
// Usage: node capture-extras.js <folder with index.html and its pictures> <out folder>
// For each screen: "a" = as the boy first sees it; "b" = after the right answer (when the screen is a pick).
const {chromium}=require('playwright');const fs=require('fs');
const [SRC,OUT]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:768}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+SRC+'/index.html#home');await p.waitForTimeout(400);
const lessons=await p.evaluate(()=>__rr.lessons());
const man=[];
for(const L of lessons){await p.goto('file://'+SRC+'/index.html#'+L.id);await p.reload();await p.waitForTimeout(700);
 await p.evaluate(()=>__rr.hook());
 const n=await p.evaluate(()=>__rr.n());const shots=[];fs.mkdirSync(`${OUT}/${L.c}-${L.n}`,{recursive:true});
 for(let i=0;i<n;i++){await p.evaluate(i=>__rr.show(i),i);await p.waitForTimeout(500);
  const t=await p.evaluate(()=>{const k=document.querySelector('.kick'),h=document.querySelector('h1,h2');return [(k&&k.textContent)||'',(h&&h.textContent)||''];});
  const fa=`${L.c}-${L.n}/${String(i+1).padStart(2,'0')}a.jpg`;await p.screenshot({path:`${OUT}/${fa}`,fullPage:true,type:'jpeg',quality:72});
  const s={i:i+1,kick:t[0],title:t[1],a:fa};
  const r=await p.evaluate(()=>window.__r);
  if(r!=null){const el=await p.$(`[data-pk="${r}"]`);if(el){s.ans=((await el.textContent())||'').replace(/\s+/g,' ').trim();await el.click();await p.waitForTimeout(450);const fb=`${L.c}-${L.n}/${String(i+1).padStart(2,'0')}b.jpg`;await p.screenshot({path:`${OUT}/${fb}`,fullPage:true,type:'jpeg',quality:72});s.b=fb;}}
  shots.push(s);}
 const title=await p.evaluate(()=>document.querySelector('.opening h1')?.textContent||'');
 man.push({id:`${L.c}-${L.n}`,course:L.c,n:L.n,title,shots});console.log(L.id,n,'screens');}
fs.writeFileSync(`${OUT}/extras.json`,JSON.stringify(man,null,1));console.log('errors',JSON.stringify(errs));await b.close();})();
