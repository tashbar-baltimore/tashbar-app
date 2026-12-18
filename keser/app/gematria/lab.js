/* KESER GIRLS 3.0 · גימטריא (M. Heinemann 2026-11-30: "I want to add another thing called Gematria", her own Gematria Lab from another Claude chat,
   brought in whole and made right for Keser). Five games: Code Breaker, Number Builder, Find It (בְּמִדְבַּר), Puzzles, 60-Second Lightning.
   Changes from her lab: the Divine Name in the pasuk word list is written ה׳ (and the word אֵל as קֵל), one typo fixed (פִּינְחָס),
   its own score is called "Score" (house points are separate), and every answer goes to her records when she is signed in (girl.js), so a right
   answer earns her a real gem. REBBE: review after live (pesukim, the first-word list of בְּמִדְבַּר, the puzzles). */
const L = {'א':1,'ב':2,'ג':3,'ד':4,'ה':5,'ו':6,'ז':7,'ח':8,'ט':9,'י':10,'כ':20,'ל':30,'מ':40,'נ':50,'ס':60,'ע':70,'פ':80,'צ':90,'ק':100,'ר':200,'ש':300,'ת':400};
const ROWS=[['א','ב','ג','ד','ה','ו','ז','ח','ט'],['י','כ','ל','מ','נ','ס','ע','פ','צ'],['ק','ר','ש','ת']];
const ORDER=Object.entries(L).sort((a,b)=>b[1]-a[1]);
function toHeb(n){let s='';
  while(n>=400){s+='ת';n-=400}
  for(const [c,v] of [['ש',300],['ר',200],['ק',100]]) if(n>=v){s+=c;n-=v}
  if(n===15) return s+'טו'; if(n===16) return s+'טז';
  for(const [c,v] of ORDER) if(v<100&&n>=v){s+=c;n-=v}
  return s}
function mark(s){return s.length===1? s+'׳' : s.slice(0,-1)+'״'+s.slice(-1)}
function val(s){return [...s].reduce((t,c)=>t+(L[c]||0),0)}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));

const SPECIAL={613:'all the mitzvos',248:'mitzvos aseh',365:'mitzvos lo saaseh',120:"Moshe Rabbeinu's age",18:'חַי, life',787:'this year, 5787',89:'the most pesukim in one perek'};
/* LEVELS (M. Heinemann 2026-12-09: "make the gematria into levels ... they start at the lower numbers and they work up to the higher numbers.
   It doesn't necessarily have to be locked ... go through 20 examples and, oh, you got to the next level, got the harder ones").
   Code Breaker, Number Builder and Lightning share one ladder. 20 right answers in a level move her up to the next one; she may tap any level
   (nothing is locked). Her level is kept on this computer for her (by her sign-in). Each level she reaches is saved as a finished lesson
   ("Gematria Level 2"), so her teacher sees it and she earns the gems for a finished lesson. */
const PER=20, notRound=(a,b)=>{let n;do n=rnd(a,b);while(n%10===0);return n};
const LEVELS=[
 {name:'1 to 9',   what:'one letter each',            vals:true,  hund:false, pick:()=>rnd(1,9)},
 {name:'Tens',     what:'the tens, and 1 to 9',       vals:true,  hund:false, pick:()=>Math.random()<.6?rnd(1,9)*10:rnd(1,9)},
 {name:'11 to 30', what:'two letters, and the special <bdi>ט״ו</bdi> and <bdi>ט״ז</bdi>',   vals:false, hund:false, pick:()=>Math.random()<.25?[15,16][rnd(0,1)]:notRound(11,29)},
 {name:'31 to 99', what:'any two letters',                vals:false, hund:false, pick:()=>notRound(31,99)},
 {name:'100 to 499', what:'the hundreds letters: <bdi>ק ר ש ת</bdi>',                    vals:false, hund:true,  pick:()=>{const h=rnd(1,4)*100,r=Math.random();return h+(r<.2?0:r<.35?[15,16][rnd(0,1)]:rnd(1,99))}},
 {name:'500 to 999', what:'two hundreds letters together, like <bdi>תק</bdi>',                    vals:false, hund:true,  pick:()=>rnd(500,999)},
 {name:'Expert',   what:'any number, and the famous ones', vals:false, hund:true,  pick:()=>{if(Math.random()<.3){const k=[613,248,365,120,787,18,89];return k[rnd(0,k.length-1)]}return rnd(1,999)}}];
/* M. Heinemann 2026-12-09: "lock levels 4 through 7": Levels 1-3 are open; 4-7 open only by getting 20 right on the level before.
   (saved as gm-level2: the first look link let a tap open any level, so those saved levels are not used) */
/* M. Heinemann 2026-12-15: her teacher's one switch (staff page) opens every level for her */
const FREE=3, lvOpen=v=>!!(window.KGIRL&&KGIRL.openAll)||v<=FREE||v<=G.top;
const G={lv:1,n:0,top:1}, GKEY=()=>'gm-level2.'+((window.KGIRL&&KGIRL.me()&&KGIRL.me().id)||'guest');
try{const o=JSON.parse(localStorage.getItem(GKEY())||'null');if(o&&o.lv>=1&&o.lv<=LEVELS.length){G.lv=o.lv;G.n=Math.min(o.n||0,PER-1);G.top=Math.max(o.top||1,o.lv)}}catch(e){}
function gsave(){try{localStorage.setItem(GKEY(),JSON.stringify(G))}catch(e){}}
function pickNum(){return LEVELS[G.lv-1].pick()}
const LEVELED=m=>m==='decode'||m==='build'||m==='light';
function drawLevel(){const L1=LEVELS[G.lv-1], last=G.lv===LEVELS.length;
  $('lvName').textContent='Level '+G.lv+' · '+L1.name; $('lvWhat').innerHTML=L1.what;
  $('lvBar').style.width=(last?100:G.n/PER*100)+'%';
  $('lvLeft').textContent=last?'Top level! Keep going.':(G.n+' of '+PER+' right · '+(PER-G.n)+' more to Level '+(G.lv+1));
  document.querySelectorAll('#lvPick button').forEach(b=>{const v=+b.dataset.lv;b.setAttribute('aria-pressed',v===G.lv);b.classList.toggle('got',v<=G.top);const o=lvOpen(v);b.disabled=!o;b.textContent=o?String(v):v+' 🔒';b.setAttribute('aria-label','Level '+v+', '+LEVELS[v-1].name+(o?'':', locked: get 20 right on Level '+(v-1)+' to open it'));b.title=o?'':'Get 20 right on Level '+(v-1)+' to open it'});}
/* one more right answer in a level game: 20 move her up (the message shows with the answer, or as a banner in Lightning) */
function climb(){if(!LEVELED(S.mode)||G.lv>=LEVELS.length){return ''}
  G.n++; let up='';
  if(G.n>=PER){G.lv++;G.n=0;G.top=Math.max(G.top,G.lv);up=G.lv;
    try{if(window.KGIRL&&KGIRL.on)KGIRL.done('Gematria Level '+(G.lv-1))}catch(e){}}
  gsave(); drawLevel();
  if(!up) return '';
  try{if(window.SND)setTimeout(SND.levelup,380)}catch(e){}
  const msg='<div class="levelup" role="status"><b>Level '+up+'!</b> You did 20 right. Now: '+LEVELS[up-1].name+' — '+LEVELS[up-1].what+'.</div>';
  if(S.mode==='light'){const b=$('lvToast');b.innerHTML=msg;b.hidden=false;clearTimeout(b._t);b._t=setTimeout(()=>{b.hidden=true},2600);return ''}
  return msg}

