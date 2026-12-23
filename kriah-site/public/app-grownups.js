/* Kriyah Kingdom: the grown-ups' pages: my boys (parent), my class (rebbe), my school (principal), the Voice Library, the grown-ups' lock.
   Split out of app.js (STRUCTURE, 2026-12-18) with no change in behaviour. It shares app.js's names (who, K, BID, RUN, app,
   esc, save, ...): every app*.js file is a classic script, so their top-level names are one shared scope. index.html loads
   these files before app.js; nothing here runs until app.js has started. */
"use strict";
async function boysPage(){ BID = null; K = null; RUN = null; if(window.KKGrown) KKGrown.hide();
  const [boys, classes, schools] = await Promise.all([Store.boys(), Store.classes(), Store.schools()]);
  const staff = !boys.length && (classes.length || schools.length) ? 1 : 0;   // a rebbe or principal with no boys: the gold is his class or school (SHIP, 2026-12-17)
  app.innerHTML = `<section class="panel"><h2>${boys.length ? 'Who is reading today?' : staff ? 'Add a boy' : 'Add your son'}</h2>
   <div class="boys">${boys.map(b=>`<div class="boy"><div class="grow"><b>${esc(b.name)}</b> ${b.summary&&b.summary.rank?crown(b.summary.rank):''}<br><span class="muted">${b.summary ? esc(b.summary.lesson ? 'Today: '+b.summary.lesson+(b.summary.land?' ('+b.summary.land+')':'') : b.summary.top[0] ? 'Working on: '+b.summary.top[0].t : 'Now learning: '+b.summary.step) : 'Start with the first lesson'}</span>${b.summary&&b.summary.week!=null?`<br><span class="muted">This week: read on ${b.summary.week} of 7 days.</span>`:''}${b.summary&&b.summary.home?`<br><span class="muted">At home: ${esc(b.summary.home)}</span>`:''}</div>
     ${dots(b.summary)}<button class="gold" data-boy="${esc(b.id)}">Start</button></div>`).join('')}</div>
   <h3>${boys.length?'Add another boy':'His first name'}</h3>
   <div class="row"><input class="in" id="bn" placeholder="First name or nickname" maxlength="30" autocomplete="off"><button id="addb" class="${boys.length||staff?'':'gold'}">Add</button></div><p class="err" id="err"></p>
   <p class="note">First name or a nickname only. No last name is needed.</p></section>
   ${boys.length ? `<section class="panel"><h3 style="margin-top:0">His rebbe</h3><p class="muted">If his rebbe uses this too, type the class code he gives you. Then his rebbe can see what he still needs and practice with him.</p>
   <div class="boys">${boys.map(b=>`<div class="boy"><div class="grow"><b>${esc(b.name)}</b> <span class="muted">${b.classId?'is in '+esc(b.className||'a class'):'no class yet'}</span></div>
     ${b.classId?`<button data-leave="${esc(b.id)}">Leave the class</button>`:`<input class="in" style="width:9em" placeholder="Class code" data-code="${esc(b.id)}"><button data-join="${esc(b.id)}">Join</button>`}
     ${Store.mine(b)?`<button class="plain" data-rm="${esc(b.id)}">Remove</button>`:`<button class="plain" data-step="${esc(b.id)}">Stop seeing him</button>`}</div>`).join('')}</div><p class="err" id="err2"></p></section>`:''}
   ${Store.canShare ? `<section class="panel"><h3 style="margin-top:0">A tutor or the other parent</h3>
   ${boys.filter(b=>Store.mine(b)).length ? `<p class="muted">Give them a code, so they can practice with him and see the same plan. It works for 7 days.</p>
   <div class="boys">${boys.filter(b=>Store.mine(b)).map(b=>`<div class="boy"><div class="grow"><b>${esc(b.name)}</b> <span class="code" data-shown="${esc(b.id)}" hidden></span></div><button data-share="${esc(b.id)}">Make a code</button></div>`).join('')}</div>` : ''}
   <p class="muted">Got a code from a parent? Type it here.</p>
   <div class="row"><input class="in" id="sc" placeholder="Code" maxlength="8" autocomplete="off" style="width:9em"><button id="joinb">Join</button></div><p class="err" id="err4"></p></section>` : ''}
   <section class="panel"><h3 style="margin-top:0">For rebbeim: my classes</h3>
   ${classes.length?`<div class="boys">${classes.map((c,i)=>`<div class="boy"><div class="grow"><b>${esc(c.name)}</b><br><span class="muted">Code for parents: </span><span class="code">${esc(c.code)}</span></div><button data-class="${esc(c.id)}"${staff&&!i?' class="gold"':''}>Open the class</button></div>`).join('')}</div>`
    :'<p class="muted">Make a class, then give its code to the parents. Each boy joins when his parent types the code.</p>'}
   <div class="row"><input class="in" id="cn" placeholder="Class name, e.g. Kitah Alef" maxlength="30" autocomplete="off"><button id="addc">Make a class</button></div><p class="err" id="err3"></p></section>
   ${Store.canSchool ? `<section class="panel"><h3 style="margin-top:0">For principals: my school</h3>
   ${schools.length?`<div class="boys">${schools.map(x=>`<div class="boy"><div class="grow"><b>${esc(x.name)}</b><br><span class="muted">Code for rebbeim: </span><span class="code">${esc(x.code)}</span></div><button data-school="${esc(x.id)}"${staff&&!classes.length?' class="gold"':''}>Open the school</button></div>`).join('')}</div>`
    :'<p class="muted">Make your school, then give its code to your rebbeim. Each rebbe adds his class with the code, and you see every class on one page.</p>'}
   ${schools.length?'':`<div class="row"><input class="in" id="sn" placeholder="School name" maxlength="30" autocomplete="off"><button id="adds">Make a school</button></div>`}<p class="err" id="err5"></p></section>` : ''}`;
  Store.library().then(L => { if(L && app.querySelector('.boys')) app.insertAdjacentHTML('beforeend', voiceLib(L)); }, ()=>{});
  const byId = Object.fromEntries(boys.map(b=>[b.id,b]));
  app.querySelectorAll('[data-boy]').forEach(x=>x.onclick=()=>openBoy(byId[x.dataset.boy]));
  app.querySelectorAll('[data-class]').forEach(x=>x.onclick=()=>classPage(x.dataset.class).catch(fail));
  document.getElementById('addb').onclick = () => Store.addBoy(document.getElementById('bn').value).then(b=>openBoy(b), errBox('err'));
  document.getElementById('bn').onkeydown = e => { if(e.key==='Enter') document.getElementById('addb').click(); };
  document.getElementById('addc').onclick = () => Store.addClass(document.getElementById('cn').value).then(boysPage, errBox('err3'));
  app.querySelectorAll('[data-school]').forEach(x=>x.onclick=()=>schoolPage(x.dataset.school).catch(fail));
  const ads=document.getElementById('adds'); if(ads) ads.onclick = () => Store.addSchool(document.getElementById('sn').value).then(boysPage, errBox('err5'));
  app.querySelectorAll('[data-join]').forEach(x=>x.onclick=()=>{ const c=app.querySelector(`[data-code="${x.dataset.join}"]`).value; Store.joinClass(x.dataset.join,c).then(boysPage, errBox('err2')); });
  app.querySelectorAll('[data-leave]').forEach(x=>x.onclick=()=>Store.leaveClass(x.dataset.leave).then(boysPage, errBox('err2')));
  app.querySelectorAll('[data-share]').forEach(x=>x.onclick=()=>Store.shareBoy(x.dataset.share, byId[x.dataset.share].name).then(code=>{
    const el=app.querySelector(`[data-shown="${x.dataset.share}"]`); el.textContent=code; el.hidden=false; x.textContent='Make a new code'; }, errBox('err4')));
  const jb=document.getElementById('joinb'); if(jb){ jb.onclick=()=>Store.joinBoy(document.getElementById('sc').value).then(boysPage, errBox('err4'));
    document.getElementById('sc').onkeydown=e=>{ if(e.key==='Enter') jb.click(); }; }
  app.querySelectorAll('[data-step]').forEach(x=>x.onclick=()=>{ if(x.dataset.sure) return Store.leaveBoy(x.dataset.step).then(boysPage, errBox('err2'));
    x.dataset.sure='1'; x.textContent='Tap again: you will no longer see '+byId[x.dataset.step].name; });
  app.querySelectorAll('[data-rm]').forEach(x=>x.onclick=()=>{ if(x.dataset.sure) return Store.removeBoy(x.dataset.rm).then(boysPage, errBox('err2'));
    x.dataset.sure='1'; x.textContent='Tap again to erase '+byId[x.dataset.rm].name+' and all his practice'; });
}

