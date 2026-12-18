export function walkers($r){ const $s=$r.s, {THREE,scene,picTex,slices,blobTex}=$r; $r.pose=pose;
 /* ---------- the boy: Ari, painted (dash-run-ari 10 frames) ---------- */
 const sheet=(names,n,later)=>{ const t=picTex(names,{max:4096,later}); t.repeat.set(1/n,1); t.anisotropy=1; return {t,n}; };
 const RUN=sheet(slices('dash-run-ari',2),10,true);
 const RUN_H=[148,301,293], MOV_H=[203,301,277];
 /* Ari walking, standing, opening the doors (world-ari-walk 8 frames, world-ari-stand 4, world-ari-door 4; frames 256x450, feet on the bottom) */
 const WALK=sheet(slices('world-r-ari-walk',2),8), STAND=sheet(['world-r-ari-stand'],4), PUSH=sheet(['world-r-ari-door'],4), ARI_H=[256,471,460]; $r.WALK=WALK; $r.STAND=STAND; $r.PUSH=PUSH; $r.ARI_H=ARI_H;
 const BOY_H=1.9;
 /* staff and parents: a grown-up walks instead of Ari (picture order 11: world-r-adult-walk 8 frames 256x496, world-r-adult-stand 4 frames 256x498; [w, frame h, figure h, height]) */
 const AWALK=sheet(slices('world-r-adult-walk',2),8,true), ASTAND=sheet(['world-r-adult-stand'],4,true), AW_H=[256,496,482,2.45], AS_H=[256,498,486,2.45];
 /* parents: husband and wife side by side (picture order 12: world-r-parents-walk 8 frames, world-r-parents-stand 4 frames, each 384x512, feet at 492; the 20 px under the feet are cut off) */
 const psheet=(names,n)=>{ const o=sheet(names,n,true); o.t.repeat.y=472/512; o.t.offset.y=20/512; return o; };
 const PWALK=psheet(slices('world-r-parents-walk',4),8), PSTAND=psheet(slices('world-r-parents-stand',2),4), PW_H=[384,472,452,2.45];
 const WK=()=>$r.B.role==='parent'?[PWALK,PW_H]:$r.B.role?[AWALK,AW_H]:[WALK,ARI_H], ST=()=>$r.B.role==='parent'?[PSTAND,PW_H]:$r.B.role?[ASTAND,AS_H]:[STAND,ARI_H]; $r.WK=WK; $r.ST=ST;
 const boyMat=new THREE.MeshBasicMaterial({map:RUN.t,transparent:true,alphaTest:.45,depthWrite:true,fog:false}); $r.boyMat=boyMat;
 const boy=new THREE.Mesh(new THREE.PlaneGeometry(1,1),boyMat); $r.boy=boy; boy.geometry.translate(0,.5,0); scene.add(boy);
 const blob=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.8),new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false})); $r.blob=blob; blob.rotation.x=-Math.PI/2; blob.position.y=.03; scene.add(blob);
 function pose(sh,hh,f,sx,sy){ if(boyMat.map!==sh.t){ boyMat.map=sh.t; boyMat.needsUpdate=true; } sh.t.offset.x=f/sh.n; const h=(hh[3]||BOY_H)*hh[1]/hh[2]; boy.scale.set(h*hh[0]/hh[1]*(sx||1),h*(sy||1),1); }
}