const POS=[
 ['בְּרֵאשִׁית',1,1,'The very first posuk of the Torah'],['בְּרֵאשִׁית',1,27,'ה׳ creates man in His image'],['בְּרֵאשִׁית',2,7,'Adam is formed from the earth'],
 ['בְּרֵאשִׁית',6,9,'Parshas Noach begins'],['בְּרֵאשִׁית',12,1,'לֶךְ לְךָ, Avraham is told to go'],['בְּרֵאשִׁית',15,5,'Count the stars'],
 ['בְּרֵאשִׁית',18,1,'ה׳ appears to Avraham at his tent'],['בְּרֵאשִׁית',22,1,'The start of the Akeidah'],['בְּרֵאשִׁית',24,67,'Yitzchak brings Rivka into Sarah’s tent'],
 ['בְּרֵאשִׁית',25,19,'Parshas Toldos begins'],['בְּרֵאשִׁית',28,10,'Yaakov leaves Be’er Sheva'],['בְּרֵאשִׁית',49,1,'Yaakov calls his sons'],
 ['בְּרֵאשִׁית',50,26,'The last posuk of Bereishis'],['שְׁמוֹת',3,1,'Moshe at the burning bush'],['שְׁמוֹת',12,2,'The first mitzvah: Rosh Chodesh'],
 ['שְׁמוֹת',14,31,'They believed in ה׳ and in Moshe'],['שְׁמוֹת',15,1,'אָז יָשִׁיר, the Shirah'],['שְׁמוֹת',20,2,'אָנֹכִי, the first of the Aseres HaDibros'],
 ['שְׁמוֹת',25,8,'Make Me a Mishkan'],['וַיִּקְרָא',19,2,'קְדֹשִׁים תִּהְיוּ'],['וַיִּקְרָא',19,18,'וְאָהַבְתָּ לְרֵעֲךָ כָּמוֹךָ'],
 ['וַיִּקְרָא',23,40,'The arba minim'],['בְּמִדְבַּר',6,24,'Birchas Kohanim begins'],['בְּמִדְבַּר',7,89,'The last posuk of the longest perek'],
 ['בְּמִדְבַּר',13,2,'Sending the Meraglim'],['בְּמִדְבַּר',24,5,'מַה טֹּבוּ'],['דְּבָרִים',6,4,'שְׁמַע יִשְׂרָאֵל'],['דְּבָרִים',6,5,'וְאָהַבְתָּ אֵת ה׳'],
 ['דְּבָרִים',11,13,'The second parsha of Shema'],['דְּבָרִים',16,20,'צֶדֶק צֶדֶק תִּרְדֹּף'],['דְּבָרִים',31,19,'The mitzvah to write a Sefer Torah'],
 ['דְּבָרִים',34,12,'The last posuk of the Torah']];

let S={mode:'decode',up:'',score:0,streak:0,best:0,q:null,built:'',done:false,timer:null,left:0,lscore:0};
try{S.best=+localStorage.getItem('gm-best')||0; S.lbest=+localStorage.getItem('gm-lbest')||0}catch(e){S.lbest=0}
const $=id=>document.getElementById(id);
const card=$('card');

function stats(){$('score').textContent=S.score;$('streak').textContent=S.streak;$('best').textContent=S.best}
const MODE={decode:'Code Breaker',build:'Number Builder',bamidbar:'Find It Bamidbar',puzzle:'Puzzles',light:'Lightning'};
function gem(ok){ try{ if(window.SND) SND[ok?'right':'wrong'](); }catch(e){} try{ if(window.KGIRL&&KGIRL.on){ const q=S.q==null?'':(typeof S.q==='object'?(S.q.q||S.q.stage||JSON.stringify(S.q).slice(0,80)):String(S.q)); KGIRL.step('Gematria '+MODE[S.mode],q,ok); } }catch(e){} }
function right(pts=10){gem(true);S.up=climb();S.score+=pts;S.streak++;if(S.streak>S.best){S.best=S.streak;try{localStorage.setItem('gm-best',S.best)}catch(e){}}stats()}
function wrong(){gem(false);S.up='';S.streak=0;stats()}

function explain(n){const h=toHeb(n);return [...h].map(c=>`<span class="heb">${c}</span> ${L[c]}`).join(' + ')+` = ${n}`}
function extra(n){return SPECIAL[n]?`<br>${n} is ${SPECIAL[n]}.`:''}

