// HOS-1218-4 (HoS 2026-12-18: "There's still labels covering some of the pictures."): no name tag, plate, tooltip or caption sits ON a
// picture, at 390x844 and 1366x768. A made-up boy walks the courtyard, every door from it and a lesson in the room; on each screen every
// visible bit of text is measured against every picture (an <img>, a painted icon, a picture card, a door of the 3D courtyard) and may
// not cover more than a sliver of it. Full-screen backdrops (the painted scene behind everything) are not pictures for this check.
//   node kriah-site/tests/play-nolabel.js        (OUT=/folder saves a picture of each screen, scale 1)
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||'';
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):u.startsWith('/lib/')?path.join(__dirname,'../../web/vendor/three',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':f.endsWith('.mp3')?'audio/mpeg':'application/octet-stream'});fs.createReadStream(f).pipe(r);});
// every label that covers a picture on this screen: [text, picture, share of the picture covered]
const covers=p=>p.evaluate(()=>{
 const W=innerWidth,H=innerHeight, vis=e=>{ for(let x=e;x&&x.nodeType===1;x=x.parentElement){ const cs=getComputedStyle(x); if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.1) return false; } const r=e.getBoundingClientRect(); return r.width>2&&r.height>2&&r.right>0&&r.bottom>0&&r.left<W&&r.top<H; };
 const name=e=>(e.tagName==='IMG'?'img '+(e.getAttribute('src')||'').split('/').pop().slice(0,30)+' ':'')+(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className||e.tagName).toString().split(' ').slice(0,2).join('.')||e.tagName;
 const pics=[];
 document.querySelectorAll('img, .kkobj, [style*="background-image"], svg.pic, .qpic, .qimg').forEach(e=>{ if(!vis(e) || e.closest('#stage, .pano, .drift, .roombg')) return; /* the sky and clouds behind a page are its backdrop */ const r=e.getBoundingClientRect(); if(r.width*r.height>.45*W*H) return; /* a backdrop */ if(r.width<24||r.height<24) return;
  const top=document.elementFromPoint(Math.min(W-1,Math.max(0,(r.left+r.right)/2)), Math.min(H-1,Math.max(0,(r.top+r.bottom)/2)));   // a picture under a card (a light behind the lesson card) is not seen: not this check's (LESSON-POLISH)
  if(top && !e.contains(top) && !top.contains(e) && top.closest('.qcard, .panel') && !top.closest('.qcard, .panel').contains(e)) return; pics.push({e,r,n:name(e)}); });
 const K3=window.__kkw; if(K3 && document.querySelector('.kkdoors3 .kkdoor')){   // the 3D courtyard: its people (as he sees them) and the fountain
  const v=new K3.THREE.Vector3(), sp=q=>{ v.copy(q).project(K3.cam); return [(v.x+1)/2*W,(1-v.y)/2*H,v.z]; };
  K3.people.forEach(P=>{ if(!P.m.visible || P.mat.opacity<.35) return; const f=sp(P.m.position), h=sp(P.m.position.clone().setY(P.h)); if(f[2]>1) return; const hw=(f[1]-h[1])*.22;
   if(f[1]-h[1]>20) pics.push({e:null, r:{left:f[0]-hw,right:f[0]+hw,top:h[1],bottom:f[1],width:2*hw,height:f[1]-h[1]}, n:'a person ('+P.kind+')'}); });
  const fr=K3.fountainRect&&K3.fountainRect(); if(fr) pics.push({e:null, r:Object.assign({width:fr.right-fr.left,height:fr.bottom-fr.top},fr), n:'the fountain'}); }
 // the share of a box that is painted (not see-through) in a picture: drawn into a canvas, sampled 10 x 10, object-fit and object-position kept
 const cache=new Map(); const solid=(img,r,x,y,w,h)=>{ if(!img.naturalWidth||!w||!h) return 1; let c=cache.get(img.src);
  if(!c){ const cv=document.createElement('canvas'); cv.width=img.naturalWidth; cv.height=img.naturalHeight; const g=cv.getContext('2d'); try{ g.drawImage(img,0,0); g.getImageData(0,0,1,1); }catch(e){ return 1; } c=g; cache.set(img.src,c); }
  const cs=getComputedStyle(img), nw=img.naturalWidth, nh=img.naturalHeight, fit=cs.objectFit; let sx=r.width/nw, sy=r.height/nh;
  if(fit==='contain'){ sx=sy=Math.min(sx,sy); } else if(fit==='cover'){ sx=sy=Math.max(sx,sy); }
  const pos=(cs.objectPosition||'50% 50%').split(' ').map((q,k)=>q.endsWith('%')?parseFloat(q)/100*((k?r.height:r.width)-(k?nh*sy:nw*sx)):parseFloat(q)||0);
  let n=0,on=0; for(let i=0;i<10;i++) for(let j=0;j<10;j++){ const px=x+(i+.5)*w/10, py=y+(j+.5)*h/10, ux=Math.floor((px-r.left-pos[0])/sx), uy=Math.floor((py-r.top-pos[1])/sy); n++;
   if(ux<0||uy<0||ux>=nw||uy>=nh) continue; if(c.getImageData(ux,uy,1,1).data[3]>60) on++; }
  return on/n; };
 const out=[];
 const tw=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t;
 while((t=tw.nextNode())){ const s=t.textContent.trim(); if(!s) continue; const el=t.parentElement; if(!el||!vis(el)) continue;
  const rg=document.createRange(); rg.selectNodeContents(t); const tr=rg.getBoundingClientRect(); if(tr.width<2) continue;
  const hit=document.elementFromPoint(Math.min(W-1,Math.max(0,(tr.left+tr.right)/2)), Math.min(H-1,Math.max(0,(tr.top+tr.bottom)/2))); if(!hit || !(el.contains(hit)||hit.contains(el))) continue;   // text he cannot see (under a screen on top) is not a label
  const box=el.closest('.kkrname, button, .kkhang, .kkplate, .kkplaque, .kkscroll'), br=box?box.getBoundingClientRect():tr;   // a plaque or plate counts with its whole frame; a floating icon's name with its own band, not the icon above it
  for(const P of pics){ if(P.e && (P.e.contains(el)||el.contains(P.e)||(box&&box.contains(P.e)))) continue;
   const ix=Math.max(0,Math.min(br.right,P.r.right)-Math.max(br.left,P.r.left)), iy=Math.max(0,Math.min(br.bottom,P.r.bottom)-Math.max(br.top,P.r.top));
   let a=ix*iy; if(a>0 && P.e && P.e.tagName==='IMG') a*=solid(P.e, P.r, Math.max(br.left,P.r.left), Math.max(br.top,P.r.top), ix, iy);   // only the painted part of a cut-out picture counts
   if(a>Math.min(600,Math.max(60,.05*P.r.width*P.r.height))) out.push(`"${s.slice(0,24)}" (${name(el)}) on ${P.n} ${Math.round(100*a/(P.r.width*P.r.height))}%`); } }
 return [...new Set(out)]; });
