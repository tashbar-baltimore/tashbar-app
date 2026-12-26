const fs=require('fs'); const src=fs.readFileSync(__dirname+'/V2Ladder.js','utf8'); const ctx={}; new Function('ctx', src+'\n;ctx.L=V2_LADDER; ctx.A=typeof V2_APPROVED!=="undefined"?V2_APPROVED:null; ctx.C=typeof V2_CANDIDATE!=="undefined"?V2_CANDIDATE:null;')(ctx);
const {L,A,C}=ctx; const CJ=JSON.parse(fs.readFileSync(__dirname+'/CANDIDATE.json','utf8')).lessons; const LJ=JSON.parse(fs.readFileSync(__dirname+'/LESSONS.json','utf8')).lessons;
console.log('server approved', A.length, 'candidate', C.length, 'page LESSONS', LJ.length, 'CANDIDATE.json', CJ.length);
const aIds=new Set(A.map(x=>x.id)), lIds=new Set(LJ.map(x=>x.id)); console.log('approved server vs page diff', [...aIds].filter(x=>!lIds.has(x)), [...lIds].filter(x=>!aIds.has(x)));
const cIds=new Set(C.map(x=>x.id)), jr=CJ.filter(x=>x.status==='ready').map(x=>x.id); console.log('ready in json not server', jr.filter(x=>!cIds.has(x)).slice(0,10), 'server cand not ready-json', [...cIds].filter(x=>!jr.includes(x)).slice(0,10));
const st={}; CJ.forEach(x=>st[x.id]=x);
const SK={MATH:'Math',WORDS:'Word study and spelling',GRAMMAR:'Grammar',READING:'Reading comprehension'};
function chain(S,g,AP){ const rs=S.rungs; let i=rs.findIndex(r=>r.g===g); if(i<0) return {first:null,n:0}; const first=rs[i].k; const done={}; let n=0, ids=[], stop='';
  for(let guard=0;guard<200;guard++){ const gg=rs[i].g; let hit=null; for(let j=i;j<rs.length&&rs[j].g===gg;j++){ for(const x of AP){ if(x.subject===S.key&&x.rung===rs[j].k&&!done[x.id]){hit={x,j};break;} } if(hit)break; }
    if(!hit){stop='No lesson is ready at your level yet. (at '+rs[i].k+')';break;} done[hit.x.id]=1; n++; ids.push(hit.x.id); i=hit.j+1<rs.length?hit.j+1:hit.j; if(rs[i].g!==g){stop='grade done';break;} }
  return {first,n,ids,stop}; }
const out=[]; const grades=[...new Set(L.flatMap(S=>S.rungs.map(r=>r.g)))].sort((a,b)=>a-b);
for(const g of grades) for(const S of L){ const rungs=S.rungs.filter(r=>r.g===g).map(r=>r.k); if(!rungs.length){out.push({g,s:S.key,rungs:0});continue;}
  const gat=CJ.filter(x=>x.status==='gated'&&rungs.includes('/'+x.page)&&x.subject===SK[S.key]); const apx=A.filter(x=>x.subject===S.key&&rungs.includes(x.rung)), cdx=C.filter(x=>x.subject===S.key&&rungs.includes(x.rung)); const built=apx.concat(cdx).concat(gat);
  const byS=k=>k==='ready'?cdx.length:k==='gated'?gat.length:apx.length; const games=apx.concat(cdx).filter(x=>x.game).length; const gatIds=gat.map(x=>x.id).join(' '); const noLesson=rungs.filter(k=>!built.some(x=>(x.rung||'/'+x.page)===k)).length;
  const ap=A.filter(x=>x.subject===S.key&&rungs.includes(x.rung)); const cd=C.filter(x=>x.subject===S.key&&rungs.includes(x.rung));
  const real=chain(S,g,A), test=chain(S,g,A.concat(C));
  out.push({g,s:S.key,rungs:rungs.length,built:built.length,approved:ap.length,ready:byS('ready'),gated:byS('gated'),games,apGames:ap.filter(x=>x.game).map(x=>x.game).join('/'),realN:real.n,realStop:real.stop,testN:test.n,testStop:test.stop,gatIds,noLesson,candGames:[...new Set(cdx.map(x=>x.game||'none'))].join('/'),first:real.first,apIds:ap.map(x=>x.id).join(' ')}); }
fs.writeFileSync(__dirname+'/mx.json',JSON.stringify(out,null,1));
for(const r of out) console.log([r.g,r.s,'rungs '+r.rungs,'noLesson '+r.noLesson,'built '+r.built,'appr '+r.approved,'ready '+r.ready,'gated '+r.gated,'withGame '+r.games,'realChain '+r.realN,'testChain '+r.testN,(r.testStop||'').slice(0,70),r.candGames,r.gatIds].join(' | '));
for(const S of L){ for(const r of S.rungs){ const has=A.concat(C).some(x=>x.subject===S.key&&x.rung===r.k); if(!has){ const g=CJ.find(x=>'/'+x.page===r.k.split('#')[0]); console.log('NOLESSON', S.key, 'g'+r.g, r.k, g?('page '+g.id+' '+g.status+(g.why?' '+g.why.slice(0,50):'')):'no page'); } } }
