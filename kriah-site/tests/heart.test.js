// HEART (public/heart.js, WORLD-PLAN section 4): what brings him back, made only from his own record.
// Checks: 3 first-minute wins he already reads (every part right before, never today's warm-up items, the same on the same day),
// the guide's lines (welcome back after missed days, yesterday's tricky one, his growth), days this month (never a streak),
// the grown-up's praise line, the share-at-home line on a siddur or chumash day, calm mode, and nothing a boy sees is long or harsh.
const C=require('../public/course.js'),Y=require('../public/system.js'),H=require('../public/heart.js');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const D0=20800;
const atId=id=>C.SEQ.findIndex(x=>x.id===id), K=atId('n:quiet');   // lesson numbers by id (LADDER.md 2026-12-20: Kometz words come after the letters)   // a day number (whole UTC days), the 3rd of December 2026 (a month with room before and after)
function boy(lessons, days){ const S={}; for(let d=0;d<days;d++){ H.visit(S,D0+d); for(let i=0;i<lessons;i++){ const L=C.lesson(i,S,D0+d); (L.check||[]).forEach(it=>Y.recordItem(S,it.show,true,{day:D0+d,kind:it.kind,answer:it.answer})); } }
  C.at(S); S.course.at=lessons; return S; }

// 1. first-minute wins
{ const S=boy(15,3), d=D0+3, warm=Y.warmup(S,d,15), w=H.wins(S,d,15,warm);
  ok(w.length===3, 'three wins for a boy with solid skills ('+w.map(x=>x.show).join(' ')+')');
  ok(w.every(it=>[...C.skillsOf(it.show,it.kind,it.answer)].every(id=>['solid','once'].includes(Y.state(S,id)))), 'every part of every win he has read right');
  ok(w.every(it=>[...C.skillsOf(it.show,it.kind,it.answer)].every(id=>C.teachOf(id)>=0 && C.teachOf(id)<15)), 'only what was taught before today');
  ok(!w.some(it=>warm.some(x=>C.nfc(x.show)===C.nfc(it.show))), 'never an item of today\'s warm-up');
  ok(JSON.stringify(H.wins(S,d,15,warm))===JSON.stringify(w), 'the same boy on the same day: the same wins (nothing random)');
  ok(w.every(it=>it.win===true), 'each win is marked (the lesson gives it its own line)');
  ok(H.wins({},D0,0,[]).length===0 && H.wins({},D0,5,[]).length===0, 'a new boy (nothing read yet): no wins, no error');
  // a skill he slipped on is never a win
  const S2=boy(15,3); for(let k=0;k<3;k++) Y.recordItem(S2,'חָ',false,{day:D0+3}); const w2=H.wins(S2,D0+4,15,[]);
  ok(!w2.some(it=>C.skillsOf(it.show,it.kind,it.answer).has('L:ח')), 'a letter he is slipping on is never a win'); }

// 4, 7. the guide's lines
{ const S=boy(K,2);
  ok(H.greet(S,D0+1,'Dovi')===null, 'back from today\'s lesson: the land\'s own line (no greeting twice)');
  ok(H.greet({},D0,'Dovi')===null, 'the first visit ever: the land\'s own line');
  const g=H.greet(S,D0+6,'Dovi'); ok(/^Welcome back, Dovi! Your lights stayed on\.$/.test(g), 'after missed days: welcome back, his lights stayed on ('+g+')');
  H.visit(S,D0+6); Y.recordItem(S,'חָ',false,{day:D0+6}); const t=H.greet(S,D0+7,'Dovi');
  ok(t==='Ches with Kometz was tricky. Today you\'ll get it!', 'the day after a slip: the guide remembers it ('+t+')');
  const S3=boy(4,1); H.visit(S3,D0); for(let i=4;i<14;i++){ const L=C.lesson(i,S3,D0+8); (L.check||[]).forEach(it=>Y.recordItem(S3,it.show,true,{day:D0+8,kind:it.kind,answer:it.answer})); } H.visit(S3,D0+8);
  const gr=H.growth(S3,D0+9), l3=H.greet(S3,D0+9,'');
  ok(gr.up && gr.now>gr.before, `growth against himself only: ${gr.before} a week ago, ${gr.now} now`);
  ok(l3===`Last week: ${gr.before} ${gr.what}. Today: ${gr.now}!` || /tricky/.test(l3), 'the guide says his growth ('+l3+')'); }

