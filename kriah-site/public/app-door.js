/* Kriyah Kingdom: the front of the kingdom: the account line, sign-in, welcome, sign-up and the microphone step (SIGN-IN-PLAN.md).
   Split out of app.js (STRUCTURE, 2026-12-18) with no change in behaviour. It shares app.js's names (who, K, BID, RUN, app,
   esc, save, ...): every app*.js file is a classic script, so their top-level names are one shared scope. index.html loads
   these files before app.js; nothing here runs until app.js has started. */
"use strict";
/* ---------------- around the practice ---------------- */
const $acct = document.getElementById('acct');
const errBox = id => (e => { const el=document.getElementById(id); if(el) el.textContent = e && e.message || String(e); });
const dots = s => !s ? '<span class="muted">not started</span>' :
  `<span class="dots" title="right and quick / right, slow / not right yet">${'<i style="background:var(--ok)"></i>'.repeat(Math.min(s.g,12))}${'<i style="background:var(--yel)"></i>'.repeat(Math.min(s.y,8))}${'<i style="background:var(--no)"></i>'.repeat(Math.min(s.r,8))}</span>`;

function drawAcct(){ const u = Store.user();
  $acct.innerHTML = Store.mode==='school' ? (u ? '<button data-go="signout">Back to my path</button>' : '') : Store.mode==='local' ? '<span>Saved on this device only</span>'
    : u ? `<span>${esc(u.name)}</span><button data-go="signout">Sign out</button>` : ''; }

function signIn(){ BID = null; K = null;
  app.innerHTML = `<section class="panel"><h2>Welcome to the Kriyah Kingdom</h2>
   <p class="muted">Sign in to see your readers.</p>
   <div class="row"><button class="gold" id="g">Sign in with Google</button></div>
   <h3>Or with email</h3>
   <div class="row"><input class="in" id="em" type="email" placeholder="Email" autocomplete="email"><input class="in" id="pw" type="password" placeholder="Password" autocomplete="current-password"></div>
   <div class="row"><button id="si">Sign in</button><button class="plain" id="fp">Forgot password</button></div>
   <p class="err" id="err"></p>
   <p class="muted">New here? <button class="plain" id="newhere">Bring a reader</button></p></section>`;
  document.getElementById('newhere').onclick = () => { JOIN = newJoin(); joinStep(); };
  const v = id => document.getElementById(id).value, err = errBox('err');
  document.getElementById('g').onclick = () => Store.google().catch(err);
  document.getElementById('si').onclick = () => Store.signIn(v('em'), v('pw')).catch(err);
  document.getElementById('fp').onclick = () => v('em') ? Store.resetPassword(v('em')).then(()=>err({message:'We sent a link to that email.'}), err) : err({message:'Type your email first.'});
}

/* ---------------- the front of the kingdom: welcome, sign-up, his shield (SIGN-IN-PLAN.md) ---------------- */
const MICSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1a7 7 0 0 0 6-6.9z"/></svg>';
/* not signed in: the gate, with one big way in (Sign in) and one small one (New here? Bring a reader) */
function welcome(){ BID = null; K = null; RUN = null;
  if(!Gate) return signIn(); app.innerHTML = '';
  Gate.welcome({signin: signIn, join: () => { JOIN = newJoin(); joinStep(); }}); }
