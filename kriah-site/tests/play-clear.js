// CLEAR-6, THE GUARD (HoS 2026-12-18: "choppy ... random icons ... I don't know what to do next"). A made-up boy plays his first
// week (the gate, the courtyard, every card of lessons 1..LESSONS, the end, back to the courtyard), one lesson a day, at 1366x768
// and 390x844, and on every screen the yardstick is counted (docs/world-home/ASSESSMENT-FEEL-2026-12-18.md section 3):
//   gold  : gold things he can tap (2000+ px of their own gold on the screen; two that open the same place count once) at most 1
//   dead  : things that look tappable but do nothing when tapped (courtyard: each one is tapped for real)      0
//   lock  : a locked sticker, or a shut door that is still a button (a shut door is part of the painting)      0
//   off   : words, pictures or buttons cut off by the screen's edge                                             0
//   cover : a letter, a name, a person or a button covered by something else                                    0
//   small : on a learning card, Hebrew smaller than the English on it                                           0
// Every count over its limit is printed with what it is. Nothing is changed in the app.
//   node kriah-site/tests/play-clear.js        SIZES=390 LESSONS=3 OUT=/scratch/folder (pictures of each screen, scale 1) JSON=file DEAD=0 (no tapping test: quick)
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT;
const SIZES=(process.env.SIZES||'1366,390').split(',').map(Number), LESSONS=+(process.env.LESSONS||7), SPEED=+(process.env.SPEED||2);
const LIM={gold:1,dead:0,lock:0,off:0,cover:0,small:0};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):u.startsWith('/lib/')?path.join(__dirname,'../../web/vendor/three',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':f.endsWith('.png')?'image/png':'text/html'});fs.createReadStream(f).pipe(r);});

// ---- measured inside the page ----
function measure(){
  const VW=innerWidth, VH=innerHeight, HEB=/[\u05D0-\u05EA]/, LAT=/[A-Za-z]{2,}/;
  const vis=e=>{ for(let x=e;x&&x!==document.body;x=x.parentElement){ const cs=getComputedStyle(x); if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.08) return false; } const r=e.getBoundingClientRect(); return r.width>=6&&r.height>=6; };
  const name=e=>(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+[...e.classList].slice(0,3).map(c=>'.'+c).join('')+(e.dataset.door?'['+e.dataset.door+']':'')+' "'+(e.innerText||e.getAttribute('aria-label')||e.getAttribute('alt')||'').replace(/\s+/g,' ').trim().slice(0,32)+'"');
  const tapLike=e=>e.matches('button,a[href],[role=button],input[type=button],[data-door],[data-go],[data-tw],[data-a],[data-kk]')||getComputedStyle(e).cursor==='pointer';
  let taps=[...document.querySelectorAll('body *')].filter(e=>tapLike(e)&&vis(e)&&!e.closest('.kkfx,.kkveil'));
  taps=taps.filter(e=>!taps.some(o=>o!==e&&o.contains(e)));   // the outermost tappable thing only
  const R=e=>{ const r=e.getBoundingClientRect(); return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}; };
  const RU=e=>{ let a=e.getBoundingClientRect(), x0=a.left,y0=a.top,x1=a.right,y1=a.bottom; for(const c of e.querySelectorAll('*')){ if(!vis(c)) continue; const r=c.getBoundingClientRect(); x0=Math.min(x0,r.left); y0=Math.min(y0,r.top); x1=Math.max(x1,r.right); y1=Math.max(y1,r.bottom); } return {x:Math.round(x0),y:Math.round(y0),w:Math.round(x1-x0),h:Math.round(y1-y0)}; };   /* a sign that hangs below its door is part of it */
  // cut off by the screen's edge (a scroll list is allowed to run on)
  const scrolled=e=>{ for(let x=e.parentElement;x&&x!==document.body;x=x.parentElement){ const cs=getComputedStyle(x); if(/auto|scroll/.test(cs.overflowY+cs.overflowX)&&(x.scrollHeight>x.clientHeight+2||x.scrollWidth>x.clientWidth+2)) return true; } return false; };
  const shown=[...document.querySelectorAll('body *')].filter(e=>(taps.includes(e)||e.tagName==='IMG'&&e.getAttribute('alt')!==''&&!e.closest('.kkscene,.kkbg,.kkrp,.kkrl')||[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))&&vis(e)&&!e.closest('.kkfx,.kkveil'));
  const off=shown.filter(e=>{ const r=e.getBoundingClientRect(), cs=getComputedStyle(e); if(cs.position==='fixed'&&r.width>=VW-2&&r.height>=VH-2) return false; if(scrolled(e)) return false;
    if(r.right<=0||r.bottom<=0||r.left>=VW||r.top>=VH) return false;   /* wholly outside: not seen at all */
    return Math.max(0,-r.left)+Math.max(0,r.right-VW)+Math.max(0,-r.top)+Math.max(0,r.bottom-VH) > 4; }).map(e=>name(e)+' '+JSON.stringify(R(e)));
  // a letter, a name or a person covered by something else on top
  const prot=[]; for(const e of document.querySelectorAll('body *')){ if(!vis(e)||e.closest('.kkfx,.kkveil')) continue; const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('');
    if(HEB.test(own)) prot.push([e,'letter']); else if(e.matches('.kkrname,.kkname,.kkpill b,.qname')) prot.push([e,'name']); else if(taps.includes(e)&&(()=>{ const r=e.getBoundingClientRect(); return r.right>0&&r.bottom>0&&r.left<VW&&r.top<VH; })()) prot.push([e,'button']); else if(e.matches('img.kkgen.a,img.kkgen.b,.kkyanky img,img[src*="yanky" i],img[src*="general" i]')&&+getComputedStyle(e).opacity>0.5) prot.push([e,'person']); }
  const cover=[]; for(const [e,k] of prot){ const r=e.getBoundingClientRect(); const pts=[[.5,.5],[.25,.3],[.75,.3],[.25,.7],[.75,.7]].map(([a,b])=>[r.left+a*r.width,r.top+b*r.height]).filter(([x,y])=>x>=0&&y>=0&&x<VW&&y<VH);
    let hit=null, n=0; for(const [x,y] of pts){ const t=document.elementFromPoint(x,y); if(!t) continue; if(t===e||e.contains(t)||t.contains(e)) continue; if(k==='person'&&(t.closest('.kkguide')===e.closest('.kkguide'))) continue;
      let sc=false; for(let a=t;a&&a!==document.body&&a!==document.documentElement;a=a.parentElement){ if(a.contains(e)) break; const ar=a.getBoundingClientRect(); if(ar.width>=VW*0.9&&ar.height>=VH*0.9){ sc=true; break; } } if(sc) continue;   /* a whole-screen scene in front: the thing is behind the scene, not on this screen */
      const bare=s=>(s||'').normalize('NFD').replace(/[\u0591-\u05C7\s]/g,''); if(k==='letter'&&bare(t.innerText)&&bare(t.innerText).includes(bare(e.innerText))) continue;   /* the same word drawn in layers (its points fade in, its parts slide together) */
      n++; hit=t; }
    if(n>=(k==='person'||k==='button'?3:2)) cover.push(k+' '+name(e)+' under '+name(hit)); }
  // locked things in the scene
  const lock=taps.filter(e=>{ const r=e.getBoundingClientRect(); return r.right>0&&r.bottom>0&&r.left<VW&&r.top<VH; }).filter(e=>/🔒/.test(e.innerText||'')||e.matches('.kkshut,.kklocked,[aria-disabled=true],:disabled,.locked')).map(name);
  // Hebrew smaller than English on the learning card
  let small=[]; const card=document.querySelector('.qcard.in:not(.out)'); if(card&&vis(card)){ let h=0,en=0,he='',ee='';
    for(const e of card.querySelectorAll('*')){ if(!vis(e)) continue; const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(''), fs=parseFloat(getComputedStyle(e).fontSize)*(e.getBoundingClientRect().height/(e.offsetHeight||1)||1);
      if(HEB.test(own)&&fs>h){h=fs;he=own.trim();} else if(LAT.test(own)&&fs>en){en=fs;ee=own.trim().slice(0,30);} }
    if(h&&en&&h<en) small.push(`Hebrew "${he}" ${Math.round(h)} px < English "${ee}" ${Math.round(en)} px`); }
  return {taps:taps.map(e=>({n:name(e),r:R(e),u:RU(e),key:e.dataset.door||e.dataset.go||e.dataset.kk||null})), off, cover, lock, small, card:card?card.className:''};
}
// pictures with no words (alt="") that run past the edge are the painted room itself, never counted as cut off
// gold by colour: the share of gold pixels inside each tappable thing (painted plaques and gradients alike)
async function golds(p, taps){
  const png=(await p.screenshot()).toString('base64');
  const fr=await p.evaluate(async ({png,rs})=>{ const im=new Image(); im.src='data:image/png;base64,'+png; await im.decode(); const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.drawImage(im,0,0); const sc=im.width/innerWidth;
    return rs.map(r=>{ const X=Math.max(0,r.x),Y=Math.max(0,r.y),W=Math.min(innerWidth,r.x+r.w)-X,H=Math.min(innerHeight,r.y+r.h)-Y; if(W<4||H<4) return 0; const d=x.getImageData(X*sc,Y*sc,W*sc,H*sc).data; let g=0,n=0;
      for(let i=0;i<d.length;i+=16){ const R=d[i]/255,G=d[i+1]/255,B=d[i+2]/255,mx=Math.max(R,G,B),mn=Math.min(R,G,B),s=mx?(mx-mn)/mx:0; let h=0; if(mx>mn){ h=mx===R?60*(((G-B)/(mx-mn))%6):mx===G?60*((B-R)/(mx-mn)+2):60*((R-G)/(mx-mn)+4); if(h<0)h+=360; } n++; if(h>=36&&h<=56&&s>0.5&&mx>0.55) g++; } return n?g/n:0; }); }, {png, rs:taps.map(t=>t.u||t.r)});
  // a box with enough gold in it: measure only the pixels that are the thing itself (hide it, see which pixels change; pixels that
  // change by themselves, sparkles and water, are left out), never the floor behind an icon. Gold = at least 2000 px of its own gold.
  const AREA=2000;
  for(let i=0;i<taps.length;i++){ const r=taps[i].u||taps[i].r, rb=taps[i].r; fr[i]=fr[i]*r.w*r.h; if(fr[i]<AREA) { fr[i]=0; continue; } const clip={x:Math.max(0,r.x),y:Math.max(0,r.y)}; clip.width=Math.min(p.viewportSize().width,r.x+r.w)-clip.x; clip.height=Math.min(p.viewportSize().height,r.y+r.h)-clip.y; if(clip.width<4||clip.height<4) continue;
    const on=(await p.screenshot({clip})).toString('base64'); const hid=await p.evaluate(({x,y})=>{ const e=document.elementFromPoint(x,y); const t=e&&e.closest('button,a,[role=button],[data-door],[data-go],[data-kk]'); if(!t) return false; t.dataset.clearHid=t.style.visibility||'-'; t.style.visibility='hidden'; return true; }, {x:rb.x+rb.w/2,y:rb.y+rb.h/2});
    if(!hid) continue; const offp=(await p.screenshot({clip})).toString('base64'); await p.evaluate(()=>{ const t=document.querySelector('[data-clear-hid]'); if(t){ t.style.visibility=t.dataset.clearHid==='-'?'':t.dataset.clearHid; delete t.dataset.clearHid; } });
    const on2=(await p.screenshot({clip})).toString('base64');
    fr[i]=await p.evaluate(async ({on,offp,on2})=>{ const ld=async s=>{ const im=new Image(); im.src='data:image/png;base64,'+s; await im.decode(); const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.drawImage(im,0,0); return x.getImageData(0,0,im.width,im.height).data; };
      const A=await ld(on), B=await ld(offp), C=await ld(on2), d=(P,Q,i)=>Math.abs(P[i]-Q[i])+Math.abs(P[i+1]-Q[i+1])+Math.abs(P[i+2]-Q[i+2]); let g=0;
      for(let i=0;i<A.length;i+=4){ if(d(A,B,i)<60||d(C,B,i)<60||d(A,C,i)>=40) continue; const R=A[i]/255,G=A[i+1]/255,Bl=A[i+2]/255,mx=Math.max(R,G,Bl),mn=Math.min(R,G,Bl),s=mx?(mx-mn)/mx:0; let h=0; if(mx>mn){ h=mx===R?60*(((G-Bl)/(mx-mn))%6):mx===G?60*((Bl-R)/(mx-mn)+2):60*((R-G)/(mx-mn)+4); if(h<0)h+=360; } if(h>=36&&h<=56&&s>0.5&&mx>0.55) g++; }
      return g; }, {on,offp,on2}); }
  const seen=new Set(), list=[]; taps.forEach((t,i)=>{ if(fr[i]<AREA) return;   /* a call to tap painted gold (a little gold trim on an icon is not one) */ const k=t.key||t.n; if(seen.has(k)) return; seen.add(k); list.push(t.n+' '+Math.round(fr[i])+' px gold'); }); return list;
}
// tap each thing in the courtyard for real: did anything happen (the page changed, a sound, a voice)?
async function deadTaps(p, reopen){
  const dead=[]; let taps=(await p.evaluate(measure)).taps;
  for(const t of taps){ if(t.r.x+t.r.w<=0||t.r.y+t.r.h<=0||t.r.x>=p.viewportSize().width||t.r.y>=p.viewportSize().height) continue;   /* wholly outside: he cannot see it */
    if(t.r.x+t.r.w/2<0||t.r.x+t.r.w/2>p.viewportSize().width||t.r.y+t.r.h/2<0||t.r.y+t.r.h/2>p.viewportSize().height) { dead.push(t.n+' (off the screen)'); continue; }
    await p.evaluate(()=>{ window.__ch=0; window.__mo&&window.__mo.disconnect(); window.__mo=new MutationObserver(m=>{ window.__ch+=m.filter(x=>!(x.target.closest&&x.target.closest('.kkfx'))).length; }); window.__mo.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true});
      if(!window.__hooked){ window.__hooked=1; window.__snd=0; const sp=speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak=u=>{window.__snd++; return sp(u);}; const pl=HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play=function(){window.__snd++; return pl.apply(this,arguments);}; } });
    await p.waitForTimeout(900); const base=await p.evaluate(()=>{ const r={ch:window.__ch,snd:window.__snd}; window.__ch=0; return r; });
    const url=p.url(); await p.mouse.click(t.r.x+t.r.w/2, t.r.y+t.r.h/2); await p.waitForTimeout(900);
    const after=await p.evaluate(()=>({ch:window.__ch,snd:window.__snd,yard:!!document.querySelector('.kkdoor')})).catch(()=>({ch:99,snd:0,yard:false}));
    const did = after.ch>base.ch+2 || after.snd>base.snd || p.url()!==url || !after.yard;
    if(!did) dead.push(t.n);
    if(did){ try{ if(/kksnd|sound/.test(t.n+t.key)) await p.mouse.click(t.r.x+t.r.w/2, t.r.y+t.r.h/2); else await reopen(); await p.waitForTimeout(400); }catch(e){ dead.push('(the tapping test stopped: '+String(e.message).split('\n')[0].slice(0,80)+')'); break; } } }
  return dead;
}

