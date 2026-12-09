const {chromium}=require('playwright');const fs=require('fs');
const OUT=process.argv[2]||'s3shots';fs.mkdirSync(OUT,{recursive:true});
const W=+(process.argv[3]||1366),H=+(process.argv[4]||768),ONLY=process.argv[5];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const url='file://'+process.cwd()+'/s3/index.html';
await p.goto(url);await p.waitForTimeout(300);
if(!ONLY)await p.screenshot({path:`${OUT}/00-hub.jpg`,fullPage:false,quality:60,type:'jpeg'});
const ids=await p.evaluate(()=>LESSONS.map(l=>l.id));
for(const id of (ONLY?[ONLY]:ids)){
 await p.evaluate(id=>start(id),id);let n=0,shots=0,missed=false,log=[];
 for(let step=0;step<120;step++){
  const st=await p.evaluate(()=>({scr:S.scr,i:S.i,k:S.cur&&S.cur.k,streak:S.streak,gm:!!S.gm,nx:!!document.querySelector('#nx')&&document.querySelector('#nx').style.display!=='none',gs:!!document.querySelector('#gs'),ag:!!document.querySelector('#ag')}));
  const snap=async tag=>{await p.screenshot({path:`${OUT}/${id}-${String(++n).padStart(2,'0')}-${tag}.jpg`,fullPage:true,quality:55,type:'jpeg'});};
  if(st.ag){await snap('gameend');break;}
  if(st.scr===0){await snap('today');await p.click('#nx');continue;}
  if(st.scr===2){const done=await p.evaluate(()=>S.ws>=S.L.watch.steps.length);if(done)await snap('watch');await p.click('#nx');continue;}
  if(st.scr===6){ if(st.gs){await snap('done');await p.click('#gs');continue;}
    await p.evaluate(()=>{const c=S.gm.cards[S.gm.i];const t=c.o[0];[...document.querySelectorAll('.gm .ch')].find(b=>b.innerHTML===t).click();});
    if(await p.evaluate(()=>S.gm.i===2))await snap('game');await p.waitForTimeout(800);continue;}
  // item screen
  const wantMiss=st.scr===5&&!missed&&st.streak===0;
  if(st.nx){await p.click('#nx');continue;}
  const tag=['','start','','together','own','show'][st.scr]+(st.k?'-'+st.k:'');
  const r=await p.evaluate(miss=>{const it=S.cur;const q=s=>[...document.querySelectorAll(s)];
   if(it.k==='choice'){const t=it.opts.find(o=>o[1]===true)[0];const bs=q('.choices .ch');(miss?bs.find(b=>b.innerHTML!==t):bs.find(b=>b.innerHTML===t)).click();}
   else if(it.k==='tap'){const sp=q('.passage.tap .s');(miss?sp.find(s=>!it.ok.includes(+s.dataset.i)):sp[it.ok[0]]).click();}
   else if(it.k==='order'){for(const s of it.steps){q('.ordl .ch').find(b=>b.textContent===s).click();}}
   else if(it.k==='build'){for(let i=0;i<it.slots.length;i++){const t=it.tiles.find(x=>x[1]===i)[0];q('.tiles .tile').find(b=>b.textContent===t&&!b.disabled).click();}}
   else if(it.k==='write'){const w=document.querySelector('#wr');w.value=it.model;w.oninput();document.querySelector('#ck').click();}
   return it.k;},wantMiss&&st.k!=='order'&&st.k!=='build'&&st.k!=='write');
  if(wantMiss&&r!=='order'&&r!=='build'&&r!=='write'){missed=true;await snap('show-miss');continue;}
  if(st.k==='write'||(st.scr===3&&st.i===0)||(st.scr===1&&st.i===1)||(st.scr===4&&st.i===2))await snap(tag);
 }
 const end=await p.evaluate(()=>S.scr);log.push(id+' ended scr '+end);console.log(log.join(' '));
 await p.evaluate(()=>{S.gm=null;});
}
console.log('ERRORS',errs.length?errs.slice(0,5):'none');await b.close();})();