/* signed in: his shield on the gate. No boys yet: sign-up starts at "Who is bringing him?" */
async function startPage(){ BID = null; K = null; RUN = null;
  const boys = await Store.boys();
  if(Store.mode==='school') return schoolStart(boys[0]);
  if(!boys.length){ const [cs, ss] = await Promise.all([Store.classes(), Store.schools()]); if(cs.length || ss.length) return boysPage();
    JOIN = newJoin(); return joinStep(); }
  if(!Gate) return boysPage();
  app.innerHTML = '';
  // HOS-1222-5 ("Who is reading today? shows the same name many times"): each name once (the one chosen last, else the one furthest
  // along); the last one chosen comes first (the gold plaque). Every boy is still on the grown-ups' list.
  const last = localStorage.getItem('kriah:last'), nm = b => String(b.name||'').trim().toLowerCase(), far = b => (b.summary&&b.summary.lessons)||0, one = {};
  boys.forEach(b => { const k = nm(b), o = one[k]; if(!o || (o.id!==last && (b.id===last || far(b) > far(o)))) one[k] = b; });
  const shown = Object.values(one).sort((a,b) => (b.id===last) - (a.id===last) || a.name.localeCompare(b.name));
  Gate.readers({boys: shown.map(b=>({id:b.id, name:b.name, rank:b.summary&&b.summary.rank, land:b.summary&&b.summary.land, shield:b.summary&&b.summary.shield})),
    pick: id => { picked = true; openBoy(boys.find(b=>b.id===id)).catch(fail); },
    add: () => { JOIN = newJoin(true); joinStep(); },
    grownups: () => boysPage().catch(fail)}); }

/* school mode (inside Tashbar Learning 2.0, INTO-2.0 section 4): his 2.0 sign-in says who he is, so no sign-in, no readers' gate and no shield
   to pick. A boy new to the kingdom gets the one sign-up question that is his own, "Where does he start?"; then his daily gate as always. */
async function schoolStart(b){
  if(!b) return schoolLost();
  const S = await Store.getState(b.id).catch(() => null), been = S && Object.keys(S).some(k => k !== 'grade');   // anything saved: he has been here (a new boy's record holds only his grade from 2.0)
  if(been) return openBoy(b);
  JOIN = {flow:['start'], i:0, boys:[b]}; return startStep(); }
function schoolLost(){ app.innerHTML = `<section class="panel"><h2>Open Kriyah from your path</h2><p>Go back to Tashbar Learning 2.0 and tap the Kriyah stone on your path.</p></section>`; }
/* sign-up: who is bringing him, an account (only if he has none), his first name and grade, the microphone and the agreement. Then the gate. */
let JOIN = null;
const ROLES = [['parent','Parent'],['rebbe','Rebbe or teacher'],['tutor','Tutor'],['family','Someone in the family'],['other','Someone else']];
const AGREE_V=2;
function newJoin(adding){ const signedIn = Store.mode==='local' || !!Store.user();
  return {i:0, role: adding ? (localStorage.getItem('kriah:role')||'parent') : null, grade:null, boys:[],
    flow: adding ? ['name','rec','train','mic','start'] : ['who'].concat(signedIn ? [] : ['account'], ['name','rec','train','mic','start'])}; }
function joinCard(body){ if(Gate) Gate.close(); if(window.KKGrown) KKGrown.hide();   /* sign-up: every screen is the grown-up's */
  const n = JOIN.flow.length, dots = Array.from({length:n}, (_,k)=>`<i class="${k<=JOIN.i?'on':''}"></i>`).join('');
  app.innerHTML = `<section class="joinpage"><div class="joincard" role="form"><div class="dots" aria-label="Step ${JOIN.i+1} of ${n}">${dots}</div>${body}
    ${(JOIN.i===0 && JOIN.flow[0]==='who' && Store.user()) || Store.mode==='school' ? '' : '<p><button class="plain" id="jback">Back</button></p>'}</div></section>`; scrollTo(0,0);
  const jb0 = document.getElementById('jback'); if(jb0) jb0.onclick = () => { if(JOIN.i>0 && JOIN.flow[JOIN.i-1]!=='account'){ JOIN.i--; joinStep(); } else { JOIN = null; Store.user() ? startPage().catch(fail) : welcome(); } }; }