/* ---------- Code Breaker ---------- */
function decode(){
  const n=pickNum(); S.q=n; S.done=false;
  card.innerHTML=`<p class="prompt">What number is this?</p>
  <div class="stage">${mark(toHeb(n))}</div>
  <form class="answerline" id="f"><input type="text" id="ans" inputmode="numeric" autocomplete="off" aria-label="Your answer"><button class="btn">Check</button></form>
  <div id="fb"></div>`;
  $('ans').focus();
  $('f').onsubmit=e=>{e.preventDefault(); if(S.done) return next();
    const a=parseInt($('ans').value,10); if(isNaN(a)) return;
    S.done=true;
    if(a===n){right();fb(true,`Yes! ${explain(n)}${extra(n)}`)}
    else{wrong();fb(false,`It's ${n}. ${explain(n)}${extra(n)}`)}
  };
}
/* ---------- Number Builder ---------- */
function build(){
  const n=pickNum(); S.q=n; S.built=''; S.done=false;
  card.innerHTML=`<p class="prompt">Build this number in Hebrew letters. Biggest letter first.</p>
  <div class="stage num">${n}</div>
  <div class="built" id="built"></div>
  <div class="pad ${LEVELS[G.lv-1].vals?'':'hidevals'}" id="pad"></div>
  <div class="actions"><button class="btn ghost" id="undo">Undo</button><button class="btn ghost" id="clr">Clear</button><button class="btn" id="chk">Check</button></div>
  <div id="fb"></div>`;
  const pad=$('pad');
  const rows=LEVELS[G.lv-1].hund?ROWS:ROWS.slice(0,2);
  rows.forEach((r,i)=>{const d=document.createElement('div');d.className='row';
    r.forEach(c=>{const b=document.createElement('button');b.className='key';b.innerHTML=`${c}<small>${L[c]}</small>`;b.setAttribute('aria-label',`${c}, ${L[c]}`);
      b.onclick=()=>{if(S.done)return;if(S.built.length<6){S.built+=c;show()}};d.appendChild(b)});
    pad.appendChild(d)});
  const show=()=>{$('built').textContent=S.built?mark(S.built):''};
  $('undo').onclick=()=>{if(!S.done){S.built=S.built.slice(0,-1);show()}};
  $('clr').onclick=()=>{if(!S.done){S.built='';show()}};
  $('chk').onclick=()=>{if(S.done) return next(); if(!S.built) return;
    S.done=true; const want=toHeb(n), got=S.built;
    if(got===want){right(15);fb(true,`Perfect! <span class="heb">${mark(want)}</span> = ${explain(n)}${extra(n)}`)}
    else{wrong(); let why='';
      if(val(got)===n) why='The value is right, but the order is off. The biggest letter goes first, on the right.';
      else why=`Your letters add up to ${val(got)}.`;
      fb(false,`${why}<br>The answer is <span class="heb">${mark(want)}</span>: ${explain(n)}`)}
    $('chk').textContent='Next';
  };
}
/* ---------- Find the Posuk ---------- */
const BM='בְּמִדְבַּר';
const BMLEN=[54,34,51,49,31,27,89,26,23,36,35,16,33,45,41,35,28,32,22,29,35,41,30,25,18,65,23,31,39,17,54,42,56,29,34,13];
const BMFAM=[[1,1,'The first posuk of Sefer Bamidbar'],[4,21,'Parshas Nasso begins'],[6,24,'Birchas Kohanim begins'],[7,89,'The last posuk of the longest perek in the Torah'],[8,1,'Parshas Beha’aloscha begins'],[10,35,'וַיְהִי בִּנְסֹעַ הָאָרֹן'],[12,3,'Moshe was the most humble person'],[13,1,'Parshas Shelach begins'],[15,38,'The mitzvah of tzitzis'],[16,1,'Parshas Korach begins'],[19,2,'The parah adumah'],[20,11,'Moshe hits the rock'],[22,2,'Parshas Balak begins'],[22,28,'Bilam’s donkey speaks'],[24,5,'מַה טֹּבוּ'],[25,10,'Parshas Pinchas begins'],[27,1,'The daughters of Tzelafchad'],[30,2,'Parshas Matos begins'],[33,1,'Parshas Masei begins'],[36,13,'The last posuk of Sefer Bamidbar']];
const BMW=[["וַיְדַבֵּר","שְׂאוּ","מִבֶּן","וְאִתְּכֶם","וְאֵלֶּה","לְשִׁמְעוֹן","לִיהוּדָה","לְיִשָּׂשכָר","לִזְבוּלֻן","לִבְנֵי","לְבִנְיָמִן","לְדָן","לְאָשֵׁר","לְגָד","לְנַפְתָּלִי","אֵלֶּה","וַיִּקַּח","וְאֵת","כַּאֲשֶׁר","וַיִּהְיוּ","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","לִבְנֵי","פְּקֻדֵיהֶם","בְּנֵי","פְּקֻדֵיהֶם","אֵלֶּה","וַיִּהְיוּ","וַיִּהְיוּ","וְהַלְוִיִּם","וַיְדַבֵּר","אַךְ","וְאַתָּה","וּבִנְסֹעַ","וְחָנוּ","וְהַלְוִיִּם","וַיַּעֲשׂוּ"],["וַיְדַבֵּר","אִישׁ","וְהַחֹנִים","וּצְבָאוֹ","וְהַחֹנִים","וּצְבָאוֹ","מַטֵּה","וּצְבָאוֹ","כָּל","דֶּגֶל","וּצְבָאוֹ","וְהַחוֹנִם","וּצְבָאוֹ","וּמַטֵּה","וּצְבָאוֹ","כָּל","וְנָסַע","דֶּגֶל","וּצְבָאוֹ","וְעָלָיו","וּצְבָאוֹ","וּמַטֵּה","וּצְבָאוֹ","כָּל","דֶּגֶל","וּצְבָאוֹ","וְהַחֹנִים","וּצְבָאוֹ","וּמַטֵּה","וּצְבָאוֹ","כָּל","אֵלֶּה","וְהַלְוִיִּם","וַיַּעֲשׂוּ"],["וְאֵלֶּה","וְאֵלֶּה","אֵלֶּה","וַיָּמָת","וַיְדַבֵּר","הַקְרֵב","וְשָׁמְרוּ","וְשָׁמְרוּ","וְנָתַתָּה","וְאֶת","וַיְדַבֵּר","וַאֲנִי","כִּי","וַיְדַבֵּר","פְּקֹד","וַיִּפְקֹד","וַיִּהְיוּ","וְאֵלֶּה","וּבְנֵי","וּבְנֵי","לְגֵרְשׁוֹן","פְּקֻדֵיהֶם","מִשְׁפְּחֹת","וּנְשִׂיא","וּמִשְׁמֶרֶת","וְקַלְעֵי","וְלִקְהָת","בְּמִסְפַּר","מִשְׁפְּחֹת","וּנְשִׂיא","וּמִשְׁמַרְתָּם","וּנְשִׂיא","לִמְרָרִי","וּפְקֻדֵיהֶם","וּנְשִׂיא","וּפְקֻדַּת","וְעַמֻּדֵי","וְהַחֹנִים","כָּל","וַיֹּאמֶר","וְלָקַחְתָּ","וַיִּפְקֹד","וַיְהִי","וַיְדַבֵּר","קַח","וְאֵת","וְלָקַחְתָּ","וְנָתַתָּה","וַיִּקַּח","מֵאֵת","וַיִּתֵּן"],["וַיְדַבֵּר","נָשֹׂא","מִבֶּן","זֹאת","וּבָא","וְנָתְנוּ","וְעַל","וּפָרְשׂוּ","וְלָקְחוּ","וְנָתְנוּ","וְעַל","וְלָקְחוּ","וְדִשְּׁנוּ","וְנָתְנוּ","וְכִלָּה","וּפְקֻדַּת","וַיְדַבֵּר","אַל","וְזֹאת","וְלֹא","וַיְדַבֵּר","נָשֹׂא","מִבֶּן","זֹאת","וְנָשְׂאוּ","וְאֵת","עַל","זֹאת","בְּנֵי","מִבֶּן","וְזֹאת","וְעַמּוּדֵי","זֹאת","וַיִּפְקֹד","מִבֶּן","וַיִּהְיוּ","אֵלֶּה","וּפְקוּדֵי","מִבֶּן","וַיִּהְיוּ","אֵלֶּה","וּפְקוּדֵי","מִבֶּן","וַיִּהְיוּ","אֵלֶּה","כָּל","מִבֶּן","וַיִּהְיוּ","עַל"],["וַיְדַבֵּר","צַו","מִזָּכָר","וַיַּעֲשׂוּ","וַיְדַבֵּר","דַּבֵּר","וְהִתְוַדּוּ","וְאִם","וְכָל","וְאִישׁ","וַיְדַבֵּר","דַּבֵּר","וְשָׁכַב","וְעָבַר","וְהֵבִיא","וְהִקְרִיב","וְלָקַח","וְהֶעֱמִיד","וְהִשְׁבִּיעַ","וְאַתְּ","וְהִשְׁבִּיעַ","וּבָאוּ","וְכָתַב","וְהִשְׁקָה","וְלָקַח","וְקָמַץ","וְהִשְׁקָהּ","וְאִם","זֹאת","אוֹ","וְנִקָּה"],["וַיְדַבֵּר","דַּבֵּר","מִיַּיִן","כֹּל","כָּל","כָּל","לְאָבִיו","כֹּל","וְכִי","וּבַיּוֹם","וְעָשָׂה","וְהִזִּיר","וְזֹאת","וְהִקְרִיב","וְסַל","וְהִקְרִיב","וְאֶת","וְגִלַּח","וְלָקַח","וְהֵנִיף","זֹאת","וַיְדַבֵּר","דַּבֵּר","יְבָרֶכְךָ","יָאֵר","יִשָּׂא","וְשָׂמוּ"],["וַיְהִי","וַיַּקְרִיבוּ","וַיָּבִיאוּ","וַיֹּאמֶר","קַח","וַיִּקַּח","אֵת","וְאֵת","וְלִבְנֵי","וַיַּקְרִיבוּ","וַיֹּאמֶר","וַיְהִי","וְקָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בַּיּוֹם","הִקְרִב","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בַּיּוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בַּיּוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בַּיּוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בַּיּוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בַּיּוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בַּיּוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בַּיּוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בַּיּוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בְּיוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","בְּיוֹם","קָרְבָּנוֹ","כַּף","פַּר","שְׂעִיר","וּלְזֶבַח","זֹאת","שְׁלֹשִׁים","כַּפּוֹת","כָּל","וְכֹל","וּבְבֹא"],["וַיְדַבֵּר","דַּבֵּר","וַיַּעַשׂ","וְזֶה","וַיְדַבֵּר","קַח","וְכֹה","וְלָקְחוּ","וְהִקְרַבְתָּ","וְהִקְרַבְתָּ","וְהֵנִיף","וְהַלְוִיִּם","וְהַעֲמַדְתָּ","וְהִבְדַּלְתָּ","וְאַחֲרֵי","כִּי","כִּי","וָאֶקַּח","וָאֶתְּנָה","וַיַּעַשׂ","וַיִּתְחַטְּאוּ","וְאַחֲרֵי","וַיְדַבֵּר","זֹאת","וּמִבֶּן","וְשֵׁרֵת"],["וַיְדַבֵּר","וְיַעֲשׂוּ","בְּאַרְבָּעָה","וַיְדַבֵּר","וַיַּעֲשׂוּ","וַיְהִי","וַיֹּאמְרוּ","וַיֹּאמֶר","וַיְדַבֵּר","דַּבֵּר","בַּחֹדֶשׁ","לֹא","וְהָאִישׁ","וְכִי","וּבְיוֹם","כֵּן","וּלְפִי","עַל","וּבְהַאֲרִיךְ","וְיֵשׁ","וְיֵשׁ","אוֹ","עַל"],["וַיְדַבֵּר","עֲשֵׂה","וְתָקְעוּ","וְאִם","וּתְקַעְתֶּם","וּתְקַעְתֶּם","וּבְהַקְהִיל","וּבְנֵי","וְכִי","וּבְיוֹם","וַיְהִי","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסַּע","וְעַל","וְעַל","וְהוּרַד","וְנָסַע","וְעַל","וְעַל","וְנָסְעוּ","וְנָסַע","וְעַל","וְעַל","וְנָסַע","וְעַל","וְעַל","אֵלֶּה","וַיֹּאמֶר","וַיֹּאמֶר","וַיֹּאמֶר","וְהָיָה","וַיִּסְעוּ","וַעֲנַן","וַיְהִי","וּבְנֻחֹה"],["וַיְהִי","וַיִּצְעַק","וַיִּקְרָא","וְהָאסַפְסֻף","זָכַרְנוּ","וְעַתָּה","וְהַמָּן","שָׁטוּ","וּבְרֶדֶת","וַיִּשְׁמַע","וַיֹּאמֶר","הֶאָנֹכִי","מֵאַיִן","לֹא","וְאִם","וַיֹּאמֶר","וְיָרַדְתִּי","וְאֶל","לֹא","עַד","וַיֹּאמֶר","הֲצֹאן","וַיֹּאמֶר","וַיֵּצֵא","וַיֵּרֶד","וַיִּשָּׁאֲרוּ","וַיָּרָץ","וַיַּעַן","וַיֹּאמֶר","וַיֵּאָסֵף","וְרוּחַ","וַיָּקָם","הַבָּשָׂר","וַיִּקְרָא","מִקִּבְרוֹת"],["וַתְּדַבֵּר","וַיֹּאמְרוּ","וְהָאִישׁ","וַיֹּאמֶר","וַיֵּרֶד","וַיֹּאמֶר","לֹא","פֶּה","וַיִּחַר","וְהֶעָנָן","וַיֹּאמֶר","אַל","וַיִּצְעַק","וַיֹּאמֶר","וַתִּסָּגֵר","וְאַחַר"],["וַיְדַבֵּר","שְׁלַח","וַיִּשְׁלַח","וְאֵלֶּה","לְמַטֵּה","לְמַטֵּה","לְמַטֵּה","לְמַטֵּה","לְמַטֵּה","לְמַטֵּה","לְמַטֵּה","לְמַטֵּה","לְמַטֵּה","לְמַטֵּה","לְמַטֵּה","אֵלֶּה","וַיִּשְׁלַח","וּרְאִיתֶם","וּמָה","וּמָה","וַיַּעֲלוּ","וַיַּעֲלוּ","וַיָּבֹאוּ","לַמָּקוֹם","וַיָּשֻׁבוּ","וַיֵּלְכוּ","וַיְסַפְּרוּ","אֶפֶס","עֲמָלֵק","וַיַּהַס","וְהָאֲנָשִׁים","וַיֹּצִיאוּ","וְשָׁם"],["וַתִּשָּׂא","וַיִּלֹּנוּ","וְלָמָה","וַיֹּאמְרוּ","וַיִּפֹּל","וִיהוֹשֻׁעַ","וַיֹּאמְרוּ","אִם","אַךְ","וַיֹּאמְרוּ","וַיֹּאמֶר","אַכֶּנּוּ","וַיֹּאמֶר","וְאָמְרוּ","וְהֵמַתָּה","מִבִּלְתִּי","וְעַתָּה","ה׳","סְלַח","וַיֹּאמֶר","וְאוּלָם","כִּי","אִם","וְעַבְדִּי","וְהָעֲמָלֵקִי","וַיְדַבֵּר","עַד","אֱמֹר","בַּמִּדְבָּר","אִם","וְטַפְּכֶם","וּפִגְרֵיכֶם","וּבְנֵיכֶם","בְּמִסְפַּר","אֲנִי","וְהָאֲנָשִׁים","וַיָּמֻתוּ","וִיהוֹשֻׁעַ","וַיְדַבֵּר","וַיַּשְׁכִּמוּ","וַיֹּאמֶר","אַל","כִּי","וַיַּעְפִּלוּ","וַיֵּרֶד"],["וַיְדַבֵּר","דַּבֵּר","וַעֲשִׂיתֶם","וְהִקְרִיב","וְיַיִן","אוֹ","וְיַיִן","וְכִי","וְהִקְרִיב","וְיַיִן","כָּכָה","כַּמִּסְפָּר","כָּל","וְכִי","הַקָּהָל","תּוֹרָה","וַיְדַבֵּר","דַּבֵּר","וְהָיָה","רֵאשִׁית","מֵרֵאשִׁית","וְכִי","אֵת","וְהָיָה","וְכִפֶּר","וְנִסְלַח","וְאִם","וְכִפֶּר","הָאֶזְרָח","וְהַנֶּפֶשׁ","כִּי","וַיִּהְיוּ","וַיַּקְרִיבוּ","וַיַּנִּיחוּ","וַיֹּאמֶר","וַיֹּצִיאוּ","וַיֹּאמֶר","דַּבֵּר","וְהָיָה","לְמַעַן","אֲנִי"],["וַיִּקַּח","וַיָּקֻמוּ","וַיִּקָּהֲלוּ","וַיִּשְׁמַע","וַיְדַבֵּר","זֹאת","וּתְנוּ","וַיֹּאמֶר","הַמְעַט","וַיַּקְרֵב","לָכֵן","וַיִּשְׁלַח","הַמְעַט","אַף","וַיִּחַר","וַיֹּאמֶר","וּקְחוּ","וַיִּקְחוּ","וַיַּקְהֵל","וַיְדַבֵּר","הִבָּדְלוּ","וַיִּפְּלוּ","וַיְדַבֵּר","דַּבֵּר","וַיָּקָם","וַיְדַבֵּר","וַיֵּעָלוּ","וַיֹּאמֶר","אִם","וְאִם","וַיְהִי","וַתִּפְתַּח","וַיֵּרְדוּ","וְכָל","וְאֵשׁ"],["וַיְדַבֵּר","אֱמֹר","אֵת","וַיִּקַּח","זִכָּרוֹן","וַיִּלֹּנוּ","וַיְהִי","וַיָּבֹא","וַיְדַבֵּר","הֵרֹמּוּ","וַיֹּאמֶר","וַיִּקַּח","וַיַּעֲמֹד","וַיִּהְיוּ","וַיָּשָׁב","וַיְדַבֵּר","דַּבֵּר","וְאֵת","וְהִנַּחְתָּם","וְהָיָה","וַיְדַבֵּר","וַיַּנַּח","וַיְהִי","וַיֹּצֵא","וַיֹּאמֶר","וַיַּעַשׂ","וַיֹּאמְרוּ","כֹּל"],["וַיֹּאמֶר","וְגַם","וְשָׁמְרוּ","וְנִלְווּ","וּשְׁמַרְתֶּם","וַאֲנִי","וְאַתָּה","וַיְדַבֵּר","זֶה","בְּקֹדֶשׁ","וְזֶה","כֹּל","בִּכּוּרֵי","כָּל","כָּל","וּפְדוּיָו","אַךְ","וּבְשָׂרָם","כֹּל","וַיֹּאמֶר","וְלִבְנֵי","וְלֹא","וְעָבַד","כִּי","וַיְדַבֵּר","וְאֶל","וְנֶחְשַׁב","כֵּן","מִכֹּל","וְאָמַרְתָּ","וַאֲכַלְתֶּם","וְלֹא"],["וַיְדַבֵּר","זֹאת","וּנְתַתֶּם","וְלָקַח","וְשָׂרַף","וְלָקַח","וְכִבֶּס","וְהַשֹּׂרֵף","וְאָסַף","וְכִבֶּס","הַנֹּגֵעַ","הוּא","כָּל","זֹאת","וְכֹל","וְכֹל","וְלָקְחוּ","וְלָקַח","וְהִזָּה","וְאִישׁ","וְהָיְתָה","וְכֹל"],["וַיָּבֹאוּ","וְלֹא","וַיָּרֶב","וְלָמָה","וְלָמָה","וַיָּבֹא","וַיְדַבֵּר","קַח","וַיִּקַּח","וַיַּקְהִלוּ","וַיָּרֶם","וַיֹּאמֶר","הֵמָּה","וַיִּשְׁלַח","וַיֵּרְדוּ","וַנִּצְעַק","נַעְבְּרָה","וַיֹּאמֶר","וַיֹּאמְרוּ","וַיֹּאמֶר","וַיְמָאֵן","וַיִּסְעוּ","וַיֹּאמֶר","יֵאָסֵף","קַח","וְהַפְשֵׁט","וַיַּעַשׂ","וַיַּפְשֵׁט","וַיִּרְאוּ"],["וַיִּשְׁמַע","וַיִּדַּר","וַיִּשְׁמַע","וַיִּסְעוּ","וַיְדַבֵּר","וַיְשַׁלַּח","וַיָּבֹא","וַיֹּאמֶר","וַיַּעַשׂ","וַיִּסְעוּ","וַיִּסְעוּ","מִשָּׁם","מִשָּׁם","עַל","וְאֶשֶׁד","וּמִשָּׁם","אָז","בְּאֵר","וּמִמַּתָּנָה","וּמִבָּמוֹת","וַיִּשְׁלַח","אֶעְבְּרָה","וְלֹא","וַיַּכֵּהוּ","וַיִּקַּח","כִּי","עַל","כִּי","אוֹי","וַנִּירָם","וַיֵּשֶׁב","וַיִּשְׁלַח","וַיִּפְנוּ","וַיֹּאמֶר","וַיַּכּוּ"],["וַיִּסְעוּ","וַיַּרְא","וַיָּגָר","וַיֹּאמֶר","וַיִּשְׁלַח","וְעַתָּה","וַיֵּלְכוּ","וַיֹּאמֶר","וַיָּבֹא","וַיֹּאמֶר","הִנֵּה","וַיֹּאמֶר","וַיָּקָם","וַיָּקוּמוּ","וַיֹּסֶף","וַיָּבֹאוּ","כִּי","וַיַּעַן","וְעַתָּה","וַיָּבֹא","וַיָּקָם","וַיִּחַר","וַתֵּרֶא","וַיַּעֲמֹד","וַתֵּרֶא","וַיּוֹסֶף","וַתֵּרֶא","וַיִּפְתַּח","וַיֹּאמֶר","וַתֹּאמֶר","וַיְגַל","וַיֹּאמֶר","וַתִּרְאַנִי","וַיֹּאמֶר","וַיֹּאמֶר","וַיִּשְׁמַע","וַיֹּאמֶר","וַיֹּאמֶר","וַיֵּלֶךְ","וַיִּזְבַּח","וַיְהִי"],["וַיֹּאמֶר","וַיַּעַשׂ","וַיֹּאמֶר","וַיִּקָּר","וַיָּשֶׂם","וַיָּשָׁב","וַיִּשָּׂא","מָה","כִּי","מִי","וַיֹּאמֶר","וַיַּעַן","וַיֹּאמֶר","וַיִּקָּחֵהוּ","וַיֹּאמֶר","וַיִּקָּר","וַיָּבֹא","וַיִּשָּׂא","לֹא","הִנֵּה","לֹא","קֵל","כִּי","הֶן","וַיֹּאמֶר","וַיַּעַן","וַיֹּאמֶר","וַיִּקַּח","וַיֹּאמֶר","וַיַּעַשׂ"],["וַיַּרְא","וַיִּשָּׂא","וַיִּשָּׂא","נְאֻם","מַה","כִּנְחָלִים","יִזַּל","קֵל","כָּרַע","וַיִּחַר","וְעַתָּה","וַיֹּאמֶר","אִם","וְעַתָּה","וַיִּשָּׂא","נְאֻם","אֶרְאֶנּוּ","וְהָיָה","וְיֵרְדְּ","וַיַּרְא","וַיַּרְא","כִּי","וַיִּשָּׂא","וְצִים","וַיָּקָם"],["וַיֵּשֶׁב","וַתִּקְרֶאןָ","וַיִּצָּמֶד","וַיֹּאמֶר","וַיֹּאמֶר","וְהִנֵּה","וַיַּרְא","וַיָּבֹא","וַיִּהְיוּ","וַיְדַבֵּר","פִּינְחָסבספרי","לָכֵן","וְהָיְתָה","וְשֵׁם","וְשֵׁם","וַיְדַבֵּר","צָרוֹר","כִּי"],["וַיְהִי","שְׂאוּ","וַיְדַבֵּר","מִבֶּן","רְאוּבֵן","לְחֶצְרֹן","אֵלֶּה","וּבְנֵי","וּבְנֵי","וַתִּפְתַּח","וּבְנֵי","בְּנֵי","לְזֶרַח","אֵלֶּה","בְּנֵי","לְאָזְנִי","לַאֲרוֹד","אֵלֶּה","בְּנֵי","וַיִּהְיוּ","וַיִּהְיוּ","אֵלֶּה","בְּנֵי","לְיָשׁוּב","אֵלֶּה","בְּנֵי","אֵלֶּה","בְּנֵי","בְּנֵי","אֵלֶּה","וְאַשְׂרִיאֵל","וּשְׁמִידָע","וּצְלָפְחָד","אֵלֶּה","אֵלֶּה","וְאֵלֶּה","אֵלֶּה","בְּנֵי","לִשְׁפוּפָם","וַיִּהְיוּ","אֵלֶּה","אֵלֶּה","כָּל","בְּנֵי","לִבְנֵי","וְשֵׁם","אֵלֶּה","בְּנֵי","לְיֵצֶר","אֵלֶּה","אֵלֶּה","וַיְדַבֵּר","לָאֵלֶּה","לָרַב","אַךְ","עַל","וְאֵלֶּה","אֵלֶּה","וְשֵׁם","וַיִּוָּלֵד","וַיָּמָת","וַיִּהְיוּ","אֵלֶּה","וּבְאֵלֶּה","כִּי"],["וַתִּקְרַבְנָה","וַתַּעֲמֹדְנָה","אָבִינוּ","לָמָּה","וַיַּקְרֵב","וַיֹּאמֶר","כֵּן","וְאֶל","וְאִם","וְאִם","וְאִם","וַיֹּאמֶר","וְרָאִיתָה","כַּאֲשֶׁר","וַיְדַבֵּר","יִפְקֹד","אֲשֶׁר","וַיֹּאמֶר","וְהַעֲמַדְתָּ","וְנָתַתָּה","וְלִפְנֵי","וַיַּעַשׂ","וַיִּסְמֹךְ"],["וַיְדַבֵּר","צַו","וְאָמַרְתָּ","אֶת","וַעֲשִׂירִית","עֹלַת","וְנִסְכּוֹ","וְאֵת","וּבְיוֹם","עֹלַת","וּבְרָאשֵׁי","וּשְׁלֹשָׁה","וְעִשָּׂרֹן","וְנִסְכֵּיהֶם","וּשְׂעִיר","וּבַחֹדֶשׁ","וּבַחֲמִשָּׁה","בַּיּוֹם","וְהִקְרַבְתֶּם","וּמִנְחָתָם","עִשָּׂרוֹן","וּשְׂעִיר","מִלְּבַד","כָּאֵלֶּה","וּבַיּוֹם","וּבְיוֹם","וְהִקְרַבְתֶּם","וּמִנְחָתָם","עִשָּׂרוֹן","שְׂעִיר","מִלְּבַד"],["וּבַחֹדֶשׁ","וַעֲשִׂיתֶם","וּמִנְחָתָם","וְעִשָּׂרוֹן","וּשְׂעִיר","מִלְּבַד","וּבֶעָשׂוֹר","וְהִקְרַבְתֶּם","וּמִנְחָתָם","עִשָּׂרוֹן","שְׂעִיר","וּבַחֲמִשָּׁה","וְהִקְרַבְתֶּם","וּמִנְחָתָם","וְעִשָּׂרוֹׄן","וּשְׂעִיר","וּבַיּוֹם","וּמִנְחָתָם","וּשְׂעִיר","וּבַיּוֹם","וּמִנְחָתָם","וּשְׂעִיר","וּבַיּוֹם","מִנְחָתָם","וּשְׂעִיר","וּבַיּוֹם","וּמִנְחָתָם","וּשְׂעִיר","וּבַיּוֹם","וּמִנְחָתָם","וּשְׂעִיר","וּבַיּוֹם","וּמִנְחָתָם","וּשְׂעִיר","בַּיּוֹם","וְהִקְרַבְתֶּם","מִנְחָתָם","וּשְׂעִיר","אֵלֶּה"],["וַיֹּאמֶר","וַיְדַבֵּר","אִישׁ","וְאִשָּׁה","וְשָׁמַע","וְאִם","וְאִם","וְשָׁמַע","וְאִם","וְנֵדֶר","וְאִם","וְשָׁמַע","וְאִם","כָּל","וְאִם","וְאִם","אֵלֶּה"],["וַיְדַבֵּר","נְקֹם","וַיְדַבֵּר","אֶלֶף","וַיִּמָּסְרוּ","וַיִּשְׁלַח","וַיִּצְבְּאוּ","וְאֶת","וַיִּשְׁבּוּ","וְאֵת","וַיִּקְחוּ","וַיָּבִאוּ","וַיֵּצְאוּ","וַיִּקְצֹף","וַיֹּאמֶר","הֵן","וְעַתָּה","וְכֹל","וְאַתֶּם","וְכָל","וַיֹּאמֶר","אַךְ","כָּל","וְכִבַּסְתֶּם","וַיֹּאמֶר","שָׂא","וְחָצִיתָ","וַהֲרֵמֹתָ","מִמַּחֲצִיתָם","וּמִמַּחֲצִת","וַיַּעַשׂ","וַיְהִי","וּבָקָר","וַחֲמֹרִים","וְנֶפֶשׁ","וַתְּהִי","וַיְהִי","וְהַבָּקָר","וַחֲמֹרִים","וְנֶפֶשׁ","וַיִּתֵּן","וּמִמַּחֲצִית","וַתְּהִי","וּבָקָר","וַחֲמֹרִים","וְנֶפֶשׁ","וַיִּקַּח","וַיִּקְרְבוּ","וַיֹּאמְרוּ","וַנַּקְרֵב","וַיִּקַּח","וַיְהִי","אַנְשֵׁי","וַיִּקַּח"],["וּמִקְנֶה","וַיָּבֹאוּ","עֲטָרוֹת","הָאָרֶץ","וַיֹּאמְרוּ","וַיֹּאמֶר","וְלָמָּה","כֹּה","וַיַּעֲלוּ","וַיִּחַר","אִם","בִּלְתִּי","וַיִּחַר","וְהִנֵּה","כִּי","וַיִּגְּשׁוּ","וַאֲנַחְנוּ","לֹא","כִּי","וַיֹּאמֶר","וְעָבַר","וְנִכְבְּשָׁה","וְאִם","בְּנוּ","וַיֹּאמֶר","טַפֵּנוּ","וַעֲבָדֶיךָ","וַיְצַו","וַיֹּאמֶר","וְאִם","וַיַּעֲנוּ","נַחְנוּ","וַיִּתֵּן","וַיִּבְנוּ","וְאֶת","וְאֶת","וּבְנֵי","וְאֶת","וַיֵּלְכוּ","וַיִּתֵּן","וְיָאִיר","וְנֹבַח"],["אֵלֶּה","וַיִּכְתֹּב","וַיִּסְעוּ","וּמִצְרַיִם","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיַּעַל","וְאַהֲרֹן","וַיִּשְׁמַע","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיִּסְעוּ","וַיַּחֲנוּ","וַיְדַבֵּר","דַּבֵּר","וְהוֹרַשְׁתֶּם","וְהוֹרַשְׁתֶּם","וְהִתְנַחַלְתֶּם","וְאִם","וְהָיָה"],["וַיְדַבֵּר","צַו","וְהָיָה","וְנָסַב","וְנָסַב","וּגְבוּל","וְזֶה","מֵהֹר","וְיָצָא","וְהִתְאַוִּיתֶם","וְיָרַד","וְיָרַד","וַיְצַו","כִּי","שְׁנֵי","וַיְדַבֵּר","אֵלֶּה","וְנָשִׂיא","וְאֵלֶּה","וּלְמַטֵּה","לְמַטֵּה","וּלְמַטֵּה","לִבְנֵי","וּלְמַטֵּה","וּלְמַטֵּה","וּלְמַטֵּה","וּלְמַטֵּה","וּלְמַטֵּה","אֵלֶּה"],["וַיְדַבֵּר","צַו","וְהָיוּ","וּמִגְרְשֵׁי","וּמַדֹּתֶם","וְאֵת","כָּל","וְהֶעָרִים","וַיְדַבֵּר","דַּבֵּר","וְהִקְרִיתֶם","וְהָיוּ","וְהֶעָרִים","אֵת","לִבְנֵי","וְאִם","וְאִם","אוֹ","גֹּאֵל","וְאִם","אוֹ","וְאִם","אוֹ","וְשָׁפְטוּ","וְהִצִּילוּ","וְאִם","וּמָצָא","כִּי","וְהָיוּ","כָּל","וְלֹא","וְלֹא","וְלֹא","וְלֹא"],["וַיִּקְרְבוּ","וַיֹּאמְרוּ","וְהָיוּ","וְאִם","וַיְצַו","זֶה","וְלֹא","וְכָל","וְלֹא","כַּאֲשֶׁר","וַתִּהְיֶינָה","מִמִּשְׁפְּחֹת","אֵלֶּה"]];
function bamidbar(){
  let pk,ps,desc=null;
  if(Math.random()<.35){const f=BMFAM[rnd(0,BMFAM.length-1)];pk=f[0];ps=f[1];desc=f[2]}
  else{pk=rnd(1,36);ps=rnd(1,BMLEN[pk-1])}
  const row=BMW[pk-1], ans=row[ps-1]; S.q='במדבר '+pk+':'+ps;
  const opts=[ans], near=[];
  for(let d=1;d<row.length;d++){[ps-d,ps+d].forEach(i=>{if(i>=1&&i<=row.length)near.push(row[i-1])})}
  for(const w of near){if(opts.length>=4)break;if(!opts.includes(w))opts.push(w)}
  while(opts.length<4){const w=BMW[rnd(0,35)][0+rnd(0,5)]||'אֵלֶּה';if(!opts.includes(w))opts.push(w)}
  opts.sort(()=>Math.random()-.5);
  S.done=false;
  card.innerHTML=`<p class="prompt">Find this posuk in your chumash. Which word does it start with?</p>
  <div class="stage" style="font-size:clamp(40px,11vw,72px)">${BM} ${mark(toHeb(pk))}, ${mark(toHeb(ps))}</div>
  <div class="choices" id="ch"></div><div id="fb"></div>`;
  opts.forEach(w=>{const b=document.createElement('button');b.innerHTML=`<span class="heb">${w}</span>`;
    b.onclick=()=>{if(S.done)return;S.done=true;
      const info=`Perek ${pk} (${explain(pk)}), posuk ${ps} (${explain(ps)}).`+(desc?`<br><b>${desc}</b>`:'');
      if(w===ans){right(20);b.style.borderColor='var(--good)';fb(true,`Yes! It starts with <span class="heb">${ans}</span>. ${info}`)}
      else{wrong();b.style.opacity=.4;fb(false,`It starts with <span class="heb">${ans}</span>. ${info}`)}};
    $('ch').appendChild(b)});
}
function address(given){
  const p=given||POS[rnd(0,POS.length-1)]; S.q=p; S.done=false;
  card.innerHTML=`<p class="prompt">Read the address. What perek and posuk is it?</p>
  <div class="stage" style="font-size:clamp(40px,11vw,72px)">${p[0]} ${mark(toHeb(p[1]))}, ${mark(toHeb(p[2]))}</div>
  <form class="answerline" id="f">
    <div class="field"><label for="pk">Perek</label><input type="text" id="pk" inputmode="numeric" autocomplete="off"></div>
    <div class="field"><label for="ps">Posuk</label><input type="text" id="ps" inputmode="numeric" autocomplete="off"></div>
    <button class="btn" style="align-self:end">Check</button></form>
  <div id="fb"></div>`;
  $('pk').focus();
  $('f').onsubmit=e=>{e.preventDefault(); if(S.done) return next();
    const a=parseInt($('pk').value,10), b=parseInt($('ps').value,10); if(isNaN(a)||isNaN(b)) return;
    S.done=true;
    const tail=p[3]?`<br>Now find it in your chumash: <b>${p[3]}</b>.`:`<br>Now find it in your chumash and read the first word.`;
    if(a===p[1]&&b===p[2]){right(20);fb(true,`Yes! Perek ${p[1]}, posuk ${p[2]}.${tail}`)}
    else{wrong();fb(false,`It's perek ${p[1]} (${explain(p[1])}), posuk ${p[2]} (${explain(p[2])}).${tail}`)}
  };
}
/* ---------- Puzzles ---------- */
const FIN={'ך':20,'ם':40,'ן':50,'ף':80,'ץ':90};
const bare=w=>w.replace(/[֑-ׇ]/g,'');
const wv=w=>[...bare(w)].reduce((t,c)=>t+(L[c]||FIN[c]||0),0);
const wexp=w=>[...bare(w)].map(c=>`<span class="heb">${c}</span> ${L[c]||FIN[c]}`).join(' + ')+` = ${wv(w)}`;
const H=s=>`<span class="heb">${s}</span>`;
const PUZ=[
 ...['אָב','אֵם','חַי','אֶחָד','אַהֲבָה','יַיִן','סוֹד','שָׁלוֹם','תּוֹרָה','שָׂרָה','רִבְקָה','רָחֵל','לֵאָה'].map(w=>({t:'num',label:"What's the word worth?",stage:w,q:'Add up the letters. A final letter is worth the same as the regular one.',a:wv(w),x:wexp(w)})),
 {t:'mc',label:'Mystery number',q:`My tens letter is the first letter of ${H('לֵב')}. My ones letter is worth 9. Who am I?`,o:['ל״ט','ט״ל','מ״ט','ל״ח'],heb:true,a:0,x:`${H('ל')} 30 + ${H('ט')} 9 = 39, written ${H('ל״ט')}.`},
 {t:'num',label:'Mystery number',q:`I am the value of the word ${H('חַי')}. Who am I?`,a:18,x:`${wexp('חַי')}. As a number, 18 is written ${H('י״ח')}: the same two letters in the other order.`},
 {t:'mc',label:'Same value',q:'Which two words are worth the same?',o:['אֶחָד · אַהֲבָה','אָב · אֵם','חַי · סוֹד','תּוֹרָה · שָׁלוֹם'],heb:true,a:0,x:`Both are 13. ${wexp('אֶחָד')}, and ${wexp('אַהֲבָה')}.`},
 {t:'mc',label:'Same value',q:'Which two words are both worth 70?',o:['יַיִן · סוֹד','אֵם · אָב','רָחֵל · לֵאָה','אֶחָד · חַי'],heb:true,a:0,x:`${wexp('יַיִן')}, and ${wexp('סוֹד')}.`},
 {t:'mc',label:'Think about it',q:'Why do people often give tzedakah in amounts of 18?',o:['18 is the value of חַי, life','18 is the number of letters in the alef-beis','18 is how many mitzvos there are','18 is the biggest number with two letters'],a:0,x:`${wexp('חַי')}. Giving 18 is like giving a gift of life.`},
 {t:'num',label:'Torah math',q:`${H('תּוֹרָה')} is worth 611. Chazal say Moshe taught us 611 mitzvos, and we heard 2 straight from ${H('ה׳')}. How many is that all together?`,a:613,x:`611 + 2 = 613, written ${H('תרי״ג')}: all the mitzvos.`},
 {t:'mc',label:'The Imahos',q:'Whose name is worth the most?',o:['שָׂרָה','רִבְקָה','רָחֵל','לֵאָה'],heb:true,a:0,x:['שָׂרָה','רִבְקָה','רָחֵל','לֵאָה'].map(w=>`${H(w)} ${wv(w)}`).join(' · ')},
 {t:'mc',label:'Fix the trivia card',q:`A card for perek 22 says ${H('בְּרֵאשִׁית ב״כ')}. What should it say?`,o:['כ״ב','ב״כ','כ״ד','י״ב'],heb:true,a:0,x:`The biggest letter goes first, on the right: ${H('כ')} 20 + ${H('ב')} 2 = ${H('כ״ב')}.`},
 {t:'mc',label:'Fix the trivia card',q:`A card for perek 19 says ${H('שְׁמוֹת ט״י')}. What should it say?`,o:['י״ט','ט״י','א״ט','כ״ט'],heb:true,a:0,x:`${H('י')} 10 + ${H('ט')} 9 = 19, biggest first: ${H('י״ט')}.`},
 {t:'mc',label:'Fix the trivia card',q:`A card says ${H('בְּמִדְבַּר ז, צ׳')}. But that perek has only 89 pesukim! What is its last posuk?`,o:['פ״ט','צ״ט','ט״פ','פ״ח'],heb:true,a:0,x:`89 = ${H('פ')} 80 + ${H('ט')} 9 = ${H('פ״ט')}. It is the longest perek in the Torah.`},
 {t:'mc',label:'Mystery number',q:`I am the number of mitzvos aseh. My letters are ${H('רמ״ח')}. Who am I?`,o:['248','365','613','284'],a:0,x:`${H('ר')} 200 + ${H('מ')} 40 + ${H('ח')} 8 = 248.`},
 {t:'mc',label:'Mystery number',q:`I am the number of mitzvos lo saaseh, and the days in a year. My letters are ${H('שס״ה')}. Who am I?`,o:['365','248','356','305'],a:0,x:`${H('ש')} 300 + ${H('ס')} 60 + ${H('ה')} 5 = 365.`}
];
let bag=[];
function puzzle(){
  if(!bag.length) bag=PUZ.map((_,i)=>i).sort(()=>Math.random()-.5);
  const p=PUZ[bag.pop()]; S.q=p; S.done=false;
  const head=`<p class="prompt" style="text-transform:uppercase;letter-spacing:.08em;font-size:12px">${p.label}</p>`;
  const stage=p.stage?`<div class="stage">${p.stage}</div>`:'';
  const qtext=`<p class="center" style="font-size:18px;line-height:1.6;margin:0">${p.q}</p>`;
  if(p.t==='num'){
    card.innerHTML=head+stage+qtext+`<form class="answerline" id="f"><input type="text" id="ans" inputmode="numeric" autocomplete="off" aria-label="Your answer"><button class="btn">Check</button></form><div id="fb"></div>`;
    $('ans').focus();
    $('f').onsubmit=e=>{e.preventDefault(); if(S.done) return next();
      const a=parseInt($('ans').value,10); if(isNaN(a)) return; S.done=true;
      if(a===p.a){right(20);fb(true,`Yes! ${p.x}`)} else {wrong();fb(false,`It's ${p.a}. ${p.x}`)}};
  } else {
    const order=p.o.map((_,i)=>i).sort(()=>Math.random()-.5);
    card.innerHTML=head+stage+qtext+`<div class="choices" id="ch"></div><div id="fb"></div>`;
    order.forEach(i=>{const b=document.createElement('button');b.innerHTML=p.heb?H(p.o[i]):p.o[i];
      if(!p.heb){b.style.fontSize='16px'}
      b.onclick=()=>{if(S.done)return;S.done=true;
        if(i===p.a){right(20);b.style.borderColor='var(--good)';fb(true,`Yes! ${p.x}`)}
        else{wrong();b.style.opacity=.4;fb(false,`The answer is ${p.heb?H(p.o[p.a]):p.o[p.a]}. ${p.x}`)}};
      $('ch').appendChild(b)});
  }
}
/* ---------- Lightning ---------- */
function light(){
  clearInterval(S.timer);
  card.innerHTML=`<div class="center"><p class="prompt">Answer as many as you can in 60 seconds. Tap the right number.</p>
  <p class="big">${S.lbest||0}</p><p class="prompt">Your best score</p></div>
  <div class="actions"><button class="btn" id="go">Start</button></div>`;
  $('go').onclick=runLight;
}
function runLight(){
  S.left=60; S.lscore=0; const end=Date.now()+60000;
  card.innerHTML=`<div class="timer"><i id="bar"></i></div>
  <p class="prompt"><span id="lt">60</span> seconds · <b id="ls">0</b> correct</p>
  <div class="stage" id="lq"></div><div class="choices" id="ch"></div>`;
  S.timer=setInterval(()=>{const l=Math.max(0,(end-Date.now())/1000);$('bar').style.width=(l/60*100)+'%';$('lt').textContent=Math.ceil(l);if(l<=0)stopLight()},200);
  lq();
}
function lq(){const n=pickNum(); $('lq').textContent=mark(toHeb(n));
  const opts=new Set([n]);
  const near=[n+1,n-1,n+9,n-9,n+10,n-10,n+90, (n%100===15||n%100===16)?n:n+5];
  // a reversal trap: swap tens and ones value
  if(n>10&&n<100&&n%10) opts.add((n%10)*10+Math.floor(n/10));
  while(opts.size<4){const c=near[rnd(0,near.length-1)]; if(c>0) opts.add(c); else opts.add(n+rnd(2,7))}
  const arr=[...opts].slice(0,4).sort(()=>Math.random()-.5);
  const ch=$('ch'); ch.innerHTML='';
  arr.forEach(v=>{const b=document.createElement('button');b.textContent=v;b.onclick=()=>{
    if(v===n){S.q=n;gem(true);climb();S.lscore++;S.score+=5;stats();$('ls').textContent=S.lscore;lq()}
    else{b.disabled=true;b.style.opacity=.35}};ch.appendChild(b)});
}
function stopLight(){clearInterval(S.timer);
  const rec=S.lscore>(S.lbest||0); if(rec){S.lbest=S.lscore;try{localStorage.setItem('gm-lbest',S.lbest)}catch(e){}}
  card.innerHTML=`<div class="center"><p class="prompt">Time!</p><p class="big">${S.lscore}</p>
  <p class="prompt">${rec?'New personal best!':'Your best is '+S.lbest+'. Try to beat it.'}</p></div>
  <div class="actions"><button class="btn" id="again">Play again</button></div>`;
  $('again').onclick=runLight;
}