async function classPage(cid){ BID = null; K = null; RUN = null;
  const cs = await Store.classes(), c = cs.find(x=>x.id===cid); if(!c) return boysPage();
  const boys = await Store.classBoys(cid), groups = {};
  boys.forEach(b=>{ const s=b.summary, k = !begun(s) ? 'zz:Not started yet' : s.top[0] ? s.top[0].type+':'+s.top[0].t : 'zy:No clear gap: keep going'; (groups[k]=groups[k]||[]).push(b); });
  const keys = Object.keys(groups).sort((a,b)=>groups[b].length-groups[a].length || a.localeCompare(b));
  app.innerHTML = `<section class="panel"><h2>${esc(c.name)}</h2><p class="muted">${boys.length} ${boys.length===1?'boy':'boys'}. Code for parents: <span class="code">${esc(c.code)}</span></p>
   <p>Boys with the same problem are together. Each group has a ready 5-minute lesson: open it, teach the group, done.</p>
   ${keys.map((k,gi)=>{ const g=groups[k], h=!/^z[yz]:/.test(k)&&g[0].summary&&g[0].summary.top[0];
     return `<div class="group"><h3>${esc(k.split(':').slice(1).join(':'))} (${g.length})</h3>${h&&window.KriahLesson?`<details class="lessonbox" ${gi===0?'open':''}><summary>The 5-minute lesson for ${g.length===1?'him':'these '+g.length+' boys'}</summary>${window.KriahLesson.render(h, g.map(b=>b.name).sort(), lessonPeg, groupKnown(g))}</details>`:''}<div class="boys">${groups[k].sort((a,b)=>a.name.localeCompare(b.name)).map(b=>{ const s=b.summary;
     return `<div class="boy"><div class="grow"><b>${esc(b.name)}</b> ${s&&s.rank?crown(s.rank):''}<br><span class="muted">${s?(s.lesson?'Today: '+esc(s.lesson):'Step: '+esc(s.step))+(s.top[0]&&s.top[0].where?' · <bdi>'+esc(s.top[0].where)+'</bdi>':'')+' · '+(typeof s.lessons==='number' ? s.lessons+(s.lessons===1?' lesson':' lessons')+' done' : s.sessions+(s.sessions===1?' practice':' practices'))+(s.best?' · race best '+s.best:''):'not started'}</span></div>${dots(s)}<button class="noprint" data-cboy="${esc(b.id)}">Practice with him</button></div>`; }).join('')}</div></div>`; }).join('') || '<p class="muted">No boys yet. Give the parents the code.</p>'}
   ${Store.canSchool?`<div class="noprint schoolline">${c.schoolId?`<p class="muted">Your principal sees this class: <b>${esc(c.schoolName||'your school')}</b>. <button class="plain" id="unl">Take it out of the school</button></p>`
     :`<p class="muted">Does your principal use this? Type the school code he gives you.</p><div class="row"><input class="in" id="schc" placeholder="School code" maxlength="8" autocomplete="off" style="width:9em"><button id="lnk">Add to the school</button></div>`}<p class="err" id="err6"></p></div>`:''}
   <div class="row noprint"><button class="gold" data-go="boys">Back</button><button onclick="print()">Print</button></div></section>`;
  const byId = Object.fromEntries(boys.map(b=>[b.id,b]));
  app.querySelectorAll('[data-cboy]').forEach(x=>x.onclick=()=>openBoy(byId[x.dataset.cboy]));
  const lnk=document.getElementById('lnk'); if(lnk) lnk.onclick=()=>Store.linkClass(cid, document.getElementById('schc').value).then(()=>classPage(cid), errBox('err6'));
  const unl=document.getElementById('unl'); if(unl) unl.onclick=()=>{ if(unl.dataset.sure) return Store.unlinkClass(cid).then(()=>classPage(cid), errBox('err6'));
    unl.dataset.sure='1'; unl.textContent='Tap again: the principal will no longer see this class'; };
}

