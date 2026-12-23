/* Royal Journey, lane B: THE GROWN-UP'S STRIP. One fixed bar at the bottom edge of every screen: the expected sound (for the grown-up
   only), Right and Not yet, always in the same place and size. Keys: R = Right, N = Not yet (also Tab + Enter).
   It never moves and never hides: on a screen with nothing to score its buttons stay where they are, greyed and disabled, so nothing
   jumps. It has no motion. Nothing in the journey may cover it (the page reserves its height: body padding-bottom = RoyalStrip.H).
   RoyalStrip.mount(host, {onRight, onNotyet}) -> {ask(text), idle(text), destroy()} */
(function(root){
'use strict';
const H = 96, CSS = `
.rjs{position:fixed;left:0;right:0;bottom:0;height:${H}px;z-index:2147483000;display:flex;align-items:center;gap:12px;padding:0 16px;box-sizing:border-box;
 background:#1d1a14;border-top:3px solid #c9a227;color:#f6efe0;font:16px/1.3 system-ui,sans-serif;transition:none;animation:none}
.rjs .rjs-who{flex:1;min-width:0;font-size:15px;max-height:${H - 16}px;overflow:auto}
.rjs .rjs-who b{color:#ffd96a}
.rjs button{flex:0 0 auto;width:150px;height:64px;border-radius:14px;font:700 20px system-ui,sans-serif;border:3px solid transparent;cursor:pointer;transition:none}
.rjs .rjs-ok{background:#2f7d32;color:#fff}.rjs .rjs-no{background:#f1e8d6;color:#5b3d10;border-color:#8a6a2e}
.rjs button:disabled{opacity:.35;cursor:default}
.rjs button:focus-visible{outline:4px solid #ffd96a;outline-offset:2px}
.rjs .rjs-k{display:block;font:600 11px system-ui;opacity:.75}
@media (max-width:520px){.rjs{gap:8px;padding:0 8px}.rjs button{width:104px;height:64px;font-size:18px}.rjs .rjs-who{font-size:13px}}`;
function mount(host, o){ o = o || {}; const doc = host.ownerDocument || document;
  if(!doc.getElementById('rjs-css')){ const s = doc.createElement('style'); s.id = 'rjs-css'; s.textContent = CSS; doc.head.appendChild(s); }
  const el = doc.createElement('div'); el.className = 'rjs'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'For the grown-up');
  el.innerHTML = '<div class="rjs-who" aria-live="polite"></div><button class="rjs-ok" type="button" disabled>&#10003; Right<span class="rjs-k">R</span></button><button class="rjs-no" type="button" disabled>Not yet<span class="rjs-k">N</span></button>';
  host.appendChild(el); doc.body.style.paddingBottom = H + 'px';
  const who = el.querySelector('.rjs-who'), ok = el.querySelector('.rjs-ok'), no = el.querySelector('.rjs-no'); let live = false, busy = false;
  const fire = r => { if(!live || busy) return; busy = true; live = false; ok.disabled = no.disabled = true; (r ? o.onRight : o.onNotyet || function(){})(); busy = false; };
  ok.addEventListener('click', () => fire(true)); no.addEventListener('click', () => fire(false));
  const key = e => { if(e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const t = e.target && e.target.tagName; if(t === 'INPUT' || t === 'TEXTAREA') return;
    if(e.key === 'r' || e.key === 'R'){ e.preventDefault(); fire(true); } else if(e.key === 'n' || e.key === 'N'){ e.preventDefault(); fire(false); } };
  doc.addEventListener('keydown', key);
  return {el, H,
    ask(html){ who.innerHTML = html || ''; live = true; ok.disabled = no.disabled = false; },
    idle(html){ who.innerHTML = html || ''; live = false; ok.disabled = no.disabled = true; },
    destroy(){ doc.removeEventListener('keydown', key); el.remove(); doc.body.style.paddingBottom = ''; }}; }
const API = {mount, H};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalStrip = API;
})(typeof self !== 'undefined' ? self : this);
