const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');const w={};new Function('window',src)(w);const B=w.FLIGHTBANK;
for (const lv of B.levels.map(l=>l.id)) { let t=0,mid=0,lo=0,hi=0; B.level(lv).items.forEach((s,i)=>{ const it=B.item(lv,i); const sets=[]; if(it.keys&&it.keys.every(k=>/^\d+$/.test(k))) sets.push([it.keys,k=>B.judge(lv,i,k).ok]); if(it.then&&it.then.keys.every(k=>/^\d+$/.test(k))) sets.push([it.then.keys,k=>B.judge(lv,i,k,{phase:1}).ok]);
 sets.forEach(([keys,ok])=>{const v=keys.map(Number).sort((a,b)=>a-b),r=Number(keys.find(ok));t++;if(r===v[0])lo++;else if(r===v[v.length-1])hi++;else mid++;});});
 if(t) console.log(lv,'numeric picks',t,'right is lowest',lo,'middle',mid,'highest',hi); }
