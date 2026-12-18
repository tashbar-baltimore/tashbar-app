/* רש״י, THE RASHI LAB (M. Heinemann 2026-12-01: her Rashi Script Lab, brought into Keser as its own place).
   Her lab, in the Keser Academy look. Made right for Keser: the two hidden stations ("Find Rashi on the page" and "Read real Rashi")
   are left out (her choice), and every answer goes to her records when she is signed in (girl.js), so a right answer earns her a gem
   and a finished round counts as a finished lesson. The Rashi letters are Noto Rashi Hebrew (SIL Open Font License, OFL.txt here).
   Review after live by M. Heinemann herself, a teacher (her choice, 2026-12-01): the words, the names and the "What is Rashi script?" lines). window.KRASHI is for the tests. */
(function(){
"use strict";
/* ---------- data ---------- */
const LETTERS=[
 ["א","Alef",1],["ב","Bais",1],["ג","Gimmel",0],["ד","Dalet",0],["ה","Hey",0],["ו","Vav",0],["ז","Zayin",1],
 ["ח","Ches",0],["ט","Tes",0],["י","Yud",0],["כ","Kaf",0],["ל","Lamed",0],["מ","Mem",0],["נ","Nun",0],
 ["ס","Samech",1],["ע","Ayin",0],["פ","Pey",0],["צ","Tzadi",1],["ק","Kuf",0],["ר","Reish",0],["ש","Shin",1],["ת","Tav",0],
 ["ך","Chaf Sofit",0],["ם","Mem Sofit",1],["ן","Nun Sofit",0],["ף","Fey Sofit",0],["ץ","Tzadi Sofit",1]
].map(([b,n,d])=>({b,n,d:!!d,fin:"ךםןףץ".includes(b)}));
const L=Object.fromEntries(LETTERS.map(x=>[x.b,x]));
const GROUPS=[
 {k:"אחת",c:"--g1",clue:[["ח","is plain: a roof and two straight legs."],["ת","looks like ח, but the left leg has a little foot kicking out at the bottom."],["א","looks like ח, but a tall line shoots up on the left side."]]},
 {k:"וזן",c:"--g2",clue:[["ו","is short, and its leg bends like a knee."],["ז","is short, and stands up straight."],["ן","is long: it drops down below the line."]]},
 {k:"לצ",c:"--g3",clue:[["ל","climbs up high above the other letters."],["צ","has a slanted top, and its tail swings down below the line."]]},
 {k:"גנ",c:"--g4",clue:[["ג","has a little foot sticking out at the bottom."],["נ","has a smooth, curved bottom with no foot."]]},
 {k:"טעמ",c:"--g5",clue:[["מ","has a roof and is open at the bottom."],["ט","is open at the top; its left side drops down below the line."],["ע","is open at the top, with two arms, sitting on the line like a block ע."]]},
 {k:"דר",c:"--g6",clue:[["ד","has a sharp corner; its roof pokes out past its leg, like a block ד."],["ר","is rounder, with no corner sticking out."]]},
 {k:"סם",c:"--g7",clue:[["ס","is a round circle."],["ם","is round too, but with a little tail at the bottom."]]}
];
const LOOK={};GROUPS.forEach(g=>[...g.k].forEach(ch=>LOOK[ch]=[...g.k].filter(x=>x!==ch)));
const SETS={
 known:{t:"Letters we know",l:LETTERS.filter(x=>!x.d)},
 nw:{t:"New letters",l:LETTERS.filter(x=>x.d)},
 look:{t:"Lookalikes",l:LETTERS.filter(x=>LOOK[x.b])},
 fin:{t:"Final letters",l:LETTERS.filter(x=>x.fin)},
 all:{t:"All letters",l:LETTERS}
};
const WORDS={
 known:{t:"Letters we know",w:["גַּן","קֹרַח","כָּל","מִי","נֹחַ","כַּלָּה","פִּתָּה","חִטָּה","עוֹף","דֶּגֶל","גָּדוֹל","מֶלֶךְ","יָד","לֶחֶם"]},
 nw:{t:"Words with new letters",w:["אֶרֶץ","שֵׁנִי","צִיצִית","אֲנִי","שָׁלוֹם","בָּנוֹת","זָקֵן","הָעֵץ","גּוּף","אָבִי","זָהָב","סֵפֶר","שֶׁמֶשׁ","אִמָּא"]},
 fam:{t:"Familiar words",w:["שַׁבָּת","מְנוֹרָה","מְגִלָּה","תּוֹרָה","חוּמָּשׁ","סִדּוּר","חַלָּה","נֵרוֹת","שׁוֹפָר","סֻכָּה","לוּלָב","אֶתְרוֹג","קִדּוּשׁ","הַבְדָּלָה"]},
 look:{t:"Lookalike words",w:["חַזָּן","דּוֹר","נֶדֶר","לָרֶדֶת","נִגּוּן","גַּג","מָגֵן","תָּמִיד","אוֹת","זָוִית","טַעַם","סוּס","אָדָם"]}
};
const ODD=["חַלָּה","קִדּוּשׁ","נֵרוֹת","מְגִלָּה","זְמִירוֹת","חֲנֻכָּה","חֶסֶד","הַבְדָּלָה","בְּרָכָה","תְּפִלָּה","צְדָקָה","מִצְוָה","סְעוּדָה","דַּף"];
const NAMES=[["רָחֵל","Rachel"],["לֵאָה","Leah"],["רִבְקָה","Rivka"],["זְהָבָה","Zahava"],["אֲבִיבָה","Aviva"],["שׁוֹשַׁנָּה","Shoshana"],["תְּהִלָּה","Tehilla"],["חַנָּה","Chana"]];

/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const app=$("#app");
const MARKS=/[֑-ׇ]/g;
const strip=s=>s.replace(MARKS,"");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const store={get(k,d){try{const v=localStorage.getItem("rsl:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("rsl:"+k,JSON.stringify(v))}catch(e){}}};
let level=store.get("level","c"), nik=store.get("nik",true);
const nchoices=()=>({c:2,s:3,t:4})[level];
const R=(s,cls="")=>`<span class="rs ${cls}" dir="rtl">${esc(nik?s:strip(s))}</span>`;
const Rplain=(s,cls="")=>`<span class="rs ${cls}" dir="rtl">${esc(s)}</span>`;
const B=(s,cls="")=>`<span class="bl ${cls}" dir="rtl">${esc(s)}</span>`;
// split word into clusters: base letter + following marks
const clusters=w=>w.match(/[א-ת][֑-ׇ]*|[^א-ת]/g)||[];
function swapWord(w,tries=12){
  const cl=clusters(w);const idx=cl.map((c,i)=>LOOK[c[0]]?i:-1).filter(i=>i>=0);
  if(!idx.length)return null;
  for(let t=0;t<tries;t++){const i=pick(idx);const c=cl[i];const n=cl.slice();n[i]=pick(LOOK[c[0]])+c.slice(1);const r=n.join("");if(strip(r)!==strip(w))return r}
  return null;
}
function misspellings(w,n){const out=new Set();let g=0;while(out.size<n&&g++<60){const r=swapWord(w);if(r&&!out.has(r))out.add(r)}return [...out]}
function stars(k){return store.get("stars:"+k,0)}
function saveStars(k,v){if(v>stars(k))store.set("stars:"+k,v)}
const starStr=n=>"★".repeat(n)+"☆".repeat(3-n);
/* her records (girl.js): each answer is a step (a right one earns a gem), a finished round is a finished lesson */
const LESSON={look:"Rashi Lookalikes",finals:"Rashi Final letters",letters:"Rashi Letter match",memory:"Rashi Memory",words:"Rashi Word match",odd:"Rashi Odd one out",names:"Rashi Name tags"};
const plainQ=h=>{const d=document.createElement("div");d.innerHTML=h;return d.textContent.replace(/\s+/g," ").trim()};
function gem(k,q,ok){try{if(window.SND)SND[ok?'right':'wrong']()}catch(e){}try{if(window.KGIRL&&KGIRL.on)KGIRL.step(LESSON[k]||"Rashi Lab",q,ok)}catch(e){}}
/* Practice stays locked until she has done the three Learn steps (M. Heinemann 2026-12-01: "make the practice locked until the student does
   the three steps for learn"): she opens the Letter chart, gets at least 5 of 6 right in a Lookalikes quick check, and matches all the final
   letters with at most 1 mistake ("don't check it off until she knows it well enough. doesn't need to be 100% but should know it well").
   Kept on this device for each girl who signs in (a girl who is not signed in shares one list on the device). */
const LEARN=["chart","look","finals"];
const who=()=>{try{const m=window.KGIRL&&KGIRL.me();return m&&m.id?m.id:"guest"}catch(e){return "guest"}};
const learned=()=>store.get("learned:"+who(),[]).filter(x=>LEARN.includes(x));
const unlocked=()=>learned().length===LEARN.length;
function learnDone(k){const l=learned();if(!l.includes(k)){l.push(k);store.set("learned:"+who(),l)}}
const LOOK_PASS=5, FINALS_MISSES=1;
function finished(k){try{if(window.KGIRL&&KGIRL.on)KGIRL.done(LESSON[k]||"Rashi Lab")}catch(e){}}

/* ---------- header controls ---------- */
function syncControls(){document.querySelectorAll("[data-lv]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lv===level));$("#nik").setAttribute("aria-pressed",nik)}
document.querySelectorAll("[data-lv]").forEach(b=>{b.setAttribute("aria-label",{c:"Circle",s:"Square",t:"Triangle"}[b.dataset.lv]);b.onclick=()=>{level=b.dataset.lv;store.set("level",level);syncControls();route()}});
$("#nik").onclick=()=>{nik=!nik;store.set("nik",nik);syncControls();route()};
syncControls();

/* ---------- stations ---------- */
const STATIONS=[
 {id:"chart",sec:"learn",ic:"א",t:"Letter chart",d:"Every Rashi letter with its block partner"},
 {id:"look",sec:"learn",ic:"דר",t:"Lookalike letters",d:"Groups that are easy to mix up"},
 {id:"finals",sec:"learn",ic:"ץ",t:"Final letters",d:"Match each final letter"},
 {id:"flash",sec:"practice",ic:"ב",t:"Flashcards",d:"Tap to flip and check yourself",star:0},
 {id:"letters",sec:"practice",ic:"ג",t:"Letter match",d:"Which block letter is it?",star:1},
 {id:"memory",sec:"practice",ic:"ש",t:"Memory game",d:"Find the matching pairs",star:1},
 {id:"words",sec:"practice",ic:"גן",t:"Word match",d:"Find the word in Rashi script",star:1},
 {id:"odd",sec:"practice",ic:"חסד",t:"Odd one out",d:"Spot the word spelled wrong",star:1},
 {id:"names",sec:"practice",ic:"שרה",t:"Name tags",d:"Find each girl's name",star:1},
];
const GOALS=[
 "I know that Rashi is not part of the Chumash text.",
 "I know that Rashi's commentary is printed in Rashi script.",
 "I can match Rashi letters to their block letters.",
 "I can read Rashi words on a blank page.",
 "I can read Rashi words in my Chumash."
];

function home(){
  const L3=learned(), open=unlocked();
  const card=s=>{const lk=s.sec==="practice"&&!open, step=LEARN.indexOf(s.id), ok=step>=0&&L3.includes(s.id);
    return `<button class="station${lk?" locked":""}${ok?" learned":""}" data-go="${s.id}"${lk?' aria-disabled="true"':""}>${lk?'<span class="lock" aria-label="Locked">🔒</span>':ok?'<span class="tick" aria-label="Done">✓</span>':step>=0?`<span class="stepn">Step ${step+1}</span>`:""}`+card0(s)};
  const card0=s=>`<span class="ic ${'rs'}" style="${s.ic.length>3?'font-size:1.05rem':s.ic.length>1?'font-size:1.5rem':''}" aria-hidden="true">${s.ic}</span><span><b>${s.t}</b><small>${s.d}</small>${s.star?`<span class="stars" aria-label="${stars(s.id)} of 3 stars">${starStr(stars(s.id))}</span>`:""}</span></button>`;
  const sec=(k)=>STATIONS.filter(s=>s.sec===k).map(card).join("");
  const g=store.get("goals",[]);
  app.innerHTML=`
  <section class="hero">
    <div class="intro">
      <h2>What is Rashi script?</h2>
      <p>When we have a question on a <span class="bl">פָּסוּק</span>, we look to the <span class="bl">מְפָרְשִׁים</span> for an answer, like <span class="bl">רַשִׁ״י</span>.</p>
      <ul>
        <li><b>Rashi is not part of the Chumash text.</b> It is a commentary printed underneath.</li>
        <li>Rashi is printed in its own script. That is how his commentary was first printed, over 500 years ago.</li>
        <li>Rashi himself did not write in this script! The printers chose it.</li>
        <li>Most Rashi letters look a lot like block letters. A few look very different.</li>
      </ul>
    </div>
    <div class="sample" aria-label="Sample: the word shalom in Rashi script and block letters">
      <div class="row"><span class="lbl">Rashi script</span>${Rplain("שָׁלוֹם עֲלֵיכֶם")}</div>
      <div class="row"><span class="lbl">Block letters</span>${B("שָׁלוֹם עֲלֵיכֶם")}</div>
    </div>
  </section>
  <div class="section-h"><h2>Learn</h2><span>Start here: ${L3.length} of 3 steps done</span></div><div class="grid">${sec("learn")}</div>
  <div class="section-h"><h2>Practice</h2><span>${open?"Pick your shape at the top":"🔒 Opens when you finish the 3 Learn steps"}</span></div><div class="grid${open?"":" lockgrid"}">${sec("practice")}</div>
  <p class="locknote" id="locknote" aria-live="polite"></p>
  <div class="section-h"><h2>My Rashi goals</h2><span>Check off what you can do</span></div>
  <div class="goals">${GOALS.map((t,i)=>`<label class="goal"><input type="checkbox" id="goal${i}" data-g="${i}" ${g.includes(i)?"checked":""}>${t}</label>`).join("")}</div>`;
  app.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{if(b.classList.contains("locked")){const n=$("#locknote");n.textContent="Finish the 3 Learn steps first: "+LEARN.filter(x=>!L3.includes(x)).map(x=>STATIONS.find(t=>t.id===x).t).join(", ")+".";n.classList.remove("shake");void n.offsetWidth;n.classList.add("shake");return}go(b.dataset.go)});
  app.querySelectorAll("[data-g]").forEach(c=>c.onchange=()=>{const s=new Set(store.get("goals",[]));c.checked?s.add(+c.dataset.g):s.delete(+c.dataset.g);store.set("goals",[...s])});
}
function shell(title,sub){
  app.innerHTML=`<div class="bar"><button class="back" id="back">← All stations</button><h2>${title}</h2>${sub?`<p class="sub">${sub}</p>`:""}</div><div id="act"></div>`;
  $("#back").onclick=()=>go("");
  return $("#act");
}
function chips(opts,cur,on){return `<div class="chips">${Object.entries(opts).map(([k,v])=>`<button class="chip" data-chip="${k}" aria-pressed="${k===cur}">${v}</button>`).join("")}</div>`}
function bindChips(root,on){root.querySelectorAll("[data-chip]").forEach(b=>b.onclick=()=>on(b.dataset.chip))}

/* ---------- Chart ---------- */
function vChart(){
  learnDone("chart");
  const a=shell("Letter chart","Big letter = Rashi script. Small letter = block. Tap a letter to see its name.");
  let colors=store.get("chartColors",true), hide=false;
  const draw=()=>{
    a.innerHTML=`<div class="chips">
      <button class="chip" id="cc" aria-pressed="${colors}">Show colors</button>
      <button class="chip" id="hb" aria-pressed="${hide}">Hide block letters (test yourself)</button></div>
      <div class="chart ${colors?"colors":""} ${hide?"hideblock":""}" dir="rtl">${LETTERS.map(x=>`<button class="tile ${x.d?"dif":"sim"}" data-b="${x.b}" aria-label="${x.n}">${Rplain(x.b)}${B(x.b)}<span class="nm">${x.n}</span></button>`).join("")}</div>
      ${colors?`<div class="legend"><span><i class="sw s"></i>Looks like the block letter</span><span><i class="sw d"></i>Looks very different: learn these!</span></div>`:""}`;
    $("#cc").onclick=()=>{colors=!colors;store.set("chartColors",colors);draw()};
    $("#hb").onclick=()=>{hide=!hide;draw()};
    a.querySelectorAll(".tile").forEach(t=>t.onclick=()=>t.classList.toggle("open"));
  };draw();
}

/* ---------- Lookalikes ---------- */
function vLook(){
  const a=shell("Lookalike letters","These Rashi letters are easy to mix up. Look closely, then try the quick check.");
  let gi=0, hide=false;
  const draw=()=>{
    const g=GROUPS[gi];
    a.innerHTML=`${chips(Object.fromEntries(GROUPS.map((g,i)=>[i,`<span class="rs" dir="rtl" style="font-size:1.5rem">${[...g.k].join(" ")}</span>`])),String(gi))}
     <div class="panel">
      <div class="lgrp">${[...g.k].map(ch=>`<div class="lcard" style="border-color:var(${g.c})">${Rplain(ch)}<span ${hide?'style="visibility:hidden"':""}>${B(ch)}<span class="nm">${L[ch].n}</span></span></div>`).join("")}</div>
      <div class="clue">${g.clue.map(([ch,t])=>`<p><span class="k">${B(ch)} ${L[ch].n}</span> ${t}</p>`).join("")}
        <p class="note">Can you make up your own trick to remember them?</p></div>
      <div class="btnrow"><button class="btn ghost" id="hide">${hide?"Show":"Hide"} block letters</button><button class="btn" id="chk">Quick check</button></div>
     </div>`;
    bindChips(a,k=>{gi=+k;draw()});
    $("#hide").onclick=()=>{hide=!hide;draw()};
    $("#chk").onclick=()=>{
      const letters=[...g.k];
      let seq=[];while(seq.length<6)seq=seq.concat(shuf(letters));seq=seq.slice(0,6);
      runQuiz(a,(i)=>{if(i===0){seq=[];while(seq.length<6)seq=seq.concat(shuf(letters));seq=seq.slice(0,6)}const ans=seq[i];return{ask:`Tap the Rashi letter <b>${B(ans)} ${L[ans].n}</b>`,prompt:"",choices:shuf(letters).map(c=>({html:Rplain(c,"l"),ok:c===ans})),rtl:1}},6,null,draw,"look");
    };
  };draw();
}

/* ---------- Finals ---------- */
function vFinals(){
  const a=shell("Final letters","Draw a line in your mind: tap a Rashi letter, then tap its block partner.");
  const fins=LETTERS.filter(x=>x.fin).map(x=>x.b);
  let left=shuf(fins), right=shuf(fins), sel=null, done=new Set(), misses=0;
  const draw=()=>{
    a.innerHTML=`<div class="panel"><p class="pairnote">Rashi script → block letter</p>
     <div class="match"><div class="col">${left.map(c=>`<button class="choice ${done.has(c)?"right":""} ${sel===c?"sel":""}" data-l="${c}" ${done.has(c)?"disabled":""}>${Rplain(c,"l")}</button>`).join("")}</div>
     <div class="col">${right.map(c=>`<button class="choice ${done.has(c)?"right":""}" data-r="${c}" ${done.has(c)?"disabled":""}>${B(c)}</button>`).join("")}</div></div>
     <div class="fb" id="fb" aria-live="polite"></div>
     ${done.size===fins.length?`<div class="btnrow"><button class="btn" id="again">Mix them up again</button></div>`:""}</div>`;
    const fb=$("#fb");
    if(done.size===fins.length){const was=learned().includes("finals"),pass=misses<=FINALS_MISSES;if(pass)learnDone("finals");
      fb.className="fb "+(pass||was?"ok":"no");fb.textContent=(misses?`All matched! (${misses} tries to fix)`:"All matched on the first try!")+(was?"":pass?" ✓ Step 3 done!":` To finish Step 3, match them with no more than ${FINALS_MISSES} mistake. Mix them up and try again!`);$("#again").onclick=()=>{left=shuf(fins);right=shuf(fins);done.clear();misses=0;sel=null;draw()}}
    a.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{sel=b.dataset.l;draw()});
    a.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{
      if(!sel){fb.className="fb";fb.textContent="Tap a Rashi letter first.";return}
      if(b.dataset.r===sel){gem("finals","Final letter "+L[sel].n,true);done.add(sel);sel=null;if(done.size===fins.length)finished("finals");draw()}
      else{misses++;gem("finals","Final letter "+L[sel].n,false);b.classList.add("wrong");fb.className="fb no";fb.textContent="Not a match. Look again!";setTimeout(()=>b.classList.remove("wrong"),400)}
    });
  };draw();
}

/* ---------- Flashcards ---------- */
function vFlash(){
  const a=shell("Flashcards","Say the letter's name, then tap the card to check.");
  let set=store.get("flashSet","all"), deck=SETS[set].l.slice(), i=0, flip=false;
  const draw=()=>{
    const x=deck[i];
    a.innerHTML=`${chips(Object.fromEntries(Object.entries(SETS).map(([k,v])=>[k,v.t])),set)}
     <div class="flash"><button class="fcard ${flip?"flip":""}" id="fc" aria-label="Flashcard. Tap to flip.">
       <span class="face">${Rplain(x.b)}<span class="hint">Tap to flip</span></span>
       <span class="face back">${B(x.b)}<span class="nm">${x.n}</span></span></button></div>
     <p class="counter">${i+1} of ${deck.length}</p>
     <div class="btnrow"><button class="btn ghost" id="prev">← Back</button><button class="btn ghost" id="mix">Shuffle</button><button class="btn" id="next">Next →</button></div>`;
    bindChips(a,k=>{set=k;store.set("flashSet",k);deck=SETS[k].l.slice();i=0;flip=false;draw()});
    $("#fc").onclick=()=>{flip=!flip;$("#fc").classList.toggle("flip",flip)};
    $("#next").onclick=()=>{i=(i+1)%deck.length;flip=false;draw()};
    $("#prev").onclick=()=>{i=(i-1+deck.length)%deck.length;flip=false;draw()};
    $("#mix").onclick=()=>{deck=shuf(deck);i=0;flip=false;draw()};
  };
  draw();
}

/* ---------- Quiz engine ---------- */
function runQuiz(root,make,total,key,onExit,rec){
  rec=rec||key;
  let n=0,score=0,res=[],q=null,locked=false;
  const next=()=>{
    if(n>=total)return finish();
    q=make(n);locked=false;
    root.innerHTML=`<div class="panel"><div class="qhead"><div class="dots">${Array.from({length:total},(_,i)=>`<i class="${res[i]===1?"ok":res[i]===0?"no":""} ${i===n?"cur":""}"></i>`).join("")}</div><span class="score">${score} / ${total}</span></div>
      <div class="prompt"><div class="ask">${q.ask}</div>${q.prompt}</div>
      <div class="choices" ${q.rtl?'dir="rtl"':""}>${q.choices.map((c,i)=>`<button class="choice" data-i="${i}">${c.html}</button>`).join("")}</div>
      <div class="fb" id="fb" aria-live="polite"></div><div class="btnrow" id="nx"></div></div>`;
    root.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{
      if(locked)return;locked=true;const c=q.choices[+b.dataset.i];const fb=$("#fb",root);gem(rec,plainQ(q.ask+" "+q.prompt),!!c.ok);
      root.querySelectorAll(".choice").forEach(x=>x.disabled=true);
      if(c.ok){b.classList.add("right");score++;res[n]=1;fb.className="fb ok";fb.textContent=pick(["Yes!","Right!","You got it!","Great reading!"]);n++;setTimeout(next,900)}
      else{b.classList.add("wrong");res[n]=0;const ri=q.choices.findIndex(x=>x.ok);root.querySelector(`.choice[data-i="${ri}"]`).classList.add("right");fb.className="fb no";fb.innerHTML=q.why||"Not this one. The right answer is in green.";n++;$("#nx",root).innerHTML=`<button class="btn" id="nb">Next →</button>`;$("#nb",root).onclick=next;$("#nb",root).focus()}
    });
  };
  const finish=()=>{
    const s=score/total>=.9?3:score/total>=.7?2:score/total>=.4?1:0;
    if(key)saveStars(key,s);
    finished(rec);
    let stepNote="";
    if(rec==="look"){const was=learned().includes("look");if(score>=LOOK_PASS){learnDone("look");stepNote=was?"":`<p class="stepok">✓ Step 2 done! You know your lookalikes.</p>`}
      else if(!was)stepNote=`<p class="stepno">Get ${LOOK_PASS} out of ${total} right to finish Step 2. Look at the letters again, then try once more!</p>`}
    try{if(window.SND)setTimeout(SND.win,250)}catch(e){}
    root.innerHTML=`<div class="panel done"><div class="big" aria-label="${s} of 3 stars">${starStr(s)}</div><h3>${score} out of ${total}</h3><p>${s===3?"Excellent! You are a Rashi reader.":s===2?"Very good! Try once more for 3 stars.":"Good work. Practice makes it easier!"}</p>${stepNote}
      <div class="btnrow"><button class="btn" id="ag">Play again</button>${onExit?`<button class="btn ghost" id="bk">Back</button>`:""}</div></div>`;
    $("#ag",root).onclick=()=>{n=0;score=0;res=[];next()};
    if(onExit)$("#bk",root).onclick=onExit;
  };
  next();
}

/* ---------- Letter match ---------- */
function vLetters(){
  const a=shell("Letter match","Look at the Rashi letter. Which block letter is it?");
  let set=store.get("letSet","known");
  const start=()=>{
    const head=chips(Object.fromEntries(Object.entries(SETS).map(([k,v])=>[k,v.t])),set);
    const box=document.createElement("div");a.innerHTML=head;a.appendChild(box);
    bindChips(a,k=>{set=k;store.set("letSet",k);start()});
    const pool=SETS[set].l;let order=shuf(pool);
    runQuiz(box,i=>{
      const x=order[i%order.length];const k=nchoices();
      let others=[];
      if(level==="t"&&LOOK[x.b])others=LOOK[x.b].slice();
      const rest=shuf(LETTERS.filter(y=>y.b!==x.b&&!others.includes(y.b)&&(level==="c"?!(LOOK[x.b]||[]).includes(y.b):true))).map(y=>y.b);
      others=shuf(others).concat(rest).slice(0,k-1);
      const opts=shuf([x.b,...others]);
      const rev=i%2===1;
      return rev
       ?{ask:`Find the Rashi letter for <b>${B(x.b)}</b>`,prompt:"",choices:opts.map(c=>({html:Rplain(c,"l"),ok:c===x.b})),rtl:1}
       :{ask:"Which block letter is this?",prompt:Rplain(x.b,"big"),choices:opts.map(c=>({html:B(c),ok:c===x.b})),rtl:1,why:`That Rashi letter is <b>${x.n}</b>.`};
    },10,"letters");
  };start();
}

/* ---------- Word match ---------- */
function vWords(){
  const a=shell("Word match","Find the word that matches. Read every letter carefully!");
  let set=store.get("wordSet","known");
  const start=()=>{
    a.innerHTML=chips(Object.fromEntries(Object.entries(WORDS).map(([k,v])=>[k,v.t])),set);
    const box=document.createElement("div");a.appendChild(box);
    bindChips(a,k=>{set=k;store.set("wordSet",k);start()});
    const list=shuf(WORDS[set].w);
    runQuiz(box,i=>{
      const w=list[i%list.length];const k=nchoices();
      let wrong=[];
      if(level==="c"){wrong=shuf(list.filter(x=>x!==w)).slice(0,k-1)}
      else if(level==="s"){wrong=misspellings(w,1);wrong=wrong.concat(shuf(list.filter(x=>x!==w))).slice(0,k-1)}
      else{wrong=misspellings(w,k-1);if(wrong.length<k-1)wrong=wrong.concat(shuf(list.filter(x=>x!==w))).slice(0,k-1)}
      const opts=shuf([w,...wrong]);
      if(i%2===0) return{ask:"Find this word in Rashi script",prompt:B(w,"word"),choices:opts.map(c=>({html:R(c),ok:c===w})),rtl:1};
      return{ask:"Read the Rashi word. Which word is it?",prompt:R(w,"word"),choices:opts.map(c=>({html:B(nik?c:strip(c),"word"),ok:c===w})),rtl:1};
    },10,"words");
  };start();
}

/* ---------- Odd one out ---------- */
function vOdd(){
  const a=shell("Odd one out","One word is spelled wrong. Can you find it?");
  const list=shuf(ODD);
  const box=document.createElement("div");a.appendChild(box);
  runQuiz(box,i=>{
    const w=list[i%list.length];const k=level==="c"?3:4;
    const bad=misspellings(w,1)[0]||strip(w).split("").reverse().join("");
    const opts=shuf([bad,...Array(k-1).fill(w)]);
    return{ask:level==="t"?"Which Rashi word is spelled wrong?":`The word is <b>${B(w)}</b>. Which one is spelled wrong?`,prompt:"",choices:opts.map(c=>({html:R(c),ok:c===bad})),rtl:1,why:`The misspelled one is in green. It should be ${B(w)}.`};
  },10,"odd");
}

/* ---------- Names ---------- */
function vNames(){
  const a=shell("Name tags","Find the name tag that is spelled correctly in Rashi script.");
  const list=shuf(NAMES);
  const box=document.createElement("div");a.appendChild(box);
  runQuiz(box,i=>{
    const [h,e]=list[i%list.length];const k=nchoices();
    let wrong=misspellings(h,k-1);
    if(wrong.length<k-1)wrong=wrong.concat(shuf(NAMES.filter(x=>x[0]!==h).map(x=>x[0]))).slice(0,k-1);
    const opts=shuf([h,...wrong]);
    return{ask:"Find the name tag for",prompt:`<div class="eng">${e}</div>${level!=="t"?B(h,"word"):""}`,choices:opts.map(c=>({html:R(c),ok:c===h})),rtl:1};
  },NAMES.length,"names");
}

/* ---------- Memory ---------- */
function vMemory(){
  const a=shell("Memory game","Turn over two cards. Match each Rashi letter with its block letter.");
  const start=()=>{
    const np={c:6,s:8,t:10}[level];
    let pool=level==="t"?shuf(SETS.look.l).slice(0,np):shuf(LETTERS).slice(0,np);
    if(pool.length<np)pool=pool.concat(shuf(LETTERS.filter(x=>!pool.includes(x))).slice(0,np-pool.length));
    const cards=shuf(pool.flatMap(x=>[{b:x.b,r:1},{b:x.b,r:0}]));
    let up=[],got=new Set(),turns=0,busy=false;
    const draw=()=>{
      a.innerHTML=`<div class="panel"><div class="qhead"><span class="score">Pairs: ${got.size} / ${np}</span><span class="score">Turns: ${turns}</span></div>
       <div class="mem" dir="rtl">${cards.map((c,i)=>{const open=up.includes(i)||got.has(c.b);return`<button class="mc ${open?"up":""} ${got.has(c.b)?"got":""}" data-i="${i}" aria-label="${open?(c.r?"Rashi ":"Block ")+L[c.b].n:"Hidden card"}">${open?(c.r?Rplain(c.b):B(c.b)):"?"}</button>`}).join("")}</div>
       <div class="btnrow"><button class="btn ghost" id="new">New game</button></div></div>`;
      $("#new").onclick=start;
      a.querySelectorAll(".mc").forEach(b=>b.onclick=()=>{
        const i=+b.dataset.i;if(busy||up.includes(i)||got.has(cards[i].b))return;
        up.push(i);
        if(up.length===2){turns++;const [x,y]=up.map(j=>cards[j]);
          if(x.b===y.b&&x.r!==y.r){got.add(x.b);gem("memory","Memory pair "+L[x.b].n,true);up=[];draw();
            if(got.size===np){const s=turns<=np+3?3:turns<=np*2?2:1;saveStars("memory",s);finished("memory");
              a.querySelector(".panel").insertAdjacentHTML("beforeend",`<div class="done"><div class="big">${starStr(s)}</div><h3>All pairs in ${turns} turns!</h3></div>`)}}
          else{busy=true;draw();setTimeout(()=>{up=[];busy=false;draw()},1100)}}
        else draw();
      });
    };draw();
  };start();
}

/* ---------- routing ---------- */
const VIEWS={chart:vChart,look:vLook,finals:vFinals,flash:vFlash,letters:vLetters,words:vWords,odd:vOdd,names:vNames,memory:vMemory};
function go(id){if(location.hash.slice(1)===id){route()}else{location.hash=id?id:"";if(!id)route()}}
function route(){let id=location.hash.slice(1);const st=STATIONS.find(s=>s.id===id);if(st&&st.sec==="practice"&&!unlocked()){history.replaceState(null,"",location.pathname+location.search);id=""}(VIEWS[id]||home)();window.scrollTo(0,0)}
window.addEventListener("hashchange",route);
window.KRASHI={go,LEARN,get learned(){return learned()},get unlocked(){return unlocked()},LETTERS,GROUPS,WORDS,ODD,NAMES,STATIONS,views:Object.keys(VIEWS),get level(){return level},get nik(){return nik}};
route();
})();
