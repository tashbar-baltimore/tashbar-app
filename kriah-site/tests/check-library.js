/* Checks every little book in public/library.js (node kriah-site/tests/check-library.js):
   1. every word is read mark by mark (an unknown mark, a Shin with no dot or a letter with no nekudah fails);
   2. the sound written for the grown-up matches the word's own letters and nekudos (Ashkenazi), spelled back by this file;
   3. no form of the Divine Name (only ה׳ and אֱלֹקֵינוּ / אֱלֹקֶיךָ, as the school writes them);
   4. the books open in order: a boy who reads only one-beat words gets book 1 and nothing above it. */
const assert = require('assert');
const B = require('../public/brain.js'), Lib = require('../public/library.js');
let fails = 0; const bad = m => { fails++; console.log('FAIL', m); };
const V = {'\u05B8':'aw','\u05B7':'a','\u05B6':'e','\u05B5':'ay','\u05B4':'ee','\u05B9':'o','\u05BB':'oo','\u05B2':'a','\u05B1':'e','\u05B3':'o','\u05C7':'o'};
const cons = (b,m) => { if('בכפת'.includes(b)) b = m.includes('\u05BC') ? b+'\u05BC' : b; if(b==='ש') b = m.includes('\u05C1') ? 'שׁ' : 'שׂ';
  if(b==='ו') return 'v'; if(b==='י') return 'y'; if(b==='ה') return 'h'; const L=B.L[b]; if(!L) throw new Error('no letter '+b); return L.v; };
// spell a word back, sound by sound, the plain Ashkenazi way
function spell(w){
  if(w==='ה׳') return 'hashem';
  const C = Lib.clusters(Lib.KATAN_WORDS.includes(w) ? w.replace('\u05B8','\u05C7') : w); let out='';
  // a Kometz before a quiet Sheva is short, "o": the dot in the ב ג ד כ פ ת after the Sheva shows it is quiet (צָרְכִּי "tzor-ki")
  const quietAfter = new Set(); C.forEach((c,i)=>{ const n=C[i+1], n2=C[i+2]; if(c.m.includes('\u05B8') && n && n.m.includes('\u05B0') && n2 && 'בגדכפת'.includes(n2.b) && n2.m.includes('\u05BC')){ c.m=c.m.replace('\u05B8','\u05C7'); quietAfter.add(i+1); } });
  for(let i=0;i<C.length;i++){ const {b,m}=C[i], n=C[i+1], dag=m.includes('\u05BC'), vk=[...m].find(x=>V[x]);
    if(b==='ו' && !vk && dag && (i===0 || !/[\u05B0-\u05BB\u05C7]/.test(C[i-1].m))){ out+='oo'; continue; }               // shuruk
    if(b==='ו' && m==='\u05B9' && i>0 && !/[\u05B0-\u05BB\u05C7]/.test(C[i-1].m)){ out+='o'; continue; }                   // cholam male
    const yv = n && n.b==='ו' && (n.m==='\u05BC' || n.m==='\u05B9');                                                         // יוּ: Yud is a letter
    if(b==='י' && !m && i>0 && /[\u05B4\u05B5\u05B6]/.test(C[i-1].m)) { if(!yv) continue; }                                            // helper Yud
    if(b==='י' && !m && i>0 && /[\u05B7\u05B8]/.test(C[i-1].m) && !yv){ out+= (n&&n.b==='ו'&&!n.m) ? (i++, 'v') : 'i'; continue; } // ai, awv
    if('אה'.includes(b) && !m && i>0 && !yv) continue;                                                                             // quiet
    if(!n && 'חע'.includes(b) && m.includes('\u05B7') && i>0){ out += 'a'+cons(b,m); continue; }                    // Pasach at the end: said first
    out += cons(b,m);
    if(vk) out += V[vk];
    else if(m.includes('\u05B0') && i===0) out += "'";
    // a Sheva in the middle after a long nekudah or under a doubled letter is said ("sh'")
    else if(m.includes('\u05B0') && i>0 && !quietAfter.has(i) && (dag || /[\u05B8\u05B5\u05B9]/.test(C[i-1].m) || C[i-1].m.includes('\u05B0'))) out += "'";
    if(n && n.b==='ו' && n.m==='\u05B9' && vk){ /* the next Vav is a letter */ }
  }
  return out; }
