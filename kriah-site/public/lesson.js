/* Kriyah Kingdom: the rebbe's 5-minute lesson for a group of boys stuck on the same thing (BLUEPRINT.md, door 4).
   Built from the gap the boys share (brain.js holes) in the proven order: I do, we do, you do.
   Every word is for the rebbe; nothing here is shown to a child. */
(function(root){
"use strict";
const B = root.KriahBrain || (typeof require === "function" ? require("./brain.js") : null), {HOLES, STEP} = B;
const esc = t => String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let BANK = null; const bank = () => BANK || (BANK = B.Brain({}).BANK);
const step = id => bank().filter(i=>i.step===id);
/* a fixed shuffle, so the same group gets the same printed lesson all day */
const mix = (a, seed) => { a = a.slice(); let s = seed||7; for(let i=a.length-1;i>0;i--){ s=(s*9301+49297)%233280; const j=Math.floor(s/233280*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const seedOf = t => [...String(t)].reduce((n,c)=>(n*31+c.charCodeAt(0))%100000, 11);
const twoWays = (xs, ys) => { const out=[]; for(let i=0;i<Math.max(xs.length,ys.length);i++){ if(xs[i]) out.push(xs[i]); if(ys[i]) out.push(ys[i]); } return out; };
const HOLD = ['מ','נ','ל','ס','שׁ','שׂ','ו','ז'];

/* ONLY WHAT WAS TAUGHT (REVIEW 2026-12-17): with KN, the tokens every boy in the group has been taught (KriahCourse.knownAfter
   of the earliest lesson among them), an item is shown only when each of its letters, nekudos and rules is in KN; the pool is
   filled up from the course's fixed, checked lists (course-items.js), so a group at lesson 13 reads Kometz beats, not Segol. */
const lib = n => root[n] || (typeof require === "function" ? require(n==='KriahCourse' ? './course.js' : './course-items.js') : null);
const tokOf = c => c.b + (c.m.includes('\u05C1')?'\u05C1':'') + (c.m.includes('\u05C2')?'\u05C2':'') + (c.m.includes('\u05BC')?'\u05BC':'');
let CPOOL = null;
function coursePool(){ if(CPOOL) return CPOOL; const C = lib('KriahCourse'), I = lib('KriahItems'); CPOOL = [];
  if(!C || !I) return CPOOL; const seen = new Set();
  const add = it => { if(!it || !it.show || !['beat','made','real'].includes(it.kind)) return; const w = it.show.normalize('NFC'); if(seen.has(w) || /\s/.test(w)) return; seen.add(w);
    const cs = C.clusters(w); if(!cs.length) return; CPOOL.push({id:'C:'+w, step:'beat', show:it.show, say:it.say, parts:[tokOf(cs[0])], toks:cs.map(tokOf), neks:[], kind:it.kind, n:cs.length, course:true}); };
  Object.values(I.ITEMS||{}).forEach(L => ['ido','wedo','youdo','check','check2'].forEach(k => (L[k]||[]).forEach(add)));
  Object.values(I.BANK||{}).forEach(xs => (Array.isArray(xs)?xs:[]).forEach(add));
  return CPOOL; }
/* the items the group reads: 6 together, then 6 more for turns */
function itemsFor(h, KN){
  const C = KN && lib('KriahCourse'), ok = i => !C || !i.show || C.can(i.show, KN);
  const pool = (id, words) => { const xs = C && ['two','closed'].includes(id) ? [] : step(id).filter(ok);   /* made-up words only from the course's frozen, checked lists (the old brain.js list has open short endings like רִתִ) */ if(!C || !['beat','two','closed'].includes(id)) return xs; const have = new Set(xs.map(i=>i.show.normalize('NFC')));
    return xs.concat(coursePool().filter(i => ok(i) && !have.has(i.show.normalize('NFC')) && (id==='beat' ? words || i.n===1 || i.kind!=='made' : id==='two' && i.kind==='made' && i.n>1))); };
  const sd = seedOf(h.type + (h.where||'') + (h.a||'') + (h.item||'') + (h.step||''));
  let a = [];
  if(h.type==='TWIN' && h.a && h.b){
    const T = i => i.toks || i.parts, has = (i,x) => h.nek ? i.neks[0]===x : T(i).includes(x) && !T(i).includes(x===h.a ? h.b : h.a);   /* a word with the letter anywhere, never with its look-alike too */
    a = twoWays(mix(pool('beat', !h.nek).filter(i=>has(i,h.a)),sd).slice(0,6), mix(pool('beat', !h.nek).filter(i=>has(i,h.b)),sd+1).slice(0,6));
  } else if(h.type==='PART' && h.item){
    const [k,x] = h.item.split(':');
    a = mix(pool('beat', k==='L').filter(i => k==='L' ? (i.toks || i.parts).includes(x) : i.neks[0]===x), sd);
  } else if(h.type==='BLEND') a = mix(pool('beat').filter(i=>HOLD.includes(i.parts[0])), sd);
  else if(['ORDER','GUESS','MEMORY'].includes(h.type)) a = mix(pool('two').concat(pool('closed')), sd);
  else if((h.type==='RULE'||h.type==='SLOW') && h.step && STEP[h.step]) a = mix(pool(h.step), sd);
  else if(h.type==='MEANING') a = mix(pool('m1'), sd);
  else if(h.type==='FORGET') a = mix(pool('beat').concat(pool('two'), pool('closed')), sd);
  else if(h.type==='EAR') a = pool('ear');
  return a.slice(0,12);
}

/* "I do": what the rebbe shows and says first (about a minute) */
function iDo(h, peg){
  const H = HOLES[h.type]||{};
  if(h.type==='TWIN') return `${peg ? `<div class="lpegs">${peg(h.a,h.nek)}${peg(h.b,h.nek)}</div>` : ''}
    <p>Show both side by side. Say what to look for${h.cue ? `: <b>${esc(h.cue)}</b>` : '.'}</p>
    <p>Point to each one 3 times, out of order. They say which it is and why.</p>`;
  if(h.type==='PART') return `${peg && h.item ? `<div class="lpegs">${peg(h.item.split(':')[1], h.item[0]==='N')}</div>` : ''}
    <p>Show the one piece alone. Say it, they say it with you, then each boy says it alone. Trace it in the air together.</p>`;
  if(h.type==='BLEND') return `<p>Hold the first sound and slide into the nekudah, never by names: <b>"mmm…aw, maw"</b>. Show it with your finger sliding under the beat.</p>`;
  if(h.type==='ORDER') return `<p><b>"Finger on the start."</b> Put your finger under the first letter on the right, and slide left as you read.</p>`;
  if(h.type==='GUESS'||h.type==='MEMORY') return `<p>Cover the word with a card. Slide it left one beat at a time. Read each beat before the next one shows. These are made-up words, so nobody can know them by heart.</p>`;
  if(h.type==='RULE' && h.cue) return `<p>Say the rule plainly: <b>${esc(h.cue)}</b></p><p>Read two words with it out loud, pointing to the part that uses the rule.</p>`;
  if(h.type==='SLOW') return `<p>These are right but slow. Read each one once, crisply, and say: "Now we make it quick."</p>`;
  if(h.type==='MEANING') return `<p>Say each word with its meaning, then point to it in the siddur page you daven from.</p>`;
  if(h.type==='EAR') return `<p>No page at all. Say a word slowly in sounds ("d…aw…g"); they say the whole word.</p>`;
  if(h.type==='FORGET') return `<p>Two minutes of yesterday's things before anything new. Short, every day.</p>`;
  return `<p>${esc(H.fix||'')}</p>`;
}

const show = i => i.show ? `<bdi dir="rtl" class="hx">${esc(i.show)}</bdi>` : i.ear ? `${esc(i.ear)} <small>(answer: ${esc(i.say)})</small>` : `<i>"${esc(i.say)}"</i>`;
const card = i => `<span class="lcard${i.ear?' ear':''}" title="${esc(i.say||'')}">${show(i)}</span>`;

/* the whole lesson for one group. names: the boys in it. peg(ch, isNekudah): a memory-peg picture, if there is one */
function render(h, names, peg, KN){
  const H = HOLES[h.type] || {t:h.t||'', fix:'', tonight:''}, it = itemsFor(h, KN), we = it.slice(0,6), you = it.slice(6,12);
  if(h.type==='ADULT') return `<div class="lesson"><p><b>${esc(H.t)}.</b> ${esc(H.means||'')}</p><p>${esc(H.fix||'')}</p></div>`;
  const turns = names.length && you.length ? names.map((n,k)=>`<li><b>${esc(n)}</b>: ${you.filter((_,j)=>j%names.length===k).map(card).join(' ') || you.slice(k%you.length, k%you.length+1).map(card).join(' ')}</li>`).join('') : '';
  return `<div class="lesson">
   <p class="lgoal"><b>${esc(H.t)}</b>${h.where ? ' · <bdi>'+esc(h.where)+'</bdi>' : ''}. ${esc(H.means||'')}</p>
   <h4>1 · I do <small>(1 minute)</small></h4>${iDo(h, peg)}
   ${we.length ? `<h4>2 · We do <small>(2 minutes)</small></h4><p>${h.type==='EAR' ? 'No page. You say each one; they answer together.' : 'Read these together, all at once, your finger under each one.'}</p><div class="lcards">${we.map(card).join('')}</div>` : ''}
   ${turns ? `<h4>3 · You do <small>(2 minutes)</small></h4><p>${h.type==='EAR' ? 'Each boy answers his own, alone.' : 'Each boy reads his own, alone.'} The others listen and give a thumbs up.</p><ul class="lturns">${turns}</ul>` : ''}
   <h4>When one slips</h4><p>Show it, say it together, then he says it alone. Come back to it before the end.</p>
   ${H.tonight ? `<h4>Send home tonight</h4><p>${esc(H.tonight)}</p>` : ''}
  </div>`;
}

root.KriahLesson = {render, itemsFor};
if (typeof module !== "undefined" && module.exports) module.exports = root.KriahLesson;
})(typeof self !== "undefined" ? self : this);
