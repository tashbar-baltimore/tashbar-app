const fs=require('fs'); const src=fs.readFileSync(__dirname+'/V2Ladder.js','utf8'); const ctx={}; new Function('ctx', src+'\n;ctx.L=V2_LADDER; ctx.A=V2_APPROVED; ctx.C=V2_CANDIDATE;')(ctx);
const {L,A,C}=ctx; const CJ=JSON.parse(fs.readFileSync(__dirname+'/CANDIDATE.json','utf8')).lessons; const byId={}; CJ.forEach(x=>byId[x.id]=x);
const out=[]; for(const g of [5,6,7,8]) for(const S of L){ const rs=S.rungs; let i=rs.findIndex(r=>r.g===g); if(i<0) continue; const done={}; const seq=[];
  for(let n=0;n<5;n++){ let hit=null; for(let j=i;j<rs.length&&rs[j].g===g;j++){ for(const x of A.concat(C)){ if(x.subject===S.key&&x.rung===rs[j].k&&!done[x.id]){hit={x,j};break;} } if(hit)break; } if(!hit)break; done[hit.x.id]=1; seq.push(hit.x); i=hit.j+1; if(i>=rs.length||rs[i].g!==g)break; }
  seq.forEach((x,k)=>{ const c=byId[x.id]||{}; out.push({g,s:S.key,n:k+1,id:x.id,page:c.page||x.rung,skill:c.rung,game:x.game,title:x.title}); }); }
fs.writeFileSync(__dirname+'/b2.json',JSON.stringify(out,null,1)); out.forEach(r=>console.log(r.g,r.s,r.n,r.id,r.skill,r.game));
