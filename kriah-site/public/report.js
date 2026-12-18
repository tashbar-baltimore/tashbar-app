/* Kriyah Kingdom: the grown-ups' report.
   1. Where he is   2. His gap: what it looks like, why, what the app does, what you do tonight
   3. Progress week by week   4. Signs worth checking (patterns only; never a diagnosis)
   Opened only behind the grown-ups' lock (see app.js), so a child does not see it by accident. */
(function(root){
"use strict";
const {STEPS} = root.KriahBrain;
const esc = t => String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const heb = s => esc(s).replace(/[֐-׿][֐-׿\s\/]*[֐-׿]|[֐-׿]/g, m=>'<bdi dir="rtl" class="hx">'+m+'</bdi>');
const dateOf = day => new Date(day*864e5).toLocaleDateString(undefined,{month:'short', day:'numeric', timeZone:'UTC'});
const MARK = {WRONG:'said something else', STUCK:'was stuck', BLEND:'said the sounds apart, could not join them', GUESS:'guessed a different word',
  ORDER:'said the sounds in the wrong order', SLIP:'made 1 or 2 mistakes', MANY:'made many mistakes', READSLIP:'read the word wrong',
  MEANING:'read it right, did not know the meaning', ROOT:'picked the wrong root letters', LETTER:'read a letter wrong', NEKUDA:'read a nekudah wrong'};
const markText = (c,N) => MARK[c] || (/^TWIN:/.test(c) ? 'mixed up '+c.slice(5).replace('|',' and ')
  : /^NTWIN:/.test(c) ? 'mixed up '+c.slice(6).split('|').map(k=>N[k]?N[k].n:k).join(' and ') : 'was not right');

/* the week number (Sunday start) of a day */
const weekOf = day => Math.floor((day + 4) / 7);

/* a snapshot is saved after every practice: how many items are solid, how many steps are done */
function snapshot(K, day){
  const solid = K.BANK.filter(i=>['FAST','KEPT'].includes(K.status(i.id))).length;
  const steps = STEPS.filter(s=>K.stepDone(s.id)).length;
  const w = weekOf(day); K.S.weeks = K.S.weeks || {};
  const prev = K.S.weeks[w] || {sessions:0};
  K.S.weeks[w] = {solid, steps, sessions: prev.sessions + 1, lessons: Math.max(0, Object.keys((K.S.course||{}).done||{}).length - (((K.S.sys||{}).placed||{}).start||0))};   // lessons: course lessons passed (THE ONE SYSTEM), so 'moving' sees the course; not those placement gave him (REVIEW: a boy placed at 30 is not 'moving up' for taking the checkup)
  const keys = Object.keys(K.S.weeks).map(Number).sort((a,b)=>a-b); keys.slice(0, Math.max(0, keys.length-26)).forEach(k=>delete K.S.weeks[k]);
}

/* recent misses, newest first: what it looked like when he read */
function misses(K, N, n){
  const out = [];
  K.BANK.forEach(i=>{ const s=K.S.items[i.id]; if(!s) return; s.h.forEach(h=>{ if(!h.ok) out.push({i, h}); }); });
  // one row per word and mistake, with how many times
  const g = {}; out.forEach(({i,h})=>{ const k=i.id+'|'+h.code; (g[k]=g[k]||{show:i.show, say:i.say, what:markText(h.code,N), day:h.day, n:0}).n++; g[k].day=Math.max(g[k].day,h.day); });
  return Object.values(g).sort((a,b)=>b.day-a.day||b.n-a.n).slice(0,n);
}

/* patterns an evaluator looks for. Each comes with what we saw. */
function signs(K, today){
  const H = K.holes(), has = t => H.find(h=>h.type===t), out = [];
  const ear = has('EAR'); if(ear) out.push({t:'Hearing sounds, even with no page',
    saw: ear.ev, means:'Trouble hearing sounds and joining them is the most common sign of a reading difficulty (often called a phonological weakness).'});
  const slow = has('SLOW') || has('ADULT'); if(slow) out.push({t:'Right, but slow, across many steps',
    saw: slow.ev, means:'Some children read correctly but slowly no matter how much they practice. This is a separate weakness (often called naming speed) and needs its own help.'});
  const fg = has('FORGET'); if(fg) out.push({t:'Learns it, then forgets it',
    saw: fg.ev, means:'If he needs much more review than most children to remember what he learned, it can point to a memory weakness.'});
  const tw = has('TWIN'); if(tw && (K.S.sessions||0) >= 10) out.push({t:'Look-alikes that stay mixed up',
    saw: tw.ev, means:'If he still mixes up look-alikes after 10 or more practices, it can mean trouble telling shapes apart or linking each shape to its sound.'});
  const od = has('ORDER'); if(od) out.push({t:'Sounds in the wrong order',
    saw: od.ev, means:'If he reads sounds out of order, or left to right, it can point to trouble keeping his place or keeping things in order.'});
  // little progress despite steady practice: 4 weeks with 8+ practices, and almost nothing new became solid
  const W = K.S.weeks || {}, ks = Object.keys(W).map(Number).sort((a,b)=>a-b);
  if(ks.length){ const last = ks[ks.length-1], first = ks.find(k=>k >= last-3);
    const span = ks.filter(k=>k>=first), sessions = span.reduce((n,k)=>n+W[k].sessions,0);
    if(last-first >= 3 && sessions >= 8 && W[last].steps === W[first].steps && W[last].solid - W[first].solid < 10)
      out.push({t:'Little progress after weeks of practice',
        saw: sessions+' practices in the last 4 weeks, but only '+Math.max(0,W[last].solid-W[first].solid)+' more items became solid and no new step was finished.',
        means:'This is the clearest sign of all. When a child practices steadily and still does not move, it is time for a closer look by a professional.'}); }
  return out;
}

/* the course (course.js): which land and lesson, how many done, and the sounds he slipped on most lately */
function course(K){ const C = root.KriahCourse; if(!C) return ''; const i = C.at(K.S), L = C.SEQ[i], land = C.LANDS[L.u], done = Object.keys((K.S.course||{}).done||{}).length;
  const h = (K.S.course||{}).h||{}, weak = Object.keys(h).map(w=>[w, h[w].filter(x=>!x).length, h[w].length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,6);
  return `<h3>The course</h3><p>${done} of ${C.SEQ.length} lessons done. Now: <b>${esc(L.t)}</b>, in ${esc(land.name)}.</p>`
   + (weak.length ? `<p class="muted">Lately he slipped on: ${weak.map(([w,n,t])=>`<bdi dir="rtl" class="hx">${esc(w)}</bdi> (${n} of ${t})`).join(', ')}. These come back in his warm-ups.</p>` : ''); }
function render(K, o){
  const N = o.N, H = K.holes(), top = H[0], R = o.rank, today = o.today;
  /* where he is = the course (below), never the old brain.js steps (REVIEW 2026-12-17: '0 of 25 steps, Hearing sounds' beside 'lesson 13 of 67') */
  const ms = misses(K, N, 6), S = signs(K, today);
  const W = K.S.weeks || {}, wk = Object.keys(W).map(Number).sort((a,b)=>a-b).slice(-8), max = Math.max(1, ...wk.map(k=>W[k].solid));
  return `<section class="panel report"><p class="muted" style="margin:0">For grown-ups · ${esc(new Date().toLocaleDateString())}</p>
  <h2>${esc(o.name)}'s Kriyah report</h2>
  <h3>Where ${esc(o.name)} is</h3>
  <p>Rank: <b>${esc(R.name)}</b>.
   ${K.S.sessions?` ${K.S.sessions} ${K.S.sessions===1?'practice':'practices'} so far${K.S.best?`; best one-minute race: ${K.S.best}`:''}.`:''}</p>

  ${course(K)}
  <h3>${top?'His gap':'His gap: nothing clear yet'}</h3>
  ${top?`<div class="hole"><h3>${esc(top.t)}${top.where?' — <span dir="auto">'+heb(top.where)+'</span>':''}</h3>
   <dl><dt>What we saw</dt><dd>${heb(top.ev)}</dd>
   ${top.cue?`<dt>What it looks like</dt><dd>${heb(top.cue)}</dd>`:''}
   <dt>Why it happens</dt><dd>${heb(top.means)}</dd>
   <dt>What the app does</dt><dd>${heb(top.fix)}</dd>
   <dt>Tonight (2 minutes)</dt><dd>${heb(top.tonight)}</dd></dl></div>
   ${H.slice(1,3).map(h=>`<p style="margin-top:10px"><b>Also:</b> ${esc(h.t)}${h.where?' (<span dir="auto">'+heb(h.where)+'</span>)':''}. <span class="muted">${heb(h.ev)}</span></p>`).join('')}`
   :`<p class="muted">${K.S.checkupDone?'His answers so far show no clear gap. Keep the daily practice going; the report sharpens every day.':'Do the checkup first. It takes 10 to 15 minutes.'}</p>`}

  ${ms.length?`<h3>His last mistakes</h3><table class="tbl"><tr><th>He saw</th><th>Should say</th><th>What happened</th><th>How often</th><th>Last time</th></tr>
   ${ms.map(m=>`<tr><td class="hx" dir="rtl">${esc(m.show)}</td><td>${esc(m.say)}</td><td>${heb(m.what)}</td><td>${m.n===1?'once':m.n+' times'}</td><td>${esc(dateOf(m.day))}</td></tr>`).join('')}</table>`:''}

  ${wk.length?`<h3>Week by week</h3><p class="muted">How many letters, sounds and words are solid (right and quick).</p>
   <div class="weeks">${wk.map(k=>`<div><i style="height:${Math.round(100*W[k].solid/max)}%"></i><b>${W[k].solid}</b><small>${esc(dateOf(k*7-4))}</small></div>`).join('')}</div>`:''}

  <h3>Signs worth checking</h3>
  ${S.length?`<p>These are patterns, not a diagnosis. Only a qualified professional can say whether a child has a learning difficulty.
    If one of these stays for a few weeks, talk with his rebbe or the school's learning specialist and show them this page.</p>
   ${S.map(s=>`<div class="hole second"><h3>${esc(s.t)}</h3><dl><dt>What we saw</dt><dd>${heb(s.saw)}</dd><dt>What it can mean</dt><dd>${esc(s.means)}</dd></dl></div>`).join('')}`
   :`<p class="muted">None right now. This section watches for patterns that are worth showing to a professional (sound skills, speed, memory, look-alikes, direction, and progress over weeks).</p>`}
  <div class="row noprint"><button class="gold" data-go="home">Back</button><button onclick="print()">Print</button></div></section>`;
}
root.KriahReport = {render, snapshot, signs, misses};
})(typeof self !== 'undefined' ? self : this);
