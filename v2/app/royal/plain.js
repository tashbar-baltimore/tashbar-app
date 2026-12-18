/* The Royal Road without 3D (Royal Road Lane 2, audit 10; HoS 2026-12-14: "nothing's looking plain in 2.0").
   For a computer that cannot draw 3D. The painted palace front (world-r3-gate) is the picture:
   - the five doors are painted doors in its doorways; the door he points at parts a finger's width, with gold light in the gap;
   - every name is carved large on the marble band over its door (at least 18 px tall letters on a Chromebook);
   - the hall icons are the same pictures the 3D palace floats at its doors, reused as they are;
   - after 4 quiet seconds the doors glow once, left to right (no words);
   - on a phone the front is wider than the screen: he swipes along it, one door at a time, starting at My Learning.
   The keypad (sign-in) is gold coins on the sign-in painting: all in plain.css.
   Nothing here decides anything: each door presses the hall button the page already has ([data-go]).

   One hook in the page: in flat(), `import('./royal/plain.js').then(m => m.plainPalace({pics: '/pics/'}))`.
*/
const GH = 4096;
/* measured on world-r3-gate (px of 4096; the same numbers as the 3D palace: doorway centre, width, top) */
const DOORS = [
  {id: 'map', cx: 815.5, w: 355, top: 3544},
  {id: 'library', cx: 1396, w: 319, top: 3544},
  {id: '@today', cx: 2045, w: 507, top: 3539},
  {id: 'bank', cx: 2699.5, w: 330, top: 3545},
  {id: 'profile', cx: 3277.5, w: 347, top: 3544}
];
const BAND = [3093, 3209];           /* the marble band over the doors (FZ) */
const CROP = {x0: 480, x1: 3616, y0: 2700, y1: GH};   /* the door storey, with the flower boxes over it */
const NAMES = {'@today': 'My Learning'};

