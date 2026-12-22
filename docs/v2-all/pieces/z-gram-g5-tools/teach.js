const fs=require('fs'),vm=require('vm'),path=require('path');const dir='v2/app/grammar';
for(const n of process.argv.slice(2)){const ctx={window:{addEventListener(){}},PV:{},STAGE:{},console};ctx.window.PV=ctx.PV;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir,'gr-unit.js'),'utf8').replace(/window\./g,'this.'),ctx);let C;ctx.GRU=c=>{C=c};
vm.runInContext(fs.readFileSync(path.join(dir,n+'.js'),'utf8'),ctx);console.log('== '+n);
C.teach.forEach(t=>{const tk=t.text.match(t.marks?/[A-Za-z0-9'\u2019]+(?:-[A-Za-z0-9]+)*|[.?!,;:\u201c\u201d\u2014()]/g:/[A-Za-z0-9'\u2019]+|[.?!,;:\u201c\u201d]/g);
 t.steps.forEach(s=>console.log('  '+s[0].replace(/<[^>]+>/g,'')+'  => '+(s[1]||[]).map(j=>tk[j]).join(', ')));});
const cnt={};const walk=(k,a)=>a.forEach(it=>{cnt[k]=cnt[k]||[0,0];cnt[k][1]++;if(/^(wbuild|sort|findall)$/.test(it.kind))cnt[k][0]++;});
walk('L1',C.L1);walk('L2',C.L2);walk('L3',C.L3);walk('check',C.check);console.log('  acts',JSON.stringify(cnt));}
