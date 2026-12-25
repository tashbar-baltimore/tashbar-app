const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ROOT=process.argv[2]||process.cwd(),html=fs.readFileSync(ROOT+'/v2/app/lab/orbital-expedition/index.html','utf8'),bank=fs.readFileSync(ROOT+'/v2/app/games/flight/bank.js','utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1],practice=src.slice(src.indexOf('// This lab extends'),src.indexOf('function showBrief'));
const same= (a,b)=>a[0]===b[0]&&a[1]===b[1];
const geo=src.slice(src.indexOf('function choiceSpots'),src.indexOf('function makeReceivingDocks'));
const context={window:{},Math,Map,Set,console,Number,same};vm.createContext(context);
vm.runInContext(bank,context);vm.runInContext('const B=window.FLIGHTBANK,missions=[{kind:"drop"},{kind:"corner"},{kind:"walk"}];'+practice+'\n'+geo+'\nthis.api={practicePool,practiceVerdict,makePlan,crateTrio};',context);
const api=context.api, pools={};for(const [kind,n] of Object.entries({drop:72,corner:1024,walk:500})){
 const pool=api.practicePool(kind);assert.equal(pool.length,n);assert.equal(new Set(pool.map(o=>o.practiceId)).size,n);for(const o of pool){assert(api.practiceVerdict(o,o.d.at).ok);const wrong=[o.d.at[0]===0?1:o.d.at[0]-1,o.d.at[1]];assert(!api.practiceVerdict(o,wrong).ok);assert(o.source==="flight-bank" ? Number.isInteger(o.i):o.i===null);
 if(kind==='walk') {let [x,y]=o.d.from,[a,b]=o.d.at;assert(x>=0&&x<=4&&y>=0&&y<=4&&a-x>=1&&a-x<=5&&b-y>=1&&b-y<=5&&a-x!==b-y);let sw=[x+b-y,y+a-x];for(let z=0;z<24;z++){let c=api.crateTrio(o.d.at,o.d.from,sw);assert(c.length===3&&same(c[0],o.d.at)&&new Set(c.map(v=>v.join(','))).size===3&&c.every(p=>!same(p,o.d.from)&&p.every(v=>v>=0&&v<=10)));}}
 if(kind==='corner'){const p=[...o.d.lit,o.d.at];assert(new Set(p.map(q=>q.join(','))).size===4);assert.equal(new Set(p.map(q=>q[0])).size,2);assert.equal(new Set(p.map(q=>q[1])).size,2);}
 }pools[kind]=n;
}
const kinds=['drop','corner','walk'],seen=kinds.map(()=>new Set());let rounds=260;for(let i=0;i<rounds;i++){const plan=api.makePlan();for(let k=0;k<3;k++){assert.equal(new Set(plan[k].map(o=>o.practiceId)).size,4);for(const o of plan[k]){if(seen[k].size===pools[kinds[k]])seen[k].clear();assert(!seen[k].has(o.practiceId),'repeat before deck exhausted: '+o.practiceId);seen[k].add(o.practiceId);}}}
console.log(JSON.stringify({pools,rounds,jobs:rounds*12,walkLayouts:500*24,status:'exact source bank/math/deck/geometry PASS; not browser'}));
