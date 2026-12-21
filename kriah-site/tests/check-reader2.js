/* A SECOND READER (seat CHECK, 2026-12-17; node kriah-site/tests/check-reader2.js).
   The writer of a list never checks it: tools/item-check.js was written with the lists. This file is a separate Ashkenazi
   reader, written by the CHECK seat without that code. It reads the Hebrew of every item in the lessons, the BANK and the
   chumash lists and compares the skeleton of its sound (letters + vowel kind: aw, ah, eh, ay, ee, o, oo; no beat marks,
   no Sheva marks) with the "say" written for the grown-up. Two readers must agree on every item.
   It also checks, apart from course.js, that a lesson uses only what was taught by then, and the printed-page rules.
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
    if(x.b==='י'&&!v&&!dot&&i===n-2&&prevV==='A'&&c[n-1].b==='ו'&&!c[n-1].m){ continue; }   // ָיו at the end says awv (Part E: עָלָיו)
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
    for(const k in o) walk(o[k], src || k); } })({ITEMS: K.ITEMS, BANK: K.BANK, CHUMASH: K.CHUMASH, CHUMASH_NEXT: K.CHUMASH_NEXT}, '');
/* the point-to cards: the answer is one of the two shown, and the other one is different */
let picks = 0;
(function walk(o){ if(!o) return; if(Array.isArray(o)) return o.forEach(walk);
  if(typeof o === 'object'){ if(o.kind === 'pick'){ picks++; const two = o.show.split(/\s+/).filter(Boolean);
      if(two.length !== 2 || !two.includes(o.answer) || two[0] === two[1]){ fails++; console.log('FAIL point-to card', JSON.stringify(o)); } }
    for(const k in o) walk(o[k]); } })([K.ITEMS, K.BANK, K.CHUMASH, K.CHUMASH_NEXT]);

/* ONLY WHAT WAS TAUGHT, read apart from course.js's need(): every lesson's items use only letters, nekudos, the Sheva, the
   Chataf, the doubling dot, the helper Yud and the Vav vowels taught by that lesson or before it (the "n" lists of SEQ). */
const CO = require(path.join(__dirname, '../public/course.js'));
function cl2(w){const o=[];for(const ch of w.normalize('NFC')){ if(isL(ch))o.push({b:ch,m:''}); else if(o.length&&ch>='\u0591'&&ch<='\u05C7')o[o.length-1].m+=ch;}return o;}
const MK={'\u05B8':'kometz','\u05B7':'pasach','\u05B4':'chirik','\u05B6':'segol','\u05B5':'tzeirei','\u05BB':'kubutz','\u05B0':'sheva','\u05B2':'chataf','\u05B1':'chataf','\u05B3':'chataf'};
function needs(show){ const N=new Set();
  for(const w of show.normalize('NFC').split(/[\s\u05BE]+/).filter(x=>/[\u05D0-\u05EA]/.test(x))){ if(w==='ה׳'||w.startsWith('ה׳')) continue; const c=cl2(w);
    c.forEach((x,i)=>{ const dot=x.m.includes('\u05BC'); const vow=[...x.m].find(ch=>MK[ch]||ch==='\u05B9');
      if(x.b==='ו'&&dot&&!vow){ N.add('shuruk'); return; }
      if(x.b==='ו'&&x.m.includes('\u05B9')&&![...x.m].some(ch=>MK[ch])){ N.add('cholamvav'); return; }
      let L=x.b; if('בכפת'.includes(L)&&dot) L+='\u05BC'; if(L==='ש') L= x.m.includes('\u05C2')?'שׂ':'שׁ'; if(L==='ך'&&dot) L='ך'; N.add('L:'+L);
      for(const ch of x.m){ if(MK[ch]) N.add(MK[ch]); if(ch==='\u05B9') N.add('cholam'); }
      const prev=c[i-1]; const pv=prev&&[...prev.m].find(ch=>MK[ch]||ch==='\u05B9');
      if(dot && i>0 && !'בגדכפתה'.includes(x.b) && !(x.b==='ו') ) N.add('dagesh');
      if(dot && i>0 && 'בגדכפת'.includes(x.b) && pv && pv!=='\u05B0') N.add('dagesh');
      if(x.b==='י'&&!vow&&!dot&&i>0&&['\u05B4','\u05B5','\u05B6'].includes(pv)) N.add('yud');
      if(x.m.includes('\u05B0') && i>0 && pv && pv!=='\u05B0' && i<c.length-1) N.add('sheva2?');
    }); }
  return N; }
const taught = new Set(); let tfails = 0;
CO.SEQ.forEach((Ls, i) => { (Ls.n || []).forEach(t => taught.add(t)); const it = K.ITEMS[Ls.id]; if(!it) return;
  for(const part of ['ido','wedo','youdo','check','check2']) for(const o of (it[part] || [])){ if(o.kind === 'pick' || o.kind === 'name') continue;
    for(const x of needs(o.show)){ let k = x.startsWith('L:') ? x.slice(2) : x;
      if(k === 'sheva2?') k = taught.has('sheva2') ? 'sheva2' : 'sheva';
      if(!taught.has(k)){ tfails++; fails++; console.log('FAIL not taught yet:', Ls.id, part, o.show, 'uses', k); } } } });
