/* Kriyah Kingdom: THE GROWN-UPS' CORNER (SHIP audit 2026-12-22: "fix the adult controls in one permanent location throughout every step").
   One button, always in the same place: the bottom-right corner, the same size on every screen from his shield to the Garden games
   (the gate, the tour, the courtyard, every lesson, the end card, the Run, the Garden and its games). The grown-up's reading strip in a
   lesson lies along the same bottom edge, so everything for the grown-up is on the bottom edge and everything for him is above it.
   A tap goes straight to the grown-ups' page, except where leaving would cut something short (a lesson, the tour): there a small
   card above the corner asks first. The child never needs it; its words are for the grown-up (VOICE: never spoken).
   API: KKGrown.show(fn)  the corner is there; fn() runs on a tap (or KKGrown.ask's choices)
        KKGrown.hide()    gone (sign-up screens and the grown-ups' page itself)
        KKGrown.ask([[label, fn, gold], ...])  the small card above the corner */
(function(root){
"use strict";
let btn = null, sheet = null, onTap = null;
const ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="11" cy="9" r="4.2" fill="currentColor"/><circle cx="22" cy="11.5" r="3.2" fill="currentColor"/>'
  + '<path d="M3.5 27c0-5.4 3.4-9 7.5-9s7.5 3.6 7.5 9z" fill="currentColor"/><path d="M16.8 27c.3-4.5 2.4-7.4 5.2-7.4 3.1 0 5.5 3.1 5.5 7.4z" fill="currentColor" opacity=".8"/></svg>';
function make(){ if(btn) return;
  btn = document.createElement('button'); btn.id = 'kkgrown'; btn.className = 'kkgrown'; btn.type = 'button'; btn.hidden = true;
  btn.setAttribute('data-door', 'grownups'); btn.setAttribute('aria-label', 'For grown-ups');
  btn.innerHTML = ICON + '<span>Grown-ups</span>';
  sheet = document.createElement('div'); sheet.className = 'kkgsheet'; sheet.hidden = true; sheet.setAttribute('role', 'dialog');
  btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); if(!sheet.hidden){ shut(); return; } if(onTap) onTap(); });
  document.addEventListener('pointerdown', e => { if(sheet && !sheet.hidden && !sheet.contains(e.target) && e.target !== btn && !btn.contains(e.target)) shut(); }, true);
  document.body.appendChild(sheet); document.body.appendChild(btn); }
function shut(){ if(sheet){ sheet.hidden = true; sheet.innerHTML = ''; } }
function show(fn){ make(); onTap = fn || onTap; btn.hidden = false; document.body.classList.add('kkgrownon'); }
function hide(){ make(); shut(); btn.hidden = true; document.body.classList.remove('kkgrownon'); }
function ask(items, line){ make(); sheet.innerHTML = (line ? `<p>${line}</p>` : '') + items.map(([t], k) => `<button type="button" data-gk="${k}" class="${items[k][2] ? 'first' : ''}">${t}</button>`).join('');
  sheet.querySelectorAll('[data-gk]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); const f = items[+b.dataset.gk][1]; shut(); if(f) f(); }));
  sheet.hidden = false; }
root.KKGrown = {show, hide, ask, shut, get on(){ return !!btn && !btn.hidden; }};
})(typeof self !== 'undefined' ? self : this);
