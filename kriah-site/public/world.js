/* Kriyah Kingdom: THE WALK (HoS 2026-12-16: "making it more immersive ... other people walking in and walking around ... much more like the Royal Road").
   A real 3D world (three.js, our own copy in lib/), seen through the boy's own eyes: he walks up the marble road to the Royal Gate,
   other boys and their fathers walk with him and wait at the gate; his name opens it, the leaves swing in, everyone walks through,
   and the courtyard opens up: the fountain, people walking to the doors, and the five doors that are his buttons (gold = today's lesson).
   gate.js keeps the words, the General and the buttons; this file only draws the world and moves the camera.
   Pictures from the shared library (art/): the gate and courtyard of order KRIAH-GATE-2 (kk2-*), and the Royal Road pieces (world-*):
   'world-r2-skyline' 'world-lawn' 'world-r-avenue' 'world-r-plaza' 'world-r-cypress' 'world-r-hedge' 'world-r-flowerbed' 'world-r-topiary-cone' 'world-r2-column'
   'world-r-ari-walk' 'world-r-ari-stand' 'world-r-adult-walk' 'world-r-adult-stand' 'kk2-gate-wall' 'kk2-gate-door-left' 'kk2-gate-door-right' 'kk2-court-back' 'kk2-court-fountain' */