const joinNext = () => { JOIN.i++; joinStep(); };
function joinStep(){ if(!JOIN) return; const step = JOIN.flow[JOIN.i]; Voice.cancel();
  if(step==='account' && Store.user()) return joinNext();
  if(step==='who'){ joinCard(`<h2>Who is bringing him?</h2><p>Tap one.</p><div class="choices">${ROLES.map(([k,l])=>`<button data-role="${k}" class="${JOIN.role===k?'on':''}">${l}</button>`).join('')}</div>`);
    app.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{ JOIN.role = b.dataset.role; if(JOIN.role==='rebbe') JOIN.flow = JOIN.flow.filter(x=>x!=='start'); else if(!JOIN.flow.includes('start')) JOIN.flow.push('start'); try{ localStorage.setItem('kriah:role', JOIN.role); }catch(e){} joinNext(); }); return; }
  if(step==='account'){ joinCard(`<h2>Your account</h2><p>So his reading is saved on any phone or computer, and only you see his report.</p>
      <button class="gold" id="g">Continue with Google</button><p class="or">or</p>
      <input class="in" id="em" type="email" placeholder="Your email" autocomplete="email"><input class="in" id="pw" type="password" placeholder="Make a password (8 or more letters)" autocomplete="new-password">
      <button id="su" style="width:100%;min-height:52px">Make my account</button><p class="err" id="err"></p>
      <p class="muted">Already have one? <button class="plain" id="hasacct">Sign in</button></p>`);
    const v = id => document.getElementById(id).value, err = errBox('err');
    document.getElementById('g').onclick = () => Store.google().catch(err);
    document.getElementById('su').onclick = () => Store.signUp(v('em'), v('pw')).catch(err);
    document.getElementById('pw').onkeydown = e => { if(e.key==='Enter') document.getElementById('su').click(); };
    document.getElementById('hasacct').onclick = () => { JOIN = null; signIn(); }; return; }
  if(step==='name'){ const many = JOIN.role==='rebbe';
    joinCard(many ? `<h2>Your readers</h2><p>Type each boy's first name, one on each line. A nickname is fine. No last names.</p>
      <textarea id="bns" rows="6" placeholder="Moshe&#10;Dovid&#10;Yosef"></textarea>
      <p class="muted">A name for the class, if you like:</p><input class="in" id="cname" placeholder="e.g. Kitah Alef" maxlength="30" autocomplete="off">
      <button class="gold" id="addb">Next</button><p class="err" id="err"></p>
      <p class="muted">Only a class for now? Type its name and leave the boys empty: the parents add their sons with its code. <button class="plain" id="jskip">Skip for now</button></p>`
    : `<h2>Your reader</h2><p>His first name, or a nickname. No last name.</p>
      <input class="in" id="bn" placeholder="First name" maxlength="30" autocomplete="off">
      <p class="muted">His grade:</p><div class="grades">${['K','1','2','3','4','5','6+'].map(g=>`<button data-grade="${g}" class="${JOIN.grade===g?'on':''}">${g}</button>`).join('')}</div>
      <button class="gold" id="addb">Next</button><p class="err" id="err"></p>
      ${Store.canShare && JOIN.flow[0]==='who' ? `<p class="muted">Did his parent give you a code? Type it here instead.</p><div class="row"><input class="in" id="sc" placeholder="Code" maxlength="8" autocomplete="off" style="width:9em"><button id="joinb">Join</button></div><p class="err" id="err4"></p>` : ''}`);
    const jb = document.getElementById('joinb'); if(jb) jb.onclick = () => Store.joinBoy(document.getElementById('sc').value).then(() => { JOIN.boys = []; joinNext(); }, errBox('err4'));
    const sk = document.getElementById('jskip'); if(sk) sk.onclick = () => { JOIN = null; boysPage().catch(fail); };
    app.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{ JOIN.grade=b.dataset.grade; app.querySelectorAll('[data-grade]').forEach(x=>x.classList.toggle('on', x===b)); });
    const err = errBox('err'), go = document.getElementById('addb');
    go.onclick = async () => { if(go.disabled) return; go.disabled = true;
      try{ const names = many ? document.getElementById('bns').value.split(/\n+/).map(x=>x.trim()).filter(Boolean) : [document.getElementById('bn').value];
        const cn = many && document.getElementById('cname').value.trim();
        if(many && !names.length && cn){ await Store.addClass(cn); JOIN = null; return boysPage().catch(fail); }   // a class only: parents add their sons with its code
        if(!names.length || !names[0].trim()) throw new Error(many ? 'Type at least one first name, or a class name.' : 'Type his first name.');
        JOIN.boys = []; for(const n of names) JOIN.boys.push(await Store.addBoy(n));
        if(cn){ const c = await Store.addClass(cn); for(const b of JOIN.boys) await Store.joinClass(b.id, c.code); }
        joinNext(); }catch(e){ go.disabled = false; err(e); } };
    const bn = document.getElementById('bn'); if(bn){ bn.focus(); bn.onkeydown = e => { if(e.key==='Enter') go.click(); }; } return; }
  if(step==='rec') return Store.mode==='cloud' && Store.records && JOIN.boys.length ? recStep() : joinNext();     // a copy that records nothing asks nothing; a tutor who joined a boy by code: his parent answers
  if(step==='train') return JOIN.rec && JOIN.rec.yes ? trainStep() : joinNext();          // (b) only when (a) is yes: no recording, nothing to use
  if(step==='mic') return micStep();
  if(step==='start') return startStep();
}
/* the last step for one new boy: where he starts. Just starting: his first lesson. Reads some already: the checkup finds the exact lesson (placement). */
function startStep(){ const b = JOIN.boys[0], one = esc(b.name), U = b.kk && b.kk.units && b.kk.units.length ? b.kk.units.slice().sort((x,y)=>x-y) : null;
  joinCard(`<h2>Where does ${one} start?</h2>${U?`<p class="kkdone">In K Kriyah ${one} passed unit${U.length>1?'s':''} ${U.length>2?U[0]+' to '+U[U.length-1]:U.join(' and ')}${U.includes(10)?': every letter':''}. Tap "He reads some Hebrew": a short checkup finds his lesson, so he never goes back.</p>`:''}<p>Tap one.</p><div class="choices"><button data-start="new">He is just starting</button><button data-start="place">He reads some Hebrew</button></div>
    <p class="muted">Reads some already? A short checkup finds his exact lesson. He reads, you tap.</p>`);
  app.querySelectorAll('[data-start]').forEach(x=>x.onclick=()=>{ const place = x.dataset.start==='place'; JOIN = null;
    openBoy(b, place ? () => firstTime(placePage) : null).catch(fail); }); }
