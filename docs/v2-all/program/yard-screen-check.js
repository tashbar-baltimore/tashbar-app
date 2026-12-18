// Builders' Yard section 4 check: every item's key worked from the order text on screen (help.js show), not from the bank's numbers.
// node docs/v2-all/program/yard-screen-check.js [A7,A8,...]   (no argument: the YARD-3A levels)
const fs=require('fs');const R=require('path').join(__dirname,'../../../v2/app/games/yard/');const win={};
new Function('window',fs.readFileSync(R+'bank.js','utf8'))(win);
try{new Function('window','document',fs.readFileSync(R+'help.js','utf8'))(win,{});}catch(e){console.log('help load',e.message)}
const B=win.YARDBANK,H=win.YARDHELP;const ids=(process.argv[2]||'A7,A8,A9,D1,D2,D3,D4,D5,D6,W1,W2,Q1,Q2,Q3,R1,R2,R3,Q4,Q5,Q6,Q7,Q8,Q9,X1,V1,V2,V3,V4').split(',');
const num=s=>Number(String(s).replace(/,/g,''));let bad=0,n=0;const seen={};
for(const id of ids){const L=B.level(id);for(let i=0;i<L.count;i++){const it=B.item(id,i);const s=H.show(it);const t=(s.html||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();const say=s.say||'';
 const right=B.judge(id,i,'').right; n++;
 let mine=null; const rn=(v,u)=>Math.floor(v/u)*u+(v%u>=u/2?u:0);
 const mr=t.match(/^Round (\d+) to the nearest (ten|hundred)/); const me=t.match(/Round each to the nearest (ten|hundred)\s*\. (\d+) ([+−]) (\d+) ≈/);
 if(mr){const v=num(mr[1]),u=mr[2]==='ten'?10:100,rule=t.match(/(Ones|Tens) digit 5 or more\? Round up\./);   /* YARD-R: the rule is read from the card, and it must name the right digit */
  if(!rule||(rule[1]==='Ones')!==(u===10)){bad++;console.log('BAD no rule on the card',id,i,t)} const dg=u===10?v%10:Math.floor(v/10)%10;mine=String(Math.floor(v/u)*u+(dg>=5?u:0));}
 else if(me){const a=num(me[2]),b=num(me[4]),u=me[1]==='ten'?10:100;mine=String(me[3]==='+'?rn(a,u)+rn(b,u):rn(a,u)-rn(b,u));}   /* the unit comes from the card, never guessed */
 /* COMING-SOON levels: D5 count up, D6 three numbers, W1/W2 stories, worked from the card's words alone */
 const mu=t.match(/^(\d+) \+ \{in\} = (\d+)$/); const m3=t.match(/^(\d+) \+ (\d+) \+ (\d+) =/);
 const sw=/^W/.test(id)&&t.match(/^(\w+) (has|needs) (\d+) (\w+)\. (.+?) How many (.+)\?/);
 const mq=t.match(/^(\d+) × (\d+) =/);
 if(/^Q[5789]$/.test(id)&&mq){mine=String(num(mq[1])*num(mq[2]));}
 else if(id==='V4'){const ns=t.match(/\d+/g).map(Number),x=ns[0],y=ns[1];let q=0;while((q+1)*y<=x)q++;const r=x-q*y;   /* the meaning is read from the question's words */
   if(/needed\?/.test(t))mine=String(q+1);else if(/full boxes\?|can he buy\?/.test(t))mine=String(q);else if(/not in a stack\?|short row\?/.test(t))mine=String(r);else{bad++;console.log('BAD meaning not read',t)}
   if(!r){bad++;console.log('BAD no left over',t)}
   if(t.replace(' {in}','').split(/[.?]/).some(x=>x.trim().split(/\s+/).length>8)){bad++;console.log('BAD line over 8 words',id,i,t)}}
 else if(/^V/.test(id)){const dv=t.match(/(\d+) ÷ (\d+)/);if(!dv){bad++;console.log('BAD div not read',t)}else{const x=num(dv[1]),y=num(dv[2]);let q=0;while((q+1)*y<=x)q++;mine=q+' R '+(x-q*y);   /* counted up by the divisor, never Math.floor */
   if(id==='V1'){const sh=t.match(/Share (\d+) blocks into (\d+) equal loads/);if(!sh||num(sh[1])!==x||num(sh[2])!==y){bad++;console.log('BAD share words disagree',t)}}}}
 else if(id==='X1'){const e=t.replace(' = {in}','').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');   /* the usual order: ( ), then × ÷, then + − left to right */
   if(!/^[\d\s()+\-*/]+$/.test(e)){bad++;console.log('BAD expr not read',t)} else mine=String(Function('return ('+e+')')());}
 else if(id==='Q6'){const ns=t.match(/\d+/g).map(Number),q=t;   /* worked from the words, two steps */
   if(/rows of \d+ (\w+)\. Then he adds \d+ more \1\. How many \1 in all/.test(q))mine=String(ns[0]*ns[1]+ns[2]);
   else if(/boxes of \d+ (\w+)\. He uses \d+ \1\. How many are left/.test(q))mine=String(ns[0]*ns[1]-ns[2]);
   else if(/gets \d+ more\. \d+ wagons each get the same\. How many on each wagon/.test(q)){const tot=ns[0]+ns[1];if(tot%ns[2]){bad++;console.log('BAD does not share evenly',id,i,t)}mine=String(tot/ns[2]);}
   else if(/needs \d+ .* has \d+ piles of \d+\. How many more does he need/.test(q))mine=String(ns[0]-ns[1]*ns[2]);
   else {bad++;console.log('BAD story not read',id,i,t)}
   if(t.replace(' {in}','').split(/[.?]/).some(x=>x.trim().split(/\s+/).length>8)){bad++;console.log('BAD line over 8 words',id,i,t)}}
 else if(id==='D5'&&mu){mine='+'+(num(mu[2])-num(mu[1]));}
 else if(m3){mine=String(num(m3[1])+num(m3[2])+num(m3[3]));}
 else if(sw){const a1=num(sw[3]),b1=num((sw[5].match(/(\d+)/)||[])[1]),q=sw[6];
   const add=/in all/.test(q), sub=/left|more does/.test(q); if(add===sub){bad++;console.log('BAD story kind unclear',id,i,t)} mine=String(add?a1+b1:a1-b1);
   if(/more/.test(sw[5])!==add&&!/needs/.test(t)&&/gets/.test(sw[5])!==add){bad++;console.log('BAD story lines disagree',id,i,t)}
   if(t.split(/[.?]/).some(x=>x.trim().split(/\s+/).length>8)){bad++;console.log('BAD line over 8 words',id,i,t)}}
 const m=(mr||me||mine!==null)?null:t.match(/(\d[\d,]*)\s*([+−-])\s*(\d[\d,]*)\s*=\s*\{in\}|(\d[\d,]*)\s*([+−-])\s*(\d[\d,]*)\s*=/);
 if(mr||me||mine!==null){}
 else if(m){const a=num(m[1]||m[4]),op=m[2]||m[5],b=num(m[3]||m[6]);mine=String(op==='+'?a+b:a-b);}
 else if(/^Build|Listen/.test(t)||/^Build/.test(say)){const w=(t.match(/Build\s+(\d[\d,]*)/)||[])[1];mine=w?String(num(w)):null; if(!w) mine='(spoken:'+say+')';}
 else if(L.op==='cmp'){const q=t.match(/(\d[\d,]*)\D+?(\d[\d,]*)/);if(q){const a=num(q[1]),b=num(q[2]);mine=a<b?'<':a>b?'>':'=';}}
 const k=id+(mine===null?' nocheck':'');if(!seen[k]){seen[k]=1;console.log(id,'|',t.slice(0,90),'| say:',say.slice(0,70),'| right',right,'| mine',mine);}
 if(mine!==null&&!String(mine).startsWith('(spoken')&&String(mine)!==String(right).replace(/,/g,'')){bad++;if(bad<8)console.log('BAD',id,i,t,right,mine);}
}}
console.log('items',n,'bad',bad);
