export function garden($r){ const $s=$r.s, {THREE,lite,scene,dirty,loadImg,picTex,slices,canvasTex,glowTex,blobTex,GOLD}=$r; $r.topiary=topiary; $r.prop=prop; $r.strip=strip; $r.glint=glint; $r.lamp=lamp;
 /* ---------- sky and the painted valley (ycw-k-sky, ycw-k-far, ycw-k-mid) ---------- */
 /* HoS 2026-12-20: "the marble floor ... much duller than the first one ... Can the whole marble floor be glossy like the other one?"
    The avenue, the plaza and the wing walks are polished marble: they mirror the palace, the trees and the sky, more strongly toward the far floor, as real marble does. */
 const MIR={on:true,n:0,meshes:[],rt:null,cam:new THREE.PerspectiveCamera(),tm:{value:new THREE.Matrix4()},tex:{value:null},sz:new THREE.Vector2(),p:new THREE.Vector3(),q:new THREE.Vector3(),u:new THREE.Vector3(),m:new THREE.Matrix4()};
 if(MIR.on){ MIR.rt=new THREE.WebGLRenderTarget(512,512); MIR.rt.texture.colorSpace=THREE.LinearSRGBColorSpace; MIR.tex.value=MIR.rt.texture; }
 const POLISH=map=>{ const m=new THREE.MeshStandardMaterial({map,color:0xE6DED2,roughness:.2,envMapIntensity:.55});
  if(MIR.on) m.onBeforeCompile=sh=>{ sh.uniforms.rTM=MIR.tm; sh.uniforms.tR=MIR.tex;
   sh.vertexShader='uniform mat4 rTM;\nvarying vec4 vRUv;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvRUv=rTM*modelMatrix*vec4(transformed,1.0);');
   sh.fragmentShader='uniform sampler2D tR;\nvarying vec4 vRUv;\n'+sh.fragmentShader.replace('#include <tonemapping_fragment>','{ float fr=pow(1.0-clamp(dot(normalize(-vViewPosition),normal),0.0,1.0),2.0); gl_FragColor.rgb=mix(gl_FragColor.rgb,texture2DProj(tR,vRUv).rgb,.42+.4*fr); }\n#include <tonemapping_fragment>'); };
  return m; }; $r.POLISH=POLISH; $r.mirrorAdd=m=>{ if(MIR.on) MIR.meshes.push(m); };
 /* each frame, before the picture is drawn: the scene seen from under the floor (a camera mirrored in it), at half size, which the marble then shows */
 $r.mirror=cam=>{ if(!MIR.on||!MIR.meshes.length) return; if(lite&&(MIR.n++%3)) return;   /* lite Chromebooks and phones: a smaller mirror, redrawn every third frame */ const R3=$r.R3, Y=.015, dv=lite?3:2;
  R3.getDrawingBufferSize(MIR.sz); const w=Math.max(64,MIR.sz.x/dv|0), h=Math.max(64,MIR.sz.y/dv|0); if(MIR.rt.width!==w||MIR.rt.height!==h) MIR.rt.setSize(w,h);
  cam.updateMatrixWorld(); MIR.m.extractRotation(cam.matrixWorld); const c=MIR.p.setFromMatrixPosition(cam.matrixWorld), mc=MIR.cam;
  mc.position.set(c.x,2*Y-c.y,c.z); MIR.q.set(0,0,-1).applyMatrix4(MIR.m).add(c); MIR.q.y=2*Y-MIR.q.y; MIR.u.set(0,1,0).applyMatrix4(MIR.m); MIR.u.y=-MIR.u.y;
  mc.up.copy(MIR.u); mc.lookAt(MIR.q); mc.near=cam.near; mc.far=cam.far; mc.updateMatrixWorld(); mc.projectionMatrix.copy(cam.projectionMatrix); mc.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
  MIR.tm.value.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1).multiply(mc.projectionMatrix).multiply(mc.matrixWorldInverse);
  MIR.meshes.forEach(m=>m.visible=false); const was=R3.getRenderTarget(), sa=R3.shadowMap.autoUpdate; R3.shadowMap.autoUpdate=false; R3.setRenderTarget(MIR.rt); R3.render(scene,mc); R3.setRenderTarget(was); R3.shadowMap.autoUpdate=sa; MIR.meshes.forEach(m=>m.visible=true); };
 const GZ=-18; $r.GZ=GZ;                                   /* the gate's front */
 { const t=picTex(slices('world-r2-skyline',4),{max:4096,fill:'#63B5F8'}); t.wrapS=THREE.RepeatWrapping; t.repeat.set(2,1);   /* the royal city on its hills under snowy mountains, all round */
   const m=new THREE.Mesh(new THREE.CylinderGeometry(300,300,236,64,1,true),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false,toneMapped:false})); m.position.y=62; m.renderOrder=-2; scene.add(m);
   const top=new THREE.Mesh(new THREE.CircleGeometry(300,64),new THREE.MeshBasicMaterial({color:0x3F86E6,side:THREE.DoubleSide,fog:false,depthWrite:false,toneMapped:false})); top.rotation.x=Math.PI/2; top.position.y=179.5; top.renderOrder=-2; scene.add(top); }
 /* ground: lawns to the horizon */
 const lawnT=picTex(['world-r-lawn-royal'],{max:1024,fill:'#3F8A1E'}); lawnT.wrapS=lawnT.wrapT=THREE.RepeatWrapping; lawnT.repeat.set(24,24);   /* Lane 2 (audit 8; picture order 13, item 1): the royal lawn, mown stripes about 6 m wide */
 const ground=new THREE.Mesh(new THREE.CircleGeometry(296,72),new THREE.MeshStandardMaterial({map:lawnT,roughness:.95,color:0x7FA06E,envMapIntensity:.6}));   /* a deeper, richer green than the picture's lime */
 ground.rotation.x=-Math.PI/2; ground.position.set(0,-.02,0); ground.receiveShadow=true; scene.add(ground);
 /* the avenue: cream marble tiles with gold inlay, then the plaza before the gate */
 const ROAD_W=7, ROAD_L=84; $r.ROAD_W=ROAD_W;
 const pathT=picTex(['world-r-avenue'],{max:1024,fill:'#F2EADB'}); pathT.wrapT=THREE.RepeatWrapping; pathT.repeat.set(1,ROAD_L/ROAD_W);
 const road=new THREE.Mesh(new THREE.PlaneGeometry(ROAD_W,ROAD_L),POLISH(pathT));
 road.rotation.x=-Math.PI/2; road.position.set(0,.01,GZ+12+ROAD_L/2); road.receiveShadow=true; scene.add(road); $r.mirrorAdd(road);
 const PLZ_W=34, PLZ_D=12;
 const plazaPic=(()=>{ const c=document.createElement('canvas'); c.width=4; c.height=4; const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; c.getContext('2d').fillStyle='#F4EEE4'; c.getContext('2d').fillRect(0,0,4,4);
  Promise.all(slices('world-r-plaza',2).map(loadImg)).then(ims=>{ if(ims.some(i=>!i)) return; const h=ims[0].naturalHeight, w=ims[0].naturalWidth*2, W=Math.round(h*PLZ_W/PLZ_D), side=(W-w)/2;
   c.width=W; c.height=h; const x=c.getContext('2d'); x.drawImage(ims[0],side,0); x.drawImage(ims[1],side+ims[0].naturalWidth,0);
   x.save(); x.translate(side,0); x.scale(-1,1); x.drawImage(c,side,0,side,h,0,0,side,h); x.restore();
   x.save(); x.translate(W-side,0); x.scale(-1,1); x.drawImage(c,W-2*side,0,side,h,-side,0,side,h); x.restore(); t.dispose(); t.needsUpdate=true; dirty(); }); return t; })();
 const plaza=new THREE.Mesh(new THREE.PlaneGeometry(PLZ_W,PLZ_D),POLISH(plazaPic));
 plaza.rotation.x=-Math.PI/2; plaza.position.set(0,.02,GZ+PLZ_D/2); plaza.receiveShadow=true; scene.add(plaza); $r.mirrorAdd(plaza);
 /* low gold-trimmed curbs along the avenue */
 [-1,1].forEach(s=>{ const c=new THREE.Mesh(new THREE.BoxGeometry(.28,.22,ROAD_L-0.2),GOLD); c.position.set(s*(ROAD_W/2+.14),.11,GZ+12+ROAD_L/2); scene.add(c); });
 /* ---------- the avenue's furniture: balustrades, cypresses, columns, flowers ---------- */
 const FROM=GZ+13, TO=GZ+12+ROAD_L-2, SIDE=ROAD_W/2+1.1;
 const WX=36, WZ=GZ+8; $r.WX=WX; $r.WZ=WZ;   /* the two wings stand at x = +-WX, their doors at z = WZ: a walkway runs to each from the plaza */
 function cypress(x,z,h,potted){ return prop('world-cypress',x,0,z,h+1.2); }
 /* topiaries by the path: clipped cones and balls in marble pots with gold rims (a royal garden) */
 function topiary(x,z,kind){ prop('world-topiary-cone',x,0,z,2.7); }
 /* painted garden pieces (world-*): pictures that stand up and face us */
 const RP={'world-cypress':'world-r-cypress','world-topiary-cone':'world-r-topiary-cone','world-topiary-ball':'world-r-topiary-cone','world-fountain':'world-r2-fountain','world-column':'world-r2-column','world-flowerbed':['world-r-flowerbed',3],'world-hedge':['world-r-hedge',3],'world-balustrade':['world-r-balustrade',2]};
 const propT={}; const propTex=n=>{ const r=RP[n]||n; return propT[n]||(propT[n]=picTex(Array.isArray(r)?slices(r[0],r[1]):[r],{max:4096})); };
 const ASP={'world-cypress':.176,'world-topiary-cone':.42,'world-topiary-ball':.42,'world-fountain':1.002,'world-column':.2073};
 const propG=new THREE.PlaneGeometry(1,1).translate(0,.5,0), shadowG=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2), shadowM=new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false,opacity:.8});
 const faces=[]; $r.faces=faces;   /* painted pieces on the lawns turn to face you as you walk (HoS 2026-12-14: no awkward one-sided pictures) */
 const PROPS=[]; $r.PROPS=PROPS;   /* garden pieces: on phones, the ones between the camera and the door he faces step aside */
 function prop(n,x,y,z,h,parent){ /* a painted piece standing upright (it does not tip with the camera), with a soft shadow at its foot */
  const m=new THREE.Mesh(propG,new THREE.MeshBasicMaterial({map:propTex(n),transparent:true,alphaTest:.35,toneMapped:false})); m.scale.set(h*ASP[n],h,1); m.position.set(x,y,z); (parent||scene).add(m); if(!parent) faces.push(m);
  const w=h*ASP[n]; const sh=new THREE.Mesh(shadowG,shadowM); sh.scale.set(w*1.25,1,Math.min(1.6,w*.55)); sh.position.set(x+w*.12,y+.025,z+.05); (parent||scene).add(sh); PROPS.push({m,sh,hw:w/2}); return m; }
 function strip(n,x0,x1,y,z,asp,parent){ const w=Math.abs(x1-x0), h=w/asp; const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:propTex(n),transparent:true,alphaTest:.35,toneMapped:false})); m.position.set((x0+x1)/2,y+h/2,z); (parent||scene).add(m); PROPS.push({m,hw:w/2}); return m; }
 { const L=4.4, h=L/4.938; for(let z=FROM+L/2; z<TO; z+=L) [-1,1].forEach(k=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(L,h),new THREE.MeshBasicMaterial({map:propTex('world-balustrade'),transparent:true,alphaTest:.35,toneMapped:false,side:THREE.DoubleSide})); m.position.set(k*SIDE,h/2,z); m.rotation.y=-k*Math.PI/2; scene.add(m); }); }
 const lamps=[], glints=[]; $r.lamps=lamps; $r.glints=glints;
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
}