/* the principal's page: every class on one page. He sees how each class is moving and which boys show a sign worth checking; nothing to change. */
async function schoolPage(sid){ BID = null; K = null; RUN = null;
  const sc = (await Store.schools()).find(x=>x.id===sid); if(!sc) return boysPage();
  const classes = (await Store.schoolClasses(sid)).sort((a,b)=>a.name.localeCompare(b.name));
  const all = await Promise.all(classes.map(c=>Store.classBoys(c.id)));
  const kind = b => { const s=b.summary; return !begun(s) ? 'new' : s.move==='steady' ? 'stuck' : s.move==='moving' ? 'moving' : 'new'; };
  let tot={boys:0,moving:0,stuck:0,new:0}, flagged=[];
  const rows = classes.map((c,i)=>{ const bs=all[i], n={moving:0,stuck:0,new:0};
    bs.forEach(b=>{ n[kind(b)]++; const sg=(b.summary&&b.summary.signs)||[]; if(sg.length) flagged.push({c:c.name, b:b.name, sg}); });
    tot.boys+=bs.length; tot.moving+=n.moving; tot.stuck+=n.stuck; tot.new+=n.new;
    const steps={}; bs.forEach(b=>{ if(b.summary&&b.summary.checkup){ const k=b.summary.step; steps[k]=(steps[k]||0)+1; } });
    const tops={}; bs.forEach(b=>{ const t=b.summary&&b.summary.top&&b.summary.top[0]; if(t) tops[t.t]=(tops[t.t]||0)+1; });
    const top=Object.entries(tops).sort((a,b)=>b[1]-a[1])[0];
    return `<tr><td><b>${esc(c.name)}</b></td><td>${bs.length}</td><td class="ok">${n.moving}</td><td class="${n.stuck?'warn':''}">${n.stuck}</td><td>${n.new}</td>
      <td>${top?esc(top[0])+' <span class="muted">('+top[1]+')</span>':'<span class="muted">none yet</span>'}</td></tr>`; }).join('');
  app.innerHTML = `<section class="panel"><h2>${esc(sc.name)}</h2>
   <p class="muted">${classes.length} ${classes.length===1?'class':'classes'}, ${tot.boys} ${tot.boys===1?'boy':'boys'}. Code for rebbeim: <span class="code">${esc(sc.code)}</span></p>
   ${classes.length?`<div class="sumrow"><div><b>${tot.moving}</b><span>moving up</span></div><div class="${tot.stuck?'warn':''}"><b>${tot.stuck}</b><span>no new step in 3 weeks</span></div><div><b>${tot.new}</b><span>just started</span></div><div class="${flagged.length?'warn':''}"><b>${flagged.length}</b><span>signs worth checking</span></div></div>
   <div class="tablewrap"><table class="school"><thead><tr><th>Class</th><th>Boys</th><th>Moving up</th><th>No new step in 3 weeks</th><th>Just started</th><th>Most common gap</th></tr></thead><tbody>${rows}</tbody></table></div>
   <h3>Signs worth checking</h3>${flagged.length?`<p class="muted">These are signs, not a diagnosis. Talk with his rebbe and parents about a full evaluation.</p><ul class="flags">${flagged.map(f=>`<li><b>${esc(f.b)}</b> <span class="muted">(${esc(f.c)})</span>: ${f.sg.map(esc).join('; ')}</li>`).join('')}</ul>`:'<p class="muted">None right now.</p>'}`
   :'<p>No classes yet. Give your rebbeim the code above. Each rebbe opens his class and types it under "Does your principal use this?"</p>'}
   <div class="row noprint"><button class="gold" data-go="boys">Back</button>${classes.length?'<button onclick="print()">Print</button>':''}</div></section>`;
}