/* STEP 4 (Meir 2026-12-22 1:59 PM: "I want microphone enabled as mandatory. We need the recordings for the plan."):
   the microphone stays required on the scored reading path; recording needs its own clear yes from his parent or guardian (a),
   and using his recordings to train the reading listener is a separate, optional yes (b), never assumed from (a), from the
   microphone or from a teacher's tap. A "no" to (b) changes nothing for him. Both answers and their times stay in his record
   (S.consent: v, record, train, log, rk). rk: a random key on his recordings (never his name), so the school can delete them all on request. */
const REC_V = 3;
const REC_KEEP = 'Up to 3 years, then they are deleted.';   // HOS QUESTION (board): how long recordings are kept; one line, shown on the permission screen
const Consent = {
  of(S){ const c = S && S.consent; return c && c.v >= REC_V ? c : null; },
  canRecord(S){ const c = this.of(S); return !!(c && c.record && c.record.yes === true && c.record.guardian === true); },
  canTrain(S){ const c = this.of(S); return this.canRecord(S) && !!(c.train && c.train.yes === true); },
  rk(S){ const c = this.of(S); return c && c.rk || null; },
  /* a signed-in copy that records, and nobody has answered (a) for him since the split: ask once, before he reads */
  needsAsk(S){ return Store.mode==='cloud' && !!Store.records && !this.of(S); },
  set(S, what, ans, by){ const now = Date.now(), old = this.of(S), c = old ? Object.assign({}, old) : {v:REC_V, at:now, rk:Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,8), log:[]};
    c[what] = Object.assign({yes:false, at:now, by:by||'parent'}, ans);
    c.log = (c.log||[]).concat([Object.assign({what, at:now, by:by||'parent'}, ans)]);
    if(what==='record' && !c.record.yes){ if(c.train && c.train.yes) c.log.push({what:'train', yes:false, at:now, by:by||'parent'}); c.train = {yes:false, at:now, by:by||'parent'}; }   // no recording: nothing to train on
    c.log = c.log.slice(-40);
    if(old && old.heard) c.heard = true; S.consent = c; return c; }
};
window.KKConsent = Consent;
const PARENT = r => r==='parent';
/* (a) the permission to record: what, what for, how long, who sees it. Two equal answers; nothing is picked for him. */
function recHTML(one, role, mine){
  return `<h2>May we record ${one}'s reading?</h2>
    <p class="muted">${PARENT(role)?'For you, his parent or guardian.':'Only his parent or guardian may answer this.'}</p>
    <dl class="consent">
      <dt>What</dt><dd>When ${one} reads a card aloud, those few seconds are recorded. His name is never saved with them.</dd>
      <dt>What for</dt><dd>To check his reading and his progress, and that Kriyah Kingdom teaches him well.</dd>
      <dt>How long</dt><dd>${esc(REC_KEEP)} Ask the school, and they are deleted sooner.</dd>
      <dt>Who sees it</dt><dd>Only the school's reading team. Never shared outside the school. Never sold. Nobody can play it in the app.</dd>
      <dt>Change your mind</dt><dd>Any time: Grown-ups, then Recording.</dd></dl>
    <p class="muted">The microphone is on while he reads either way. With No, nothing is recorded.</p>
    <div class="choices consentq"><button data-rec="yes">Yes. I am his parent or guardian. Record his reading.</button><button data-rec="no">No recording</button>
      ${PARENT(role)?'':'<button data-rec="later">His parent is not here. Ask later.</button>'}</div>${mine||''}`; }
