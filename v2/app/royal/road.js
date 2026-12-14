/* Tashbar Learning 2.0: THE ROYAL ROAD, the 3D entrance and home (three.js 0.160, our own copy in ../lib/).
   HoS 2026-12-10: "this is going to be the 2.0 sign in for the 2.0 app". Built first as a 1.0 preview (src/ShWorld.html); this is 2.0's own copy.
   Art from the shared library (art/), named here so v2/build.js copies it:
   /pics/world-r2-gate-1.webp /pics/world-r2-gate-2.webp /pics/world-r2-gate-3.webp /pics/world-r2-gate-4.webp /pics/world-r2-entry-1.webp /pics/world-r2-entry-2.webp /pics/world-r2-skyline-1.webp /pics/world-r2-skyline-2.webp /pics/world-r2-skyline-3.webp /pics/world-r2-skyline-4.webp /pics/world-r2-column.webp /pics/world-r2-fountain.webp
   /pics/world-r-door-l.webp /pics/world-r-door-r.webp /pics/world-r-keyplate.webp /pics/world-r-room-today.webp /pics/world-r-room-arena.webp /pics/world-r-room-library.webp /pics/world-r-room-money.webp /pics/world-r-room-me.webp
   /pics/world-r-sky-1.webp /pics/world-r-sky-2.webp /pics/world-r-sky-3.webp /pics/world-lawn.webp /pics/world-r-avenue.webp /pics/world-r-plaza-1.webp /pics/world-r-plaza-2.webp
   /pics/world-r-cypress.webp /pics/world-r-lamp.webp /pics/world-r-topiary-cone.webp /pics/world-r-urn.webp /pics/world-r-fountain.webp
   /pics/world-r-flowerbed-1.webp /pics/world-r-flowerbed-2.webp /pics/world-r-flowerbed-3.webp /pics/world-r-hedge-1.webp /pics/world-r-hedge-2.webp /pics/world-r-hedge-3.webp /pics/world-r-balustrade-1.webp /pics/world-r-balustrade-2.webp
   /pics/world-r-ari-walk-1.webp /pics/world-r-ari-walk-2.webp /pics/world-r-ari-stand.webp /pics/world-r-ari-door.webp
   /pics/ycw-k-sky-1.webp /pics/ycw-k-sky-2.webp /pics/ycw-k-sky-3.webp /pics/ycw-k-far-1.webp /pics/ycw-k-far-2.webp /pics/ycw-k-far-3.webp /pics/ycw-k-fortress.webp /pics/ycw-k-gate-hd-door-l.webp /pics/ycw-k-gate-hd-door-r.webp /pics/dash-run-ari-1.webp /pics/dash-run-ari-2.webp /pics/dash-moves-ari-1.webp /pics/dash-moves-ari-2.webp /pics/ycw-k-clouds.webp /pics/ycw-k-hall-1.webp /pics/ycw-k-library-1.webp /pics/ycw-k-vault-1.webp /pics/ycw-k-room-1.webp
   /pics/world-sky-pano-1.webp /pics/world-sky-pano-2.webp /pics/world-sky-pano-3.webp /pics/world-lawn.webp /pics/world-marble-path.webp /pics/world-gate-facade-1.webp /pics/world-gate-facade-2.webp /pics/world-gate-facade-3.webp /pics/world-palace-far-1.webp /pics/world-palace-far-2.webp /pics/world-lamp.webp /pics/world-cypress.webp /pics/world-topiary-cone.webp /pics/world-topiary-ball.webp /pics/world-urn-flowers.webp /pics/world-fountain.webp /pics/world-flowerbed.webp /pics/world-hedge.webp /pics/world-light-door.webp /pics/world-ari-walk-1.webp /pics/world-ari-walk-2.webp /pics/world-ari-stand.webp /pics/world-ari-door.webp */
/* THE ROYAL ROAD (HoS 2026-12-10: "take the Midbar Dash type 3D feel ... as if someone's running through the different parts of the program. Run through
   this door to do this, run through that door to do that"). A painted boy (Ari, the Midbar Zoomers sheets) runs up a marble avenue to the Academy's
   great gate: five painted doors, today's lesson in the middle (gold), the four halls on the sides. He picks a door, the boy sprints, the doors swing
   open on the hall's painted room and the camera runs through after him. All pictures from the art library (art/pics). */
