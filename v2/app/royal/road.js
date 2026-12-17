/* Tashbar Learning 2.0: THE ROYAL ROAD, the 3D entrance and home (three.js 0.160, our own copy in ../lib/).
   HoS 2026-12-10: "this is going to be the 2.0 sign in for the 2.0 app". Built first as a 1.0 preview (src/ShWorld.html); this is 2.0's own copy.
   Art from the shared library (art/), named here so v2/build.js copies it:
   /pics/world-r3-gate-1.webp /pics/world-r3-gate-2.webp /pics/world-r3-gate-3.webp /pics/world-r3-gate-4.webp /pics/world-r3-gate-5.webp /pics/world-r3-gate-6.webp /pics/world-r3-gate-s.webp /pics/world-signin-bg-1.webp /pics/world-signin-bg-2.webp /pics/world-r2-skyline-1.webp /pics/world-r2-skyline-2.webp /pics/world-r2-skyline-3.webp /pics/world-r2-skyline-4.webp /pics/world-r2-column.webp /pics/world-r2-fountain.webp
   /pics/world-r-door-l.webp /pics/world-r-door-r.webp /pics/world-r-room-today.webp /pics/world-r-room-arena.webp /pics/world-r-room-library.webp /pics/world-r-room-money.webp /pics/world-r-room-me.webp
   /pics/world-lawn.webp /pics/world-r-avenue.webp /pics/world-r-plaza-1.webp /pics/world-r-plaza-2.webp
   /pics/world-r-cypress.webp /pics/world-r-topiary-cone.webp
   /pics/world-r-flowerbed-1.webp /pics/world-r-flowerbed-2.webp /pics/world-r-flowerbed-3.webp /pics/world-r-hedge-1.webp /pics/world-r-hedge-2.webp /pics/world-r-hedge-3.webp /pics/world-r-balustrade-1.webp /pics/world-r-balustrade-2.webp
   /pics/world-r-ari-walk-1.webp /pics/world-r-ari-walk-2.webp /pics/world-r-ari-stand.webp /pics/world-r-adult-walk-1.webp /pics/world-r-adult-walk-2.webp /pics/world-r-adult-stand.webp /pics/world-r-parents-walk-1.webp /pics/world-r-parents-walk-2.webp /pics/world-r-parents-walk-3.webp /pics/world-r-parents-walk-4.webp /pics/world-r-parents-stand-1.webp /pics/world-r-parents-stand-2.webp /pics/world-r-ari-door.webp /pics/dash-run-ari-1.webp /pics/dash-run-ari-2.webp
   /pics/world-r2-hq-1.webp /pics/world-r2-hq-2.webp /pics/world-r2-clubhouse-1.webp /pics/world-r2-clubhouse-2.webp
/* THE ROYAL ROAD (HoS 2026-12-10: "take the Midbar Dash type 3D feel ... as if someone's running through the different parts of the program. Run through
   this door to do this, run through that door to do that"). A painted boy (Ari, the Midbar Zoomers sheets) runs up a marble avenue to the Academy's
   great gate: five painted doors, today's lesson in the middle (gold), the four halls on the sides. He picks a door, the boy sprints, the doors swing
   open on the hall's painted room and the camera runs through after him. All pictures from the art library (art/pics). */