function recStep(){ const one = JOIN.boys.length===1 ? esc(JOIN.boys[0].name) : 'your son', role = JOIN.role||'parent';
  joinCard(recHTML(one, role));
  app.querySelectorAll('[data-rec]').forEach(x=>x.onclick=()=>{ const a = x.dataset.rec;
    JOIN.rec = a==='yes' ? {yes:true, guardian:true} : {yes:false, pending: a==='later'}; joinNext(); }); }
/* (b) separate and optional: may his recordings train the reading listener? Never assumed. */
function trainHTML(one){
  return `<h2>One more question. You may say no.</h2>
    <p>May the school also use ${one}'s recordings to build and test a computer listener that learns how children read Hebrew?</p>
    <p class="muted">His name never goes with them. No changes nothing for him: he reads and is recorded the same way. You can change this any time.</p>
    <div class="choices consentq"><button data-train="no">No</button><button data-train="yes">Yes, you may use them</button></div>`; }
function trainStep(){ const one = JOIN.boys.length===1 ? esc(JOIN.boys[0].name) : 'your son';
  joinCard(trainHTML(one));
  app.querySelectorAll('[data-train]').forEach(x=>x.onclick=()=>{ JOIN.train = {yes: x.dataset.train==='yes'}; joinNext(); }); }
/* how to turn the microphone on, for what went wrong (voice.js why) */
function micHelp(why){
  if(why==='none') return `<p class="err">No microphone was found.</p><p>Plug in a headset with a microphone, or use a computer or tablet that has one. Then tap Try again.</p>`;
  if(why==='busy') return `<p class="err">Another app is using the microphone.</p><p>Close the other app or tab that uses it (a video call, a recorder). Then tap Try again.</p>`;
  if(why==='unsupported') return `<p class="err">This browser cannot use a microphone here.</p><p>Open this page in Chrome, Edge or Safari. Then tap Try again.</p>`;
  return `<p class="err">The microphone is blocked.</p><ul class="help">
      <li><b>Chromebook or computer:</b> tap the small sign at the left of the web address, and set Microphone to Allow.</li>
      <li><b>iPad or iPhone:</b> tap "aA" at the left of the web address, then Website Settings, then Microphone: Allow.</li>
      <li><b>Android phone:</b> tap the small sign at the left of the web address, then Permissions, then Microphone.</li></ul>`; }
