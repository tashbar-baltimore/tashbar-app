/* Kriyah Kingdom: THE WALK (HoS 2026-12-16: "making it more immersive ... other people walking in and walking around ... much more like the Royal Road").
   A real 3D world (three.js, our own copy in lib/), seen through the boy's own eyes: he walks up the marble road to the Royal Gate,
   other boys and their fathers walk with him and wait at the gate; his name opens it, the leaves swing in, everyone walks through,
   and the courtyard opens up: the fountain, people walking to the doors, and the five doors that are his buttons (gold = today's lesson).
   gate.js keeps the words, the General and the buttons; this file only draws the world and moves the camera.
   Pictures from the shared library (art/): the gate and courtyard of order KRIAH-GATE-2 (kk2-*), and the Royal Road pieces (world-*):
   'world-r2-skyline' 'world-lawn' 'world-r-avenue' 'world-r-plaza' 'world-r-cypress' 'world-r-hedge' 'world-r-flowerbed' 'world-r-topiary-cone' 'world-r2-column'
   'world-r-ari-walk' 'world-r-ari-stand' 'world-r-adult-walk' 'world-r-adult-stand' 'kk2-gate-wall' 'kk2-gate-door-left' 'kk2-gate-door-right' 'kk2-court-back' 'kk2-court-fountain' */
/* ---------- ONE renderer and ONE picture cache for the whole visit (HoS 2026-12-17: "glitches and spasm and freezing").
   A new renderer per screen meant every lesson door re-decoded and re-uploaded ~20 big pictures and compiled every shader again
   (a freeze at each door); now the gate, the courtyard and every lesson room share them. Only a land's own painting is let go. ---------- */
let SH = null, LITE = false; const TEXC = new Map();
function shared(THREE, lite){
  if(!SH){ const R=new THREE.WebGLRenderer({antialias:!lite, powerPreference:'high-performance'}); R.outputColorSpace=THREE.SRGBColorSpace;
    const base=Math.min(devicePixelRatio||1, lite?1:1.25); SH={R, base, pr:base}; R.setPixelRatio(base); }
  return SH; }
function attach(canvas){ const c=SH.R.domElement; c.className=canvas.className; c.setAttribute('aria-hidden','true'); if(canvas.parentNode) canvas.replaceWith(c); return c; }
// a machine that cannot keep up draws fewer pixels (never fewer people or pictures); it climbs back when it can
// GATE 12-23 (HOS-1222-7 "Movement is choppy"): it judges after half a second (was 2 s, so the fly-in into the courtyard ran at 11 a second
// for its first seconds on a slow machine) and steps straight to the size it can draw (drawing costs about the square of the size)
function pace(dt, size){ const S=SH; S.acc=(S.acc||0)+dt; S.n=(S.n||0)+1; if(S.acc<(S.seen?2:.5) || S.n<4) return; const avg=S.acc/S.n; S.acc=0; S.n=0; S.seen=1;
  if(avg>.026 && S.pr>.5){ const lo=LITE?.5:.6; S.pr=Math.max(lo, Math.min(S.pr-.1, Math.round(S.pr*Math.sqrt(.02/avg)*20)/20)); S.R.setPixelRatio(S.pr); size(); S.good=0; S.seen=0; }
  else if(avg<.0175 && S.pr<S.base){ if((S.good=(S.good||0)+1)>=3){ S.pr=Math.min(S.base, S.pr+.2); S.R.setPixelRatio(S.pr); size(); S.good=0; } } else S.good=0; }
function cleanup(scene){ const keep=new Set([...TEXC.values()].map(e=>e.t)), T=new Set();
  scene.traverse(o=>{ if(o.geometry) o.geometry.dispose(); [].concat(o.material||[]).forEach(m=>{ for(const k in m){ const v=m[k]; if(v&&v.isTexture) T.add(v); } m.dispose(); }); });
  T.forEach(t=>{ if(!keep.has(t)) t.dispose(); }); }
// the lesson rooms (room.js, seat ROOMS-STAGE) share the same renderer, pacing and picture cache
export const kit = {shared, attach, pace, cleanup, TEXC};
// a walker's frame is chosen by the plane's own texture coordinates: one copy of each sheet on the graphics card, never re-sent
function frameUV(m, nf, f, flip){ const k=nf*100+f*2+(flip<0?1:0); if(m.userData.fk===k) return; m.userData.fk=k;
  const uv=m.geometry.attributes.uv, a=(flip<0?f+1:f)/nf, b=(flip<0?f:f+1)/nf; uv.setX(0,a); uv.setX(1,b); uv.setX(2,a); uv.setX(3,b); uv.needsUpdate=true; }

/* ---------- the people (order KRIAH-WALK-1, art/kk-walk-*): five of them, each seen from the front, the back and the side (8 walking frames)
   and talking (4 frames). A frame is 256 x 512; the figure stands from y 60 to y 495. a Shmuli, b Dovi, c a father, d the rebbe, e Yitzy. ---------- */
const CAST = {a:1.2, b:1.45, c:1.85, d:1.8, e:1.35}, CAST_PICK = ['a','b','e','a','b','e','c','d','c'];
const castKind = () => CAST_PICK[Math.floor(Math.random()*CAST_PICK.length)];
function castSheets(tex, slices){ const S={}; for(const k in CAST){ const n='kk-walk-'+k+'-';
  S[k]={h:CAST[k], front:tex(slices(n+'front',2),{max:2048}), back:tex(slices(n+'back',2),{max:2048}), side:tex(slices(n+'side',2),{max:2048}), talk:tex([n+'talk'],{max:1024})}; } return S; }
const NF = s => s==='talk' ? 4 : 8;
function castBody(THREE, S, k, sc){ const B=S[k], mat=new THREE.MeshBasicMaterial({map:B.talk, transparent:true, alphaTest:.3, toneMapped:false, side:THREE.DoubleSide});
  const h=B.h*sc, H=h*512/440, m=new THREE.Mesh(new THREE.PlaneGeometry(H*.5, H), mat); m.geometry.translate(0, H/2-h*17/440, 0); frameUV(m, 4, 0, 1);
  return {B, mat, m, h, sheet:'talk', flip:1}; }
// he sees each one from where he stands: walking toward him = front, away = back, across = side (turned to the way he walks).
// A sheet changes only when the angle is clearly past the line (no flicker between front and side).
function castPose(P, cam, dir){ const m=P.m, dx=cam.position.x-m.position.x, dz=cam.position.z-m.position.z, L=Math.hypot(dx,dz)||1;
  m.rotation.y=Math.atan2(dx,dz); let s='talk', f, flip=1;
  if(dir){ const d=(dir.x*dx+dir.z*dz)/L, fr=P.sheet==='front'?.3:.55, bk=P.sheet==='back'?.3:.55;
    s = d>fr ? 'front' : d<-bk ? 'back' : 'side'; if(s==='side') flip=(dir.x*dz-dir.z*dx)>=0?1:-1; f=Math.floor(P.dist/.34)%8; }
  else f=[0,0,1,0,2,0,3,3,1][Math.floor(P.t/1.1)%9];
  P.sheet=s; P.flip=flip; const t=P.B[s]; if(P.mat.map!==t) P.mat.map=t; frameUV(m, NF(s), f, flip); }
function castFree(P){ P.mat.dispose(); P.m.geometry.dispose(); if(P.sh) P.sh.geometry.dispose(); }

