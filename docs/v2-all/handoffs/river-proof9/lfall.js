const {chromium}=require('playwright');const open=require('./srv.js');
(async()=>{const b=await chromium.launch();const pg=await open(b,1366,768,'/games/river/index.html?lv=W5&from=lesson',{});await pg.waitForTimeout(4000);
console.log(JSON.stringify(await pg.evaluate(()=>{const R=window.__river,B=R.B,o={};for(let w=0;w<=16;w++){const lv='W'+w;let L;try{L=B.level(lv);}catch(e){continue;}if(!L)continue;let f=0;L.items.forEach((_,i)=>{if(R.lf(lv,i))f++;});o[lv]=f+'/'+L.items.length;}return o;})));await b.close();})();