const rows=[]; let bad=0;
async function screen(p, size, label, opts={}){
  await p.waitForTimeout(opts.wait||700);
  // a card still moving (beats joining, a picture dropping in) is counted once it rests: at most 2.5 s more
  await p.waitForFunction(()=>{ const c=document.querySelector('.qcard.in:not(.out)'); return !c || !c.getAnimations({subtree:true}).some(a=>a.playState==='running' && a.effect && isFinite(a.effect.getComputedTiming().endTime)); }, null, {timeout:2500}).catch(()=>{});
  const m=await p.evaluate(measure); const g=await golds(p, m.taps); const dead=opts.dead?await opts.dead():[];
  const C={gold:g.length,dead:dead.length,lock:m.lock.length,off:m.off.length,cover:m.cover.length,small:m.small.length};
  const fails=Object.keys(LIM).filter(k=>C[k]>LIM[k]); if(fails.length) bad++;
  rows.push({size,label,C,what:{gold:g,dead,lock:m.lock,off:m.off,cover:m.cover,small:m.small}});
  console.log(`${fails.length?'FAIL':'ok  '} ${size} ${label.padEnd(34)} gold ${C.gold} dead ${C.dead} lock ${C.lock} off ${C.off} cover ${C.cover} small ${C.small}`+(fails.length&&process.env.WHY!=='0'?'\n       '+fails.map(k=>k+': '+(k==='gold'?g:k==='dead'?dead:m[k]).slice(0,5).join(' | ')).join('\n       '):''));
  if(out) await p.screenshot({path:path.join(out,`clear-${size}-${label.replace(/[^a-z0-9]+/gi,'-')}.png`)});
}