export function createWorld(THREE, canvas, opts){
  opts = opts || {};
  const ART = opts.art || 'art/';
  const small = Math.min(innerWidth, innerHeight) < 600, lite = small || (navigator.hardwareConcurrency||4) <= 4;
  const R3 = shared(THREE, lite).R, cv = attach(canvas); LITE=lite;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x367DD8);   /* the skyline picture's own top colour, so the sky has no seam */ scene.fog = new THREE.Fog(0xCFE6F2, 70, 190);
  const cam = new THREE.PerspectiveCamera(50, 1, .1, 400);

  /* ---------- pictures ---------- */
  const loadImg = n => new Promise(r => { const i=new Image(); i.decoding='async'; i.onload=()=>r(i); i.onerror=()=>r(null); i.src=ART+n+'.webp'; });
  const waits = [];
  function tex(names, o){ o=o||{}; const key = o.onload||!names.length ? null : ART+names.join('|')+JSON.stringify(o);   // the same pictures twice = one texture
    if(key && TEXC.has(key)){ const e=TEXC.get(key); waits.push(e.p); return e.t; }
    const c=document.createElement('canvas'); c.width=c.height=2; const x0=c.getContext('2d'); x0.fillStyle=o.fill||'rgba(0,0,0,0)'; x0.fillRect(0,0,2,2);
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=LITE?1:4; if(o.rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(o.rep[0],o.rep[1]); }
    const pr = !names.length ? null : Promise.all(names.map(loadImg)).then(ims => { if(ims.some(i=>!i)){ if(key) TEXC.delete(key); return; } const s=Math.min(1,(o.max||4096)/ims.reduce((a,i)=>a+i.naturalWidth,0)), crop=o.crop||1;
      c.width=Math.round(ims.reduce((a,i)=>a+i.naturalWidth,0)*s); c.height=Math.round(ims[0].naturalHeight*s*crop); const x=c.getContext('2d'); let at=0;
      ims.forEach(i => { const w=i.naturalWidth*s; x.drawImage(i, at, 0, w, i.naturalHeight*s); at+=w; }); t.dispose(); t.needsUpdate=true; t.userData.ready=true; }); if(pr){ waits.push(pr); if(key) TEXC.set(key, {t, p:pr}); }
    return t; }
  const slices = (b,n) => Array.from({length:n}, (_,i) => b+'-'+(i+1));
  const flat = (t, o) => new THREE.MeshBasicMaterial(Object.assign({map:t, transparent:true, alphaTest:.3, toneMapped:false, side:THREE.DoubleSide}, o||{}));
  const plane = (w, h, m) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  const shade = tex([], {}); { const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'), g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(40,30,20,.45)'); g.addColorStop(1,'rgba(40,30,20,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); shade.image=c; shade.needsUpdate=true; }
  const shadeM = new THREE.MeshBasicMaterial({map:shade, transparent:true, depthWrite:false, toneMapped:false});
  function shadow(x, z, w){ const m=plane(w, w*.45, shadeM); m.rotation.x=-Math.PI/2; m.position.set(x,.03,z); scene.add(m); return m; }

  /* ---------- the land: sky all round, lawn, the marble road, the courtyard floor ---------- */
  { const t=tex(slices('world-r2-skyline',4), {max:lite?2048:4096, fill:'#7CC4F6'}); t.wrapS=THREE.RepeatWrapping; t.repeat.set(2,1);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(180,180,150,48,1,true), new THREE.MeshBasicMaterial({map:t, side:THREE.BackSide, fog:false, depthWrite:false, toneMapped:false}));
    m.position.y=40; m.renderOrder=2; scene.add(m); }   /* drawn after every nearer surface: the graphics chip skips what is hidden (FEEDBACK HOS-1218-1) */
  const lawn = new THREE.Mesh(new THREE.CircleGeometry(178,48), new THREE.MeshBasicMaterial({map:tex(['world-lawn'],{max:768, fill:'#5BA332', rep:[60,60]}), toneMapped:false}));
  lawn.rotation.x=-Math.PI/2; lawn.renderOrder=1; scene.add(lawn);
  const ROAD_W=6.4, ROAD_Z0=.5, ROAD_Z1=70;   // the road runs right up to the gate's threshold: no strip of lawn under the gate (FEEL E8)
  const road = plane(ROAD_W, ROAD_Z1-ROAD_Z0, new THREE.MeshBasicMaterial({map:tex(['world-r-avenue'],{max:768, fill:'#EFE4D0', rep:[1,(ROAD_Z1-ROAD_Z0)/ROAD_W]}), toneMapped:false}));
  road.rotation.x=-Math.PI/2; road.position.set(0,.01,(ROAD_Z0+ROAD_Z1)/2); scene.add(road);
  const CZ=-30, CW=28;                                   // the courtyard: from the gate (z 0) back to the palace front (z -30), 28 wide
  const plaza = plane(CW, -CZ+1, new THREE.MeshBasicMaterial({map:tex(slices('world-r-plaza',2),{max:2000, fill:'#F2EADB', rep:[1,1.1]}), toneMapped:false}));
  plaza.rotation.x=-Math.PI/2; plaza.position.set(0,.015,CZ/2); scene.add(plaza);
  /* the light: soft cloud shadows drift slowly over the lawn, the road and the courtyard (WORLD-PLAN 1.1: the kingdom is alive outside).
     One see-through plane, a tiling picture of soft blobs drawn here, moved a little each frame; still when he asks for less motion. */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cloudT = (() => { const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d');
    const B=[[40,60,46],[70,80,30],[170,150,58],[205,120,34],[130,215,40],[240,30,26]];   // fixed blobs (x, y, radius), drawn wrapped so the tile has no seam
    for(const [bx,by,r] of B) for(const ox of [-256,0,256]) for(const oy of [-256,0,256]){ const g=x.createRadialGradient(bx+ox,by+oy,0,bx+ox,by+oy,r);
      g.addColorStop(0,'rgba(255,255,255,.9)'); g.addColorStop(.55,'rgba(255,255,255,.55)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(bx+ox-r,by+oy-r,r*2,r*2); }
    const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(3,3); return t; })();
  const clouds = plane(160, 160, new THREE.MeshBasicMaterial({color:0x1d2c44, alphaMap:cloudT, transparent:true, opacity:.2, depthWrite:false, toneMapped:false}));
  clouds.rotation.x=-Math.PI/2; clouds.position.set(0,.022,0); clouds.renderOrder=1; scene.add(clouds);

  /* ---------- painted pieces standing in the world (they turn to face him, like the Royal Road) ---------- */
  const turners = [];
  function prop(n, x, z, h, asp, o){ const m=plane(h*asp, h, flat(tex([n],{max:1024}))); m.geometry.translate(0,h/2,0); m.position.set(x,0,z); scene.add(m); if(!(o&&o.fixed)) turners.push(m); shadow(x+.2, z+.05, h*asp*1.2); return m; }
  function strip(names, x, z, len, h, ry){ const m=plane(len, h, flat(tex(names,{max:3000}))); m.geometry.translate(0,h/2,0); m.position.set(x,0,z); m.rotation.y=ry||0; scene.add(m); return m; }
  for(let z=8; z<ROAD_Z1; z+=7) [-1,1].forEach(s => { prop('world-r-cypress', s*(ROAD_W/2+2.4), z, 6.2, 360/2048); });
  for(let z=5; z<ROAD_Z1; z+=10.5) [-1,1].forEach(s => strip(slices('world-r-flowerbed',3), s*(ROAD_W/2+.9), z+5.25, 10.5, 1.0, s*Math.PI/2));
  [-1,1].forEach(s => { prop('world-r2-column', s*(ROAD_W/2+.5), 4.2, 5.2, 420/2026); });
  [-1,1].forEach(s => strip(slices('world-r-flowerbed',3), s*(ROAD_W/2+3.6), .35, 6.4, .9, 0));   // flowers along the foot of the gate wall hide the seam where the picture meets the ground
  // the courtyard's sides: hedges, cypresses and columns, so it is a garden room
  [-1,1].forEach(s => { for(let z=-2; z>CZ+1; z-=9.5) strip(slices('world-r-hedge',3), s*(CW/2-.4), z-4.75, 9.5, 2.4, -s*Math.PI/2);
    for(let z=-4; z>CZ+2; z-=6.5) prop('world-r-topiary-cone', s*(CW/2-2.2), z, 2.8, 640/1522);
    for(let z=-7; z>CZ+2; z-=11) prop('world-r2-column', s*(CW/2-3.8), z, 4.6, 420/2026); });
  // the outer wall beyond the gate picture runs on as hedges and cypresses, left and right
  [-1,1].forEach(s => { for(let x=12; x<60; x+=9.5) strip(slices('world-r-hedge',3), s*(x+4.75), .2, 9.5, 2.6, 0); for(let x=13; x<60; x+=6) prop('world-r-cypress', s*x, -1.5, 7.5, 360/2048, {fixed:true}); });

  /* ---------- the Royal Gate (kk2-gate-wall: 1100 x 619, arch x 403-693, arch top y 187, ground y 492) ---------- */
  const GPX=50.8, gW=1100/GPX, gH=619/GPX;
  const wall = plane(gW, gH, flat(tex(['kk2-gate-wall'],{max:2200}), {side:THREE.FrontSide}));
  wall.position.set(0, (492-309.5)/GPX, 0); scene.add(wall);
  const back = plane(gW, gH, new THREE.MeshBasicMaterial({color:0xEDE3D2, toneMapped:false, side:THREE.BackSide, transparent:true, alphaTest:.3, map:wall.material.map}));   // the wall seen from inside
  back.position.copy(wall.position); back.position.z=-.05; scene.add(back);
  const AX0=(403-550)/GPX, AX1=(693-550)/GPX, AH=(492-187)/GPX, LW=(AX1-AX0)/2;
  const hinge = (side) => { const g=new THREE.Group(); g.position.set(side<0?AX0:AX1, 0, -.12); scene.add(g);
    const m=plane(LW, AH, new THREE.MeshBasicMaterial({map:tex([side<0?'kk2-gate-door-left':'kk2-gate-door-right'],{max:1024}), transparent:true, alphaTest:.3, toneMapped:false, side:THREE.DoubleSide}));
    m.position.set(-side*LW/2, AH/2, 0); g.add(m); return g; };
  const leafL=hinge(-1), leafR=hinge(1); let gateK=0, gateTo=0;
  const glow = new THREE.PointLight(0xffe7a8, 0, 12); glow.position.set(0,3,-2); scene.add(glow);

  /* ---------- the courtyard: the palace front with its five doors, the fountain ---------- */
  const CPX=39, CROP=455/619;                                    // kk2-court-back, 1100 x 619, cut at the foot of the steps
  const cW=1100/CPX, cH=455/CPX;
  const front = plane(cW, cH, flat(tex(['kk2-court-back'],{max:2200, crop:CROP})));
  front.position.set(0, cH/2, CZ); scene.add(front);
  // the five doors (as % of the 1100 x 619 picture, the same as gate.js DOORS): where the buttons sit
  const DOORS = {read:[41.6,16,17,41], garden:[5.3,45,7.2,25], library:[18.6,49,5.8,21], treasury:[76.1,49,5.9,21], map:[88.3,45,7.4,25]};
  const doorW = {}; for(const [k,[l,t,w,h]] of Object.entries(DOORS)){
    const x0=(l/100*1100-550)/CPX, x1=((l+w)/100*1100-550)/CPX, yT=(455-t/100*619)/CPX, yB=Math.max(0,(455-(t+h)/100*619)/CPX);
    doorW[k] = {x0, x1, yT, yB, x:(x0+x1)/2, z:CZ+.05}; }
  /* REAL DOORS (WORLD-PLAN 1.2; FEEL.md E1): every painted door is cut out of the palace front and hung on hinges, so it swings
     inward and warm light spills out. Until the door-leaf pictures of KRIAH-ROOMS-2 come, each leaf is the painted door itself
     (the same pixels: nothing looks different until it moves). DOOR: [left, right, arch top, where the arch meets the sides, foot]
     in pixels of the 1100 x 619 picture, measured on kk2-court-back. */
  const DOOR = {read:[460,640,105,180,354], garden:[58,133,282,320,432], library:[206,269,301,337,432], treasury:[840,900,301,334,432], map:[976,1052,282,322,436]};
  const PX = (px,py) => [(px-550)/CPX, (455-py)/CPX];
  const archPath = (x, [l,r,top,sh,foot], g) => { const cx=(l+r)/2, rx=(r-l)/2-g, ry=sh-top-g; x.beginPath(); x.moveTo(l+g,foot); x.lineTo(l+g,sh);
    x.ellipse(cx, sh, rx, ry, 0, Math.PI, 2*Math.PI); x.lineTo(r-g,foot); x.closePath(); };
  const maskT = inside => { const c=document.createElement('canvas'); c.width=1100; c.height=455; const x=c.getContext('2d');
    x.fillStyle=inside?'#000':'#fff'; x.fillRect(0,0,1100,455); x.fillStyle=inside?'#fff':'#000';
    for(const k in DOOR){ archPath(x, DOOR[k], inside?0:1.5); x.fill(); } const t=new THREE.CanvasTexture(c); return t; };
  front.material.alphaMap = maskT(false); front.material.needsUpdate = true;          // holes where the doors are
  const leafMask = maskT(true);
  const glowT = (a, b) => { const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'), g=x.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,a); g.addColorStop(1,b); x.fillStyle=g; x.fillRect(0,0,128,128); return new THREE.CanvasTexture(c); };
  const warmT = glowT('rgba(255,247,220,1)','rgba(255,170,60,0)'), innerT = (() => { const c=document.createElement('canvas'); c.width=64; c.height=256; const x=c.getContext('2d'), g=x.createLinearGradient(0,0,0,256);
    g.addColorStop(0,'#6e3a10'); g.addColorStop(.5,'#d98f32'); g.addColorStop(1,'#ffe3a0'); x.fillStyle=g; x.fillRect(0,0,64,256); return new THREE.CanvasTexture(c); })();
  const doors = {};
  for(const k in DOOR){ const [l,r,top,sh,foot]=DOOR[k], [x0,yT]=PX(l,top), [x1,yB]=PX(r,foot), w=x1-x0, h=yT-yB, half=w/2, D={k, a:0, to:0, x0, x1, yT, yB, w, h};
    // the warm room beyond: a bright light deep inside, and the doorway's own glow
    const inner = new THREE.Mesh(new THREE.BoxGeometry(w*1.4, h*1.1, 3.4), new THREE.MeshBasicMaterial({map:innerT, toneMapped:false, fog:false, side:THREE.BackSide}));
    inner.position.set((x0+x1)/2, yB+h*.55-.02, CZ-1.72); scene.add(inner);
    const hot = new THREE.Mesh(new THREE.PlaneGeometry(w*1.6, h*1.3), new THREE.MeshBasicMaterial({map:warmT, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, toneMapped:false, fog:false, opacity:0}));
    hot.position.set((x0+x1)/2, yB+h*.45, CZ-1.2); scene.add(hot);
    // the wall's thickness at the sides of the opening
    { const jh=PX(0,sh)[1]-yB; [x0, x1].forEach(xx => { const j=new THREE.Mesh(new THREE.PlaneGeometry(.5, jh), new THREE.MeshBasicMaterial({color:0xE9DCC4, toneMapped:false, side:THREE.DoubleSide}));
      j.rotation.y=Math.PI/2; j.position.set(xx, yB+jh/2, CZ-.25); scene.add(j); }); }
    // light on the floor in front, when it opens
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(w*2.4, w*2.2), new THREE.MeshBasicMaterial({map:warmT, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, toneMapped:false, opacity:0}));
    pool.rotation.x=-Math.PI/2; pool.position.set((x0+x1)/2, .03, CZ+w*.9); scene.add(pool);
    // the two leaves, each turning on its hinge at the outer edge; texture coordinates pick the painted door out of the palace picture
    D.leaves = [-1,1].map(side => { const g=new THREE.Group(); g.position.set(side<0?x0:x1, yB, CZ+.01); scene.add(g);
      const geo=new THREE.PlaneGeometry(half, h), u0=(side<0?l:(l+r)/2)/1100, u1=(side<0?(l+r)/2:r)/1100, v0=(455-foot)/455, v1=(455-top)/455, uv=geo.attributes.uv;
      uv.setXY(0,u0,v1); uv.setXY(1,u1,v1); uv.setXY(2,u0,v0); uv.setXY(3,u1,v0); uv.needsUpdate=true;
      const m=new THREE.Mesh(geo, new THREE.MeshBasicMaterial({map:front.material.map, alphaMap:leafMask, transparent:true, alphaTest:.3, toneMapped:false, side:THREE.DoubleSide}));
      m.position.set(-side*half/2, h/2, 0); g.add(m); g.userData.side=side; return g; });
    Object.assign(D, {hot, pool}); doors[k]=D; }
  /* the door-leaf pictures of KRIAH-ROOMS-2 (kk-door-<land>-left/right, 825 x 1100: each leaf in place on a transparent canvas). When rooms.json says
     both are in, a door wears its land's leaves: their joint outline is fitted to this doorway, and they are clipped to its arch, so they never
     cover the wall. Until then, the painted door. Same hinges, same swing. */
  function doorArt(k, land){ const D=doors[k], P=DOOR[k]; if(!D || !land) return Promise.resolve(false);
    return Promise.all(['left','right'].map(s => loadImg('kk-door-'+land+'-'+s))).then(ims => { if(!on || ims.some(i=>!i)) return false;
      const c=document.createElement('canvas'); c.width=Math.max(8, ims[0].naturalWidth>>2); c.height=Math.max(8, ims[0].naturalHeight>>2); const x=c.getContext('2d', {willReadFrequently:true});
      ims.forEach(i => x.drawImage(i, 0, 0, c.width, c.height)); const a=x.getImageData(0, 0, c.width, c.height).data; let x0=c.width, x1=-1, y0=c.height, y1=-1;
      for(let y=0; y<c.height; y++) for(let q=0; q<c.width; q++) if(a[(y*c.width+q)*4+3]>40){ if(q<x0) x0=q; if(q>x1) x1=q; if(y<y0) y0=y; if(y>y1) y1=y; }
      if(x1<0) return false;
      const bx0=x0/c.width, bx1=(x1+1)/c.width, by0=y0/c.height, by1=(y1+1)/c.height, mid=(bx0+bx1)/2;
      const m=document.createElement('canvas'); m.width=c.width; m.height=c.height; const mx=m.getContext('2d'); mx.fillStyle='#000'; mx.fillRect(0, 0, m.width, m.height);
      const [l, r, top, , foot]=P, sx=(bx1-bx0)*m.width/(r-l), sy=(by1-by0)*m.height/(foot-top);
      mx.setTransform(sx, 0, 0, sy, bx0*m.width-l*sx, by0*m.height-top*sy); mx.fillStyle='#fff'; archPath(mx, P, 0); mx.fill();   // the doorway's arch, where the leaves sit in their picture
      const am=new THREE.CanvasTexture(m);
      D.leaves.forEach((g, i) => { const mesh=g.children[0], t=new THREE.Texture(ims[i]); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=LITE?1:4; t.needsUpdate=true;
        const u0=i?mid:bx0, u1=i?bx1:mid, v0=1-by1, v1=1-by0, uv=mesh.geometry.attributes.uv; uv.setXY(0,u0,v1); uv.setXY(1,u1,v1); uv.setXY(2,u0,v0); uv.setXY(3,u1,v0); uv.needsUpdate=true;
        mesh.material.map=t; mesh.material.alphaMap=am; mesh.material.needsUpdate=true; });
      D.art=land; return true; }); }
  function doorsFrame(dt){ for(const k in doors){ const D=doors[k]; if(D.a===D.to) continue;
      const opening = D.to>D.a; D.a += Math.sign(D.to-D.a)*Math.min(Math.abs(D.to-D.a), dt/(opening?1.15:.9)); const e=opening ? 1-Math.pow(1-D.a,3) : D.a*D.a*(3-2*D.a);
      D.leaves.forEach(g => { g.rotation.y = g.userData.side<0 ? e*1.62 : -e*1.62; }); D.hot.material.opacity=e*.6; D.pool.material.opacity=e*.6;
      if(D.a===D.to && D.done){ const f=D.done; D.done=null; f(); } } }
  function swing(k, open, done){ const D=doors[k]; if(!D) return done&&done(); D.to=open?1:0; D.done=done||null; if(opts.onDoor) opts.onDoor(open); }
  /* HoS 2026-12-18 (FEEDBACK HOS-1218-10): "the palace ... looks like a piece of paper ... a piece that ends in the middle". The palace front
     is one painting; now stone walls of the same stone run forward from both its ends to the gate, so the courtyard is a closed place
     and no edge of the picture shows: a tall wing by the palace, then the courtyard wall, each with a thickness and battlements. */
  const stoneWall = (rows, w, h) => { const c=document.createElement('canvas'); c.width=512; c.height=Math.round(512*h/w); const x=c.getContext('2d'), H=c.height, top=Math.round(H*.1), bw=64, bh=(H-top)/rows;
    const g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,'#F6E6D8'); g.addColorStop(.6,'#EAD3C4'); g.addColorStop(1,'#D3B9AB'); x.fillStyle=g; x.fillRect(0,top,512,H-top);   // the palace's warm stone, lit from above
    for(let r=0;r<rows;r++) for(let q=-1;q<9;q++){ const ox=(r%2)*bw/2, y=top+r*bh; x.strokeStyle='rgba(140,100,85,.28)'; x.lineWidth=2; x.strokeRect(q*bw+ox+1.5, y+1.5, bw-3, bh-3);
      x.fillStyle='rgba(255,244,230,.16)'; x.fillRect(q*bw+ox+4, y+4, bw-8, 5); }
    x.fillStyle='#D9A441'; x.fillRect(0, top, 512, Math.max(6, H*.018)); x.fillStyle='rgba(255,236,170,.7)'; x.fillRect(0, top, 512, 3);   // the gold band under the battlements
    for(let q=0;q<8;q++) if(q%2===0){ x.fillStyle='#F2E0D2'; x.fillRect(q*64, 0, 64, top); x.fillStyle='rgba(120,80,60,.3)'; x.fillRect(q*64+60, 0, 4, top); }   // battlements: gaps see the sky
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=THREE.RepeatWrapping; t.anisotropy=LITE?1:4; return t; };
  const WING=[(455-100)/CPX, 6.5], CURT=[4.6, -1-(CZ+WING[1])];   // [height, length]: the wing as tall as the painting's ends, the wall lower
  [WING, CURT].forEach(([h, len], i) => { const t=stoneWall(i?9:17, 4.6, h); t.repeat.set(len/4.6, 1);
    const end=new THREE.MeshBasicMaterial({color:0xE2CBBE, toneMapped:false});
    const side=new THREE.MeshBasicMaterial({map:t, transparent:false, alphaTest:.5, toneMapped:false});
    [-1,1].forEach(sg => { const m=new THREE.Mesh(new THREE.BoxGeometry(.9, h, len), [side, side, end, end, end, end]);
      m.position.set(sg*(cW/2+.45), h/2, i ? CZ+WING[1]+len/2 : CZ+len/2-.2); scene.add(m); }); });
  // the fountain stands in the middle of the courtyard, on the gold star of the floor (the star's centre: z -14.2)
  const FZ=-14.2, FH=3.1;
  const fountain = prop('kk2-court-fountain', 0, FZ, FH, 1100/688, {fixed:true});
  // water: drops of light leap from a fountain's top and fall back into its basin (the courtyard's, and the two painted ones by the gate)
  const dotT = (() => { const c=document.createElement('canvas'); c.width=c.height=32; const x=c.getContext('2d'), g=x.createRadialGradient(16,16,0,16,16,16); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(1,'rgba(190,230,255,0)'); x.fillStyle=g; x.fillRect(0,0,32,32); const t=new THREE.CanvasTexture(c); return t; })();
  const sprays = [];
  function spray(top, low, n, k){ const G=new THREE.BufferGeometry(), p=new Float32Array(n*3), v=new Float32Array(n*3); G.setAttribute('position', new THREE.BufferAttribute(p,3));
    scene.add(new THREE.Points(G, new THREE.PointsMaterial({size:.16*k, map:dotT, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, toneMapped:false})));
    const S={G, p, v, n, low, reset:i => { p[i*3]=top.x+(Math.random()-.5)*.2*k; p[i*3+1]=top.y; p[i*3+2]=top.z+(Math.random()-.5)*.2*k; const a=Math.random()*Math.PI*2, w=(.35+Math.random()*.6)*k; v[i*3]=Math.cos(a)*w; v[i*3+1]=(1.3+Math.random()*1.1)*Math.sqrt(k); v[i*3+2]=Math.sin(a)*w*.5; }};
    for(let i=0;i<n;i++){ S.reset(i); p[i*3+1]-=Math.random()*(top.y-low); } sprays.push(S); }
  spray(new THREE.Vector3(0, 2.15*FH/2.3, FZ), 1.1*FH/2.3, lite?120:260, FH/2.3);
  // the gate's fountains (kk2-gate-wall: tops at x 101 and 1007, y 312; basins at y 455), seen from the road
  [101, 1007].forEach(px => spray(new THREE.Vector3((px-550)/GPX, (492-312)/GPX, .15), (492-452)/GPX, lite?50:110, 1.25));

  /* ---------- people: boys, fathers and a rebbe walking up the road, through the gate, across the courtyard and to the doors ---------- */
  const SHEET = castSheets(tex, slices);
  const people = [], clear = []; let cereT = 0;   /* cereT: a new rank's ring of people; the plates step aside for it (gate.js), so nobody fades */ if(opts.debug) window.__kkw = {people, cam, THREE, doors, swing, clear, get SHEET(){ return SHEET; }};   // clear: screen boxes of the labels laid over the scene (HOS-1218-4)
  function person(kind, path, o){ o=o||{}; const b=castBody(THREE, SHEET, kind, (o.scale||1)*(.94+Math.random()*.12)), m=b.m; scene.add(m);
    const sh=shadow(0,0,b.h*.5);
    const P=Object.assign(b, {kind, sh, path:path.map(p=>new THREE.Vector3(p[0],0,p[1])), i:1, dist:Math.random()*3, speed:(o.speed||1.25)*(.9+Math.random()*.2), wait:o.wait||null, fade:o.fade!==false, a:0, gone:false, stand:!!o.stand, t:Math.random()*10, near:o.near});
    m.position.copy(P.path[0]); people.push(P); return P; }
  const rnd = (a,b) => a+Math.random()*(b-a);
  const kinds = castKind;
  const doorKeys = Object.keys(DOORS);
  function toDoor(k){ const d=doorW[k]; return [[rnd(d.x0+.4,d.x1-.4), CZ+2.2], [d.x, CZ+.4]]; }
  // on the road: people walk up behind him, past him, and wait at the gate until it opens
  function roadWalker(z0){ const x=rnd(-2.3,2.3); return person(kinds(), [[x, z0], [x*.8, rnd(3.2,6.5)]], {wait:'gate', fade:false}); }
  // inside: from the gateway, round the fountain, to a door, and in
  function courtWalker(start){ const k=doorKeys[Math.floor(Math.random()*doorKeys.length)], s=Math.random()<.5?-1:1;
    const p=[[start?start[0]:rnd(-1.6,1.6), start?start[1]:-1.2], [s*rnd(4.5,7), CZ/2+rnd(-2,2)], ...toDoor(k)]; return person(kinds(), p, {}); }
  // others come out toward him on the road, and cross the courtyard from side to side
  function roadComer(z){ const x=rnd(-2.4,2.4); return person(kinds(), [[x, z], [x+rnd(-.6,.6), 60]], {}); }
  function crosser(){ const s=Math.random()<.5?-1:1, z=rnd(CZ+4, -5); return person(kinds(), [[s*13, z], [-s*13, z+rnd(-3,3)]], {}); }
  const POOL = lite ? 8 : 12;
  let mode = opts.at==='court' ? 'court' : 'road', spawnT = 0;
  if(mode==='road'){ for(let i=0;i<5;i++) roadWalker(rnd(8,26)); for(let i=0;i<3;i++) roadComer(rnd(4,20)); }
  for(let i=0;i<2;i++){ const P=crosser(); P.m.position.x*=rnd(-.6,.6); }
  for(let i=0;i<4;i++){ const P=courtWalker([rnd(-5,5), rnd(-4,CZ+6)]); P.i=1+Math.floor(Math.random()*2); }
  // friends standing by the fountain, talking
  [[-3.1,CZ/2+3.6],[-2.3,CZ/2+3.9],[2.6,CZ/2+3.9],[3.4,CZ/2+3.5]].forEach(([x,z]) => person(kinds(), [[x,z],[x,z]], {stand:true}));
  // the two guards of the Royal Gate stand on either side of the arch (only frame 3 of their sheets: the one with his kippah)
  ['left','right'].forEach((side,i) => { const s=i?1:-1, g=tex(['kk-guard-'+side],{max:1024});
    const h=1.95, H=h*512/440, m=plane(H*.5, H, flat(g)); m.geometry.translate(0,H/2-h*17/440,0); frameUV(m, 4, 2, 1); m.position.set(s*(LW+1.25), 0, .7); m.userData.full=true; scene.add(m); turners.push(m); shadow(s*(LW+1.25)+.15,.75,1); });

  /* ---------- the camera: his own eyes ---------- */
  const EYE=1.38;
  const C = {pos:new THREE.Vector3(0,EYE,mode==='road'?30:-5), look:new THREE.Vector3(0,3.2,mode==='road'?0:CZ), tw:null, walking:0, dist:0, sway:0};
  if(mode==='court'){ C.pos.z=innerWidth<innerHeight?-4.5:-1.5; }
  const ease = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
  // one eased move along a smooth path (no stop half-way, no cut): pts [[x,y,z],...]; look: a point, or {yaw:[from,to], y} to turn smoothly; at: [[k, fn]] fired once on the way
  function glide(pts, look, ms, done, at){ const curve=new THREE.CatmullRomCurve3([C.pos.clone(), ...pts.map(q=>new THREE.Vector3(q[0],q[1],q[2]))], false, 'centripetal');
    C.tw={curve, la:C.look.clone(), lb:look.yaw?null:new THREE.Vector3(...look), yaw:look.yaw||null, ly:look.y, t0:performance.now(), ms, done, at:(at||[]).slice()}; }
  function walkTo(p, look, ms, done){ C.tw={a:C.pos.clone(), b:new THREE.Vector3(p[0],EYE,p[1]), la:C.look.clone(), lb:new THREE.Vector3(...look), t0:performance.now(), ms, done}; }
  const ptr={x:0,y:0,tx:0,ty:0}; const move=e=>{ ptr.tx=(e.clientX/innerWidth-.5)*2; ptr.ty=(e.clientY/innerHeight-.5)*2; }; addEventListener('pointermove', move);
  function size(){ const w=innerWidth, h=innerHeight; R3.setSize(w,h,false); cam.aspect=w/h;
    const hf=64*Math.PI/180; cam.fov = cam.aspect<1 ? 76 : Math.min(70, Math.max(46, 2*Math.atan(Math.tan(hf/2)/cam.aspect)*180/Math.PI)); cam.updateProjectionMatrix(); }   // a phone held upright sees the middle, not a sky of blue
  size(); addEventListener('resize', size);

  /* ---------- the frame ---------- */
  let on=true, raf=0, last=performance.now(); const v=new THREE.Vector3(), tmp=new THREE.Vector3();
  function frame(t){ if(!on) return; raf=requestAnimationFrame(frame); if(document.body.classList.contains('kkhold')){ last=t; return; }   /* the opening tour (tour.js) covers it: draw nothing */ const dt=Math.min(.05,(t-last)/1000), rdt=Math.min(.25,(t-last)/1000); last=t; pace(dt, size);
    // camera
    if(C.tw){ const k=Math.max(0,Math.min(1,(t-C.tw.t0)/C.tw.ms)), e=ease(k), before=C.pos.clone(), T=C.tw;
      if(T.curve){ C.pos.copy(T.curve.getPointAt(e)); if(T.yaw){ const y=T.yaw[0]+(T.yaw[1]-T.yaw[0])*e; C.look.set(C.pos.x+Math.sin(y)*20, T.ly, C.pos.z+Math.cos(y)*20); } else C.look.lerpVectors(T.la, T.lb, Math.min(1,e*1.3));
        while(T.at.length && k>=T.at[0][0]) T.at.shift()[1](); }
      else { C.pos.lerpVectors(T.a, T.b, e); C.look.lerpVectors(T.la, T.lb, e); } C.dist+=C.pos.distanceTo(before); C.walking=Math.min(1,C.walking+dt*3);
      if(k>=1){ const d=C.tw.done; C.tw=null; if(d) d(); } }
    else C.walking=Math.max(0,C.walking-dt*2.5);
    { const st=Math.floor(C.dist/0.72); if(st!==C.step){ C.step=st; if(C.walking>.5 && opts.onStep) opts.onStep(); } }   // a footstep each step
    const ph=C.dist/0.72*Math.PI, bob=Math.abs(Math.sin(ph))*.06*C.walking, sway=Math.sin(ph)*.035*C.walking, idle=Math.sin(t/2600)*.02;
    ptr.x+=(ptr.tx-ptr.x)*Math.min(1,dt*3); ptr.y+=(ptr.ty-ptr.y)*Math.min(1,dt*3);
    cam.position.set(C.pos.x+sway, C.pos.y+bob+idle, C.pos.z); tmp.copy(C.look); tmp.x+=ptr.x*1.6; tmp.y-=ptr.y*.8; cam.lookAt(tmp);
    // the gate's leaves swing in
    if(gateK!==gateTo){ gateK+=Math.sign(gateTo-gateK)*Math.min(Math.abs(gateTo-gateK), dt/2.1); }
    const g=ease(gateK); leafL.rotation.y=g*1.75; leafR.rotation.y=-g*1.75; glow.intensity=g*6;
    doorsFrame(rdt);   // the doors keep real time, like his glide through them: on a slow machine he never walks through a half-open door
    if(!still){ cloudT.offset.x+=dt*.011; cloudT.offset.y-=dt*.006; }   // about 1.5 m a second, a light breeze
    // painted pieces turn to face him
    for(const m of turners){ m.rotation.y=Math.atan2(cam.position.x-m.position.x, cam.position.z-m.position.z)*(m.userData.full?1:.6); }   // people (the guards) face him fully, never a thin side view
    // water
    for(const S of sprays){ const dp=S.p, dv=S.v; for(let i=0;i<S.n;i++){ dv[i*3+1]-=9.8*dt*.55; dp[i*3]+=dv[i*3]*dt; dp[i*3+1]+=dv[i*3+1]*dt; dp[i*3+2]+=dv[i*3+2]*dt; if(dp[i*3+1]<S.low) S.reset(i); }
      S.G.attributes.position.needsUpdate=true; }
    // people
    spawnT-=dt;
    if(spawnT<=0){ spawnT=rnd(1.6,3.2); const live=people.filter(p=>!p.gone&&!p.stand).length;
      if(live<POOL){ const r=Math.random(); if(mode==='road') (r<.7?roadWalker(C.pos.z+rnd(4,9)):roadComer(rnd(2,5))); else (r<.6?courtWalker():crosser()); } }
    for(let n=people.length-1;n>=0;n--){ const P=people[n]; P.t+=dt;
      let walking=false;
      if(P.hold>0) P.hold-=dt;   // welcome(): he stops and turns to him for a moment
      else if(!P.stand && !(P.wait==='gate' && gateK<.55 && P.i>=P.path.length-1 && P.m.position.distanceTo(P.path[P.path.length-1])<.05)){
        const target=P.path[P.i]; if(target){ v.subVectors(target, P.m.position); v.y=0; const d=v.length(), stp=P.speed*dt;
          if(d<=stp){ P.m.position.copy(target); P.i++; walking = P.i<P.path.length && !!P.dir; } else { v.normalize(); (P.dir=P.dir||new THREE.Vector3()).copy(v); P.m.position.addScaledVector(v, stp); P.dist+=stp; walking=true; } }
        if(P.i>=P.path.length && P.wait==='gate' && gateK>=.55){ P.wait=null; P.speed*=1.6; const s=Math.random()<.5?-1:1; P.path.push(new THREE.Vector3(rnd(-1.4,1.4),0,-1.5)); const k=doorKeys[Math.floor(Math.random()*doorKeys.length)];
          P.path.push(new THREE.Vector3(s*rnd(4.5,7),0,CZ/2+rnd(-2,2))); toDoor(k).forEach(q=>P.path.push(new THREE.Vector3(q[0],0,q[1]))); P.fade=true; }
        if(P.i>=P.path.length && !P.wait && P.fade){ P.a=Math.max(0,P.a-dt*1.8); if(P.a<=0) P.gone=true; }
      }
      if(!P.gone) P.a=Math.min(1,P.a+dt*1.5);
      castPose(P, cam, walking ? P.dir : null);
      // walkers behind him (between him and the camera's back) never show; fade near and far
      const dz=cam.position.z-P.m.position.z, behind = dz < 1.8, near=Math.max(0,Math.min(1,(dz-1.8)/.5));   // a short fade: never a half see-through man walking beside him (FEEL E7)   // never a giant see-through head: he only sees people 2 m or more ahead
      // HOS-1218-4 ("labels covering some of the pictures"): a person never shows behind a name plate or the General's words; he fades out there and back
      let under=false; if(clear.length && P.a>0 && t>cereT){ v.copy(P.m.position).project(cam); const fx=(v.x+1)/2*innerWidth, fy=(1-v.y)/2*innerHeight; tmp.copy(P.m.position); tmp.y+=P.h; tmp.project(cam);
        const hy=(1-tmp.y)/2*innerHeight, hw=(fy-hy)*.22; for(const c of clear){ if(fx+hw>c.left && fx-hw<c.right && fy>c.top && hy<c.bottom){ under=true; break; } } }
      P.hid = under ? Math.min(1,(P.hid||0)+dt*4) : Math.max(0,(P.hid||0)-dt*2.5);
      P.mat.opacity=P.a*(behind?0:near)*(1-(P.hid||0)); P.mat.transparent=true; P.m.visible=P.mat.opacity>.02;
      P.sh.position.set(P.m.position.x+.15, .03, P.m.position.z+.05); P.sh.material=shadeM; P.sh.visible=P.m.visible;
      if(P.gone){ castFree(P); scene.remove(P.m); scene.remove(P.sh); people.splice(n,1); }
    }
    R3.render(scene, cam);
  }
  raf=requestAnimationFrame(frame);

  /* screen rectangle of a door (for the real buttons gate.js lays over them) */
  function doorRect(k){ const d=doorW[k]; if(!d) return null; const pts=[[d.x0,d.yB],[d.x1,d.yB],[d.x0,d.yT],[d.x1,d.yT]].map(([x,y])=>{ v.set(x,y,d.z).project(cam); return [(v.x+1)/2*innerWidth, (1-v.y)/2*innerHeight, v.z]; });
    if(pts.some(p=>p[2]>1)) return null; const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]); return {left:Math.min(...xs), top:Math.min(...ys), width:Math.max(...xs)-Math.min(...xs), height:Math.max(...ys)-Math.min(...ys)}; }
  /* the four gold settings on the gate's arch (gate.js JEWELS, % of the 1100 x 619 picture): where his jewels light */
  const jewelAt = ([px,py]) => { v.set((px/100*1100-550)/GPX, (492-py/100*619)/GPX, .06).project(cam); return v.z>1 ? null : {x:(v.x+1)/2*innerWidth, y:(1-v.y)/2*innerHeight, d:(1/GPX)*68/(cam.position.z*Math.tan(cam.fov*Math.PI/360))*innerHeight/2}; };
  const restZ = () => innerWidth < innerHeight ? -4.5 : -1.5;   // CLEAR-2: on an upright phone he stands nearer the palace, so it fills the screen, not the sky and the floor
  const FW=2.3*1100/688/2, fountainRect = () => { const pts=[[-FW,0],[FW,0],[-FW,2.3],[FW,2.3]].map(([x,y])=>{ v.set(x,y,CZ/2-1).project(cam); return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,v.z]; });
    if(pts.some(p=>p[2]>1)) return null; const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]); return {left:Math.min(...xs), top:Math.min(...ys), right:Math.max(...xs), bottom:Math.max(...ys)}; };
  if(opts.debug) window.__kkw.fountainRect = fountainRect;
  const gateRect = () => { const pts=[[AX0,0],[AX1,AH]].map(([x,y])=>{ v.set(x,y,0).project(cam); return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]; }); return {left:pts[0][0], top:pts[1][1], width:pts[1][0]-pts[0][0], height:pts[0][1]-pts[1][1]}; };

  return {canvas: cv,
    ready: Promise.race([Promise.all(waits), new Promise(r=>setTimeout(r,6000))]),
    // he walks up the road to the gate
    approach(done){ const tall=innerWidth<innerHeight; C.pos.set(0,EYE,30); C.look.set(0,3.4,0); walkTo([0,tall?8.2:11.5],[0,tall?4.5:3.9,0], 6200, done); },   // a phone held upright comes closer and looks up: the gate fills the screen, not the sky (FEEL E6)
    // the gate opens; then he walks through into the courtyard
    open(){ gateTo=1; },
    through(done){ walkTo([0,restZ()],[0,3.6,CZ], 3200, () => { mode='court'; if(done) done(); }); },
    court(){ mode='court'; gateTo=1; gateK=1; C.pos.set(0,EYE,restZ()); C.look.set(0,3.6,CZ); },
    // he walks up to a door
    // he walks up to a door; it swings open as he comes; he glides through it into the warm light (one move). onIn() when he is through
    toDoor(k, done){ const d=doorW[k], D=doors[k]; if(!d||!D) return done&&done(); for(const o in doors) if(o!==k && doors[o].to) swing(o, false); const side=k==='read'?(Math.random()<.5?-1:1):d.x<0?-1:1, yIn=D.yB+EYE;
      glide([[side*4.2, EYE, CZ/2-1], [d.x*.9, EYE, CZ+6.5], [d.x, yIn, CZ+1.1], [d.x, yIn, CZ-2.6]], [d.x, yIn+.3, CZ-9], 1700, null, [[.8, () => done && done()]]); swing(k, true); },   // FLOW 12-22: a quick dash to the door, not a stroll (about 1.3 s to the room's light)   // under 2 s from his tap to the room (FEEDBACK HOS-1218-1: never a wait)
    // back out of a door into the courtyard: he starts in the open doorway, walks out into the light and turns to the palace; the door closes behind him
    fromDoor(k, done){ const D=doors[k]; if(!D) return this.court();
      mode='court'; gateTo=1; gateK=1; const x=(D.x0+D.x1)/2, yIn=D.yB+EYE; D.a=.999; D.to=1;
      C.pos.set(x, yIn, CZ-1.6); C.look.set(x, EYE, 20); const s=x<0?1:x>0?-1:(Math.random()<.5?-1:1);
      glide([[x, yIn, CZ+1.2], [x*.7+s*2.5, EYE, CZ+8], [0, EYE, restZ()]], {yaw:[0, Math.PI*s], y:3.0}, 3400, done, [[.42, () => swing(k, false)]]); },
    // a new rank (WORLD-PLAN 1.5, 4.11): people come from all sides, stand round him in a half circle facing him and cheer, then go on their way (about 11 s)
    ceremony(v){ cereT=performance.now()+10500; const c=new THREE.Vector3(); cam.getWorldDirection(c); c.y=0; c.normalize(); const n=lite?7:10, base=Math.atan2(c.x,c.z), ring=[], spots=[];
      // two ways to stand, never the same twice in a row (gate.js picks): a half circle round him; an aisle of honour toward the golden door
      const hh=Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect);   // half the width he sees: on an upright phone the circle and the aisle close in, so he sees them
      for(let i=0;i<n;i++){ const f=-1+2*i/(n-1);
        if(v===1){ const side=i%2?1:-1, row=Math.floor(i/2), d=(cam.aspect<1?6.2:3.6)+row*1.9; spots.push([C.pos.x+side*Math.max(.95, Math.min(2.1, d*Math.tan(hh)*.85)+Math.random()*.3), C.pos.z-d]); }
        else { const a=base+f*Math.min(.6, hh*.85), r=6.2+(i%2)*1.6; spots.push([C.pos.x+Math.sin(a)*r, C.pos.z+Math.cos(a)*r]); } }
      spots.forEach(([x,z]) => { const s=x<C.pos.x?-1:1; const P=person(kinds(), [[x+s*rnd(7,11), z+rnd(-4,2)], [x, z]], {}); P.fade=false; P.speed*=1.5; ring.push(P); });
      setTimeout(() => ring.forEach(P => { if(P.gone||!on) return; const s=P.m.position.x<C.pos.x?-1:1; P.path.push(new THREE.Vector3(P.m.position.x+s*rnd(8,12), 0, P.m.position.z+rnd(-6,-2))); P.fade=true; }), 9000); },
    /* out of the door with a lesson done (WORLD-PLAN 1.5): the people near him stop, turn to him and smile for a moment, then go on */
    welcome(){ const f=new THREE.Vector3(); cam.getWorldDirection(f); f.y=0; f.normalize();
      for(const P of people){ if(P.gone||P.stand) continue; const dx=P.m.position.x-C.pos.x, dz=P.m.position.z-C.pos.z, d=Math.hypot(dx,dz);
        if(d<14 && (dx*f.x+dz*f.z)>1.5) P.hold=2.6+Math.random()*.8; } },
    doorArt, doorRect, gateRect, jewelAt, fountainRect, clear,
    stop(){ on=false; cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); cleanup(scene); }
  };
}

