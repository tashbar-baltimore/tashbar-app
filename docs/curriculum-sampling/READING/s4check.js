global.window=global;global.document={querySelector(){}};global.location={};global.addEventListener=()=>{};
const fs=require('fs'),D=process.argv[2];(0,eval)(['engine.js','g2u1.js','plan.js'].map(f=>fs.readFileSync(D+'/'+f,'utf8')).join('\n'));
const bad=[];for(const L of LESSONS){if(!L.Q)bad.push(L.id+' no Q');if(L.together.steps.length!==3)bad.push(L.id+' together steps');}
for(const L of LESSONS){
 const items=[['warm',L.start.warm],['try',L.start.tryit],...L.together.steps.map(x=>['tog',Object.assign({text:L.together.text},x)]),...L.own.flatMap(x=>x.steps?x.steps.map(y=>['ownstep',Object.assign({text:x.text},y)]):[['own',x]]),...L.show.map(x=>['show',x])];
 for(const [w,it] of items){const t=`${L.id}/${w}: ${String(it.q).slice(0,40)}`;
  if(it.k==='choice'){const n=it.opts.filter(o=>o[1]===true).length;if(n!==1)bad.push(t+' trues='+n);it.opts.forEach(o=>{if(o[1]!==true&&typeof o[1]!=='string')bad.push(t+' no reason');});}
  if(it.k==='tap'){if(!Array.isArray(it.text))bad.push(t+' text');it.ok.forEach(i=>{if(i>=it.text.length)bad.push(t+' ok oob');});}
  if(it.k==='build'){for(let i=0;i<it.slots.length;i++)if(!it.tiles.some(x=>x[1]===i))bad.push(t+' slot '+i+' empty');}
  if(it.k==='write'){it.checks.forEach(c=>{if(!new RegExp(c[1],'i').test(it.model))bad.push(t+' model fails: '+c[0]);});}
 }
 if(!L.show.some(x=>x.k==='write'||x.make))bad.push(L.id+' no make');
 if(L.show.filter(x=>!(x.k==='write'||x.make)).length<2)bad.push(L.id+' <2 show');
 L.game.cards.forEach(c=>{if(new Set(c.o).size!==c.o.length)bad.push(L.id+' game dup '+c.q)});
}
console.log(bad.length?bad.join('\n'):'ALL OK');
