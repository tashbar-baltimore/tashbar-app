// Builders' Yard section 4 check: every item's key worked from the order text on screen (help.js show), not from the bank's numbers.
// node docs/v2-all/program/yard-screen-check.js [A7,A8,...]   (no argument: the YARD-3A levels)
const fs=require('fs');const R=require('path').join(__dirname,'../../../v2/app/games/yard/');const win={};
new Function('window',fs.readFileSync(R+'bank.js','utf8'))(win);
try{new Function('window','document',fs.readFileSync(R+'help.js','utf8'))(win,{});}catch(e){console.log('help load',e.message)}
const B=win.YARDBANK,H=win.YARDHELP;const ids=(process.argv[2]||'A7,A8,A9,D1,D2,D3,D4,D5,D6,W1,W2,Q1,Q2,Q3,R1,R2,R3,Q4,Q5,Q6,Q7,Q8,Q9,X1,V1,V2,V3,V4,M1,M2,M3,M4,M5,M6,N1,V5,V6,X2,X3,Z1,M7,G1,U1,U2,U3').split(',');

// The Big Numbers (M1-M6), each worked from the card a second way: words read back, digits by string, column sums by hand
const W1={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
function fromWords(w){let tot=0,cur=0;for(const x of w.toLowerCase().replace(/,/g,' ').split(/[\s-]+/).filter(Boolean)){if(x in W1)cur+=W1[x];else if(x==='hundred')cur*=100;else if(x==='thousand'){tot+=cur*1000;cur=0;}else return NaN;}return tot+cur;}
function colAdd(a,b){a=a.split('').reverse();b=b.split('').reverse();let c=0,o='';for(let i=0;i<Math.max(a.length,b.length);i++){const v=(+a[i]||0)+(+b[i]||0)+c;o=(v%10)+o;c=v>9?1:0;}return (c?'1':'')+o;}
function colSub(a,b){a=a.split('').reverse().map(Number);b=b.split('').reverse().map(Number);let o='',br=0;for(let i=0;i<a.length;i++){let v=a[i]-br-(b[i]||0);br=v<0?1:0;if(v<0)v+=10;o=v+o;}return o.replace(/^0+(?=\d)/,'');}
function mcheck(id,t,html,it){
 if(id==='M1'){const m=t.replace(/\{in\}/,'').trim().match(/digits: (.*)$/);return m?String(fromWords(m[1])):null;}
 if(id==='M2'){let m=t.match(/^10 times as much as ([\d,]+)/);if(m)return m[1].replace(/,/g,'')+'0';
  const n=(html.match(/<b>(.*?)<\/b>/)||[])[1]||'';const ds=n.replace(/,/g,'').replace(/<mark[^>]*>(\d)<\/mark>/g,'[$1]');const pos=[];let k=0;for(let i=0;i<ds.length;i++){if(ds[i]==='['){pos.push(k);i+=2;}k++;}
  const plain=n.replace(/<[^>]+>/g,'').replace(/,/g,'');
  if(/how many times/.test(t)&&pos.length===2&&plain[pos[0]]===plain[pos[1]])return '1'+'0'.repeat(pos[1]-pos[0]);
  if(/worth\?/.test(t)&&pos.length===1)return plain[pos[0]]+'0'.repeat(plain.length-1-pos[0]);return 'BADREAD';}
 if(id==='M3'){const v=it.d.map(String);return v.slice().sort((x,y)=>x.length-y.length||(x<y?-1:x>y?1:0)).join(' ');}   /* count the digits first, then from the left */
 if(id==='M4'){const m=t.match(/^Round ([\d,]+) to the nearest (thousand|ten thousand|hundred thousand)\./);if(!m)return 'BADREAD';const v=m[1].replace(/,/g,''),p={thousand:3,'ten thousand':4,'hundred thousand':5}[m[2]],keep=v.slice(0,v.length-p),look=+v[v.length-p];
  return (look>=5?colAdd(keep||'0','1'):keep)+'0'.repeat(p);}
 const m=t.match(/^([\d,]+) ([+−]) ([\d,]+) =/);if(!m)return 'BADREAD';const a=m[1].replace(/,/g,''),b=m[3].replace(/,/g,'');
 if(id==='M5'&&m[2]==='+')return colAdd(a,b);if(id==='M6'&&m[2]==='−')return colSub(a,b);return 'BADREAD';}

// X2, X3, Z1, M7, G1: from the card a second way (the expression evaluated by JS, n found by trying, zeros moved as text, GCF/LCM by search)
const EV=x=>Function('return ('+x.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\[/g,'(').replace(/\]/g,')')+')')();
function check5(id,t,html){t=t.replace(/\{in\}/g,' ').replace(/\s+/g,' ').trim();
 if(id==='X2'){let m=t.match(/(twice|three times|four times) the sum of (\d+) and (\d+)/);if(m)return String({twice:2,'three times':3,'four times':4}[m[1]]*(+m[2]+ +m[3]));
  m=t.match(/(\d+) less than the product of (\d+) and (\d+)/);if(m)return String(m[2]*m[3]-m[1]);
  m=t.match(/Order 2: (.*?) =/);return m?String(EV(m[1])):'BADREAD';}
 if(id==='X3'){const m=t.match(/^(.*?) =/);return m?String(EV(m[1])):'BADREAD';}
 if(id==='Z1'){const m=t.match(/Find n\. (.*?) = (\d+)/);if(!m)return 'BADREAD';for(let n=0;n<100000;n++){if(Math.abs(EV(m[1].replace('n',String(n)))-m[2])<1e-9)return String(n);}return 'NONE';}
 if(id==='M7'){let m=t.match(/digits: (.*)$/);if(m){let tot=0;for(const part of m[1].split(', ')){const q=part.match(/^(.*?)(?: (billion|million|thousand))?$/);tot+=fromWords(q[1])*({billion:1e9,million:1e6,thousand:1e3}[q[2]]||1);}return String(tot);}
  m=(html||'').replace(/<\/?b>/g,'').match(/([\d,]+) (×|÷) 10<sup>(\d)<\/sup>/);if(!m)return 'BADREAD';const v=m[1].replace(/,/g,''),p=+m[3];return m[2]==='×'?v+'0'.repeat(p):(v.endsWith('0'.repeat(p))?v.slice(0,v.length-p):'NOTWHOLE');}
 if(id==='G1'){const m=t.match(/The (GCF|LCM) of (\d+) and (\d+)/);if(!m)return 'BADREAD';const a=+m[2],b=+m[3];if(m[1]==='GCF'){for(let g=Math.min(a,b);g>0;g--)if(a%g===0&&b%g===0)return String(g);}for(let l=Math.max(a,b);;l++)if(l%a===0&&l%b===0)return String(l);}
}
const num=s=>Number(String(s).replace(/,/g,''));let bad=0,n=0;const seen={};
for(const id of ids){const L=B.level(id);for(let i=0;i<L.count;i++){const it=B.item(id,i);const s=H.show(it);const t=(s.html||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();const say=s.say||'';
 const right=B.judge(id,i,'').right; n++;
 let mine=null; const rn=(v,u)=>Math.floor(v/u)*u+(v%u>=u/2?u:0);
 const mr=t.match(/^Round (\d+) to the nearest (ten|hundred)/); const me=t.match(/Round each to the nearest (ten|hundred)\s*\. (\d+) ([+−]) (\d+) ≈/);
 if(/^(X2|X3|Z1|M7|G1)$/.test(id)){mine=check5(id,t,s.html);}
 else if(id==='U1'){const tt=t.replace(/ ([.,?])/g,'$1');let m=tt.match(/is (\d+) long, (\d+) wide and (\d+) high/);if(m)mine=String(m[1]*m[2]*m[3]);else if((m=tt.match(/layer has (\d+) cubes\. There are (\d+) layers/)))mine=String(m[1]*m[2]);else if((m=tt.match(/holds (\d+) cubes\. Its bottom is (\d+) by (\d+)/))){let h=0;while(m[2]*m[3]*h<+m[1])h++;mine=String(h);}else mine='BADREAD';}   /* the back kind by counting layers up */
 else if(id==='U2'){const tt=t.replace(/ ([.,?])/g,'$1');const m=tt.match(/Rule: (add|times|take away) (\d+)\. .*When x is (\d+)/);if(!m)mine='BADREAD';else{const k=+m[2],x=+m[3];mine=String(m[1]==='add'?x+k:m[1]==='times'?x*k:x-k);
   for(const p of t.match(/\((\d+), (\d+)\)/g)||[]){const q=p.match(/\d+/g).map(Number);if((m[1]==='add'?q[0]+k:m[1]==='times'?q[0]*k:q[0]-k)!==q[1])mine='CHARTWRONG';}}}   /* the chart's points must keep the rule too */
 else if(id==='U3'){const tt=t.replace(/ ([.,?])/g,'$1');const m=tt.match(/ ([\d,]+) (\w+)(?: long)?\. How many (\w+)\?.*1 (\w+) = ([\d,]+) (\w+)/);if(!m)mine='BADREAD';else{const n=num(m[1]),r=num(m[5]);mine=m[3]===m[6]?String(n*r):String(n/r);}}
 else if(id==='N1'){const m=t.match(/^([\d,]+) × (\d+) =/);if(!m)mine='BADREAD';else{let acc='0';for(let k=0;k<+m[2];k++)acc=colAdd(acc,m[1].replace(/,/g,''));mine=acc;}}   /* N1: the product by adding it up, a second way */
 else if(/^M[1-6]$/.test(id)){mine=mcheck(id,t,s.html,it);}
 else if(mr){const v=num(mr[1]),u=mr[2]==='ten'?10:100,rule=t.match(/(Ones|Tens) digit 5 or more\? Round up\./);   /* YARD-R: the rule is read from the card, and it must name the right digit */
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
 else if(/^V/.test(id)){const dv=t.match(/([\d,]+) ÷ (\d+)/);if(!dv){bad++;console.log('BAD div not read',t)}else{const x=num(dv[1]),y=num(dv[2]);let q=0;while((q+1)*y<=x)q++;mine=q+' R '+(x-q*y);   /* counted up by the divisor, never Math.floor */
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