export function createRoad(THREE,canvas,hooks,opts){ opts=opts||{};
 const TAU=Math.PI*2, reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches), small=Math.min(innerWidth,innerHeight)<600||innerWidth<700, lite=small||(navigator.hardwareConcurrency||4)<=4;
 const PICS=opts.pics||'/pics/';
 const R3=new THREE.WebGLRenderer({canvas,antialias:!lite,powerPreference:'high-performance'});
 R3.setPixelRatio(Math.min(window.devicePixelRatio||1,lite?1:1.5)); R3.outputColorSpace=THREE.SRGBColorSpace; R3.toneMapping=THREE.ACESFilmicToneMapping; R3.toneMappingExposure=1.16;
 if(!lite){ R3.shadowMap.enabled=true; R3.shadowMap.type=THREE.PCFSoftShadowMap; }
 const scene=new THREE.Scene(); scene.background=new THREE.Color(0x63B5F8); scene.fog=new THREE.Fog(0xA7C59A,110,300);
 const cam=new THREE.PerspectiveCamera(42,1,0.1,700);
 const dirty=()=>{ dirtyN=Math.max(dirtyN,3); };
 /* ---------- pictures ---------- */
 const loadImg=src=>new Promise(res=>{ const im=new Image(); im.decoding='async'; im.onload=()=>res(im); im.onerror=()=>res(null); im.src=PICS+src+'.webp'; });
 const LATER=[], SCENE=[]; let laterGo=false, sceneGo=false; const flushScene=()=>{ if(sceneGo) return; sceneGo=true; SCENE.splice(0).forEach(f=>f()); }; const flushLater=()=>{ flushScene(); if(laterGo) return; laterGo=true; LATER.splice(0).forEach(f=>f()); }; requestAnimationFrame(()=>setTimeout(flushScene,2500));   /* SCENE: the palace and garden behind the sign-in painting, soon after the first screen; LATER: rooms and the rest, once he types */   /* pictures not needed for the first screen load once he is on the road (fast on Chromebooks) */
 setTimeout(flushLater,12000);
 function picTex(names,opts){ opts=opts||{}; const c=document.createElement('canvas'); c.width=c.height=4; if(opts.fill){ const x0=c.getContext('2d'); x0.fillStyle=opts.fill; x0.fillRect(0,0,4,4); } const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4;
  const go=()=>Promise.all(names.map(loadImg)).then(ims=>{ if(ims.some(i=>!i)) return; const w=ims.reduce((a,i)=>a+i.naturalWidth,0), h=ims[0].naturalHeight, k0=opts.crop?opts.crop[0]:0, k1=opts.crop?opts.crop[1]:1, s=Math.min(1,(opts.max||4096)/(w*(k1-k0)));
   c.width=Math.round(w*s*(k1-k0)); c.height=Math.round(h*s); const x=c.getContext('2d'); let at=-k0*w*s; ims.forEach(i=>{ const iw=i.naturalWidth*s; x.drawImage(i,at,0,iw,c.height); at+=iw; });
   if(opts.draw) opts.draw(x,c); t.dispose(); t.needsUpdate=true; if(opts.onload) opts.onload(c); dirty(); });
  if(opts.later&&!laterGo) LATER.push(go); else if(opts.later===undefined&&names.some(n=>BEHIND.test(n))&&!sceneGo) SCENE.push(go); else go(); return t; }
 /* the palace, lawns and garden sit behind the sign-in painting, so they load after the first screen (speed goal: under 3 MB before he sees it) */
 const BEHIND=/^world-(r3-gate|r2-gate|r2-fountain|r2-column|r-topiary|r-cypress|r-flowerbed|r-hedge|r-balustrade|r-plaza|r-avenue|lawn|r2-skyline|r-door)/;
 const slices=(b,n)=>Array.from({length:n},(_,i)=>b+'-'+(i+1));
 function canvasTex(w,h,draw,rep){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),c); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; if(rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rep[0],rep[1]); } return t; }
 const glowTex=canvasTex(128,128,(x)=>{ const g=x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(255,250,225,1)'); g.addColorStop(.35,'rgba(255,226,140,.55)'); g.addColorStop(1,'rgba(255,210,120,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); });
 const blobTex=canvasTex(128,128,(x)=>{ const g=x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(40,30,20,.55)'); g.addColorStop(1,'rgba(40,30,20,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); });
 /* ---------- materials ---------- */
 { const pm=new THREE.PMREMGenerator(R3), es=new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;void main(){float h=v.y;vec3 c=h>0.?mix(vec3(1.,.93,.80),vec3(.95,.97,1.),h):mix(vec3(1.,.86,.55),vec3(.55,.40,.20),clamp(-h*2.,0.,1.));gl_FragColor=vec4(c,1.);}'})));
  scene.environment=pm.fromScene(es,.03).texture; pm.dispose(); }
 const GOLD=new THREE.MeshStandardMaterial({color:0xF2C45A,metalness:1,roughness:.28,envMapIntensity:1.3});
 const marbleTex=canvasTex(512,512,(x)=>{ x.fillStyle='#FBF6EC'; x.fillRect(0,0,512,512); for(let i=0;i<34;i++){ x.strokeStyle=`rgba(${150+Math.random()*40|0},${140+Math.random()*30|0},${130},${.06+Math.random()*.12})`; x.lineWidth=.6+Math.random()*1.8; x.beginPath(); let px=Math.random()*512, py=Math.random()*512; x.moveTo(px,py); for(let k=0;k<7;k++){ px+=(Math.random()-.3)*120; py+=(Math.random()-.5)*90; x.lineTo(px,py); } x.stroke(); } },[1,1]);
 const MARBLE=new THREE.MeshStandardMaterial({map:marbleTex,roughness:.38,metalness:0,envMapIntensity:.7});
 const WARM=new THREE.MeshStandardMaterial({color:0xF3E6CF,roughness:.6});
 const LEAF=new THREE.MeshStandardMaterial({color:0x2E7D4F,roughness:.75});
 const LEAF2=new THREE.MeshStandardMaterial({color:0x3E9A5C,roughness:.75});
 /* ---------- sky and the painted valley (ycw-k-sky, ycw-k-far, ycw-k-mid) ---------- */
 const GZ=-18;                                   /* the gate's front */
 { const t=picTex(slices('world-r2-skyline',4),{max:4096,fill:'#63B5F8'}); t.wrapS=THREE.RepeatWrapping; t.repeat.set(2,1);   /* the royal city on its hills under snowy mountains, all round */
   const m=new THREE.Mesh(new THREE.CylinderGeometry(300,300,236,64,1,true),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false,toneMapped:false})); m.position.y=62; m.renderOrder=-2; scene.add(m);
   const top=new THREE.Mesh(new THREE.CircleGeometry(300,64),new THREE.MeshBasicMaterial({color:0x3F86E6,side:THREE.DoubleSide,fog:false,depthWrite:false,toneMapped:false})); top.rotation.x=Math.PI/2; top.position.y=179.5; top.renderOrder=-2; scene.add(top); }
 /* ground: lawns to the horizon */
 const lawnT=picTex(['world-lawn'],{max:1024,fill:'#4E9A1C'}); lawnT.wrapS=lawnT.wrapT=THREE.RepeatWrapping; lawnT.repeat.set(74,74);
 const ground=new THREE.Mesh(new THREE.CircleGeometry(296,72),new THREE.MeshStandardMaterial({map:lawnT,roughness:.95}));
 ground.rotation.x=-Math.PI/2; ground.position.set(0,-.02,0); ground.receiveShadow=true; scene.add(ground);
 /* the avenue: cream marble tiles with gold inlay, then the plaza before the gate */
 const ROAD_W=7, ROAD_L=84;
 const pathT=picTex(['world-r-avenue'],{max:1024,fill:'#F2EADB'}); pathT.wrapT=THREE.RepeatWrapping; pathT.repeat.set(1,ROAD_L/ROAD_W);
 const road=new THREE.Mesh(new THREE.PlaneGeometry(ROAD_W,ROAD_L),new THREE.MeshStandardMaterial({map:pathT,roughness:.35,envMapIntensity:.6}));
 road.rotation.x=-Math.PI/2; road.position.set(0,.01,GZ+12+ROAD_L/2); road.receiveShadow=true; scene.add(road);
 const PLZ_W=34, PLZ_D=12;
 const plazaPic=(()=>{ const c=document.createElement('canvas'); c.width=4; c.height=4; const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; c.getContext('2d').fillStyle='#F4EEE4'; c.getContext('2d').fillRect(0,0,4,4);
  Promise.all(slices('world-r-plaza',2).map(loadImg)).then(ims=>{ if(ims.some(i=>!i)) return; const h=ims[0].naturalHeight, w=ims[0].naturalWidth*2, W=Math.round(h*PLZ_W/PLZ_D), side=(W-w)/2;
   c.width=W; c.height=h; const x=c.getContext('2d'); x.drawImage(ims[0],side,0); x.drawImage(ims[1],side+ims[0].naturalWidth,0);
   x.save(); x.translate(side,0); x.scale(-1,1); x.drawImage(c,side,0,side,h,0,0,side,h); x.restore();
   x.save(); x.translate(W-side,0); x.scale(-1,1); x.drawImage(c,W-2*side,0,side,h,-side,0,side,h); x.restore(); t.dispose(); t.needsUpdate=true; dirty(); }); return t; })();
 const plaza=new THREE.Mesh(new THREE.PlaneGeometry(PLZ_W,PLZ_D),new THREE.MeshStandardMaterial({map:plazaPic,roughness:.25,envMapIntensity:.7}));
 plaza.rotation.x=-Math.PI/2; plaza.position.set(0,.02,GZ+PLZ_D/2); plaza.receiveShadow=true; scene.add(plaza);
 /* low gold-trimmed curbs along the avenue */
 [-1,1].forEach(s=>{ const c=new THREE.Mesh(new THREE.BoxGeometry(.28,.22,ROAD_L-0.2),GOLD); c.position.set(s*(ROAD_W/2+.14),.11,GZ+12+ROAD_L/2); scene.add(c); });
 /* ---------- the avenue's furniture: balustrades, cypresses, columns, flowers ---------- */
 const FROM=GZ+13, TO=GZ+12+ROAD_L-2, SIDE=ROAD_W/2+1.1;
 const WX=36, WZ=GZ+8;   /* the two wings stand at x = +-WX, their doors at z = WZ: a walkway runs to each from the plaza */
 function cypress(x,z,h,potted){ return prop('world-cypress',x,0,z,h+1.2); }
 /* topiaries by the path: clipped cones and balls in marble pots with gold rims (a royal garden) */
 function topiary(x,z,kind){ prop('world-topiary-cone',x,0,z,2.7); }
 /* painted garden pieces (world-*): pictures that stand up and face us */
 const RP={'world-cypress':'world-r-cypress','world-topiary-cone':'world-r-topiary-cone','world-topiary-ball':'world-r-topiary-cone','world-fountain':'world-r2-fountain','world-column':'world-r2-column','world-flowerbed':['world-r-flowerbed',3],'world-hedge':['world-r-hedge',3],'world-balustrade':['world-r-balustrade',2]};
 const propT={}; const propTex=n=>{ const r=RP[n]||n; return propT[n]||(propT[n]=picTex(Array.isArray(r)?slices(r[0],r[1]):[r],{max:4096})); };
 const ASP={'world-cypress':.176,'world-topiary-cone':.42,'world-topiary-ball':.42,'world-fountain':1.002,'world-column':.2073};
 const propG=new THREE.PlaneGeometry(1,1).translate(0,.5,0), shadowG=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2), shadowM=new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false,opacity:.8});
 const faces=[];   /* painted pieces on the lawns turn to face you as you walk (HoS 2026-12-14: no awkward one-sided pictures) */
 const PROPS=[];   /* garden pieces: on phones, the ones between the camera and the door he faces step aside */
 function prop(n,x,y,z,h,parent){ /* a painted piece standing upright (it does not tip with the camera), with a soft shadow at its foot */
  const m=new THREE.Mesh(propG,new THREE.MeshBasicMaterial({map:propTex(n),transparent:true,alphaTest:.35,toneMapped:false})); m.scale.set(h*ASP[n],h,1); m.position.set(x,y,z); (parent||scene).add(m); if(!parent) faces.push(m);
  const w=h*ASP[n]; const sh=new THREE.Mesh(shadowG,shadowM); sh.scale.set(w*1.25,1,Math.min(1.6,w*.55)); sh.position.set(x+w*.12,y+.025,z+.05); (parent||scene).add(sh); PROPS.push({m,sh,hw:w/2}); return m; }
 function strip(n,x0,x1,y,z,asp,parent){ const w=Math.abs(x1-x0), h=w/asp; const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:propTex(n),transparent:true,alphaTest:.35,toneMapped:false})); m.position.set((x0+x1)/2,y+h/2,z); (parent||scene).add(m); PROPS.push({m,hw:w/2}); return m; }
 { const L=4.4, h=L/4.938; for(let z=FROM+L/2; z<TO; z+=L) [-1,1].forEach(k=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(L,h),new THREE.MeshBasicMaterial({map:propTex('world-balustrade'),transparent:true,alphaTest:.35,toneMapped:false,side:THREE.DoubleSide})); m.position.set(k*SIDE,h/2,z); m.rotation.y=-k*Math.PI/2; scene.add(m); }); }
 const lamps=[], glints=[];
 /* sparkle: little four-point stars that flash now and then on the gold */
 const starTex=canvasTex(128,128,(x)=>{ const g=x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(255,255,240,1)'); g.addColorStop(.12,'rgba(255,244,200,.9)'); g.addColorStop(.35,'rgba(255,214,120,.25)'); g.addColorStop(1,'rgba(255,200,90,0)'); x.fillStyle=g; x.fillRect(0,0,128,128);
  x.globalCompositeOperation='lighter'; [[128,5],[5,128]].forEach(([w,h])=>{ const r=x.createRadialGradient(64,64,0,64,64,64); r.addColorStop(0,'rgba(255,255,255,1)'); r.addColorStop(1,'rgba(255,230,160,0)'); x.fillStyle=r; x.fillRect(64-w/2,64-h/2,w,h); }); });
 function glint(parent,x,y,z,s){ if(lite&&glints.length>40) return; const m=new THREE.Sprite(new THREE.SpriteMaterial({map:starTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,toneMapped:false})); m.position.set(x,y,z); m.scale.set(s,s,1); m.visible=false; parent.add(m); glints.push({m,s,ph:Math.random()*6,per:2.6+Math.random()*3.4}); }
 function lamp(x,z,H,parent){ H=H||5.8; prop('world-column',x,0,z,H,parent); const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.55})); h.scale.set(H*.3,H*.3,1); h.position.set(x,H*.958,z+.05); (parent||scene).add(h); lamps.push(h); glint(parent||scene,x,H*.958,z+.1,H*.16); }   /* a white marble column, its gold dome and lit finial (world-r2-column) */
 for(let z=FROM+1, i=0; z<TO; z+=6, i++){ [-1,1].forEach(s=>{
   { const m=strip('world-flowerbed',0,5.9,0,0,6.41); m.position.set(s*(SIDE+1.05),m.position.y,z+.3); m.rotation.y=-s*Math.PI/2; }   /* a painted flower bed along the rail, facing the avenue */
   if(i%2===0) topiary(s*(SIDE+2.4),z+3,i%4===0); else lamp(s*(SIDE+2.4),z+3); }); }
 /* rows of trees further out, so the lawns are a park */
 for(let z=GZ-6; z<TO; z+=5.5){ [-1,1].forEach(s=>{ if(z>GZ+8) cypress(s*(SIDE+7+Math.random()*1.5),z+Math.random()*2,6.5+Math.random()*1.5); const zz=z+Math.random()*3; if(Math.abs(zz-WZ)>4.2) cypress(s*(17.5+Math.random()*3),zz,7+Math.random()*2.5); }); }
 /* ---------- the great gate ---------- */
 const gate=new THREE.Group(); gate.position.z=GZ; scene.add(gate);
 const codeBits=[]; let painted=false;
 /* the doorways of world-r-gate, measured (px of 4096: centre, width, top; plate centre y, width): one door each */
 const GS=.00882, GH=4096, GM={map:[815.5,355,3544,3151,443],library:[1396,319,3544,3151,377],'@today':[2045,507,3539,3151,570],bank:[2699.5,330,3545,3151,387],profile:[3277.5,347,3544,3151,437]};   /* world-r2-gate, 4096x4096: doorway centre, width, top; name band centre y, width */
 const DOOR={}; Object.keys(GM).forEach(id=>{ const g=GM[id]; DOOR[id]={x:(g[0]-2048)*GS,lw:g[1]*GS/2,lh:(GH-g[2])*GS,py:(GH-g[3])*GS,pw:g[4]*GS}; });
 const size=id=>({lw:DOOR[id].lw,lh:DOOR[id].lh});      /* one door leaf: width, height */
 const archTop=id=>size(id).lh;
 /* the palace front (world-r-gate, 4 slices of 4000x2000): its doorways are empty, the doors and rooms are set in behind */
 { const t=picTex(slices('world-r3-gate',6),{max:4096,draw:(x,c)=>{ gateCv={x,c,t}; goldKeys(); setTimeout(()=>gateRelief(c),0); Object.keys(carved).forEach(id=>carve(id,carved[id])); tashbarGate(); if(document.fonts&&document.fonts.load) document.fonts.load('700 40px Cinzel').then(()=>{ Object.keys(carved).forEach(id=>carve(id,carved[id])); tashbarGate(); dirty(); }).catch(()=>{}); },onload:()=>{ painted=true; codeBits.forEach(m=>m.visible=false); }});
   const m=new THREE.Mesh(new THREE.PlaneGeometry(4096*GS,GH*GS),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.4,toneMapped:false}));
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
 [[554,3096],[901,2020],[3225,2038],[244,3191],[1446,2880],[2280,2952],[636,2830],[3539,3035],[2611,1766],[3277,2852],[3556,3250],[3866,3193],[2454,2231],[1578,2229],[1799,2310],[2420,1483],[2454,2523],[1578,2450],[1986,2704],[2818,2899],[343,1005],[2218,1954],[2051,194],[1884,1953],[1813,2953],[1621,2675],[2440,1107],[3011,1952],[2725,2057],[3512,2258],[1547,1768],[696,2055],[441,2420],[1306,2059],[2097,2229],[3658,1537],[2610,2828],[3813,1307],[1338,2357],[2150,595],[421,1538],[915,2356],[1374,2566],[2985,2175],[2109,2460],[1688,1095],[3879,1556],[3737,2007]]
  .forEach(([px,py])=>glint(gate,(px-2048)*GS,(GH-py)*GS,.16,1.1+Math.random()*.8));
 /* flower beds at the foot of the gate, hedges along the front of the plaza, fountains on the lawns */
 [-1,1].forEach(k=>{ strip('world-flowerbed',k*12.5,k*17.2,-.05,.5,6.41,gate); strip('world-hedge',k*(ROAD_W/2+1.4),k*17,0,12.2,10.91,gate); prop('world-fountain',k*25,0,WZ+8.5,4.8); });
 /* ---------- the doors: carved mahogany leaves on hinges, gold mouldings and a gold ring pull; a room painted behind each ---------- */
 const goldG=(x,x0,y0,x1,y1)=>{ const g=x.createLinearGradient(x0,y0,x1,y1); g.addColorStop(0,'#8A5A12'); g.addColorStop(.28,'#F7D77A'); g.addColorStop(.5,'#B8862B'); g.addColorStop(.72,'#FFF1B0'); g.addColorStop(1,'#9C6B1C'); return g; };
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
 const leafL=picTex(['world-r-door-l'],{max:2048,fill:'#5A1E12'}), leafR=picTex(['world-r-door-r'],{max:2048,fill:'#5A1E12'}), LEAFM=t=>new THREE.MeshStandardMaterial({map:t,color:0x8C6656,roughness:.26,metalness:.05,envMapIntensity:1.2})   /* deep oxblood walnut, not candy red (HoS 2026-12-17) */, WOOD=new THREE.MeshStandardMaterial({color:0x34120A,roughness:.4});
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
 const doors={}, HNAME={};
 /* ---------- the door names, cut into the marble frieze over each door (HoS 2026-12-13: not "a sign hanging above it"; "carved in the stone").
    The navy key-pattern panel over each door (measured in px of the 4000x2000 world-r-gate) becomes polished marble with the name cut in and
    gilded; the navy tablets in the gold shells become plain gold. Today's door has the keystone in the middle, so its name sits either side. ---------- */
 const FRIEZE={map:[[595,1038]],library:[[1209,1586]],'@today':[[1761,2331]],bank:[[2505,2892]],profile:[[3060,3497]]}, FZ=[3093,3209];   /* the blank marble bands over the doors, px of the 4096 world-r2-gate */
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
 function cutText(x,t,cx,cy,f){ x.textAlign='center'; x.textBaseline='middle'; x.font=`700 ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(f*.1)+'px';
  x.fillStyle='rgba(255,253,244,.95)'; x.fillText(t,cx,cy+Math.max(1,f*.05));      /* the lit lower wall of the cut */
  x.fillStyle='rgba(30,16,2,.98)'; x.fillText(t,cx,cy-Math.max(1.6,f*.08));         /* the shaded upper wall */
  const g=x.createLinearGradient(0,cy-f*.5,0,cy+f*.5); g.addColorStop(0,'#2E1A04'); g.addColorStop(.4,'#6E4610'); g.addColorStop(.75,'#9E6C1C'); g.addColorStop(1,'#D09A3A');   /* deep-cut, dark bronze: reads from across the plaza */ x.fillStyle=g; x.fillText(t,cx,cy); x.letterSpacing='0px'; }
 function carveIn(x,t,x0,y0,w,h,F){ if(F){ cutText(x,t,x0+w/2,y0+h*.54,F); return; } const fit=(s,f)=>{ x.font=`700 ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(f*.1)+'px'; const m=x.measureText(s).width; x.letterSpacing='0px'; return m; };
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
 function tashbarGate(){ if(!gateCv) return; const {x,c}=gateCv, k=c.width/4096; tashbarBand(x,1696*k,1982*k,708*k,76*k,11,true); gateCv.t.needsUpdate=true; }
 let plateF=0;
 /* one letter size for every door name, the largest at which each fits its band on one line (HoS 2026-12-17: the plates looked cheap; "MY LIBRARY" broke onto two lines) */
 function plateSize(x,k){ const h=(FZ[1]-FZ[0])*k; let f=Math.round(h*.68); const fit=(s,ff)=>{ x.font=`700 ${ff}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(ff*.1)+'px'; const m=x.measureText(s).width; x.letterSpacing='0px'; return m; };
  Object.keys(carved).forEach(id=>{ const segs=FRIEZE[id]; if(!segs) return; const t=String(carved[id]||'').toUpperCase(); if(!t) return;
   if(segs.length===2){ const ws=t.split(' '); if(ws.length<2) return; let best=1,bd=1e9; for(let i=1;i<ws.length;i++){ const d=Math.abs(ws.slice(0,i).join(' ').length-ws.slice(i).join(' ').length); if(d<bd){ bd=d; best=i; } } [ws.slice(0,best).join(' '),ws.slice(best).join(' ')].forEach((p,i)=>{ const w=(segs[i][1]-segs[i][0])*k; while(fit(p,f)>w*.93&&f>8) f--; }); return; }
   const w=(segs[0][1]-segs[0][0])*k; while(fit(t,f)>w*.93&&f>8) f--; });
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
  const tun=new THREE.Mesh(new THREE.BoxGeometry(RW,RH,5,1,1,1),new THREE.MeshBasicMaterial({color:0x5A3418,side:THREE.BackSide})); tun.position.set(0,(archTop(id)+.2)/2,-D-2.5); g.add(tun);
  const room=new THREE.Mesh(new THREE.PlaneGeometry(RW,RH),new THREE.MeshBasicMaterial({map:roomTex(ROOM[id],1.5),fog:false,toneMapped:false})); room.position.set(0,(archTop(id)+.2)/2,-D-4.95); g.add(room);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(s.lw*2+.6,D+5.2),MARBLE); fl.rotation.x=-Math.PI/2; fl.position.set(0,.03,-(D+5.2)/2+.05); g.add(fl);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0})); glow.scale.set(s.lw*3,s.lw*3,1); glow.position.set(0,s.lh*.7,.4); g.add(glow);   /* a soft hint on the door he is pointing at, never when it opens */
  /* the fan of gold in the arch over the leaves */
  /* the leaves: hinged at the outer edges, they swing in */
  const mk=(tex,side)=>{ const piv=new THREE.Group(); piv.position.set(side*s.lw,0,-.03); g.add(piv); const m=new THREE.Mesh(new THREE.BoxGeometry(s.lw,s.lh,.12),[WOOD,WOOD,WOOD,WOOD,LEAFM(tex),LEAFM(tex)]);
   m.position.set(-side*s.lw/2,s.lh/2,0); m.castShadow=true; piv.add(m); return piv; };
  const L=mk(leafL,-1), Rr=mk(leafR,1);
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
  g.userData.id=id; const o={id,g,L,R:Rr,glow,rev,inside:[tun,room,fl],open:0,want:0,x,s,css,plate,rcy:RH/2,rw:RW,rh:RH}; doors[id]=o; return o; }
 let rattle=0;
 function codeLights(n,state){ const pl=ENTD.plate; if(!pl||(codeDone&&state!=='done')) return; pl.userData.paint((x,W,H)=>{ x.clearRect(0,0,W,H); const r=H*.24, gap=W*.17, y=H*.52;
  for(let i=0;i<4;i++){ const cx=W/2+(i-1.5)*gap; x.beginPath(); x.arc(cx,y,r,0,TAU);
   if(i<n){ const bad=state==='bad', g=x.createRadialGradient(cx-r*.3,y-r*.3,1,cx,y,r*1.6); g.addColorStop(0,bad?'#FFD0D0':'#FFF8DC'); g.addColorStop(.5,bad?'#E0424A':'#F4C24E'); g.addColorStop(1,bad?'rgba(160,20,30,0)':'rgba(200,140,30,0)'); x.shadowColor=bad?'#FF4050':'#FFD86A'; x.shadowBlur=r*1.4; x.fillStyle=g; x.fill(); x.shadowBlur=0; }
   x.lineWidth=r*.22; x.strokeStyle=goldG(x,0,y-r,0,y+r); x.beginPath(); x.arc(cx,y,r,0,TAU); x.stroke(); } }); if(state==='bad') rattle=1; }
 let codeDone=false;
 function setPlate(id,title){ const o=doors[id]; if(o) o.plate.userData.set(title); }
 door('@today','#B8862B',null);
 /* the middle door opens on gold light; a soft sun stands in it */
 /* ---------- signing in: the painted royal avenue (world-signin-bg). HoS 2026-12-14: "Let's just start in that picture ... You can zoom down
    into this thing, into this building." The picture hangs in front of the camera; the four jewels of the code sit on its palace door; the right
    code flashes the door gold and the picture zooms down the avenue into it, and the 3D palace opens. ---------- */
 const ENT=12, entry=new THREE.Group(); cam.add(entry); entry.position.z=-40;
 const CVW=2200, CVH=1238, DOORP=[1100,492];          /* px of the two slices side by side; the palace door */
 const ENTD={}, coverM=new THREE.MeshBasicMaterial({map:picTex(['world-signin-bg-1','world-signin-bg-2'],{max:4096,fill:'#CFE3F2',draw:(x,c)=>{ coverCv={x,c}; const k=c.width/CVW, paint=()=>{ tashbarBand(x,1004*k,298*k,192*k,30*k,5); }; setTimeout(cutHole,0); paint(); if(document.fonts&&document.fonts.load) document.fonts.load('700 40px Cinzel').then(()=>{ paint(); coverM.map.needsUpdate=true; dirty(); }).catch(()=>{}); }}),transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false});
 const coverP=new THREE.Mesh(new THREE.PlaneGeometry(1,CVH/CVW),coverM); coverP.renderOrder=15; entry.add(coverP);
 const DL=new THREE.Vector2((DOORP[0]-CVW/2)/CVW,(CVH/2-DOORP[1])/CVW);   /* the door in the plane's own units */
 { const pw=.06, p2=plateMesh(pw,pw/5.25,''); p2.material.depthTest=false; p2.renderOrder=16; p2.position.set(DL.x,DL.y,.001); coverP.add(p2); ENTD.plate=p2; ENTD.pw=pw; codeLights(0,''); }
 /* the painting's own front doors (px of world-signin-bg: leaves x 1047-1153, y 432-602, arched top) swing open on golden light */
 const DPX={x0:1047.5,x1:1152.5,y0:432.5,y1:602,cy:487.5,rx:65,ry:55}, DK=4, toL=(px,py)=>[(px-CVW/2)/CVW,(CVH/2-py)/CVW];
 const archPath=(x,ox,oy)=>{ x.beginPath(); x.ellipse((1100-ox)*DK,(DPX.cy-oy)*DK,DPX.rx*DK,DPX.ry*DK,0,Math.PI,TAU); x.lineTo((DPX.x1+20-ox)*DK,(DPX.cy-oy)*DK); x.lineTo((DPX.x1+20-ox)*DK,(DPX.y1-oy)*DK); x.lineTo((DPX.x0-20-ox)*DK,(DPX.y1-oy)*DK); x.lineTo((DPX.x0-20-ox)*DK,(DPX.cy-oy)*DK); x.closePath(); };
 const dW=(DPX.x1-DPX.x0)/2, dH=DPX.y1-DPX.y0, lw=dW/CVW, lh=dH/CVW;
 /* behind the painted door: a hole in the painting, so the real 3D palace shows through as the leaves open (HoS 2026-12-14: "it just looks like we're walking into the real palace") */
 let coverCv=null, leavesReady=false, holeCut=false;
 function cutHole(){ if(holeCut||!coverCv||!leavesReady) return; const {x,c}=coverCv, k=c.width/CVW; x.save(); x.globalCompositeOperation='destination-out'; x.beginPath(); x.ellipse(1100*k,DPX.cy*k,(DPX.rx-1)*k,(DPX.ry-1)*k,0,Math.PI,TAU); x.lineTo((DPX.x1-1)*k,(DPX.y1-.5)*k); x.lineTo((DPX.x0+1)*k,(DPX.y1-.5)*k); x.closePath(); x.fill(); x.restore(); coverM.map.needsUpdate=true; holeCut=true; dirty(); }
 const leaves=[-1,1].map(k=>{ const m=new THREE.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false,side:THREE.DoubleSide,opacity:0});
   const geo=new THREE.PlaneGeometry(lw,lh).translate(-k*lw/2,0,0), mesh=new THREE.Mesh(geo,m), hinge=new THREE.Group(); mesh.renderOrder=15.4;
   const [hx,hy]=toL(k<0?DPX.x0:DPX.x1,(DPX.y0+DPX.y1)/2); hinge.position.set(hx,hy,.0006); hinge.add(mesh); coverP.add(hinge); return {k,hinge,m}; });
 Promise.all(['world-signin-bg-1','world-signin-bg-2'].map(loadImg)).then(([a,b])=>{ if(!a||!b) return; const sx=a.naturalWidth/1100;
   leaves.forEach(L=>{ const ox=L.k<0?DPX.x0:1100, c=document.createElement('canvas'); c.width=Math.round(dW*DK); c.height=Math.round(dH*DK); const x=c.getContext('2d');
    x.save(); archPath(x,ox,DPX.y0); x.clip(); const im=L.k<0?a:b, ix=L.k<0?ox:0; x.drawImage(im,ix*sx,DPX.y0*sx,dW*sx,dH*sx,0,0,c.width,c.height); x.restore();
    x.fillStyle='rgba(60,30,0,.35)'; x.fillRect(L.k<0?c.width-2:0,0,2,c.height);   /* the seam between the leaves */
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; L.m.map=t; L.m.opacity=1; L.m.needsUpdate=true; }); leavesReady=true; cutHole(); dirty(); });
 let doorOpen=0;
 function layoutDoors(){ const a=doorOpen*doorOpen*(3-2*doorOpen)*1.5; leaves.forEach(L=>{ L.hinge.rotation.y=-L.k*a; L.m.color.setScalar(1-.45*Math.sin(Math.min(a,1.5)/1.5*Math.PI/2)); if(L.m.map) L.m.opacity=Math.max(0,1-zoomK*2.2); });
  if(ENTD.plate){ ENTD.plate.material.transparent=true; ENTD.plate.material.opacity=Math.max(0,1-doorOpen*4); ENTD.plate.visible=doorOpen<.25; } }
 /* the painting's warm sun: golden light pours in from the top left over the palace home, with soft rays */
 const sunWash=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:canvasTex(1024,512,(x,c)=>{
   let g=x.createRadialGradient(60,20,0,60,20,620); g.addColorStop(0,'rgba(255,250,228,1)'); g.addColorStop(.12,'rgba(255,236,170,.75)'); g.addColorStop(.45,'rgba(255,205,110,.22)'); g.addColorStop(1,'rgba(255,190,90,0)'); x.fillStyle=g; x.fillRect(0,0,1024,512);
   x.globalCompositeOperation='lighter'; for(let i=0;i<7;i++){ const a=.12+i*.11, w=.025+(i%3)*.012; x.save(); x.translate(60,20); x.rotate(a); const r=x.createLinearGradient(0,0,900,0); r.addColorStop(0,'rgba(255,240,190,.12)'); r.addColorStop(1,'rgba(255,220,150,0)'); x.fillStyle=r; x.beginPath(); x.moveTo(0,0); x.lineTo(900,-900*w); x.lineTo(900,900*w); x.closePath(); x.fill(); x.restore(); }
   g=x.createLinearGradient(0,512,0,300); g.addColorStop(0,'rgba(255,214,140,.25)'); g.addColorStop(1,'rgba(255,214,140,0)'); x.fillStyle=g; x.fillRect(0,300,1024,212); }),transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false,blending:THREE.AdditiveBlending,opacity:0}));
 sunWash.renderOrder=14; sunWash.position.z=-10; cam.add(sunWash);
 let sunK=1; function layoutSun(t){ const hh=2*10*Math.tan(cam.fov*Math.PI/360), hw=hh*cam.aspect; sunWash.scale.set(hw*1.02,hh*1.02,1); sunK+=((B.mode==='run'||B.mode==='gone'?0:1)-sunK)*.08; sunWash.material.opacity=(1-coverA)*sunK*(.62+Math.sin(t*.7)*.06); sunWash.visible=coverA<.999; }
 let coverA=1, zoomK=0; const FAR=26;
 /* the two wings at the sides of the plaza (HoS 2026-12-14: "headquarters to the right, and clubhouse to the left"): staff and parents walk up
    the avenue like the boys, then turn to their wing; its painted door zooms them in (px of the 2048-wide pictures: door centre x, top, bottom; picture height) */
 function doorLeaves(w,c){ const r=w.rig; if(!r) return; const s=c.width/2048, x0=(w.door[0]-w.dw/2)*s, y0=w.door[1]*s, hw=w.dw/2*s, hh=(w.door[2]-w.door[1])*s;
  r.leaves.forEach(L=>{ const k=document.createElement('canvas'); k.width=Math.max(8,Math.round(hw)); k.height=Math.max(8,Math.round(hh)); k.getContext('2d').drawImage(c,L.sd<0?x0:x0+hw,y0,hw,hh,0,0,k.width,k.height);
   const t=new THREE.CanvasTexture(k); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; L.m.material.map=t; L.m.material.needsUpdate=true; }); r.ready=true; }
 function doorSet(w,o){ const r=w.rig; if(!r||!r.ready) return; o=Math.max(0,Math.min(1,o)); if(r.open===o&&o===0&&!r.inside.visible) return; r.open=o; const on=o>0;
  r.inside.visible=on; r.inside.material.opacity=Math.min(1,o*4); r.spill.visible=on; r.spill.material.opacity=on?Math.min(.5,o*.7):0;
  r.leaves.forEach(L=>{ L.m.visible=on; L.m.material.opacity=on?1:0; const a=o*1.42; L.piv.rotation.y=L.sd*a; const sh=.62+.38*Math.cos(a*.8); L.m.material.color.setRGB(sh,sh*.96,sh*.9); }); }   /* the leaves swing out on their hinges, like real palace doors */
 const WING={staff:{pic:'world-r2-hq',side:1,H:1554,door:[1028,1170,1456],dw:254,name:'HEADQUARTERS',sign:1062},parent:{pic:'world-r2-clubhouse',side:-1,H:1495,door:[1025,1170,1394],dw:212,name:'PARENT CLUBHOUSE',sign:1050}}, BW=26;
 Object.values(WING).forEach(w=>{ const BH=BW*w.H/2048, g=new THREE.Group(); g.position.set(w.side*WX,0,WZ); g.rotation.y=-w.side*Math.PI/2; scene.add(g);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(BW,BH),new THREE.MeshBasicMaterial({map:picTex(slices(w.pic,2),{max:4096,later:true,onload:c=>doorLeaves(w,c)}),transparent:true,alphaTest:.35,toneMapped:false})); m.position.y=BH/2; g.add(m);
  const u=(w.door[0]/2048-.5)*BW, v=(1-(w.door[1]+w.door[2])/2/w.H)*BH; w.dh=(w.door[2]-w.door[1])/w.H*BH;
  w.P=new THREE.Vector3(u,v,0).applyEuler(g.rotation).add(g.position); w.N=new THREE.Vector3(-w.side,0,0); w.BH=BH; w.ww=w.dw/2048*BW;
  /* the door opens (HoS 2026-12-16: "walk all the way into the door, and the door ... open"): two leaves cut from the picture swing in on their
     hinges over a warm lit hall, and light spills out onto the steps. Staff and parents get exactly the same door. */
  { const ww=w.ww, dh=w.dh, rig={open:0,leaves:[]};
   const inT=canvasTex(256,384,x=>{ const W=256,H=384,vx=128,vy=170;   /* a hall going back: panelled walls, a marble floor, a chandelier, warm light at the far end */
    x.fillStyle='#5A3A1C'; x.fillRect(0,0,W,H);
    const wl=x.createLinearGradient(0,0,W,0); wl.addColorStop(0,'#6E4622'); wl.addColorStop(.5,'#C99550'); wl.addColorStop(1,'#6E4622'); x.fillStyle=wl;
    x.beginPath(); x.moveTo(0,0); x.lineTo(vx-36,vy-50); x.lineTo(vx+36,vy-50); x.lineTo(W,0); x.closePath(); x.fillStyle='#4A2E16'; x.fill();
    [[0,1],[W,-1]].forEach(([e,d])=>{ const g=x.createLinearGradient(e,0,vx,0); g.addColorStop(0,'#7A5028'); g.addColorStop(1,'#E2B064'); x.fillStyle=g; x.beginPath(); x.moveTo(e,0); x.lineTo(vx-d*36,vy-50); x.lineTo(vx-d*36,vy+50); x.lineTo(e,H); x.closePath(); x.fill();
     x.strokeStyle='rgba(255,215,130,.55)'; x.lineWidth=2; for(let k=1;k<5;k++){ const t=k/5, px=e+(vx-d*36-e)*t; x.beginPath(); x.moveTo(px,(vy-50)*t); x.lineTo(px,H+(vy+50-H)*t); x.stroke(); } });
    const fl=x.createLinearGradient(0,vy+50,0,H); fl.addColorStop(0,'#F4E2B8'); fl.addColorStop(1,'#B88E52'); x.fillStyle=fl; x.beginPath(); x.moveTo(vx-36,vy+50); x.lineTo(vx+36,vy+50); x.lineTo(W,H); x.lineTo(0,H); x.closePath(); x.fill();
    x.strokeStyle='rgba(120,80,30,.35)'; x.lineWidth=1.5; for(let k=-4;k<=4;k++){ x.beginPath(); x.moveTo(vx+k*9,vy+50); x.lineTo(vx+k*64,H); x.stroke(); } for(let k=1;k<6;k++){ const yy=vy+50+(H-vy-50)*Math.pow(k/6,1.6); x.beginPath(); x.moveTo(0,yy); x.lineTo(W,yy); x.stroke(); }
    x.fillStyle='#8A1E22'; x.beginPath(); x.moveTo(vx-14,vy+50); x.lineTo(vx+14,vy+50); x.lineTo(vx+52,H); x.lineTo(vx-52,H); x.closePath(); x.fill();   /* a red runner */
    const fe=x.createRadialGradient(vx,vy,4,vx,vy,70); fe.addColorStop(0,'rgba(255,250,225,1)'); fe.addColorStop(.5,'rgba(255,225,150,.55)'); fe.addColorStop(1,'rgba(255,210,120,0)'); x.fillStyle=fe; x.fillRect(vx-36,vy-50,72,100); x.fillRect(vx-70,vy-70,140,140);
    const ch=x.createRadialGradient(vx,58,2,vx,58,34); ch.addColorStop(0,'rgba(255,248,215,.95)'); ch.addColorStop(1,'rgba(255,220,140,0)'); x.fillStyle=ch; x.fillRect(vx-40,20,80,80); x.fillStyle='#F2CD6A'; for(let k=-2;k<=2;k++){ x.beginPath(); x.arc(vx+k*9,62-Math.abs(k)*2,2.4,0,7); x.fill(); } });
   const inside=new THREE.Mesh(new THREE.PlaneGeometry(ww,dh),new THREE.MeshBasicMaterial({map:inT,toneMapped:false,transparent:true,opacity:0,depthWrite:false})); inside.position.set(u,v,.03); inside.renderOrder=2; g.add(inside); rig.inside=inside;
   [-1,1].forEach(sd=>{ const piv=new THREE.Group(); piv.position.set(u+sd*ww/2,v,.06); g.add(piv); const geo=new THREE.PlaneGeometry(ww/2,dh); geo.translate(-sd*ww/4,0,0);
    const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,depthWrite:false,opacity:0,side:THREE.DoubleSide})); m.renderOrder=3; piv.add(m); rig.leaves.push({piv,m,sd}); });
   const spill=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0})); spill.position.set(u,v-dh*.25,.4); spill.scale.set(ww*2.6,dh*1.5,1); spill.renderOrder=4; g.add(spill); rig.spill=spill;
   w.rig=rig; }
  /* its name over the door: a navy plaque framed in gold, raised gold letters (HoS 2026-12-14: "much better presentation") */
  const SW=6.6, SH=1.25, sv=(1-w.sign/w.H)*BH, sg=canvasTex(1320,250,x=>{ const W=1320,H=250, g0=x.createLinearGradient(0,0,0,H); g0.addColorStop(0,'#22357A'); g0.addColorStop(.5,'#14225A'); g0.addColorStop(1,'#0B1440'); x.fillStyle=g0; x.fillRect(0,0,W,H);
   x.strokeStyle=goldG(x,0,0,0,H); x.lineWidth=16; x.strokeRect(8,8,W-16,H-16); x.lineWidth=3; x.strokeRect(30,30,W-60,H-60);
   [[46,H/2],[W-46,H/2]].forEach(([cx,cy])=>{ x.fillStyle=goldG(x,cx-9,cy-9,cx+9,cy+9); x.beginPath(); x.moveTo(cx,cy-12); x.lineTo(cx+8,cy); x.lineTo(cx,cy+12); x.lineTo(cx-8,cy); x.fill(); });
   let f=150; const set=()=>{ x.font=`700 ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(f*.16)+'px'; }; set(); while(x.measureText(w.name).width>W*.84&&f>20){ f--; set(); }
   const cx=W/2+f*.08, cy=H*.55, sh=Math.max(1,f*.05); x.textAlign='center'; x.textBaseline='middle';
   x.fillStyle='rgba(0,0,0,.6)'; x.fillText(w.name,cx+sh,cy+sh*1.4); x.fillStyle='rgba(255,240,190,.55)'; x.fillText(w.name,cx-sh*.6,cy-sh*.8);
   const gl=x.createLinearGradient(0,cy-f*.5,0,cy+f*.5); gl.addColorStop(0,'#FFF0B0'); gl.addColorStop(.35,'#E9B84A'); gl.addColorStop(.62,'#B9801E'); gl.addColorStop(1,'#F2CD6A'); x.fillStyle=gl; x.fillText(w.name,cx,cy); x.letterSpacing='0px'; });
  w.sgTex=sg; const sm=new THREE.Mesh(new THREE.PlaneGeometry(SW,SH),new THREE.MeshBasicMaterial({map:sg,toneMapped:false})); sm.position.set(u,sv,.18); g.add(sm);
  /* the walkway: cream marble with gold curbs, lamps and clipped cones along it */
  const x0=17, x1=WX-.6, L=x1-x0, PW=4.6, pt=picTex(['world-r-avenue'],{max:1024,fill:'#F2EADB'}); pt.wrapT=THREE.RepeatWrapping; pt.repeat.set(1,L/PW);
  const pm=new THREE.Mesh(new THREE.PlaneGeometry(PW,L),new THREE.MeshStandardMaterial({map:pt,roughness:.35,envMapIntensity:.6})); pm.rotation.set(-Math.PI/2,0,Math.PI/2); pm.position.set(w.side*(x0+L/2),.012,WZ); pm.receiveShadow=true; scene.add(pm);
  [-1,1].forEach(s=>{ const c=new THREE.Mesh(new THREE.BoxGeometry(L,.22,.24),GOLD); c.position.set(w.side*(x0+L/2),.11,WZ+s*(PW/2+.12)); scene.add(c);
   [20.5,27.5].forEach(px=>lamp(w.side*px,WZ+s*3.3,5)); [24,31].forEach(px=>topiary(w.side*px,WZ+s*3.1)); }); });
 function layoutCover(t){ const hh=2*40*Math.tan(cam.fov*Math.PI/360), hw=hh*cam.aspect, W=Math.max(hw,hh*CVW/CVH)*1.02, s=1+zoomK*zoomK*(cam.aspect<1?5:9);
  coverP.scale.set(W*s,W*s,1); coverP.position.set(-DL.x*W*s*zoomK+Math.sin(t*38)*.25*rattle,-DL.y*W*s*zoomK,0); coverM.opacity=coverA; entry.visible=coverA>.002; }
 const sparks=[];
 { const n=lite?60:140, g=new THREE.BufferGeometry(), p=new Float32Array(n*3); for(let i=0;i<n;i++){ p[i*3]=(Math.random()-.5)*30; p[i*3+1]=Math.random()*12; p[i*3+2]=GZ+Math.random()*24; } g.setAttribute('position',new THREE.BufferAttribute(p,3));
   const m=new THREE.Points(g,new THREE.PointsMaterial({map:glowTex,size:.35,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xFFE7A0})); sparks.push(m); }
 /* ---------- light ---------- */
 scene.add(new THREE.HemisphereLight(0xEAF4FF,0xA88C5C,1.05));
 const sunL=new THREE.DirectionalLight(0xFFF1D6,2.3); sunL.position.set(-24,34,22); sunL.target.position.set(0,0,GZ+8); scene.add(sunL); scene.add(sunL.target);
 if(!lite){ sunL.castShadow=true; sunL.shadow.mapSize.set(2048,2048); const sc=sunL.shadow.camera; sc.left=-34; sc.right=34; sc.top=34; sc.bottom=-34; sc.near=1; sc.far=120; sunL.shadow.bias=-.0004; sunL.shadow.normalBias=.03; }
 /* ---------- the boy: Ari, painted (dash-run-ari 10 frames) ---------- */
 const sheet=(names,n,later)=>{ const t=picTex(names,{max:4096,later}); t.repeat.set(1/n,1); t.anisotropy=1; return {t,n}; };
 const RUN=sheet(slices('dash-run-ari',2),10,true);
 const RUN_H=[148,301,293], MOV_H=[203,301,277];
 /* Ari walking, standing, opening the doors (world-ari-walk 8 frames, world-ari-stand 4, world-ari-door 4; frames 256x450, feet on the bottom) */
 const WALK=sheet(slices('world-r-ari-walk',2),8), STAND=sheet(['world-r-ari-stand'],4), PUSH=sheet(['world-r-ari-door'],4), ARI_H=[256,471,460];
 const BOY_H=1.9;
 /* staff and parents: a grown-up walks instead of Ari (picture order 11: world-r-adult-walk 8 frames 256x496, world-r-adult-stand 4 frames 256x498; [w, frame h, figure h, height]) */
 const AWALK=sheet(slices('world-r-adult-walk',2),8,true), ASTAND=sheet(['world-r-adult-stand'],4,true), AW_H=[256,496,482,2.45], AS_H=[256,498,486,2.45];
 /* parents: husband and wife side by side (picture order 12: world-r-parents-walk 8 frames, world-r-parents-stand 4 frames, each 384x512, feet at 492; the 20 px under the feet are cut off) */
 const psheet=(names,n)=>{ const o=sheet(names,n,true); o.t.repeat.y=472/512; o.t.offset.y=20/512; return o; };
 const PWALK=psheet(slices('world-r-parents-walk',4),8), PSTAND=psheet(slices('world-r-parents-stand',2),4), PW_H=[384,472,452,2.45];
 const WK=()=>B.role==='parent'?[PWALK,PW_H]:B.role?[AWALK,AW_H]:[WALK,ARI_H], ST=()=>B.role==='parent'?[PSTAND,PW_H]:B.role?[ASTAND,AS_H]:[STAND,ARI_H];
 const boyMat=new THREE.MeshBasicMaterial({map:RUN.t,transparent:true,alphaTest:.45,depthWrite:true,fog:false});
 const boy=new THREE.Mesh(new THREE.PlaneGeometry(1,1),boyMat); boy.geometry.translate(0,.5,0); scene.add(boy);
 const blob=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.8),new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false})); blob.rotation.x=-Math.PI/2; blob.position.y=.03; scene.add(blob);
 function pose(sh,hh,f,sx,sy){ if(boyMat.map!==sh.t){ boyMat.map=sh.t; boyMat.needsUpdate=true; } sh.t.offset.x=f/sh.n; const h=(hh[3]||BOY_H)*hh[1]/hh[2]; boy.scale.set(h*hh[0]/hh[1]*(sx||1),h*(sy||1),1); }
 /* ---------- the code: ten gold coins float before the gatehouse (HoS: "natural ... super cool and smooth ... immersive"; "gold coin keys").
    He taps a coin: it sinks, spins, and a spark of gold flies up to the gatehouse plate, where a jewel lights with a chime.
    After four the jewels flash, the sun over the door glows and the doors swing in. The coins ride with the camera, so they always sit
    in the bottom of the picture on any screen; the door names are cut into the marble above each door. ---------- */
 scene.add(cam);
 const coinG=new THREE.Group(); cam.add(coinG); coinG.visible=false;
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
 let coinsOn=false, coinsT=0, coinsGone=false;
 function layoutCoins(tall){ const D=4, hh=D*Math.tan(cam.fov*Math.PI/360), hw=hh*cam.aspect, lift=vo*2*hh;
  if(!tall){ const n=11, span=Math.min(hw*1.62,hh*2.5), step=span/(n-1), r=Math.min(step*.43,hh*.105);
   coins.forEach((c,i)=>{ const u=(i-(n-1)/2)/((n-1)/2); c.r=i===10?r*.82:r; c.home.set(u*span/2,-hh*.78+u*u*r*.9-lift,-D); }); }
  else { const r=Math.min(hw*2*.88/6*.43,hh*.085), step=r*2.32;
   coins.forEach((c,i)=>{ const row=i<6?0:1, k=row?i-6:i, n=row?5:6; const u=k-(n-1)/2; c.r=i===10?r*.82:r; c.home.set(u*step,-hh*(row?.84:.84)+(row?0:step*.98)+Math.abs(u)*Math.abs(u)*r*.06-lift,-D); }); } }
 /* flies: from the coin he tapped up to the next jewel on the plate */
 const flies=[]; let lit=0, lastCoin=null, unlockFx=0, badT=0, badPend=false, afterBad=null;
 const sparkMat=new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false});
 function jewelPos(i,v){ const pw=ENTD.pw, ph=pw/5.25; v.set((i-1.5)*.17*pw,(.5-.52)*ph,.002); return ENTD.plate.localToWorld(v); }
 function launch(idx){ const s={idx,t:0,a:new THREE.Vector3(),b:new THREE.Vector3(),m:new THREE.Vector3(),trail:[]};
  const c=lastCoin||coins[4]; c.face.getWorldPosition(s.a); jewelPos(idx,s.b); s.m.copy(s.a).lerp(s.b,.5); s.m.y+=1.2; s.m.z+=1.5;
  for(let k=0;k<7;k++){ const sp=new THREE.Sprite(sparkMat.clone()); sp.renderOrder=30; sp.material.opacity=1-k/7; scene.add(sp); s.trail.push(sp); }
  flies.push(s); }
 function dropSparks(){ flies.forEach(s=>s.trail.forEach(sp=>{ scene.remove(sp); sp.material.dispose(); })); flies.length=0; }
 /* a few quiet sounds, made here (no files): a clink, a ting, a chord */
 let AC=null; function snd(kind){ if(reduce) return; try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); const t0=AC.currentTime;
  const tone=(f,at,len,vol,type)=>{ const o=AC.createOscillator(), g=AC.createGain(); o.type=type||'sine'; o.frequency.value=f; g.gain.setValueAtTime(0,t0+at); g.gain.linearRampToValueAtTime(vol,t0+at+.008); g.gain.exponentialRampToValueAtTime(.0001,t0+at+len); o.connect(g); g.connect(AC.destination); o.start(t0+at); o.stop(t0+at+len+.05); };
  if(kind==='clink'){ tone(2637,0,.18,.035,'triangle'); tone(3951,.012,.14,.02); }
  else if(kind==='ting'){ tone(1568+lit*196,0,.6,.04); tone(3136+lit*392,0,.3,.012); }
  else if(kind==='done'){ [784,988,1175,1568].forEach((f,i)=>tone(f,i*.07,1.3,.035)); }
  else if(kind==='bad'){ tone(233,0,.28,.05,'triangle'); tone(220,.14,.32,.05,'triangle'); } }catch(e){} }
 function press(d){ const c=coins.find(c=>c.d===d); if(!c) return; lastCoin=c; c.p=1; if(d!=='back') c.spin=1; snd('clink'); dirty(); }
 function codeIn(n,state){ flushLater(); if(codeDone&&state!=='done') return;
  if(state==='bad'){ if(flies.length){ badPend=true; return; } fireBad(); return; }
  if(badPend||badT>0){ afterBad=n; return; }
  const want=lit+flies.length;
  if(n>want&&!reduce){ for(let i=want;i<n;i++) launch(i); }
  else if(n!==want||reduce){ dropSparks(); lit=n; codeLights(n,''); } dirty(); }
 function fireBad(){ badPend=false; lit=4; codeLights(4,'bad'); snd('bad'); badT=.9; }
 function stepSparks(dt){ for(let j=flies.length-1;j>=0;j--){ const s=flies[j]; s.t+=dt/.55; const k=Math.min(1,s.t), e=1-Math.pow(1-k,2.2);
   s.trail.forEach((sp,q)=>{ const kk=Math.max(0,e-q*.035), a=1-kk; sp.position.set(a*a*s.a.x+2*a*kk*s.m.x+kk*kk*s.b.x,a*a*s.a.y+2*a*kk*s.m.y+kk*kk*s.b.y,a*a*s.a.z+2*a*kk*s.m.z+kk*kk*s.b.z); const sc=(q?.42:.8)*(1-q/10); sp.scale.set(sc,sc,1); });
   if(k>=1){ s.trail.forEach(sp=>{ scene.remove(sp); sp.material.dispose(); }); flies.splice(j,1); lit=Math.max(lit,s.idx+1); codeLights(lit,''); burst=1; snd('ting'); } }
  if(badPend&&!flies.length) fireBad();
  if(badT>0){ badT-=dt; if(badT<=0){ const n=afterBad==null?0:afterBad; afterBad=null; lit=0; codeLights(0,''); codeIn(n,''); } } }
 let burst=0; const burstS=new THREE.Sprite(sparkMat.clone()); burstS.renderOrder=30; burstS.visible=false; scene.add(burstS);
 const sunS=new THREE.Sprite(sparkMat.clone()); sunS.renderOrder=29; sunS.visible=false; scene.add(sunS);
 function stepCoins(dt,t,tall){ const show=B.mode==='gate'||B.mode==='enter'&&!coinsGone;
  if(show&&!coinG.visible){ coinG.visible=true; coinsT=0; coins.forEach(c=>{ c.in=reduce?1:0; c.out=0; }); }
  if(!show&&coinG.visible&&B.mode!=='enter'){ coinG.visible=false; }
  if(!coinG.visible) return; coinsT+=dt; layoutCoins(tall);
  coins.forEach((c,i)=>{ if(!reduce){ c.in=Math.min(1,c.in+dt*2.6*(coinsT>i*.05?1:0)); } const ein=1-Math.pow(1-c.in,3);
   c.p=Math.max(0,c.p-dt*3.2); c.spin=Math.max(0,c.spin-dt*1.8); c.hov+=((hotCoin===c?1:0)-c.hov)*Math.min(1,dt*10);
   if(B.mode==='enter') c.out=Math.min(1,c.out+dt*2.2*(B.pt>i*.03?1:0));
   const bob=reduce?0:Math.sin(t*1.6+i*.7)*c.r*.06, pz=Math.sin(Math.min(1,c.p)*Math.PI)*c.r*.9, eo=c.out*c.out;
   c.g.position.set(c.home.x,c.home.y+bob-(1-ein)*c.r*6-eo*c.r*7,c.home.z-pz+c.hov*c.r*.4+eo*1.2);
   const s=c.r*(1+c.hov*.08-Math.sin(Math.min(1,c.p)*Math.PI)*.1)*(1-eo*.6); c.g.scale.set(s,s,s);
   const spinE=1-Math.pow(1-(1-c.spin),3); c.g.rotation.set(reduce?0:Math.sin(t*.9+i)*.08,(reduce?0:Math.sin(t*.7+i*1.3)*.12)+(c.spin>0?spinE*TAU:0)+eo*3,0);
   c.u.press.value=Math.min(1,c.p*1.4); c.u.tilt.value=reduce?0:Math.sin(c.g.rotation.y)*.25+Math.sin(t*.5+i)*.04; c.u.glow.value=c.hov*.5+unlockFx; c.u.glint.value=-1;
   if(!reduce){ const gl=((t*.55-i*.08)%2.4+2.4)%2.4; c.u.glint.value=gl*1.4-.2; } });
  if(B.mode==='enter'&&coins.every(c=>c.out>=1)){ coinG.visible=false; coinsGone=true; } }
 let hotCoin=null;
 function pickCoin(ev){ if(!coinG.visible) return null; const r=canvas.getBoundingClientRect(); ndc.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1); ray.setFromCamera(ndc,cam);
  const hit=ray.intersectObjects(coins.map(c=>c.face),false)[0]; return hit?coins.find(c=>c.face===hit.object):null; }
 /* ---------- motion: arriving, standing ready, choosing, running through ---------- */
 const REST=-8;                                     /* where he stands: the front of the plaza */
 const B={x:0,z:REST,lean:0,dist:0,speed:0,mode:'arrive',t:0,target:null,cb:null,hop:0,cheer:0};
 let laneX=0, idleAt=performance.now();
 /* signing in: he walks up the avenue to the entry doors and waits by the keypad; the right code opens them and he walks on to the plaza */
 let snap=true;
  function wait(){ coverA=1; zoomK=0; doorOpen=0; B.role=null; B.mode='gate'; B.ph='stand'; B.t=0; B.z=REST+FAR; B.x=0; B.speed=0; laneX=0; B.target=null; B.cb=null; B.cheer=0; Object.values(doors).forEach(o=>{ o.want=0; o.open=0; }); flash=0; snap=true; dropSparks(); lit=0; badT=0; badPend=false; afterBad=null; codeDone=false; coinsGone=false; unlockFx=0; coinG.visible=false; codeLights(0,''); dirty(); }
 function enter(){ if(B.role&&!B.long){ B.x=WING[B.role].side*WSTART; B.z=WZ; } if(B.mode!=='gate'||reduce){ dropSparks(); codeLights(4,'done'); codeDone=true; coverA=0; snap=true; arrive(); return; } B.mode='enter'; B.ph='unlock'; B.ut=0; B.pt=0; B.t=0; B.speed=0; dirty(); }
 function arrive(){ setTimeout(flushLater,1500); if(B.role&&!B.long){ B.mode='wing'; B.ph='walk'; B.t=0; B.wd=0; B.speed=0; B.x=WING[B.role].side*WSTART; B.z=WZ; B.hx=WING[B.role].side; B.hz=0; B.cb=null; delete WPATH[B.role]; if(B.camIn) snap=true; B.camIn=false; dirty(); return; }
  B.mode='arrive'; B.t=0; B.z=REST+(reduce?0:9); B.speed=0; B.x=0; laneX=0; B.target=null; B.cb=null; B.cheer=0; Object.values(doors).forEach(o=>{ o.want=0; o.open=reduce?0:o.open; }); flash=0; dirty(); }
 function runTo(id,cb){ const o=doors[id]; if(!o){ cb&&cb(); return; } if(reduce){ cb&&cb(); return; } B.mode='run'; B.ph='walk'; B.t=0; B.x0=B.x; B.target=o; B.cb=cb; B.speed=1.2; dirty(); }
 let hot=null, propsOff=false;
 function focus(id){ const o=doors[id]; if(!o||B.mode!=='ready') { hot=id; return; } hot=id; idleAt=performance.now(); dirty(); }
 const ORDER=['map','library','@today','bank','profile'];
 function step(n){ const ids=ORDER.filter(id=>doors[id]&&doors[id].g.visible); let i=ids.indexOf(hot||'@today'); if(i<0) i=ids.indexOf('@today'); i=Math.max(0,Math.min(ids.length-1,i+n)); focus(ids[i]); return ids[i]; }
 /* the halls on show (a hall a boy cannot open is not drawn: its door is walled up) */
 let sig='';
 function layout(Hs){ const k=Hs.map(h=>h.id).join(); if(k===sig) return; sig=k;
  ['map','library','bank','profile'].forEach(id=>{ const h=Hs.find(x=>x.id===id); if(h) HNAME[id]=h.name; if(!doors[id]&&h) door(id,h.css,h.pic); if(doors[id]) doors[id].g.visible=!!h; });
  dirty(); }
 /* ---------- pointer: tap a door to run through it ---------- */
 const ray=new THREE.Raycaster(), ndc=new THREE.Vector2();
 function pick(ev){ const r=canvas.getBoundingClientRect(); ndc.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1); ray.setFromCamera(ndc,cam);
  const hit=ray.intersectObjects(Object.values(doors).filter(o=>o.g.visible).map(o=>o.g),true)[0]; let o=hit&&hit.object; while(o&&!(o.userData&&o.userData.id)) o=o.parent; return o?o.userData.id:null; }
 canvas.addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse') return; const id=pick(e); canvas.classList.toggle('sw-hot',!!id); if(id&&id!==hot) focus(id); });
 canvas.addEventListener('pointerdown',e=>{ if(B.mode!=='gate') return; const c=pickCoin(e); if(c){ e.preventDefault(); hooks.key&&hooks.key(c.d); } });
 canvas.addEventListener('pointermove',e=>{ if(B.mode!=='gate'){ if(hotCoin){ hotCoin=null; canvas.classList.remove('sw-hot'); } return; } const c=e.pointerType==='mouse'?pickCoin(e):null; if(c!==hotCoin){ hotCoin=c; canvas.classList.toggle('sw-hot',!!c); dirty(); } });
 let sw=null; canvas.addEventListener('pointerdown',e=>{ sw=B.mode==='ready'?{x:e.clientX,y:e.clientY}:null; });
 canvas.addEventListener('pointerup',e=>{ if(B.mode!=='ready') return; if(sw&&cam.aspect<1){ const dx=e.clientX-sw.x, dy=e.clientY-sw.y; sw=null; if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)){ if(!document.querySelector('.locked')) step(dx<0?1:-1); return; } }   /* a boy in class stays at his class door */ const id=pick(e); if(id) hooks.open(id,e.clientX,e.clientY); });
 /* ---------- the frame ---------- */
 let vo=0, raf=0, running=false, last=0, t0=performance.now(), dirtyN=3, lastW=0, lastH=0, flash=0; const tmp=new THREE.Vector3(), camPos=new THREE.Vector3(), camLook=new THREE.Vector3(), curLook=new THREE.Vector3();
 function sizeUp(){ const w=canvas.clientWidth, h=canvas.clientHeight; if(!w||!h) return; if(w!==lastW||h!==lastH){ lastW=w; lastH=h; R3.setSize(w,h,false); cam.aspect=w/h; cam.fov=w/h<1?64:40; cam.updateProjectionMatrix(); dirtyN=3; } }
 const ease=k=>k*k*(3-2*k);
 /* the walk to a wing: a smooth curve from where he stands, across the plaza and down the walkway to the wing's steps */
 const WSTART=15, WPATH={}; function wingDist(w){ const tn=Math.tan(cam.fov*Math.PI/360); return cam.aspect<1?Math.min(24,w.BH*.62/tn):Math.min(40,Math.max(BW*.55/(tn*cam.aspect),w.BH*.6/tn)); }   /* a phone frames the door and its sign, not the whole building */
 function wingPath(r){ if(WPATH[r]) return WPATH[r]; const sd=WING[r].side, c=[sd*(WX-Math.max(7.5,Math.min(18,wingDist(WING[r])-(cam.aspect<1?8.5:7)))),WZ], a=B.long?[0,REST]:[sd*WSTART,WZ], b=B.long?[0,WZ]:[(a[0]+c[0])/2,WZ], pts=[]; let L=0, px=a[0], pz=a[1];   /* the first time today: up the avenue past the palace, then the turn to his own building (HoS 2026-12-17: "pretty cool"); later today: his own walkway */   /* grown-ups start on their own walkway, facing their building (HoS 2026-12-16: the turn past the boys' doors made no sense) */
  for(let i=0;i<=80;i++){ const t=i/80, u=1-t, x=u*u*a[0]+2*u*t*b[0]+t*t*c[0], z=u*u*a[1]+2*u*t*b[1]+t*t*c[1]; L+=Math.hypot(x-px,z-pz); px=x; pz=z; pts.push({x,z,d:L}); }
  return WPATH[r]={pts,L}; }
 function wpAt(wp,d){ const p=wp.pts; let i=1; while(i<p.length-1&&p[i].d<d) i++; const A=p[i-1], C=p[i], k=C.d>A.d?(d-A.d)/(C.d-A.d):1, l=Math.hypot(C.x-A.x,C.z-A.z)||1; return {x:A.x+(C.x-A.x)*k,z:A.z+(C.z-A.z)*k,tx:(C.x-A.x)/l,tz:(C.z-A.z)/l}; }
 function frame(now){ raf=0; if(!running) return; raf=requestAnimationFrame(frame);
  if(lite&&B.mode==='ready'&&now-last<32) return; const dt=Math.min(.12,(now-(last||now))/1000); last=now;
  const moving=B.mode!=='ready'||Math.abs(B.x-laneX)>.01; if(reduce&&!moving&&dirtyN<=0) return; dirtyN--;
  sizeUp(); const t=(now-t0)/1000, tall=cam.aspect<1; B.t+=dt;
  /* the boy: he walks calmly, stands, pushes the doors open and steps in */
  const STEP=.3;
  boy.visible=coverA<1&&!((B.mode==='run'||B.mode==='gone')&&B.z<GZ-.6);   /* staff and parents: the grown-up walker (WK/ST) */
  if(B.mode!=='wingin'){ if(boyMat.opacity!==1) boyMat.opacity=1; B.y=0; Object.values(WING).forEach(w=>{ if(w.rig&&w.rig.open) doorSet(w,0); }); }
  if(B.mode==='gate'){ pose(...ST(),0); }
  else if(B.mode==='enter'){ pose(...ST(),0);   /* the right walker from the first frame the gate fades (no boy before a grown-up) */
   if(B.ph==='unlock'){ if(!flies.length){ if(!B.ut){ codeLights(4,'done'); codeDone=true; snd('done'); } B.ut+=dt; unlockFx=Math.sin(Math.min(1,B.ut/1)*Math.PI); if(B.ut>=.8){ B.ph='zoom'; B.pt=0; } } }
   else { B.pt+=dt; doorOpen=Math.min(1,Math.max(0,(B.pt-.05)/1.5)); const k=Math.min(1,B.pt/3.8); zoomK=k*k*(3-2*k); if(B.pt>.4) unlockFx=Math.max(0,unlockFx-dt*1.6); { const f=B.role&&!B.long?Math.max(0,Math.min(1,(k-.66)/.22)):Math.max(0,Math.min(1,(k-.45)/.5)); coverA=1-f*f*(3-2*f); }   /* grown-ups: a short, clean fade to their walkway (no long double picture) */ if(k>=1){ coverA=0; zoomK=0; doorOpen=0; arrive(); if(!B.role||B.long) B.z=REST+FAR; } } }
  else if(B.mode==='arrive'){ flash=Math.max(0,flash-dt*1.4); const spd=reduce?99:Math.min(5.2,.9+(B.z-REST)*.55); B.z=Math.max(REST,B.z-spd*dt); B.dist+=spd*dt;
   if(B.t>12) B.z=REST; if(B.z>REST) pose(...WK(),Math.floor(B.dist/STEP)%8); else pose(...ST(),0); if(B.z<=REST){ B.mode=B.role?'wing':'ready'; B.t=0; B.ph='walk'; B.wd=0; B.speed=0; B.hx=0; B.hz=-1; delete WPATH[B.role]; } }
  else if(B.mode==='wing'){ if(B.ph==='walk'){ const wp=wingPath(B.role); B.speed=reduce?999:Math.min(4.6,B.speed+dt*3); B.wd=Math.min(wp.L,B.wd+B.speed*dt); B.dist+=B.speed*dt; const q=wpAt(wp,B.wd); B.x=q.x; B.z=q.z; B.hx=q.tx; B.hz=q.tz;
    pose(...WK(),Math.floor(B.dist/STEP)%8); if(B.wd>=wp.L){ B.ph='stand'; B.t=0; } } else { const tx=WING[B.role].side*(WX-3.2), gap=tx-B.x;   /* he walks on up to the door while the camera frames the building */
    if(!reduce&&Math.abs(gap)>.05){ const st=Math.min(Math.abs(gap),3*dt); B.x+=Math.sign(gap)*st; B.dist+=st; pose(...WK(),Math.floor(B.dist/STEP)%8); } else { pose(...ST(),!reduce?[0,1,0,2,0,3][Math.floor(B.t/1.6)%6]:0); if(B.auto){ const a=B.auto; B.auto=null; a(); } } } }
  else if(B.mode==='wingin'){ const w=WING[B.role], tx=w.side*(WX-3.2), gap=tx-B.x;
   if(B.ph!=='in'&&Math.abs(gap)>.05){ const st=Math.min(Math.abs(gap),2.2*dt); B.x+=Math.sign(gap)*st; B.dist+=st; pose(...WK(),Math.floor(B.dist/STEP)%8); B.t=0; B.z=WZ; }
   else { if(B.ph!=='in'){ B.ph='in'; B.t=0; } const o=Math.min(1,B.t/1.1); doorSet(w,o*o*(3-2*o));
    if(B.t<.8) pose(...ST(),0); else { const k=Math.min(1,(B.t-.8)/1.9), yb=Math.max(0,w.P.y-w.dh/2); B.x=tx+w.side*k*3.9; B.y=yb*Math.min(1,k*1.6); B.dist+=1.9*dt; pose(...WK(),Math.floor(B.dist/STEP)%8); boyMat.opacity=1-Math.max(0,(k-.88)/.12); }   /* up the steps and through the open door */
    if(B.t>3.1&&B.cb){ const cb=B.cb; B.cb=null; cb(); } } }
  else if(B.mode==='ready'){ flash=Math.max(0,flash-dt*1.4); const o=hot&&doors[hot], gap=tall&&o?o.x-B.x:0;   /* phones: he walks along the front to the door being looked at */
   if(Math.abs(gap)>.04){ const st=Math.min(Math.abs(gap),(reduce?99:3.2)*dt); B.x+=Math.sign(gap)*st; B.dist+=st; pose(WALK,ARI_H,Math.floor(B.dist/STEP)%8); }
   else { if(!tall&&Math.abs(B.x)>.04) B.x+=(0-B.x)*Math.min(1,dt*3); const look=o&&o.x<B.x-1?2:o&&o.x>B.x+1?3:(t%4.2>3.6?1:0); pose(STAND,ARI_H,reduce?0:look); } }
  else if(B.mode==='run'){ const o=B.target, stopZ=GZ+1.3;
   if(B.ph==='walk'){ B.speed=Math.min(4,B.speed+dt*5); const dz=Math.min(B.speed*dt,B.z-stopZ); B.z-=dz; B.dist+=dz;
    const k=Math.min(1,Math.max(0,(REST-B.z)/(REST-stopZ))); B.x=(B.x0||0)+(o.x-(B.x0||0))*ease(k); pose(WALK,ARI_H,Math.floor(B.dist/STEP)%8);
    if(B.z<=stopZ+.001){ B.ph='push'; B.pt=0; } }
   else if(B.ph==='push'){ B.pt+=dt; o.want=1; pose(PUSH,ARI_H,B.pt<.3?0:1); if(B.pt>.75){ B.ph='in'; B.speed=2.2; } }
   else { const dz=B.speed*dt; B.z-=dz; B.dist+=dz; pose(PUSH,ARI_H,2+Math.floor(B.dist/.45)%2); }
   if(((B.z<GZ-2.8&&cam.position.distanceTo(camPos)<.25)||B.t>9)&&B.cb){ const cb=B.cb; B.cb=null; cb(); }
   if(B.z<GZ-4) { B.mode='gone'; } }
  else if(B.mode==='gone'){ }
  boy.position.y=0;
  boy.position.x=B.x; boy.position.y=B.y||0; boy.position.z=B.z; blob.position.set(B.x,.03+(B.y||0),B.z+.1); blob.visible=boy.visible;
  /* the doors swing, glow */
  rattle=Math.max(0,rattle-dt*2.2); layoutCover(t); layoutDoors(); layoutSun(t);
  const walkingIn=B.mode==="run"||B.mode==="gone"; Object.values(doors).forEach(o=>{ const inV=!walkingIn||B.target===o; o.inside.forEach(m=>m.visible=inV);   /* the rooms are wider than their doorways: only his room is there while he walks in */
  const w=o.want?1:0; o.open+=(w-o.open)*Math.min(1,dt*(w?2.2:3)); const a=ease(Math.min(1,o.open))*1.45; o.L.rotation.y=a; o.R.rotation.y=-a; o.rev.material.opacity=Math.max(0,1-o.open*4);
   const g=o.id===hot&&B.mode==='ready'?.35+Math.sin(t*3)*.08:0; o.glow.material.opacity+=(g-o.glow.material.opacity)*(1-Math.exp(-dt*8)); });
  /* the camera runs behind him */
  const restDist=tall?31:26.5, restH=tall?3.6:2.4, lookY=tall?9:10;   /* low and looking up: the palace soars over the doors */
  let cz=B.z+restDist, cy=restH, cx=0, lz=GZ, ly=lookY, lx=0;
  if(B.mode==='gate'||B.mode==='enter'){ const far=FAR; cz=REST+far+restDist+far*.25; ly=lookY+far*.36; cy=restH+far*.06; }   /* where the walk-up begins: the palace he sees through the painted door */
  if(B.mode==='arrive'){ const far=B.z-REST; cz=B.z+restDist+far*.25; ly=lookY+far*.36; cy=restH+far*.06; }   /* first far back, the whole palace towering over the avenue, then up to the doors */
  if(B.mode==='run'||B.mode==='gone'){ const o=B.target, k=ease(Math.min(1,Math.max(0,(REST-B.z)/(REST-(GZ-2.8))))), tn=Math.tan(cam.fov*Math.PI/360), rz=GZ-4.95, d=Math.max(.6,Math.min(o.rw/(2*tn*cam.aspect),o.rh/(2*tn))*.97);
   cz=REST+restDist+(rz+d-(REST+restDist))*k; cy=restH+(o.rcy-restH)*k; cx=o.x*k; lz=GZ+(rz-GZ)*k; ly=lookY+(o.rcy-lookY)*k; lx=o.x*k; }   /* into the room's own picture: no flash */
  if(B.mode==='wing'||B.mode==='wingin'||(B.mode==='enter'&&B.role&&!B.long)){ const fb=tall?8.5:7, fh=tall?3.4:3.1, hx=B.mode==='wing'&&B.ph==='walk'?B.hx:WING[B.role].side, hz=B.mode==='wing'&&B.ph==='walk'?B.hz:0;   /* walking: the camera follows just behind, looking down the walkway */
   cx=B.x-hx*fb; cy=fh; cz=B.z-hz*fb; lx=B.x+hx*12; ly=3.4; lz=B.z+hz*12; }
  if(B.mode==='wingin'||(B.mode==='wing'&&B.ph==='stand')){ const w=WING[B.role], tn=Math.tan(cam.fov*Math.PI/360), fs=tall?10:9, ds=3.2+fs, din=w.dh*.62/tn, ly0=w.P.y+(tall?1.7:.5), cy0=tall?3.2:2.6;   /* one steady shot from behind him: he walks up, the doors open, he goes in (never pulls back) */
   if(B.mode==='wing'){ const k=ease(Math.min(1,B.t/1.2)), d=Math.max(ds,Math.abs(w.P.x-B.x)+fs); cx=cx+(w.P.x+w.N.x*d-cx)*k; cy=cy+(cy0-cy)*k; cz=cz+(w.P.z-cz)*k; lx=lx+(w.P.x-lx)*k; ly=ly+(ly0-ly)*k; lz=lz+(w.P.z-lz)*k; }
   else { const q=B.ph==='in'?ease(Math.min(1,Math.max(0,(B.t-.6)/2.4))):0, d=ds+(din-ds)*q; cx=w.P.x+w.N.x*d; cy=cy0+(w.P.y-cy0)*q; cz=w.P.z; lx=w.P.x; ly=ly0+(w.P.y-ly0)*q; lz=w.P.z; } }
  /* phones (HoS 2026-12-17: no buttons under the palace; the doors are the buttons): close on one door at a time, its name big enough to read,
     the next doors just showing at the sides. A swipe or the arrows move along the front; he walks with it. */
  if(tall&&(B.mode==='ready'||B.mode==='run'||B.mode==='gone')){ const o=B.mode==='ready'?(hot&&doors[hot])||doors['@today']:B.target, tn=Math.tan(cam.fov*Math.PI/360), pd=10.5/(2*tn*cam.aspect), pz=GZ+pd, py=2.2, ply=5.6;
   if(o&&B.mode==='ready'){ cx=o.x; lx=o.x; cz=pz; cy=py; lz=GZ; ly=ply; }
   else if(o){ const k=ease(Math.min(1,Math.max(0,(REST-B.z)/(REST-(GZ-2.8))))), rz=GZ-4.95, d=Math.max(.6,Math.min(o.rw/(2*tn*cam.aspect),o.rh/(2*tn))*.97);
    cx=o.x; lx=o.x; cz=pz+(rz+d-pz)*k; cy=py+(o.rcy-py)*k; lz=GZ+(rz-GZ)*k; ly=ply+(o.rcy-ply)*k; } }
  { const clear=tall&&(B.mode==='ready'||B.mode==='run'||B.mode==='gone'); if(clear||propsOff){ propsOff=clear; PROPS.forEach(p=>{ if(p.wz===undefined){ p.m.getWorldPosition(tmp); p.wx=tmp.x; p.wz=tmp.z; }
   const hide=clear&&p.wz>GZ+2&&p.wz<cz&&Math.abs(p.wx-cx)<p.hw+4.2; p.m.visible=!hide; if(p.sh) p.sh.visible=!hide; }); } }
  camPos.set(cx,cy,cz); camLook.set(lx,ly,lz);
  /* on a tall screen the keypad sits at the bottom: lift the picture so the doors stand above it */
  { const vt=0; vo=snap?vt:vo+(vt-vo)*Math.min(1,dt*1.5); if(vo>.002){ cam.setViewOffset(lastW,lastH,0,vo*lastH,lastW,lastH); } else if(cam.view&&cam.view.enabled){ cam.clearViewOffset(); } }
  if(reduce||snap){ cam.position.copy(camPos); curLook.copy(camLook); snap=false; } else { const e=1-Math.exp(-dt*3.2); cam.position.lerp(camPos,e); curLook.lerp(camLook,1-Math.exp(-dt*4.5)); }   /* both ease by time, so a slow frame never jerks */
  cam.lookAt(curLook);
  faces.forEach(m=>{ m.rotation.y=Math.atan2(cam.position.x-m.position.x,cam.position.z-m.position.z); }); boy.rotation.y=Math.atan2(cam.position.x-boy.position.x,cam.position.z-boy.position.z);
  /* little life */
  if(!reduce){ lamps.forEach((h,i)=>h.material.opacity=.45+Math.sin(t*2+i)*.1);
   glints.forEach(g=>{ const u=((t+g.ph)%g.per)/.7; const v=u<1?Math.sin(u*Math.PI):0; g.m.visible=v>.01; if(v>.01){ g.m.material.opacity=v; const k=g.s*(.4+v*.8); g.m.scale.set(k,k,1); g.m.material.rotation=t*.8; } });
   const P=sparks[0].geometry.attributes.position; for(let i=0;i<P.count;i++){ let y=P.array[i*3+1]+dt*.6; if(y>12) y=0; P.array[i*3+1]=y; } P.needsUpdate=true; }
  stepSparks(dt); stepCoins(dt,t,tall);
  burst=Math.max(0,burst-dt*2.4); burstS.visible=burst>.01; if(burstS.visible){ jewelPos(Math.max(0,lit-1),burstS.position); const b=(.25+(1-burst)*.7)*(coverA>.5?4:1); burstS.scale.set(b,b,1); burstS.material.opacity=burst; }
  { const sv=0; sunS.visible=false; if(sunS.visible){ ENTD.plate.getWorldPosition(sunS.position); const b=(1.2+unlockFx*2.6)*(1+zoomK*4); sunS.scale.set(b*1.6,b,1); sunS.material.opacity=sv; } }
  R3.render(scene,cam);
  hooks.flash&&hooks.flash(flash);
  /* the names on their doors */
  const r=canvas.getBoundingClientRect(), hide=B.mode==='run'||B.mode==='gone'||B.mode==='gate'||B.mode==='enter';
  { const el=hooks.label('@entry'); if(el&&el.classList.contains('sw-door')){ el.classList.remove('sw-door'); el.style.transform=''; el.style.opacity=''; el.style.visibility=''; } }
  { const el=hooks.label('@wing'); if(el){ const w=WING[B.role]; if(w&&B.mode==='wing'&&B.ph==='stand'&&B.t>2&&!B.auto){ el.style.visibility=''; el.style.opacity=String(Math.min(1,(B.t-2)/.6));
   /* the door itself is the way in (HoS 2026-12-15: "engraved into the hall", not a floating button): the tap area sits on the doorway */
   const c=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([sx,sy])=>{ tmp.set(w.P.x,w.P.y+sy*w.dh/2,w.P.z+sx*w.ww/2); tmp.project(cam); return [r.left+(tmp.x+1)/2*r.width, r.top+(1-tmp.y)/2*r.height]; });
   const x0=Math.min(...c.map(q=>q[0])), x1=Math.max(...c.map(q=>q[0])), y0=Math.min(...c.map(q=>q[1])), y1=Math.max(...c.map(q=>q[1]));
   el.style.left=x0.toFixed(1)+"px"; el.style.top=y0.toFixed(1)+"px"; el.style.width=(x1-x0).toFixed(1)+'px'; el.style.height=(y1-y0).toFixed(1)+'px'; } else { el.style.visibility='hidden'; } } }
  Object.values(doors).forEach(o=>{ const el=hooks.label(o.id); if(!el) return; if(!o.g.visible||tall){ el.style.transform=''; el.style.visibility=tall?'':'hidden'; return; }
   tmp.set(o.x,o.id==='@today'?archTop(o.id)+1.15:o.s.lh*.8,o.id==='@today'?GZ+.3:GZ-.5); tmp.project(cam);
   const x=r.left+(tmp.x+1)/2*r.width, y=r.top+(1-tmp.y)/2*r.height;
   el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${o.id==='@today'?'-100%':'-50%'})`; el.style.visibility=hide?'hidden':''; el.style.opacity=B.mode==='arrive'?String(Math.min(1,Math.max(0,(B.t-1)/.8))):String(Math.max(0,1-o.open*3)); el.classList.toggle('sw-on',o.id===hot); }); }
 if(opts.start==='wait') wait(); else arrive();
 return { layout, focus, step, cam, arrive, wait, enter, runTo, wing:(r,auto,long)=>{ B.role=WING[r]?r:null; B.auto=B.role&&auto||null; B.long=!!(B.role&&long); delete WPATH.staff; delete WPATH.parent; }, enterWing:cb=>{ if(!B.role){ cb&&cb(); return; } if(reduce){ cb&&cb(); return; } B.mode='wingin'; B.ph='go'; B.t=0; B.cb=cb; B.camIn=true; dirty(); }, plate:setPlate, code:codeIn, press, get mode(){ return B.mode; },
  start(){ if(running) return; running=true; dirtyN=3; last=0; if(!raf) raf=requestAnimationFrame(frame); },
  stop(){ running=false; if(raf){ cancelAnimationFrame(raf); raf=0; } },
  dirty, dive(id,ms,cb){ runTo(id,cb); } }; }
