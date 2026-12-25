// independent crate check: exact rationals with BigInt, own parser
const {chromium}=require('playwright');const open=require('./srv.js');
const g=(a,b)=>b?g(b,a%b):(a<0n?-a:a);
function Q(n,d){if(d<0n){n=-n;d=-d;}const k=g(n,d)||1n;return [n/k,d/k];}
function parse(s){s=String(s).trim().replace(/\u2212/g,'-');let m,neg=1n;
 if((m=/^(-?\d+) - (-?\d+)$/.exec(s)))return Q(BigInt(m[1])-BigInt(m[2]),1n);
 if(s[0]==='-'){neg=-1n;s=s.slice(1);}
 if((m=/^(\d+)%$/.exec(s)))return Q(neg*BigInt(m[1]),100n);
 if((m=/^(\d+)\.(\d+)$/.exec(s)))return Q(neg*BigInt(m[1]+m[2]),10n**BigInt(m[2].length));
 if((m=/^(\d+) (\d+)\/(\d+)$/.exec(s))){const w=BigInt(m[1]),n=BigInt(m[2]),d=BigInt(m[3]);if(n>=d)return 'BADMIX';return Q(neg*(w*d+n),d);}
 if((m=/^(\d+)\/(\d+)$/.exec(s)))return Q(neg*BigInt(m[1]),BigInt(m[2]));
 if((m=/^(\d+)$/.exec(s)))return Q(neg*BigInt(m[1]),1n);
 return null;}
const eq=(a,b)=>a&&b&&typeof a!=='string'&&typeof b!=='string'&&a[0]===b[0]&&a[1]===b[1];
(async()=>{const b=await chromium.launch();const pg=await open(b,1366,768,'/games/river/index.html?lv=W9&from=lesson',{});await pg.waitForTimeout(5000);
const raw=await pg.evaluate(()=>{const R=window.__river,B=R.B,out=[];for(let w=0;w<=16;w++){const lv='W'+w;let L;try{L=B.level(lv);}catch(e){continue;}if(!L)continue;
 L.items.forEach((x,i)=>{for(let k=0;k<12;k++){const e=R.er(lv,i);out.push({lv,i,q:x.q||x.say||'',e:e&&e.map(p=>({right:p.right,good:p.good,bad:p.bad,badOf:p.badOf,slip:!!p.slip,t:p.t}))});}});}return out;});
const items=new Set(),withPlan=new Set(),two=new Set(),bad=[],unp=new Set(),forms={},seen=new Set(),pairs=new Set();
for(const r of raw){items.add(r.lv+'#'+r.i);if(!r.e)continue;withPlan.add(r.lv+'#'+r.i);if(r.e.length>1)two.add(r.lv+'#'+r.i);
 const labels=[];
 r.e.forEach((p,j)=>{const R=parse(p.right),G=parse(p.good),Bd=parse(p.bad),O=p.badOf!=null?parse(p.badOf):undefined;
  for(const [n,v] of [['right',R],['good',G],['bad',Bd],['badOf',O]])if(v===null||v==='BADMIX')unp.add(n+':'+(n==='right'?p.right:n==='good'?p.good:n==='bad'?p.bad:p.badOf)+(v==='BADMIX'?' (mixed with top >= bottom)':''));
  const tag=r.lv+'#'+r.i+' row'+(j+1)+' '+p.right+' good '+p.good+' bad '+p.bad+' badOf '+p.badOf;
  if(!eq(G,R))bad.push('GOOD NOT EQUAL '+tag);
  if(eq(Bd,R))bad.push('BAD EQUALS RIGHT '+tag);
  if(O!==undefined&&!eq(Bd,O))bad.push('MISS LINE FALSE ("'+p.bad+' is '+p.badOf+'") '+tag);
  if(p.good===p.right)bad.push('GOOD IS THE SAME TEXT AS THE ROPE '+tag);
  if(/-/.test(p.good+p.bad))bad.push('HYPHEN MINUS '+tag);
  labels.push(p.good,p.bad);forms[p.t]=(forms[p.t]||0)+1;
  const ky=r.lv+'#'+r.i+'|'+p.right+'|'+p.good+'|'+p.bad;if(!seen.has(ky)){seen.add(ky);pairs.add(p.t+': '+p.right+' -> '+p.good+' / '+p.bad+(p.slip?' (slip)':' (from '+p.badOf+')'));}});
 if(new Set(labels).size!==labels.length)bad.push('REPEATED CRATE '+r.lv+'#'+r.i+' '+labels.join(','));}
console.log('items',items.size,'with a cargo plan',withPlan.size,'two rows possible',two.size,'plans checked',raw.filter(r=>r.e).length,'rows checked',raw.reduce((a,r)=>a+(r.e?r.e.length:0),0));
console.log('forms',JSON.stringify(forms));console.log('PROBLEMS',bad.length);console.log([...new Set(bad)].slice(0,20).join('\n'));console.log('UNPARSED',[...unp].slice(0,20).join(' | '));
const P=[...pairs];const byT={};P.forEach(x=>{const t=x.split(':')[0];(byT[t]=byT[t]||[]).push(x);});for(const t in byT)console.log(t,byT[t].length,'\n  '+byT[t].filter((_,k)=>k%Math.ceil(byT[t].length/6)===0).slice(0,6).join('\n  '));
await b.close();})();