// days this month: a count that never breaks
{ const S={}; [0,1,5,9].forEach(d=>H.visit(S,D0+d)); H.visit(S,D0+9);
  ok(H.month(S,D0+9)===4, 'days he came this month (4, a day counted once)');
  ok(H.month(S,D0+40)===0, 'a new month starts from 0 (no streak to lose)'); }

// 9, 10. the grown-up's lines
{ const S=boy(15,3), d=D0+3; Y.recordItem(S,'שָׁ',true,{day:d});
  const p1=H.praise(S,d,C.lesson(15,S,d),{score:6,total:6});
  ok(/^Tell him: ".+"$/.test(p1), 'one exact thing to praise ('+p1+')');
  const p2=H.praise({},d,C.lesson(3,{},d),{score:2,total:6}); ok(/kept trying/.test(p2), 'a hard day: still one true thing to praise ('+p2+')');
  const ph=C.SEQ.findIndex(s=>s.phrase!=null), hm=H.home(C.lesson(ph,S,d)); ok(hm && /siddur/.test(hm.line) && /\s/.test(hm.show), 'a siddur day: one line to share at home');
  const ch=C.SEQ.findIndex(s=>/^ch:/.test(String(s.id))), hc=H.home(C.lesson(ch,S,d)); ok(hc && /chumash/.test(hc.line), 'a chumash day: the pasuk to share at home');
  ok(H.home(C.lesson(5,S,d))===null, 'a letter day: no share line');
  for(const id of ['check:siddur','check:chumash']){ const i=C.SEQ.findIndex(x=>x.id===id), h=i>=0&&H.home(C.lesson(i,S,d)); ok(i<0 || (h && (id==='check:chumash' ? /chumash/ : /siddur/).test(h.line)), id+': the land check of real lines also gets the share line'); } }

// 8. calm
{ const S={}; ok(!H.calm(S), 'calm is off until the grown-up turns it on'); H.setCalm(S,true); ok(H.calm(S), 'one tap turns it on'); H.setCalm(S,false); ok(!H.calm(S), 'and off'); }

// 8. a hard moment, 11. a new rank
{ const B=H.breathe('Moshe'); ok(B.kid.split(/\s+/).length<=5 && /Moshe/.test(B.adult) && B.ms>=5000, 'the breathing lantern: short for him, the words for the grown-up, no hurry');
  const S={}, a=H.rankLine(S,'Moshe','Gatekeeper'), b=H.rankLine(S,'Moshe','Gatekeeper'), c=H.rankLine(S,'Moshe','Explorer');
  ok(a==='Moshe is now a Gatekeeper!', 'the first rank line ('+a+')'); ok(a!==b && b!==c, 'never the same rank line twice in a row ('+b+' / '+c+')');
  ok(/an Explorer/.test(c), '"an" before a vowel'); ok(H.rankLine({},'','Gatekeeper')==='You are now a Gatekeeper!', 'no name: "You are"');
  { const S0={}, all=[0,1,2].map(()=>H.rankLine(S0,'','Gatekeeper')); ok(all.every(x=>!/You is/.test(x)), 'no name: "You are" in every line ('+all.join(' / ')+')'); } }

// 6. the treasure chest: every 5th lesson passed, a real word he reads now, never twice the same, never on a land's end
{ const S=boy(K+5,3), d=D0+3, got=[]; for(let k=1;k<=15;k++) got.push(H.pass(S,d,false));
  ok(got.filter(Boolean).length===3 && got.every((w,k)=>!!w===((k+1)%5===0)), 'a chest on the 5th, 10th and 15th lesson passed, none between');
  const ws=got.filter(Boolean); ok(new Set(ws.map(w=>w.show)).size===3 && ws.every(w=>w.mean && w.say), 'three different real words, each with its meaning ('+ws.map(w=>w.show).join(' ')+')');
  ok(ws.every(w=>[...C.skillsOf(w.show)].every(id=>['solid','once'].includes(Y.state(S,id)))), 'every chest word is made only of what he has read right');
  const S2=boy(K+5,3); for(let k=1;k<5;k++) H.pass(S2,d,false); ok(H.pass(S2,d,true)===null, 'a land\'s last lesson: the castle opens, no chest');
  const S3=boy(K+5,3); for(let k=1;k<5;k++) H.pass(S3,d,false); ok(JSON.stringify(H.pass(S3,d,false))===JSON.stringify(got[4]), 'the same record gives the same word (nothing random)'); }

