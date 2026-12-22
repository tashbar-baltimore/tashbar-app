/* Kriyah Kingdom: THE COURSE (COURSE-PLAN.md). A real Ashkenazi Kriyah program, one new sound at a time.
   HoS 2026-12-16: "make the curriculum incredible ... so deep, so amazing, so ambitious". It replaces "all the letters,
   then all the nekudos" with Orton-Gillingham synthetic reading: from the very first lesson he reads beats, and every word
   he sees is made ONLY of what he has learned (checked here, by code, from the word's own letters and nekudos).
   Every lesson: review -> meet the new sound (memory picture, story) -> I do -> we do -> you do -> real words -> a game -> check.
   He moves on only when the check shows he has it (mastery). Shared by the site (browser) and the tests (Node). */
(function(root){
"use strict";
/* ---------- sounds (Ashkenazi, as taught in cheder) ---------- */
const V = {'א':'','בּ':'b','ב':'v','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'ch','ט':'t','י':'y','כּ':'k','כ':'ch','ך':'ch','ל':'l','מ':'m','ם':'m','נ':'n','ן':'n','ס':'s','ע':'','פּ':'p','פ':'f','ף':'f','צ':'tz','ץ':'tz','ק':'k','ר':'r','שׁ':'sh','שׂ':'s','תּ':'t','ת':'s'};
const NAME = {'א':'Alef','בּ':'Beis','ב':'Veis','ג':'Gimmel','ד':'Daled','ה':'Hei','ו':'Vov','ז':'Zayin','ח':'Ches','ט':'Tes','י':'Yud','כּ':'Kaf','כ':'Chaf','ך':'Chaf at the end','ל':'Lamed','מ':'Mem','ם':'Mem at the end','נ':'Nun','ן':'Nun at the end','ס':'Samech','ע':'Ayin','פּ':'Pei','פ':'Fei','ף':'Fei at the end','צ':'Tzadik','ץ':'Tzadik at the end','ק':'Kuf','ר':'Reish','שׁ':'Shin','שׂ':'Sin','תּ':'Tuf','ת':'Suf'};
const NEK = {kometz:['ָ','Kometz','aw','aw'], pasach:['ַ','Pasach','ah','a'], segol:['ֶ','Segol','eh','e'], tzeirei:['ֵ','Tzeirei','ay','ay'], chirik:['ִ','Chirik','ee','i'], cholam:['ֹ','Cholam','o','o'], kubutz:['ֻ','Kubutz','oo','oo'], shuruk:['וּ','Shuruk','oo','oo'], sheva:['ְ','Sheva',"'","'"]};   // [mark, name, open sound, closed sound]
const MARK2NEK = {'ָ':'kometz','ַ':'pasach','ֶ':'segol','ֵ':'tzeirei','ִ':'chirik','ֹ':'cholam','ֺ':'cholam','ֻ':'kubutz','ְ':'sheva','ֱ':'chataf','ֲ':'chataf','ֳ':'chataf'};
const SOF = {'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'};
const RULES = {   // the reading rules, in a boy's words (what the General says), with an example
  closed:   {name:'A letter at the end', hint:'Last letter closes it', line:'A letter with no nekudah at the end closes the beat. אָב says "awv".', ex:'אָב'},   // only letters taught by lesson 3 (Alef, Veis, Kometz)
  quiet:    {name:'Quiet letters at the end', hint:'Quiet at the end', line:'An Alef or Hei at the end with no nekudah is quiet. מָה says "maw".', ex:'מָה'},
  yud:      {name:'The helper Yud', hint:'Yud just helps', line:'A Yud with no nekudah after Chirik or Tzeirei is quiet. It only helps: מִי says "mee".', ex:'מִי'},
  sheva:    {name:'Sheva at the start', hint:'A tiny quick sound', line:'A Sheva at the start is a tiny quick sound: בְּרָכָה says "b\'raw-chaw".', ex:'בְּרָכָה'},
  sheva2:   {name:'The quiet Sheva', hint:'Sheva stops the beat', line:'A Sheva in the middle, after a short sound, closes the beat: מִצְוָה says "mitz-vaw". Not before the same letter: הַלְלוּ says "ha-l\'loo". Not under a letter with a dot that works twice: that comes in the dot lesson.', ex:'מִצְוָה'},
  chataf:   {name:'Chataf', hint:'A quick short sound', line:'Two dots next to a nekudah: say that nekudah, very quick. אֲנִי says "a-nee".', ex:'אֲנִי'},
  endyud:   {name:'A Yud at the end that is said', hint:'The Yud says y', line:'A Yud at the end after Pasach, Kometz or Cholam is said: חַי says "chai".', ex:'חַי'},
  mapik:    {name:'A Hei with a dot at the end', hint:'Say the h', line:'A Hei with a dot inside, at the end, is said: לָהּ says "lawh". With no dot it stays quiet.', ex:'לָהּ'},
  yo:       {name:'Kometz, Yud and Vov at the end', hint:'It says awv', line:'Kometz, then Yud and Vov at the end, says "awv": עָלָיו says "aw-lawv".', ex:'עָלָיו'},
  ui:       {name:'Shuruk and a Yud at the end', hint:'It says ooy', line:'A Shuruk with a Yud after it says "ooy": קָנוּי says "kaw-nooy".', ex:'קָנוּי'},
  endpasach:{name:'Pasach at the end', hint:'Ah before the end', line:'A Pasach under the last Ches or Ayin, after an ee, ay, o or oo sound, is said first: רוּחַ says "roo-ach".', ex:'רוּחַ'},
  dagesh:   {name:'The dot that works twice', hint:'The dot works twice', line:'A dot right after a nekudah closes one beat and starts the next: אִמָּא says "im-maw". After a Sheva it does not: מִדְבָּר says "mid-bawr". A Sheva under that dotted letter is said: דִּבְּרוּ says "dib-b\'roo". A dot in a Vav with no nekudah is a Shuruk (וּ); צִוָּה says "tziv-vaw".', ex:'אִמָּא'},
  katan:    {name:'Kometz Katan', hint:'Short Kometz says o', line:'In some words the Kometz is short and says "o": כָּל says "kol".', ex:'כָּל'}
};
const KATAN = new Set(['כָּל','חָכְמָה','קָרְבָּן','אָזְנַיִם','חָפְשִׁי','חָדְשִׁי'].map(w=>w.normalize('NFC')));   // every Kometz Katan word in the lists (= KATW in tools/item-check.js) (REVIEW)
const BAD = /יה|אל(?![א-ת])|^אֵל|שד[י]/;   // never make a holy name by chance in a made-up beat
/* never a made-up word that sounds like something rude in English, Hebrew or Yiddish (checked on each beat and on the whole word) */
const RUDE = /^(pee|pi|pis|pish|piss|poo|poop|pu|kak|ka-?ka|kaki|drek|dreck|shit|sheet|shmuk|shmok|putz|potz|pots|koos|kus|kos|fak|fuk|fook|dik|deek|dick|sex|seks|tuch|tooch|toosh|zib|zeeb|nawt-?zee|na-?tzee|dam|damn|dawm|hel|ass|as|azz|bum|but|butt)$/;
const rude = say => { const w = String(say).toLowerCase().replace(/[^a-z' -]/g,''); return RUDE.test(w.replace(/[-' ]/g,'')) || w.split(/[-' ]+/).some(x=>RUDE.test(x)); };

/* ---------- what a written word asks of a reader ---------- */
const isLet = ch => ch >= 'א' && ch <= 'ת';
function clusters(w){ const out=[]; for(const ch of w.normalize('NFC')){ if(isLet(ch)) out.push({b:ch, m:''}); else if(out.length && ch>='֑' && ch<='ׇ') out[out.length-1].m+=ch; } return out; }
const vowelOf = m => { for(const ch of m) if(MARK2NEK[ch]) return MARK2NEK[ch]; return null; };
/* need(word): every letter, nekudah and rule a boy must know to read it. Returns a Set of tokens. */
function need(word){
  const N = new Set(), words = word.split(/\s+/).filter(Boolean);
  for(const w of words){ const cs = clusters(w); if(KATAN.has(w.normalize('NFC'))) N.add('katan');
    const vavVowel = c => c && c.b==='ו' && !/[\u05B0-\u05B8\u05BB]/.test(c.m) && (c.m.includes('\u05B9') || c.m.includes('\u05BC'));
    cs.forEach((c,i) => { const {b,m}=c, dot=m.includes('\u05BC'), v=vowelOf(m), last=i===cs.length-1, prev=cs[i-1], pv=prev&&(vowelOf(prev.m)||(vavVowel(prev)?'cholam':null));
      if(!v && !last && b!=='ו' && vavVowel(cs[i+1])){ let id=b; if(b==='ש') id=m.includes('\u05C2')?'שׂ':'שׁ'; else if('בכפת'.includes(b)) id=dot?b+'\u05BC':b; N.add(id); return; }
      if(b==='ו' && !v && m.includes('ֹ')){ N.add('cholamvav'); N.add('cholam'); return; }   // וֹ
      if(b==='ו' && m.includes('ֹ') && !/[ְ-ָֻ]/.test(m)){ N.add('cholamvav'); N.add('cholam'); return; }
      if(b==='ו' && dot && !/[ְ-ֹֻ]/.test(m)){ N.add('shuruk'); return; }               // וּ
      if(b==='י' && !v && !dot && pv && ['chirik','tzeirei','segol'].includes(pv)){ N.add('yud'); return; }   // the helper Yud
      if(b==='י' && !v && !dot && last && prev && prev.b==='ו' && prev.m.includes('\u05BC') && !/[\u05B0-\u05BB]/.test(prev.m)){ N.add('ui'); return; }   // וּי says ooy (Part E)
      if(b==='י' && !v && !dot && last && pv && ['pasach','kometz','cholam'].includes(pv)){ N.add('endyud'); return; }   // a Yud at the end that is said: חַי, גּוֹי (Part E)
      if(b==='י' && !v && !dot && i+1===cs.length-1 && cs[i+1].b==='ו' && !cs[i+1].m && pv==='kometz'){ N.add('yo'); return; }   // ָיו says awv (Part E)
      if(b==='ו' && last && !m && prev && prev.b==='י' && !prev.m && i>=2 && vowelOf(cs[i-2].m)==='kometz') return;
      if(b==='ה' && dot && last){ N.add('mapik'); return; }   // a Hei with a dot at the end is said: לָהּ (Part E)
      if((b==='א'||b==='ה') && !v && !dot && i>0){ N.add('quiet'); return; }                          // quiet at the end (or in the middle)
      let id = b;
      if(b==='ש') id = m.includes('ׂ') ? 'שׂ' : 'שׁ';
      else if('בכפת'.includes(b)) id = dot ? b+'ּ' : b;
      N.add(id);
      if(v==='chataf'){ N.add('chataf'); const base = m.includes('ֱ')?'segol':m.includes('ֲ')?'pasach':'kometz'; N.add(base); }
      else if(v==='sheva'){ if(b==='ך') N.add('kaf-sheva'); else if(i===0 || (prev && vowelOf(prev.m)==='sheva')) N.add('sheva'); else N.add('sheva2'); }
      else if(v){ N.add(v); if(last && v==='pasach' && (b==='ח'||b==='ע') && i>0) N.add('endpasach'); }
      else if(last) N.add('closed');
      else if(!'אהוי'.includes(b)) N.add('sheva2');   // a letter with nothing under it in the middle: read it as closing the beat
    }); if(DOUBLE(w)) N.add('dagesh'); }   // a dot right after a nekudah makes the letter work twice (אִמָּא): the dagesh lesson
  return N;
}
const can = (word, K) => { for(const t of need(word)) if(!K.has(t)) return false; return true; };

/* ---------- the course: 9 lands, one new thing a lesson ----------
   n: what is new. hook: what the General says to open the lesson. land: which castle of the kingdom map. */
const LANDS = [   // HoS 2026-12-17: "Why doesn't it start with Aleph Beis the first level ... and grow": the Alef-Beis in order, each letter read with Kometz the day he meets it
  {id:'fortress',name:'The Letter Fortress',   pic:'kk-fortress', line:'Alef, Beis and on! Every letter reads with Kometz.'},
  {id:'fortress2',name:'The Fortress Bridge',  pic:'kk-bridge',   line:'Yud to Samech: the middle of the Alef-Beis.'},
  {id:'letters3', name:'The Golden Gate',      pic:'kk-gate',     line:'Ayin to Suf: the end of the Alef-Beis!'},
  {id:'tower',   name:'The Nekudos Tower',     pic:'kk-tower',    line:'Every floor of the tower is a new nekudah.'},
  {id:'tower2',  name:'The Tower Garden',      pic:'kk-tower',    line:'Chirik, Tzeirei and Segol: ee, ay and eh.'},
  {id:'tower3',  name:'The Tower Top',         pic:'kk-tower',    line:'Cholam and the two Oo sounds.'},
  {id:'bridge',  name:'The Bridge of Beats',   pic:'kk-bridge',   line:'Sheva: the beats join into long words.'},
  {id:'secrets', name:'The Hall of Secrets',   pic:'kk-secrets',  line:'Every door here hides a reading secret.'},
  {id:'siddur',  name:'The Siddur Palace',     pic:'kk-siddur',   line:'Now you read real tefillah, smooth and proud.'},
  {id:'chumash', name:'The Chumash Hall',      pic:'kk-siddur',   line:'The Torah itself: Bereishis, day by day.'}   // PROMPT 5b: the top of the ladder (its own picture waits on FRONT; the Siddur Palace's until then)
];
// the listening games (clap the beats, the first sound, push the sounds together) live in the Warm-up Garden, not on the road
const EARLAND = {id:'garden', name:'The Listening Garden', pic:'kk-garden', line:'Train your ears. No page here!'};
const EARS = [
  {ear:'clap',  t:'Clap the beats',     hook:'Clap with me! Every beat gets one clap.'},
  {ear:'first', t:'The first sound',     hook:'Listen to the very first sound of a word.'},
  {ear:'blend', t:'Push the sounds together', hook:'I say the sounds apart. You push them together!'}
].map(s=>Object.assign({u:-1, id:'ear:'+s.ear}, s));
const L = (u, n, hook, t) => ({u, n:[].concat(n), hook, t});
const CMP = (u, key, pairs, t, hook) => ({u, key, n:[], cmp:pairs, t, hook});   // side by side (cmp:) or every letter (a:all): "point to" and name cards, nothing new
const SET = (u, key, v, c, t) => ({u, key, n:[], set:{v, c}, t, hook:t+'!'});   // a set: the step's vowels with more letters (their beats are taught here)
const SEQ = [
  // THE 2.0 KRIYAH PLAN (HoS 2026-12-20; docs/kriah/LADDER.md). Part A: the letters alone, by shape and name, a few a lesson;
  // look-alikes in different lessons first, then side by side (cmp:); each end letter beside its letter; then the dot pairs.
  // 0 The Letter Fortress: Alef to Tes
  L(0, ['א','בּ'], 'Alef and Beis. Look at them!', 'Meet Alef and Beis'),
  L(0, ['ג','ד'], 'Gimmel has a foot. Daled has a corner.'),
  L(0, ['ה','ו'], 'Hei has a window. Vov is a line.'),
  L(0, ['ז','ח'], 'Zayin wears a hat. Ches is closed.'),
  L(0, 'ט',   'Tes is a basket.'),
  CMP(0, 'cmp:ו+ז', [['ו','ז']], 'Side by side: Vov and Zayin', 'Vov or Zayin? Look at the hat!'),
  {u:0, check:true, t:'The Fortress gate', hook:'Show me the letters. The gate opens!'},
  // 1 The Fortress Bridge: Yud to Samech
  L(1, ['י','כּ','ך'], 'Yud is tiny. Kaf is round.'),
  L(1, ['ל','מ','ם'], 'Lamed is tall. Mem has two forms.'),
  L(1, ['נ','ן'], 'Nun bows. At the end it stands tall.'),
  L(1, 'ס',   'Samech is round all around.'),
  CMP(1, 'cmp:בּ+כּ', [['בּ','כּ'],['ג','נ'],['ט','מ']], 'Side by side: Beis and Kaf', 'Look close. Which one is it?'),
  CMP(1, 'cmp:ן+ם', [['ו','ז','ן'],['ס','ם']], 'Side by side: Nun and Mem at the end', 'Look close. Which one is it?'),
  {u:1, check:true, t:'The Bridge gate', hook:'Show me them all. Cross the bridge!'},
  // 2 The Golden Gate: Ayin to Tuf, then the dot pairs
  L(2, ['ע','פּ','ף'], 'Ayin, Pei, and Fei at the end.'),
  L(2, ['צ','ץ','ק'], 'Tzadik has a straight back.'),
  L(2, ['ר','שׁ'], 'Reish is round. Shin has three heads.'),
  L(2, 'תּ',  'Tuf has two legs and a dot.'),
  CMP(2, 'cmp:ר+ת', [['ד','ר'],['ה','ח','תּ'],['ע','צ']], 'Side by side: Daled and Reish', 'Look close. Which one is it?'),
  L(2, ['ב','כ'], 'No dot! Veis and Chaf.', 'Dot or no dot: Veis and Chaf'),
  L(2, ['פ','ת','שׂ'], 'No dot: Fei, Suf. Dot on the left: Sin.', 'Dot or no dot: Fei, Suf and Sin'),
  {u:2, check:true, t:'The Golden Gate', hook:'Show me every letter. The gate opens!'},
  // Part B (docs/kriah/LADDER.md): each step goes through the whole Alef-Beis in short sets (S(): the vowels and the letters of the set).
  // 3 The Nekudos Tower: Kometz and Pasach together, then the first real words
  Object.assign(L(3, ['kometz','pasach'], 'Kometz and Pasach. Now you read!', 'Meet Kometz and Pasach'), {set:{v:['kometz','pasach'], c:['א','בּ','ג','ד','ה']}}),
  SET(3, 'set:b1:2', ['kometz','pasach'], ['ו','ז','ח','ט'], 'Kometz and Pasach: Vov to Tes'),
  SET(3, 'set:b1:3', ['kometz','pasach'], ['י','כּ','ך','ל','מ','נ','ס'], 'Kometz and Pasach: Yud to Samech'),
  SET(3, 'set:b1:4', ['kometz','pasach'], ['ע','פּ','צ','ק','ר','שׁ','תּ'], 'Kometz and Pasach: Ayin to Tuf'),
  SET(3, 'set:b1:5', ['kometz','pasach'], ['ב','כ','פ','ת','שׂ'], 'Kometz and Pasach: no dot'),
  L(3, 'quiet','Quiet letters at the end. Shhh!'),
  {u:3, key:'set:b1:words', n:[], words:true, t:'First real words', hook:'Real words! You can read them!'},   // Part B: the first "I can read!" (nothing new: real words, each with its meaning)
  {u:3, check:true, t:'The Tower door', hook:'Read these. The Tower opens!'},
  // 4 The Tower Garden: Chirik, then Tzeirei and Segol (FIX-PROMPT GATE 2, 12-20: Chirik moved here from land 3 so lands 3 and 4 have 8 lessons each; ids unchanged)
  Object.assign(L(4, 'chirik', 'Chirik: one little dot. ee!'), {set:{v:['chirik'], c:['א','בּ','ג','ד','ה','ו','ז','ח','ט']}}),   // Part B step 2: Chirik with Alef to Tes
  SET(4, 'set:b2:2', ['chirik'], ['י','כּ','ל','מ','נ','ס','ע','צ','ק','ר','שׁ','תּ','ב','כ','פ','ת','שׂ'], 'Chirik: Yud to Tuf'),   // no Pei: pee alone is not a card (tools/item-check.js RUDE); פִּ is read in פִּיל (set:b2:words)
  L(4, 'yud',  'A Yud that just helps!'),
  {u:4, key:'set:b2:words', n:[], words:true, t:'Words with Chirik', hook:'More real words! You can read them!'},
  Object.assign(L(4, ['tzeirei','segol'], 'Tzeirei says ay. Segol says eh!', 'Meet Tzeirei and Segol'), {set:{v:['tzeirei','segol'], c:['א','בּ','ג','ד','ה','ו','ז','ח','ט']}}),   // Part B step 3
  SET(4, 'set:b3:2', ['tzeirei','segol'], ['י','כּ','ל','מ','נ','ס','ע','פּ','צ','ק','ר','שׁ','תּ','ב','כ','פ','ת','שׂ'], 'Tzeirei and Segol: Yud to Tuf'),
  {u:4, key:'set:b3:words', n:[], words:true, t:'Words with Tzeirei and Segol', hook:'Real words! The helper Yud after Tzeirei too!'},
  {u:4, check:true, t:'The Tower Garden gate', hook:'Show me ee, ay and eh!'},
  // 5 The Tower Top: Cholam, and the Oo sounds
  Object.assign(L(5, 'cholam', 'Cholam: a dot up high. o!'), {set:{v:['cholam'], c:['א','בּ','ג','ד','ה','ז','ח','ט']}}),   // Part B step 4 (no Vov: וֹ is the Vov-vowel, next lesson)
  SET(5, 'set:b4:2', ['cholam'], ['י','כּ','ל','מ','נ','ס','ע','פּ','צ','ק','ר','שׁ','תּ','ב','כ','פ','ת','שׂ'], 'Cholam: Yud to Tuf'),
  L(5, 'cholamvav','A Vov with a dot on top: o!'),   // step 5
  Object.assign(L(5, ['kubutz','shuruk'], 'Kubutz and Shuruk both say oo!', 'Meet Kubutz and Shuruk'), {set:{v:['kubutz','shuruk'], c:['א','בּ','ג','ד','ה','ז','ח','ט']}}),   // step 6 (no Vov: a Vov with Shuruk is not a beat he reads)
  SET(5, 'set:b6:2', ['kubutz','shuruk'], ['י','כּ','ל','מ','נ','ס','ע','צ','ק','ר','שׁ','תּ','ב','כ','פ','ת','שׂ'], 'Kubutz and Shuruk: Yud to Tuf'),   // no Pei with a dot: "poo" alone is never a card
  {u:5, key:'set:b6:words', n:[], words:true, t:'Words with every nekudah', hook:'Real words with every nekudah!'},
  {u:5, check:true, t:'The Tower top', hook:'Read from the tower top!'},
  // 6 The Bridge of Beats: Sheva
  Object.assign(L(6, 'sheva',  'Sheva: a tiny, quick sound.'), {names:true}),   // Part B step 7 (names under the letters)
  Object.assign(L(6, 'chataf', 'Chataf: a quick nekudah!'), {names:true}),        // step 8 (LADDER: moved here from land 7)
  /* Part C (KRIYAH-PLAN, LADDER land 6): one letter a lesson with every nekudah in mixed order, then open words of it and the letters before it;
     the dot pair sits in its letter's lesson, Alef in the Beis lesson (no word is made of Alef alone). Nothing new: names under the letters. */
  {u:6, key:'c:א+ב', n:[], words:true, part:'C', t:'Every nekudah: Alef and Beis', hook:'Alef and Beis with every nekudah!'},
  {u:6, key:'c:ג', n:[], words:true, part:'C', t:'Every nekudah: Gimmel', hook:'Gimmel with every nekudah!'},
  {u:6, key:'c:ד', n:[], words:true, part:'C', t:'Every nekudah: Daled', hook:'Daled with every nekudah!'},
  {u:6, key:'c:ה', n:[], words:true, part:'C', t:'Every nekudah: Hei', hook:'Hei with every nekudah!'},
  {u:6, key:'c:ו', n:[], words:true, part:'C', t:'Every nekudah: Vov', hook:'Vov with every nekudah!'},
  {u:6, key:'c:ז', n:[], words:true, part:'C', t:'Every nekudah: Zayin', hook:'Zayin with every nekudah!'},
  {u:6, key:'c:ח', n:[], words:true, part:'C', t:'Every nekudah: Ches', hook:'Ches with every nekudah!'},
  {u:6, key:'c:ט', n:[], words:true, part:'C', t:'Every nekudah: Tes', hook:'Tes with every nekudah!'},
  {u:6, key:'c:י', n:[], words:true, part:'C', t:'Every nekudah: Yud', hook:'Yud with every nekudah!'},
  {u:6, key:'c:כ', n:[], words:true, part:'C', t:'Every nekudah: Kaf', hook:'Kaf with every nekudah!'},
  {u:6, key:'c:ל', n:[], words:true, part:'C', t:'Every nekudah: Lamed', hook:'Lamed with every nekudah!'},
  {u:6, key:'c:מ', n:[], words:true, part:'C', t:'Every nekudah: Mem', hook:'Mem with every nekudah!'},
  {u:6, key:'c:נ', n:[], words:true, part:'C', t:'Every nekudah: Nun', hook:'Nun with every nekudah!'},
  {u:6, key:'c:ס', n:[], words:true, part:'C', t:'Every nekudah: Samech', hook:'Samech with every nekudah!'},
  {u:6, key:'c:ע', n:[], words:true, part:'C', t:'Every nekudah: Ayin', hook:'Ayin with every nekudah!'},
  {u:6, key:'c:פ', n:[], words:true, part:'C', t:'Every nekudah: Pei', hook:'Pei with every nekudah!'},
  {u:6, key:'c:צ', n:[], words:true, part:'C', t:'Every nekudah: Tzadik', hook:'Tzadik with every nekudah!'},
  {u:6, key:'c:ק', n:[], words:true, part:'C', t:'Every nekudah: Kuf', hook:'Kuf with every nekudah!'},
  {u:6, key:'c:ר', n:[], words:true, part:'C', t:'Every nekudah: Reish', hook:'Reish with every nekudah!'},
  {u:6, key:'c:ש', n:[], words:true, part:'C', t:'Every nekudah: Shin', hook:'Shin with every nekudah!'},
  {u:6, key:'c:ת', n:[], words:true, part:'C', t:'Every nekudah: Tuf', hook:'Tuf with every nekudah!'},
  {u:6, check:true, t:'Across the bridge', hook:'Long words! Cross the bridge!'},
  // 7 The Hall of Secrets: Part D (closed endings), then the rules
  {u:7, key:'d:1', ear:'closed', t:'Open or closed?', hook:'Listen! Does the word stay open?'},   // D1: ears only, no page (LADDER land 7)
  L(7, 'closed', 'The last letter closes it!'),
  {u:7, key:'d:3:kp', n:[], words:true, part:'D', t:'Closed words: Kometz and Pasach', hook:'Short words. A letter closes each one!'},   // D3: one vowel group at a time
  {u:7, key:'d:3:i', n:[], words:true, part:'D', t:'Closed words: Chirik', hook:'Closed words with Chirik!'},
  {u:7, key:'d:3:ey', n:[], words:true, part:'D', t:'Closed words: Tzeirei and Segol', hook:'Closed words with ay and eh!'},
  {u:7, key:'d:3:o', n:[], words:true, part:'D', t:'Closed words: Cholam', hook:'Closed words with o!'},
  {u:7, key:'d:3:u', n:[], words:true, part:'D', t:'Closed words: Kubutz and Shuruk', hook:'Closed words with oo!'},
  {u:7, key:'d:4', n:[], words:true, part:'D', t:'Closed words: all mixed', hook:'Every nekudah, every word closed!'},   // D4
  L(7, 'kaf-sheva','Chaf at the end: ch!'),
  {u:7, key:'d:6', n:[], words:true, part:'D', t:'Open or closed?', hook:'Open, then closed. Hear the difference!'},   // D6: the open beat, then its closed word, side by side
  {u:7, key:'d:7', n:[], words:true, part:'D', t:'Two beats, closed at the end', hook:'Two beats. The last one closes!'},   // D7
  {u:7, key:'d:8', n:[], words:true, part:'D', t:'Longer words', hook:'Long words! Open or closed at the end?'},   // D8: three beats and more, open ones mixed in
  {u:7, key:'d:9', n:[], words:true, part:'D', t:'Closed words together', hook:'Read them together, like a sentence!'},   // D9: short lines of real words
  L(7, 'sheva2', 'Sheva stops the beat!'),
  // Part E: special endings (LADDER land 7)
  L(7, 'endyud', 'A Yud at the end can talk: chai!'),
  L(7, 'mapik',  'A Hei with a dot says h!'),
  L(7, 'yo',     'Aw, Yud, Vov: it says awv!'),
  {u:7, key:'e:mid', n:[], words:true, part:'E', t:'Quiet in the middle', hook:'Shhh! Alef and Hei can hide in the middle too.'},   // e:mid: quiet א and ה inside a word (already a skill: quiet), its own words
  L(7, 'ui',     'Oo, or ooy? Look for the Yud!'),
  L(7, 'endpasach', 'Pasach at the end comes first: roo-ach!'),
  L(7, 'dagesh',    'A dot that works twice!'),
  L(7, 'katan',     'A secret: sometimes Kometz says o.'),
  {u:7, check:true, t:'The Hall of Secrets', hook:'You know every secret. Prove it!'},
  // 8 The Siddur Palace: real tefillah, smooth
  {u:8, key:'h:mix', n:[], words:true, part:'H', t:'Everything mixed', hook:'Every rule you know, all mixed up!'},   // Part H: everything mixed, before the siddur
  {u:8, phrase:0, t:'Modeh Ani',     hook:'The first words every morning.'},
  {u:8, phrase:1, t:'Modeh Ani, part 2', hook:'Now the end of Modeh Ani.'},
  {u:8, phrase:2, t:'Mah Tovu',      hook:'What we say walking into shul.'},
  {u:8, phrase:3, t:'Torah Tziva',   hook:'The first pasuk a child learns.'},
  {u:8, check:true, t:'The Siddur Palace', hook:'Read like a real Yid in shul!'},
  // 9 The Chumash Hall: Bereishis 1:1-10 and 1:13. READY, NOT ON THE ROAD YET (12-18): 1:11-12 and 1:14-19, checked mark by mark against a
  // second text (PESUKIM below, lists ch:4-ch:6 in course-items.js). To add: ch:3 ps [9,10], then {chumash:4, ps:[11,12,13]}, {5, [14,15,16]},
  // {6, [17,18,19]}. Waits on: the checkup is at its 80-card cap (tests/sim-system.js 4d) and asks one pasuk per chumash lesson. Lists: ITEMS' CHUMASH
  {u:9, chumash:0, ps:[1,2],     t:'Bereishis',          hook:'The first words of the Torah!'},
  {u:9, chumash:1, ps:[3,4,5],   t:'Day one: light',     hook:'Let there be light!'},
  {u:9, chumash:2, ps:[6,7,8],   t:'Day two: the sky',   hook:'Water above, water below.'},
  {u:9, chumash:3, ps:[9,10,13], t:'Day three: dry land', hook:'The water gathers. Dry land!'},
  {u:9, check:true, t:'The Chumash Hall', hook:'Read Bereishis like a talmid!'}
].map((s,i)=>Object.assign({i, id:keyOf(s)}, s, s.n&&s.n.length?{t:s.t||titleOf(s.n)}:{}));
function keyOf(s){ return s.key ? s.key : s.n ? 'n:'+s.n.join('+') : s.ear ? 'ear:'+s.ear : s.phrase!=null ? 'ph:'+s.phrase : s.chumash!=null ? 'ch:'+s.chumash : 'check:'+LANDS[s.u].id; }
function titleOf(n){ const k=n[n.length-1]; if(NEK[k]) return 'Meet '+NEK[k][1]; if(RULES[k]) return RULES[k].name; if(k==='cholamvav') return 'Vov with a dot on top'; if(k==='kaf-sheva') return 'Chaf at the end with a Sheva';
  const ns=n.map(x=>NEK[x]?NEK[x][1]:NAME[x]); return 'Meet '+(ns.length>1 ? ns.slice(0,-1).join(', ')+' and '+ns[ns.length-1] : NAME[k]); }

/* ---------- real words, each with how it sounds and what it means (no holy names) ---------- */
const WORDS = [
 ['שָׁם','shawm','there'],['מָר','mawr','bitter'],['רָם','rawm','high'],['תָּם','tawm','whole and simple'],['שָׁר','shawr','he sings'],['מָן','mawn','the mon in the midbar'],
 ['רָן','rawn','sings with joy'],['דָּן','Dawn','Dan, a shevet'],['הָר','hawr','a mountain'],['שָׁפָן','shaw-fawn','a rock badger (in the Torah)'],['מָשָׁל','maw-shawl','a mashal'],['בָּרָד','baw-rawd','hail'],
 ['דָּר','dawr','lives'],['הָדָר','haw-dawr','beauty'],['נָהָר','naw-hawr','a river'],['דַּל','dal','poor'],['בַּר','bar','a son (bar mitzvah)'],['אָמַר','aw-mar','he said'],['אַל','al','do not'],
 ['גַּם','gam','also'],['דָּג','dawg','a fish'],['אָדָם','aw-dawm','a person'],['חַם','cham','hot'],['קַר','kar','cold'],['טַל','tal','dew'],['סַל','sal','a basket'],['עַם','am','a nation'],
 ['שַׁעַר','sha-ar','a gate'],['נַעַר','na-ar','a boy'],['גַּן','gan','a garden'],['צַד','tzad','a side'],['יָם','yawm','the sea'],['יָד','yawd','a hand'],['חַג','chag','a Yom Tov'],['קָם','kawm','got up'],
 ['קַל','kal','easy'],['מָה','maw','what'],['בָּא','baw','came'],['אַתָּה','at-taw','you'],['עַתָּה','at-taw','now'],['שָׁנָה','shaw-naw','a year'],['חַלָּה','chal-law','challah'],['מַצָּה','matz-tzaw','matzah'],
 ['אַבָּא','ab-baw','Abba'],['סַבָּא','sab-baw','Zaidy'],['זָז','zawz','moves'],['וָו','vawv','a hook'],
 ['מִי','mee','who'],['כִּי','kee','because'],['שִׁיר','sheer','a song'],['גִּיל','geel','joy'],['דִּין','deen','a law'],['אִישׁ','eesh','a man'],['אִם','im','if'],['עִם','im','with'],
 ['אִמָּא','im-maw','Ima'],['נִסִּים','nis-seem','miracles'],['צַדִּיק','tzad-deek','a tzaddik'],['חָלָב','chaw-lawv','milk'],['זָהָב','zaw-hawv','gold'],['לָבָן','law-vawn','white'],['אָב','awv','a father'],
 ['כַּף','kaf','a spoon'],['פִּיל','peel','an elephant'],['דַּף','daf','a page'],['אַף','af','a nose'],['עָף','awf','it flies'],['חָכָם','chaw-chawm','wise'],['בִּימָה','bee-maw','the bimah'],
 ['לֶחֶם','le-chem','bread'],['יֶלֶד','ye-led','a child'],['כֶּלֶב','ke-lev','a dog'],['גֶּשֶׁם','ge-shem','rain'],['חֶסֶד','che-sed','kindness'],['בֵּן','bayn','a son'],['אֵם','aym','a mother'],
 ['שֵׁם','shaym','a name'],['עֵץ','aytz','a tree'],['אֶרֶץ','e-retz','land'],['סֵפֶר','say-fer','a sefer'],['בַּיִת','ba-yis','a house'],['שַׁבָּת','shab-baws','Shabbos'],['בָּשָׂר','baw-sawr','meat'],
 ['עֶשֶׂר','e-ser','ten'],['שָׂדֶה','saw-deh','a field'],['פֶּסַח','pe-sach','Pesach'],['כִּסֵּא','kis-say','a chair'],['דֶּלֶת','de-les','a door'],['זֶה','zeh','this'],['אֵשׁ','aysh','fire'],['רֶגֶל','re-gel','a foot'],['בֶּגֶד','be-ged','clothes'],
 ['שָׁלוֹם','shaw-lom','peace, hello'],['תּוֹרָה','to-raw','Torah'],['טוֹב','tov','good'],['קוֹל','kol','a voice'],['יוֹם','yom','a day'],['גָּדוֹל','gaw-dol','big'],['אוֹר','or','light'],['לֹא','lo','no'],
 ['מֹשֶׁה','Mo-sheh','Moshe'],['אֹהֶל','o-hel','a tent'],['עוֹלָם','o-lawm','the world'],['יוֹסֵף','Yo-sayf','Yosef'],['כֹּהֵן','ko-hayn','a kohen'],['שׁוֹפָר','sho-fawr','a shofar'],['סוֹף','sof','the end'],['דּוֹד','dod','an uncle'],
 ['הוּא','hoo','he'],['סֻכָּה','sook-kaw','a sukkah'],['כֻּלָּם','kool-lawm','everyone'],['פּוּרִים','Poo-reem','Purim'],['תּוּת','toos','a strawberry'],['שׁוּק','shook','a market'],['אוּלָם','oo-lawm','a hall'],
 ['שְׁמַע','sh\'ma','hear'],['בְּרָכָה','b\'raw-chaw','a bracha'],['מֶלֶךְ','me-lech','a king'],['בָּרוּךְ','baw-rooch','blessed'],['מִצְוָה','mitz-vaw','a mitzvah'],['יִשְׂרָאֵל','Yis-raw-ayl','Yisrael'],
 ['תְּפִלָּה','t\'fil-law','tefillah'],['מִדְבָּר','mid-bawr','the midbar'],['שֻׁלְחָן','shool-chawn','a table'],['זְמַן','z\'man','time'],['שִׂמְחָה','sim-chaw','joy'],['חֹשֶׁךְ','cho-shech','darkness'],['דֶּרֶךְ','de-rech','a road'],['לְךָ','l\'chaw','to you'],
 ['אֲנִי','a-nee','I'],['אֲשֶׁר','a-sher','that'],['אֱמֶת','e-mes','truth'],['חֲנֻכָּה','Cha-nook-kaw','Chanukah'],['אַהֲרֹן','A-ha-ron','Aharon'],['רוּחַ','roo-ach','the wind'],['תַּפּוּחַ','tap-poo-ach','an apple'],
 ['שָׂמֵחַ','saw-may-ach','happy'],['כָּל','kol','all'],['חָכְמָה','choch-maw','wisdom'],
 // Part E rule words (the checkup asks 4 real words a rule)
 ['חַי','chai','alive'],['דַּי','dai','enough'],['גּוֹי','goy','a nation'],['שַׁי','shai','a gift'],['לָהּ','lawh','to her'],['בָּהּ','bawh','in her'],['שְׁמָהּ',"sh'mawh",'her name'],['יָדָהּ','yaw-dawh','her hand'],
 ['עָלָיו','aw-lawv','on him'],['אֵלָיו','ay-lawv','to him'],['יָדָיו','yaw-dawv','his hands'],['בָּנָיו','baw-nawv','his sons'],['קָנוּי','kaw-nooy','bought'],['בָּנוּי','baw-nooy','built'],['רָאוּי','raw-ooy','right for it'],['גָּלוּי','gaw-looy','open'],
].map(([w,say,mean])=>({show:w, say, mean, real:true}));
/* a picture for a real word (order KRIAH-WORDS-1, art kk-word-*): shown after he reads it, so the word means something to him */
const WPIC = {'the mon in the midbar':'mon','a mountain':'mountain','hail':'hail','a river':'river','a fish':'fish','dew':'dew','a basket':'basket','a gate':'gate','a boy':'boy','a garden':'garden','the sea':'sea','a hand':'hand','challah':'challah','matzah':'matzah','Abba':'abba','Zaidy':'zaidy','a hook':'hook','a song':'song','a man':'man','milk':'milk','gold':'gold','a spoon':'spoon','an elephant':'elephant','a nose':'nose','it flies':'flies','the bimah':'bimah','bread':'bread','a child':'child','a dog':'dog','rain':'rain','a tree':'tree','a sefer':'sefer','a house':'house','Shabbos':'shabbos','meat':'meat','a field':'field','Pesach':'pesach','a chair':'chair','a door':'door','fire':'fire','a foot':'foot','clothes':'clothes','Torah':'torah','a tent':'tent','a shofar':'shofar','a sukkah':'sukkah','Purim':'purim','a strawberry':'strawberry','a market':'market','a king':'king','a table':'table','the midbar':'midbar','a road':'road','Chanukah':'chanukah','the wind':'wind','an apple':'apple','happy':'happy','light':'light','darkness':'darkness','hot':'hot','cold':'cold','tefillah':'tefillah'};
const wordPic = w => w && WPIC[w.mean] ? 'kk-word-'+WPIC[w.mean] : null;
/* the siddur: lines read smooth, in one breath (no holy names on these lines) */
const PHRASES = [
 {show:'מוֹדֶה אֲנִי לְפָנֶיךָ', say:'mo-deh a-nee l\'faw-ne-chaw', mean:'I thank You', parts:['מוֹדֶה אֲנִי','לְפָנֶיךָ']},
 {show:'מֶלֶךְ חַי וְקַיָּם', say:'me-lech chai v\'kai-yawm', mean:'King who lives forever', parts:['מֶלֶךְ חַי','וְקַיָּם']},
 {show:'מַה טֹּבוּ אֹהָלֶיךָ יַעֲקֹב', say:'mah to-voo o-haw-le-chaw ya-a-kov', mean:'How good are your tents, Yaakov', parts:['מַה טֹּבוּ','אֹהָלֶיךָ','יַעֲקֹב']},
 {show:'תּוֹרָה צִוָּה לָנוּ מֹשֶׁה', say:'to-raw tziv-vaw law-noo mo-sheh', mean:'Moshe commanded us the Torah', parts:['תּוֹרָה צִוָּה','לָנוּ מֹשֶׁה']}
];
const MORE = [   // the second half of each line, for the check and the next time
 {show:'שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי', say:'she-he-che-zar-taw bee nish-maw-see', mean:'that You gave my soul back to me'},
 {show:'בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ', say:'b\'chem-law rab-baw e-moo-naw-se-chaw', mean:'with mercy; great is Your faithfulness'},
 {show:'מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל', say:'mish-k\'no-se-chaw yis-raw-ayl', mean:'your homes, Yisrael'},
 {show:'מוֹרָשָׁה קְהִלַּת יַעֲקֹב', say:'mo-raw-shaw k\'hil-las ya-a-kov', mean:'an inheritance for Yaakov\'s people'}
];
/* the chumash: Bereishis as printed (pausal forms kept; never the Name: אֱלֹקִים). Each pasuk is its own skill, PS:<pasuk>.
   Same text as brain.js PASUK (CHECK's mark-by-mark list); tests/check-items.js holds ITEMS' lists to it. */
const PESUKIM = [
 {n:1, show:'בְּרֵאשִׁית בָּרָא אֱלֹקִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ', say:'b\'ray-shees baw-raw e-lo-keem ays hash-shaw-ma-yim v\'ays haw-aw-retz'},
 {n:2, show:'וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹקִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם', say:'v\'haw-aw-retz haw-y\'saw so-hoo vaw-vo-hoo v\'cho-shech al-p\'nay s\'hom v\'roo-ach e-lo-keem m\'ra-che-fes al-p\'nay ham-maw-yim'},
 {n:3, show:'וַיֹּאמֶר אֱלֹקִים יְהִי אוֹר וַיְהִי־אוֹר', say:'vai-yo-mer e-lo-keem y\'hee or vai-hee-or'},
 {n:4, show:'וַיַּרְא אֱלֹקִים אֶת־הָאוֹר כִּי־טוֹב וַיַּבְדֵּל אֱלֹקִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ', say:'vai-yar e-lo-keem es-haw-or kee-tov vai-yav-dayl e-lo-keem bayn haw-or oo-vayn ha-cho-shech'},
 {n:5, show:'וַיִּקְרָא אֱלֹקִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד', say:'vai-yik-raw e-lo-keem law-or yom v\'la-cho-shech kaw-raw law-y\'law vai-hee-e-rev vai-hee-vo-ker yom e-chawd'},
 {n:6, show:'וַיֹּאמֶר אֱלֹקִים יְהִי רָקִיעַ בְּתוֹךְ הַמָּיִם וִיהִי מַבְדִּיל בֵּין מַיִם לָמָיִם', say:'vai-yo-mer e-lo-keem y\'hee raw-kee-a b\'soch ham-maw-yim vee-hee mav-deel bayn ma-yim law-maw-yim'},
 {n:7, show:'וַיַּעַשׂ אֱלֹקִים אֶת־הָרָקִיעַ וַיַּבְדֵּל בֵּין הַמַּיִם אֲשֶׁר מִתַּחַת לָרָקִיעַ וּבֵין הַמַּיִם אֲשֶׁר מֵעַל לָרָקִיעַ וַיְהִי־כֵן', say:'vai-ya-as e-lo-keem es-haw-raw-kee-a vai-yav-dayl bayn ham-ma-yim a-sher mit-ta-chas law-raw-kee-a oo-vayn ham-ma-yim a-sher may-al law-raw-kee-a vai-hee-chayn'},
 {n:8, show:'וַיִּקְרָא אֱלֹקִים לָרָקִיעַ שָׁמָיִם וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי', say:'vai-yik-raw e-lo-keem law-raw-kee-a shaw-maw-yim vai-hee-e-rev vai-hee-vo-ker yom shay-nee'},
 {n:9, show:'וַיֹּאמֶר אֱלֹקִים יִקָּווּ הַמַּיִם מִתַּחַת הַשָּׁמַיִם אֶל־מָקוֹם אֶחָד וְתֵרָאֶה הַיַּבָּשָׁה וַיְהִי־כֵן', say:'vai-yo-mer e-lo-keem yik-kaw-voo ham-ma-yim mit-ta-chas hash-shaw-ma-yim el-maw-kom e-chawd v\'say-raw-eh hai-yab-baw-shaw vai-hee-chayn'},
 {n:10, show:'וַיִּקְרָא אֱלֹקִים לַיַּבָּשָׁה אֶרֶץ וּלְמִקְוֵה הַמַּיִם קָרָא יַמִּים וַיַּרְא אֱלֹקִים כִּי־טוֹב', say:'vai-yik-raw e-lo-keem lai-yab-baw-shaw e-retz oo-l\'mik-vay ham-ma-yim kaw-raw yam-meem vai-yar e-lo-keem kee-tov'},
 {n:11, show:'וַיֹּאמֶר אֱלֹקִים תַּדְשֵׁא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע עֵץ פְּרִי עֹשֶׂה פְּרִי לְמִינוֹ אֲשֶׁר זַרְעוֹ־בוֹ עַל־הָאָרֶץ וַיְהִי־כֵן', say:'vai-yo-mer e-lo-keem tad-shay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra aytz p\'ree o-seh p\'ree l\'mee-no a-sher zar-o-vo al-haw-aw-retz vai-hee-chayn'},
 {n:12, show:'וַתּוֹצֵא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע לְמִינֵהוּ וְעֵץ עֹשֶׂה־פְּרִי אֲשֶׁר זַרְעוֹ־בוֹ לְמִינֵהוּ וַיַּרְא אֱלֹקִים כִּי־טוֹב', say:'vat-to-tzay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra l\'mee-nay-hoo v\'aytz o-seh-p\'ree a-sher zar-o-vo l\'mee-nay-hoo vai-yar e-lo-keem kee-tov'},
 {n:13, show:'וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי', say:'vai-hee-e-rev vai-hee-vo-ker yom sh\'lee-shee'},
 {n:14, show:'וַיֹּאמֶר אֱלֹקִים יְהִי מְאֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהַבְדִּיל בֵּין הַיּוֹם וּבֵין הַלָּיְלָה וְהָיוּ לְאֹתֹת וּלְמוֹעֲדִים וּלְיָמִים וְשָׁנִים', say:'vai-yo-mer e-lo-keem y\'hee m\'o-ros bir-kee-a hash-shaw-ma-yim l\'hav-deel bayn hai-yom oo-vayn hal-law-y\'law v\'haw-yoo l\'o-sos oo-l\'mo-a-deem oo-l\'yaw-meem v\'shaw-neem'},
 {n:15, show:'וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהָאִיר עַל־הָאָרֶץ וַיְהִי־כֵן', say:'v\'haw-yoo lim-o-ros bir-kee-a hash-shaw-ma-yim l\'haw-eer al-haw-aw-retz vai-hee-chayn'},
 {n:16, show:'וַיַּעַשׂ אֱלֹקִים אֶת־שְׁנֵי הַמְּאֹרֹת הַגְּדֹלִים אֶת־הַמָּאוֹר הַגָּדֹל לְמֶמְשֶׁלֶת הַיּוֹם וְאֶת־הַמָּאוֹר הַקָּטֹן לְמֶמְשֶׁלֶת הַלַּיְלָה וְאֵת הַכּוֹכָבִים', say:'vai-ya-as e-lo-keem es-sh\'nay ham-m\'o-ros hag-g\'do-leem es-ham-maw-or hag-gaw-dol l\'mem-she-les hai-yom v\'es-ham-maw-or hak-kaw-ton l\'mem-she-les hal-lai-law v\'ays hak-ko-chaw-veem'},
 {n:17, show:'וַיִּתֵּן אֹתָם אֱלֹקִים בִּרְקִיעַ הַשָּׁמָיִם לְהָאִיר עַל־הָאָרֶץ', say:'vai-yit-tayn o-sawm e-lo-keem bir-kee-a hash-shaw-maw-yim l\'haw-eer al-haw-aw-retz'},
 {n:18, show:'וְלִמְשֹׁל בַּיּוֹם וּבַלַּיְלָה וּלֲהַבְדִּיל בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ וַיַּרְא אֱלֹקִים כִּי־טוֹב', say:'v\'lim-shol bai-yom oo-val-lai-law oo-la-hav-deel bayn haw-or oo-vayn ha-cho-shech vai-yar e-lo-keem kee-tov'},
 {n:19, show:'וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם רְבִיעִי', say:'vai-hee-e-rev vai-hee-vo-ker yom r\'vee-ee'}
].map(p=>Object.assign(p, {mean:'Bereishis 1:'+p.n}));
/* the first chumash lesson meets two things a printed chumash has (rule cards; the line under each is for the grown-up). Both true on
   every page: a maqaf joins words (עַל־פְּנֵי, וַיְהִי־אוֹר, כִּי־טוֹב), and a word may start with ב כ פ ת with no dot (תֹהוּ, בֹקֶר, תְהוֹם). */
const CHUMASH_MEET = [
 {kind:'rule', t:'maqaf', glyph:'עַל־פְּנֵי', name:'Joined words', hint:'One breath', line:'A little line joins them.',
  rule:'A little line (־) joins two words. Read them together, in one breath: עַל־פְּנֵי says "al-p\'nay".', how:'Point to the little line. He reads both words in one breath, 3 times.', twins:[]},
 {kind:'rule', t:'nodot', glyph:'תֹהוּ', name:'No dot: soft', hint:'Look for the dot', line:'No dot? Say it soft.',
  rule:'In the Chumash a word can start with ב כ פ ת with no dot. No dot: read it soft. תֹהוּ says "so-hoo", בֹקֶר says "vo-ker".', how:'Point to the first letter. Ask: dot or no dot? He reads it soft, 3 times.', twins:[]}
];
const EAR = {   // the Listening Garden: the grown-up says it, he answers (no page)
  clap: [['Shabbos','2'],['Moshe','2'],['Yerushalayim','5'],['Tatty','2'],['challah','2'],['Moshiach','3'],['sefer','2'],['tefillin','3'],['dag','1'],['Chanukah','3']].map(([w,n])=>({ear:`Say "${w}". He claps each beat.`, say:n+' claps', kid:'👏'})),
  first:[['matzah','m'],['Shabbos','sh'],['lulav','l'],['bracha','b'],['dag','d'],['rain','r'],['nose','n'],['tent','t'],['gate','g'],['king','k']].map(([w,s])=>({ear:`Say "${w}". Ask: what is the first sound?`, say:s, kid:'👂'})),
  closed:[['baw','open'],['bawn','closed'],['law','open'],['lawm','closed'],['dee','open'],['deen','closed'],['mo','open'],['mor','closed'],['koo','open'],['kool','closed'],['shay','open'],['shaym','closed']]
    .map(([w,s])=>({ear:`Say "${w}". Ask: does it end open, or does a letter close it?`, say:s, kid:'👂'})),   // Part D step 1: a closed word ends with a sound after the vowel
  blend:[['m … aw','maw'],['sh … aw','shaw'],['l … aw','law'],['b … aw','baw'],['sh … aw … m','shawm'],['m … aw … n','mawn'],['d … aw … g','dawg'],['h … aw … r','hawr'],['t … aw … l','tawl'],['r … aw … m','rawm']].map(([a,b])=>({ear:`Say slowly: "${a}". Ask: what does it make?`, say:b, kid:'🧩'}))
};

/* ---------- what he knows before (and after) a lesson ---------- */
function knownBefore(i){ const K=new Set(); for(let j=0;j<i&&j<SEQ.length;j++) (SEQ[j].n||[]).forEach(t=>K.add(t));
  if(i>=SEQ.length) SEQ.forEach(s=>(s.n||[]).forEach(t=>K.add(t))); return K; }
const knownAfter = i => { const K=knownBefore(i); (SEQ[i]&&SEQ[i].n||[]).forEach(t=>K.add(t)); return K; };
const LETTERS = Object.keys(V), VOWELS = ['kometz','pasach','segol','tzeirei','chirik','cholam','kubutz','shuruk'];

/* ---------- made-up beats built only from what he knows (each is checked with need()) ---------- */
const carrier = c => c.length>1 ? c : c;   // a letter as written (with its dot)
function beatOf(c, v){ if(v==='shuruk') return {show:c+'וּ', say:V[c]+'oo'}; if(v==='cholamvav') return {show:c+'וֹ', say:V[c]+'o'}; return {show:c+NEK[v][0], say:V[c]+NEK[v][2]}; }
const sofOf = c => SOF[c] || c;
/* (the random maker made() was removed 2026-12-17, THE ONE SYSTEM B6: every item comes from ITEMS' checked lists in course-items.js) */
function rng(seed){ let s = 0; for(const ch of String(seed)) s = (s*31 + ch.charCodeAt(0)) >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t>>>15, t|1); t ^= t + Math.imul(t ^ t>>>7, t|61); return ((t ^ t>>>14) >>> 0) / 4294967296; }; }
const shuffle = (a, R) => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(R()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const DOUBLE = w => { const cs=clusters(w); return cs.some((c,i)=>i>0 && c.m.includes('\u05BC') && !(c.b==='ו' && !vowelOf(c.m)) && c.b!=='ה' && vowelOf(cs[i-1].m) && vowelOf(cs[i-1].m)!=='sheva'); };
const uses = (it, t) => t==='dagesh' ? DOUBLE(it.show) : need(it.show).has(t);

/* ---------- THE ONE SYSTEM, part 1: one map of skills (docs/kriah/PROMPT.md B1) ----------
   Every skill has one id and one lesson that teaches it: L:<letter> (L:בּ), N:<nekudah> (N:kometz, N:cholamvav, N:shuruk),
   RU:<rule> (RU:closed ... RU:katan), B:<letter+nekudah beat> (B:בָּ), PH:<siddur line> (PH:0). The L:, N: and B: ids are the
   checkup's own ids in brain.js, so a brain.js item and a course item that read the same thing are the same skill.
   SEQ[i].teaches: the skills lesson i teaches (its gate needs each one read right in it); SEQ[i].beats: the beats that
   become readable in lesson i (tracked whenever he reads them, warmed up when they slip). */
const RULE_T = new Set(['closed','quiet','yud','sheva','sheva2','kaf-sheva','chataf','endyud','mapik','yo','ui','endpasach','dagesh','katan']);
const nfc = x => String(x).normalize('NFC');
function sid(t){ if(RULE_T.has(t)) return 'RU:'+t; if(NEK[t] || t==='cholamvav') return 'N:'+t; if(V[t]!==undefined) return 'L:'+nfc(t); return null; }
const lid = c => { const {b,m}=c; if(b==='ש') return m.includes('\u05C2') ? 'שׂ' : 'שׁ'; if('בכפת'.includes(b) && m.includes('\u05BC')) return b+'\u05BC'; return b; };
/* skillsOf(word): every skill id reading this word uses (letters, nekudos, rules, and its letter+nekudah beats) */
function skillsOf(show, kind, answer){ const out = new Set(), w0 = nfc(show||'').trim(); if(!w0) return out;
  if(kind==='pick'){ const x = sid(nfc(answer||'')); if(x) out.add(x); const two = w0.split(/\s+/); if(two.length===2 && TEACH[twId(two[0], two[1])]!=null) out.add(twId(two[0], two[1])); return out; }   // "Which one is Beis?": only the letter he was asked for
  const one = clusters(w0); if(kind==='name' || (one.length===1 && !vowelOf(one[0].m) && !/\s/.test(w0) && !(one[0].b==='ו' && /[\u05B9\u05BC]/.test(one[0].m)))){ const x=sid(lid(one[0])); if(x) out.add(x); return out; }   // a letter by its name
  need(w0).forEach(t=>{ const x=sid(t); if(x) out.add(x); });
  PHRASES.forEach((p,k)=>{ if(nfc(p.show)===w0 || nfc(MORE[k].show)===w0) out.add('PH:'+k); });
  PESUKIM.forEach(p=>{ if(nfc(p.show)===w0) out.add('PS:'+p.n); });   // a pasuk, read whole, is its own skill   // a siddur line (either half) is its own skill
  for(const w of w0.split(/\s+/)){ const cs = clusters(w);
    const vv = c => c && c.b==='ו' && !/[\u05B0-\u05B8\u05BB]/.test(c.m) && /[\u05B9\u05BC]/.test(c.m);   // a Vov that is a nekudah (וֹ וּ), not a letter
    cs.forEach((c,i)=>{ const v = vowelOf(c.m), nx = cs[i+1];
      if(vv(c) && i>0 && !vowelOf(cs[i-1].m)) return;   // its beat belongs to the letter before it
      if(!v && vv(nx) && c.b!=='ו'){ out.add('B:'+nfc(lid(c)+'ו'+(nx.m.includes('\u05BC')?'\u05BC':'\u05B9'))); return; }   // מוּ, מוֹ
      if(v && VOWELS.includes(v)) out.add('B:'+nfc(lid(c)+NEK[v][0])); }); }
  return out; }
const TEACH = {};   // skill id -> the lesson that teaches it
const setOf = id => { const cs=clusters(id.slice(2)); if(!cs.length) return -1; const l=lid(cs[0]), v = cs[1] ? (cs[1].m.includes('\u05BC')?'shuruk':'cholamvav') : vowelOf(cs[0].m); return SEQ.findIndex(s=>s.set && s.set.v.includes(v) && s.set.c.includes(l)); };
const teachOf = id => { if(TEACH[id]!=null) return TEACH[id]; if(id.startsWith('B:')){ let m=0; need(id.slice(2)).forEach(t=>{ const x=TEACH[sid(t)]; if(x!=null && x>m) m=x; }); const j=setOf(id); if(j>m) m=j; return TEACH[id]=m; } return -1; };
/* TW:<a>|<b>: telling two look-alikes apart (Part A side by side, LADDER.md), read in a "point to" card that shows just those two */
const twId = (a, b) => 'TW:'+[nfc(a), nfc(b)].sort().join('|');
const FINALS = [['כּ','ך'],['מ','ם'],['נ','ן'],['פּ','ף'],['צ','ץ']];
const base = x => x.replace(/[\u05BC\u05C1\u05C2]/g,'');
const partners = x => FINALS.filter(p=>p.includes(x)).map(p=>p[0]===x?p[1]:p[0]).concat(LETTERS.filter(y=>y!==x && !'ךםןףץ'.includes(y) && base(y)===base(x)));
const twinsOf = (s, i) => s.cmp ? s.cmp.flatMap(g=>g.flatMap((a,j)=>g.slice(j+1).map(b=>twId(a,b))))   // side by side
  : [];   /* (an end letter beside its letter and a dot pair are told apart in the letter's own lesson: its L: skill) */
function buildMap(){ SEQ.forEach((s,i)=>{ s.teaches = (s.n||[]).map(sid).filter(Boolean).concat(s.phrase!=null?['PH:'+s.phrase]:[], (s.ps||[]).map(n=>'PS:'+n), [...new Set(twinsOf(s, i))].filter(id=>TEACH[id]==null)); s.teaches.forEach(id=>{ if(TEACH[id]==null) TEACH[id]=i; }); s.beats = []; });
  LETTERS.forEach(c=>VOWELS.concat(['cholamvav']).forEach(v=>{ if('ךםןףץ'.includes(c) && !(c==='ך' && v==='kometz')) return; if(c==='ו' && ['cholam','kubutz','shuruk','cholamvav'].includes(v)) return;   /* PROMPT 5c (ITEMS for SPINE): no beat a printed page never has: an end letter with a nekudah (only ךָ, as in לְפָנֶיךָ), a Vav with Cholam/Kubutz as a letter, ווֹ ווּ */ const b = beatOf(c, v), id='B:'+nfc(b.show), i=teachOf(id); if(SEQ[i] && !SEQ[i].beats.includes(id)) SEQ[i].beats.push(id); }));
  SEQ.forEach(s=>{ if(s.set && !s.n.length) s.teaches = s.beats.slice(); });   /* a set (Part B): its beats are what it teaches */ }
const skillName = id => { const [k,x] = [id.slice(0,id.indexOf(':')), id.slice(id.indexOf(':')+1)];
  return k==='TW' ? x.split('|').map(y=>NAME[y]||y).join(' or ') : k==='L' ? NAME[x]||x : k==='N' ? (x==='cholamvav'?'Vov with a dot on top':NEK[x]?NEK[x][1]:x) : k==='RU' ? (RULES[x]?RULES[x].name:x==='kaf-sheva'?'Chaf at the end with a Sheva':x) : k==='PH' ? (PHRASES[+x]?PHRASES[+x].show:'') : k==='PS' ? 'Bereishis 1:'+x : k==='B' ? (()=>{ const cs=clusters(x), l=lid(cs[0]), vv=cs[1] ? (cs[1].m.includes('\u05BC')?'shuruk':'cholamvav') : vowelOf(cs[0].m); return (NAME[l]||l)+' with '+(vv==='cholamvav'?'Cholam':NEK[vv]?NEK[vv][1]:vv); })() : x; };
/* the step of the old checkup ladder (brain.js) a skill belongs to: brain.js steps are a view of this one map */
const stepOf = id => { const [k,x] = [id.slice(0,id.indexOf(':')), id.slice(id.indexOf(':')+1)];
  return k==='L' ? 'let' : k==='N' ? (x==='cholamvav'||x==='shuruk' ? 'vav' : 'nek') : k==='B' ? 'beat' : k==='PH' ? 'phrase' : k==='PS' ? 'pasuk' : x==='kaf-sheva' ? 'long' : x; };

/* ---------- the memory picture, look-alikes and the "meet" card ---------- */
const TWINS = [['בּ','כּ','Beis has a corner. Kaf is round.'],['ב','כ','Veis has a corner. Chaf is round.'],['ד','ר','Daled has a corner. Reish is round.'],['ה','ח','Hei has a window open. Ches is closed.'],
 ['ח','ת','Suf has a foot. Ches does not.'],['ו','ז','Zayin has a hat. Vov does not.'],['ו','ן','Nun at the end goes down low.'],['ו','י','Yud is short and stays up top.'],['ג','נ','Gimmel has a foot. Nun does not.'],
 ['ט','מ','Tes opens at the top. Mem opens at the bottom.'],['ס','ם','Samech is round. Mem at the end is a box.'],['ז','ן','Zayin has a hat. Nun at the end goes down low.'],['ה','תּ','Hei has a window open. Tuf has a foot.'],['ח','תּ','Tuf has a foot. Ches does not.'],['ע','צ','Tzadik has a straight back. Ayin does not.'],['ד','ך','Chaf at the end goes down low.'],
 ['בּ','ב','Dot: b. No dot: v.'],['כּ','כ','Dot: k. No dot: ch.'],['פּ','פ','Dot: p. No dot: f.'],['תּ','ת','Dot: t. No dot: s.'],['שׁ','שׂ','Dot on the right: sh. Dot on the left: s.'],
 ['kometz','pasach','Kometz is a little T: aw. Pasach is a flat line: ah.'],['segol','tzeirei','Segol: three eggs, eh. Tzeirei: two eggs, ay.'],['chirik','tzeirei','Chirik: one dot, ee. Tzeirei: two dots, ay.'],['cholam','shuruk','Dot up high: o. Dot in the Vov: oo.']];
/* PRACTICE: a quick look-alike drill in the warm-up (points, not reading; never scored). The pair he really mixes up (his look-alike
   card just came): 4 cards, each asked twice, the two swapping places. Otherwise one of the look-alikes children mix up most (TWINS),
   only when both are taught and one is not solid yet (slipping first, then the newest), by turns from day to day: 2 cards. */
function drill(S, K, day, teach){
  const st = id => SY() ? SY().state(S, id) : 'new', idOf = x => (NEK[x] ? 'N:' : 'L:') + x, rank = {slipping:0, missed:0, new:1, once:1};
  let pair = teach && teach.twins && teach.twins[0], n = 4;
  if(!pair){ n = 2; const ok = TWINS.filter(t => K.has(t[0]) && K.has(t[1]) && (t[0]!=='shuruk' && t[1]!=='shuruk' || K.has('ו') && K.has('מ')));   // Shuruk sits in a Vov after Mem: מוּ
    const w = t => Math.min(...[t[0], t[1]].map(x => rank[st(idOf(x))] ?? 9)), best = ok.length ? Math.min(...ok.map(w)) : 9;
    const xs = ok.filter(t => w(t)===best && best < 9); if(!xs.length) return [];
    pair = xs[(typeof day==='number' ? day : 0) % xs.length]; }
  const [a, b] = NEK[pair[0]] && NEK[pair[1]] ? [pair[0], pair[1]] : pair[0]===teach?.t || !teach ? [pair[0], pair[1]] : [pair[1], pair[0]];
  const c = K.has('מ') ? 'מ' : 'בּ', face = x => NEK[x] ? (x==='shuruk' ? 'מוּ' : nfc(c+NEK[x][0])) : x;   // a nekudah sits on a letter he knows
  const card = (x, l, r) => NEK[x] ? {show:`${face(l)}   ${face(r)}`, say:sayOf(face(x)), kind:'pick', ask:`Which one says "${sayOf(face(x))}"?`, answer:face(x), drill:1}
    : {show:`${l}   ${r}`, say:NAME[x], kind:'pick', ask:`Which one is ${NAME[x]}?`, answer:x, drill:1};
  return [card(a, b, a), card(b, b, a), card(a, a, b), card(b, a, b)].slice(0, n); }
function meet(t, K){   // everything the "meet" screen needs for one new thing
  if(t==='sheva') return {kind:'nek', t, glyph:'מ'+NEK[t][0], name:NEK[t][1], sound:'a quick sound', hint:RULES.sheva.hint, rule:RULES.sheva.line, ex:RULES.sheva.ex,
    line:'Sheva. Two dots. Quick!', how:'Point to it. He says it 3 times. Then tap "He said it 3 times".', twins:[]};   // this lesson is the Sheva he says (at the start); the quiet one comes next lesson, so not "Shh!"
  if(NEK[t]) return {kind:'nek', t, glyph:t==='shuruk'?'וּ':(K.has('מ')?'מ':'א')+NEK[t][0], name:NEK[t][1], sound:NEK[t][2], twins:TWINS.filter(x=>(x[0]===t&&K.has(x[1]))||(x[1]===t&&K.has(x[0])))};
  if(t==='cholamvav') return {kind:'nek', t, glyph:'וֹ', name:'Vov with a dot on top', sound:'o', hint:'Dot on top says o', rule:'A Vov with a dot on its head is not a letter. It says o: שָׁלוֹם says "shaw-lom".', ex:'שָׁלוֹם', twins:[]};
  if(t==='kaf-sheva') return {kind:'rule', t, glyph:'ךְ', name:'Chaf at the end with a Sheva', sound:'ch', hint:'It still says ch', rule:'Chaf at the end often has a Sheva inside. It still says ch: מֶלֶךְ says "me-lech".', ex:'מֶלֶךְ', twins:[]};
  if(RULES[t]) return {kind:'rule', t, glyph:RULES[t].ex, name:RULES[t].name, hint:RULES[t].hint, rule:RULES[t].line, ex:RULES[t].ex, twins:[]};
  return {kind:'let', t, glyph:t, name:NAME[t], sound:V[t]||'quiet', twins:TWINS.filter(x=>(x[0]===t&&K.has(x[1]))||(x[1]===t&&K.has(x[0])))};
}

/* ---------- one lesson, built for today ----------
   S.course: {at: lesson index, done: {id: day}, tries: {id: n}, h: {show: [1,0,...]}}  (h: his last answers on each thing he read) */
const SY = () => root.KriahSystem || (typeof require==='function' ? require('./system.js') : null);
function lesson(i, S, day){
  if(typeof i==='string' && i.startsWith('rep:')) return repairLesson(i.slice(4), S, day);
  const s = typeof i==='string' ? EARS.find(e=>e.id===i) : SEQ[i]; if(!s) return null; if(typeof i==='string') i = 0; const C = S && S.course || {}, seed = s.id+'|'+day+'|'+((C.tries||{})[s.id]||0), R = rng(seed);
  const K0 = knownBefore(i), K = knownAfter(i), out = {i, id:s.id, t:s.t, hook:s.hook, land:s.u>=0?LANDS[s.u]:EARLAND, u:s.u, again:!!((C.tries||{})[s.id])};
  out.review = s.ear||i===0 ? [] : S && SY() ? SY().warmup(S, day, i) : review(S, K0, R, 5);   // THE ONE SYSTEM: his slipping skills, then those not yet solid
  // a letter or nekudah he keeps mixing up comes back with its look-alike card first (the memory pictures, as the old practice did)
  out.teach = []; if(S && S.sys && out.review.length){ const mix = S.sys.mix||{}, ids = out.review.map(x=>x.why).filter(id=>/^[LN]:/.test(id||'') && SY().state(S, id)==='slipping');
    for(const id of ids){ const tok = id.slice(2), m = meet(tok, K0); const codes = Object.keys(mix).map(c=>c.split(/[:|]/)).filter(c=>c.includes(tok)), hit = x => codes.some(c=>c.includes(x[0]) && c.includes(x[1]));
      if(m.twins && m.twins.length && codes.length){ out.teach.push(Object.assign({}, m, {twins: m.twins.filter(hit).concat(m.twins.filter(x=>!hit(x)))})); break; } } }   // the pair he really mixes up comes first (when he has met both)
  out.drill = S && S.sys && out.review.length ? drill(S, K0, day, out.teach[0]) : [];   // PRACTICE: a quick look-alike drill, "Which one is Veis?" (not scored)
  if(s.ear){ const xs = shuffle(EAR[s.ear], R); out.kind='ear'; out.ido=[xs[0]]; out.wedo=xs.slice(1,3); out.youdo=xs.slice(3,8); out.check=xs.slice(8,10).concat(xs.slice(3,4)); out.words=[]; return out; }
  if(s.phrase!=null){ const p = PHRASES[s.phrase], m = MORE[s.phrase]; out.kind='phrase';
    // each word of the line with its own sound (the line's show and say have the same number of words)
    const each = q => { const ws = q.show.split(/\s+/), ss = q.say.split(/\s+/); return ws.map((w,j)=>wordOf(w)||{show:w, say:ss[j]||'', kind:'part'}); };
    const P = each(p), M = each(m), partOf = x => { const ws = x.split(/\s+/), k = p.show.split(/\s+/).indexOf(ws[0]); return {show:x, say:P.slice(k, k+ws.length).map(w=>w.say).join(' '), kind:'part'}; };
    out.ido=[p]; out.wedo=p.parts.map(partOf); out.youdo=uniq([p].concat(shuffle(P.concat(M), R).slice(0,4), [m, p]));
    out.words = WORDS.filter(w=>p.show.includes(w.show)||m.show.includes(w.show)).slice(0,4);
    out.check=uniq([p, m].concat(shuffle(P.concat(M).filter(w=>w.say), R).slice(0,3))); const FXp = fixed(s.id); if(FXp) useFixed(out, FXp, s, C, R); return out; }
  if(s.chumash!=null){ out.kind='phrase';   // a chumash lesson: its pesukim, read whole and in parts, from ITEMS' fixed lists (CHUMASH)
    const ls = s.ps.map(n=>PESUKIM.find(p=>p.n===n)); out.ido=[ls[0]]; out.wedo=[]; out.youdo=ls.slice(); out.check=ls.slice(); out.words=[];
    if(s.chumash===0) out.meet = CHUMASH_MEET.slice();   // the two page rules a chumash shows and the course has not taught yet
    const FXh = fixed(s.id); if(FXh) useFixed(out, FXh, s, C, R); return out; }
  if(s.check){ out.kind='check'; const unitWords = shuffle(WORDS.filter(w=>can(w.show,K) && !can(w.show, knownBefore(firstOfUnit(s.u)))), R),
      older = shuffle(WORDS.filter(w=>can(w.show,K)), R), pool = [];
    out.ido=[]; out.wedo=[]; out.youdo=uniq(unitWords.slice(0,6).concat(pool.slice(0,8-Math.min(6,unitWords.length)), older.slice(0,2))).slice(0,10);
    out.words=unitWords.slice(0,4); out.check=uniq(unitWords.slice(6,9).concat(pool.slice(8,12))).slice(0,6); if(s.u===8){ out.youdo=PHRASES.concat(MORE); out.check=shuffle(PHRASES.concat(MORE),R).slice(0,4); } const FXc = fixed(s.id); if(FXc) useFixed(out, FXc, s, C, R); return out; }
  const FX = fixed(s.id);
  const strip = x => x.replace(/\u05BC/g,''), howTell = (a,b) => { const k = (x,y) => [x,y].sort().join(), t = TWINS.find(x=>k(x[0],x[1])===k(a,b)) || TWINS.find(x=>k(x[0],x[1])===k(strip(a),strip(b))); return t ? t[2] : 'Look close. They are not the same.'; };
  const cmpMeet = s.cmp ? s.cmp.flatMap(g=>g.flatMap((a,j)=>g.slice(j+1).filter(b=>teachOf(twId(a,b))===SEQ.indexOf(s)).map(b=>({kind:'tw', t:a, glyph:a+' '+b, name:NAME[a]+' or '+NAME[b], twins:[[a,b,howTell(a,b)]], twinOnly:true})))) : [];   /* side by side: each look-alike pair together (LADDER Part A) */
  const setMeet = s.set && !s.n.length ? (()=>{ const c0 = s.set.c.includes('מ') ? 'מ' : s.set.c[0], v = s.set.v, k = (x,y) => [x,y].sort().join(), tw = TWINS.find(x=>k(x[0],x[1])===k(v[0],v[1]||v[0]));
    if(v.length===1){ const m = meet(v[0], K0); return [Object.assign({}, m, {glyph:c0+NEK[v[0]][0], twins:[]})]; }   /* one nekudah: meet it again, under the set's first letter */
    if(v.length===2 && !tw && NEK[v[0]][2]===NEK[v[1]][2]) return [{kind:'tw', t:v[0], base:c0, glyph:c0+NEK[v[0]][0]+' '+c0+'וּ', name:NEK[v[0]][1]+' and '+NEK[v[1]][1], twins:[[v[0],v[1],`${NEK[v[0]][1]} and ${NEK[v[1]][1]} both say ${NEK[v[0]][2]}.`]], twinOnly:true, same:true}];   /* two shapes, one sound (Kubutz, Shuruk) */
    return v.length===2 && tw ? [{kind:'tw', t:v[0], base:c0, glyph:c0+NEK[v[0]][0]+' '+c0+NEK[v[1]][0], name:NEK[v[0]][1]+' and '+NEK[v[1]][1], twins:[[v[0],v[1],tw[2]]], twinOnly:true}] : []; })() : [];   /* a set: its two nekudos side by side, under its first letter */
  out.names = !!(s.set || s.words || s.names);   // Part B: names under the letters (aloud, whisper, think: quest.js)
  out.kind='lesson'; out.meet = s.n.filter(t=>!NEK[t]).concat(s.n.filter(t=>NEK[t])).map(t=>meet(t, K0)).map(m => s.set && m.kind==='nek' && NEK[m.t] ? Object.assign(m, {glyph:s.set.c[0]+NEK[m.t][0]}) : m)   /* a set lesson: the nekudah under the set's own first letter */.concat(cmpMeet, setMeet);   // LESSON-POLISH: letters first, then the nekudah that sits under them (lesson ids keep s.n's order)
  const real = WORDS.filter(w=>can(w.show,K)), realNew = shuffle(real.filter(w=>s.n.some(x=>uses(w,x))), R), pool = [];
  const newPool = pool.filter(it=>s.n.some(x=>uses(it,x))), oldPool = pool.filter(it=>!s.n.some(x=>uses(it,x)));
  const easy = newPool.filter(x=>x.kind==='beat'), hard = newPool.filter(x=>x.kind!=='beat');
  out.ido = models(s.n, K, R, realNew);   // the guide shows how: parts slide together into one beat
  out.wedo = uniq(easy.slice(0,2).concat(hard.slice(0,1), realNew.slice(0,1), easy.slice(2,4))).slice(0,4);
  out.youdo = uniq(easy.slice(4,7).concat(hard.slice(1,4), oldPool.slice(0,2), realNew.slice(1,3))).slice(0,9);
  out.words = realNew.slice(0,4).concat(shuffle(real.filter(w=>!realNew.includes(w)),R)).slice(0,4);
  // a letter lesson: he also names the letter (as in cheder), and one letter he knows, a look-alike first; these answers reach the gap finder
  const newLets = s.n.filter(x=>NAME[x]), nm = c => ({show:c, say:NAME[c], kind:'name'});
  const others = uniq(newLets.map(c=>LOOK[c]).filter(x=>x&&K0.has(x)).map(nm).concat(shuffle([...K0].filter(x=>NAME[x]), R).map(nm)));
  if(newLets.length) out.youdo = uniq(out.youdo.slice(0,7).concat(newLets.map(nm), others.slice(0,1)));
  // the check: what he did not just read in this lesson, when there is enough (a check of the same items shows memory, not reading)
  const ys = new Set(out.youdo.map(x=>x.show)), fresh = xs => xs.filter(x=>x && !ys.has(x.show)), names = newLets.length ? newLets.map(nm).concat(others.slice(1,2)).slice(0,2) : [];
  out.check = uniq(fresh(shuffle(easy.slice(7,9).concat(hard.slice(4,6), realNew.slice(3,4)), R).concat(newPool.slice(9), realNew))).slice(0, 5-names.length).concat(names);
  if(out.check.length<4) out.check = uniq(out.check.concat(shuffle(newPool.concat(realNew),R))).slice(0,5);
  const fill = (xs, n, from) => { const f=from.filter(Boolean); let k=0; while(xs.length<n && f.length && k<40){ xs.push(f[k%f.length]); k++; } return xs; };
  fill(out.wedo, 3, newPool.concat(realNew)); fill(out.youdo, 6, shuffle(newPool.concat(realNew, oldPool),R)); fill(out.check, 4, shuffle(newPool.concat(realNew),R));
  if(FX) useFixed(out, FX, s, C, R);
  return out;
}
/* THE FIXED LISTS (ITEMS seat, course-items.js): what he reads in a lesson comes only from its checked list. The order within
   the day may shuffle (seeded by the day: the same boy on the same day gets the same order); what he is given does not.
   When the lesson comes back (a try that did not pass), its second check (check2) is used. */
const IT = () => root.KriahItems || (typeof require==='function' ? (()=>{ try{ return require('./course-items.js'); }catch(e){ return null; } })() : null);
const fixed = id => { const I = IT(); return I ? (I.of ? I.of(id) : (I.ITEMS||{})[id]) || null : null; };
function useFixed(out, F, s, C, R){ const back = ((C.tries||{})[s.id]||0) % 2 === 1;
  if(F.ido && F.ido.length) out.ido = F.ido.slice();   // the guide's models: fixed too, printed-page (ITEMS; PROOF found בָ and גָ made here)
  if(F.wedo && F.wedo.length) out.wedo = F.wedo.slice();
  if(F.youdo && F.youdo.length){ out.youdo = easyFirst(F.youdo); out.words = []; }   // you do grows from easy to harder (LESSONS seat): never shuffled
  const ck = back && F.check2 && F.check2.length ? F.check2 : F.check; if(ck && ck.length) out.check = shuffle(ck, R); }
/* easy to harder: say the letter's name or point to it, then by how many letters he reads (a row counts one more); ties keep ITEMS' order */
const easyFirst = xs => xs.map((x,k)=>[x,k]).sort((a,b)=>lvl(a[0])-lvl(b[0]) || a[1]-b[1]).map(a=>a[0]);
const lvl = x => x.kind==='name' || x.kind==='pick' ? 0 : (String(x.show).match(/[א-ת]/g)||[]).length + (x.kind==='row' ? 1 : 0);
/* a repair lesson (PROMPT B5): the lesson that teaches a skill that slipped 3 times in a row, with only that skill and its look-alikes */
function repairLesson(id, S, day){ const Y = SY(), t = teachOf(id), s = SEQ[t]; if(!s) return null; const R = rng('rep|'+id+'|'+day), tok = id.slice(id.indexOf(':')+1);
  const twin = LOOK[tok] ? [sid(LOOK[tok])] : TWINS.filter(x=>x[0]===tok||x[1]===tok).map(x=>sid(x[0]===tok?x[1]:x[0])), pool = Y.poolFor(id, t+1);
  const twinPool = twin.filter(Boolean).flatMap(x => teachOf(x)>=0 && teachOf(x)<=t ? Y.poolFor(x, t+1).slice(0,2) : []);
  const xs = shuffle(pool, R), out = {i:t, id:'rep:'+id, t:'Fix it: '+skillName(id), hook:'This one slipped. Let us make it strong again!', land:LANDS[s.u], u:s.u, kind:'lesson', repair:id, again:false, review:[]};
  out.meet = id.startsWith('B:') || id.startsWith('PH:') || id.startsWith('PS:') ? [] : [meet(tok, knownBefore(t))];
  out.ido = xs.slice(0,2).map(x=>Object.assign({parts:String(x.say||'').split('-')}, x)); out.wedo = xs.slice(2,4);
  out.youdo = uniq(xs.slice(4,9).concat(twinPool)); out.words = []; out.check = uniq(shuffle(pool, rng('repc|'+id+'|'+day)).filter(x=>!out.youdo.includes(x))).slice(0,4);
  if(out.check.length<4) out.check = uniq(out.check.concat(shuffle(pool, R))).slice(0,4);
  return out; }
/* the look-alike each letter is most often mixed up with (named in the letter's own lesson, once he knows both) */
const LOOK = {'בּ':'כּ','כּ':'בּ','ב':'כ','כ':'ב','ד':'ר','ר':'ד','ה':'ח','ח':'ה','ו':'ז','ז':'ו','ג':'נ','נ':'ג','ט':'מ','מ':'ט','ס':'ם','ם':'ס','ע':'צ','צ':'ע','ך':'ן','ן':'ך','ף':'ך','ץ':'ן','שׁ':'שׂ','שׂ':'שׁ','תּ':'ת','ת':'תּ','פּ':'פ','פ':'פּ','ק':'ה','י':'ו','ל':'ך','א':'ע'};
const uniq = xs => { const s=new Set(); return xs.filter(x=>x && !s.has(x.show) && s.add(x.show)); };
const wordOf = w => WORDS.find(x=>x.show===w);
const firstOfUnit = u => SEQ.findIndex(s=>s.u===u);
function models(n, K, R, realNew){   // I do: 3 models of the new thing, each a little harder
  const t = n[n.length-1], xs=[];
  n.filter(x=>LETTERS.includes(x) && x!==t && !'ךםןףץ'.includes(x)).forEach(c=>VOWELS.filter(v=>K.has(v)).slice(0,1).forEach(v=>{ const b=beatOf(c,v); xs.push({show:b.show, say:b.say, parts:[c, NEK[v][0]], partsSay:[V[c]||'(quiet)', NEK[v][2]]}); }));
  if(LETTERS.includes(t)){ const vs = VOWELS.filter(v=>K.has(v)); const c = 'ךםןףץ'.includes(t) ? null : t;
    if(c) vs.slice(0,2).forEach(v=>{ const b=beatOf(c,v); xs.push({show:b.show, say:b.say, parts:[c, NEK[v][0]], partsSay:[V[c]||'(quiet)', NEK[v][2]]}); });
    else { const base = {'ם':'מ','ן':'נ','ך':'כ','ף':'פ','ץ':'צ'}[t]; ['kometz','pasach'].filter(v=>K.has(v)).slice(0,2).forEach(v=>{ const pre = LETTERS.find(x=>K.has(x)&&!'אהעוךםןףץ'.includes(x)&&x!==base) || 'שׁ'; const b=beatOf(pre,v);
      xs.push({show:b.show+t, say:V[pre]+NEK[v][3]+V[t], parts:[b.show, t], partsSay:[b.say, V[t]]}); }); } }
  else if(VOWELS.includes(t) || t==='cholamvav'){ ['מ','שׁ','ל','בּ'].filter(c=>K.has(c)).slice(0,2).forEach(c=>{ const b=beatOf(c,t); xs.push({show:b.show, say:b.say, parts:[c, t==='shuruk'?'וּ':t==='cholamvav'?'וֹ':NEK[t][0]], partsSay:[V[c], t==='cholamvav'?'o':NEK[t][2]]}); }); }
  realNew.slice(0, 3-xs.length).forEach(w=>xs.push({show:w.show, say:w.say, mean:w.mean, parts:w.say.split('-'), real:true}));
  return xs.slice(0,3);
}
/* review: the things he read before that he missed most, or has not seen longest (spaced, keeps building) */
function review(S, K, R, n){
  if(!n) return []; const H = (S && S.course && S.course.h) || {};
  const seen = Object.keys(H).filter(w=>can(w, K)).map(w=>({w, h:H[w], miss:H[w].slice(-4).filter(x=>!x).length}));
  seen.sort((a,b)=>b.miss-a.miss || a.h.length-b.h.length);
  const xs = seen.slice(0, n).map(x=>wordOf(x.w) || {show:x.w, say:sayOf(x.w), kind:'made'});
  return shuffle(xs, R);
}
function sayOf(w){ const it = WORDS.find(x=>x.show===w); if(it) return it.say; const cs=clusters(w); let s=''; cs.forEach((c,i)=>{ const v=vowelOf(c.m); let id=c.b; if(c.b==='ש') id=c.m.includes('ׂ')?'שׂ':'שׁ'; else if('בכפת'.includes(c.b)) id=c.m.includes('ּ')?c.b+'ּ':c.b;
  if(c.b==='ו' && c.m.includes('ּ') && !v){ s+='oo'; return; } if(c.b==='ו' && c.m.includes('ֹ')){ s+='o'; return; }
  s += (V[id]||'') + (v && NEK[v] ? (i<cs.length-1 && !vowelOf(cs[i+1].m) && i+1===cs.length-1 ? NEK[v][3] : NEK[v][2]) : '') + (v && i<cs.length-1 && vowelOf(cs[i+1].m) ? '-' : ''); }); return s; }

/* ---------- marking and moving on (mastery) ---------- */
/* progress from the first order (2026-12-15/16: listening lessons, then Mem and Shin ...): what he learned there counts here.
   A lesson is passed when every letter or nekudah it teaches was passed before; the gates (checks) he takes again in the new order. */
const OLD_ORDER = ["ear:clap", "ear:first", "ear:blend", "n:kometz+מ+שׁ", "n:ל", "n:closed", "n:ם", "n:בּ", "n:תּ", "n:ר", "n:נ", "n:ן", "n:ד", "n:ה", "check:fortress", "n:pasach", "n:א", "n:ג", "n:ק", "n:ח", "n:ע", "n:ט", "n:ס", "n:quiet", "n:צ", "n:ז", "n:ו", "n:י", "check:fortress2", "n:chirik", "n:yud", "n:ב", "n:כּ", "n:כ", "n:ך", "n:פּ", "n:פ", "n:ף", "check:tower", "n:segol", "n:tzeirei", "n:ת", "n:שׂ", "n:ץ", "check:tower2", "n:cholam", "n:cholamvav", "n:kubutz", "n:shuruk", "check:tower3", "n:sheva", "n:sheva2", "n:kaf-sheva", "check:bridge", "n:chataf", "n:endpasach", "n:dagesh", "n:katan", "check:secrets", "ph:0", "ph:1", "ph:2", "ph:3", "check:siddur"];
/* carry: old progress counts here (a boy is never sent back to Alef). v1: the first order (OLD_ORDER); v2: the course of 2026-12-17
   (each letter read with Kometz); v3: the 2.0 Kriyah plan (LADDER.md). What he had is kept by what it taught: a lesson is done when
   everything it teaches (its letters and nekudos, a side-by-side lesson's letters, a set's vowels) he had before. Checks and siddur
   and chumash lessons he passed stay passed. */
const PART_A = () => SEQ.filter(s=>s.u<=2).flatMap(s=>s.n||[]);
const toksOf = s => s.n && s.n.length ? s.n : s.cmp ? (s.cmp.length ? s.cmp.flat() : PART_A()) : s.set ? s.set.v : null;
/* the live order of 2026-12-17/18 (v2), so a boy's place is the new home of the last lesson he did in it */
const V2_ORDER = ["n:kometz+א+בּ", "n:ב", "n:ג", "n:closed", "n:ד", "n:ה", "n:ו", "n:ז", "n:ח", "n:ט", "check:fortress", "n:י", "n:כּ", "n:כ", "n:ך", "n:ל", "n:מ", "n:ם", "n:נ", "n:ן", "n:ס", "check:fortress2", "n:ע", "n:פּ", "n:פ", "n:ף", "n:צ", "n:ץ", "n:ק", "n:ר", "n:שׁ", "n:שׂ", "n:תּ", "n:ת", "check:letters3", "n:pasach", "n:quiet", "n:chirik", "n:yud", "check:tower", "n:segol", "n:tzeirei", "check:tower2", "n:cholam", "n:cholamvav", "n:kubutz", "n:shuruk", "check:tower3", "n:sheva", "n:sheva2", "n:kaf-sheva", "check:bridge", "n:chataf", "n:endpasach", "n:dagesh", "n:katan", "check:secrets", "ph:0", "ph:1", "ph:2", "ph:3", "check:siddur", "ch:0", "ch:1", "ch:2", "ch:3", "check:chumash"];
/* where he was: the furthest new home of an old lesson he did, up to the earliest new home of an old lesson he had not done yet
   (a lesson the new order moved far later, like closed endings, does not pull his place). A home is the same id, or else the earliest letter lesson that teaches part of it
   (the earliest, so he is never moved past something he has not met) */
function homeOf(id){ const k=SEQ.findIndex(s=>s.id===id); if(k>=0) return k;
  const t=id.startsWith('n:')? id.slice(2).split('+') : null; if(!t) return -1;
  const at=t.map(x=>SEQ.findIndex(s=>s.n && s.n.includes(x))).filter(i=>i>=0); return at.length? Math.min(...at) : -1; }
function placeOf(order,was){ let cap=Infinity; order.forEach(id=>{ if(was[id]==null){ const h=homeOf(id); if(h>=0) cap=Math.min(cap,h); } });
  let r=-1; order.forEach(id=>{ if(was[id]==null) return; const h=homeOf(id); if(h>=0 && h<=cap) r=Math.max(r,h); }); return r; }
function carry(C){ if(C.v===3) return; const got=new Set(), was={};
  if(C.v!==2){ const oldAt=C.at||0; OLD_ORDER.forEach((k,i)=>{ const id='c'+String(i).padStart(2,'0'); if(C.done[id]!=null || i<oldAt){ was[k]=C.done[id]!=null?C.done[id]:0; if(k.startsWith('n:')) k.slice(2).split('+').forEach(t=>got.add(t)); } }); }
  else Object.keys(C.done||{}).forEach(k=>{ was[k]=C.done[k]; if(k.startsWith('n:')) k.slice(2).split('+').forEach(t=>got.add(t)); });
  const done={}; SEQ.forEach(s=>{ const t=toksOf(s); if(was[s.id]!=null) done[s.id]=was[s.id]; else if(t && t.length && t.every(x=>got.has(x))) done[s.id]=0; });
  /* never further back than he was (HoS 2026-12-20): a lesson the new order puts before the place he reached counts as carried (0);
     it stays on C.catch, a short catch-up offered from his place, never his place. */
  const cat=[], reach=placeOf(C.v!==2? OLD_ORDER : V2_ORDER, was);
  SEQ.forEach((s,i)=>{ if(i<reach && done[s.id]==null){ done[s.id]=0; cat.push(s.id); } });
  C.done=done; C.catch=cat; C.tries={}; C.at=0; C.v=3; }
function firstOpen(C){ let a=Math.max(0, Math.min(C.at||0, SEQ.length-1)); while(a<SEQ.length-1 && C.done[SEQ[a].id]!=null) a++; return a; }
const cs = S => { const C = S.course = S.course || {}; C.at = C.at || 0; C.done = C.done || {}; C.tries = C.tries || {}; C.h = C.h || {}; carry(C); C.at = firstOpen(C); return C; };
function mark(S, show, ok, o){ const C = cs(S); const h = C.h[show] = C.h[show] || []; h.push(ok?1:0); if(h.length>8) h.shift();
  if(o && SY()) SY().recordItem(S, show, ok, o); }   // THE ONE SYSTEM: one record per skill
/* today's lesson: a repair lesson first when one is due, else where he is on the road */
const next = S => { const r = S && SY() ? SY().repairDue(S) : null; return r ? 'rep:'+r.id : at(S); };
const begin = (S, id) => { if(SY()) SY().begin(S, id); };
function finish(S, i, score, total, day, opts){   // THE ONE SYSTEM gates: the check 90% right and every new skill read right in the lesson; a land also needs each of its skills right at least once
  const C = cs(S), Y = SY();
  if(typeof i==='string' && i.startsWith('rep:')){ const p = total ? score/total >= Y.TUNE.lessonPass : true; Y.repairDone(S, day, p); return {pass:p, next:C.at, repair:true, landDone:false, land:LANDS[(SEQ[teachOf(i.slice(4))]||SEQ[0]).u]}; }
  const s = SEQ[i]; let pass = total ? score/total >= .9 : true, why = null;
  if(Y){ const g = Y.lessonGate(S, i, score, total); pass = g.pass; why = g.missing.length ? {missing:g.missing} : null;
    if(pass && s.check){ const lg = Y.landGate(S, s.u); if(!lg.pass){ pass = false; why = {weak:lg.weak}; } } }
  if(pass && opts && opts.whisper){ pass = false; why = {whisper:true}; }   // LADDER section 1: he still needed the names on more than a third of his cards: the lesson comes back
  if(pass){ C.done[s.id] = day; if(C.at === i) C.at = firstOpen(Object.assign(C, {at:i+1})); } else C.tries[s.id] = (C.tries[s.id]||0)+1;
  return {pass, why, next: C.at, landDone: pass && (!SEQ[i+1] || SEQ[i+1].u !== s.u), land: LANDS[s.u]};
}
const at = S => S ? Math.min(cs(S).at, SEQ.length-1) : 0;
const progress = S => { const a = S ? cs(S).at : 0; return {at:a, of:SEQ.length, land:LANDS[(SEQ[Math.min(a,SEQ.length-1)]||{}).u||0], pct:Math.round(100*a/SEQ.length)}; };

buildMap();
/* the catch-up (FIX-PROMPT GATE 1): lessons the new order put before his place, carried (0) and not yet played; offered by the grown-up, never his place */
const catchUp = S => { if(!S) return []; const C = cs(S); return (C.catch||[]).filter(id=>C.done[id]===0).map(id=>SEQ.findIndex(s=>s.id===id)).filter(i=>i>=0); };
const placeFrom = ids => placeOf(V2_ORDER, Object.fromEntries(ids.map(i=>[i,1])));
const API = {catchUp, placeFrom, next, begin, skillsOf, teachOf, sid, skillName, stepOf, nfc, SEQ, LANDS, EARS, EARLAND, WORDS, wordPic, PHRASES, MORE, PESUKIM, EAR, RULES, NAME, V, NEK, need, can, knownBefore, knownAfter, lesson, mark, finish, at, progress, meet, sayOf, clusters, drill, TWINS};
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.KriahCourse = API;
})(typeof self !== 'undefined' ? self : this);
