/* the palace front's hand measurements live in gate.json (the numbers, with the picture they were measured on) */
const GJ=await fetch(new URL('./gate.json',import.meta.url)).then(r=>r.json());
export function gate($r){ const $s=$r.s, {THREE,TAU,lite,scene,dirty,picTex,slices,canvasTex,glowTex,GOLD,MARBLE,GZ,ROAD_W,WZ,prop,strip,glint}=$r; $r.plateMesh=plateMesh; $r.tashbarBand=tashbarBand; $r.door=door; $r.codeLights=codeLights; $r.setPlate=setPlate;
 /* ---------- the great gate ---------- */
 const gate=new THREE.Group(); gate.position.z=GZ; scene.add(gate); $r.gateG=gate;
 const codeBits=[]; let painted=false;
 /* the doorways of world-r-gate, measured (px of 4096: centre, width, top; plate centre y, width): one door each */
 const GS=GJ.scale, GH=GJ.size, GM=GJ.doors; $r.GS=GS; $r.GH=GH;   /* world-r2-gate, 4096x4096: doorway centre, width, top; name band centre y, width */
 const DOOR={}; Object.keys(GM).forEach(id=>{ const g=GM[id]; DOOR[id]={x:(g[0]-2048)*GS,lw:g[1]*GS/2,lh:(GH-g[2])*GS,py:(GH-g[3])*GS,pw:g[4]*GS}; });
 const size=id=>({lw:DOOR[id].lw,lh:DOOR[id].lh});      /* one door leaf: width, height */
 const archTop=id=>size(id).lh; $r.archTop=archTop;
 /* the palace front (world-r-gate, 4 slices of 4000x2000): its doorways are empty, the doors and rooms are set in behind */
 { const t=picTex(slices('world-r3-gate',6),{max:4096,draw:(x,c)=>{ gateCv={x,c,t}; if($r.life) $r.life.gate(gateCv); goldKeys(); setTimeout(()=>gateRelief(c),0); Object.keys(carved).forEach(id=>carve(id,carved[id])); tashbarGate(); if(document.fonts&&document.fonts.load) document.fonts.load('700 40px Cinzel').then(()=>{ Object.keys(carved).forEach(id=>carve(id,carved[id])); tashbarGate(); dirty(); }).catch(()=>{}); },onload:()=>{ painted=true; codeBits.forEach(m=>m.visible=false); }});
   const m=new THREE.Mesh(new THREE.PlaneGeometry(4096*GS,GH*GS),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.03,toneMapped:false}));   /* the doorways' soft painted edge is kept (a hard cut at .4 left them jagged, "cut and paste") */
   m.position.set(0,GH/2*GS,.06); gate.add(m); }
 /* the shine (HoS 2026-12-17: "shiny, beautiful, sharp marble"; the gold over the doors looked cheap): a thin layer of polished metal over the
    painting, only where world-r3-gate-s says there is gold (bright) or polished marble (faint). It reflects the sky and catches the sun, and the
    reflections slide as he walks up, so the gold reads as real metal, not paint. The carving relief (a normal map) is worked out from the
    painting itself once it has loaded (gateRelief). Lite Chromebooks skip the relief and keep the reflections. */
 const shineM=new THREE.MeshStandardMaterial({color:0xC9A055,metalness:1,roughness:.28,envMapIntensity:.25,alphaMap:picTex(['world-r3-gate-s'],{max:512,later:true}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.35});
 { const m=new THREE.Mesh(new THREE.PlaneGeometry(4096*GS,GH*GS),shineM); m.position.set(0,GH/2*GS,.065); m.renderOrder=1; gate.add(m); }
 function gateRelief(c){ if(lite||shineM.normalMap) return; const N=1024, cv=document.createElement('canvas'); cv.width=cv.height=N; const x=cv.getContext('2d'); x.drawImage(c,0,0,N,N);
  const src=x.getImageData(0,0,N,N), d=src.data, hgt=new Float32Array(N*N); for(let i=0;i<N*N;i++) hgt[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;
  const out=x.createImageData(N,N), o=out.data, k=2.2; for(let y=0;y<N;y++) for(let i=0;i<N;i++){ const at=(a,b)=>hgt[Math.min(N-1,Math.max(0,b))*N+Math.min(N-1,Math.max(0,a))];
   const dx=(at(i+1,y-1)+2*at(i+1,y)+at(i+1,y+1)-at(i-1,y-1)-2*at(i-1,y)-at(i-1,y+1))*k, dy=(at(i-1,y+1)+2*at(i,y+1)+at(i+1,y+1)-at(i-1,y-1)-2*at(i,y-1)-at(i+1,y-1))*k;
   const l=Math.hypot(dx,dy,1), p=(y*N+i)*4; o[p]=(-dx/l*.5+.5)*255; o[p+1]=(dy/l*.5+.5)*255; o[p+2]=(1/l*.5+.5)*255; o[p+3]=255; }
  x.putImageData(out,0,0); const t=new THREE.CanvasTexture(cv); shineM.normalMap=t; shineM.normalScale.set(.9,.9); shineM.needsUpdate=true; try{ dirty(); }catch(e){} }
 /* the brightest gold on the palace (px of world-r2-gate) twinkles */
 GJ.sparkles
  .forEach(([px,py])=>glint(gate,(px-2048)*GS,(GH-py)*GS,.16,1.1+Math.random()*.8));
 /* flower beds at the foot of the gate, hedges along the front of the plaza, fountains on the lawns */
 [-1,1].forEach(k=>{ strip('world-flowerbed',k*12.5,k*17.2,-.05,.5,6.41,gate); strip('world-hedge',k*(ROAD_W/2+1.4),k*17,0,12.2,10.91,gate); prop('world-fountain',k*25,0,WZ+8.5,4.8); });
 /* ---------- the doors: carved mahogany leaves on hinges, gold mouldings and a gold ring pull; a room painted behind each ---------- */
 const goldG=(x,x0,y0,x1,y1)=>{ const g=x.createLinearGradient(x0,y0,x1,y1); g.addColorStop(0,'#8A5A12'); g.addColorStop(.28,'#F7D77A'); g.addColorStop(.5,'#B8862B'); g.addColorStop(.72,'#FFF1B0'); g.addColorStop(1,'#9C6B1C'); return g; }; $r.goldG=goldG;
 function mahogany(side){ return canvasTex(512,1024,(x)=>{ let seed=side>0?7:3; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
  const g=x.createLinearGradient(0,0,512,0); g.addColorStop(0,'#3A1309'); g.addColorStop(.5,'#5C2213'); g.addColorStop(1,'#38120A'); x.fillStyle=g; x.fillRect(0,0,512,1024);
  const grain=(x0,y0,w,h,n)=>{ x.save(); x.beginPath(); x.rect(x0,y0,w,h); x.clip(); for(let i=0;i<n;i++){ const px=x0+rnd()*w, a=.05+rnd()*.12, ph=rnd()*9; x.strokeStyle=rnd()<.55?`rgba(140,58,28,${a})`:`rgba(18,5,2,${a})`; x.lineWidth=.5+rnd()*2.2; x.beginPath(); x.moveTo(px,y0); for(let y=y0;y<=y0+h;y+=24) x.lineTo(px+Math.sin(y*.011+ph)*5+Math.sin(y*.047+ph*2)*1.5,y); x.stroke(); } x.restore(); };
  grain(0,0,512,1024,300);
  const panel=(x0,y0,w,h)=>{ /* a raised panel: shadowed groove, lit bevel, gold bead, grain on the field */
   x.fillStyle='rgba(10,3,1,.55)'; x.fillRect(x0-6,y0-6,w+12,h+12);
   const b=x.createLinearGradient(x0,y0,x0+w,y0+h); b.addColorStop(0,'#8C3A1E'); b.addColorStop(.5,'#5A2112'); b.addColorStop(1,'#2A0C05'); x.fillStyle=b; x.fillRect(x0,y0,w,h);
   const f=x.createLinearGradient(x0,0,x0+w,0); f.addColorStop(0,'#4E1C0F'); f.addColorStop(.45,'#6E2A16'); f.addColorStop(1,'#46180C'); x.fillStyle=f; x.fillRect(x0+22,y0+22,w-44,h-44); grain(x0+22,y0+22,w-44,h-44,90);
   x.strokeStyle=goldG(x,x0,y0,x0+w,y0+h); x.lineWidth=7; x.strokeRect(x0+11,y0+11,w-22,h-22);
   x.strokeStyle='rgba(255,236,180,.35)'; x.lineWidth=1.5; x.strokeRect(x0+8,y0+8,w-16,h-16); };
  panel(64,64,384,500); panel(64,660,384,300);
  /* a gold rail with studs between the panels */
  x.fillStyle=goldG(x,0,590,0,626); x.fillRect(40,596,432,26); for(let i=0;i<7;i++){ const cx=76+i*60; const r=x.createRadialGradient(cx-3,605,1,cx,609,10); r.addColorStop(0,'#FFF6CF'); r.addColorStop(.5,'#E0AE45'); r.addColorStop(1,'#7A4E10'); x.fillStyle=r; x.beginPath(); x.arc(cx,609,9,0,TAU); x.fill(); }
  /* the ring pull on the inner edge */
  const hx=side<0?470:42; x.fillStyle=goldG(x,hx-20,520,hx+20,700); x.beginPath(); x.roundRect(hx-18,520,36,170,18); x.fill(); x.strokeStyle='rgba(80,50,0,.6)'; x.lineWidth=2; x.stroke();
  x.strokeStyle=goldG(x,hx-30,600,hx+30,680); x.lineWidth=9; x.beginPath(); x.arc(hx,640,27,0,TAU); x.stroke();
  /* the outer stile darker, a long soft gleam of varnish */
  const e=x.createLinearGradient(0,0,512,0); e.addColorStop(side<0?0:1,'rgba(0,0,0,.35)'); e.addColorStop(.15,'rgba(0,0,0,0)'); e.addColorStop(side<0?1:0,'rgba(0,0,0,0)'); x.fillStyle=e; x.fillRect(0,0,512,1024);
  const v=x.createLinearGradient(0,0,512,0); v.addColorStop(.25,'rgba(255,220,190,0)'); v.addColorStop(.38,'rgba(255,220,190,.10)'); v.addColorStop(.5,'rgba(255,220,190,0)'); x.fillStyle=v; x.fillRect(0,0,512,1024); }); }
 /* HoS 2026-12-20 "the doors on the sides ... look a little bit still like cut and paste": one door picture (two square panels) was squeezed to
    60% of its width on the narrow side doors. A narrow door now gets three panels cut from the same painting at its own proportions; the
    middle rail is the knocker rail with the knocker painted out (px of the 768x1536 world-r-door-l; -r is its mirror). */
 const LEAF={}, leafTex=(nm,tall)=>LEAF[nm+tall]||(LEAF[nm+tall]=picTex([nm],{max:2048,fill:'#5A1E12',draw:tall?(x,c)=>tallLeaf(x,c,/-r$/.test(nm)):undefined}));
 function tallLeaf(x,c,mir){ const k=c.width/768, t=document.createElement('canvas'); t.width=c.width; t.height=c.height; t.getContext('2d').drawImage(c,0,0);
  const seg=[[0,706],[706,862,1],[862,1434],[706,862],[862,1536]]; c.height=Math.round(seg.reduce((a,q)=>a+q[1]-q[0],0)*k); let y=0;
  seg.forEach(([a,b,plain])=>{ x.drawImage(t,0,a*k,c.width,(b-a)*k,0,y*k,c.width,(b-a)*k);
   if(plain) x.drawImage(t,(mir?178:550)*k,a*k,40*k,(b-a)*k,(mir?52:600)*k,y*k,116*k,(b-a)*k);   /* the rail carried on over where the knocker was */
   y+=b-a; }); }
 const LEAFM=t=>new THREE.MeshStandardMaterial({map:t,color:0x8C6656,roughness:.26,metalness:.05,envMapIntensity:1.2})   /* deep oxblood walnut, not candy red (HoS 2026-12-17) */, WOOD=new THREE.MeshStandardMaterial({color:0x34120A,roughness:.4});
 const REVEAL=canvasTex(256,512,(x)=>{ x.clearRect(0,0,256,512);
  let g=x.createLinearGradient(0,0,0,150); g.addColorStop(0,'rgba(18,8,2,.62)'); g.addColorStop(1,'rgba(18,8,2,0)'); x.fillStyle=g; x.fillRect(0,0,256,150);
  g=x.createLinearGradient(0,0,34,0); g.addColorStop(0,'rgba(18,8,2,.5)'); g.addColorStop(1,'rgba(18,8,2,0)'); x.fillStyle=g; x.fillRect(0,0,34,512);
  g=x.createLinearGradient(256,0,222,0); g.addColorStop(0,'rgba(18,8,2,.5)'); g.addColorStop(1,'rgba(18,8,2,0)'); x.fillStyle=g; x.fillRect(222,0,34,512);
  g=x.createLinearGradient(124,0,132,0); g.addColorStop(0,'rgba(18,8,2,0)'); g.addColorStop(.5,'rgba(18,8,2,.45)'); g.addColorStop(1,'rgba(18,8,2,0)'); x.fillStyle=g; x.fillRect(124,0,8,512); });   /* top, sides, and the seam where the two leaves meet */
 function fanTex(css){ return canvasTex(512,256,(x)=>{ x.fillStyle='#E2B65A'; x.fillRect(0,0,512,256); const g=x.createRadialGradient(256,256,10,256,256,256); g.addColorStop(0,'#FFF6D6'); g.addColorStop(.6,'#F2C45A'); g.addColorStop(1,'#B4842E'); x.fillStyle=g; x.beginPath(); x.arc(256,256,256,Math.PI,0); x.fill();
  for(let i=0;i<13;i++){ const a=Math.PI+(i+.5)/13*Math.PI; x.strokeStyle='rgba(120,80,20,.55)'; x.lineWidth=4; x.beginPath(); x.moveTo(256,256); x.lineTo(256+Math.cos(a)*250,256+Math.sin(a)*250); x.stroke(); }
  x.fillStyle=css; x.beginPath(); x.arc(256,256,70,Math.PI,0); x.fill(); x.strokeStyle='#F2C45A'; x.lineWidth=10; x.beginPath(); x.arc(256,256,70,Math.PI,0); x.stroke(); x.beginPath(); x.arc(256,256,250,Math.PI,0); x.stroke(); }); }
 /* engraved brass name plates, mounted in the arch over each door (Cinzel, cut into the brass) */
 function plateDraw(x,W,H,title,kicker){ x.clearRect(0,0,W,H);   /* navy enamel in a gold frame, the letters raised in gold */
  const gF=goldG(x,0,0,0,H); x.fillStyle=gF; x.fillRect(0,0,W,H);
  const e=x.createLinearGradient(0,0,0,H); e.addColorStop(0,'#2B4BA8'); e.addColorStop(.5,'#1A3482'); e.addColorStop(1,'#0F2160'); x.fillStyle=e; x.fillRect(22,22,W-44,H-44);
  const sh=x.createLinearGradient(0,22,0,H*.55); sh.addColorStop(0,'rgba(255,255,255,.16)'); sh.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=sh; x.fillRect(22,22,W-44,H*.5);
  x.strokeStyle='#5E3C0C'; x.lineWidth=4; x.strokeRect(22,22,W-44,H-44); x.strokeStyle=goldG(x,0,30,0,H-30); x.lineWidth=5; x.strokeRect(36,36,W-72,H-72);
  const cut=(t,size,y,wt)=>{ let f=size; const set=()=>{ x.font=`${wt} ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; }; set(); while(x.measureText(t).width>W-150&&f>24){ f-=2; set(); }
   x.textAlign='center'; x.textBaseline='middle'; x.fillStyle='rgba(0,0,20,.6)'; x.fillText(t,W/2+3,y+4); x.fillStyle=goldG(x,0,y-f/2,0,y+f/2); x.fillText(t,W/2,y); };
  if(kicker){ cut(kicker.toUpperCase(),50,H*.3,700); cut(title.toUpperCase(),104,H*.64,800); } else cut(title.toUpperCase(),132,H*.52,800); }
 function plateMesh(w,h,title){ const W=1024,H=Math.round(1024*h/w), c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  const draw=t=>{ x.clearRect(0,0,W,H); let f=Math.round(H*.62); const set=()=>{ x.font=`700 ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; }; set(); while(x.measureText(t).width>W*.86&&f>12){ f-=2; set(); }
   x.textAlign='center'; x.textBaseline='middle'; x.fillStyle='rgba(0,0,25,.55)'; x.fillText(t,W/2+2,H*.54+3); x.fillStyle=goldG(x,0,H*.54-f/2,0,H*.54+f/2); x.fillText(t,W/2,H*.54); };
  const tex=new THREE.CanvasTexture(c); tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false}));
  m.renderOrder=5;   /* after the painted front, so the letters sit on its plate */
  m.userData.paint=f=>{ f(x,W,H); tex.needsUpdate=true; try{ dirty(); }catch(e){} };
  m.userData.set=t=>{ m.userData.text=t; draw(String(t||'').toUpperCase()); tex.needsUpdate=true; dirty(); }; m.userData.text=title; draw(String(title||'').toUpperCase());
  if(document.fonts&&document.fonts.load) document.fonts.load('700 80px Cinzel').then(()=>m.userData.set(m.userData.text)).catch(()=>{});
  return m; }
 const ROOM={map:'world-r-room-arena',library:'world-r-room-library','@today':'world-r-room-today',bank:'world-r-room-money',profile:'world-r-room-me'};
 function roomTex(n,aspect){ const t=picTex([n],{max:1100,later:true}); const k=Math.min(1,aspect/1.5); t.repeat.set(k,1); t.offset.set((1-k)/2,0); return t; }
 const doors={}, HNAME={}; $r.doors=doors; $r.HNAME=HNAME;
 /* ---------- the door names, cut into the marble frieze over each door (HoS 2026-12-13: not "a sign hanging above it"; "carved in the stone").
    The navy key-pattern panel over each door (measured in px of the 4000x2000 world-r-gate) becomes polished marble with the name cut in and
    gilded; the navy tablets in the gold shells become plain gold. Today's door has the keystone in the middle, so its name sits either side. ---------- */
 const FRIEZE=GJ.plates||GJ.frieze, FZ=GJ.platesY||GJ.friezeY;   /* Lane 2: the big name plates (gate.json "plates") */   /* the blank marble bands over the doors, px of the 4096 world-r2-gate */
 let gateCv=null; const carved={};
 function marble(x,x0,y0,w,h,seed){ let r=Math.floor(seed*7919)%233280; const rnd=()=>((r=(r*9301+49297)%233280)/233280);
  let g=x.createLinearGradient(0,y0,0,y0+h); g.addColorStop(0,'#FBFAF7'); g.addColorStop(.55,'#F2F0EC'); g.addColorStop(1,'#E6E3DD'); x.fillStyle=g; x.fillRect(x0,y0,w,h);
  x.save(); x.beginPath(); x.rect(x0,y0,w,h); x.clip();
  for(let i=0;i<w*h/26;i++){ x.fillStyle=rnd()<.5?`rgba(120,120,125,${.03+rnd()*.05})`:`rgba(255,253,248,${.05+rnd()*.08})`; x.fillRect(x0+rnd()*w,y0+rnd()*h,1+rnd()*2.5,1); }
  x.lineCap='round'; for(let i=0;i<Math.max(2,Math.round(w/70));i++){ x.strokeStyle=`rgba(118,120,128,${.18+rnd()*.18})`; x.lineWidth=.5+rnd()*1.2; x.beginPath(); let px=x0+rnd()*w, py=y0-3; x.moveTo(px,py); for(let k=0;k<3;k++){ const nx=px+(rnd()-.35)*h*1.4, ny=py+h*.4; x.quadraticCurveTo(px+(rnd()-.5)*h,py+h*.2,nx,ny); px=nx; py=ny; } x.stroke(); }
  g=x.createLinearGradient(0,y0,0,y0+7); g.addColorStop(0,'rgba(95,68,40,.42)'); g.addColorStop(1,'rgba(95,68,40,0)'); x.fillStyle=g; x.fillRect(x0,y0,w,7);
  g=x.createLinearGradient(x0,0,x0+6,0); g.addColorStop(0,'rgba(95,68,40,.3)'); g.addColorStop(1,'rgba(95,68,40,0)'); x.fillStyle=g; x.fillRect(x0,y0,6,h);
  g=x.createLinearGradient(0,y0+h-5,0,y0+h); g.addColorStop(0,'rgba(255,255,250,0)'); g.addColorStop(1,'rgba(255,255,250,.75)'); x.fillStyle=g; x.fillRect(x0,y0+h-5,w,5);
  x.restore(); x.strokeStyle=goldG(x,0,y0,0,y0+h); x.lineWidth=2.6; x.strokeRect(x0+1.3,y0+1.3,w-2.6,h-2.6); }
 function cutText(x,t,cx,cy,f){ x.textAlign='center'; x.textBaseline='middle'; x.font=`800 ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(f*.04)+'px';
  x.fillStyle='rgba(255,253,244,.95)'; x.fillText(t,cx,cy+Math.max(1,f*.05));      /* the lit lower wall of the cut */
  x.fillStyle='rgba(30,16,2,.98)'; x.fillText(t,cx,cy-Math.max(1.6,f*.08));         /* the shaded upper wall */
  const g=x.createLinearGradient(0,cy-f*.5,0,cy+f*.5); g.addColorStop(0,'#2E1A04'); g.addColorStop(.4,'#6E4610'); g.addColorStop(.75,'#9E6C1C'); g.addColorStop(1,'#D09A3A');   /* deep-cut, dark bronze: reads from across the plaza */ x.fillStyle=g; x.fillText(t,cx,cy); x.letterSpacing='0px'; }
 function carveIn(x,t,x0,y0,w,h,F){ if(F){ cutText(x,t,x0+w/2,y0+h*.54,F); return; } const fit=(s,f)=>{ x.font=`800 ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(f*.04)+'px'; const m=x.measureText(s).width; x.letterSpacing='0px'; return m; };
  let f=Math.round(h*.72); while(fit(t,f)>w*.92&&f>8) f--;
  if(f>=h*.4||t.indexOf(' ')<0){ cutText(x,t,x0+w/2,y0+h*.54,f); return; }
  const ws=t.split(' '); let best=1,bd=1e9; for(let i=1;i<ws.length;i++){ const d=Math.abs(ws.slice(0,i).join(' ').length-ws.slice(i).join(' ').length); if(d<bd){ bd=d; best=i; } }
  const a=ws.slice(0,best).join(' '), b=ws.slice(best).join(' '); f=Math.round(h*.42); while(Math.max(fit(a,f),fit(b,f))>w*.9&&f>8) f--;
  cutText(x,a,x0+w/2,y0+h*.29,f); cutText(x,b,x0+w/2,y0+h*.74,f); }
 /* TASHBAR in raised gold letters on a marble band (HoS 2026-12-14: "TASHBAR should be written prominently ... in a subtle way, but in a real way. The pride of being in Tashbar") */
 function tashbarBand(x,x0,y0,w,h,seed,navy){ if(navy){ const g0=x.createLinearGradient(0,y0,0,y0+h); g0.addColorStop(0,'#1E2F6B'); g0.addColorStop(.5,'#14225A'); g0.addColorStop(1,'#0C1640'); x.fillStyle=g0; x.fillRect(x0,y0,w,h); } else marble(x,x0,y0,w,h,seed);   /* navy plaque on the palace: gold reads strongly on it */ const t='TASHBAR', cx=x0+w/2, cy=y0+h*.56; let f=Math.round(h*.98); const set=()=>{ x.font=`700 ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(f*.3)+'px'; }; set(); while(x.measureText(t).width>w*.9&&f>6){ f--; set(); }
  x.textAlign='center'; x.textBaseline='middle'; const sh=Math.max(1,f*.05), ox=f*.15;   /* letterSpacing adds space after the last letter too: shift back by half of it */
  x.fillStyle=navy?'rgba(0,0,0,.6)':'rgba(70,40,6,.55)'; x.fillText(t,cx+ox+sh,cy+sh*1.4);
  x.fillStyle=navy?'rgba(255,240,190,.55)':'rgba(255,252,236,.9)'; x.fillText(t,cx+ox-sh*.6,cy-sh*.8);
  const g=x.createLinearGradient(0,cy-f*.5,0,cy+f*.5); g.addColorStop(0,'#FFF0B0'); g.addColorStop(.35,'#E9B84A'); g.addColorStop(.62,'#B9801E'); g.addColorStop(1,'#F2CD6A'); x.fillStyle=g; x.fillText(t,cx+ox,cy); x.letterSpacing='0px';
  x.strokeStyle=goldG(x,0,y0,0,y0+h); x.lineWidth=Math.max(1.5,h*.05); x.beginPath(); x.moveTo(x0,y0+x.lineWidth/2); x.lineTo(x0+w,y0+x.lineWidth/2); x.moveTo(x0,y0+h-x.lineWidth/2); x.lineTo(x0+w,y0+h-x.lineWidth/2); x.stroke(); }
 function goldKeys(){ if(!gateCv) return; const {x,c}=gateCv, k=c.width/4096; Object.keys(GM).forEach(id=>{ const cx=GM[id][0], x0=Math.round((cx-90)*k), y0=Math.round(3200*k), w=Math.round(180*k), h=Math.round(190*k);
   const im=x.getImageData(x0,y0,w,h), d=im.data; for(let o=0;o<d.length;o+=4){ const r=d[o], g=d[o+1], b=d[o+2], mx=Math.max(r,g,b), mn=Math.min(r,g,b); if(mx-mn<70) continue;
    const gold=r>=g&&g>=b&&(g-b)>(r-g)*.6; if(gold) continue; const L=(r*.3+g*.59+b*.11)/255, v=.55+L*.9; d[o]=Math.min(255,212*v); d[o+1]=Math.min(255,150*v); d[o+2]=Math.min(255,52*v); }
   x.putImageData(im,x0,y0); }); }   /* the red, blue, green and purple keystones in the picture looked cheap (HoS 2026-12-14) */
 function tashbarGate(){ if(!gateCv) return; const {x,c}=gateCv, k=c.width/4096; tashbarBand(x,GJ.tashbarBand[0]*k,GJ.tashbarBand[1]*k,GJ.tashbarBand[2]*k,GJ.tashbarBand[3]*k,11,true); gateCv.t.needsUpdate=true; }
 let plateF=0;
 /* one letter size for every door name, the largest at which each fits its band on one line (HoS 2026-12-17: the plates looked cheap; "MY LIBRARY" broke onto two lines) */
 function plateSize(x,k){ const h=(FZ[1]-FZ[0])*k; let f=Math.round(h*.68); const fit=(s,ff)=>{ x.font=`800 ${ff}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(ff*.04)+'px'; const m=x.measureText(s).width; x.letterSpacing='0px'; return m; };
  Object.keys(carved).forEach(id=>{ const segs=FRIEZE[id]; if(!segs) return; const t=String(carved[id]||'').toUpperCase(); if(!t) return;
   if(segs.length===2){ const ws=t.split(' '); if(ws.length<2) return; let best=1,bd=1e9; for(let i=1;i<ws.length;i++){ const d=Math.abs(ws.slice(0,i).join(' ').length-ws.slice(i).join(' ').length); if(d<bd){ bd=d; best=i; } } [ws.slice(0,best).join(' '),ws.slice(best).join(' ')].forEach((p,i)=>{ const w=(segs[i][1]-segs[i][0])*k; while(fit(p,f)>w*.93&&f>8) f--; }); return; }
   const w=(segs[0][1]-segs[0][0])*k; while(fit(t,f)>w*.95&&f>8) f--; });
  return f; }
 function carve(id,title){ carved[id]=title; if(!gateCv) return; const {x,c}=gateCv, k=c.width/4096, segs=FRIEZE[id]; if(!segs) return;
  const t=String(title||'').toUpperCase(); let parts=[t];
  if(segs.length===2){ const ws=t.split(' '); if(ws.length>1){ let best=1,bd=1e9; for(let i=1;i<ws.length;i++){ const d=Math.abs(ws.slice(0,i).join(' ').length-ws.slice(i).join(' ').length); if(d<bd){ bd=d; best=i; } } parts=[ws.slice(0,best).join(' '),ws.slice(best).join(' ')]; } else parts=[t,'★']; }
  const F=plateSize(x,k); if(F!==plateF){ plateF=F; Object.keys(carved).forEach(o=>{ if(o!==id) carve(o,carved[o]); }); }
  segs.forEach((sg,i)=>{ const x0=sg[0]*k, w=(sg[1]-sg[0])*k, y0=FZ[0]*k, h=(FZ[1]-FZ[0])*k; marble(x,x0,y0,w,h,i+1+id.length*3); if(parts[i]==='★') return; if(parts[i]) carveIn(x,parts[i],x0,y0,w,h,F); });
  gateCv.t.needsUpdate=true; try{ dirty(); }catch(e){} }
 function goldTablets(x,c){ const k=c.width/4096; Object.keys(GM).forEach(id=>{ const g=GM[id], w=g[4]*k*1.12, h=w/3.6, x0=Math.round(g[0]*k-w/2), y0=Math.round(g[3]*k-h/2);
   const im=x.getImageData(x0,y0,Math.round(w),Math.round(h)), d=im.data, W=im.width, H=im.height;
   for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const o=(j*W+i)*4, r=d[o], gg=d[o+1], b=d[o+2]; const nv=Math.max(0,Math.min(1,((b-r)-6)/30))*(r<140?1:0); if(nv<=0) continue;
    const v=j/H, L=.9+.22*(1-v)-.1*Math.abs(i/W-.5); const R=Math.min(255,246*L), G=Math.min(255,200*L), Bq=Math.min(255,96*L);
    d[o]=r+(R-r)*nv; d[o+1]=gg+(G-gg)*nv; d[o+2]=b+(Bq-b)*nv; }
   x.putImageData(im,x0,y0); }); }
 function door(id,css,pic){ const s=size(id), x=DOOR[id].x, g=new THREE.Group(); g.position.set(x,0,0); gate.add(g);
  const D=0;
  /* the room behind: a short tunnel and the hall's painting at its end, lit */
  const RH=archTop(id)+.2, RW=RH*1.5;   /* the whole room picture, wider than the doorway: walking in, it fills the screen as the page will */
  /* HoS 2026-12-20: walking in must end IN the room, as the room page shows it (no zoom into the desk, then a jump to "another room").
     The tunnel stays short; as he walks through the doorway the screen melts into the room page's own picture (road.js walkFade), so no
     plain brown box is ever seen (fresh review 2026-12-20). */
  const RD=5;
  const tun=new THREE.Mesh(new THREE.BoxGeometry(RW,RH,RD,1,1,1),new THREE.MeshBasicMaterial({color:0x5A3418,side:THREE.BackSide})); tun.position.set(0,(archTop(id)+.2)/2,-D-RD/2); g.add(tun);
  const room=new THREE.Mesh(new THREE.PlaneGeometry(RW,RH),new THREE.MeshBasicMaterial({map:roomTex(ROOM[id],1.5),fog:false,toneMapped:false})); room.position.set(0,(archTop(id)+.2)/2,-D-RD+.05); g.add(room);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(s.lw*2+.6,D+RD+.2),MARBLE); fl.rotation.x=-Math.PI/2; fl.position.set(0,.03,-(D+RD+.2)/2+.05); g.add(fl);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0})); glow.scale.set(s.lw*3,s.lw*3,1); glow.position.set(0,s.lh*.7,.4); g.add(glow);   /* a soft hint on the door he is pointing at, never when it opens */
  /* the fan of gold in the arch over the leaves */
  /* the leaves: hinged at the outer edges, they swing in */
  const mk=(tex,side)=>{ const piv=new THREE.Group(); piv.position.set(side*s.lw,0,-.03); g.add(piv); const m=new THREE.Mesh(new THREE.BoxGeometry(s.lw,s.lh,.12),[WOOD,WOOD,WOOD,WOOD,LEAFM(tex),LEAFM(tex)]);
   m.position.set(-side*s.lw/2,s.lh/2,0); m.castShadow=true; piv.add(m); return piv; };
  const tall=s.lw/s.lh<.4, L=mk(leafTex('world-r-door-l',tall),-1), Rr=mk(leafTex('world-r-door-r',tall),1);
  /* the doorway's depth (HoS 2026-12-17: the doors looked cheap, stuck on): a soft shadow falls from the stone onto the top and sides of the
     closed leaves, so they sit deep in the wall. It fades as they open. */
  const rev=new THREE.Mesh(new THREE.PlaneGeometry(s.lw*2,s.lh),new THREE.MeshBasicMaterial({map:REVEAL,transparent:true,depthWrite:false,toneMapped:false}));
  rev.position.set(0,s.lh/2,.04); rev.renderOrder=2; g.add(rev);
  /* gold arch frame */
  const arc=new THREE.Mesh(new THREE.TorusGeometry(s.lw+.12,.14,10,40,Math.PI),GOLD); arc.position.set(0,s.lh,.04); g.add(arc);
  [-1,1].forEach(k=>{ const sd=new THREE.Mesh(new THREE.BoxGeometry(.26,s.lh,.3),GOLD); sd.position.set(k*(s.lw+.12),s.lh/2,.04); sd.userData.side=1; g.add(sd); });
  /* (the coloured key blocks over the doors are gone: HoS 2026-12-14, the palace front should not look cheap) */
  const keyG=new THREE.Mesh(new THREE.BoxGeometry(.7,.12,.4),GOLD); keyG.position.set(0,s.lh+s.lw-.1,.12); g.add(keyG);
  /* steps up to it */
  const st=new THREE.Mesh(new THREE.BoxGeometry(s.lw*2+1.2,.18,.9),MARBLE); st.position.set(0,.09,.45); st.receiveShadow=true; g.add(st);
  [arc,keyG,st].concat(g.children.filter(c=>c.userData.side)).forEach(m=>{ codeBits.push(m); if(painted) m.visible=false; });
  const plate={userData:{set:tt=>carve(id,tt)}}; carve(id,id==='@today'?'My Learning':(HNAME[id]||id));
  /* Lane 2 (audit 6): pointing at a door lights its name from within, and its leaves part a finger's width with gold light in the gap */
  const seg=(FRIEZE[id]||[[GM[id][0]-GM[id][4]/2,GM[id][0]+GM[id][4]/2]])[0], pw=(seg[1]-seg[0])*GS, ph=(FZ[1]-FZ[0])*GS;
  const nameGlow=new THREE.Mesh(new THREE.PlaneGeometry(pw*512/440,ph*160/100),new THREE.MeshBasicMaterial({map:NAMEGLOW,transparent:true,depthWrite:false,opacity:0,toneMapped:false}));
  nameGlow.position.set((seg[0]+seg[1])/2*GS-GH/2*GS-x,(GH-(FZ[0]+FZ[1])/2)*GS,.12); nameGlow.renderOrder=3; g.add(nameGlow);
  const gapLight=new THREE.Mesh(new THREE.PlaneGeometry(s.lw*.9,s.lh*.96),new THREE.MeshBasicMaterial({map:GAPGLOW,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,toneMapped:false}));
  gapLight.position.set(0,s.lh*.48,-s.lw*.3-.2); gapLight.renderOrder=-1; g.add(gapLight);   /* drawn before the leaves, so it shows only between them */
  g.userData.id=id; const o={id,g,L,R:Rr,glow,rev,inside:[tun,room,fl],open:0,want:0,x,s,css,plate,rcy:RH/2,rw:RW,rh:RH,rd:RD-.05,pic:ROOM[id],nameGlow,gapLight,aim:0,part:0}; doors[id]=o; return o; }
 /* the light textures for the name and the gap, drawn once */
 const NAMEGLOW=canvasTex(512,160,(x)=>{   /* a lit gold frame round the plate and a warm light over the stone, as if lamps inside it came on */
  const R=(i,c,b)=>{ x.save(); x.shadowColor='rgba(255,170,40,1)'; x.shadowBlur=b; x.strokeStyle=c; x.lineWidth=i; x.strokeRect(36,30,440,100); x.restore(); };
  const g=x.createLinearGradient(0,30,0,130); g.addColorStop(0,'rgba(255,200,90,.42)'); g.addColorStop(.5,'rgba(255,226,150,.22)'); g.addColorStop(1,'rgba(255,190,70,.45)'); x.fillStyle=g; x.fillRect(36,30,440,100);
  R(14,'rgba(240,170,40,1)',30); R(7,'rgba(255,214,110,1)',10); R(3,'rgba(255,248,215,1)',3); });
 const GAPGLOW=canvasTex(128,256,(x)=>{ const g=x.createLinearGradient(0,0,128,0); g.addColorStop(0,'rgba(255,200,90,0)'); g.addColorStop(.42,'rgba(240,170,60,.7)'); g.addColorStop(.5,'rgba(255,206,110,.85)'); g.addColorStop(.58,'rgba(240,170,60,.7)');   /* warm gold, never a white crack (fresh review 2026-12-20) */ g.addColorStop(1,'rgba(255,200,90,0)'); x.fillStyle=g; x.fillRect(0,0,128,256); });
 /* each frame, per door: on = he points at it; idle = seconds he has stood at the doors without pointing (-1 when he is not at the doors).
    After 4 quiet seconds the doors glow once, left to right, as an invitation (no words). Returns nothing; sets o.part (extra leaf angle). */
 let waved=false, readyT=-1, invited=false;
 function aimDoor(o,dt,t,on,idle){ if(idle<0){ waved=false; invited=false; readyT=-1; } else { if(readyT<0) readyT=t; idle=Math.min(idle,t-readyT); }   /* quiet time counts from when he stands at the doors */ const e=1-Math.exp(-dt*7);
  o.aim+=((on&&!o.want?1:0)-o.aim)*e; o.part=o.aim*.32;   /* about 18 degrees: a finger's width of light between the leaves, seen from the plaza */
  let inv=0; if(!waved&&idle>=4){ if(!invited){ invited=true; self.RoyalSound?.play('royal-doors-invite'); } const d=idle-4-(o.x+16)/32*1.3; inv=d>0&&d<1.1?Math.sin(d/1.1*Math.PI):0; if(idle>7) waved=true; }
  if($r.reduce) inv=0;
  o.nameGlow.material.opacity=Math.min(1,o.aim*(.85+Math.sin(t*2.4)*.1)+inv*.8); o.gapLight.material.opacity=Math.min(1,o.aim+inv*.5)*(o.want?0:.75);
  o.glow.material.opacity+=((on?.18:inv*.22)-o.glow.material.opacity)*e; }
 $r.aimDoor=aimDoor;
 $s.rattle=0;
 function codeLights(n,state){ const pl=$r.ENTD.plate; if(!pl||($s.codeDone&&state!=='done')) return; pl.userData.paint((x,W,H)=>{ x.clearRect(0,0,W,H); const r=H*.24, gap=W*.17, y=H*.52;
  for(let i=0;i<4;i++){ const cx=W/2+(i-1.5)*gap; x.beginPath(); x.arc(cx,y,r,0,TAU);
   if(i<n){ const bad=state==='bad', g=x.createRadialGradient(cx-r*.3,y-r*.3,1,cx,y,r*1.6); g.addColorStop(0,bad?'#FFD0D0':'#FFF8DC'); g.addColorStop(.5,bad?'#E0424A':'#F4C24E'); g.addColorStop(1,bad?'rgba(160,20,30,0)':'rgba(200,140,30,0)'); x.shadowColor=bad?'#FF4050':'#FFD86A'; x.shadowBlur=r*1.4; x.fillStyle=g; x.fill(); x.shadowBlur=0; }
   x.lineWidth=r*.22; x.strokeStyle=goldG(x,0,y-r,0,y+r); x.beginPath(); x.arc(cx,y,r,0,TAU); x.stroke(); } }); if(state==='bad') $s.rattle=1; }
 $s.codeDone=false;
 function setPlate(id,title){ const o=doors[id]; if(o) o.plate.userData.set(title); }
 door('@today','#B8862B',null);
}
