/* THE ROAD TO THE CHUMASH HALL (GATE 12-22; HoS 12-22 11:37-11:43 ET: "a genuine original adventure ... reading itself drives
   discoveries", "rich world, exceedingly simple play", "better to be vague and accurate than precise and wrong").
   The story, kept broad and true: at the end of the kingdom's road is the Chumash Hall, where the Torah is read. Every land on the
   way teaches what he needs to read there. Each land's gate has words carved on it; when he can read them, he can go through.
   The words are real (the first gates: three letters of the land he has just learned, read by name; from the Nekudos Tower on: a real word, and
   the gate shows what it means). The grown-up scores the read with the same Right / Not yet as everywhere (nothing for the machine
   to guess). Right: the gate opens and its word joins his road. Not yet: the gate waits for another day; its letters come back in
   his warm-ups (the read is recorded like every scored read). Nothing here changes the course, placement or mastery.
   REBBE REVIEW: the story lines below (LINES, GATES[].after) are for a rebbe to read (docs/kriah/FEEDBACK.md HOS-1222-8).
   The courtyard shows his road: this land, its lessons as stones, the gate at the end and what it opens, and the goal.
   Pictures (named here so the site copies them): 'kk-fortress-closed' 'kk-fortress-open' 'kk-bridge-closed' 'kk-bridge-open'
   'kk-gate-closed' 'kk-gate-open' 'kk-tower-closed' 'kk-tower-open' 'kk-secrets-closed' 'kk-secrets-open' 'kk-siddur-closed'
   'kk-siddur-open' */
