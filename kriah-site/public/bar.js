/* THE GROWN-UP'S ONE PLACE (FLOW pass, 2026-12-22: "the adult controls in one permanent location throughout every step").
   Every grown-up control sits in ONE spot on every screen: the bottom-left corner of a dark strip along the bottom edge.
   The courtyard's and gate's "For grown-ups", the tour's "Skip", the lesson's stop and a Garden game's "Stop" are the same
   key, in the same place, with the same look; only its word says what it does here. The strip also carries one short line
   for the grown-up (what happens now). In a lesson the lesson's own grown-up strip (.qadult: his line, Right / Not yet)
   lies on the same strip, beside the key. The child's things never go on the strip.
   The screens keep their own buttons and handlers (tests and screens are unchanged); this file only dresses and places them. */
(function(root){
  const doc = root.document; if(!doc || root.KKBar) return;
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="3.6" fill="currentColor"/><path d="M4.5 20.5c.6-4.2 3.6-6.6 7.5-6.6s6.9 2.4 7.5 6.6" fill="currentColor"/></svg>';
  // the grown-up keys the screens draw (first visible one wins: there is only ever one)
  const KEYS = ['.kktour .kkt-skip:not([hidden])', '.qtop .qx', '.kktop [data-door=grownups]', '.kktop [data-kk=grownups]', '[data-kkbar]', '#app .row > button[data-go=home].kkstop'];
  const WORD = el => el.matches('.kkt-skip') ? 'Skip the tour' : el.matches('[data-kkbar=skiprun]') ? 'Skip the run' : el.matches('[data-kkbar=stopcheck]') ? 'Stop (saved)' : el.matches('[data-kkbar=stopgate]') ? 'Later' : el.matches('.qx') ? 'Stop (saved)' : el.matches('[data-go=home]') ? 'Stop' : 'For grown-ups';
  const SHORT = {'Skip the tour':'Skip', 'Skip the run':'Skip', 'Stop (saved)':'Stop', 'For grown-ups':'Grown-ups', 'Stop':'Stop', 'Later':'Later'};   // a phone: the same key, a shorter word
  const bar = doc.createElement('div'); bar.id = 'kkbar'; bar.hidden = true; bar.innerHTML = '<p class="kkbarline"></p>';
  const KEY = doc.createElement('button'); KEY.className = 'kkbarkey'; KEY.type = 'button'; KEY.hidden = true;   // the one key: on the page itself (never inside a moving scene, above every layer), it presses the screen's own button
  const pk = () => KEY; let cur = null;
  KEY.addEventListener('click', e => { if(!cur || !cur.isConnected) return; e.preventDefault(); e.stopPropagation(); cur.click(); });   // (keyboard: the key itself is focusable; a pointer goes to the screen's own button right under it)
  const vis = e => { if(!e || !e.isConnected) return false; if(e.classList.contains('kkbk')) return getComputedStyle(e).display !== 'none'; const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; };
  const txt = e => e ? (e.getAttribute('aria-label') || e.textContent || '').replace(/[\u0590-\u05FF]+/g, ' ').replace(/\s+/g, ' ').trim() : '';   // English only: the Hebrew is his, on the door
  function lineFor(){   // one short line for the grown-up: what happens now (never anything the child must read)
    if(doc.querySelector('.kktour')) return 'The kingdom tour. You can skip it.';
    if(doc.querySelector('.kkrun')) return 'His run to the Garden: he finds the letter. It never counts as his reading.';
    if(doc.querySelector('.kkring.kkgames')) return 'Warm-up games. They never count as his reading.';
    if(doc.querySelector('.kkdock [data-boy]')) return 'He taps his own name.';
    if(doc.querySelector('.kkplayed .kkdoor, .kkplayed .kkdock')) return 'Today\'s lesson is done. The Garden is open: he picks a game.';
    const gold = doc.querySelector('.kkdoor.kkgold:not(.kkshut), .kkdock .main:not(.kkshut)');
    if(gold){ const w = gold.querySelector('.kkhang b, .kkdock .main > span, :scope > span:not(.kkheb)'); return 'Today: ' + (txt(w) || 'his lesson') + '. He taps the gold door.'; }
    if(doc.querySelector('#app .row > button[data-go=home].kkstop')) return 'A warm-up game. It never counts as his reading.';
    return '';
  }
  let raf = 0;
  /* GATE 12-23 (HOS-1222-7 "Movement is choppy"): sync writes only what changed. Re-adding a class it already had or re-setting
     hidden is still a change to the page, which woke sync again next frame: it measured every button's layout on every frame, forever */
  function sync(){ raf = 0;
    // a Garden game's Stop: mark it as the grown-up key (the end screen's Back stays his own)
    doc.querySelectorAll('#app .row > button[data-go=home]:not(.kkstop)').forEach(b => { if(/^\s*stop\s*$/i.test(b.textContent)) b.classList.add('kkstop'); });
    const keys = KEYS.map(s => [...doc.querySelectorAll(s)]).flat().filter(vis), key = keys[0];
    keys.forEach(k => { if(!k.classList.contains('kkbk')) k.classList.add('kkbk'); });   // the screen's own button steps back (still there, under the key)
    cur = key || null; const b = pk(), w = key ? WORD(key) : '';
    if(b.dataset.w !== w){ b.dataset.w = w; b.innerHTML = w ? ICON + '<span class="l">' + w + '</span><span class="s">' + (SHORT[w] || w) + '</span>' : ''; b.setAttribute('aria-label', key && key.matches('.qx') ? 'Stop for now (saved)' : w); }
    if(b.hidden !== !key) b.hidden = !key;
    const lesson = doc.querySelector('.qadult:not([hidden])');
    const on = !!key || !!doc.querySelector('.kkdoor, .kkring.kkgames');
    if(bar.hidden !== !on) bar.hidden = !on; doc.body.classList.toggle('kkbarred', on);
    const l = lesson ? '' : lineFor(), p = bar.firstChild; if(p.textContent !== l) p.textContent = l;
    bar.classList.toggle('under', !!lesson || !!doc.querySelector('.qtop, #app > .panel.place, #app > .panel.kkgw'));   // the checkup's grown-up strip is the same strip (GATE 12-22)   // the lesson's own strip lies on top of it (the key stays)
  }
  const kick = () => { if(!raf) raf = requestAnimationFrame(sync); };
  const start = () => { doc.body.appendChild(bar); doc.body.appendChild(KEY); new MutationObserver(kick).observe(doc.body, {subtree:true, childList:true, attributes:true, attributeFilter:['hidden','class']}); kick(); };
  if(doc.body) start(); else doc.addEventListener('DOMContentLoaded', start);
  root.KKBar = {sync: kick, ICON};
})(window);