/* the microphone: he says one sound and the bar jumps with his voice. Nobody goes on until it hears him. */
function micStep(){ const cloud = Store.mode==='cloud', one = JOIN.boys.length===1 ? esc(JOIN.boys[0].name) : 'him', rec = JOIN.rec && JOIN.rec.yes;
  joinCard(`<h2>Turn on the microphone</h2><p>Kriyah Kingdom listens while ${one} reads. The microphone must be on.</p>
    <button class="gold" id="micon">Turn on the microphone</button>
    <div id="mict" hidden><p>Now have ${one} say this, nice and loud:</p><p class="big" dir="ltr" style="direction:ltr">"ah!"</p><p class="muted">Say it first; he says it after you.</p>
      <div class="meter" aria-hidden="true"><b></b></div><p class="heard" id="mics" aria-live="polite">Listening...</p>
      <div id="micq" hidden><p class="muted">Not hearing him? Check that the microphone is not muted, and have him say it closer to the computer.</p><button id="micre" style="width:100%;min-height:52px">Listen again</button></div></div>
    <div id="micx" hidden><div id="mich"></div>
      <button id="mictry" style="width:100%;min-height:52px">I fixed it. Try again</button>
      ${cloud ? '' : '<p class="muted">This copy saves nothing, so you may also <button class="plain" id="micskip">go on without the microphone</button>.</p>'}</div>
    <p class="muted" id="micrec">${cloud && Store.records ? (rec ? 'His reading is recorded, as you said yes.' : 'Nothing he reads is recorded.') : 'This copy is on this device only. It saves no recordings.'}</p>
    <button class="gold" id="micgo" hidden disabled>${JOIN.boys.length===1 && JOIN.flow.includes('start') ? 'Next' : 'Go to the gate'}</button>`);   // HOS-1218-2: the button says where it goes (a new boy: "Where does he start?" comes next)
  let heard = false, stopHear = null, slow = 0; const $ = id => document.getElementById(id), meter = app.querySelector('.meter');
  const ready = () => { $('micgo').disabled = !heard; };
  const hearNow = () => { if(stopHear) stopHear(); clearTimeout(slow); $('micq').hidden = true; $('mics').textContent = 'Listening...';
    slow = setTimeout(() => { if(!heard && $('micq')) $('micq').hidden = false; }, 8000);   // no voice after 8 seconds: say what to check, and listen again
    stopHear = Voice.hear(lv => meter.style.setProperty('--lv', lv), () => { heard = true; clearTimeout(slow); $('micq').hidden = true; meter.style.setProperty('--lv', 1); $('mics').textContent = 'We heard him! ✓'; KriahSound && KriahSound.jewel && KriahSound.jewel(3); ready(); }); };
  const listen = async () => { $('micx').hidden = true;
    if(!Voice.supported() || !await Voice.enable()){ if(!Voice.supported()) Voice.why = 'unsupported'; $('mich').innerHTML = micHelp(Voice.why); $('micx').hidden = false; $('micon').hidden = true; return; }
    $('micon').hidden = true; $('mict').hidden = false; $('micgo').hidden = false; hearNow(); };
  $('micon').onclick = listen; $('mictry').onclick = listen; $('micre').onclick = hearNow;
  if($('micskip')) $('micskip').onclick = () => { heard = true; $('micgo').hidden = false; $('micon').hidden = true; ready(); $('micgo').click(); };
  $('micgo').onclick = async () => { if($('micgo').disabled) return; $('micgo').disabled = true; clearTimeout(slow); if(stopHear) stopHear();
    const role = JOIN.role||'parent', boys = JOIN.boys, grade = JOIN.grade, ask = cloud && Store.records;
    try{ localStorage.setItem('kriah:agreed', JSON.stringify({v:REC_V, role, at:Date.now()})); }catch(e){}   // the device: this grown-up has seen the screens (no answers kept here)
    try{ for(const b of boys){ const S = await Store.getState(b.id);
        if(ask){ Consent.set(S, 'record', JOIN.rec || {yes:false, pending:true}, role); if(JOIN.rec && JOIN.rec.yes) Consent.set(S, 'train', JOIN.train || {yes:false}, role); S.consent.heard = true; }
        if(grade) S.grade = grade; await Store.putState(b.id, S); } }catch(e){ console.warn(e); }
    if(boys.length===1 && JOIN.flow.includes('start') && !((S0=>S0&&S0.course&&S0.course.at)(await Store.getState(boys[0].id).catch(()=>null)))) return joinNext();   // a new boy: where he starts
    JOIN = null; if(boys.length===1) openBoy(boys[0]).catch(fail); else startPage().catch(fail); };
  if(Voice.stream) listen();   // already on (a second reader): go straight to listening
}
/* a boy who came before the split (or whose parent was not there): his grown-up answers (a), then (b), once, before he reads.
   Also the grown-ups' "Recording" page (mine: change the answers any time). done(): back to where he was going. */