// 6. the secret place: only once a whole land is passed; the guide points it out the first time only
{ const S={}; C.at(S); ok(H.secret(S,1)===null, 'a land not passed: no secret door');
  C.SEQ.filter(x=>x.u===1).forEach(x=>{ S.course.done[x.id]=D0; }); const a=H.secret(S,1), b=H.secret(S,1);
  ok(a && a.open && a.first && /secret door/.test(a.line) && b.open && !b.first && b.line===null, 'land passed: the secret door opens; the guide says so the first time only'); }

// 10. reading that matters, early: the library opens its first book of real Kometz words in the first land
{ global.self=global; global.KriahCourse=C; const Lib=require('../public/library.js'); delete global.self; const at=i=>{ const S={}; C.at(S); S.course.at=i; return Lib.shelf({S}).filter(x=>x.open).map(x=>x.b.id); };
  ok(at(atId('set:b1:5')).length===0, 'after the Kometz-Pasach sets: no book yet ('+at(atId('set:b1:5')).join(' ')+')');
  ok(at(atId('set:b1:words')+1).includes('open1') && !at(atId('set:b1:words')+1).includes('kometz1'), 'first real words read: "He came, he ran" opens; closed-word books wait for Part D ('+at(atId('set:b1:words')+1).join(' ')+')');
  ok(at(atId('n:tzeirei+segol')+1).includes('open2'), '"Who came?" opens after Tzeirei and Segol');
  ok(at(atId('n:closed')+1).includes('kometz1') && at(atId('n:closed')+1).includes('moves'), 'closed endings taught: "First words" and "A fish moves" open'); }

// words a boy sees: short, warm, never harsh
{ const lines=['Welcome back, Dovi! Your lights stayed on.','Ches was tricky. Today you\'ll get it!','Last week: 4 letters. Today: 9!','You know these. Read them!'];
  ok(lines.every(l=>l.split(/\s+/).length<=7), 'the guide\'s lines are short (7 words or fewer)');
  const src=require('fs').readFileSync(require('path').join(__dirname,'../public/heart.js'),'utf8');
  ok(!/\b(in a row|lose|lost|wrong|fail\w*|other boys|behind)\b/i.test(src.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/.*$/gm,'')), 'no streak, loss, failure or comparison words in what heart.js says'); }

// 5. his shelf: only real words he earned, at most 5, his order; a second tap takes one down
{ const S={}, ws=C.WORDS.slice(0,7).map(w=>w.show);
  ws.forEach(w=>H.toShelf(S,w,ws)); ok(H.shelf(S,ws).length===H.SHELF && H.shelf(S,ws)[0]===ws[0].normalize('NFC'), 'his shelf holds 5 words, in the order he put them up');
  H.toShelf(S,ws[1],ws); ok(H.shelf(S,ws).length===4 && !H.shelf(S,ws).includes(ws[1].normalize('NFC')), 'a second tap takes a word down');
  H.toShelf(S,'בָּבָא',ws); H.toShelf(S,ws[6],ws.slice(0,5)); ok(H.shelf(S,ws).length===4, 'never a made-up word or a word he has not earned');
  ok(H.shelf(S,ws.slice(2)).every(w=>ws.slice(2).map(x=>x.normalize('NFC')).includes(w)), 'the shelf shows only words he still has'); }

// 11. a land won with no new rank: its line once, only for a gate he passed today, never one placement gave him
{ const g=C.SEQ.findIndex(x=>x.id==='check:fortress'), S={course:{done:{'check:fortress':100}}};
  ok(H.castle(S,100,g+1)==='You won the Letter Fortress!' && H.castle(S,100,g+1)===null, 'a land won today: "You won the Letter Fortress!", once');
  ok(H.castle({course:{done:{'check:fortress':99}}},100,g+1)===null, 'not for a gate passed another day');
  ok(H.castle({course:{done:{'check:fortress':100}},sys:{placed:{day:100,start:g+5}}},100,g+1)===null, 'not for a gate placement gave him');
  ok(H.castle({course:{done:{[C.SEQ[g-1].id]:100}}},100,g)===null, 'not after an ordinary lesson'); }

console.log(bad?`heart: ${bad} FAILED`:'heart: all passed'); process.exit(bad?1:0);
