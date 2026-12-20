export function cover($r){ const $s=$r.s, {THREE,TAU,cam,dirty,loadImg,picTex,canvasTex,plateMesh,tashbarBand,codeLights}=$r; $r.layoutDoors=layoutDoors; $r.layoutSun=layoutSun;
 /* the middle door opens on gold light; a soft sun stands in it */
 /* ---------- signing in: the painted royal avenue (world-signin-bg). HoS 2026-12-14: "Let's just start in that picture ... You can zoom down
    into this thing, into this building." The picture hangs in front of the camera; the four jewels of the code sit on its palace door; the right
    code flashes the door gold and the picture zooms down the avenue into it, and the 3D palace opens. ---------- */
 const ENT=12, entry=new THREE.Group(); $r.entry=entry; cam.add(entry); entry.position.z=-40;
 const CVW=2200, CVH=1238, DOORP=[1100,492]; $r.CVW=CVW; $r.CVH=CVH;          /* px of the two slices side by side; the palace door */
 const ENTD={}, coverM=new THREE.MeshBasicMaterial({map:picTex(['world-signin-bg-1','world-signin-bg-2'],{max:4096,fill:'#CFE3F2',draw:(x,c)=>{ coverCv={x,c}; const k=c.width/CVW, paint=()=>{ tashbarBand(x,1004*k,298*k,192*k,30*k,5); }; setTimeout(cutHole,0); paint(); if(document.fonts&&document.fonts.load) document.fonts.load('700 40px Cinzel').then(()=>{ paint(); coverM.map.needsUpdate=true; dirty(); }).catch(()=>{}); }}),transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false}); $r.ENTD=ENTD; $r.coverM=coverM;
 const coverP=new THREE.Mesh(new THREE.PlaneGeometry(1,CVH/CVW),coverM); $r.coverP=coverP; coverP.renderOrder=15; entry.add(coverP);
 const DL=new THREE.Vector2((DOORP[0]-CVW/2)/CVW,(CVH/2-DOORP[1])/CVW); $r.DL=DL;   /* the door in the plane's own units */
 { const pw=.06, p2=plateMesh(pw,pw/5.25,''); p2.material.depthTest=false; p2.renderOrder=16; p2.position.set(DL.x,DL.y,.001); coverP.add(p2); ENTD.plate=p2; ENTD.pw=pw; codeLights(0,''); }
 /* the painting's own front doors (px of world-signin-bg: leaves x 1047-1153, y 432-602, arched top) swing open on golden light */
 const DPX={x0:1047.5,x1:1152.5,y0:432.5,y1:602,cy:487.5,rx:65,ry:55}, DK=4, toL=(px,py)=>[(px-CVW/2)/CVW,(CVH/2-py)/CVW];
 const archPath=(x,ox,oy)=>{ x.beginPath(); x.ellipse((1100-ox)*DK,(DPX.cy-oy)*DK,DPX.rx*DK,DPX.ry*DK,0,Math.PI,TAU); x.lineTo((DPX.x1+20-ox)*DK,(DPX.cy-oy)*DK); x.lineTo((DPX.x1+20-ox)*DK,(DPX.y1-oy)*DK); x.lineTo((DPX.x0-20-ox)*DK,(DPX.y1-oy)*DK); x.lineTo((DPX.x0-20-ox)*DK,(DPX.cy-oy)*DK); x.closePath(); };
 const dW=(DPX.x1-DPX.x0)/2, dH=DPX.y1-DPX.y0, lw=dW/CVW, lh=dH/CVW;
 /* behind the painted door: a hole in the painting, so the real 3D palace shows through as the leaves open (HoS 2026-12-14: "it just looks like we're walking into the real palace") */
 let coverCv=null, leavesReady=false, holeCut=false;
 function cutHole(){ if(holeCut||!coverCv||!leavesReady) return; const {x,c}=coverCv, k=c.width/CVW; x.save(); x.globalCompositeOperation='destination-out'; x.beginPath(); x.ellipse(1100*k,DPX.cy*k,(dW-1)*k,(DPX.ry-1)*k,0,Math.PI,TAU);   /* HoS 2026-12-20: the hole was the arch's width (65 px), wider than the leaves (52.5), so blue slits showed at both sides of the closed doors */ x.lineTo((DPX.x1-1)*k,(DPX.y1-.5)*k); x.lineTo((DPX.x0+1)*k,(DPX.y1-.5)*k); x.closePath(); x.fill(); x.restore(); coverM.map.needsUpdate=true; holeCut=true; dirty(); }
 const leaves=[-1,1].map(k=>{ const m=new THREE.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false,side:THREE.DoubleSide,opacity:0});
   const geo=new THREE.PlaneGeometry(lw,lh).translate(-k*lw/2,0,0), mesh=new THREE.Mesh(geo,m), hinge=new THREE.Group(); mesh.renderOrder=15.4;
   const [hx,hy]=toL(k<0?DPX.x0:DPX.x1,(DPX.y0+DPX.y1)/2); hinge.position.set(hx,hy,.0006); hinge.add(mesh); coverP.add(hinge); return {k,hinge,m}; });
 Promise.all(['world-signin-bg-1','world-signin-bg-2'].map(loadImg)).then(([a,b])=>{ if(!a||!b) return; const sx=a.naturalWidth/1100;
   leaves.forEach(L=>{ const ox=L.k<0?DPX.x0:1100, c=document.createElement('canvas'); c.width=Math.round(dW*DK); c.height=Math.round(dH*DK); const x=c.getContext('2d');
    x.save(); archPath(x,ox,DPX.y0); x.clip(); const im=L.k<0?a:b, ix=L.k<0?ox:0; x.drawImage(im,ix*sx,DPX.y0*sx,dW*sx,dH*sx,0,0,c.width,c.height); x.restore();
    x.fillStyle='rgba(60,30,0,.35)'; x.fillRect(L.k<0?c.width-2:0,0,2,c.height);   /* the seam between the leaves */
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; L.m.map=t; L.m.opacity=1; L.m.needsUpdate=true; }); leavesReady=true; cutHole(); dirty(); });
 $s.doorOpen=0;
 function layoutDoors(){ const a=$s.doorOpen*$s.doorOpen*(3-2*$s.doorOpen)*1.5; leaves.forEach(L=>{ L.hinge.rotation.y=-L.k*a; L.m.color.setScalar(1-.45*Math.sin(Math.min(a,1.5)/1.5*Math.PI/2)); if(L.m.map) L.m.opacity=Math.max(0,1-$s.zoomK*2.2); });
  if(ENTD.plate){ ENTD.plate.material.transparent=true; ENTD.plate.material.opacity=Math.max(0,1-$s.doorOpen*4); ENTD.plate.visible=$s.doorOpen<.25; } }
 /* the painting's warm sun: golden light pours in from the top left over the palace home, with soft rays */
 const sunWash=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:canvasTex(1024,512,(x,c)=>{
   let g=x.createRadialGradient(60,20,0,60,20,620); g.addColorStop(0,'rgba(255,250,228,1)'); g.addColorStop(.12,'rgba(255,236,170,.75)'); g.addColorStop(.45,'rgba(255,205,110,.22)'); g.addColorStop(1,'rgba(255,190,90,0)'); x.fillStyle=g; x.fillRect(0,0,1024,512);
   x.globalCompositeOperation='lighter'; for(let i=0;i<7;i++){ const a=.12+i*.11, w=.025+(i%3)*.012; x.save(); x.translate(60,20); x.rotate(a); const r=x.createLinearGradient(0,0,900,0); r.addColorStop(0,'rgba(255,240,190,.12)'); r.addColorStop(1,'rgba(255,220,150,0)'); x.fillStyle=r; x.beginPath(); x.moveTo(0,0); x.lineTo(900,-900*w); x.lineTo(900,900*w); x.closePath(); x.fill(); x.restore(); }
   g=x.createLinearGradient(0,512,0,300); g.addColorStop(0,'rgba(255,214,140,.25)'); g.addColorStop(1,'rgba(255,214,140,0)'); x.fillStyle=g; x.fillRect(0,300,1024,212); }),transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false,blending:THREE.AdditiveBlending,opacity:0}));
 sunWash.renderOrder=14; sunWash.position.z=-10; cam.add(sunWash);
 let sunK=1; function layoutSun(t){ const hh=2*10*Math.tan(cam.fov*Math.PI/360), hw=hh*cam.aspect; sunWash.scale.set(hw*1.02,hh*1.02,1); sunK+=(($r.B.mode==='run'||$r.B.mode==='gone'?0:1)-sunK)*.08; sunWash.material.opacity=(1-$s.coverA)*sunK*(.62+Math.sin(t*.7)*.06); sunWash.visible=$s.coverA<.999; }
 $s.coverA=1; $s.zoomK=0; const FAR=26; $r.FAR=FAR;
}