function consentPage(done, mine){ if(Gate) Gate.close(); if(window.KKGrown) KKGrown.hide(); Stage.off();
  const role = localStorage.getItem('kriah:role')||'parent', one = hisName(), c = Consent.of(K.S);
  const now = c ? `<p class="consentnow">Now: ${Consent.canRecord(K.S) ? 'his reading is recorded' : c.record && c.record.pending ? 'waiting for his parent: nothing is recorded' : 'nothing is recorded'}${Consent.canRecord(K.S) ? (Consent.canTrain(K.S) ? '; the listener may learn from it' : '; not used for the listener') : ''}. <span class="muted">(${new Date((c.log&&c.log.length?c.log[c.log.length-1].at:c.at)).toLocaleDateString()})</span></p>` : '';
  const page = (body) => { app.innerHTML = `<section class="joinpage"><div class="joincard" role="form">${now}${body}<p><button class="plain" id="cback">${mine?'Back':'Not now'}</button></p></div></section>`; scrollTo(0,0);
    document.getElementById('cback').onclick = () => mine ? done() : (Consent.set(K.S, 'record', {yes:false, pending:true}, role), save(true), Voice.keep = false, done()); };
  page(recHTML(one, role));
  app.querySelectorAll('[data-rec]').forEach(x=>x.onclick=()=>{ const a = x.dataset.rec;
    if(a!=='yes'){ Consent.set(K.S, 'record', {yes:false, pending:a==='later'}, role); Voice.keep = false; save(true); return done(); }
    Consent.set(K.S, 'record', {yes:true, guardian:true}, role); save(true);
    page(trainHTML(one));
    app.querySelectorAll('[data-train]').forEach(y=>y.onclick=()=>{ Consent.set(K.S, 'train', {yes:y.dataset.train==='yes'}, role); Voice.keep = true; save(true); done(); }); }); }
/* reading needs the microphone on a signed-in copy: when it is off, he sees how to turn it on. mid: it went off in the middle of practice */
function micNeeded(onOK, mid){ if(Gate) Gate.close(); Stage.off();
  app.innerHTML = `<section class="panel micneed"><h2>${mid?'The microphone went off':'Turn on the microphone'}</h2>
   <p>Kriyah Kingdom listens while ${hisName()} reads. Ask your grown-up to turn the microphone on.</p>
   <div id="mich">${micHelp(Voice.why)}</div>
   <div class="row"><button class="gold" id="mtry">I fixed it. Try again</button><button data-go="court">Back</button></div><p class="err" id="err"></p></section>`;
  document.getElementById('mtry').onclick = async () => { if(await Voice.enable()) onOK(); else { document.getElementById('mich').innerHTML = micHelp(Voice.why); errBox('err')({message:'Still not working. Follow the steps above, then try again.'}); } }; }
function micWatch(){ Voice.watch(() => { if(RUN && Voice.on){ Voice.off(); micNeeded(() => { Voice.on = true; micWatch(); show(); }, true); } }); }