export function gardenLight($r){ const $s=$r.s, {THREE,lite,scene,glowTex,GZ}=$r;
 const sparks=[]; $r.sparks=sparks;
 { const n=lite?60:140, g=new THREE.BufferGeometry(), p=new Float32Array(n*3); for(let i=0;i<n;i++){ p[i*3]=(Math.random()-.5)*30; p[i*3+1]=Math.random()*12; p[i*3+2]=GZ+Math.random()*24; } g.setAttribute('position',new THREE.BufferAttribute(p,3));
   const m=new THREE.Points(g,new THREE.PointsMaterial({map:glowTex,size:.35,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xFFE7A0})); sparks.push(m); }
 /* ---------- light ---------- */
 scene.add(new THREE.HemisphereLight(0xEAF4FF,0xA88C5C,1.05));
 const sunL=new THREE.DirectionalLight(0xFFF1D6,2.3); sunL.position.set(-24,34,22); sunL.target.position.set(0,0,GZ+8); scene.add(sunL); scene.add(sunL.target);
 if(!lite){ sunL.castShadow=true; sunL.shadow.mapSize.set(2048,2048); const sc=sunL.shadow.camera; sc.left=-34; sc.right=34; sc.top=34; sc.bottom=-34; sc.near=1; sc.far=120; sunL.shadow.bias=-.0004; sunL.shadow.normalBias=.03; }
}