(function(root){
  const doc = root.document; if(!doc || root.KKJourney) return;
  const C = () => root.KriahCourse, esc = s => String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // the gate at the END of each land (index = land): what is carved on it. Every word is readable with what that land has taught (journey.test.js checks it).
  const GATES = [
    {seal:['ז','ח','ט'], say:'Zayin, Ches, Tes'},
    {seal:['כּ','ל','ס'], say:'Kaf, Lamed, Samech'},
    {seal:['פּ','צ','ר'], say:'Pei, Tzadi, Reish'},
    {word:'בָּא', say:'baw', mean:'came', after:'The gate says: came! Someone came through here. Now you.'},
    {word:'מִי', say:'mee', mean:'who', after:'"Who?" asks the gate. You answered by reading it!'},
    {word:'תּוֹרָה', say:'toe-raw', mean:'Torah', after:'Torah! That is where this road is going.'},
    {word:'בְּרָכָה', say:'b\'raw-chaw', mean:'a bracha', after:'A bracha. Now you can read words like it.'},
    {word:'שַׁבָּת', say:'shah-bawss', mean:'Shabbos', after:'Shabbos! You read the word of the holy day.'},
    {word:'בָּרוּךְ', say:'baw-rooch', mean:'blessed', after:'Baruch: the first word of every bracha in the siddur.'},
    {word:'בְּרֵאשִׁית', say:'b\'ray-sheess', mean:'in the beginning', after:'The first word of the Torah. You read it yourself.'}
  ];
  const LINES = {
    road: 'Your road ends at the Chumash Hall, where the Torah is read.',
    gate: 'Words are carved on this gate. Read them, and it opens.',
    seal: 'Three letters are carved on this gate. Read them, and it opens.',
    open: 'The gate opens!',
    wait: 'Not yet. The gate will wait for you. Practise, and come back.'
  };
  const lessonsOf = u => C().SEQ.filter(s => s.u === u);
  const J = S => { S.journey = S.journey || {}; const j = S.journey; j.open = j.open || []; j.tried = j.tried || {}; return j; };
  /* his place on the road. "from": the land he started in (a placed boy's earlier gates are behind him: the checkup showed it) */
  function where(S){ const c = C(), at = c.at(S) || 0, L = c.SEQ[at] || c.SEQ[0], u = L.u, j = J(S);
    if(j.from == null){ j.from = u; }
    const ls = lessonsOf(u), k = ls.findIndex(s => s.i === at), done = ((S.course||{}).done) || {};
    return {u, land: c.LANDS[u], next: c.LANDS[u+1] || null, ls, k: Math.max(0, k), done, at, L, open: j.open, from: j.from}; }
  /* the gate that is due: the gate at the end of the land BEFORE his land, if he walked that land in the course and has not opened it.
     Once a day at most (a Not yet waits for another day). */
  function due(S, day){ const w = where(S), g = w.u - 1, j = J(S);
    if(g < 0 || g < j.from || j.open.includes(g) || !GATES[g]) return null;
    if(day != null && j.tried[g] === day) return null; return g; }
  function carved(g){ const G = GATES[g]; return G.seal ? G.seal.join(' ') : G.word; }
  /* the courtyard's road strip: where he is, how far to the gate, what the gate opens, the goal */
  function strip(S){ const w = where(S), c = C(), n = w.ls.length, last = c.LANDS.length - 1;
    const stones = w.ls.map((s, i) => `<i class="kj-st ${i < w.k ? 'done' : i === w.k ? 'now' : ''}"></i>`).join('');
    const opens = w.next ? `<span class="kj-gate" title="The gate">${esc(carved(w.u))}</span><span class="kj-to">opens <b>${esc(w.next.name)}</b></span>` : `<span class="kj-to">read <b>${esc(carved(last))}</b></span>`;
    return `<div class="kj-row"><span class="kj-land">${esc(w.land.name)}</span><span class="kj-stones" aria-label="lesson ${w.k+1} of ${n}">${stones}</span>${opens}</div>
      <div class="kj-goal"><span class="kj-bar"><i style="width:${Math.round(100 * (w.u + w.k / Math.max(1, n)) / c.LANDS.length)}%"></i></span><span>The Chumash Hall</span></div>`; }
  let el = null, raf = 0, S0 = null;
  function sync(){ raf = 0; if(!S0) return;
    const on = !!doc.querySelector('.kkdoor, .kkdock .main') && !doc.querySelector('.kktour, .qadult:not([hidden]), .kkrun, .kkring.kkgames, #app > .panel');
    if(!on){ if(el && !el.hidden) el.hidden = true; return; }   // GATE 12-23 (HOS-1222-7): write only a change; a re-set hidden woke this every frame
    if(!el){ el = doc.createElement('div'); el.id = 'kkjourney'; doc.body.appendChild(el); }
    const h = strip(S0); if(el.dataset.h !== h){ el.dataset.h = h; el.innerHTML = h; } if(el.hidden) el.hidden = false;
    /* GATE 12-23: on a phone the strip sits under the General's words; a long line (with its grown-up tag) steps it down, never under them */
    const sc = innerWidth <= 760 && doc.querySelector('.kkguide.court .kkscroll'), y = sc ? Math.round(sc.getBoundingClientRect().bottom + 8) : 0;
    if(el._y !== y){ el._y = y; el.style.setProperty('--kjTop', y + 'px'); setTimeout(kick, 650); } }   // once more when his words have settled
  const kick = () => { if(!raf) raf = requestAnimationFrame(sync); };
  function watch(S){ S0 = S; if(!watch.on){ watch.on = true; new MutationObserver(kick).observe(doc.body, {subtree:true, childList:true, attributes:true, attributeFilter:['hidden','class']}); } kick(); }
  /* the gate scene: the next land's closed gate, the carved word big, the grown-up's Right / Not yet on the bottom strip */
  function gate(o){ const {S, g, app, day, save, done} = o, c = C(), G = GATES[g], to = c.LANDS[g+1], pic = 'art/' + to.pic, j = J(S);
    if(root.KriahGate && root.KriahGate.close) root.KriahGate.close();   // the courtyard steps away: the gate is the whole screen
    const body = doc.body, say = t => { if(root.KKSay) root.KKSay.speak(t); };
    body.style.backgroundImage = `url(${pic}-closed.webp)`;
    const leave = () => { body.style.backgroundImage = ''; done(); };
    app.innerHTML = `<section class="panel kkquest kkgw"><p class="kgw-to">The gate to <b>${esc(to.name)}</b></p>
      <div class="pq-hi"><img src="art/kk2-general-forward.webp" alt=""><p>${esc(G.seal ? LINES.seal : LINES.gate)}</p></div>
      <div class="kid"><div class="big ${G.seal ? 'line' : 'word'}">${esc(carved(g))}</div></div>
      <p class="kgw-mean" hidden></p>
      <div class="adult pq-adult"><p class="should">He should say: <b>${esc(G.say)}</b></p>
        <div class="answers"><button class="ok qok" data-a="1">&#10003; Right</button><button class="no qno" data-a="0">Not yet</button></div>
        <div class="row"><button class="plain" data-go="home" data-kkbar="stopgate">Later</button></div></div></section>`;
    say((j.told ? '' : LINES.road + ' ') + (G.seal ? LINES.seal : LINES.gate)); if(!j.told){ j.told = 1; save(); } if(root.scrollY > 0) root.scrollTo(0, 0);
    app.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const ok = b.dataset.a === '1', Y = root.KriahSystem;
      (G.seal || [G.word]).forEach(t => { try{ Y && Y.recordItem(S, t, ok, {day}); }catch(e){} });   // a scored read, like every other
      j.tried[g] = day; if(ok && !j.open.includes(g)) j.open.push(g); save();
      const sec = app.querySelector('.kkgw'), ad = sec.querySelector('.pq-adult'), m = sec.querySelector('.kgw-mean'), hi = sec.querySelector('.pq-hi p');
      ad.remove();
      if(ok){ body.style.backgroundImage = `url(${pic}-open.webp)`; sec.classList.add('opened'); hi.textContent = LINES.open + (G.after ? ' ' + G.after : '');
        if(G.mean){ m.innerHTML = `<b>${esc(G.word)}</b> means <b>${esc(G.mean)}</b>`; m.hidden = false; }
        say(LINES.open + (G.after ? ' ' + G.after : '')); if(root.Game && root.Game.Sound) try{ root.Game.Sound.play('sfx-coin-1', .6); }catch(e){} }
      else { hi.textContent = LINES.wait; say(LINES.wait); }
      sec.insertAdjacentHTML('beforeend', `<div class="row kgw-go"><button class="gold" data-kgw="go">${ok ? 'Into ' + esc(to.name) : 'Back to the courtyard'}</button></div>`);
      sec.querySelector('[data-kgw=go]').onclick = leave; });
    app.querySelector('[data-kkbar=stopgate]').onclick = e => { e.preventDefault(); e.stopPropagation(); j.tried[g] = day; save(); leave(); }; }   // Later: the gate waits for another day (nothing recorded)
  root.KKJourney = {GATES, LINES, where, due, strip, watch, gate, carved};
})(window);
