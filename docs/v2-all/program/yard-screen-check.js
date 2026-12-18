// Builders' Yard section 4 check: every item's key worked from the order text on screen (help.js show), not from the bank's numbers.
// node docs/v2-all/program/yard-screen-check.js [A7,A8,...]   (no argument: the YARD-3A levels)
const fs=require('fs');const R=require('path').join(__dirname,'../../../v2/app/games/yard/');const win={};
new Function('window',fs.readFileSync(R+'bank.js','utf8'))(win);
try{new Function('window','document',fs.readFileSync(R+'help.js','utf8'))(win,{});}catch(e){console.log('help load',e.message)}
const B=win.YARDBANK,H=win.YARDHELP;const ids=(process.argv[2]||'A7,A8,A9,D1,D2,D3,D4,Q1,Q2,Q3,R1,R2,R3').split(',');
const num=s=>Number(String(s).replace(/,/g,''));let bad=0,n=0;const seen={};
for(const id of ids){const L=B.level(id);for(let i=0;i<L.count;i++){const it=B.item(id,i);const s=H.show(it);const t=(s.html||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();const say=s.say||'';
 const right=B.judge(id,i,'').right; n++;
 let mine=null; const rn=(v,u)=>Math.floor(v/u)*u+(v%u>=u/2?u:0);
 const mr=t.match(/^Round (\d+) to the nearest (ten|hundred)/); const me=t.match(/Round each to the nearest (ten|hundred)\s*\. (\d+) ([+−]) (\d+) ≈/);
 if(mr){const v=num(mr[1]),u=mr[2]==='ten'?10:100,rule=t.match(/(Ones|Tens) digit 5 or more\? Round up\./);   /* YARD-R: the rule is read from the card, and it must name the right digit */
  if(!rule||(rule[1]==='Ones')!==(u===10)){bad++;console.log('BAD no rule on the card',id,i,t)} const dg=u===10?v%10:Math.floor(v/10)%10;mine=String(Math.floor(v/u)*u+(dg>=5?u:0));}
 else if(me){const a=num(me[2]),b=num(me[4]),u=me[1]==='ten'?10:100;mine=String(me[3]==='+'?rn(a,u)+rn(b,u):rn(a,u)-rn(b,u));}   /* the unit comes from the card, never guessed */
 const m=(mr||me)?null:t.match(/(\d[\d,]*)\s*([+−-])\s*(\d[\d,]*)\s*=\s*\{in\}|(\d[\d,]*)\s*([+−-])\s*(\d[\d,]*)\s*=/);
 if(mr||me){}
 else if(m){const a=num(m[1]||m[4]),op=m[2]||m[5],b=num(m[3]||m[6]);mine=String(op==='+'?a+b:a-b);}
 else if(/^Build|Listen/.test(t)||/^Build/.test(say)){const w=(t.match(/Build\s+(\d[\d,]*)/)||[])[1];mine=w?String(num(w)):null; if(!w) mine='(spoken:'+say+')';}
 else if(L.op==='cmp'){const q=t.match(/(\d[\d,]*)\D+?(\d[\d,]*)/);if(q){const a=num(q[1]),b=num(q[2]);mine=a<b?'<':a>b?'>':'=';}}
 const k=id+(mine===null?' nocheck':'');if(!seen[k]){seen[k]=1;console.log(id,'|',t.slice(0,90),'| say:',say.slice(0,70),'| right',right,'| mine',mine);}
 if(mine!==null&&!String(mine).startsWith('(spoken')&&String(mine)!==String(right).replace(/,/g,'')){bad++;if(bad<8)console.log('BAD',id,i,t,right,mine);}
}}
console.log('items',n,'bad',bad);
