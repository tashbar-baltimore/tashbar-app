const fs=require('fs');
function run(file,seeds){let src=fs.readFileSync(file,'utf8');let tot=0,win=0,lone=0,n4=0,front=0,idxL={};
for(const s of seeds){const w={};new Function('window',src.replace('var seed = 20261220;','var seed = '+s+';'))(w);const B=w.FLIGHTBANK;
 B.level('R1').items.forEach((_,i)=>{const it=B.item('R1',i);const rs=it.d.roofs,a=it.d.at;tot++;if(rs.length===4)n4++;
  rs.forEach(r=>{if(r[0]===a[0]&&r[1]===a[1]-1)front++;});
  // best pattern guesser: among houses that have a neighbour 1 post away, pick the left (or nearer) one of a pair, at random between pairs
  const pairs=[];for(let p=0;p<rs.length;p++)for(let q=p+1;q<rs.length;q++){if(Math.hypot(rs[p][0]-rs[q][0],rs[p][1]-rs[q][1])===1)pairs.push([rs[p],rs[q]]);}
  if(!pairs.length)return; let hit=0;pairs.forEach(([P,Q])=>{const pick=P[1]===Q[1]?(P[0]<Q[0]?P:Q):(P[1]<Q[1]?P:Q);if(pick[0]===a[0]&&pick[1]===a[1])hit++;});win+=hit/pairs.length;
  // where is the answer left-to-right among the roofs drawn
  const ord=rs.slice().sort((u,v)=>u[0]-v[0]||u[1]-v[1]);const j=ord.findIndex(r=>r[0]===a[0]&&r[1]===a[1]);idxL[j+'/'+rs.length]=(idxL[j+'/'+rs.length]||0)+1;});}
return {turns:tot,fourRoofs:n4,front,bestPatternRight:(100*win/tot).toFixed(1)+'%',answerRankLeftToRight:idxL};}
const seeds=[20261220];console.log(run(process.argv[2],seeds));for(let i=1;i<200;i++)seeds.push(i*7919);console.log(run(process.argv[2],seeds));