/* ---------------- the Voice Library: is it growing? Numbers only, never a name or a recording ---------------- */
const PLENTY = 300;   // recordings of one step that count as "plenty" for the computer listener to start learning it
function voiceLib(L){ const wk = 'w'+Math.floor(Date.now()/6048e5), week = (L.weeks||{})[wk]||0, hrs = (L.ms||0)/36e5;
  const rows = STEPS.filter(sp=>!sp.mean).map(sp=>{ const n=(L.steps||{})[sp.id]||0; return `<tr><td>${esc(sp.name)}</td><td>${n.toLocaleString()}</td><td class="${n>=PLENTY?'ok':'warn'}">${n>=PLENTY?'Plenty':'Needs more'}</td></tr>`; }).join('');
  return `<section class="panel voicelib"><h3 style="margin-top:0">The Voice Library</h3><p class="muted">Recordings whose parent said yes to the listener, saved with no name. This is how the kingdom's own computer listener learns.</p>
   <div class="sumrow"><div><b>${(L.clips||0).toLocaleString()}</b><span>words read aloud</span></div><div><b>${hrs<10?hrs.toFixed(1):Math.round(hrs)}</b><span>hours of reading</span></div><div><b>${(L.readers||0).toLocaleString()}</b><span>readers</span></div><div><b>${week.toLocaleString()}</b><span>this week</span></div></div>
   <details><summary>Which steps have plenty, and which need more</summary><div class="tablewrap"><table class="school"><thead><tr><th>Step</th><th>Recordings</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></details></section>`; }