export function createWorld(THREE, canvas, opts){
  opts = opts || {};
  const ART = opts.art || 'art/';
  const small = Math.min(innerWidth, innerHeight) < 600, lite = small || (navigator.hardwareConcurrency||4) <= 4;
  const R3 = new THREE.WebGLRenderer({canvas, antialias:!lite, powerPreference:'high-performance'});
  R3.setPixelRatio(Math.min(devicePixelRatio||1, lite?1:1.5)); R3.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x367DD8);   /* the skyline picture's own top colour, so the sky has no seam */ scene.fog = new THREE.Fog(0xCFE6F2, 70, 190);
  const cam = new THREE.PerspectiveCamera(50, 1, .1, 400);

  /* ---------- pictures ---------- */
  const loadImg = n => new Promise(r => { const i=new Image(); i.decoding='async'; i.onload=()=>r(i); i.onerror=()=>r(null); i.src=ART+n+'.webp'; });
  const waits = [];
  function tex(names, o){ o=o||{}; const c=document.createElement('canvas'); c.width=c.height=2; const x0=c.getContext('2d'); x0.fillStyle=o.fill||'rgba(0,0,0,0)'; x0.fillRect(0,0,2,2);
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; if(o.rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(o.rep[0],o.rep[1]); }
    if(names.length) waits.push(Promise.all(names.map(loadImg)).then(ims => { if(ims.some(i=>!i)) return; const s=Math.min(1,(o.max||4096)/ims.reduce((a,i)=>a+i.naturalWidth,0)), crop=o.crop||1;
      c.width=Math.round(ims.reduce((a,i)=>a+i.naturalWidth,0)*s); c.height=Math.round(ims[0].naturalHeight*s*crop); const x=c.getContext('2d'); let at=0;
      ims.forEach(i => { const w=i.naturalWidth*s; x.drawImage(i, at, 0, w, i.naturalHeight*s); at+=w; }); t.dispose(); t.needsUpdate=true; t.userData.ready=true; (t.userData.kids||[]).forEach(k=>{ k.dispose(); k.needsUpdate=true; }); }));
    return t; }
  const slices = (b,n) => Array.from({length:n}, (_,i) => b+'-'+(i+1));
  const flat = (t, o) => new THREE.MeshBasicMaterial(Object.assign({map:t, transparent:true, alphaTest:.3, toneMapped:false, side:THREE.DoubleSide}, o||{}));
  const plane = (w, h, m) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  const shade = tex([], {}); { const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'), g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(40,30,20,.45)'); g.addColorStop(1,'rgba(40,30,20,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); shade.image=c; shade.needsUpdate=true; }
  const shadeM = new THREE.MeshBasicMaterial({map:shade, transparent:true, depthWrite:false, toneMapped:false});
  function shadow(x, z, w){ const m=plane(w, w*.45, shadeM); m.rotation.x=-Math.PI/2; m.position.set(x,.03,z); scene.add(m); return m; }

  /* ---------- the land: sky all round, lawn, the marble road, the courtyard floor ---------- */
  { const t=tex(slices('world-r2-skyline',4), {max:4096, fill:'#7CC4F6'}); t.wrapS=THREE.RepeatWrapping; t.repeat.set(2,1);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(180,180,150,48,1,true), new THREE.MeshBasicMaterial({map:t, side:THREE.BackSide, fog:false, depthWrite:false, toneMapped:false}));
    m.position.y=40; scene.add(m); }
  const lawn = new THREE.Mesh(new THREE.CircleGeometry(178,48), new THREE.MeshBasicMaterial({map:tex(['world-lawn'],{max:768, fill:'#5BA332', rep:[60,60]}), toneMapped:false}));
  lawn.rotation.x=-Math.PI/2; scene.add(lawn);
  const ROAD_W=6.4, ROAD_Z0=1, ROAD_Z1=70;
  const road = plane(ROAD_W, ROAD_Z1-ROAD_Z0, new THREE.MeshBasicMaterial({map:tex(['world-r-avenue'],{max:768, fill:'#EFE4D0', rep:[1,(ROAD_Z1-ROAD_Z0)/ROAD_W]}), toneMapped:false}));
  road.rotation.x=-Math.PI/2; road.position.set(0,.01,(ROAD_Z0+ROAD_Z1)/2); scene.add(road);
  const CZ=-30, CW=28;                                   // the courtyard: from the gate (z 0) back to the palace front (z -30), 28 wide
  const plaza = plane(CW, -CZ+1, new THREE.MeshBasicMaterial({map:tex(slices('world-r-plaza',2),{max:2000, fill:'#F2EADB', rep:[1,1.1]}), toneMapped:false}));
  plaza.rotation.x=-Math.PI/2; plaza.position.set(0,.015,CZ/2); scene.add(plaza);

  /* ---------- painted pieces standing in the world (they turn to face him, like the Royal Road) ---------- */
  const turners = [];
  function prop(n, x, z, h, asp, o){ const m=plane(h*asp, h, flat(tex([n],{max:1024}))); m.geometry.translate(0,h/2,0); m.position.set(x,0,z); scene.add(m); if(!(o&&o.fixed)) turners.push(m); shadow(x+.2, z+.05, h*asp*1.2); return m; }
  function strip(names, x, z, len, h, ry){ const m=plane(len, h, flat(tex(names,{max:3000}))); m.geometry.translate(0,h/2,0); m.position.set(x,0,z); m.rotation.y=ry||0; scene.add(m); return m; }
  for(let z=8; z<ROAD_Z1; z+=7) [-1,1].forEach(s => { prop('world-r-cypress', s*(ROAD_W/2+2.4), z, 6.2, 360/2048); });
  for(let z=5; z<ROAD_Z1; z+=10.5) [-1,1].forEach(s => strip(slices('world-r-flowerbed',3), s*(ROAD_W/2+.9), z+5.25, 10.5, 1.0, s*Math.PI/2));
  [-1,1].forEach(s => { prop('world-r2-column', s*(ROAD_W/2+.5), 4.2, 5.2, 420/2026); });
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
  const fountain = prop('kk2-court-fountain', 0, CZ/2-1, 2.3, 1100/688, {fixed:true});
  // water: drops of light leap from the fountain's top and fall
  const dropG = new THREE.BufferGeometry(), DN=lite?120:260, dp=new Float32Array(DN*3), dv=new Float32Array(DN*3);
  dropG.setAttribute('position', new THREE.BufferAttribute(dp,3));
  const dotT = (() => { const c=document.createElement('canvas'); c.width=c.height=32; const x=c.getContext('2d'), g=x.createRadialGradient(16,16,0,16,16,16); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(1,'rgba(190,230,255,0)'); x.fillStyle=g; x.fillRect(0,0,32,32); const t=new THREE.CanvasTexture(c); return t; })();
  const drops = new THREE.Points(dropG, new THREE.PointsMaterial({size:.16, map:dotT, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, toneMapped:false}));
  scene.add(drops); const FTOP=new THREE.Vector3(0, 2.15, CZ/2-1);
  const resetDrop = i => { dp[i*3]=FTOP.x+(Math.random()-.5)*.2; dp[i*3+1]=FTOP.y; dp[i*3+2]=FTOP.z+(Math.random()-.5)*.2; const a=Math.random()*Math.PI*2, v=.35+Math.random()*.6; dv[i*3]=Math.cos(a)*v; dv[i*3+1]=1.3+Math.random()*1.1; dv[i*3+2]=Math.sin(a)*v; };
  for(let i=0;i<DN;i++){ resetDrop(i); dp[i*3+1]-=Math.random()*1.2; }

  /* ---------- people: boys and their fathers walking (Royal Road walkers, 8-frame sheets seen from behind) ---------- */
  const SHEET = {
    boy:   {walk:tex(slices('world-r-ari-walk',2),{max:2048}), stand:tex(['world-r-ari-stand'],{max:1024}), wn:8, sn:4, asp:256/471, h:1.3},
    man:   {walk:tex(slices('world-r-adult-walk',2),{max:2048}), stand:tex(['world-r-adult-stand'],{max:1024}), wn:8, sn:4, asp:256/496, h:1.85}
  };
  const people = []; if(opts.debug) window.__kkw = {people, cam, THREE, get SHEET(){ return SHEET; }};
  function person(kind, path, o){ o=o||{}; const S=SHEET[kind], sc=(o.scale||1)*(.92+Math.random()*.16);
    const wt=S.walk.clone(), st=S.stand.clone(); [[wt,S.walk],[st,S.stand]].forEach(([t,o],i)=>{ t.repeat.set(1/(i?S.sn:S.wn),1); t.needsUpdate=true; (o.userData.kids=o.userData.kids||[]).push(t); });
    const mat=new THREE.MeshBasicMaterial({map:wt, transparent:true, alphaTest:.3, toneMapped:false, side:THREE.DoubleSide});
    const h=S.h*sc, m=plane(h*S.asp, h, mat); m.geometry.translate(0,h/2,0); scene.add(m);
    const sh=shadow(0,0,h*.55);
    const P={kind, m, mat, wt, st, S, sh, path:path.map(p=>new THREE.Vector3(p[0],0,p[1])), i:1, dist:Math.random()*3, speed:(o.speed||1.25)*(.9+Math.random()*.2), wait:o.wait||null, fade:o.fade!==false, a:0, gone:false, stand:!!o.stand, t:Math.random()*10};
    m.position.copy(P.path[0]); people.push(P); return P; }
  const rnd = (a,b) => a+Math.random()*(b-a);
  const kinds = () => Math.random()<.68 ? 'boy' : 'man';
  const doorKeys = Object.keys(DOORS);
  function toDoor(k){ const d=doorW[k]; return [[rnd(d.x0+.4,d.x1-.4), CZ+2.2], [d.x, CZ+.4]]; }
  // on the road: people walk up behind him, past him, and wait at the gate until it opens
  function roadWalker(z0){ const x=rnd(-2.3,2.3); return person(kinds(), [[x, z0], [x*.8, rnd(3.2,6.5)]], {wait:'gate', fade:false}); }
  // inside: from the gateway, round the fountain, to a door, and in
  function courtWalker(start){ const k=doorKeys[Math.floor(Math.random()*doorKeys.length)], s=Math.random()<.5?-1:1;
    const p=[[start?start[0]:rnd(-1.6,1.6), start?start[1]:-1.2], [s*rnd(4.5,7), CZ/2+rnd(-2,2)], ...toDoor(k)]; return person(kinds(), p, {}); }
  const POOL = lite ? 7 : 11;
  let mode = opts.at==='court' ? 'court' : 'road', spawnT = 0;
  if(mode==='road'){ for(let i=0;i<6;i++) roadWalker(rnd(8,26)); }
  for(let i=0;i<4;i++){ const P=courtWalker([rnd(-5,5), rnd(-4,CZ+6)]); P.i=1+Math.floor(Math.random()*2); }
  // a few who stand and look at the fountain
  [[-2.8,CZ/2+3.6],[2.6,CZ/2+3.9],[.6,CZ/2+4.4]].forEach(([x,z]) => person(kinds(), [[x,z],[x,z]], {stand:true}));

  /* ---------- the camera: his own eyes ---------- */
  const EYE=1.38;
  const C = {pos:new THREE.Vector3(0,EYE,mode==='road'?30:-5), look:new THREE.Vector3(0,3.2,mode==='road'?0:CZ), tw:null, walking:0, dist:0, sway:0};
  if(mode==='court'){ C.pos.z=-1.5; }
  const ease = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
  function walkTo(p, look, ms, done){ C.tw={a:C.pos.clone(), b:new THREE.Vector3(p[0],EYE,p[1]), la:C.look.clone(), lb:new THREE.Vector3(...look), t0:performance.now(), ms, done}; }
  const ptr={x:0,y:0,tx:0,ty:0}; const move=e=>{ ptr.tx=(e.clientX/innerWidth-.5)*2; ptr.ty=(e.clientY/innerHeight-.5)*2; }; addEventListener('pointermove', move);
  function size(){ const w=innerWidth, h=innerHeight; R3.setSize(w,h,false); cam.aspect=w/h;
    const hf=64*Math.PI/180; cam.fov = cam.aspect<1 ? 76 : Math.min(70, Math.max(46, 2*Math.atan(Math.tan(hf/2)/cam.aspect)*180/Math.PI)); cam.updateProjectionMatrix(); }   // a phone held upright sees the middle, not a sky of blue
  size(); addEventListener('resize', size);

  /* ---------- the frame ---------- */
  let on=true, raf=0, last=performance.now(); const v=new THREE.Vector3(), tmp=new THREE.Vector3();
  function frame(t){ if(!on) return; raf=requestAnimationFrame(frame); const dt=Math.min(.05,(t-last)/1000); last=t;
    // camera
    if(C.tw){ const k=Math.min(1,(t-C.tw.t0)/C.tw.ms), e=ease(k), before=C.pos.clone(); C.pos.lerpVectors(C.tw.a, C.tw.b, e); C.look.lerpVectors(C.tw.la, C.tw.lb, e); C.dist+=C.pos.distanceTo(before); C.walking=Math.min(1,C.walking+dt*3);
      if(k>=1){ const d=C.tw.done; C.tw=null; if(d) d(); } }
    else C.walking=Math.max(0,C.walking-dt*2.5);
    { const st=Math.floor(C.dist/0.72); if(st!==C.step){ C.step=st; if(C.walking>.5 && opts.onStep) opts.onStep(); } }   // a footstep each step
    const ph=C.dist/0.72*Math.PI, bob=Math.abs(Math.sin(ph))*.06*C.walking, sway=Math.sin(ph)*.035*C.walking, idle=Math.sin(t/2600)*.02;
    ptr.x+=(ptr.tx-ptr.x)*Math.min(1,dt*3); ptr.y+=(ptr.ty-ptr.y)*Math.min(1,dt*3);
    cam.position.set(C.pos.x+sway, C.pos.y+bob+idle, C.pos.z); tmp.copy(C.look); tmp.x+=ptr.x*1.6; tmp.y-=ptr.y*.8; cam.lookAt(tmp);
    // the gate's leaves swing in
    if(gateK!==gateTo){ gateK+=Math.sign(gateTo-gateK)*Math.min(Math.abs(gateTo-gateK), dt/2.1); }
    const g=ease(gateK); leafL.rotation.y=g*1.75; leafR.rotation.y=-g*1.75; glow.intensity=g*6;
    // painted pieces turn to face him
    for(const m of turners){ m.rotation.y=Math.atan2(cam.position.x-m.position.x, cam.position.z-m.position.z)*.6; }
    // water
    for(let i=0;i<DN;i++){ dv[i*3+1]-=9.8*dt*.55; dp[i*3]+=dv[i*3]*dt; dp[i*3+1]+=dv[i*3+1]*dt; dp[i*3+2]+=dv[i*3+2]*dt; if(dp[i*3+1]<1.1) resetDrop(i); }
    dropG.attributes.position.needsUpdate=true;
    // people
    spawnT-=dt;
    if(spawnT<=0){ spawnT=rnd(1.6,3.2); const live=people.filter(p=>!p.gone&&!p.stand).length;
      if(live<POOL){ if(mode==='road') roadWalker(C.pos.z+rnd(4,9)); else courtWalker(); } }
    for(let n=people.length-1;n>=0;n--){ const P=people[n]; P.t+=dt;
      let walking=false;
      if(!P.stand && !(P.wait==='gate' && gateK<.55 && P.i>=P.path.length-1 && P.m.position.distanceTo(P.path[P.path.length-1])<.05)){
        const target=P.path[P.i]; if(target){ v.subVectors(target, P.m.position); v.y=0; const d=v.length(), stp=P.speed*dt;
          if(d<=stp){ P.m.position.copy(target); P.i++; } else { P.m.position.addScaledVector(v.normalize(), stp); P.dist+=stp; walking=true; } }
        if(P.i>=P.path.length && P.wait==='gate' && gateK>=.55){ P.wait=null; P.speed*=1.6; const s=Math.random()<.5?-1:1; P.path.push(new THREE.Vector3(rnd(-1.4,1.4),0,-1.5)); const k=doorKeys[Math.floor(Math.random()*doorKeys.length)];
          P.path.push(new THREE.Vector3(s*rnd(4.5,7),0,CZ/2+rnd(-2,2))); toDoor(k).forEach(q=>P.path.push(new THREE.Vector3(q[0],0,q[1]))); P.fade=true; }
        if(P.i>=P.path.length && !P.wait && P.fade){ P.a=Math.max(0,P.a-dt*1.8); if(P.a<=0) P.gone=true; }
      }
      if(!P.gone) P.a=Math.min(1,P.a+dt*1.5);
      const S=P.S;
      if(walking){ if(P.mat.map!==P.wt){ P.mat.map=P.wt; P.mat.needsUpdate=true; } P.wt.offset.x=(Math.floor(P.dist/.36)%S.wn)/S.wn; }
      else { if(P.mat.map!==P.st){ P.mat.map=P.st; P.mat.needsUpdate=true; } P.st.offset.x=([0,0,1,0,2,0,3,0][Math.floor(P.t/1.3)%8])/S.sn; }
      // seen from behind: they face away from him, so they turn with him
      P.m.rotation.y=Math.atan2(cam.position.x-P.m.position.x, cam.position.z-P.m.position.z);
      // walkers behind him (between him and the camera's back) never show; fade near and far
      const dz=cam.position.z-P.m.position.z, behind = dz < 1.8, near=Math.max(0,Math.min(1,(dz-1.8)/1.4));   // never a giant see-through head: he only sees people 2 m or more ahead
      P.mat.opacity=P.a*(behind?0:near); P.mat.transparent=true; P.m.visible=P.mat.opacity>.02;
      P.sh.position.set(P.m.position.x+.15, .03, P.m.position.z+.05); P.sh.material=shadeM; P.sh.visible=P.m.visible;
      if(P.gone){ [[P.wt,S.walk],[P.st,S.stand]].forEach(([t,o])=>{ const k=o.userData.kids, j=k?k.indexOf(t):-1; if(j>=0) k.splice(j,1); }); scene.remove(P.m); scene.remove(P.sh); P.mat.dispose(); P.wt.dispose(); P.st.dispose(); people.splice(n,1); }
    }
    R3.render(scene, cam);
  }
  raf=requestAnimationFrame(frame);

  /* screen rectangle of a door (for the real buttons gate.js lays over them) */
  function doorRect(k){ const d=doorW[k]; if(!d) return null; const pts=[[d.x0,d.yB],[d.x1,d.yB],[d.x0,d.yT],[d.x1,d.yT]].map(([x,y])=>{ v.set(x,y,d.z).project(cam); return [(v.x+1)/2*innerWidth, (1-v.y)/2*innerHeight, v.z]; });
    if(pts.some(p=>p[2]>1)) return null; const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]); return {left:Math.min(...xs), top:Math.min(...ys), width:Math.max(...xs)-Math.min(...xs), height:Math.max(...ys)-Math.min(...ys)}; }
  /* the four gold settings on the gate's arch (gate.js JEWELS, % of the 1100 x 619 picture): where his jewels light */
  const jewelAt = ([px,py]) => { v.set((px/100*1100-550)/GPX, (492-py/100*619)/GPX, .06).project(cam); return v.z>1 ? null : {x:(v.x+1)/2*innerWidth, y:(1-v.y)/2*innerHeight, d:(1/GPX)*68/(cam.position.z*Math.tan(cam.fov*Math.PI/360))*innerHeight/2}; };
  const gateRect = () => { const pts=[[AX0,0],[AX1,AH]].map(([x,y])=>{ v.set(x,y,0).project(cam); return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]; }); return {left:pts[0][0], top:pts[1][1], width:pts[1][0]-pts[0][0], height:pts[0][1]-pts[1][1]}; };

  return {
    ready: Promise.race([Promise.all(waits), new Promise(r=>setTimeout(r,6000))]),
    // he walks up the road to the gate
    approach(done){ C.pos.set(0,EYE,30); C.look.set(0,3.4,0); walkTo([0,11.5],[0,3.9,0], 6200, done); },
    // the gate opens; then he walks through into the courtyard
    open(){ gateTo=1; },
    through(done){ walkTo([0,-1.5],[0,3.6,CZ], 4800, () => { mode='court'; if(done) done(); }); },
    court(){ mode='court'; gateTo=1; gateK=1; C.pos.set(0,EYE,-1.5); C.look.set(0,3.6,CZ); },
    // he walks up to a door
    toDoor(k, done){ const d=doorW[k]; if(!d) return done&&done(); const side=d.x<0?-1:1, look=[d.x,(d.yT+d.yB)/2,CZ];   // round the fountain, then up to the door
      walkTo([side*4.2, CZ/2-1], look, 1200, () => walkTo([d.x*.92, CZ+5.2], look, 1300, done)); },
    doorRect, gateRect, jewelAt,
    stop(){ on=false; cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); R3.dispose(); }
  };
}
