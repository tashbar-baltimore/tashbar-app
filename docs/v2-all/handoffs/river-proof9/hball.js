const {chromium}=require('playwright');const open=require('./srv.js');
(async()=>{const b=await chromium.launch();for(const [W,H] of [[1366,768],[390,844]]){const pg=await open(b,W,H,'/games/river/index.html?lv=W5&from=lesson',{touch:W<700});await pg.waitForTimeout(4000);
const r=await pg.evaluate(()=>{const R=window.__river,B=R.B,o={bad:[],byLv:{}};const parse=s=>{let m;if((m=/^(\d+) (\d+)\/(\d+)$/.exec(s)))return +m[1]+ +m[2]/+m[3];if((m=/^(\d+)\/(\d+)$/.exec(s)))return +m[1]/+m[2];return +s;};
 for(let w=0;w<=16;w++){const lv='W'+w;let L;try{L=B.level(lv);}catch(e){continue;}if(!L)continue;let plans=0,cr=0;const N=L.items.length;
  for(let t=0;t<200;t++){const got=[];for(let k=0;k<12;k++){const i=Math.floor(Math.random()*N);got.push({lv,i});}const p=R.hp(got);if(!p)continue;plans++;cr+=p.crates.length;
   if(p.n>24||p.L>12||p.crates.length<2)o.bad.push(lv+' size '+JSON.stringify(p));
   const ks=p.crates.map(c=>c.k).sort((a,b)=>a-b);
   p.crates.forEach(c=>{const v=parse(c.label);if(Math.abs(v*p.L-c.k)>1e-9||c.k<=0||c.k>p.n)o.bad.push(lv+' k '+JSON.stringify(c)+' L'+p.L);
    if(!got.some(g=>B.judge(g.lv,g.i,'').right===c.label))o.bad.push(lv+' notanswer '+c.label);});
   for(let q=1;q<ks.length;q++)if(ks[q]-ks[q-1]<2)o.bad.push(lv+' gap '+ks);}
  o.byLv[lv]=[N,plans,(cr/Math.max(1,plans)).toFixed(1)];}
 return o;});console.log(W,JSON.stringify(r.byLv),'bad',r.bad.length,r.bad.slice(0,5));await pg.close();}await b.close();})();