export function coverLayout($r){ const $s=$r.s, {cam,entry,CVW,CVH,coverM,coverP,DL}=$r; $r.layoutCover=layoutCover;
 function layoutCover(t){ const hh=2*40*Math.tan(cam.fov*Math.PI/360), hw=hh*cam.aspect, W=Math.max(hw,hh*CVW/CVH)*1.02, s=1+$s.zoomK*$s.zoomK*(cam.aspect<1?5:9);
  coverP.scale.set(W*s,W*s,1); coverP.position.set(-DL.x*W*s*$s.zoomK+Math.sin(t*38)*.25*$s.rattle,-DL.y*W*s*$s.zoomK,0); coverM.opacity=$s.coverA; entry.visible=$s.coverA>.002; }
}

export function coins($r){ const $s=$r.s, {THREE,canvas,TAU,reduce,scene,cam,dirty,flushLater,canvasTex,glowTex,codeLights,ENTD}=$r; $r.jewelPos=jewelPos; $r.dropSparks=dropSparks; $r.snd=snd; $r.press=press; $r.codeIn=codeIn; $r.stepSparks=stepSparks; $r.stepCoins=stepCoins; $r.pickCoin=pickCoin;
 /* ---------- the code: ten gold coins float before the gatehouse (HoS: "natural ... super cool and smooth ... immersive"; "gold coin keys").
    He taps a coin: it sinks, spins, and a spark of gold flies up to the gatehouse plate, where a jewel lights with a chime.
    After four the jewels flash, the sun over the door glows and the doors swing in. The coins ride with the camera, so they always sit
    in the bottom of the picture on any screen; the door names are cut into the marble above each door. ---------- */
 scene.add(cam);
 const coinG=new THREE.Group(); $r.coinG=coinG; cam.add(coinG); coinG.visible=false;
 const COINS=['1','2','3','4','5','6','7','8','9','0','back'], coins=[];
 function coinFace(d){ const S=256, c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d'), C=S/2;
  const paint=()=>{ x.clearRect(0,0,S,S);
   let g=x.createRadialGradient(C-34,C-40,4,C,C,C); g.addColorStop(0,'#FFFCEB'); g.addColorStop(.14,'#FFE9A2'); g.addColorStop(.42,'#F4C04A'); g.addColorStop(.74,'#C2851C'); g.addColorStop(.92,'#8E5C10'); g.addColorStop(1,'#5A3806'); x.fillStyle=g; x.beginPath(); x.arc(C,C,C-2,0,TAU); x.fill();
   for(let r=30;r<C-30;r+=5){ x.strokeStyle=r%10?'rgba(255,248,220,.10)':'rgba(120,76,12,.08)'; x.lineWidth=1.2; x.beginPath(); x.arc(C,C,r,0,TAU); x.stroke(); }   /* lathe-turned rings: polished metal */
   g=x.createLinearGradient(0,0,S,S); g.addColorStop(0,'#FFFDF0'); g.addColorStop(.3,'#FFD866'); g.addColorStop(.55,'#C98E24'); g.addColorStop(.8,'#FFE7A0'); g.addColorStop(1,'#6E440A'); x.strokeStyle=g; x.lineWidth=14; x.beginPath(); x.arc(C,C,C-9,0,TAU); x.stroke();
   g=x.createLinearGradient(S,S,0,0); g.addColorStop(0,'rgba(255,246,208,.9)'); g.addColorStop(1,'rgba(110,70,15,.8)'); x.strokeStyle=g; x.lineWidth=2.5; x.beginPath(); x.arc(C,C,C-17,0,TAU); x.stroke();
   for(let i=0;i<40;i++){ const a=i/40*TAU, r=C-26; x.fillStyle='rgba(120,78,16,.55)'; x.beginPath(); x.arc(C+Math.cos(a)*r+.8,C+Math.sin(a)*r+.8,2.6,0,TAU); x.fill(); x.fillStyle='#FFE69A'; x.beginPath(); x.arc(C+Math.cos(a)*r,C+Math.sin(a)*r,2.2,0,TAU); x.fill(); }
   g=x.createRadialGradient(C-40,C-48,4,C-40,C-48,78); g.addColorStop(0,'rgba(255,255,245,.7)'); g.addColorStop(1,'rgba(255,255,240,0)'); x.fillStyle=g; x.beginPath(); x.arc(C,C,C-30,0,TAU); x.fill();
   const emboss=(drawP)=>{ x.save(); x.translate(4.5,6); x.fillStyle='rgba(60,32,0,.9)'; drawP(); x.restore(); x.save(); x.translate(2,3); x.fillStyle='rgba(110,64,6,.95)'; drawP(); x.restore(); x.save(); x.translate(-2,-2); x.fillStyle='rgba(255,250,222,.95)'; drawP(); x.restore();
    g=x.createLinearGradient(0,C-60,0,C+60); g.addColorStop(0,'#FFF6D2'); g.addColorStop(.45,'#E2A636'); g.addColorStop(.75,'#A8701A'); g.addColorStop(1,'#7A4A0A'); x.fillStyle=g; drawP(); };
   if(d==='back') emboss(()=>{ x.beginPath(); x.moveTo(C-58,C); x.lineTo(C-14,C-40); x.lineTo(C-14,C-17); x.lineTo(C+52,C-17); x.lineTo(C+52,C+17); x.lineTo(C-14,C+17); x.lineTo(C-14,C+40); x.closePath(); x.fill(); });
   else { x.font=`900 156px Cinzel, 'Trajan Pro', Georgia, serif`; x.textAlign='center'; x.textBaseline='middle'; x.lineJoin='round'; const Y=C+10;   /* the number stands out: a dark engraved edge, then a bright raised face (HoS 2026-12-16: "more pronounced") */
    g=x.createRadialGradient(C,C,10,C,C,C-30); g.addColorStop(0,'rgba(120,70,8,.32)'); g.addColorStop(.7,'rgba(120,70,8,.12)'); g.addColorStop(1,'rgba(120,70,8,0)'); x.fillStyle=g; x.beginPath(); x.arc(C,C,C-30,0,TAU); x.fill();   /* a sunk field behind it */
    x.fillStyle='rgba(50,24,0,.55)'; x.fillText(d,C+5,Y+7); x.strokeStyle='rgba(52,26,0,.95)'; x.lineWidth=11; x.strokeText(d,C+1.5,Y+2);
    x.fillStyle='rgba(255,252,232,1)'; x.fillText(d,C-2.5,Y-3);
    g=x.createLinearGradient(0,Y-62,0,Y+62); g.addColorStop(0,'#FFF4C4'); g.addColorStop(.38,'#F6C54C'); g.addColorStop(.7,'#C88A1E'); g.addColorStop(1,'#8E560C'); x.fillStyle=g; x.fillText(d,C,Y);
    x.strokeStyle='rgba(255,246,206,.55)'; x.lineWidth=1.5; x.strokeText(d,C-1,Y-1.5); } };
  paint(); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8;
  if(document.fonts&&document.fonts.load) document.fonts.load('700 100px Cinzel').then(()=>{ paint(); t.needsUpdate=true; dirty(); }).catch(()=>{}); return t; }
 const edgeTex=canvasTex(512,16,(x)=>{ for(let i=0;i<128;i++){ x.fillStyle=i%2?'#C08A2C':'#FFE08C'; x.fillRect(i*4,0,4,16); } const g=x.createLinearGradient(0,0,512,0); g.addColorStop(0,'rgba(60,35,5,.45)'); g.addColorStop(.25,'rgba(255,240,200,.25)'); g.addColorStop(.5,'rgba(60,35,5,.45)'); g.addColorStop(.75,'rgba(255,240,200,.25)'); g.addColorStop(1,'rgba(60,35,5,.45)'); x.fillStyle=g; x.fillRect(0,0,512,16); });
 const edgeGeo=new THREE.CylinderGeometry(1,1,.16,48,1,true); edgeGeo.rotateX(Math.PI/2);
 const faceGeo=new THREE.CircleGeometry(1,48);
 const COIN_VS='varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
 const COIN_FS='uniform sampler2D map; uniform float glint, glow, press, tilt; varying vec2 vUv; void main(){ vec4 c=texture2D(map,vUv); if(c.a<.04) discard; float d=(vUv.x+vUv.y)*.5-glint; float b=exp(-d*d*320.); float hx=vUv.x-(.38+tilt*1.8), hy=vUv.y-.64; float sh=exp(-(hx*hx*14.+hy*hy*22.)); vec2 sp=vUv-vec2(.38+tilt*1.8,.64); float star=(exp(-abs(sp.x)*90.)*exp(-abs(sp.y)*14.)+exp(-abs(sp.y)*90.)*exp(-abs(sp.x)*14.))*(.5+.5*sin(glint*9.)); vec3 col=c.rgb*(1.08-press*.22)+vec3(1.,.97,.86)*(b*.85+sh*.32+star*.55)*c.a+vec3(1.,.82,.36)*glow*.4; gl_FragColor=vec4(col,c.a);\n#include <colorspace_fragment>\n}';
 COINS.forEach((d,i)=>{ const g=new THREE.Group(); coinG.add(g);
  const u={map:{value:coinFace(d)},glint:{value:-1},glow:{value:0},press:{value:0},tilt:{value:0}};
  const face=new THREE.Mesh(faceGeo,new THREE.ShaderMaterial({uniforms:u,vertexShader:COIN_VS,fragmentShader:COIN_FS,transparent:true,fog:false})); face.position.z=.081; face.renderOrder=20;
  const back=new THREE.Mesh(faceGeo,face.material); back.rotation.y=Math.PI; back.position.z=-.081; back.renderOrder=20;
  const edge=new THREE.Mesh(edgeGeo,new THREE.MeshBasicMaterial({map:edgeTex,fog:false,toneMapped:false})); edge.renderOrder=19;
  g.add(edge,face,back); face.userData.key=d; back.userData.key=d; edge.userData.key=d;
  coins.push({d,g,u,face,back,edge,i,p:0,spin:0,hov:0,in:0,out:0,home:new THREE.Vector3(),r:.1}); });
 let coinsOn=false, coinsT=0; $s.coinsGone=false;
 function layoutCoins(tall){ const D=4, hh=D*Math.tan(cam.fov*Math.PI/360), hw=hh*cam.aspect, lift=$s.vo*2*hh;
  if(!tall){ const n=11, span=Math.min(hw*1.62,hh*2.5), step=span/(n-1), r=Math.min(step*.43,hh*.105);
   coins.forEach((c,i)=>{ const u=(i-(n-1)/2)/((n-1)/2); c.r=i===10?r*.82:r; c.home.set(u*span/2,-hh*.78+u*u*r*.9-lift,-D); }); }
  else { const r=Math.min(hw*2*.88/6*.43,hh*.085), step=r*2.32;
   coins.forEach((c,i)=>{ const row=i<6?0:1, k=row?i-6:i, n=row?5:6; const u=k-(n-1)/2; c.r=i===10?r*.82:r; c.home.set(u*step,-hh*(row?.84:.84)+(row?0:step*.98)+Math.abs(u)*Math.abs(u)*r*.06-lift,-D); }); } }
 /* flies: from the coin he tapped up to the next jewel on the plate */
 const flies=[]; $r.flies=flies; $s.lit=0; let lastCoin=null; $s.unlockFx=0; $s.badT=0; $s.badPend=false; $s.afterBad=null;
 const sparkMat=new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false});
 function jewelPos(i,v){ const pw=ENTD.pw, ph=pw/5.25; v.set((i-1.5)*.17*pw,(.5-.52)*ph,.002); return ENTD.plate.localToWorld(v); }
 function launch(idx){ const s={idx,t:0,a:new THREE.Vector3(),b:new THREE.Vector3(),m:new THREE.Vector3(),trail:[]};
  const c=lastCoin||coins[4]; c.face.getWorldPosition(s.a); jewelPos(idx,s.b); s.m.copy(s.a).lerp(s.b,.5); s.m.y+=1.2; s.m.z+=1.5;
  for(let k=0;k<7;k++){ const sp=new THREE.Sprite(sparkMat.clone()); sp.renderOrder=30; sp.material.opacity=1-k/7; scene.add(sp); s.trail.push(sp); }
  flies.push(s); }
 function dropSparks(){ flies.forEach(s=>s.trail.forEach(sp=>{ scene.remove(sp); sp.material.dispose(); })); flies.length=0; }
 /* a few quiet sounds, made here (no files): a clink, a ting, a chord */
 let AC=null; function snd(kind){ const R=self.RoyalSound; if(R){ if(kind==='clink') R.coin(($s.lit+flies.length)%4); else if(kind==='ting') R.ting($s.lit-1); else R.play(kind==='done'?'royal-code-right':'game-sfx-soft-miss'); return; } if(reduce) return;   /* Lane 5: royal/sound.js when it is loaded (SOUND.md) */ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); const t0=AC.currentTime;
  const tone=(f,at,len,vol,type)=>{ const o=AC.createOscillator(), g=AC.createGain(); o.type=type||'sine'; o.frequency.value=f; g.gain.setValueAtTime(0,t0+at); g.gain.linearRampToValueAtTime(vol,t0+at+.008); g.gain.exponentialRampToValueAtTime(.0001,t0+at+len); o.connect(g); g.connect(AC.destination); o.start(t0+at); o.stop(t0+at+len+.05); };
  if(kind==='clink'){ tone(2637,0,.18,.035,'triangle'); tone(3951,.012,.14,.02); }
  else if(kind==='ting'){ tone(1568+$s.lit*196,0,.6,.04); tone(3136+$s.lit*392,0,.3,.012); }
  else if(kind==='done'){ [784,988,1175,1568].forEach((f,i)=>tone(f,i*.07,1.3,.035)); }
  else if(kind==='bad'){ tone(233,0,.28,.05,'triangle'); tone(220,.14,.32,.05,'triangle'); } }catch(e){} }
 function press(d){ const c=coins.find(c=>c.d===d); if(!c) return; lastCoin=c; c.p=1; if(d!=='back') c.spin=1; snd('clink'); dirty(); }
 function codeIn(n,state){ flushLater(); if($s.codeDone&&state!=='done') return;
  if(state==='bad'){ if(flies.length){ $s.badPend=true; return; } fireBad(); return; }
  if($s.badPend||$s.badT>0){ $s.afterBad=n; return; }
  const want=$s.lit+flies.length;
  if(n>want&&!reduce){ for(let i=want;i<n;i++) launch(i); }
  else if(n!==want||reduce){ dropSparks(); $s.lit=n; codeLights(n,''); } dirty(); }
 function fireBad(){ $s.badPend=false; $s.lit=4; codeLights(4,'bad'); snd('bad'); $s.badT=.9; }
 function stepSparks(dt){ for(let j=flies.length-1;j>=0;j--){ const s=flies[j]; s.t+=dt/.55; const k=Math.min(1,s.t), e=1-Math.pow(1-k,2.2);
   s.trail.forEach((sp,q)=>{ const kk=Math.max(0,e-q*.035), a=1-kk; sp.position.set(a*a*s.a.x+2*a*kk*s.m.x+kk*kk*s.b.x,a*a*s.a.y+2*a*kk*s.m.y+kk*kk*s.b.y,a*a*s.a.z+2*a*kk*s.m.z+kk*kk*s.b.z); const sc=(q?.42:.8)*(1-q/10); sp.scale.set(sc,sc,1); });
   if(k>=1){ s.trail.forEach(sp=>{ scene.remove(sp); sp.material.dispose(); }); flies.splice(j,1); $s.lit=Math.max($s.lit,s.idx+1); codeLights($s.lit,''); $s.burst=1; snd('ting'); } }
  if($s.badPend&&!flies.length) fireBad();
  if($s.badT>0){ $s.badT-=dt; if($s.badT<=0){ const n=$s.afterBad==null?0:$s.afterBad; $s.afterBad=null; $s.lit=0; codeLights(0,''); codeIn(n,''); } } }
 $s.burst=0; const burstS=new THREE.Sprite(sparkMat.clone()); $r.burstS=burstS; burstS.renderOrder=30; burstS.visible=false; scene.add(burstS);
 const sunS=new THREE.Sprite(sparkMat.clone()); $r.sunS=sunS; sunS.renderOrder=29; sunS.visible=false; scene.add(sunS);
 function stepCoins(dt,t,tall){ const show=$r.B.mode==='gate'||$r.B.mode==='enter'&&!$s.coinsGone;
  if(show&&!coinG.visible){ coinG.visible=true; coinsT=0; coins.forEach(c=>{ c.in=reduce?1:0; c.out=0; }); }
  if(!show&&coinG.visible&&$r.B.mode!=='enter'){ coinG.visible=false; }
  if(!coinG.visible) return; coinsT+=dt; layoutCoins(tall);
  coins.forEach((c,i)=>{ if(!reduce){ c.in=Math.min(1,c.in+dt*2.6*(coinsT>i*.05?1:0)); } const ein=1-Math.pow(1-c.in,3);
   c.p=Math.max(0,c.p-dt*3.2); c.spin=Math.max(0,c.spin-dt*1.8); c.hov+=(($s.hotCoin===c?1:0)-c.hov)*Math.min(1,dt*10);
   if($r.B.mode==='enter') c.out=Math.min(1,c.out+dt*2.2*($r.B.pt>i*.03?1:0));
   const bob=reduce?0:Math.sin(t*1.6+i*.7)*c.r*.06, pz=Math.sin(Math.min(1,c.p)*Math.PI)*c.r*.9, eo=c.out*c.out;
   c.g.position.set(c.home.x,c.home.y+bob-(1-ein)*c.r*6-eo*c.r*7,c.home.z-pz+c.hov*c.r*.4+eo*1.2);
   const s=c.r*(1+c.hov*.08-Math.sin(Math.min(1,c.p)*Math.PI)*.1)*(1-eo*.6); c.g.scale.set(s,s,s);
   const spinE=1-Math.pow(1-(1-c.spin),3); c.g.rotation.set(reduce?0:Math.sin(t*.9+i)*.08,(reduce?0:Math.sin(t*.7+i*1.3)*.12)+(c.spin>0?spinE*TAU:0)+eo*3,0);
   c.u.press.value=Math.min(1,c.p*1.4); c.u.tilt.value=reduce?0:Math.sin(c.g.rotation.y)*.25+Math.sin(t*.5+i)*.04; c.u.glow.value=c.hov*.5+$s.unlockFx; c.u.glint.value=-1;
   if(!reduce){ const gl=((t*.55-i*.08)%2.4+2.4)%2.4; c.u.glint.value=gl*1.4-.2; } });
  if($r.B.mode==='enter'&&coins.every(c=>c.out>=1)){ coinG.visible=false; $s.coinsGone=true; } }
 $s.hotCoin=null;
 function pickCoin(ev){ if(!coinG.visible) return null; const r=canvas.getBoundingClientRect(); $r.ndc.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1); $r.ray.setFromCamera($r.ndc,cam);
  const hit=$r.ray.intersectObjects(coins.map(c=>c.face),false)[0]; return hit?coins.find(c=>c.face===hit.object):null; }
}