export function createRoad(THREE,canvas,hooks,opts){ opts=opts||{};
 const TAU=Math.PI*2, reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches), small=Math.min(innerWidth,innerHeight)<600||innerWidth<700, lite=small||(navigator.hardwareConcurrency||4)<=4;
 const PICS=opts.pics||'/pics/';
 const R3=new THREE.WebGLRenderer({canvas,antialias:!lite,powerPreference:'high-performance'});
 R3.setPixelRatio(Math.min(window.devicePixelRatio||1,lite?1:1.5)); R3.outputColorSpace=THREE.SRGBColorSpace; R3.toneMapping=THREE.ACESFilmicToneMapping; R3.toneMappingExposure=1.08;
 if(!lite){ R3.shadowMap.enabled=true; R3.shadowMap.type=THREE.PCFSoftShadowMap; }
 const scene=new THREE.Scene(); scene.background=new THREE.Color(0x63B5F8); scene.fog=new THREE.Fog(0xA7C59A,110,300);
 const cam=new THREE.PerspectiveCamera(42,1,0.1,700);
 const dirty=()=>{ dirtyN=Math.max(dirtyN,3); };
 /* ---------- pictures ---------- */
 const loadImg=src=>new Promise(res=>{ const im=new Image(); im.decoding='async'; im.onload=()=>res(im); im.onerror=()=>res(null); im.src=PICS+src+'.webp'; });
 function picTex(names,opts){ opts=opts||{}; const c=document.createElement('canvas'); c.width=c.height=4; if(opts.fill){ const x0=c.getContext('2d'); x0.fillStyle=opts.fill; x0.fillRect(0,0,4,4); } const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4;
  Promise.all(names.map(loadImg)).then(ims=>{ if(ims.some(i=>!i)) return; const w=ims.reduce((a,i)=>a+i.naturalWidth,0), h=ims[0].naturalHeight, k0=opts.crop?opts.crop[0]:0, k1=opts.crop?opts.crop[1]:1, s=Math.min(1,(opts.max||4096)/(w*(k1-k0)));
   c.width=Math.round(w*s*(k1-k0)); c.height=Math.round(h*s); const x=c.getContext('2d'); let at=-k0*w*s; ims.forEach(i=>{ const iw=i.naturalWidth*s; x.drawImage(i,at,0,iw,c.height); at+=iw; });
   if(opts.draw) opts.draw(x,c); t.dispose(); t.needsUpdate=true; if(opts.onload) opts.onload(c); dirty(); }); return t; }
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
 function backdrop(names,w,h,y,z,opa){ const t=picTex(names,{max:4096}); const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:!!opa,fog:false,depthWrite:!opa}));
  m.position.set(0,y,z); scene.add(m); return m; }
 { const t=picTex(slices('world-r2-skyline',4),{max:4096,fill:'#63B5F8'}); t.wrapS=THREE.RepeatWrapping; t.repeat.set(2,1);   /* the royal city on its hills under snowy mountains, all round */
   const m=new THREE.Mesh(new THREE.CylinderGeometry(300,300,236,64,1,true),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false,toneMapped:false})); m.position.y=62; m.renderOrder=-2; scene.add(m);
   const top=new THREE.Mesh(new THREE.CircleGeometry(300,64),new THREE.MeshBasicMaterial({color:0x3F86E6,side:THREE.DoubleSide,fog:false,depthWrite:false,toneMapped:false})); top.rotation.x=Math.PI/2; top.position.y=179.5; top.renderOrder=-2; scene.add(top); }
 const cloudT=picTex(['ycw-k-clouds']); const clouds=[];
 for(let i=0;i<0;i++){ const m=new THREE.Mesh(new THREE.PlaneGeometry(36,12),new THREE.MeshBasicMaterial({map:cloudT,transparent:true,depthWrite:false,fog:false,opacity:.92})); m.position.set(i?52:-58,44+i*6,-125); scene.add(m); clouds.push(m); }
 /* ground: lawns to the horizon */
 const grassTex=canvasTex(256,256,(x)=>{ x.fillStyle='#5DAA4E'; x.fillRect(0,0,256,256); for(let i=0;i<2600;i++){ const g=120+Math.random()*80|0; x.fillStyle=`rgba(${60+Math.random()*40|0},${g},${50+Math.random()*30|0},.55)`; x.fillRect(Math.random()*256,Math.random()*256,1.5,2.5); } },[40,40]);
 const lawnT=picTex(['world-lawn'],{max:1024,fill:'#4E9A1C'}); lawnT.wrapS=lawnT.wrapT=THREE.RepeatWrapping; lawnT.repeat.set(74,74);
 const ground=new THREE.Mesh(new THREE.CircleGeometry(296,72),new THREE.MeshStandardMaterial({map:lawnT,roughness:.95}));
 ground.rotation.x=-Math.PI/2; ground.position.set(0,-.02,0); ground.receiveShadow=true; scene.add(ground);
 /* the avenue: cream marble tiles with gold inlay, then the plaza before the gate */
 const roadTex=canvasTex(512,1024,(x)=>{ x.drawImage(marbleTex.image,0,0,512,512); x.drawImage(marbleTex.image,0,512,512,512);
  x.strokeStyle='rgba(180,150,110,.35)'; x.lineWidth=2; for(let i=0;i<=8;i++){ x.beginPath(); x.moveTo(0,i*128); x.lineTo(512,i*128); x.stroke(); } x.beginPath(); x.moveTo(256,0); x.lineTo(256,1024); x.stroke();
  x.fillStyle='#C99A3C'; x.fillRect(18,0,14,1024); x.fillRect(480,0,14,1024); x.fillStyle='#24418F'; x.fillRect(40,0,8,1024); x.fillRect(464,0,8,1024);
  x.save(); x.translate(256,512); x.rotate(Math.PI/4); x.fillStyle='rgba(201,154,60,.9)'; x.fillRect(-40,-40,80,80); x.fillStyle='#24418F'; x.fillRect(-26,-26,52,52); x.fillStyle='#F2C45A'; x.fillRect(-10,-10,20,20); x.restore(); },[1,7]);
 roadTex.wrapS=THREE.ClampToEdgeWrapping;
 const ROAD_W=7, ROAD_L=84;
 const pathT=picTex(['world-r-avenue'],{max:1024,fill:'#F2EADB'}); pathT.wrapT=THREE.RepeatWrapping; pathT.repeat.set(1,ROAD_L/ROAD_W);
 const road=new THREE.Mesh(new THREE.PlaneGeometry(ROAD_W,ROAD_L),new THREE.MeshStandardMaterial({map:pathT,roughness:.35,envMapIntensity:.6}));
 road.rotation.x=-Math.PI/2; road.position.set(0,.01,GZ+12+ROAD_L/2); road.receiveShadow=true; scene.add(road);
 const plazaTex=canvasTex(1024,512,(x,c)=>{ x.drawImage(marbleTex.image,0,0,512,512); x.drawImage(marbleTex.image,512,0,512,512);
  x.strokeStyle='rgba(180,150,110,.3)'; x.lineWidth=2; for(let i=0;i<=16;i++){ x.beginPath(); x.moveTo(i*64,0); x.lineTo(i*64,512); x.stroke(); } for(let j=0;j<=8;j++){ x.beginPath(); x.moveTo(0,j*64); x.lineTo(1024,j*64); x.stroke(); }
  x.fillStyle='#C99A3C'; x.fillRect(0,496,1024,16); x.fillRect(0,0,1024,10);
  const cx=512, cy=300; const ring=(r,w,col)=>{ x.strokeStyle=col; x.lineWidth=w; x.beginPath(); x.ellipse(cx,cy,r*2,r,0,0,TAU); x.stroke(); };
  ring(150,22,'#24418F'); ring(150,6,'#E6B954'); ring(118,5,'#C99A3C'); x.fillStyle='rgba(36,65,143,.12)'; x.beginPath(); x.ellipse(cx,cy,230,115,0,0,TAU); x.fill();
  for(let i=0;i<16;i++){ const a=i/16*TAU, r=i%2?60:108; x.fillStyle=i%2?'#24418F':'#D9A944'; x.beginPath(); x.moveTo(cx,cy); x.lineTo(cx+Math.cos(a-.12)*30*2,cy+Math.sin(a-.12)*30); x.lineTo(cx+Math.cos(a)*r*2,cy+Math.sin(a)*r); x.lineTo(cx+Math.cos(a+.12)*30*2,cy+Math.sin(a+.12)*30); x.closePath(); x.fill(); } });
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
 /* ---------- the avenue's furniture: balustrades, urns, cypresses, lamps, flowers, banners ---------- */
 const balG=new THREE.LatheGeometry([[0,0],[.12,0],[.12,.06],[.07,.12],[.1,.3],[.13,.42],[.07,.6],[.1,.66],[.12,.72],[0,.72]].map(p=>new THREE.Vector2(p[0],p[1])),10);
 const FROM=GZ+13, TO=GZ+12+ROAD_L-2, SIDE=ROAD_W/2+1.1;
 const urnG=new THREE.LatheGeometry([[0,0],[.18,0],[.12,.08],[.1,.16],[.24,.3],[.28,.44],[.2,.56],[.24,.6],[0,.6]].map(p=>new THREE.Vector2(p[0],p[1])),16);
 const postG=new THREE.BoxGeometry(.5,1,.5), FLW=[0xF06292,0xBA68C8,0xFFFFFF,0xFFB74D,0xE57373];
 const flowerG=new THREE.SphereGeometry(.12,6,4); const flowers=new THREE.InstancedMesh(flowerG,new THREE.MeshStandardMaterial({roughness:.8}),900); let fk=0; const fm=new THREE.Matrix4(), fc=new THREE.Color();
 const bushG=new THREE.SphereGeometry(.5,10,8);
 /* cypresses: a leafy teardrop, darker at the foot, its foliage bumped so it reads as leaves */
 const cypG=(()=>{ const pts=[]; for(let i=0;i<=16;i++){ const v=i/16; pts.push(new THREE.Vector2(Math.max(.001,Math.sin(Math.pow(v,.8)*Math.PI)*(1-v*.35)),v*2-1)); }
  const g=new THREE.LatheGeometry(pts,18), P=g.attributes.position, col=[]; const c=new THREE.Color();
  for(let i=0;i<P.count;i++){ const x=P.getX(i), y=P.getY(i), z=P.getZ(i), n=1+.16*Math.sin(x*9+y*7)*Math.cos(z*8-y*5)+.08*Math.sin(y*23+x*13); P.setXYZ(i,x*n,y,z*n);
   c.setHSL(.37,.55,.13+.14*(y+1)/2+.05*Math.sin(x*11+z*9)); col.push(c.r,c.g,c.b); }
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.computeVertexNormals(); return g; })();
 const CYP=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});
 const trunkG=new THREE.CylinderGeometry(.12,.16,1,6), TRUNK=new THREE.MeshStandardMaterial({color:0x6B4A2B});
 function cypress(x,z,h,potted){ return prop('world-cypress',x,0,z,h+1.2); }
 function cypress3d(x,z,h,potted){ const g=new THREE.Group(); const tr=new THREE.Mesh(trunkG,TRUNK); tr.position.y=.5; g.add(tr);
  const c=new THREE.Mesh(cypG,CYP); c.scale.set(.85,h/2,.85); c.position.y=h/2+.5; c.rotation.y=Math.random()*TAU; c.castShadow=true; g.add(c);
  if(potted){ const pot=new THREE.Mesh(new THREE.CylinderGeometry(.6,.45,.7,16),MARBLE); pot.position.y=.35; g.add(pot); const rim=new THREE.Mesh(new THREE.TorusGeometry(.6,.06,6,24),GOLD); rim.rotation.x=Math.PI/2; rim.position.y=.7; g.add(rim); }
  g.position.set(x,0,z); scene.add(g); return g; }
 /* topiaries by the path: clipped cones and balls in marble pots with gold rims (a royal garden) */
 const coneG=new THREE.ConeGeometry(.62,2.1,20,1), ballG=new THREE.SphereGeometry(.55,20,14), potG=new THREE.CylinderGeometry(.5,.38,.6,18), rimG=new THREE.TorusGeometry(.5,.05,6,24);
 const TOP=new THREE.MeshStandardMaterial({color:0x2F7D4A,roughness:.7});
 function topiary(x,z,kind){ prop('world-topiary-cone',x,0,z,2.7); }
 function topiary3d(x,z,kind){ const g=new THREE.Group(); const pot=new THREE.Mesh(potG,MARBLE); pot.position.y=.3; g.add(pot); const rim=new THREE.Mesh(rimG,GOLD); rim.rotation.x=Math.PI/2; rim.position.y=.6; g.add(rim);
  if(kind){ const c=new THREE.Mesh(coneG,TOP); c.position.y=1.65; c.castShadow=true; g.add(c); } else { const b1=new THREE.Mesh(ballG,TOP); b1.position.y=1.15; b1.castShadow=true; g.add(b1); const b2=new THREE.Mesh(ballG,TOP); b2.scale.setScalar(.6); b2.position.y=2; g.add(b2); }
  g.position.set(x,0,z); scene.add(g); }
 /* painted garden pieces (world-*): pictures that stand up and face us */
 const RP={'world-lamp':'world-r-lamp','world-cypress':'world-r-cypress','world-topiary-cone':'world-r-topiary-cone','world-topiary-ball':'world-r-topiary-cone','world-urn-flowers':'world-r-urn','world-fountain':'world-r2-fountain','world-column':'world-r2-column','world-flowerbed':['world-r-flowerbed',3],'world-hedge':['world-r-hedge',3],'world-balustrade':['world-r-balustrade',2]};
 const propT={}; const propTex=n=>{ const r=RP[n]||n; return propT[n]||(propT[n]=picTex(Array.isArray(r)?slices(r[0],r[1]):[r],{max:4096})); };
 const ASP={'world-lamp':.146,'world-cypress':.176,'world-topiary-cone':.42,'world-topiary-ball':.42,'world-urn-flowers':.94,'world-fountain':1.002,'world-column':.2073};
 const propG=new THREE.PlaneGeometry(1,1).translate(0,.5,0), shadowG=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2), shadowM=new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false,opacity:.8});
 function prop(n,x,y,z,h,parent){ /* a painted piece standing upright (it does not tip with the camera), with a soft shadow at its foot */
  const m=new THREE.Mesh(propG,new THREE.MeshBasicMaterial({map:propTex(n),transparent:true,alphaTest:.35,toneMapped:false})); m.scale.set(h*ASP[n],h,1); m.position.set(x,y,z); (parent||scene).add(m);
  const w=h*ASP[n]; const sh=new THREE.Mesh(shadowG,shadowM); sh.scale.set(w*1.25,1,Math.min(1.6,w*.55)); sh.position.set(x+w*.12,y+.025,z+.05); (parent||scene).add(sh); return m; }
 function strip(n,x0,x1,y,z,asp,parent){ const w=Math.abs(x1-x0), h=w/asp; const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:propTex(n),transparent:true,alphaTest:.35,toneMapped:false})); m.position.set((x0+x1)/2,y+h/2,z); (parent||scene).add(m); return m; }
 { const L=4.4, h=L/4.938; for(let z=FROM+L/2; z<TO; z+=L) [-1,1].forEach(k=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(L,h),new THREE.MeshBasicMaterial({map:propTex('world-balustrade'),transparent:true,alphaTest:.35,toneMapped:false,side:THREE.DoubleSide})); m.position.set(k*SIDE,h/2,z); m.rotation.y=-k*Math.PI/2; scene.add(m); }); }
 const lamps=[], glints=[];
 /* sparkle: little four-point stars that flash now and then on the gold */
 const starTex=canvasTex(128,128,(x)=>{ const g=x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(255,255,240,1)'); g.addColorStop(.12,'rgba(255,244,200,.9)'); g.addColorStop(.35,'rgba(255,214,120,.25)'); g.addColorStop(1,'rgba(255,200,90,0)'); x.fillStyle=g; x.fillRect(0,0,128,128);
  x.globalCompositeOperation='lighter'; [[128,5],[5,128]].forEach(([w,h])=>{ const r=x.createRadialGradient(64,64,0,64,64,64); r.addColorStop(0,'rgba(255,255,255,1)'); r.addColorStop(1,'rgba(255,230,160,0)'); x.fillStyle=r; x.fillRect(64-w/2,64-h/2,w,h); }); });
 function glint(parent,x,y,z,s){ if(lite&&glints.length>40) return; const m=new THREE.Sprite(new THREE.SpriteMaterial({map:starTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,toneMapped:false})); m.position.set(x,y,z); m.scale.set(s,s,1); m.visible=false; parent.add(m); glints.push({m,s,ph:Math.random()*6,per:2.6+Math.random()*3.4}); }
 function lamp(x,z,H,parent){ H=H||5.8; prop('world-column',x,0,z,H,parent); const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.55})); h.scale.set(H*.3,H*.3,1); h.position.set(x,H*.958,z+.05); (parent||scene).add(h); lamps.push(h); glint(parent||scene,x,H*.958,z+.1,H*.16); }   /* a white marble column, its gold dome and lit finial (world-r2-column) */
 function lamp3d(x,z){ const g=new THREE.Group(); const p=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,3.4,8),GOLD); p.position.y=1.7; g.add(p);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,.3,8),GOLD); b.position.y=.15; g.add(b);
  const lt=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8),new THREE.MeshBasicMaterial({color:0xFFF0C0})); lt.position.y=3.55; g.add(lt);
  const cap=new THREE.Mesh(new THREE.ConeGeometry(.3,.3,8),GOLD); cap.position.y=3.85; g.add(cap);
  const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.55})); h.scale.set(1.6,1.6,1); h.position.y=3.55; g.add(h); lamps.push(h);
  g.position.set(x,0,z); scene.add(g); }
 for(let z=FROM+1, i=0; z<TO; z+=6, i++){ [-1,1].forEach(s=>{
   { const m=strip('world-flowerbed',0,5.9,0,0,6.41); m.position.set(s*(SIDE+1.05),m.position.y,z+.3); m.rotation.y=-s*Math.PI/2; }   /* a painted flower bed along the rail, facing the avenue */
   if(i%2===0) topiary(s*(SIDE+2.4),z+3,i%4===0); else lamp(s*(SIDE+2.4),z+3); }); }
 /* rows of trees further out, so the lawns are a park */
 for(let z=GZ-6; z<TO; z+=5.5){ [-1,1].forEach(s=>{ if(z>GZ+8) cypress(s*(SIDE+7+Math.random()*1.5),z+Math.random()*2,6.5+Math.random()*1.5); cypress(s*(17.5+Math.random()*3),z+Math.random()*3,7+Math.random()*2.5); }); }
 /* ---------- the great gate ---------- */
 const gate=new THREE.Group(); gate.position.z=GZ; scene.add(gate);
 const deco=new THREE.Group(); gate.add(deco); const codeBits=[]; let painted=false;   /* the gate built in code: shown until the painted front (world-gate-facade) comes */
 const WALL_W=31, WALL_H=8, WALL_D=1.4;
 /* the doorways of world-r-gate, measured (px of 4096: centre, width, top; plate centre y, width): one door each */
 const GS=.00882, GH=4096, GM={map:[815.5,355,3544,3151,443],library:[1396,319,3544,3151,377],'@today':[2045,507,3539,3151,570],bank:[2699.5,330,3545,3151,387],profile:[3277.5,347,3544,3151,437]};   /* world-r2-gate, 4096x4096: doorway centre, width, top; name band centre y, width */
 const DOOR={}; Object.keys(GM).forEach(id=>{ const g=GM[id]; DOOR[id]={x:(g[0]-2048)*GS,lw:g[1]*GS/2,lh:(GH-g[2])*GS,py:(GH-g[3])*GS,pw:g[4]*GS}; });
 const size=id=>({lw:DOOR[id].lw,lh:DOOR[id].lh});      /* one door leaf: width, height */
 const archTop=id=>size(id).lh;
 { const sh=new THREE.Shape(); sh.moveTo(-WALL_W/2,0); sh.lineTo(WALL_W/2,0); sh.lineTo(WALL_W/2,WALL_H); sh.lineTo(-WALL_W/2,WALL_H); sh.closePath();
   Object.keys(DOOR).forEach(id=>{ const s=size(id), x=DOOR[id].x, w=s.lw, h=s.lh; const p=new THREE.Path(); p.moveTo(x-w,0); p.lineTo(x-w,h); p.absarc(x,h,w,Math.PI,0,true); p.lineTo(x+w,0); p.closePath(); sh.holes.push(p); });
   const g=new THREE.ExtrudeGeometry(sh,{depth:WALL_D,bevelEnabled:false,curveSegments:24}); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*.12,uv.getY(i)*.12);
   const wall=new THREE.Mesh(g,MARBLE); wall.position.z=-WALL_D; wall.receiveShadow=true; deco.add(wall); }
 /* cornice, base and balustrade on top */
 const corn=new THREE.Mesh(new THREE.BoxGeometry(WALL_W+.8,.5,WALL_D+.6),MARBLE); corn.position.set(0,WALL_H+.25,-WALL_D/2); deco.add(corn);
 const cornG=new THREE.Mesh(new THREE.BoxGeometry(WALL_W+.85,.14,WALL_D+.66),GOLD); cornG.position.set(0,WALL_H+.04,-WALL_D/2); deco.add(cornG);
 const plinth=new THREE.Mesh(new THREE.BoxGeometry(WALL_W+.6,.5,WALL_D+.5),MARBLE); plinth.position.set(0,.25,-WALL_D/2); deco.add(plinth);
 { const n=Math.floor(WALL_W/.45), inst=new THREE.InstancedMesh(balG,MARBLE,n), m4=new THREE.Matrix4(); for(let i=0;i<n;i++){ m4.makeTranslation(-WALL_W/2+.22+i*.45,WALL_H+.5,-WALL_D/2); inst.setMatrixAt(i,m4); } deco.add(inst);
   const rail=new THREE.Mesh(new THREE.BoxGeometry(WALL_W,.14,.4),MARBLE); rail.position.set(0,WALL_H+1.28,-WALL_D/2); deco.add(rail); }
 /* a navy frieze with a gold key pattern under the cornice */
 { const ft=canvasTex(1024,64,(x)=>{ x.fillStyle='#1E3A8A'; x.fillRect(0,0,1024,64); x.fillStyle='#E7BC5A'; x.fillRect(0,0,1024,6); x.fillRect(0,58,1024,6); x.strokeStyle='#E7BC5A'; x.lineWidth=5;
    for(let i=0;i<32;i++){ const a=i*32+4; x.beginPath(); x.moveTo(a,48); x.lineTo(a,16); x.lineTo(a+24,16); x.lineTo(a+24,40); x.lineTo(a+10,40); x.lineTo(a+10,28); x.stroke(); } },[4,1]);
   ft.wrapS=THREE.RepeatWrapping; const f=new THREE.Mesh(new THREE.PlaneGeometry(WALL_W,.7),new THREE.MeshStandardMaterial({map:ft,roughness:.45,metalness:.3})); f.position.set(0,WALL_H-.45,.02); deco.add(f); }
 /* pilasters with gold capitals between the doors, gold urns above them */
 const PIL=[-14.6,-8.4,-2.9,2.9,8.4,14.6];
 PIL.forEach(x=>{ const p=new THREE.Mesh(new THREE.BoxGeometry(.9,WALL_H-.5,.35),MARBLE); p.position.set(x,(WALL_H-.5)/2+.5,.12); deco.add(p);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(1.1,.32,.5),GOLD); cap.position.set(x,WALL_H-.16,.14); deco.add(cap);
  const b=new THREE.Mesh(new THREE.BoxGeometry(1.1,.3,.5),GOLD); b.position.set(x,.65,.14); deco.add(b);
  const u=new THREE.Mesh(urnG,GOLD); u.scale.setScalar(1.6); u.position.set(x,WALL_H+.5,-WALL_D/2); deco.add(u); });
 /* the middle rises: a tower with a pediment, a gold dome and a light on top */
 const TW=7.2, TH=13.2;
 const tower=new THREE.Mesh(new THREE.BoxGeometry(TW,TH-WALL_H,WALL_D+.3),MARBLE); tower.position.set(0,WALL_H+(TH-WALL_H)/2,-WALL_D/2-.05); deco.add(tower);
 const tg=new THREE.Mesh(new THREE.BoxGeometry(TW+.3,.16,WALL_D+.5),GOLD); tg.position.set(0,TH,-WALL_D/2); deco.add(tg);
 { const s=new THREE.Shape(); s.moveTo(-TW/2-.4,0); s.lineTo(TW/2+.4,0); s.lineTo(0,2.2); s.closePath(); const pg=new THREE.ExtrudeGeometry(s,{depth:WALL_D+.4,bevelEnabled:false}); const ped=new THREE.Mesh(pg,MARBLE); ped.position.set(0,TH+.08,-WALL_D-.25); deco.add(ped);
   const s2=new THREE.Shape(); s2.moveTo(-TW/2+.5,.3); s2.lineTo(TW/2-.5,.3); s2.lineTo(0,1.75); s2.closePath(); const in2=new THREE.Mesh(new THREE.ShapeGeometry(s2),new THREE.MeshStandardMaterial({color:0x22408C,roughness:.5})); in2.position.set(0,TH+.08,.18); deco.add(in2); }
 const drum=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,1.4,40),MARBLE); drum.position.set(0,TH+2.6,-WALL_D/2-1.2); deco.add(drum);
 const dome=new THREE.Mesh(new THREE.SphereGeometry(2.25,40,20,0,TAU,0,Math.PI/2),GOLD); dome.position.set(0,TH+3.3,-WALL_D/2-1.2); deco.add(dome);
 const orb=new THREE.Mesh(new THREE.SphereGeometry(.38,20,14),new THREE.MeshBasicMaterial({color:0xFFF3C4})); orb.position.set(0,TH+5.95,-WALL_D/2-1.2); deco.add(orb);
 const orbHalo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); orbHalo.scale.set(3.6,3.6,1); orbHalo.position.copy(orb.position); deco.add(orbHalo);
 /* the palace front (world-r-gate, 4 slices of 4000x2000): its doorways are empty, the doors and rooms are set in behind */
 { const t=picTex(slices('world-r2-gate',4),{max:4096,draw:(x,c)=>{ gateCv={x,c,t}; Object.keys(carved).forEach(id=>carve(id,carved[id])); if(document.fonts&&document.fonts.load) document.fonts.load('700 40px Cinzel').then(()=>Object.keys(carved).forEach(id=>carve(id,carved[id]))).catch(()=>{}); },onload:()=>{ painted=true; deco.visible=false; codeBits.forEach(m=>m.visible=false); }});
   const m=new THREE.Mesh(new THREE.PlaneGeometry(4096*GS,GH*GS),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.4,toneMapped:false}));
   m.position.set(0,GH/2*GS,.06); gate.add(m); }
 /* the brightest gold on the palace (px of world-r2-gate) twinkles */
 [[554,3096],[901,2020],[3225,2038],[244,3191],[1446,2880],[2280,2952],[636,2830],[3539,3035],[2611,1766],[3277,2852],[3556,3250],[3866,3193],[2454,2231],[1578,2229],[1799,2310],[2420,1483],[2454,2523],[1578,2450],[1986,2704],[2818,2899],[343,1005],[2218,1954],[2051,194],[1884,1953],[1813,2953],[1621,2675],[2440,1107],[3011,1952],[2725,2057],[3512,2258],[1547,1768],[696,2055],[441,2420],[1306,2059],[2097,2229],[3658,1537],[2610,2828],[3813,1307],[1338,2357],[2150,595],[421,1538],[915,2356],[1374,2566],[2985,2175],[2109,2460],[1688,1095],[3879,1556],[3737,2007]]
  .forEach(([px,py])=>glint(gate,(px-2048)*GS,(GH-py)*GS,.16,1.1+Math.random()*.8));
 /* flower beds at the foot of the gate, hedges along the front of the plaza, fountains on the lawns */
 [-1,1].forEach(k=>{ strip('world-flowerbed',k*12.5,k*17.2,-.05,.5,6.41,gate); strip('world-hedge',k*(ROAD_W/2+1.4),k*17,0,12.2,10.91,gate); prop('world-fountain',k*20.5,0,GZ+5,4.8); });
 /* banners: one in each hall's colour between the doors (waving) */
 const BANNER_V='uniform float t;varying vec2 vUv;void main(){vUv=uv;vec3 p=position;float k=1.-uv.y;p.z+=sin(uv.y*5.+t*2.2)*.08*k+sin(uv.x*3.+t*1.7)*.03;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}';
 const BANNER_F='uniform sampler2D map;varying vec2 vUv;void main(){vec4 c=texture2D(map,vUv);if(c.a<.5)discard;float s=.85+.15*sin(vUv.x*3.1416);gl_FragColor=vec4(c.rgb*s,1.);}';
 const flags=[];
 function bannerTex(css){ return canvasTex(128,384,(x)=>{ x.fillStyle=css; x.beginPath(); x.moveTo(0,0); x.lineTo(128,0); x.lineTo(128,340); x.lineTo(64,384); x.lineTo(0,340); x.closePath(); x.fill();
  x.fillStyle='#F2C45A'; x.fillRect(0,0,128,16); x.fillRect(8,24,6,300); x.fillRect(114,24,6,300); x.beginPath(); x.arc(64,150,30,0,TAU); x.fill(); x.fillStyle=css; x.beginPath(); x.arc(64,150,20,0,TAU); x.fill();
  x.fillStyle='#F2C45A'; x.beginPath(); x.moveTo(64,136); x.lineTo(70,148); x.lineTo(64,164); x.lineTo(58,148); x.closePath(); x.fill(); }); }
 function banner(css,x,y,z,w,h){ const m=new THREE.ShaderMaterial({uniforms:{t:{value:0},map:{value:bannerTex(css)}},vertexShader:BANNER_V,fragmentShader:BANNER_F,side:THREE.DoubleSide});
  flags.push(m); const f=new THREE.Mesh(new THREE.PlaneGeometry(w,h,4,12),m); f.position.set(x,y-h/2,z); deco.add(f);
  const bar=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,w+.3,8),GOLD); bar.rotation.z=Math.PI/2; bar.position.set(x,y+.02,z); deco.add(bar); return f; }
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
 const leafL=picTex(['world-r-door-l'],{max:1024,fill:'#5A1E12'}), leafR=picTex(['world-r-door-r'],{max:1024,fill:'#5A1E12'}), LEAFM=t=>new THREE.MeshStandardMaterial({map:t,roughness:.3,metalness:.05,envMapIntensity:1.1}), WOOD=new THREE.MeshStandardMaterial({color:0x34120A,roughness:.4});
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
 function roomTex(n,aspect){ const t=picTex([n],{max:1100}); const k=Math.min(1,aspect/1.5); t.repeat.set(k,1); t.offset.set((1-k)/2,0); return t; }
 const doors={}, HNAME={};
 /* ---------- the door names, cut into the marble frieze over each door (HoS 2026-12-13: not "a sign hanging above it"; "carved in the stone").
    The navy key-pattern panel over each door (measured in px of the 4000x2000 world-r-gate) becomes polished marble with the name cut in and
    gilded; the navy tablets in the gold shells become plain gold. Today's door has the keystone in the middle, so its name sits either side. ---------- */
 const FRIEZE={map:[[595,1038]],library:[[1209,1586]],'@today':[[1761,2331]],bank:[[2505,2892]],profile:[[3060,3497]]}, FZ=[3093,3209];   /* the blank marble bands over the doors, px of the 4096 world-r2-gate */
 let gateCv=null; const carved={};
 function marble(x,x0,y0,w,h,seed){ let r=Math.floor(seed*7919)%233280; const rnd=()=>((r=(r*9301+49297)%233280)/233280);
  let g=x.createLinearGradient(0,y0,0,y0+h); g.addColorStop(0,'#F3E9DA'); g.addColorStop(1,'#E7D8C3'); x.fillStyle=g; x.fillRect(x0,y0,w,h);
  x.save(); x.beginPath(); x.rect(x0,y0,w,h); x.clip();
  for(let i=0;i<w*h/26;i++){ x.fillStyle=rnd()<.5?`rgba(150,122,95,${.04+rnd()*.06})`:`rgba(255,253,248,${.05+rnd()*.08})`; x.fillRect(x0+rnd()*w,y0+rnd()*h,1+rnd()*2.5,1); }
  x.lineCap='round'; for(let i=0;i<Math.max(2,Math.round(w/70));i++){ x.strokeStyle=`rgba(160,136,112,${.16+rnd()*.16})`; x.lineWidth=.5+rnd()*1.2; x.beginPath(); let px=x0+rnd()*w, py=y0-3; x.moveTo(px,py); for(let k=0;k<3;k++){ const nx=px+(rnd()-.35)*h*1.4, ny=py+h*.4; x.quadraticCurveTo(px+(rnd()-.5)*h,py+h*.2,nx,ny); px=nx; py=ny; } x.stroke(); }
  g=x.createLinearGradient(0,y0,0,y0+7); g.addColorStop(0,'rgba(95,68,40,.42)'); g.addColorStop(1,'rgba(95,68,40,0)'); x.fillStyle=g; x.fillRect(x0,y0,w,7);
  g=x.createLinearGradient(x0,0,x0+6,0); g.addColorStop(0,'rgba(95,68,40,.3)'); g.addColorStop(1,'rgba(95,68,40,0)'); x.fillStyle=g; x.fillRect(x0,y0,6,h);
  g=x.createLinearGradient(0,y0+h-5,0,y0+h); g.addColorStop(0,'rgba(255,255,250,0)'); g.addColorStop(1,'rgba(255,255,250,.75)'); x.fillStyle=g; x.fillRect(x0,y0+h-5,w,5);
  x.restore(); x.strokeStyle=goldG(x,0,y0,0,y0+h); x.lineWidth=2.6; x.strokeRect(x0+1.3,y0+1.3,w-2.6,h-2.6); }
 function cutText(x,t,cx,cy,f){ x.textAlign='center'; x.textBaseline='middle'; x.font=`700 ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(f*.1)+'px';
  x.fillStyle='rgba(255,253,244,.95)'; x.fillText(t,cx,cy+Math.max(1,f*.05));      /* the lit lower wall of the cut */
  x.fillStyle='rgba(52,30,8,.95)'; x.fillText(t,cx,cy-Math.max(1.2,f*.06));         /* the shaded upper wall */
  const g=x.createLinearGradient(0,cy-f*.5,0,cy+f*.5); g.addColorStop(0,'#6E440A'); g.addColorStop(.4,'#B57F22'); g.addColorStop(.7,'#DDA53A'); g.addColorStop(1,'#9C6A18'); x.fillStyle=g; x.fillText(t,cx,cy); x.letterSpacing='0px'; }
 function carveIn(x,t,x0,y0,w,h){ const fit=(s,f)=>{ x.font=`700 ${f}px Cinzel, 'Trajan Pro', Georgia, serif`; x.letterSpacing=Math.round(f*.1)+'px'; const m=x.measureText(s).width; x.letterSpacing='0px'; return m; };
  let f=Math.round(h*.58); while(fit(t,f)>w*.88&&f>8) f--;
  if(f>=h*.42||t.indexOf(' ')<0){ cutText(x,t,x0+w/2,y0+h*.54,f); return; }
  const ws=t.split(' '); let best=1,bd=1e9; for(let i=1;i<ws.length;i++){ const d=Math.abs(ws.slice(0,i).join(' ').length-ws.slice(i).join(' ').length); if(d<bd){ bd=d; best=i; } }
  const a=ws.slice(0,best).join(' '), b=ws.slice(best).join(' '); f=Math.round(h*.36); while(Math.max(fit(a,f),fit(b,f))>w*.9&&f>8) f--;
  cutText(x,a,x0+w/2,y0+h*.3,f); cutText(x,b,x0+w/2,y0+h*.73,f); }
 function carve(id,title){ carved[id]=title; if(!gateCv) return; const {x,c}=gateCv, k=c.width/4096, segs=FRIEZE[id]; if(!segs) return;
  const t=String(title||'').toUpperCase(); let parts=[t];
  if(segs.length===2){ const ws=t.split(' '); if(ws.length>1){ let best=1,bd=1e9; for(let i=1;i<ws.length;i++){ const d=Math.abs(ws.slice(0,i).join(' ').length-ws.slice(i).join(' ').length); if(d<bd){ bd=d; best=i; } } parts=[ws.slice(0,best).join(' '),ws.slice(best).join(' ')]; } else parts=[t,'★']; }
  segs.forEach((sg,i)=>{ const x0=sg[0]*k, w=(sg[1]-sg[0])*k, y0=FZ[0]*k, h=(FZ[1]-FZ[0])*k; marble(x,x0,y0,w,h,i+1+id.length*3); if(parts[i]==='★') return; if(parts[i]) carveIn(x,parts[i],x0,y0,w,h); });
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
  const tun=new THREE.Mesh(new THREE.BoxGeometry(s.lw*2,archTop(id)+.2,5,1,1,1),new THREE.MeshBasicMaterial({color:0xF1E2C2,side:THREE.BackSide})); tun.position.set(0,(archTop(id)+.2)/2,-D-2.5); g.add(tun);
  const room=new THREE.Mesh(new THREE.PlaneGeometry(s.lw*2,archTop(id)+.2),new THREE.MeshBasicMaterial({map:roomTex(ROOM[id],s.lw*2/(archTop(id)+.2)),fog:false,toneMapped:false})); room.position.set(0,(archTop(id)+.2)/2,-D-4.95); g.add(room);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(s.lw*2+.6,D+5.2),MARBLE); fl.rotation.x=-Math.PI/2; fl.position.set(0,.03,-(D+5.2)/2+.05); g.add(fl);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0})); glow.scale.set(s.lw*5,s.lw*5,1); glow.position.set(0,s.lh*.7,.4); g.add(glow);
  /* the fan of gold in the arch over the leaves */
  /* the leaves: hinged at the outer edges, they swing in */
  const mk=(tex,side)=>{ const piv=new THREE.Group(); piv.position.set(side*s.lw,0,-.03); g.add(piv); const m=new THREE.Mesh(new THREE.BoxGeometry(s.lw,s.lh,.12),[WOOD,WOOD,WOOD,WOOD,LEAFM(tex),LEAFM(tex)]);
   m.position.set(-side*s.lw/2,s.lh/2,0); m.castShadow=true; piv.add(m); return piv; };
  const L=mk(leafL,-1), Rr=mk(leafR,1);
  /* gold arch frame */
  const arc=new THREE.Mesh(new THREE.TorusGeometry(s.lw+.12,.14,10,40,Math.PI),GOLD); arc.position.set(0,s.lh,.04); g.add(arc);
  [-1,1].forEach(k=>{ const sd=new THREE.Mesh(new THREE.BoxGeometry(.26,s.lh,.3),GOLD); sd.position.set(k*(s.lw+.12),s.lh/2,.04); sd.userData.side=1; g.add(sd); });
  const key=new THREE.Mesh(new THREE.BoxGeometry(.6,.8,.36),new THREE.MeshStandardMaterial({color:new THREE.Color(css),roughness:.35,metalness:.2})); key.position.set(0,s.lh+s.lw+.3,.12); g.add(key);
  const keyG=new THREE.Mesh(new THREE.BoxGeometry(.7,.12,.4),GOLD); keyG.position.set(0,s.lh+s.lw-.1,.12); g.add(keyG);
  /* steps up to it */
  const st=new THREE.Mesh(new THREE.BoxGeometry(s.lw*2+1.2,.18,.9),MARBLE); st.position.set(0,.09,.45); st.receiveShadow=true; g.add(st);
  const ld=new THREE.Mesh(new THREE.PlaneGeometry(s.lw*2.3,(s.lh+s.lw)*1.12),new THREE.MeshBasicMaterial({map:propTex('world-light-door'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,toneMapped:false,fog:false})); ld.position.set(0,(s.lh+s.lw)*.53,-D*.5-.1); g.add(ld);
  [arc,key,keyG,st].concat(g.children.filter(c=>c.userData.side)).forEach(m=>{ codeBits.push(m); if(painted) m.visible=false; });
  const plate={userData:{set:tt=>carve(id,tt)}}; carve(id,id==='@today'?"Today's Lesson":(HNAME[id]||id));
  g.userData.id=id; const o={id,g,L,R:Rr,glow,ld,open:0,want:0,x,s,css,plate}; doors[id]=o; return o; }
 let rattle=0;
 function codeLights(n,state){ const pl=ENTD.plate; if(!pl||(codeDone&&state!=='done')) return; pl.userData.paint((x,W,H)=>{ x.clearRect(0,0,W,H); const r=H*.24, gap=W*.17, y=H*.52;
  for(let i=0;i<4;i++){ const cx=W/2+(i-1.5)*gap; x.beginPath(); x.arc(cx,y,r,0,TAU);
   if(i<n){ const bad=state==='bad', g=x.createRadialGradient(cx-r*.3,y-r*.3,1,cx,y,r*1.6); g.addColorStop(0,bad?'#FFD0D0':'#FFF8DC'); g.addColorStop(.5,bad?'#E0424A':'#F4C24E'); g.addColorStop(1,bad?'rgba(160,20,30,0)':'rgba(200,140,30,0)'); x.shadowColor=bad?'#FF4050':'#FFD86A'; x.shadowBlur=r*1.4; x.fillStyle=g; x.fill(); x.shadowBlur=0; }
   x.lineWidth=r*.22; x.strokeStyle=goldG(x,0,y-r,0,y+r); x.beginPath(); x.arc(cx,y,r,0,TAU); x.stroke(); } }); if(state==='bad') rattle=1; }
 let codeDone=false;
 function setPlate(id,title){ const o=doors[id]; if(o) o.plate.userData.set(title); }
 door('@today','#B8862B',null);
 /* the middle door opens on gold light; a soft sun stands in it */
 /* ---------- the entry: a gatehouse out on the avenue (world-r-entry); its right door carries the keypad ---------- */
 const ENT=12, entry=new THREE.Group(); entry.position.z=ENT; scene.add(entry);
 const ES=4.0/833, EH=3072, ENTD={lw:2.0,lh:(EH-2176)*ES,open:0,want:0};   /* world-r2-entry: 2048x3072, doorway 833 wide, its top at 2176 */
 { const t=picTex(slices('world-r2-entry',2),{max:4096});
   const m=new THREE.Mesh(new THREE.PlaneGeometry(2048*ES,EH*ES),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.4,toneMapped:false}));
   m.position.set((1024-1023)*ES,EH/2*ES,.06); entry.add(m);
   const p1=plateMesh(704*ES*.92,704*ES*.92/5.66,'Tashbar'); p1.position.set(0,(EH-1601)*ES,.075); entry.add(p1);
   const p2=plateMesh(431*ES*.92,431*ES*.92/5.25,''); p2.position.set(0,(EH-2051)*ES,.075); entry.add(p2); ENTD.plate=p2; codeLights(0,'');
   const mk=(tex,side)=>{ const piv=new THREE.Group(); piv.position.set(side*ENTD.lw,0,-.03); entry.add(piv); const d=new THREE.Mesh(new THREE.BoxGeometry(ENTD.lw,ENTD.lh,.12),[WOOD,WOOD,WOOD,WOOD,LEAFM(tex),LEAFM(tex)]);
    d.position.set(-side*ENTD.lw/2,ENTD.lh/2,0); d.castShadow=true; piv.add(d); return piv; };
   ENTD.L=mk(leafL,-1); ENTD.R=mk(leafR,1);
   /* clipped hedges run off to either side, a cypress at each corner and a lamp before it */
   [-1,1].forEach(k=>{ strip('world-hedge',k*4.8,k*18,0,-.3,10.91,entry); prop('world-cypress',k*5.4,0,-.5,7.2,entry); lamp(k*6.4,1.2,8.2,entry); });
   /* the brightest gold on the gatehouse (px of world-r2-entry) twinkles */
   [[849,544],[163,2001],[981,1345],[1180,1858],[455,979],[1145,1490],[1888,1945],[772,1457],[934,951],[895,1850],[595,890],[999,129],[272,1177],[1664,530],[1549,1923],[175,2736],[672,2035],[498,1944],[948,1493],[238,1627],[1446,1245],[1082,987],[696,594],[1336,2057],[591,1211],[371,530],[833,1290],[878,744],[1128,1324],[423,2735],[1285,1509],[1155,508],[1727,1197],[1324,1908],[660,1624],[1038,1958],[263,712],[1566,2736],[1615,672],[771,945]]
    .forEach(([px,py])=>glint(entry,(px-1023)*ES,(EH-py)*ES,.14,.75+Math.random()*.5)); }
 const sparks=[];
 { const n=lite?60:140, g=new THREE.BufferGeometry(), p=new Float32Array(n*3); for(let i=0;i<n;i++){ p[i*3]=(Math.random()-.5)*30; p[i*3+1]=Math.random()*12; p[i*3+2]=GZ+Math.random()*24; } g.setAttribute('position',new THREE.BufferAttribute(p,3));
   const m=new THREE.Points(g,new THREE.PointsMaterial({map:glowTex,size:.35,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xFFE7A0})); sparks.push(m); }
 /* ---------- light ---------- */
 scene.add(new THREE.HemisphereLight(0xEAF4FF,0xA88C5C,1.05));
 const sunL=new THREE.DirectionalLight(0xFFF1D6,2.3); sunL.position.set(-24,34,22); sunL.target.position.set(0,0,GZ+8); scene.add(sunL); scene.add(sunL.target);
 if(!lite){ sunL.castShadow=true; sunL.shadow.mapSize.set(2048,2048); const sc=sunL.shadow.camera; sc.left=-34; sc.right=34; sc.top=34; sc.bottom=-34; sc.near=1; sc.far=120; sunL.shadow.bias=-.0004; sunL.shadow.normalBias=.03; }
 /* ---------- the boy: Ari, painted (dash-run-ari 10 frames, dash-moves-ari 6 frames) ---------- */
 const sheet=(names,n)=>{ const t=picTex(names,{max:4096}); t.repeat.set(1/n,1); t.anisotropy=1; return {t,n}; };
 const RUN=sheet(slices('dash-run-ari',2),10), MOV=sheet(slices('dash-moves-ari',2),6);
 const RUN_H=[148,301,293], MOV_H=[203,301,277];
 /* Ari walking, standing, opening the doors (world-ari-walk 8 frames, world-ari-stand 4, world-ari-door 4; frames 256x450, feet on the bottom) */
 const WALK=sheet(slices('world-r-ari-walk',2),8), STAND=sheet(['world-r-ari-stand'],4), PUSH=sheet(['world-r-ari-door'],4), ARI_H=[256,471,460];
 const BOY_H=1.9;
 const boyMat=new THREE.MeshBasicMaterial({map:RUN.t,transparent:true,alphaTest:.45,depthWrite:true,fog:false});
 const boy=new THREE.Mesh(new THREE.PlaneGeometry(1,1),boyMat); boy.geometry.translate(0,.5,0); scene.add(boy);
 const blob=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.8),new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false})); blob.rotation.x=-Math.PI/2; blob.position.y=.03; scene.add(blob);
 function pose(sh,hh,f,sx,sy){ if(boyMat.map!==sh.t){ boyMat.map=sh.t; boyMat.needsUpdate=true; } sh.t.offset.x=f/sh.n; const h=BOY_H*hh[1]/hh[2]; boy.scale.set(h*hh[0]/hh[1]*(sx||1),h*(sy||1),1); }
 /* ---------- the code: ten gold coins float before the gatehouse (HoS: "natural ... super cool and smooth ... immersive"; "gold coin keys").
    He taps a coin: it sinks, spins, and a spark of gold flies up to the gatehouse plate, where a jewel lights with a chime.
    After four the jewels flash, the sun over the door glows and the doors swing in. The coins ride with the camera, so they always sit
    in the bottom of the picture on any screen; the door names are cut into the marble above each door. ---------- */
 scene.add(cam);
 const coinG=new THREE.Group(); cam.add(coinG); coinG.visible=false;
 const COINS=['1','2','3','4','5','6','7','8','9','0','back'], coins=[];
 function coinFace(d){ const S=256, c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d'), C=S/2;
  const paint=()=>{ x.clearRect(0,0,S,S);
   let g=x.createRadialGradient(C-30,C-34,8,C,C,C); g.addColorStop(0,'#FFF0B8'); g.addColorStop(.55,'#EDBE55'); g.addColorStop(1,'#B07C22'); x.fillStyle=g; x.beginPath(); x.arc(C,C,C-2,0,TAU); x.fill();
   g=x.createLinearGradient(0,0,S,S); g.addColorStop(0,'#FFF6D0'); g.addColorStop(.5,'#D9A23A'); g.addColorStop(1,'#7E5210'); x.strokeStyle=g; x.lineWidth=13; x.beginPath(); x.arc(C,C,C-9,0,TAU); x.stroke();
   g=x.createLinearGradient(S,S,0,0); g.addColorStop(0,'rgba(255,246,208,.9)'); g.addColorStop(1,'rgba(110,70,15,.8)'); x.strokeStyle=g; x.lineWidth=2.5; x.beginPath(); x.arc(C,C,C-17,0,TAU); x.stroke();
   for(let i=0;i<40;i++){ const a=i/40*TAU, r=C-26; x.fillStyle='rgba(120,78,16,.55)'; x.beginPath(); x.arc(C+Math.cos(a)*r+.8,C+Math.sin(a)*r+.8,2.6,0,TAU); x.fill(); x.fillStyle='#FFE69A'; x.beginPath(); x.arc(C+Math.cos(a)*r,C+Math.sin(a)*r,2.2,0,TAU); x.fill(); }
   g=x.createRadialGradient(C-40,C-48,4,C-40,C-48,70); g.addColorStop(0,'rgba(255,255,240,.45)'); g.addColorStop(1,'rgba(255,255,240,0)'); x.fillStyle=g; x.beginPath(); x.arc(C,C,C-30,0,TAU); x.fill();
   const emboss=(drawP)=>{ x.save(); x.translate(3.5,4.5); x.fillStyle='rgba(90,50,4,.85)'; drawP(); x.restore(); x.save(); x.translate(1.5,2); x.fillStyle='rgba(120,72,10,.9)'; drawP(); x.restore(); x.save(); x.translate(-2,-2); x.fillStyle='rgba(255,250,222,.95)'; drawP(); x.restore();
    g=x.createLinearGradient(0,C-60,0,C+60); g.addColorStop(0,'#FFF1BC'); g.addColorStop(.5,'#D49A30'); g.addColorStop(1,'#9A6614'); x.fillStyle=g; drawP(); };
   if(d==='back') emboss(()=>{ x.beginPath(); x.moveTo(C-58,C); x.lineTo(C-14,C-40); x.lineTo(C-14,C-17); x.lineTo(C+52,C-17); x.lineTo(C+52,C+17); x.lineTo(C-14,C+17); x.lineTo(C-14,C+40); x.closePath(); x.fill(); });
   else emboss(()=>{ x.font=`700 132px Cinzel, 'Trajan Pro', Georgia, serif`; x.textAlign='center'; x.textBaseline='middle'; x.fillText(d,C,C+8); }); };
  paint(); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8;
  if(document.fonts&&document.fonts.load) document.fonts.load('700 100px Cinzel').then(()=>{ paint(); t.needsUpdate=true; dirty(); }).catch(()=>{}); return t; }
 const edgeTex=canvasTex(512,16,(x)=>{ for(let i=0;i<128;i++){ x.fillStyle=i%2?'#B9852A':'#F6D27A'; x.fillRect(i*4,0,4,16); } const g=x.createLinearGradient(0,0,512,0); g.addColorStop(0,'rgba(60,35,5,.45)'); g.addColorStop(.25,'rgba(255,240,200,.25)'); g.addColorStop(.5,'rgba(60,35,5,.45)'); g.addColorStop(.75,'rgba(255,240,200,.25)'); g.addColorStop(1,'rgba(60,35,5,.45)'); x.fillStyle=g; x.fillRect(0,0,512,16); });
 const edgeGeo=new THREE.CylinderGeometry(1,1,.16,48,1,true); edgeGeo.rotateX(Math.PI/2);
 const faceGeo=new THREE.CircleGeometry(1,48);
 const COIN_VS='varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
 const COIN_FS='uniform sampler2D map; uniform float glint, glow, press; varying vec2 vUv; void main(){ vec4 c=texture2D(map,vUv); if(c.a<.04) discard; float d=(vUv.x+vUv.y)*.5-glint; float b=exp(-d*d*260.); vec3 col=c.rgb*(1.-press*.22)+vec3(1.,.96,.82)*b*.5*c.a+vec3(1.,.82,.36)*glow*.4; gl_FragColor=vec4(col,c.a);\n#include <colorspace_fragment>\n}';
 COINS.forEach((d,i)=>{ const g=new THREE.Group(); coinG.add(g);
  const u={map:{value:coinFace(d)},glint:{value:-1},glow:{value:0},press:{value:0}};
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
 function jewelPos(i,v){ const pw=431*ES*.92, ph=pw/5.25; v.set((i-1.5)*.17*pw,(EH-2051)*ES+(.5-.52)*ph,.12); return entry.localToWorld(v); }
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
 function codeIn(n,state){ if(codeDone&&state!=='done') return;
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
 const sunS=new THREE.Sprite(sparkMat.clone()); sunS.renderOrder=29; sunS.visible=false; entry.add(sunS); sunS.position.set(0,(EH-2051)*ES,.3);
 function stepCoins(dt,t,tall){ const show=B.mode==='gate'&&B.ph==='stand'&&intro>=1||B.mode==='enter'&&!coinsGone;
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
   c.u.press.value=Math.min(1,c.p*1.4); c.u.glow.value=c.hov*.5+unlockFx; c.u.glint.value=-1;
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
 let intro=1;   /* the soaring opening: 0..1 while the camera sweeps down from the sky (HoS 2026-12-13: "much more soaring, much more majestic and breathtaking") */
 function wait(){ intro=reduce?1:0; B.mode='gate'; B.ph=reduce?'stand':'walk'; B.t=0; B.z=ENT+(reduce?1.6:17); B.x=0; B.speed=0; laneX=0; B.target=null; B.cb=null; B.cheer=0; Object.values(doors).forEach(o=>{ o.want=0; o.open=0; }); ENTD.want=0; ENTD.open=0; flash=0; snap=true; dropSparks(); lit=0; badT=0; badPend=false; afterBad=null; codeDone=false; coinsGone=false; unlockFx=0; coinG.visible=false; codeLights(0,''); dirty(); }
 function enter(){ if(B.mode!=='gate'||reduce){ dropSparks(); codeLights(4,'done'); codeDone=true; arrive(); return; } B.mode='enter'; B.ph='unlock'; B.ut=0; B.pt=0; B.t=0; B.speed=0; dirty(); }
 function arrive(){ B.mode='arrive'; B.t=0; B.z=REST+(reduce?0:9); B.speed=0; B.x=0; laneX=0; B.target=null; B.cb=null; B.cheer=0; Object.values(doors).forEach(o=>{ o.want=0; o.open=reduce?0:o.open; }); flash=0; dirty(); }
 function runTo(id,cb){ const o=doors[id]; if(!o){ cb&&cb(); return; } if(reduce){ cb&&cb(); return; } B.mode='run'; B.ph='walk'; B.t=0; B.target=o; B.cb=cb; B.speed=1.2; dirty(); }
 let hot=null;
 function focus(id){ const o=doors[id]; if(!o||B.mode!=='ready') { hot=id; return; } hot=id; idleAt=performance.now(); dirty(); }
 const ORDER=['map','library','@today','bank','profile'];
 function step(n){ const ids=ORDER.filter(id=>doors[id]&&doors[id].g.visible); let i=ids.indexOf(hot||'@today'); if(i<0) i=ids.indexOf('@today'); i=Math.max(0,Math.min(ids.length-1,i+n)); focus(ids[i]); return ids[i]; }
 /* the halls on show (a hall a boy cannot open is not drawn: its door is walled up) */
 let sig='';
 function layout(Hs){ const k=Hs.map(h=>h.id).join(); if(k===sig) return; sig=k;
  ['map','library','bank','profile'].forEach(id=>{ const h=Hs.find(x=>x.id===id); if(h) HNAME[id]=h.name; if(!doors[id]&&h) door(id,h.css,h.pic); if(doors[id]) doors[id].g.visible=!!h; });
  dirty(); }
 /* hall banners: hung on the wall next to each hall door, in its colour */
 const HCSS={map:'#1E40AF',library:'#9F1239',bank:'#047857',profile:'#6D28D9'};
 PIL.forEach((x,i)=>{ const id=i<2?(i===0?'map':'library'):i>3?(i===5?'profile':'bank'):null; if(!id) return; banner(HCSS[id],x,WALL_H-.55,.42,.8,2.4); });
 banner('#B8862B',-2.9,WALL_H-.55,.42,.8,2.4); banner('#B8862B',2.9,WALL_H-.55,.42,.8,2.4);
 banner('#1E3A8A',-2.6,TH-.4,.2,1.1,3.2); banner('#1E3A8A',2.6,TH-.4,.2,1.1,3.2);
 /* ---------- pointer: tap a door to run through it ---------- */
 const ray=new THREE.Raycaster(), ndc=new THREE.Vector2();
 function pick(ev){ const r=canvas.getBoundingClientRect(); ndc.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1); ray.setFromCamera(ndc,cam);
  const hit=ray.intersectObjects(Object.values(doors).filter(o=>o.g.visible).map(o=>o.g),true)[0]; let o=hit&&hit.object; while(o&&!(o.userData&&o.userData.id)) o=o.parent; return o?o.userData.id:null; }
 canvas.addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse') return; const id=pick(e); canvas.classList.toggle('sw-hot',!!id); if(id&&id!==hot) focus(id); });
 canvas.addEventListener('pointerdown',e=>{ if(B.mode!=='gate') return; const c=pickCoin(e); if(c){ e.preventDefault(); hooks.key&&hooks.key(c.d); } });
 canvas.addEventListener('pointermove',e=>{ if(B.mode!=='gate'){ if(hotCoin){ hotCoin=null; canvas.classList.remove('sw-hot'); } return; } const c=e.pointerType==='mouse'?pickCoin(e):null; if(c!==hotCoin){ hotCoin=c; canvas.classList.toggle('sw-hot',!!c); dirty(); } });
 canvas.addEventListener('pointerup',e=>{ if(B.mode!=='ready') return; const id=pick(e); if(id) hooks.open(id,e.clientX,e.clientY); });
 /* ---------- the frame ---------- */
 let vo=0, raf=0, running=false, last=0, t0=performance.now(), dirtyN=3, lastW=0, lastH=0, flash=0; const tmp=new THREE.Vector3(), camPos=new THREE.Vector3(), camLook=new THREE.Vector3();
 function sizeUp(){ const w=canvas.clientWidth, h=canvas.clientHeight; if(!w||!h) return; if(w!==lastW||h!==lastH){ lastW=w; lastH=h; R3.setSize(w,h,false); cam.aspect=w/h; cam.fov=w/h<1?64:40; cam.updateProjectionMatrix(); dirtyN=3; } }
 const ease=k=>k*k*(3-2*k);
 function frame(now){ raf=0; if(!running) return; raf=requestAnimationFrame(frame);
  if(lite&&now-last<32) return; const dt=Math.min(.12,(now-(last||now))/1000); last=now;
  const moving=B.mode!=='ready'||Math.abs(B.x-laneX)>.01; if(reduce&&!moving&&dirtyN<=0) return; dirtyN--;
  sizeUp(); const t=(now-t0)/1000, tall=cam.aspect<1; B.t+=dt;
  /* the boy: he walks calmly, stands, pushes the doors open and steps in */
  const STEP=.3;
  boy.visible=true; entry.visible=B.mode==='gate'||B.mode==='enter';
  if(B.mode==='gate'){ if(B.ph==='walk'){ const stopZ=ENT+1.6; B.speed=Math.min(2.6,B.speed+dt*3); const dz=Math.min(B.speed*dt,B.z-stopZ); B.z-=dz; B.dist+=dz; pose(WALK,ARI_H,Math.floor(B.dist/STEP)%8); if(B.z<=stopZ+.001){ B.ph='stand'; B.t=0; } }
   else pose(STAND,ARI_H,reduce?0:(B.t<1.6&&B.t>.5?3:(t%5>4.3?3:0))); }
  else if(B.mode==='enter'){ B.x+=(0-B.x)*Math.min(1,dt*2.2);
   if(B.ph==='unlock'){ pose(STAND,ARI_H,0); if(!flies.length){ if(!B.ut){ codeLights(4,'done'); codeDone=true; snd('done'); } B.ut+=dt; unlockFx=Math.sin(Math.min(1,B.ut/1)*Math.PI); if(B.ut>=1){ B.ph='push'; B.pt=0; unlockFx=0; } } }
   else if(B.ph==='push'){ B.pt+=dt; ENTD.want=1; const dz=Math.min(.5*dt,B.z-(ENT+.9)); B.z-=Math.max(0,dz); pose(PUSH,ARI_H,B.pt<.3?0:1); if(B.pt>.8){ B.ph='walk'; B.speed=1.4; } }
   else { B.speed=Math.min(4.6,B.speed+dt*3); const dz=B.speed*dt; B.z-=dz; B.dist+=dz; pose(WALK,ARI_H,Math.floor(B.dist/STEP)%8); if(B.z<=REST+5){ B.mode='arrive'; B.t=0; } } }
  else if(B.mode==='arrive'){ const spd=reduce?99:Math.min(3.4,1+(B.z-REST)*.8); B.z=Math.max(REST,B.z-spd*dt); B.dist+=spd*dt;
   if(B.t>5) B.z=REST; if(B.z>REST) pose(WALK,ARI_H,Math.floor(B.dist/STEP)%8); else pose(STAND,ARI_H,0); if(B.z<=REST){ B.mode='ready'; B.t=0; } }
  else if(B.mode==='ready'){ const o=hot&&doors[hot], look=o&&o.x<-1?2:o&&o.x>1?3:(t%4.2>3.6?1:0); pose(STAND,ARI_H,reduce?0:look); }
  else if(B.mode==='run'){ const o=B.target, stopZ=GZ+1.3;
   if(B.ph==='walk'){ B.speed=Math.min(4,B.speed+dt*5); const dz=Math.min(B.speed*dt,B.z-stopZ); B.z-=dz; B.dist+=dz;
    const k=Math.min(1,Math.max(0,(REST-B.z)/(REST-stopZ))); B.x=o.x*ease(k); pose(WALK,ARI_H,Math.floor(B.dist/STEP)%8);
    if(B.z<=stopZ+.001){ B.ph='push'; B.pt=0; } }
   else if(B.ph==='push'){ B.pt+=dt; o.want=1; pose(PUSH,ARI_H,B.pt<.3?0:1); if(B.pt>.75){ B.ph='in'; B.speed=2.2; } }
   else { const dz=B.speed*dt; B.z-=dz; B.dist+=dz; pose(PUSH,ARI_H,2+Math.floor(B.dist/.45)%2); if(B.z<GZ-.4) flash=Math.min(1,flash+dt*1.5); }
   if((B.z<GZ-2.8||B.t>8)&&B.cb){ const cb=B.cb; B.cb=null; cb(); }
   if(B.z<GZ-4) { B.mode='gone'; } }
  else if(B.mode==='gone'){ flash=Math.min(1,flash+dt*1.5); }
  boy.position.y=0;
  boy.position.x=B.x; boy.position.z=B.z; blob.position.set(B.x,.03,B.z+.1); blob.visible=boy.position.y<.05||true;
  /* the doors swing, glow */
  { const w=ENTD.want?1:0; ENTD.open+=(w-ENTD.open)*Math.min(1,dt*(w?1.8:3)); rattle=Math.max(0,rattle-dt*2.2); const a=ease(Math.min(1,ENTD.open))*1.55+Math.abs(Math.sin(t*38))*.035*rattle; ENTD.L.rotation.y=a; ENTD.R.rotation.y=-a; }
  Object.values(doors).forEach(o=>{ const w=o.want?1:0; o.open+=(w-o.open)*Math.min(1,dt*(w?2.2:3)); const a=ease(Math.min(1,o.open))*1.45; o.L.rotation.y=a; o.R.rotation.y=-a;
   const g=(o.id===hot&&B.mode==='ready'?.55+Math.sin(t*3)*.15:0)+o.open*.9; o.glow.material.opacity+=(g-o.glow.material.opacity)*.15; o.ld.material.opacity=Math.min(.35,o.open*.5); });
  /* the camera runs behind him */
  const restDist=tall?30:25, restH=tall?3.6:2.4, lookY=tall?9:10;   /* low and looking up: the palace soars over the doors */
  let cz=B.z+restDist, cy=restH, cx=0, lz=GZ, ly=lookY, lx=0;
  if(B.mode==='gate'){ cz=B.z+(tall?16:12); cy=tall?3.8:3.6; cx=0; lx=0; ly=tall?5.0:4.7; lz=B.z-14; }   /* far enough back that the TASHBAR plate shows over the doors */
  let flyCam=false;
  if(B.mode==='gate'&&intro<1){ intro=Math.min(1,intro+dt/6.5); const k=1-Math.pow(1-intro,2.4);
   /* from high over the gardens, the whole palace ahead under the sky, down behind the boy at the gatehouse */
   const hx=tall?-2.5:-3.5, hy=tall?11:9.5, hz=ENT+(tall?46:38), hly=tall?10:8.6, hlz=ENT-6;   /* a low sweeping glide in along the avenue: the gatehouse grows tall against the sky */
   cx=hx*(1-k)+cx*k; cy=hy+(cy-hy)*k; cz=hz+(cz-hz)*k; lx=lx*k; ly=hly+(ly-hly)*k; lz=hlz+(lz-hlz)*k; flyCam=true; }
  if(B.mode==='enter'){ const k=ease(Math.min(1,Math.max(0,(ENT-B.z)/(ENT-REST-5)))), d0=tall?16:12, h0=tall?3.8:3.6, l0=tall?5.0:4.7; cz=B.z+d0+(tall?2:.6)*k; cy=h0+.6*k; ly=l0+(lookY-l0)*k; lz=B.z-14+(GZ-B.z+14)*k; cx=0; lx=0; }
  if(B.mode==='enter'&&B.ph==='walk'){ const k=Math.min(1,Math.max(0,(ENT-B.z)/(ENT-REST-5))), q=Math.max(0,(k-.3)/.7), up=Math.sin(q*Math.PI);   /* through the gate the camera soars up and the palace rises into view */
   cy+=up*(tall?6:4.5); cz+=up*(tall?4:3); ly+=up*(tall?2:1.5); }
  if(B.mode==='arrive'){ cz=B.z+restDist+2*((B.z-REST)/9); }
  if(B.mode==='run'||B.mode==='gone'){ const o=B.target, k=ease(Math.min(1,B.t/2.2)); cz=B.z+restDist-(restDist-6.5)*k; cy=restH-(restH-3)*k; ly=lookY-(lookY-2.4)*k; lz=B.z-14; lx=B.x*k; cx=B.x*k*.9; }
  camPos.set(cx,cy,cz); camLook.set(lx,ly,lz);
  /* on a tall screen the keypad sits at the bottom: lift the picture so the doors stand above it */
  { const vt=B.mode==='gate'?(tall?.07:.1):0; vo=snap?vt:vo+(vt-vo)*Math.min(1,dt*1.5); if(vo>.002){ cam.setViewOffset(lastW,lastH,0,vo*lastH,lastW,lastH); } else if(cam.view&&cam.view.enabled){ cam.clearViewOffset(); } }
  if(reduce||snap||flyCam){ cam.position.copy(camPos); snap=false; } else cam.position.lerp(camPos,Math.min(1,dt*3));
  cam.lookAt(camLook);
  /* little life */
  if(!reduce){ flags.forEach(m=>m.uniforms.t.value=t); orbHalo.material.opacity=.75+Math.sin(t*2.2)*.25; lamps.forEach((h,i)=>h.material.opacity=.45+Math.sin(t*2+i)*.1);
   glints.forEach(g=>{ const u=((t+g.ph)%g.per)/.7; const v=u<1?Math.sin(u*Math.PI):0; g.m.visible=v>.01; if(v>.01){ g.m.material.opacity=v; const k=g.s*(.4+v*.8); g.m.scale.set(k,k,1); g.m.material.rotation=t*.8; } });
   const P=sparks[0].geometry.attributes.position; for(let i=0;i<P.count;i++){ let y=P.array[i*3+1]+dt*.6; if(y>12) y=0; P.array[i*3+1]=y; } P.needsUpdate=true; }
  stepSparks(dt); stepCoins(dt,t,tall);
  burst=Math.max(0,burst-dt*2.4); burstS.visible=burst>.01; if(burstS.visible){ jewelPos(Math.max(0,lit-1),burstS.position); const b=.25+(1-burst)*.7; burstS.scale.set(b,b,1); burstS.material.opacity=burst; }
  sunS.visible=unlockFx>.01; if(sunS.visible){ const b=1.2+unlockFx*2.6; sunS.scale.set(b*1.6,b,1); sunS.material.opacity=unlockFx; }
  R3.render(scene,cam);
  hooks.flash&&hooks.flash(flash);
  /* the names on their doors */
  const r=canvas.getBoundingClientRect(), hide=B.mode==='run'||B.mode==='gone'||B.mode==='gate'||B.mode==='enter';
  { const el=hooks.label('@entry'); if(el){ if(tall||B.mode!=='gate'){ if(el.classList.contains('sw-door')){ el.classList.remove('sw-door'); el.style.transform=''; el.style.opacity=''; el.style.visibility=''; } }
    else { tmp.set(ENTD.lw*.5,ENTD.lh*.5,ENT-.2); tmp.project(cam); const x=r.left+(tmp.x+1)/2*r.width, y=r.top+(1-tmp.y)/2*r.height; tmp.set(ENTD.lw*.08,ENTD.lh*.5,ENT-.2); tmp.project(cam); const x2=r.left+(tmp.x+1)/2*r.width;
     const k=Math.max(.85,Math.min(1.25,(x-x2)*2.26/250)), op=B.ph==='stand'?Math.min(1,B.t/.5):0; el.classList.add('sw-door'); el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${k.toFixed(3)})`; el.style.opacity=String(op); el.style.visibility=op<.02?'hidden':''; } } }
  Object.values(doors).forEach(o=>{ const el=hooks.label(o.id); if(!el) return; if(!o.g.visible||tall){ el.style.transform=''; el.style.visibility=tall?'':'hidden'; return; }
   tmp.set(o.x,o.id==='@today'?archTop(o.id)+1.15:o.s.lh*.8,o.id==='@today'?GZ+.3:GZ-.5); tmp.project(cam);
   const x=r.left+(tmp.x+1)/2*r.width, y=r.top+(1-tmp.y)/2*r.height;
   el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${o.id==='@today'?'-100%':'-50%'})`; el.style.visibility=hide?'hidden':''; el.style.opacity=B.mode==='arrive'?String(Math.min(1,Math.max(0,(B.t-1)/.8))):String(Math.max(0,1-o.open*3)); el.classList.toggle('sw-on',o.id===hot); }); }
 if(opts.start==='wait') wait(); else arrive();
 return { layout, focus, step, cam, arrive, wait, enter, runTo, plate:setPlate, code:codeIn, press, get mode(){ return B.mode; },
  start(){ if(running) return; running=true; dirtyN=3; last=0; if(!raf) raf=requestAnimationFrame(frame); },
  stop(){ running=false; if(raf){ cancelAnimationFrame(raf); raf=0; } },
  dirty, dive(id,ms,cb){ runTo(id,cb); } }; }
