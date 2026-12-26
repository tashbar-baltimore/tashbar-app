const fs=require('fs');const src=fs.readFileSync(__dirname+'/V2Ladder.js','utf8');const ctx={};new Function('ctx',src+';ctx.L=V2_LADDER;ctx.A=V2_APPROVED;ctx.C=V2_CANDIDATE;')(ctx);const {L,A,C}=ctx;
const CJ=JSON.parse(fs.readFileSync(__dirname+'/CANDIDATE.json','utf8')).lessons;const st={};CJ.forEach(x=>st[x.id]=x);
const hs=fs.readFileSync(__dirname+'/half.js','utf8');
const cells=[[0,'MATH'],[0,'WORDS'],[1,'MATH'],[1,'READING'],[2,'READING'],[3,'WORDS'],[4,'READING']];
for(const [g,k] of cells){const S=L.find(s=>s.key===k);const rs=S.rungs.filter(r=>r.g===g);const AP=A.concat(C);let hit=null;
 for(const r of rs){const x=AP.find(x=>x.subject===k&&x.rung===r.k);if(x){hit={x,r:r.k,idx:rs.indexOf(r)};break;}}
 if(!hit){console.log(g,k,'NONE');continue;}const x=hit.x;const page=(x.page||x.rung.slice(1).split('#')[0]);
 const hl=hs.split('\n').filter(l=>l.includes("'"+page.replace(/\.html$/,'')+"")||l.includes(page)).map(l=>l.trim()).slice(0,2);
 console.log(['G'+g,k,'firstRung '+rs[0].k,'hitIdx '+hit.idx,'id '+x.id,'game '+x.game,'json '+(st[x.id]?st[x.id].status:'?'),'appr '+A.some(a=>a.id===x.id)].join(' | '));console.log('   HALF:',hl.join(' || ').slice(0,200));}
