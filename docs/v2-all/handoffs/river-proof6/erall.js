const {chromium}=require('playwright');const open=require('./srv.js');
(async()=>{const b=await chromium.launch();const pg=await open(b,1366,768,'/games/river/index.html?lv=W9&from=lesson',{});await pg.waitForTimeout(5000);
const r=await pg.evaluate(()=>{const R=window.__river,B=R.B,o={items:0,two:0,one:0,bad:[],byLv:{},ex:[],tags:{}};for(let w=0;w<=16;w++){const lv='W'+w;let L;try{L=B.level(lv);}catch(e){continue;}if(!L)continue;let n=0,t=0;
 L.items.forEach((x,i)=>{n++;if(R.ep(lv,i))o.one++;for(let k=0;k<4;k++){const e=R.er(lv,i);if(!e)continue;if(k===0){o.plan=(o.plan||0)+1;}if(e.length<2){continue;}if(k===0){t++;}
  e.forEach((q,j)=>{if(Math.abs(q.gv-q.rv)>1e-9||Math.abs(q.bv-q.rv)<1e-9||Math.abs(q.bv-q.bov)>1e-9||!isFinite(q.gv)||!isFinite(q.bv)||q.gs!==q.bs)o.bad.push(lv+'#'+i+' row'+j+' '+JSON.stringify(q));});
  if(e[0].good===e[1].good||e[0].bad===e[1].bad||e[0].good===e[1].bad||e[1].good===e[0].bad)o.bad.push(lv+'#'+i+' dup '+JSON.stringify(e.map(q=>[q.good,q.bad])));
  if(o.ex.length<45&&k===0&&(e[1].slip?i%5===0:i%17===0))o.ex.push(lv+': '+e[0].right+' -> row1 '+e[0].good+' / '+e[0].bad+' ; row2 '+e[1].good+' / '+e[1].bad+' (from '+e[1].badOf+')');}});o.byLv[lv]=t+'/'+n;o.items+=n;o.two+=t;}return o;});
console.log('items',r.items,'old one-row check',r.one,'cargo plan',r.plan,'two rows',r.two,'WRONG',r.bad.length);console.log(JSON.stringify(r.byLv));console.log(r.bad.slice(0,6).join('\n'));console.log(r.ex.join('\n'));await b.close();})();
