// Grammar data check (3L): right-longest share of picks, tap targets once each, instructions over 8 words, right answer in one place (MISTAKES 3c). node docs/v2-all/program/gr-check.js v2/app/grammar g2-11 g2-12
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=process.argv[2];
for(const n of process.argv.slice(3)){
  const ctx={document:{createElement:()=>({}),head:{appendChild(){}},documentElement:{appendChild(){},classList:{add(){}}}},window:{addEventListener(){}},PV:{},STAGE:{},console};ctx.window.PV=ctx.PV;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(dir,'gr-unit.js'),'utf8').replace(/window\./g,'this.'),ctx);
  let C; ctx.GRU=c=>{C=c};
  vm.runInContext(fs.readFileSync(path.join(dir,n+'.js'),'utf8'),ctx);
  const all=[]; const walk=(o)=>{ if(!o||typeof o!=='object')return; if(o.kind){all.push(o);} for(const k in o) if(k!=='alt') walk(o[k]); };
  walk({a:[C.hookb,...C.warm,...C.we,...C.L1,...C.L2,...C.L3,...C.big.steps,C.oops.fix,...C.mixed,...C.check]});
  const strip=h=>String(typeof h==='object'?h.say:h).replace(/<[^>]+>/g,'');
  let picks=0,longest=0,issues=[];
  for(const it of all){
    if(it.kind==='pick'){ picks++; const L=it.opts.map(o=>strip(o).length); const r=L[it.right]; if(L.every((x,i)=>i===it.right||x<r)) { longest++; if(process.env.SHOW) console.log('   L:', strip(it.say), '|', it.opts.map(strip).join(' / '), '->', strip(it.opts[it.right])); } }
    if(it.kind==='findall'&&it.inline){ for(const f of new Set(it.find)){ const c=it.cards.filter(x=>x===f).length, n=it.find.filter(x=>x===f).length; if(c!==n) issues.push('tap find "'+f+'" x'+c+' in '+it.short);} }
    if(it.kind==='wbuild'){ const w=it.n.split(' '); }
    const say=it.say||''; const wc=strip(say).split(/[.?!]\s*/).filter(Boolean).map(x=>x.split(/\s+/).length); if(Math.max(...wc)>8) issues.push('say >8: '+say);
  }
  /* MISTAKES 47: a choice offered in 2+ picks that is never the answer; an ask naming two kinds ('X or Y?') with 3+ choices */
  const seen={},right={};
  for(const it of all){ if(it.kind==='who' && it.opts.length<3 && !(C.we||[]).includes(it) && it!==C.hookb) issues.push("two-person Who's right? outside Together: "+strip(it.show||it.say)); }
  for(const it of all){ if(it.kind!=='pick')continue; it.opts.forEach((o,i)=>{const k=strip(o).trim(); seen[k]=(seen[k]||0)+1; if(i===it.right) right[k]=(right[k]||0)+1;});
    const q=strip(it.say); if(it.opts.length>2 && /\b\w+ or \w+\?$/.test(q.trim())) issues.push('ask names two kinds: '+q); }
  for(const k in seen) if(seen[k]>=2 && !right[k]) issues.push('never right ('+seen[k]+'x): '+k);
  /* MISTAKES 3c (GRAM-G6-D, 3G2): the right answer in one place in over half the picks lets a boy pass by tapping it, unless the lesson shuffles (C.shufPicks) */
  if(!C.shufPicks){ const pos={}; let np=0; for(const it of all){ if(it.kind!=='pick'||it.keep)continue; np++; pos[it.right]=(pos[it.right]||0)+1; } for(const p in pos) if(np>=4 && pos[p]>np/2) issues.push('right answer in place '+(+p+1)+' in '+pos[p]+' of '+np+' picks: set shufPicks:true or vary it'); }
  console.log(n,'picks',picks,'right longest',longest,(longest/picks).toFixed(2),issues.length?'\n  '+issues.join('\n  '):'');
}