function fb(ok,html){$('fb').innerHTML=`<div class="feedback ${ok?'good':'bad'}">${html}</div>${ok&&S.up?S.up:''}
  <div class="actions" style="margin-top:12px"><button class="btn" id="nx">Next</button></div>`;
  $('nx').onclick=next; $('nx').focus()}
function next(){({decode,build,address:()=>address(),light,puzzle,bamidbar})[S.mode]()}

document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{clearInterval(S.timer);S.mode=b.dataset.mode;
  document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('levels').hidden=!LEVELED(S.mode); next()});
/* any level, any time (nothing is locked); her count starts again in the level she picks */
$('lvPick').innerHTML=LEVELS.map((l,i)=>`<button data-lv="${i+1}" aria-label="Level ${i+1}, ${l.name}">${i+1}</button>`).join('');
document.querySelectorAll('#lvPick button').forEach(b=>b.onclick=()=>{const v=+b.dataset.lv;if(!lvOpen(v))return;if(v!==G.lv){G.lv=v;G.n=0;G.top=Math.max(G.top,v);gsave()}drawLevel(); if(S.mode!=='light'||!S.timer) next()});

$('chart').innerHTML=ROWS.map(r=>'<tr>'+r.map(c=>`<td><span class="h">${c}</span><small>${L[c]}</small></td>`).join('')+'</tr>').join('');
stats(); drawLevel(); next();
addEventListener('keser-open',()=>drawLevel());
window.KGEM={state:S,toHeb,mark,val,next,levels:LEVELS,level:G,draw:drawLevel,lvOpen};