// REV-G-ORBITAL-6 data check on the exact page logic (review copy only exposes the closure's functions)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
await pg.goto('http://localhost:8876/lab/orbital-expedition/index.review.html');await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{const R=window.__rv,out={pools:{},bad:[],slips:{},canon:{},bias:{},dock:{},decks:{}};
 const inb=p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isInteger(v)&&v>=0&&v<=10),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 for(const kind of ['drop','corner','walk']){const pool=R.practicePool(kind);const keys=new Set(pool.map(o=>o.practiceId));
  out.pools[kind]={n:pool.length,unique:keys.size,variants:pool.filter(o=>o.source==='orbital-equivalent').length,bank:pool.filter(o=>o.source==='flight-bank').length};
  out.canon[kind]=pool.filter(o=>o.source==='flight-bank').map(o=>o.lv+'#'+o.i).join(' ');
  for(const o of pool){const d=o.d;let mine;
   if(o.source==='orbital-equivalent'&&(o.i!==null||o.item!==undefined&&o.item!==null))out.bad.push('variant with an index '+o.practiceId);
   if(o.source==='flight-bank'&&!(Number.isInteger(o.i)&&R.B.item(o.lv,o.i).kind===kind))out.bad.push('bank item not real '+o.practiceId);
   if(kind==='drop')mine=d.at;
   if(kind==='corner'){if(d.lit.length!==3)out.bad.push('lit not 3 '+o.practiceId);const xs=d.lit.map(p=>p[0]),ys=d.lit.map(p=>p[1]);const once=a=>a.find(v=>a.filter(w=>w===v).length===1);mine=[once(xs),once(ys)];
    const all=d.lit.concat([mine]),X=[...new Set(all.map(p=>p[0]))],Y=[...new Set(all.map(p=>p[1]))];if(X.length!==2||Y.length!==2||new Set(all.map(p=>p+'')).size!==4)out.bad.push('not a rectangle '+o.practiceId);d.lit.forEach(p=>{if(!inb(p))out.bad.push('lit out '+o.practiceId)});}
   if(kind==='walk'){const ax=d.at[0]-d.from[0],up=d.at[1]-d.from[1];mine=[d.from[0]+ax,d.from[1]+up];if(ax<1||up<1||ax===up)out.bad.push('walk offsets '+ax+','+up+' '+o.practiceId);if(!inb(d.from))out.bad.push('from out '+o.practiceId);}
   if(!inb(mine)||!eq(mine,d.at))out.bad.push('answer mismatch '+o.practiceId+' mine '+mine);
   let okN=0;for(let x=0;x<=10;x++)for(let y=0;y<=10;y++){const v=R.practiceVerdict(o,[x,y]);if(v.ok){okN++;if(!eq([x,y],mine))out.bad.push('wrong point accepted '+o.practiceId+' '+[x,y]);}else{out.slips[kind+':'+v.slip]=(out.slips[kind+':'+v.slip]||0)+1;}}
   if(okN!==1)out.bad.push('accepted '+okN+' points '+o.practiceId);
   if(o.source==='orbital-equivalent'){const sw=kind==='walk'?[d.from[0]+(d.at[1]-d.from[1]),d.from[1]+(d.at[0]-d.from[0])]:[d.at[1],d.at[0]];if(!eq(sw,d.at)&&R.practiceVerdict(o,sw).slip!=='swap')out.bad.push('swap not named '+o.practiceId);}
  }}
 // cargo crate layouts: every walk item, 40 samples each
 const pool=R.practicePool('walk');const h={center:0,maxx:0,maxy:0,maxsum:0,minsum:0,edge:0,first:0},n0={n:0};const lay=[];
 for(const o of pool)for(let s=0;s<40;s++){const a=o.d.at,p=o.d.from,sw=[p[0]+a[1]-p[1],p[1]+a[0]-p[0]];const T=R.crateTrio(a,p,sw);n0.n++;
  if(T.length!==3||new Set(T.map(q=>q+'')).size!==3||!T.every(inb)||T.some(q=>eq(q,p))||T.filter(q=>eq(q,a)).length!==1)out.bad.push('crate layout '+o.practiceId+' '+JSON.stringify(T));
  const S=T.slice().sort(()=>Math.random()-.5),pick=f=>{const m=S.map(f),best=Math.max(...m);return S.filter((_,i)=>m[i]===best);},hit=(nm,c)=>{if(c.length===1&&eq(c[0],a))h[nm]++;else if(c.length>1&&c.some(q=>eq(q,a)))h[nm]+=1/c.length;};
  const adj=(u,v)=>Math.max(Math.abs(u[0]-v[0]),Math.abs(u[1]-v[1]))<=2;hit('center',S.filter(q=>S.every(z=>z===q||adj(q,z))).length===1?S.filter(q=>S.every(z=>z===q||adj(q,z))):S);
  hit('maxx',pick(q=>q[0]));hit('maxy',pick(q=>q[1]));hit('maxsum',pick(q=>q[0]+q[1]));hit('minsum',pick(q=>-q[0]-q[1]));hit('edge',pick(q=>-Math.min(q[0],q[1],10-q[0],10-q[1])));}
 for(const k in h)out.bias[k]=+(h[k]/n0.n).toFixed(3);out.bias.samples=n0.n;
 // receiving docks
 const dh={center:0,maxx:0,maxy:0,maxsum:0,edge:0},dn={n:0};
 for(let s=0;s<20000;s++){const o=pool[s%pool.length],p=o.d.from,a=o.d.at;const D=R.makeReceivingDocks(q=>!eq(q,p)&&!eq(q,a));const want=D[0];dn.n++;
  if(D.length!==3||new Set(D.map(q=>q+'')).size!==3||!D.every(inb)||D.some(q=>eq(q,p)||eq(q,a)))out.bad.push('dock layout '+JSON.stringify(D));
  const S=D.slice().sort(()=>Math.random()-.5),hit=(nm,f)=>{const m=S.map(f),best=Math.max(...m),c=S.filter((_,i)=>m[i]===best);if(c.some(q=>eq(q,want)))dh[nm]+=1/c.length;};
  const adj=(u,v)=>Math.max(Math.abs(u[0]-v[0]),Math.abs(u[1]-v[1]))<=2;const cen=S.filter(q=>S.every(z=>z===q||adj(q,z)));if(cen.length===1){if(eq(cen[0],want))dh.center++;}else dh.center+=cen.some(q=>eq(q,want))?1/cen.length:0;
  hit('maxx',q=>q[0]);hit('maxy',q=>q[1]);hit('maxsum',q=>q[0]+q[1]);hit('edge',q=>-Math.min(q[0],q[1],10-q[0],10-q[1]));}
 for(const k in dh)out.dock[k]=+(dh[k]/dn.n).toFixed(3);
 // decks over 300 Play again (fresh page state: pools are cached, decks start empty here)
 const seq={drop:[],corner:[],walk:[]};let dupIn=0;for(let e=0;e<300;e++){const P=R.makePlan();P.forEach((jobs,m)=>{const kind=['drop','corner','walk'][m];if(new Set(jobs.map(j=>j.practiceId)).size!==jobs.length)dupIn++;jobs.forEach(j=>seq[kind].push(j.practiceId));});}
 for(const k in seq){const N=R.practicePool(k).length,s=seq[k],last={};let minGap=1e9;s.forEach((id,i)=>{if(id in last)minGap=Math.min(minGap,i-last[id]);last[id]=i;});out.decks[k]={picks:s.length,pool:N,firstNdistinct:new Set(s.slice(0,N)).size===Math.min(N,s.length),minRepeatGap:minGap};}
 out.decks.dupWithinExpedition=dupIn;return out;});
console.log(JSON.stringify(r.pools),'\nPROBLEMS',r.bad.length,'\n'+r.bad.slice(0,12).join('\n'));console.log('slips',JSON.stringify(r.slips));console.log('bank items in pools',JSON.stringify(r.canon));
console.log('cargo crate looks rules (chance 0.333)',JSON.stringify(r.bias));console.log('dock looks rules (chance 0.333)',JSON.stringify(r.dock));console.log('decks',JSON.stringify(r.decks));console.log('errs',errs);await b.close();})();