export function plainPalace(o) {
  o = o || {};
  const PICS = o.pics || '/pics/', home = document.querySelector('#home'), nav = home && home.querySelector('.doors');
  if (!nav || nav.querySelector('.pp')) return;
  if (!document.querySelector('link[data-plain]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./plain.css', import.meta.url).href; l.dataset.plain = '1';
    document.head.appendChild(l);
  }
  document.body.classList.add('pp-on');
  const reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* the picture: the palace in six slices, then a painted door in each doorway, then a carved name on each band */
  const pp = document.createElement('div'); pp.className = 'pp'; pp.setAttribute('aria-hidden', 'true');
  const paint = document.createElement('div'); paint.className = 'pp-paint';
  for (let i = 1; i <= 6; i++) { const im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = `${PICS}world-r3-gate-${i}.webp`; paint.appendChild(im); }
  pp.appendChild(paint);
  const parts = {};
  DOORS.forEach((d, i) => {
    const el = document.createElement('div'); el.className = 'pp-door'; el.dataset.id = d.id; el.style.setProperty('--i', i);
    el.innerHTML = `<i class="pp-gap"></i><i class="pp-leaf l" style="background-image:url(${PICS}world-r-door-l.webp)"></i><i class="pp-leaf r" style="background-image:url(${PICS}world-r-door-r.webp)"></i>`;
    const name = document.createElement('div'); name.className = 'pp-name'; name.dataset.id = d.id;
    name.innerHTML = '<span></span>';
    pp.appendChild(el); pp.appendChild(name);
    parts[d.id] = {d, el, name};
  });
  const floor = document.createElement('div'); floor.className = 'pp-floor'; pp.appendChild(floor);
  nav.insertBefore(pp, nav.firstChild);

  /* the names come from the page's own hall buttons, so they always match the 3D palace */
  function names() {
    DOORS.forEach(d => {
      const b = nav.querySelector(`.tag[data-door="${d.id}"] .hall b`);
      const t = (b && b.textContent) || NAMES[d.id] || '';
      const sp = parts[d.id].name.firstChild; if (sp.textContent !== t) sp.textContent = t;
      const open = d.id === '@today' || !!(b && b.offsetParent);   /* a door he cannot use today stays quiet */
      parts[d.id].el.classList.toggle('quiet', !open); parts[d.id].name.classList.toggle('quiet', !open);
    });
    fit();
  }

  /* sizes: the front fills the width on a Chromebook; on a phone it is taller than wide and he swipes along it */
  let s = 1, phone = false;
  function layout() {
    const W = innerWidth, H = innerHeight, cw = CROP.x1 - CROP.x0, ch = CROP.y1 - CROP.y0;
    phone = W < 700;
    const top = phone ? 92 : 78, room = H - top - (phone ? 150 : 34);
    s = phone ? Math.max(.3, room / ch) : Math.min(W / cw, room / ch);
    const pw = cw * s, ph = ch * s;
    nav.style.setProperty('--pw', pw + 'px'); nav.style.setProperty('--ph', ph + 'px'); nav.style.setProperty('--pt', top + 'px');
    nav.style.setProperty('--pl', phone ? '0px' : Math.max(0, (W - pw) / 2) + 'px');
    paint.style.width = paint.style.height = GH * s + 'px';
    paint.style.left = -CROP.x0 * s + 'px'; paint.style.top = -CROP.y0 * s + 'px';
    const X = x => (x - CROP.x0) * s, Y = y => (y - CROP.y0) * s;
    DOORS.forEach((d, i) => {
      const {el, name} = parts[d.id];
      Object.assign(el.style, {left: X(d.cx - d.w / 2) + 'px', top: Y(d.top) + 'px', width: d.w * s + 'px', height: (GH - d.top) * s + 'px'});
      /* the name plate covers its band and reaches toward the next doors, so a long name fits at a readable size */
      const prev = DOORS[i - 1], next = DOORS[i + 1];
      const half = Math.min(prev ? (d.cx - prev.cx) / 2 : 300, next ? (next.cx - d.cx) / 2 : 300) * .94;
      Object.assign(name.style, {left: X(d.cx - half) + 'px', top: Y(BAND[0] - 10) + 'px', width: half * 2 * s + 'px', height: (BAND[1] - BAND[0] + 20) * s + 'px'});
      /* where the page's own door button and hall icon sit: the same doorway */
      nav.style.setProperty(`--dx-${i}`, X(d.cx) + 'px');
      nav.style.setProperty(`--dw-${i}`, d.w * s + 'px');
      nav.style.setProperty(`--dt-${i}`, Y(d.top) + 'px');
    });
    nav.style.setProperty('--dh', (GH - DOORS[0].top) * s + 'px');
    fit();
  }
  /* letters at least 18 px tall (cap height), one line if it fits, else two */
  function fit() {
    const all = Object.values(parts).map(p => p.name), hgt = all[0].clientHeight; if (!hgt) return;
    const wide = (sp, f) => { sp.style.fontSize = f + 'px'; return sp.scrollWidth <= sp.parentNode.clientWidth * .86; };
    let f = Math.max(26, Math.round(hgt * .6));
    all.forEach(n => { n.classList.remove('two'); while (f > 26 && !wide(n.firstChild, f)) f--; });   /* one size for all five, like one carver's hand */
    all.forEach(n => { const sp = n.firstChild; sp.style.fontSize = f + 'px'; if (!wide(sp, f)) n.classList.add('two'); });
  }

  /* pointing at a door: it lights from within and parts a finger's width */
  let aimed = null;
  const doorOf = t => { const g = t && t.closest && t.closest('[data-go],[data-door],.pp-door'); if (!g) return null; return g.dataset.go || g.dataset.door || g.dataset.id; };
  function aim(id) {
    if (aimed === id) return; aimed = id;
    Object.values(parts).forEach(p => { const on = p.d.id === id && !p.el.classList.contains('quiet'); p.el.classList.toggle('aim', on); p.name.classList.toggle('aim', on); });
  }
  nav.addEventListener('pointerover', e => aim(doorOf(e.target)));
  nav.addEventListener('pointerleave', () => aim(null));
  nav.addEventListener('focusin', e => aim(doorOf(e.target)));
  /* a tap on the painted door, the name or the doorway presses that hall's own button */
  pp.addEventListener('click', e => {
    const p = e.target.closest('.pp-door,.pp-name'); if (!p) return;
    const b = nav.querySelector(`[data-go="${p.dataset.id}"]`); if (b) b.click();
  });
  pp.style.pointerEvents = 'auto';

  /* keys, as in 3D: left and right point along the doors, up or Enter goes in (My Learning when he has pointed at none) */
  addEventListener('keydown', e => {
    if (home.hidden || document.querySelector('.page') || document.body.classList.contains('adult')) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const open = DOORS.filter(d => !parts[d.id].el.classList.contains('quiet')).map(d => d.id);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const i = open.indexOf(open.includes(aimed) ? aimed : '@today'), k = e.key === 'ArrowLeft' ? -1 : 1;   /* look log N3: one door each press, both ways, from My Learning */
      aim(open[Math.max(0, Math.min(open.length - 1, i + k))]); e.preventDefault();
      if (phone) { const d = parts[aimed].d; nav.scrollLeft = (d.cx - CROP.x0) * s - innerWidth / 2; }
    } else if (e.key === 'ArrowUp' || (e.key === 'Enter' && !(e.target && e.target.closest && e.target.closest('button')))) {
      const b = nav.querySelector(`[data-go="${aimed || '@today'}"]`); if (b) { e.preventDefault(); b.click(); }
    }
  });

  /* after 4 quiet seconds, one glow left to right, once */
  let quietT = null, invited = false;
  const invite = () => { if (invited || reduce || home.hidden || document.querySelector('.page')) return; invited = true; pp.classList.add('invite'); setTimeout(() => pp.classList.remove('invite'), 3200); };
  const wake = () => { clearTimeout(quietT); quietT = setTimeout(invite, 4000); };
  ['pointerdown', 'pointermove', 'keydown', 'scroll'].forEach(k => addEventListener(k, wake, {passive: true, capture: true}));

  /* on a phone: start at My Learning, and snap one door at a time */
  function toToday() { if (!phone) return; const d = DOORS[2]; nav.scrollLeft = Math.max(0, (d.cx - CROP.x0) * s - innerWidth / 2); }

  const watch = new MutationObserver(() => { names(); if (!home.hidden) { invited = false; wake(); toToday(); } });
  watch.observe(nav, {childList: true, subtree: true});
  watch.observe(home, {attributes: true, attributeFilter: ['hidden']});
  addEventListener('resize', layout);
  if (document.fonts && document.fonts.load) document.fonts.load('700 30px Cinzel').then(fit).catch(() => {});
  layout(); names(); wake(); toToday();
  return {layout, aim};
}
