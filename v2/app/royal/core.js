export function core($r){ const $s=$r.s, {THREE,canvas,opts}=$r; $r.picTex=picTex; $r.canvasTex=canvasTex;
 const TAU=Math.PI*2, reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches), small=Math.min(innerWidth,innerHeight)<600||innerWidth<700, lite=small||(navigator.hardwareConcurrency||4)<=4; $r.TAU=TAU; $r.reduce=reduce; $r.lite=lite;
 const PICS=opts.pics||'/pics/';
 const R3=new THREE.WebGLRenderer({canvas,antialias:!lite,powerPreference:'high-performance'}); $r.R3=R3;
 R3.setPixelRatio(Math.min(window.devicePixelRatio||1,lite?1:1.5)); R3.outputColorSpace=THREE.SRGBColorSpace; R3.toneMapping=THREE.ACESFilmicToneMapping; R3.toneMappingExposure=1.16;
 if(!lite){ R3.shadowMap.enabled=true; R3.shadowMap.type=THREE.PCFSoftShadowMap; }
 const scene=new THREE.Scene(); $r.scene=scene; scene.background=new THREE.Color(0x63B5F8); scene.fog=new THREE.Fog(0xA7C59A,110,300);
 const cam=new THREE.PerspectiveCamera(42,1,0.1,700); $r.cam=cam;
 const dirty=()=>{ $s.dirtyN=Math.max($s.dirtyN,3); }; $r.dirty=dirty;
 /* ---------- pictures ---------- */
 const loadImg=src=>new Promise(res=>{ const im=new Image(); im.decoding='async'; im.onload=()=>res(im); im.onerror=()=>res(null); im.src=PICS+src+'.webp'; }); $r.loadImg=loadImg;
 const LATER=[], SCENE=[]; let laterGo=false, sceneGo=false; const flushScene=()=>{ if(sceneGo) return; sceneGo=true; SCENE.splice(0).forEach(f=>f()); }; const flushLater=()=>{ flushScene(); if(laterGo) return; laterGo=true; LATER.splice(0).forEach(f=>f()); }; $r.flushLater=flushLater; requestAnimationFrame(()=>setTimeout(flushScene,2500));   /* SCENE: the palace and garden behind the sign-in painting, soon after the first screen; LATER: rooms and the rest, once he types */   /* pictures not needed for the first screen load once he is on the road (fast on Chromebooks) */
 setTimeout(flushLater,12000);
 function picTex(names,opts){ opts=opts||{}; const c=document.createElement('canvas'); c.width=c.height=4; if(opts.fill){ const x0=c.getContext('2d'); x0.fillStyle=opts.fill; x0.fillRect(0,0,4,4); } const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4;
  const go=()=>Promise.all(names.map(loadImg)).then(ims=>{ if(ims.some(i=>!i)) return; const w=ims.reduce((a,i)=>a+i.naturalWidth,0), h=ims[0].naturalHeight, k0=opts.crop?opts.crop[0]:0, k1=opts.crop?opts.crop[1]:1, s=Math.min(1,(opts.max||4096)/(w*(k1-k0)));
   c.width=Math.round(w*s*(k1-k0)); c.height=Math.round(h*s); const x=c.getContext('2d'); let at=-k0*w*s; ims.forEach(i=>{ const iw=i.naturalWidth*s; x.drawImage(i,at,0,iw,c.height); at+=iw; });
   if(opts.draw) opts.draw(x,c); t.dispose(); t.needsUpdate=true; if(opts.onload) opts.onload(c); dirty(); });
  if(opts.later&&!laterGo) LATER.push(go); else if(opts.later===undefined&&names.some(n=>BEHIND.test(n))&&!sceneGo) SCENE.push(go); else go(); return t; }
 /* the palace, lawns and garden sit behind the sign-in painting, so they load after the first screen (speed goal: under 3 MB before he sees it) */
 const BEHIND=/^world-(r3-gate|r2-gate|r2-fountain|r2-column|r-topiary|r-cypress|r-flowerbed|r-hedge|r-balustrade|r-plaza|r-avenue|lawn|r-lawn|r2-skyline|r-door)/;
 const slices=(b,n)=>Array.from({length:n},(_,i)=>b+'-'+(i+1)); $r.slices=slices;
 function canvasTex(w,h,draw,rep){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),c); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; if(rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rep[0],rep[1]); } return t; }
 const glowTex=canvasTex(128,128,(x)=>{ const g=x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(255,250,225,1)'); g.addColorStop(.35,'rgba(255,226,140,.55)'); g.addColorStop(1,'rgba(255,210,120,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); }); $r.glowTex=glowTex;
 const blobTex=canvasTex(128,128,(x)=>{ const g=x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(40,30,20,.55)'); g.addColorStop(1,'rgba(40,30,20,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); }); $r.blobTex=blobTex;
 /* ---------- materials ---------- */
 { const pm=new THREE.PMREMGenerator(R3), es=new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;void main(){float h=v.y;vec3 c=h>0.?mix(vec3(1.,.93,.80),vec3(.95,.97,1.),h):mix(vec3(1.,.86,.55),vec3(.55,.40,.20),clamp(-h*2.,0.,1.));gl_FragColor=vec4(c,1.);}'})));
  scene.environment=pm.fromScene(es,.03).texture; pm.dispose(); }
 const GOLD=new THREE.MeshStandardMaterial({color:0xF2C45A,metalness:1,roughness:.28,envMapIntensity:1.3}); $r.GOLD=GOLD;
 const marbleTex=canvasTex(512,512,(x)=>{ x.fillStyle='#FBF6EC'; x.fillRect(0,0,512,512); for(let i=0;i<34;i++){ x.strokeStyle=`rgba(${150+Math.random()*40|0},${140+Math.random()*30|0},${130},${.06+Math.random()*.12})`; x.lineWidth=.6+Math.random()*1.8; x.beginPath(); let px=Math.random()*512, py=Math.random()*512; x.moveTo(px,py); for(let k=0;k<7;k++){ px+=(Math.random()-.3)*120; py+=(Math.random()-.5)*90; x.lineTo(px,py); } x.stroke(); } },[1,1]);
 const MARBLE=new THREE.MeshStandardMaterial({map:marbleTex,roughness:.38,metalness:0,envMapIntensity:.7}); $r.MARBLE=MARBLE;
 const WARM=new THREE.MeshStandardMaterial({color:0xF3E6CF,roughness:.6});
 const LEAF=new THREE.MeshStandardMaterial({color:0x2E7D4F,roughness:.75});
 const LEAF2=new THREE.MeshStandardMaterial({color:0x3E9A5C,roughness:.75});
}
