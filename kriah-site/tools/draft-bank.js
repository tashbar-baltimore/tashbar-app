/* ONE-TIME DRAFT MAKER for the BANK in public/course-items.js (ITEMS seat): for every skill of the course, at least 4 fixed,
   checked items that use only what was taught up to that skill's lesson, for its warm-ups and its repair lesson.
   Real words first, then the lone beat (when a printed page can start a word with it), then made-up words in printed-page
   form. The bank was then read and frozen: CHANGE IT BY HAND in course-items.js, never by running this again. */
'use strict';
const C = require('../public/course.js'), T = require('./item-check.js'), D = require('./draft-course-items.js'), fs = require('fs');
const {SEQ} = C, Y = require('../public/system.js');
const ids = []; SEQ.forEach(s => (s.teaches||[]).concat(s.beats||[]).forEach(x => { if(!ids.includes(x) && !/^PH:/.test(x)) ids.push(x); }));
const sameAdj = say => say.split(' ').some(w => { const b = w.split('-').map(y=>y.replace(/[^aeiouw]+$/,'')); return b.some((y,q)=>q>0 && y===b[q-1]); });
/* candidates for one skill, made around it (fast): the beat alone, then the beat with a neighbour before or after */
const MARKS = {kometz:'\u05B8', pasach:'\u05B7', segol:'\u05B6', tzeirei:'\u05B5', chirik:'\u05B4', cholam:'\u05B9', kubutz:'\u05BB'};
function around(id, K){ const out = [], lets = [...K].filter(x=>C.NAME[x] && !'ךםןףץ'.includes(x) && !['ב','כ','פ','ת'].includes(x)),   /* a word starts with a hard בּ כּ פּ תּ, never a soft one */ vows = ['kometz','tzeirei','chirik','cholam'].filter(v=>K.has(v));
  const ends = [...K].filter(x=>C.NAME[x] && !'אהעויך'.includes(x) && !['בּ','כּ','פּ','תּ','כ','מ','נ','פ','צ'].includes(x));
  const push = sh => { sh = sh.normalize('NFC'); const it = {show:sh, say:T.sound(sh), kind:T.clusters(sh).length===1?'beat':'made'}; out.push(it); };
  const b = id.startsWith('B:') ? id.slice(2) : null; if(!b) return out;
  const cs = T.clusters(b), first = cs[0], soft = 'בכפת'.includes(first.b) && !first.m.includes('\u05BC'), fin = 'ךםןףץ'.includes(first.b);
  if(first.b==='ו' && /[\u05B9\u05BB]/.test(first.m)) return out;   /* Vav with Cholam/Kubutz as a letter: not on a printed page here (SPINE: drop these beats) */
  const dg = first.m.includes('\u05BC') && !(first.b==='ו'), bareFirst = b.replace(/^(.)\u05BC/,'$1');
  const startB = /^[גד]/.test(b) && !dg ? b[0]+'\u05BC'+b.slice(1) : b, midB = dg ? bareFirst : b;
  const hard = 'בכפת'.includes(first.b) && dg;
  if(fin) return out;   /* a final letter with a nekudah (םָ ןַ ...) is not on a printed page: no items (SPINE: drop these beats) */
  if(false){ for(const a of lets.filter(x=>!['ב','כ','פ','ת'].includes(x))) for(const v of vows){ const s0 = (/^[גד]$/.test(a)?a+'\u05BC':a)+MARKS[v]; push(s0+b); } return out; }
  if(!soft) push(startB);
  if(!soft) for(const z of ends) push(startB+(z==='מ'?'ם':z));
  if(!hard) for(const a of lets) for(const v of vows){ const s0 = (/^[גד]$/.test(a)?a+'\u05BC':a)+MARKS[v]; if(!/[\u05B6\u05B7\u05BB]$/.test(midB.replace(/[\u05C1\u05C2]/g,""))) push(s0+midB); for(const z of ends) push(s0+midB+(z)); }   /* a made-up word ends open only on a long sound */
  return out; }
const bank = {}; let thin = [];
for(const id of ids){ const t = C.teachOf(id), have = Y.poolFor(id, t+1).length; if(have >= 4) continue;
  const K = C.knownAfter(t), real = D.ALLREAL.filter(w => C.skillsOf(w.show).has(id) && [...C.skillsOf(w.show)].every(x=>{ const q=C.teachOf(x); return q>=0 && q<=t; }) && !(T.DOUBLE(w.show)&&!K.has('dagesh')) && !T.KAT.has(w.show));
  const made = around(id, K).filter(x => C.skillsOf(x.show).has(id) && [...C.skillsOf(x.show)].every(y=>{ const q=C.teachOf(y); return q>=0 && q<=t; }) && !sameAdj(x.say) && !/-[aeiou]/.test(x.say) && T.clean(x));
  const byLen = (a,b) => T.clusters(a.show).length - T.clusters(b.show).length || (a.show<b.show?-1:1);
  const lone = made.filter(x=>x.kind==='beat'), words = made.filter(x=>x.kind!=='beat').sort(byLen);
  // spread the made-up words over different neighbours (not 4 words that differ by one letter)
  const pick = [], seenL = new Set(); for(const w of words){ const k = T.clusters(w.show).map(c=>c.b).join(''); const f = k.replace(/./g,(ch,i)=>i?ch:''); if(seenL.has(f)) continue; seenL.add(f); pick.push(w); if(pick.length>=6) break; }
  const xs = real.sort(byLen).slice(0,3).map(w=>({show:w.show, say:w.say, kind:'real', mean:w.mean})).concat(lone.slice(0,1).map(x=>({show:x.show, say:x.say, kind:'beat'})), pick.map(x=>({show:x.show, say:x.say, kind:'made'})));
  const need = Math.max(0, 5 - have), out = []; const seen = new Set(Y.poolFor(id, t+1).map(x=>x.show));
  for(const x of xs){ if(out.length >= need) break; if(seen.has(x.show)) continue; seen.add(x.show); out.push(x); }
  if(out.length) bank[id] = out; if(have + out.length < 4) thin.push(id+' '+(have+out.length)); }
module.exports = {bank, thin};
if(require.main===module){ console.log(Object.keys(bank).length+' skills get items; still thin: '+thin.join(', '));
  if(process.argv[2]==='show') for(const [id,xs] of Object.entries(bank)) console.log(id, xs.map(x=>x.show+'('+x.say+')'+(x.kind==='real'?'*':'')).join(' '));
  if(process.argv[2]==='write'){ let src = fs.readFileSync(__dirname+'/../public/course-items.js','utf8');
    const body = Object.entries(bank).map(([id,xs]) => ` ${JSON.stringify(id)}: [\n${xs.map(x=>'  '+JSON.stringify(x)).join(',\n')}\n ]`).join(',\n');
    const block = `/* THE BANK: for each skill whose lessons have fewer than 4 items for it, more fixed items made only of what was taught by its
   lesson, for its warm-ups and repair lesson (key = the skill id in course.js: B:<beat>, L:<letter>, N:<nekudah>, RU:<rule>). */
const BANK = {\n${body}\n};\n`;
    if(/const BANK = \{/.test(src)) throw new Error('BANK already written: change it by hand');
    src = src.replace("const API = {ITEMS, LESSONS: ITEMS,", block+"const API = {ITEMS, BANK, LESSONS: ITEMS,");
    fs.writeFileSync(__dirname+'/../public/course-items.js', src); console.log('BANK written'); } }