/* The BANK (warm-ups and repairs): each skill's items use only what was taught by the first lesson that teaches that skill. */
const firstAt = {}; CO.SEQ.forEach((Ls, i) => (Ls.teaches || []).concat(Ls.beats || []).forEach(t => { if(firstAt[t] === undefined) firstAt[t] = i; }));
for(const [sk, xs] of Object.entries(K.BANK)){ const at = firstAt[sk];
  if(at === undefined){ fails++; console.log('FAIL bank skill with no lesson:', sk); continue; }
  const kn = new Set(); CO.SEQ.slice(0, at + 1).forEach(Ls => (Ls.n || []).forEach(t => kn.add(t)));
  for(const o of xs){ if(o.kind === 'pick' || o.kind === 'name') continue;
    for(const x of needs(o.show)){ let k = x.startsWith('L:') ? x.slice(2) : x; if(k === 'sheva2?') k = kn.has('sheva2') ? 'sheva2' : 'sheva';
      if(!kn.has(k)){ fails++; console.log('FAIL bank item not taught yet:', sk, o.show, 'uses', k); } } } }
/* THE PRINTED PAGE: a word never starts with a soft ב כ פ ת or a plain ג ד (inside a pasuk, after a word that ends in a vowel,
   the chumash prints it soft: allowed there), end letters only at the end, no plain כ מ נ פ צ at the end, no Hei with a nekudah
   at the end. Beats and rows of beats are not words. */
const FIN = 'ךםןףץ', NOFIN = 'כמנפצ';
(function walk(o, src){ if(!o) return; if(Array.isArray(o)) return o.forEach(x => walk(x, src));
  if(typeof o === 'object'){
    if(typeof o.show === 'string' && !['pick','name','beat','row'].includes(o.kind)){
      const ws = o.show.normalize('NFC').split(/[\s\u05BE]+/).filter(Boolean);
      ws.forEach((w, j) => { if(cl2(w).length < 2 || w.includes('׳')) return; const c = cl2(w), n = c.length;
        const pc = j > 0 ? cl2(ws[j-1]) : null, pl = pc && pc[pc.length-1];
        const afterVowel = pl && (/[\u05B1-\u05BB]/.test(pl.m) || 'אהוי'.includes(pl.b));
        const bad = m => { fails++; console.log('FAIL printed page:', src, o.show, '(' + w + ')', m); };
        if(!afterVowel && 'בגדכפת'.includes(c[0].b) && !c[0].m.includes('\u05BC')) bad('starts without its dot');
        c.forEach((x, i) => { if(FIN.includes(x.b) && i < n-1) bad('an end letter inside the word'); });
        if(NOFIN.includes(c[n-1].b)) bad('a plain letter at the end');
        if(c[n-1].b === 'ה' && /[\u05B0-\u05BB]/.test(c[n-1].m) && !c[n-1].m.includes('\u05BC')) bad('a Hei with a nekudah at the end'); }); }
    for(const k in o) walk(o[k], src || k); } })({ITEMS: K.ITEMS, BANK: K.BANK, CHUMASH: K.CHUMASH, CHUMASH_NEXT: K.CHUMASH_NEXT}, '');
/* brain.js's made-up words (they still feed "Read a page" and Build the word outside the course): read by the second reader
   and clean by the school's list (tools/item-check.js RUDE, BADSK, HOLY). CHECK 2026-12-17 replaced 7 that were not. */
{ const Br = require(path.join(__dirname, '../public/brain.js')), T = require(path.join(__dirname, '../tools/item-check.js'));
  const made = new Br.Brain({}).BANK.filter(i => String(i.id).startsWith('W:'));
  for(const it of made){ if(mine(it.show, false) !== norm(it.say)){ fails++; console.log('FAIL brain.js made word', it.show, '"' + it.say + '"', 'second reader:', mine(it.show, false)); }
    if(!T.clean(it)){ fails++; console.log('FAIL brain.js made word not clean:', it.show, '"' + it.say + '"'); }
    { const f = T.clusters(it.show.normalize('NFC'))[0]; if('בגדכפת'.includes(f.b) && !f.m.includes('\u05BC')){ fails++; console.log('FAIL brain.js made word starts without its dot (the printed page):', it.show); } } }
  if(made.length < 100){ fails++; console.log('FAIL brain.js made words: only', made.length); } }
/* course.js's own lists (meet screens, picture words, siddur and chumash lines): the same second reader */
for(const name of ['WORDS','PHRASES','MORE','PESUKIM']){ const v = CO[name]; const arr = Array.isArray(v) ? v : Object.values(v || {}).flat(); let read = 0;
  for(const x of arr){ const he = Array.isArray(x) ? x[0] : x && (x.he || x.show), say = Array.isArray(x) ? x[1] : x && x.say;
    if(typeof he !== 'string' || typeof say !== 'string' || /^\(/.test(say)) continue; read++;
    const kat = he.normalize('NFC').split(/\s+/).some(w => KAT.has(w));
    if(mine(he, kat) !== norm(say)){ fails++; console.log('FAIL course.js', name, he, '"' + say + '"', 'second reader:', mine(he, kat)); } }
  if(!read){ fails++; console.log('FAIL course.js', name, 'read nothing'); } }
if(n < 1200){ fails++; console.log('FAIL only', n, 'items read (expected 1,200+; Part A, the letters alone, has name and point-to cards, not reading)'); }
console.log(fails ? 'FAIL' : 'ok  ', 'second reader: ' + n + ' items read, ' + picks + ' point-to cards; only what was taught in ' + CO.SEQ.length + ' lessons and the bank; the printed page');
process.exit(fails ? 1 : 0);