/* THE LESSON ROOMS in 3D (HoS 2026-12-16: "Make the lesson rooms 3D also").
   Each land is a place he walks into: its painting stands round him as a curved backdrop, a real floor and path run up to it,
   trees (outside) or columns (inside) line the path, boys and fathers walk along it to the castle, and each step of the lesson
   carries him a little closer (step(k), k from 0 to 1): by the end he stands at the castle's door.
   opts: {pic:'kk-tower-open', indoor:true|false, art, debug}. Same painted pieces as the walk. */
export function createLand(THREE, canvas, opts){
  opts = opts || {};
  const ART = opts.art || 'art/', indoor = !!opts.indoor;
  const small = Math.min(innerWidth, innerHeight) < 600, lite = small || (navigator.hardwareConcurrency||4) <= 4;
  const R3 = shared(THREE, lite).R, cv = attach(canvas); LITE=lite;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(indoor ? 0x2a1a3a : 0x367DD8);
  const cam = new THREE.PerspectiveCamera(50, 1, .1, 300);
  const loadImg = n => new Promise(r => { const i=new Image(); i.decoding='async'; i.onload=()=>r(i); i.onerror=()=>r(null); i.src=ART+n+'.webp'; });
  const waits = [];
  function tex(names, o){ o=o||{}; const key = o.onload||!names.length ? null : ART+names.join('|')+JSON.stringify(o);   // the same pictures twice = one texture
    if(key && TEXC.has(key)){ const e=TEXC.get(key); waits.push(e.p); return e.t; }
    const c=document.createElement('canvas'); c.width=c.height=2;
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=LITE?1:4; if(o.rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(o.rep[0],o.rep[1]); }
    const pr = Promise.all(names.map(loadImg)).then(ims => { if(ims.some(i=>!i)){ if(key) TEXC.delete(key); return; } const tw=ims.reduce((a,i)=>a+i.naturalWidth,0), s=Math.min(1,(o.max||4096)/tw), crop=o.crop||1;
      c.width=Math.round(tw*s); c.height=Math.round(ims[0].naturalHeight*s*crop); const x=c.getContext('2d'); let at=0;
      ims.forEach(i => { const w=i.naturalWidth*s; x.drawImage(i, at, 0, w, i.naturalHeight*s); at+=w; }); if(o.onload) o.onload(x, c);
      t.dispose(); t.needsUpdate=true; }); if(pr){ waits.push(pr); if(key) TEXC.set(key, {t, p:pr}); }
    return t; }
  const slices = (b,n) => Array.from({length:n}, (_,i) => b+'-'+(i+1));
  const plane = (w, h, m) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  const flat = t => new THREE.MeshBasicMaterial({map:t, transparent:true, alphaTest:.3, toneMapped:false, side:THREE.DoubleSide});
  const shadeT = (() => { const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'), g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(30,20,10,.45)'); g.addColorStop(1,'rgba(30,20,10,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); })();
  const shadeM = new THREE.MeshBasicMaterial({map:shadeT, transparent:true, depthWrite:false, toneMapped:false});
  function shadow(x, z, w){ const m=plane(w, w*.45, shadeM); m.rotation.x=-Math.PI/2; m.position.set(x,.03,z); scene.add(m); return m; }

  /* the land's painting, curved round him; its painted foreground is cut away where the real floor begins */
  const BZ=-36, CROP=.8, R=40, TH=2.0;                 // the backdrop's front at z -36, an arc wide enough that its edges never show
  const floorM = new THREE.MeshBasicMaterial({color:0xd9c9a8, toneMapped:false});
  const back = tex([opts.pic], {max:2200, crop:CROP, onload:(x,c) => {   // the floor takes the colour of the painting's ground, so the two meet
    const d=x.getImageData(0, c.height-6, c.width, 4).data; let r=0,g=0,b=0,n=0; for(let i=0;i<d.length;i+=16){ r+=d[i]; g+=d[i+1]; b+=d[i+2]; n++; }
    floorM.color.setRGB(.55+.45*r/n/255, .55+.45*g/n/255, .55+.45*b/n/255, THREE.SRGBColorSpace); }});
  const arc = R*TH, H = arc/(1100/(619*CROP));
  { const geo=new THREE.CylinderGeometry(R, R, H, 48, 1, true, Math.PI-TH/2, TH); geo.translate(0, H/2, 0);
    const m=new THREE.Mesh(geo, new THREE.MeshBasicMaterial({map:back, side:THREE.BackSide, toneMapped:false}));
    m.position.set(0, 0, BZ+R); scene.add(m); }
  // past the painting's edges: the sky picture all round (outside) or the room's dark walls (inside)
  if(!indoor){ const t=tex(slices('world-r2-skyline',4), {max:lite?2048:4096}); t.wrapS=THREE.RepeatWrapping; t.repeat.set(2,1);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(150,150,120,48,1,true), new THREE.MeshBasicMaterial({map:t, side:THREE.BackSide, depthWrite:false, toneMapped:false})); m.position.y=30; m.renderOrder=2; scene.add(m); }
  // the floor: lawn outside, marble inside (a flat colour looked like a board); the colour taken from the painting tints it to match
  const floorT = tex(indoor?slices('world-r-plaza',2):['world-lawn'], {max:2000, rep:indoor?[18,36]:[70,70]}); floorM.map=floorT;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(140, 48), floorM); floor.rotation.x=-Math.PI/2; floor.renderOrder=1; scene.add(floor);
  const PATH0=8, PATH1=BZ+.5, PW=indoor?5:4.6;
  const path = plane(PW, PATH0-PATH1, new THREE.MeshBasicMaterial({map:tex(indoor?slices('world-r-plaza',2):['world-r-avenue'],{max:2000, rep:[1,(PATH0-PATH1)/PW/(indoor?2:1)]}), toneMapped:false, transparent:true, opacity:.92}));
  path.rotation.x=-Math.PI/2; path.position.set(0,.01,(PATH0+PATH1)/2); scene.add(path);
  { const names = indoor ? slices('world-r-balustrade',2) : slices('world-r-flowerbed',3), L = indoor ? 9 : 10.5, h = indoor ? 1.1 : 1.2;
    for(let x=-30; x<30; x+=L){ if(Math.abs(x+L/2)<PW/2+L/2-.5 && Math.abs(x+L/2)<L/2+.1) continue;
      const m=plane(L, h, flat(tex(names,{max:3000}))); m.geometry.translate(0,h/2,0); m.position.set(x+L/2, 0, BZ+1.2); scene.add(m); } }
  const turners=[];
  function prop(n, x, z, h, asp, names){ const m=plane(h*asp, h, flat(tex(names||[n],{max:1024}))); m.geometry.translate(0,h/2,0); m.position.set(x,0,z); scene.add(m); turners.push(m); shadow(x+.2,z+.05,h*asp*1.2); return m; }
  for(let z=PATH0-2; z>BZ+5; z-=6.5) [-1,1].forEach(s => indoor ? prop('world-r2-column', s*(PW/2+1.4), z, 5.6, 420/2026) : prop('world-r-cypress', s*(PW/2+1.8), z, 5.8, 360/2048));
  if(!indoor) for(let z=PATH0; z>BZ+4; z-=10.5) [-1,1].forEach(s => { const m=plane(10.5, 1, flat(tex(slices('world-r-flowerbed',3),{max:3000}))); m.geometry.translate(0,.5,0); m.position.set(s*(PW/2+.6),0,z-5.25); m.rotation.y=s*Math.PI/2; scene.add(m); });

  /* people on the path: most walk up to the castle with him (seen from behind), some come back toward him, a few stop to talk */
  const SHEET = castSheets(tex, slices);
  const people=[]; const rnd=(a,b)=>a+Math.random()*(b-a); const dirUp=new THREE.Vector3(0,0,-1), dirDown=new THREE.Vector3(0,0,1);
  function person(z, x, back){ const b=castBody(THREE, SHEET, castKind(), rnd(.94,1.06)), m=b.m; m.position.set(x==null?rnd(-PW/2+.5,PW/2-.5):x, 0, z); scene.add(m);
    const P=Object.assign(b, {sh:shadow(0,0,b.h*.5), back:!!back, speed:rnd(1.05,1.4), dist:Math.random()*3, a:0, t:Math.random()*9, stop:!back&&Math.random()<.25?rnd(BZ+8,BZ+16):null});
    people.push(P); return P; }
  const POOL = lite ? 6 : 10;
  for(let i=0;i<POOL-2;i++) person(rnd(BZ+6, PATH0-6), null, i%3===2);

  /* the camera: his eyes. step(k) walks him from the start of the path (k 0) to near the castle (k 1) */
  const EYE=1.38, Z0=PATH0-1, Z1=BZ+11;
  const C={z:Z0, tz:Z0, dist:0, walking:0, step:0};
  const ptr={x:0,y:0,tx:0,ty:0}; const move=e=>{ ptr.tx=(e.clientX/innerWidth-.5)*2; ptr.ty=(e.clientY/innerHeight-.5)*2; }; addEventListener('pointermove', move);
  function size(){ const w=innerWidth, h=innerHeight; R3.setSize(w,h,false); cam.aspect=w/h; cam.fov = cam.aspect<1 ? 76 : Math.min(66, Math.max(46, 2*Math.atan(Math.tan(32*Math.PI/180)/cam.aspect)*180/Math.PI)); cam.updateProjectionMatrix(); }
  size(); addEventListener('resize', size);
  let on=true, raf=0, last=performance.now(); const v=new THREE.Vector3(), look=new THREE.Vector3();
  function frame(t){ if(!on) return; raf=requestAnimationFrame(frame); const dt=Math.min(.05,(t-last)/1000); last=t; pace(dt, size);
    const gap=C.tz-C.z, sp=Math.min(Math.abs(gap), 1.6*dt); if(Math.abs(gap)>.01){ C.z+=Math.sign(gap)*sp; C.dist+=sp; C.walking=Math.min(1,C.walking+dt*3); } else C.walking=Math.max(0,C.walking-dt*2.5);
    { const s=Math.floor(C.dist/.72); if(s!==C.step){ C.step=s; if(C.walking>.5 && opts.onStep) opts.onStep(); } }
    const ph=C.dist/.72*Math.PI, bob=Math.abs(Math.sin(ph))*.06*C.walking, sway=Math.sin(ph)*.035*C.walking, idle=Math.sin(t/2600)*.02;
    ptr.x+=(ptr.tx-ptr.x)*Math.min(1,dt*3); ptr.y+=(ptr.ty-ptr.y)*Math.min(1,dt*3);
    cam.position.set(sway+Math.sin(t/7000)*.25, EYE+bob+idle, C.z); look.set(ptr.x*1.8+Math.sin(t/9000)*.5, 4.2-ptr.y*.9, BZ); cam.lookAt(look);
    for(const m of turners) m.rotation.y=Math.atan2(cam.position.x-m.position.x, cam.position.z-m.position.z)*.6;
    if(people.filter(p=>!p.gone).length<POOL && Math.random()<dt*.5){ if(Math.random()<.3) person(BZ+rnd(5,8), null, true); else person(C.z+rnd(3,6)); }
    for(let n=people.length-1;n>=0;n--){ const P=people[n]; P.t+=dt; let walking=false;
      if(P.stop!=null && P.m.position.z<=P.stop){ if(P.t>12){ P.stop=null; } }
      else if(!P.gone){ P.m.position.z+=(P.back?1:-1)*P.speed*dt; P.dist+=P.speed*dt; walking=true; if(P.stop!=null && P.m.position.z<=P.stop) P.t=0; }
      if(P.m.position.z<BZ+3 || P.m.position.z>PATH0+4) P.gone=true;
      P.a = P.gone ? Math.max(0,P.a-dt*1.5) : Math.min(1,P.a+dt*1.2);
      castPose(P, cam, walking ? (P.back?dirDown:dirUp) : null);
      const dz=cam.position.z-P.m.position.z; P.mat.opacity=P.a*Math.max(0,Math.min(1,(dz-1.8)/1.4)); P.m.visible=P.mat.opacity>.02;
      P.sh.position.set(P.m.position.x+.15,.03,P.m.position.z+.05); P.sh.visible=P.m.visible;
      if(P.gone && P.a<=0){ castFree(P); scene.remove(P.m); scene.remove(P.sh); people.splice(n,1); } }
    R3.render(scene, cam); }
  raf=requestAnimationFrame(frame);
  if(opts.debug) window.__kkl={people, cam, C};
  return {canvas: cv,
    ready: Promise.race([Promise.all(waits), new Promise(r=>setTimeout(r,6000))]),
    step(k){ C.tz = Z0 + (Z1-Z0)*Math.max(0,Math.min(1,k)); },
    stop(){ on=false; cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); cleanup(scene); }
  };
}