(async()=>{ await new Promise(r=>srv.listen(0,r)); const url='http://localhost:'+srv.address().port+'/';
 const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}); const errs=[];
 for(const size of SIZES){ const VP=size>1000?{width:1366,height:768}:{width:size,height:844};
  const ctx=await b.newContext({viewport:VP}); const BASE=Date.UTC(2027,0,3,21,0,0);
  for(let day=1; day<=LESSONS; day++){ const T0=BASE+(day-1)*864e5;   // SHIP 12-18: only the date moves to his day (as play-local does); Playwright's clock also faked the page's timers, and on GitHub it fell behind so the walk into the courtyard never ended
   const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(size+' day '+day+': '+e.message));
   await p.addInitScript(t=>{ const D=Date, off=t-D.now(); window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[D.now()+off])); } static now(){ return D.now()+off; } }; }, T0);
   await p.addInitScript(sp=>{ const st=window.setTimeout; window.setTimeout=(f,d,...a)=>st(f,(d||0)/sp,...a); }, SPEED);
   await p.goto(url);
   if(day===1){ await KK.start(p,'parent'); await p.waitForSelector('#bn'); await p.fill('#bn','Moshe'); await p.click('[data-grade="1"]'); await p.click('#addb'); await KK.mic(p);
    await p.waitForSelector('[data-start], .kkname, .kkdoor',{timeout:20000}); if(await p.$('[data-start]')) await p.click('[data-start=new]'); }
   await p.waitForSelector('[data-boy], .kkname, .kkdoor',{timeout:25000}); if(await p.$('[data-boy]')) await p.click('[data-boy]',{force:true});
   if(day<=2){ await p.waitForSelector('.kkname, .kkdoor',{timeout:20000}); if(await p.$('.kkname:not(.away)')) await screen(p,size,`d${day} gate`,{wait:2600}); }
   try{ await KK.passGate(p); }catch(e){   // SHIP 12-18: GitHub timed out here (day 1, 1366) and no other machine does: say what is on the screen, then fail as before
    console.log('GATE STUCK', size, 'day', day, await p.evaluate(()=>{ const n=document.querySelector('.kkname'), h=document.querySelector('.kkstage'), d=[...document.querySelectorAll('.kkdoor')];
      return JSON.stringify({name:n&&{cls:n.className, r:[...Object.values(n.getBoundingClientRect().toJSON())].map(Math.round)}, stage:h&&{cls:h.className, data:{...h.dataset}}, doors:d.map(x=>x.className+' '+getComputedStyle(x).visibility), webgl:!!document.createElement('canvas').getContext('webgl'), body:document.body.className, now:Date.now(), perf:Math.round(performance.now()), title:(document.querySelector('.kkbanner,.kktitle')||{}).textContent}); }).catch(x=>'(no page: '+x.message+')'), errs.slice(-3));
    throw e; }
   const reopen=async()=>{ await p.goto(url); await p.waitForSelector('[data-boy], .kkname, .kkdoor',{timeout:25000}); if(await p.$('[data-boy]')) await p.click('[data-boy]',{force:true}); await KK.passGate(p); await p.waitForTimeout(2500); };
   await screen(p,size,`d${day} courtyard`,{wait:3000, dead: process.env.DEAD!=="0" && (day===1||day===2) ? ()=>deadTaps(p,reopen) : null});
   // the gold door: every card of today's lesson, the way a parent beside him taps
   await p.click(size>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read], .kkdoor[data-door=read]',{force:true}); await p.waitForSelector('.qgo.in, .qcard.in',{timeout:20000});
   let n=0, last='', k=0, done=false, stuck=0;
   for(;n<400;n++){
    const st=await p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out):not(.won):not(.slip)'); return {sig:q?q.className+'|'+q.innerText.slice(0,60):'', orb:!!document.querySelector('.qorb:not(.on)'), ok:!!document.querySelector('.qadult:not([hidden]) .qok'), tw:!!document.querySelector('[data-tw=""]'), go:document.querySelector('.qgo.in:not([disabled])')?document.querySelector('.qgo').textContent:''}; });
    if(st.sig && st.sig!==last){ last=st.sig; k++; const kind=(st.sig.match(/\b(meet|model|together|check|fixit|end|stretch|breathe)\b/)||[])[1]||'read'; await screen(p,size,`d${day} L${day} card ${k} ${kind}`,{wait:900}); }
    if(st.orb){ for(let j=0;j<3;j++){ await p.click('.qorb:not(.on)',{force:true}).catch(()=>{}); await p.waitForTimeout(40);} await p.waitForTimeout(400); stuck=0; continue; }
    if(st.tw){ await p.click('[data-tw=""]',{force:true}); await p.waitForTimeout(400); stuck=0; continue; }
    if(st.ok){ await p.click('.qok',{force:true,timeout:3000}).catch(()=>{}); await p.waitForTimeout(450); stuck=0; continue; }
    if(st.go){ if(/courtyard/i.test(st.go)){ done=true; break; } await p.click('.qgo',{force:true}); await p.waitForTimeout(300); stuck=0; continue; }
    if(++stuck>80) break; await p.waitForTimeout(150); }
   if(!done){ bad++; console.log(`FAIL ${size} day ${day}: the lesson did not reach "back to the courtyard" (${k} cards)`); await p.close(); continue; }
   await p.click('.qgo',{force:true}); await p.waitForSelector('.kkdoor',{timeout:20000});
   await screen(p,size,`d${day} courtyard after`,{wait:3500, dead: process.env.DEAD!=="0" && day===1 ? ()=>deadTaps(p,reopen) : null});
   await p.close(); }
  await ctx.close(); }
 await b.close(); srv.close();
 // the totals by screen kind
 const T={}; for(const r of rows){ const key=r.size+' '+r.label.replace(/^d\d+ /,'').replace(/L\d+ card \d+ /,'card ').replace(/ after$/,' after'); const t=T[key]=T[key]||{n:0,bad:0,gold:0,dead:0,lock:0,off:0,cover:0,small:0}; t.n++; let f=0; for(const k in LIM){ t[k]+=r.C[k]>LIM[k]?1:0; if(r.C[k]>LIM[k]) f=1; } t.bad+=f; }
 console.log('\nscreens over the limit, by kind (n = screens seen): kind | n | bad | gold>1 | dead | lock | off | cover | small');
 for(const [k,t] of Object.entries(T)) console.log(`  ${k.padEnd(28)} ${t.n} | ${t.bad} | ${t.gold} | ${t.dead} | ${t.lock} | ${t.off} | ${t.cover} | ${t.small}`);
 if(process.env.JSON) fs.writeFileSync(process.env.JSON, JSON.stringify(rows,null,1));
 if(errs.length){ bad++; console.log('FAIL page errors: '+errs.slice(0,3).join(' | ')); }
 if(bad){ console.log(`FAIL ${bad} screens break the yardstick`); process.exit(1); } console.log('ok   every first-week screen passes the yardstick'); })();
