const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage();await pg.goto('http://localhost:8876/lab/orbital-expedition/index.review.html');await pg.waitForTimeout(800);
console.log(JSON.stringify(await pg.evaluate(()=>{const R=window.__rv,seq={drop:[],corner:[],walk:[]};const s0=window.__orbital.state();
 for(let e=0;e<300;e++){R.makePlan().forEach((j,m)=>j.forEach(x=>seq[['drop','corner','walk'][m]].push(x.practiceId)));}
 const o={};for(const k in seq){const N=R.practicePool(k).length,s=seq[k],seen=new Set();let first=-1;for(let i=0;i<s.length;i++){if(seen.has(s[i])){first=i;break;}seen.add(s[i]);}
  // repeats that are NOT within 8 picks of a cycle boundary (boundaries at N-4, 2N-4, ...)
  const last={};let inner=0;s.forEach((id,i)=>{if(id in last){const g=i-last[id];const nearB=[1,2,3].some(c=>Math.abs(i-(c*N-4))<8||Math.abs(last[id]-(c*N-4))<8);if(g<N-8&&!nearB)inner++;}last[id]=i;});
  o[k]={pool:N,firstRepeatAt:first,expected:N-4,repeatsAwayFromBoundary:inner};}return o;})));await b.close();})();