// compare loosely: no hyphens or marks, doubled letters once, short sounds the same however written
const norm = s => s.toLowerCase().replace(/(a|e)h(?=[-' ]|$)/g,'$1').replace(/[()\-' ]/g,'').replace(/ee/g,'i').replace(/(sh|ch|ts)\1/g,'$1').replace(/(.)\1+/g,'$1');   // a doubled letter (dagesh) is written twice: hash-sha-ar
let words = 0;
Lib.BOOKS.forEach(b => b.L.forEach(l => {
  if(l.words.length !== l.sounds.length) bad(`${b.id}: ${l.words.length} words but ${l.sounds.length} sounds: ${l.he}`);
  l.words.forEach((w,i) => { words++;
    let a; try { a = Lib.analyze(w); } catch(e) { return bad(`${b.id}: ${e.message}`); }
    const got = norm(spell(w)), want = norm(l.sounds[i]||'');
    if(got !== want) bad(`${b.id}: ${w} is spelled "${spell(w)}" but the sound says "${l.sounds[i]}"`);
    // strict (the loose compare above writes a doubled letter once): a letter with a dagesh right after a nekudah is said twice,
    // and its sound shows it across the hyphen: hash-sha-ar, kid-doosh, hay-yom (SECOND EYE on HEBREW-PROOF, 2026-12-18: הַיּוֹם was "ha-yom")
    const cs = w.normalize('NFD').match(/[\u05D0-\u05EA][\u0591-\u05C7]*/g) || [], snd = String(l.sounds[i]||'').toLowerCase();
    cs.forEach((c, k) => { const ch = c[0], m = c.slice(1); if(!k || !m.includes('\u05BC') || !Object.keys(V).some(v => cs[k-1].includes(v))) return;
      if(ch==='ו' && !Object.keys(V).some(v => m.includes(v))) return;   // a Shuruk, not a doubled Vov
      if(ch==='ה' && k===cs.length-1) return;   // a Hei that is heard at the end
      const x = ch==='י' ? '[iy]' : cons(ch, m).replace(/[^a-z]/g,'');
      if(!new RegExp(x+"-'?"+(ch==='י'?'y':x)).test(snd)) bad(`${b.id}: ${w}: the ${B.L[ch]?B.L[ch].n||ch:ch} with a dagesh is said twice, but the sound "${l.sounds[i]}" says it once`); });
  });
  if(/יהוה|יְהוָה|אֱלֹהִ|אֱלֹהֵ|אֱלֹהֶ|אֲדֹנָי|אֲדֹנָ/.test(l.he.replace(/[\u0591-\u05AF]/g,''))) bad(`${b.id}: a form of the Divine Name in ${l.he}`);
  if(!l.mean || l.mean.split(' ').length > 14) bad(`${b.id}: meaning missing or too long: ${l.he}`);
}));
// the books open in order
const S = {items:{}}, K = B.Brain(S), day = 20000, right = id => { for(let k=0;k<3;k++) K.record(id,true,null,500,day-10+k*3,'test'); };
K.BANK.filter(i=>i.step==='let'||i.step==='nek').forEach(i=>right(i.id));
let sh = Lib.shelf(K); assert.ok(sh.every(x=>!x.open), 'letters and nekudos alone open no book (no closed words yet)');
K.BANK.filter(i=>i.step==='closed').slice(0,4).forEach(i=>right(i.id)); sh = Lib.shelf(K);
assert.deepStrictEqual(sh.filter(x=>x.open).map(x=>x.b.id), ['kometz1','kometz2','moves','clouds','cloud','short','short2','smallgan','two','two2','boy','king'], 'closed words open the first twelve books (the Kometz books first)');
K.BANK.filter(i=>i.step==='sheva').slice(0,4).forEach(i=>right(i.id)); sh = Lib.shelf(K);
assert.ok(sh.find(x=>x.b.id==='garden').open && sh.find(x=>x.b.id==='garden').lines.length===7, 'Sheva at the start opens "In the garden" without its Vav line');
assert.ok(!sh.find(x=>x.b.id==='brachos').open && !sh.find(x=>x.b.id==='morning').open, 'siddur books wait');
assert.strictEqual(Lib.nextBook(sh).b.id, 'kometz1');
assert.ok(!sh.find(x=>x.b.id==='many').open, '"Many things" waits for the helper Yud');
['long','sheva2','vav','yud'].forEach(st=>K.BANK.filter(i=>i.step===st).slice(0,4).forEach(i=>right(i.id))); sh = Lib.shelf(K);
assert.ok(sh.find(x=>x.b.id==='many').open && !sh.find(x=>x.b.id==='friends').open, 'the helper Yud opens "Many things"; "Good friends" waits for Chataf');
['quiet','chataf'].forEach(st=>K.BANK.filter(i=>i.step===st).slice(0,4).forEach(i=>right(i.id))); sh = Lib.shelf(K);
assert.ok(sh.find(x=>x.b.id==='friends').open, 'Chataf opens "Good friends"');
assert.ok(!sh.find(x=>x.b.id==='sukkah').open && !sh.find(x=>x.b.id==='moon').open, 'the Dagesh and end-Pasach books wait');
K.BANK.filter(i=>i.step==='dagesh').slice(0,4).forEach(i=>right(i.id)); sh = Lib.shelf(K);
assert.ok(sh.find(x=>x.b.id==='sukkah').open && !sh.find(x=>x.b.id==='moon').open, 'A dot that works twice opens "In the sukkah"; "A happy boy" waits for Pasach at the end');
K.BANK.filter(i=>i.step==='endpasach').slice(0,4).forEach(i=>right(i.id)); sh = Lib.shelf(K);
assert.ok(sh.find(x=>x.b.id==='moon').open, 'Pasach at the end opens "A happy boy"');
assert.ok(!sh.find(x=>x.b.id==='adon').open && !sh.find(x=>x.b.id==='shachar').open, 'Adon Olam and the morning brachos wait for whole siddur lines');
{ /* THE ONE SYSTEM (REVIEW 2026-12-17): the shelf a boy sees on each course lesson. A book with a Kometz Katan word waits for the Kometz Katan
     lesson; a siddur book (ה׳, ָיו, whole lines) waits until a Siddur Palace lesson is behind him (the course alone reads ה׳ as a plain Hei). */
  const C = require('../public/course.js'), kat = C.SEQ.findIndex(s=>s.id==='n:katan'), ph = C.SEQ.findIndex(s=>/^ph:/.test(s.id));
  const when = id => { for (let at=1; at<=C.SEQ.length; at++) if (Lib.shelfAt(C, at).find(x=>x.b.id===id).open) return at; return -1; };
  ['brachos','morning','adon','shachar','shema'].forEach(id=>{ const at=when(id); if (!(at > ph)) { fails++; console.log('FAIL', id, 'opens at lesson', at, '(the Siddur Palace starts at', ph+')'); } });
  Lib.BOOKS.filter(b=>b.L.some(l=>l.words.some(w=>Lib.analyze(w).needs.includes('katan')))).forEach(b=>{ const at=when(b.id), x=at>0&&Lib.shelfAt(C,at).find(x=>x.b.id===b.id);
    if (x && at <= kat+1 && x.lines.some(l=>l.words.some(w=>Lib.analyze(w).needs.includes('katan')))) { fails++; console.log('FAIL', b.id, 'shows a Kometz Katan word before its lesson'); } });
  ['kometz1','short','garden','many','sukkah'].forEach(id=>{ const at=when(id); if (!(at > 0 && at <= ph)) { fails++; console.log('FAIL', id, 'opens at', at); } });
  // MORE-READING (2026-12-18): the shelf is never empty for long. PART D MOVE (LADDER 2026-12-20): every word ends open until closed
  // endings (land 7), so two open books come first (once quiet letters are taught, and once Tzeirei and Segol are met); the closed-word books open with n:closed
  const id = x => C.SEQ.findIndex(s=>s.id===x)+1;
  [['open1',id('n:quiet')],['open2',id('n:tzeirei+segol')],['moves',id('n:closed')],['clouds',id('n:closed')],['cloud',id('n:closed')],['smallgan',id('n:closed')],['city',id('n:closed')],['lion',id('n:endpasach')],['every',id('ph:0')]].forEach(([id,want])=>{ const at=when(id); if (at !== want) { fails++; console.log('FAIL', id, 'opens at', at, 'not', want); } });
  console.log('  course shelf:', Lib.BOOKS.map(b=>b.id+'@'+when(b.id)).join(' ')); }
console.log(fails ? `library: ${fails} problem(s)` : `library: OK (${Lib.BOOKS.length} books, ${words} words, every sound spelled back)`);
process.exit(fails ? 1 : 0);
