/* A SECOND READER (seat CHECK, 2026-12-17; node kriah-site/tests/check-reader2.js).
   The writer of a list never checks it: tools/item-check.js was written with the lists. This file is a separate Ashkenazi
   reader, written by the CHECK seat without that code. It reads the Hebrew of every item in the lessons, the BANK and the
   chumash lists and compares the skeleton of its sound (letters + vowel kind: aw, ah, eh, ay, ee, o, oo; no beat marks,
   no Sheva marks) with the "say" written for the grown-up. Two readers must agree on every item.
   Kometz Katan: only in the words listed in KAT (the same words course.js teaches); a new one is added here by hand. */
'use strict';
const path = require('path');
const isL=ch=>ch>='\u05D0'&&ch<='\u05EA';
function cl(w){const o=[];for(const ch of w.normalize('NFC')){ if(isL(ch))o.push({b:ch,m:''}); else if(o.length&&ch>='\u0591'&&ch<='\u05C7')o[o.length-1].m+=ch;}return o;}
const C={'א':'','ב':'v','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'ch','ט':'t','י':'y','כ':'ch','ך':'ch','ל':'l','מ':'m','ם':'m','נ':'n','ן':'n','ס':'s','ע':'','פ':'f','ף':'f','צ':'tz','ץ':'tz','ק':'k','ר':'r','ש':'sh','ת':'s'};
const H={'ב':'b','כ':'k','ך':'k','פ':'p','ף':'p','ת':'t'};
const V={'\u05B8':'A','\u05B7':'a','\u05B6':'e','\u05B5':'Y','\u05B4':'i','\u05B9':'o','\u05BA':'o','\u05BB':'u','\u05B2':'a','\u05B1':'e','\u05B3':'o'};
const vm=m=>{for(const ch of m){if(V[ch])return ch; if(ch==='\u05B0')return 'S';}return null;};
function readWord(w,katan){
  const c=cl(w),n=c.length;let out='';let prevV=null;let katUsed=false;
  for(let i=0;i<n;i++){const x=c[i],dot=x.m.includes('\u05BC'),v=vm(x.m),last=i===n-1;
    // vav as vowel
    const nextVav = i<n-1 && c[i+1].b==='ו' && !vm(c[i+1].m.replace('\u05B9','')) && (c[i+1].m.includes('\u05B9')||c[i+1].m.includes('\u05BC'));
    if(x.b==='ו'&&dot&&!v){ if(i>0 && prevV && prevV!=='S' && c[i-1].b!=='ו' && i<n-1 && vm(c[i+1].m)){ out+='vv'; prevV=null; continue; } out+='u'; prevV='u'; continue; }
    if(x.b==='ו'&&x.m.includes('\u05B9')&&(v==='\u05B9')&& i>0 && !vm(c[i-1].m.replace('\u05B9',''))){ out+='o'; prevV='o'; continue; }
    if(x.b==='י'&&!v&&!dot&&i>0&&['i','Y','e'].includes(prevV)&&!nextVav){ continue; }
    if((x.b==='א'||(x.b==='ה'&&!dot))&&!v&&i>0&&!nextVav){ continue; }
    if(x.b==='ה'&&dot&&last&&!v){ continue; } // mappiq: drop (also dropped from say)
    let k = x.b==='ש' ? (x.m.includes('\u05C2')?'s':'sh') : (dot&&H[x.b])?H[x.b]:C[x.b];
    if(dot && i>0 && x.b!=='ה' && prevV && prevV!=='S' && !(x.b==='ו'&&!v)) k=k+k;   // doubling dot after a vowel
    // end pasach
    if(last&&i>0&&v==='\u05B7'&&(x.b==='ח'||x.b==='ע'||(x.b==='ה'&&dot))){ out+='a'+k; prevV='a'; continue; }
    out+=k;
    if(v==='S'||!v){ prevV = v?'S':null; continue; }
    let s=V[v];
    if(v==='\u05B8' && katan && !katUsed && (n===2 || (i<n-1 && vm(c[i+1].m)==='S'))){ s='o'; katUsed=true; }
    out+=s; prevV=s;
  }
  return out;
}
function norm(say){ return say.toLowerCase().replace(/\(quiet\)/g,'').split(/[\s\-]+/).map(sy=>{ sy=sy.replace(/'/g,'');
  sy=sy.replace(/aw/g,'A').replace(/ay/g,'Y').replace(/ee/g,'i').replace(/oo/g,'u').replace(/ai/g,'ay'); sy=sy.replace(/([aeouiAY])h$/,'$1'); sy=sy.replace(/ah/g,'a').replace(/eh/g,'e'); return sy; }).join(''); }
function mine(show,katan){ return show.normalize('NFC').split(/[\s\u05BE]+/).filter(w=>/[\u05D0-\u05EA]/.test(w)).map(w=>readWord(w,katan && KAT.has(w))).join(''); }
const KAT=new Set(['כָּל','חָכְמָה','קָרְבָּן','אָזְנַיִם','חָפְשִׁי','חָדְשִׁי'].map(s=>s.normalize('NFC')));
const K = require(path.join(__dirname, '../public/course-items.js'));
let n = 0, fails = 0; const seen = new Set();
(function walk(o, src){ if(!o) return; if(Array.isArray(o)) return o.forEach(x => walk(x, src));
  if(typeof o === 'object'){
    if(typeof o.show === 'string' && typeof o.say === 'string' && /[\u05D0-\u05EA]/.test(o.show) && o.kind !== 'name' && o.kind !== 'pick'){
      const key = o.show + '|' + o.say;
      if(!seen.has(key)){ seen.add(key); n++;
        const kat = o.show.normalize('NFC').split(/\s+/).some(w => KAT.has(w));
        const a = mine(o.show, kat), b = norm(o.say);
        if(a !== b){ fails++; console.log('FAIL', src, o.show, '"' + o.say + '"', 'second reader:', a, 'written:', b); } } }
    for(const k in o) walk(o[k], src || k); } })({ITEMS: K.ITEMS, BANK: K.BANK, CHUMASH: K.CHUMASH}, '');
/* the point-to cards: the answer is one of the two shown, and the other one is different */
let picks = 0;
(function walk(o){ if(!o) return; if(Array.isArray(o)) return o.forEach(walk);
  if(typeof o === 'object'){ if(o.kind === 'pick'){ picks++; const two = o.show.split(/\s+/).filter(Boolean);
      if(two.length !== 2 || !two.includes(o.answer) || two[0] === two[1]){ fails++; console.log('FAIL point-to card', JSON.stringify(o)); } }
    for(const k in o) walk(o[k]); } })([K.ITEMS, K.BANK, K.CHUMASH]);
if(n < 1500){ fails++; console.log('FAIL only', n, 'items read (expected 1,500+)'); }
console.log(fails ? 'FAIL' : 'ok  ', 'second reader: ' + n + ' items read, ' + picks + ' point-to cards');
process.exit(fails ? 1 : 0);