/* ---------------- recordings: only with the parent's permission ---------------- */
/* the grown-ups' lock: a number written in words, which a young child will not read by accident */
const ONES=['','one','two','three','four','five','six','seven','eight','nine'], TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function grownups(){
  const n = 21 + Math.floor(Math.random()*79), words = TENS[Math.floor(n/10)] + (n%10 ? '-'+ONES[n%10] : '');
  app.innerHTML = `<section class="panel"><h2>For grown-ups</h2><p>This report is for parents, rebbeim and tutors.</p>
   <p>To open it, type this number in digits: <b>${words}</b></p>
   <div class="row"><input class="in" id="gnum" inputmode="numeric" autocomplete="off" style="width:7em"><button class="gold" id="gopen">Open</button><button data-go="home">Back</button></div><p class="err" id="err"></p></section>`;
  const go = () => { if(+document.getElementById('gnum').value === n){ app.innerHTML = window.KriahReport.render(K, {name:who||'him', rank:rankOf(K), today:today(), N}); consentBox(); window.scrollTo(0,0); }
    else errBox('err')({message:'That is not the number. Try again.'}); };
  document.getElementById('gopen').onclick = go; document.getElementById('gnum').onkeydown = e => { if(e.key==='Enter') go(); };
}

/* For grown-ups: his parent's or guardian's permission to record, changed any time (consent.js; FIX-PROMPT "STEP 4", seat ONE-COURSE).
   Only on a copy that saves to the cloud; the device-only copy and the 2.0 school copy save no recordings. */
function consentBox(){
  if(!window.KKConsent || Store.mode !== 'cloud' || !K || !K.S) return;
  const back = app.querySelector('.row.noprint'); if(!back) return;
  const c = KKConsent.of(K.S), box = document.createElement('div'); box.className = 'kkconsent-wrap'; box.id = 'kkconsentbox';
  const now = c ? `Now: recording ${c.rec.yes ? '<b>yes</b>' : '<b>no</b>'} (${new Date(c.rec.at).toLocaleDateString()}, his ${esc(c.rec.by)}); computer listening ${c.train && c.train.yes ? '<b>yes</b>' : '<b>no</b>'}.` : 'Not answered yet: nothing of his reading is saved until his parent or guardian answers.';
  box.innerHTML = `<h3>Permission to record</h3><p class="muted" id="kkc-now">${now}</p>${KKConsent.cardHTML(K.S, who || 'him', 'ask')}
    <div class="row"><button id="kkc-save" disabled>Save my answers</button></div><p class="err" id="kkc-err"></p>`;
  back.parentNode.insertBefore(box, back);
  const save = box.querySelector('#kkc-save'); let a = null;
  KKConsent.bind(box, x => { a = x; save.disabled = !x; });
  save.onclick = async () => { if(!a) return; save.disabled = true;
    try{ const r = KKConsent.give(K.S, a); await Store.putState(BID, K.S); if(r.off) await Store.optOut(r.consent.rk, r.off);
      if(r.off === 'all') await Store.optOut(r.consent.rk, 'train');
      box.querySelector('#kkc-now').innerHTML = 'Saved. ' + (a.rec ? 'His reading is recorded' + (a.train ? ', and may help teach a computer to listen.' : '; never used to teach a computer.') : 'Nothing of his reading is saved, and his saved recordings will be deleted.');
    }catch(e){ errBox('kkc-err')(e); save.disabled = false; } };
}