(async()=>{await new Promise(r=>srv.listen(0,r));
 const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errs=[];
 for(const W of (process.env.SIZES||"1366,390").split(",").map(Number)){ const vp=W>1000?{width:1366,height:768}:{width:390,height:844}, wide=W>1000;
  const look=async(p,tag)=>{ await p.waitForTimeout(900); if(out) await p.screenshot({path:`${out}/${tag}-${W}.png`}); const c=await covers(p); ok(!c.length, `${W}: ${tag}: no label on a picture`+(c.length?' ('+c.slice(0,6).join('; ')+')':''));
    const broken=await p.evaluate(()=>[...document.images].filter(i=>i.complete&&i.getBoundingClientRect().width>0&&getComputedStyle(i).visibility!=='hidden'&&!i.naturalWidth).map(i=>i.getAttribute('src')));
    const onSign=await p.evaluate(()=>{ const o=[]; document.querySelectorAll('.kkri.front .kkrname').forEach(n=>{ const a=n.getBoundingClientRect(); if(!a.width) return;
      document.querySelectorAll('.kkplaque, .kkhang, .kkplate, .kkscroll').forEach(s=>{ if(s.contains(n)||n.contains(s)||s.closest('.kkri')) return; const c=s.getBoundingClientRect(), cs=getComputedStyle(s); if(!c.width||cs.visibility==='hidden'||+cs.opacity<.1) return;
        const ix=Math.min(a.right,c.right)-Math.max(a.left,c.left), iy=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top); if(ix>4&&iy>-6) o.push(n.textContent.trim().slice(0,20)+' on '+s.textContent.trim().slice(0,20)); }); }); return o; });
    ok(!onSign.length, `${W}: ${tag}: a floating icon's name sits clear of every sign`+(onSign.length?' ('+onSign.join('; ')+')':''));
    ok(!broken.length, `${W}: ${tag}: every picture shows`+(broken.length?' (missing: '+broken.slice(0,6).join(', ')+')':'')); };
  const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(W+': '+e.message));
  await p.addInitScript(()=>{ sessionStorage.setItem('kk:arrived','1'); });
  await p.goto((process.env.BASE||'http://localhost:'+srv.address().port+'/')+'?debug'); await KK.start(p,'parent');
  if(process.env.BASE){ await p.waitForSelector('#em, #bn',{timeout:30000}); if(await p.$('#em')){   // the pre-live copy: a made-up account in its test database
   await p.fill('#em',`kk-look-${Date.now()}-${W}@example.com`); await p.fill('#pw','look-'+Math.random().toString(36).slice(2,12)); await p.click('#su'); } }
  await KK.named(p,'Moshe');
  await p.waitForSelector('.kkname, .kkdoor',{timeout:20000}); if(await p.$('.kkname:not(.away)')) await look(p,'gate');
  await KK.passGate(p); await p.waitForTimeout(2600); for(let k=0;k<5;k++) await look(p,'courtyard'+(k?'-'+k:''));   // people walk: five looks
  await KK.openDoors(p); await p.waitForTimeout(2600);
  for(const d of ['garden','library','treasury','map']){
   await p.click(wide?`.kkdoor[data-door=${d}], .kkdock [data-door=${d}]`:`.kkdock [data-door=${d}]`,{force:true}).catch(()=>{}); await p.waitForTimeout(5000); await look(p,d);
   await p.evaluate(()=>window.__kriah.court()); await p.waitForSelector('.kkdoor',{timeout:20000}); await p.waitForTimeout(2600); }
  await p.click(wide?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true}); await p.waitForSelector('.qgo.in, .qcard.in',{timeout:30000}); await look(p,'room');
  for(let n=0,seen=0;n<60 && seen<6;n++){   // a few lesson cards
   const s=await p.evaluate(()=>({orb:!!document.querySelector('.qorb:not(.on)'), okb:!!document.querySelector('.qadult:not([hidden]) .qok'), go:!!document.querySelector('.qgo.in:not([disabled])'), cls:(document.querySelector('.qcard.in')||{}).className||''}));
   if(s.cls && !/out|won/.test(s.cls)){ seen++; await look(p,'card'+seen+'-'+(s.cls.split(' ')[1]||'x')); }
   if(s.okb) await p.click('.qadult .qok',{force:true}); else if(s.orb) await p.click('.qorb:not(.on)',{force:true}); else if(s.go) await p.click('.qgo',{force:true});
   await p.waitForTimeout(1500); }
  await p.close(); }
 ok(!errs.length, '0 page errors'+(errs.length?' ('+errs.slice(0,3).join(' | ')+')':''));
 await b.close(); srv.close(); console.log(bad?`${bad} FAILED`:'all passed'); process.exit(bad?1:0); })();
