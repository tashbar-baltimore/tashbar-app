/* RULES 18 rebuilds of g4-math mul5c and g3-math mul3 (2L, 2026-12-17): works every item again (mul2 = a × b, row 1, row 2 picks, estimates) and checks no two choices match. Run from the repo root: node docs/v2-all/program/l6-checks/chkmul5c.js v2/app/g4-math/mul5c.js */
const fs=require('fs'),vm=require('vm');const src=fs.readFileSync(process.argv[2],'utf8');let items=0,bad=[];
const strip=h=>String(h==null?'':h).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim(), num=s=>+String(s).replace(/[^\d]/g,'');
for(let r=0;r<400;r++){const cap={asked:[]};const PV={rnd:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick:a=>a[Math.floor(Math.random()*a.length)],fmt:n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,','),show(){},next(t,f){f&&f()},go(){},ladder(sc,L){cap.levels=L},ask(sc,it,m,d){cap.asked.push(it);if(d&&/What went wrong/.test(it.say))d(true)},run(L){cap.screens=L.screens},log:{product:[]},X:(o,a,b)=>({o,a,b})};
const G4=eval('(function(){var G4={};'+fs.readFileSync(require('path').join(__dirname,'../../../../v2/app/g4-math/g4.js'),'utf8').match(/G4\.shuf = [\s\S]*?\n  G4\.near3/)[0].replace(/\n  G4\.near3$/,'')+';return G4})()');
Object.assign(G4,{big:t=>'<div>'+t+'</div>',worked(){},mixed(sc,a){a.forEach(i=>cap.asked.push(i))},checkScreen(S,mk){S.push({id:'check',run(){cap.check=mk}})},done(S){S.push({id:'done',run(){}})},bigHead:()=>({}),oopsShow:(p,n,t)=>t});
vm.runInNewContext(src,{window:{addEventListener(e,f){f()}},PV,G4,STAGE:{say:s=>s,item(){}},Math,String,Array,Object});
cap.screens.forEach(sc=>{if(sc.id==='big'){for(let i=0;i<5;i++)sc.run({})}else if(!/^(practice|check|done)$/.test(sc.id))sc.run({})});cap.screens.find(s=>s.id==='practice').run({});cap.screens.find(s=>s.id==='check').run({});
const all=cap.asked.concat(...cap.levels.map(L=>[0,1,2,3].map(k=>L.gen(k))),cap.check());
for(const it of all){items++;const say=strip(it.say);let m;
 if(it.kind==='mcol'){if(it.n!==it.a*it.b||it.b>9||it.b<2)bad.push('mcol '+it.short);if(!/<b>([\d,]+)<\/b>/.test(it.why||'')||num(it.why.match(/<b>([\d,]+)<\/b>/)[1])!==it.a*it.b)bad.push('mcol why '+it.short);{const d=String(it.a).split('').map(Number);let c=0;const want=[];for(let k=d.length-1;k>=0;k--){const t=d[k]*it.b+c;want.push(t);c=Math.floor(t/10)}const got=[...strip(it.why).matchAll(/(?<![\d,])\d × \d(?: \+ \d)? = (\d+)(?![\d,])/g)].map(x=>+x[1]);if(got.join()!==want.join())bad.push('mcol why columns '+it.short+' '+got+' vs '+want)}continue}
 if(it.kind==='mul2'){if(it.n!==it.a*it.b)bad.push('mul2 '+it.short);if(it.b<10||it.b>99)bad.push('b not 2-digit '+it.b);continue}
 if(it.kind==='pad'&&(m=strip(it.show).match(/^(\d+) × (\d+) = \?$/))){if(it.n!==m[1]*m[2])bad.push('pad '+say);if(String(it.n).length>(it.max||9))bad.push('max '+say);continue}
 if(it.kind==='pick'){const O=it.opts.map(strip);if(new Set(O).size!==O.length)bad.push('dup '+say);
  if((m=say.match(/Find (\d+) × (\d)0\./))){const v=m[1]*m[2]*10;if(num(O[it.right])!==v||O.filter(o=>num(o)===v).length!==1)bad.push('row2 '+say)}
  if((m=say.match(/The ones: (\d) × (\d) = (\d+)\. Now what/))){const t=m[1]*m[2];if(+m[3]!==t||O[it.right]!=='Write '+t%10+', carry '+Math.floor(t/10)||O.filter(o=>o===O[it.right]).length!==1)bad.push('carry '+say)}
  if((m=say.match(/About how much is (\d+) × (\d+)/))){const e=Math.round(m[1]/10)*10*Math.round(m[2]/10)*10;if(num(O[it.right])!==e)bad.push('est '+say+' '+O)}}}
}console.log('items',items,'bad',bad.length,bad.slice(0,8));
