export function wings($r){ const $s=$r.s, {THREE,scene,picTex,slices,canvasTex,glowTex,GOLD,WX,WZ,topiary,lamp,goldG}=$r; $r.doorSet=doorSet;
 /* the two wings at the sides of the plaza (HoS 2026-12-14: "headquarters to the right, and clubhouse to the left"): staff and parents walk up
    the avenue like the boys, then turn to their wing; its painted door zooms them in (px of the 2048-wide pictures: door centre x, top, bottom; picture height) */
 function doorLeaves(w,c){ const r=w.rig; if(!r) return; const s=c.width/2048, x0=(w.door[0]-w.dw/2)*s, y0=w.door[1]*s, hw=w.dw/2*s, hh=(w.door[2]-w.door[1])*s;
  r.leaves.forEach(L=>{ const k=document.createElement('canvas'); k.width=Math.max(8,Math.round(hw)); k.height=Math.max(8,Math.round(hh)); k.getContext('2d').drawImage(c,L.sd<0?x0:x0+hw,y0,hw,hh,0,0,k.width,k.height);
   const t=new THREE.CanvasTexture(k); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; L.m.material.map=t; L.m.material.needsUpdate=true; }); r.ready=true; }
 function doorSet(w,o){ const r=w.rig; if(!r||!r.ready) return; o=Math.max(0,Math.min(1,o)); if(r.open===o&&o===0&&!r.inside.visible) return; r.open=o; const on=o>0;
  r.inside.visible=on; r.inside.material.opacity=Math.min(1,o*4); r.spill.visible=on; r.spill.material.opacity=on?Math.min(.5,o*.7):0;
  r.leaves.forEach(L=>{ L.m.visible=on; L.m.material.opacity=on?1:0; const a=o*1.42; L.piv.rotation.y=L.sd*a; const sh=.62+.38*Math.cos(a*.8); L.m.material.color.setRGB(sh,sh*.96,sh*.9); }); }   /* the leaves swing out on their hinges, like real palace doors */
 const WING={staff:{pic:'world-r2-hq',side:1,H:1554,door:[1028,1170,1456],dw:254,name:'HEADQUARTERS',sign:1062},parent:{pic:'world-r2-clubhouse',side:-1,H:1495,door:[1025,1170,1394],dw:212,name:'PARENT CLUBHOUSE',sign:1050}}, BW=26; $r.WING=WING; $r.BW=BW;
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
}
