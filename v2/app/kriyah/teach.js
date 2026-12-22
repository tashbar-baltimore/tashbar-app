/* Kriyah Kingdom: every room teaches its land (HoS 2026-12-20: "Everything about each part of the journey should be pegging to the lesson.
   If they're learning nekudos, there should be nekudos art and eggs ... Everything that can should be teachable, while keeping it magnificent.")
   Seat ROOMS-ART. In the painted room (room.js paint) a few teaching pieces stand on the walls and shelves:
   - a round shield (art kk-icon-shield) with a letter he has met, set by code in the site's Hebrew font (never painted into a picture);
   - right under it, a nekudah as a real object of exactly its shape: Kometz a little T-table, Pasach a flat plank, Chirik one pearl,
     Segol three eggs (two on top, one below), Tzeirei two eggs side by side, Cholam a moon high on the left, Kubutz three stones
     down a slant (upper left to lower right, as the font prints it), Sheva two stones one above the other, Chataf a plank with two stones on its right;
   - a shield with the printed mark itself, so the object and the mark meet.
   Only what he has met (course.js knownAfter of today's lesson). A tap: the shape in plain English (the machine voice may say it),
   a letter or a printed mark: its peg line (Hebrew: silent until the rebbe's recording, say.js). Taps never count and never cover the card.
   Lines: kriah-site/VOICE-LINES.md, "Teaching pieces". quest.js seat() calls KriahTeach.mount(F, ...). */
(function(root){
"use strict";
const C = () => root.KriahCourse, PG = () => root.KriahPegs || {letters:{}, neks:{}};
const PW = 2048, PH = 1152;
const MARK = {kometz:'\u05B8', pasach:'\u05B7', chirik:'\u05B4', segol:'\u05B6', tzeirei:'\u05B5', cholam:'\u05B9', kubutz:'\u05BB', sheva:'\u05B0', chataf:'\u05B2'};
// what a tap on the object says: its shape, in words a Kindergarten boy knows (no Hebrew: the machine voice says these until they are recorded)
const SHAPE = {
  kometz: 'A little table under the letter. Like a little T!',
  pasach: 'A flat plank under the letter!',
  chirik: 'One shiny pearl under the letter!',
  segol: 'Three eggs! Two on top, one below.',
  tzeirei: 'Two eggs, side by side!',
  cholam: 'A moon, up high on the left!',
  kubutz: 'Three stones, going down the slide!',
  sheva: 'Two lanterns, one above the other!',
  chataf: 'A plank, and two stones beside it!'};
const OBJ = Object.keys(SHAPE);
// where the pieces stand in each room: [x, y] of a shield's middle, % of the 2048x1152 picture (clear of the lights, rooms.json, and of the card)
const AT = {
  fortress:  [[27, 60], [73, 60], [19, 44], [90, 44]],
  fortress2: [[8, 40], [92, 40], [21, 44], [79, 44]],
  letters3:  [[27, 61], [73, 61], [84, 61], [16, 61]],
  tower:     [[11, 42], [89, 40], [24, 47], [76, 47]],
  tower2:    [[8, 48], [92, 50], [21, 52], [80, 58]],
  tower3:    [[8, 44], [92, 44], [21, 48], [79, 48]],
  bridge:    [[7, 46], [93, 46], [20, 46], [80, 46]],
  secrets:   [[16, 46], [28, 40], [68, 52], [96, 56]],
  siddur:    [[19, 45], [88, 62], [7, 48], [78, 62]],
  chumash:   [[7, 46], [93, 46], [19, 52], [81, 52]]};
// the painted pieces (KRIAH-ROOMS-3, art/pics): each nekudah object, each land's own shield, and an object for a letter's sound
const PAINT = {kometz:'kometz-table', pasach:'pasach-plank', chirik:'chirik-pearl', segol:'segol-nest', tzeirei:'tzeirei-eggs', cholam:'cholam-moon', kubutz:'kubutz-stones', sheva:'sheva-lanterns', chataf:'chataf-plank'};
const SHIELDS = ['fortress','fortress2','letters3','tower','tower2','tower3','bridge','secrets'];   // kk-teach-shield-<land>; the Siddur Palace and the Chumash Hall wear kk-icon-shield
const DARK = ['secrets','tower'];   // a dark shield face: the letter is written light
// a thing whose name starts with the letter's sound (none for Veis, Chaf, Fei, Sin and Suf: no Hebrew word for a child starts with those sounds)
const SOUND = {'א':['avatiach','Avatiach, a watermelon'], 'בּ':['balonim','Balonim, balloons'], 'ג':['gevinah','Gevinah, cheese'], 'ד':['dag','Dag, a fish'], 'ה':['havdalah','Havdalah'],
  'ו':['vered','Vered, a rose'], 'ז':['zayis','Zayis, an olive'], 'ח':['challah','Challah'], 'ט':['tallis','Tallis'], 'י':['yad','Yad, the Torah pointer'], 'כּ':['keser','Keser, a crown'],
  'ל':['lulav','Lulav'], 'מ':['matzah','Matzah'], 'נ':['ner','Ner, a candle'], 'ס':['sufganiyah','Sufganiyah, a doughnut'], 'ע':['ugah','Ugah, a cake'], 'פּ':['perach','Perach, a flower'], 'צ':['tzitzis','Tzitzis'], 'ק':['kiddush-cup','The Kiddush cup'],
  'ר':['rimon','Rimon, a pomegranate'], 'שׁ':['shofar','Shofar'], 'תּ':['tapuach','Tapuach, an apple']};
// the Siddur Palace and the Chumash Hall (HoS 2026-12-20: "the basic davening that a young boy davens. Very simple, very clear ... and Chumash
// should teach Bereshis ... First parak"): the first word of each tefillah and pasuk he has read, on a shield; tap: what it is
const WORDS = {
  siddur: [['ph:0', 'מוֹדֶה', 'Modeh Ani! The first words a boy says when he wakes up.'],
           ['ph:1', 'מֶלֶךְ', 'Melech chai v\'kayam: the King who lives forever!'],
           ['ph:2', 'מַה טֹּבוּ', 'Mah Tovu! We say it walking into shul.'],
           ['ph:3', 'תּוֹרָה', 'Torah Tziva! The first pasuk a little boy learns.']],
  chumash: [['ch:0', 'בְּרֵאשִׁית', 'Bereishis! The very first word of the Torah.'],
            ['ch:1', 'אוֹר', 'Ohr means light. On day one, Hashem made light!'],
            ['ch:2', 'רָקִיעַ', 'Rakia means the sky. That was day two!'],
            ['ch:3', 'יַבָּשָׁה', 'Yabasha means dry land. That was day three!']]};
const SIZE = 6.4;   // a shield's width, % of the picture's width
const PREF = ['בּ','מ','ל','ד','נ','ר','ש','ג'];   // a nekudah land shows it under a letter he knows well

/* ---- the objects, drawn in code (SVG), each as a nekudah of exactly its shape. viewBox 100 wide: the letter's width above it ---- */
const wood = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a4a"/><stop offset=".55" stop-color="#9a5e2a"/><stop offset="1" stop-color="#6a3a16"/></linearGradient>`;
const ball = (id, a, b, c) => `<radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const egg = (x, y, id) => `<ellipse cx="${x}" cy="${y+3}" rx="15" ry="5" fill="#0005"/><ellipse cx="${x}" cy="${y-12}" rx="14" ry="17.5" fill="url(#${id})" stroke="#8a6e48" stroke-width="1"/><ellipse cx="${x-5}" cy="${y-20}" rx="4" ry="6" fill="#fffc"/>`;
const stone = (x, y, id) => `<ellipse cx="${x}" cy="${y+3}" rx="16" ry="5" fill="#0006"/><ellipse cx="${x}" cy="${y-5}" rx="16" ry="11" fill="url(#${id})" stroke="#3a4048" stroke-width="1"/><ellipse cx="${x-5}" cy="${y-10}" rx="5" ry="2.5" fill="#fff8"/>`;
const pearl = (x, y, r, id) => `<circle cx="${x}" cy="${y+1}" r="${r}" fill="#0004"/><circle cx="${x}" cy="${y-1}" r="${r}" fill="url(#${id})"/><circle cx="${x-r*.35}" cy="${y-1-r*.4}" r="${r*.28}" fill="#fff"/>`;
function obj(k, u){   // u: an id prefix (gradients are document-wide)
  const W = `${u}w`, E = `${u}e`, S = `${u}s`, P = `${u}p`, M = `${u}m`;
  const defs = `<defs>${wood(W)}${ball(E, '#fffaf0', '#efe0c4', '#b89c74')}${ball(S, '#d7dde3', '#8f9aa6', '#4a525c')}${ball(P, '#ffffff', '#e6ecf4', '#9fb0c8')}${ball(M, '#f4f8ff', '#c9d6ea', '#7d8fb0')}</defs>`;
  const svg = (vb, body) => `<svg viewBox="${vb}" aria-hidden="true">${defs}${body}</svg>`;
  switch(k){
    case 'kometz': return svg('0 0 100 56', `<ellipse cx="50" cy="52" rx="26" ry="4" fill="#0005"/><rect x="45" y="14" width="10" height="38" rx="2" fill="url(#${W})"/><rect x="20" y="6" width="60" height="11" rx="3" fill="url(#${W})"/><rect x="20" y="6" width="60" height="3" rx="1.5" fill="#f2c48a88"/>`);
    case 'pasach': return svg('0 0 100 30', `<ellipse cx="50" cy="25" rx="40" ry="4" fill="#0005"/><rect x="12" y="8" width="76" height="13" rx="3" fill="url(#${W})"/><rect x="12" y="8" width="76" height="3" rx="1.5" fill="#f2c48a88"/><path d="M22 14h56" stroke="#5a3010" stroke-width="1" opacity=".5"/>`);
    case 'chirik': return svg('30 0 40 40', pearl(50, 20, 16, P));
    case 'segol': return svg('0 0 100 82', `<ellipse cx="50" cy="74" rx="44" ry="9" fill="#5a3a1a"/><path d="M8 72q42 16 84 0" stroke="#8a6a3a" stroke-width="3" fill="none"/>` + egg(29, 38, E) + egg(71, 38, E) + egg(50, 76, E));
    case 'tzeirei': return svg('0 0 100 46', egg(29, 40, E) + egg(71, 40, E));
    case 'kubutz': return svg('0 0 100 84', stone(20, 22, S) + stone(50, 48, S) + stone(80, 74, S));
    case 'sheva': return svg('32 0 36 76', stone(50, 30, S) + stone(50, 66, S));
    case 'chataf': return svg('0 0 100 76', `<rect x="2" y="38" width="58" height="13" rx="3" fill="url(#${W})"/><rect x="2" y="38" width="58" height="3" rx="1.5" fill="#f2c48a88"/>` + stone(82, 30, S) + stone(82, 66, S));
    case 'cholam': return svg('0 0 40 40', `<circle cx="20" cy="20" r="17" fill="url(#${M})"/><circle cx="14" cy="15" r="4" fill="#ffffffaa"/><circle cx="24" cy="25" r="3" fill="#9fb0cc66"/>`);
  }
  return '';
}

/* ---- what this room teaches today: only what he has met ---- */
const hebL = t => /[\u05D0-\u05EA]/.test(t);
function pieces(u, i, land){
  const Co = C(); if(!Co || u == null) return [];
  if(WORDS[land]) return WORDS[land].filter(w => { const k = Co.SEQ.findIndex(x => x.id === w[0]); return k >= 0 && k <= i; }).slice(-4).reverse().map(w => ({word: w[1], line: w[2]}));
  const K = Co.knownAfter(i), mine = Co.SEQ.filter(s => s.u === u).flatMap(s => s.n || []).filter(t => K.has(t));
  const letters = mine.filter(hebL), neks = mine.filter(t => OBJ.includes(t));
  const known = PREF.filter(l => K.has(l)), base = k => (known.length ? known[k % known.length] : 'בּ');   // a different letter he knows under each piece
  const on = (n, k) => n === 'chataf' ? (K.has('א') ? 'א' : 'ח') : base(k);   // a Chataf stands under a throat letter (Alef, Ches), as in a siddur
  const out = [];
  if(letters.length){   // a letter land: his newest letters, each with the Kometz table under it, and one printed with its real mark
    const nk = K.has('kometz') ? 'kometz' : null, ls = letters.slice(-2).reverse();
    ls.forEach(l => out.push({letter: l, nek: nk, sound: 1}));
    if(nk) out.push({print: ls[0] + MARK.kometz, letter: ls[0], nek: nk});
  } else {   // a nekudah land: each nekudah he has met under a letter he knows, then the newest one printed
    const ns = neks.slice(-3).reverse();
    ['chataf','sheva','kubutz','cholam','segol','tzeirei','chirik','pasach','kometz'].forEach(n => { if(ns.length < 3 && neks.length && K.has(n) && !ns.includes(n)) ns.push(n); });   // fewer than three new here: the ones he met before stand beside them (review)
    ns.forEach((n, k) => out.push({letter: on(n, k), nek: n}));
    if(ns.length){ const l = on(ns[0], ns.length); out.push({print: l + MARK[ns[0]], letter: l, nek: ns[0]}); }
  }
  return out.slice(0, 4);
}

/* ---- the layer: placed in the same picture box as room.js (the picture covers the screen) ---- */
let n = 0;
function mount(F, o){
  unmount(F);
  const key = o && o.land, list = pieces(o && o.u, o && o.i, key), spots = AT[key], art = o.art || '/pics/';
  if(!spots || !list.length || !F) return null;
  const P = PG(), say = o.say || (() => {}), tap = o.tap || ((el, fn) => el.addEventListener('click', fn)), snd = o.snd || (() => {});
  const box = document.createElement('div'); box.className = 'kkteach'; F.appendChild(box);
  const els = list.map((p, k) => {
    const g = document.createElement('div'); g.className = 'kkt' + (p.print ? ' print' : '') + (p.word ? ' word' : '') + (DARK.includes(key) ? ' dark' : ''); n++;
    const painted = SHIELDS.includes(key), sh = document.createElement('button'); sh.className = 'kkts' + (painted ? ' painted' : ''); sh.setAttribute('aria-label', p.word ? 'A word on a shield' : 'A letter on a shield');
    const txt = p.print || p.letter || p.word, len = [...txt.normalize('NFD')].filter(ch => /[\u05D0-\u05EA]/.test(ch)).length;
    sh.innerHTML = `<img src="${art}${painted ? 'kk-teach-shield-' + key : 'kk-icon-shield'}.webp" alt=""><b lang="he" dir="rtl"${p.word ? ` style="font-size:calc(var(--s,90px)*${Math.min(.5, 1.5/len).toFixed(2)})"` : ''}>${txt}</b>`;
    g.appendChild(sh);
    if(p.word){ tap(sh, () => { snd('tap'); g.classList.remove('hi'); void g.offsetWidth; g.classList.add('hi'); say(p.line, true); }); box.appendChild(g); return {g, at: spots[k % spots.length], word: 1}; }
    const nekLine = p.nek && P.neks[p.nek] && P.neks[p.nek].line, letLine = P.letters[p.letter] && P.letters[p.letter].line;
    tap(sh, () => { snd('tap'); g.classList.remove('hi'); void g.offsetWidth; g.classList.add('hi'); say(p.print ? (nekLine || letLine) : letLine, true); });
    if(!p.print && p.nek && OBJ.includes(p.nek)){
      const ob = document.createElement('button'); ob.className = 'kkto ' + p.nek + (PAINT[p.nek] ? ' painted' : ''); ob.setAttribute('aria-label', SHAPE[p.nek]);
      ob.innerHTML = PAINT[p.nek] ? `<img src="${art}kk-teach-${PAINT[p.nek]}.webp" alt="">` : obj(p.nek, 'kt' + n);
      g.appendChild(ob); tap(ob, () => { snd('tap'); ob.classList.remove('hi'); void ob.offsetWidth; ob.classList.add('hi'); say(SHAPE[p.nek]); });
    }
    const so = p.sound && SOUND[p.letter];
    if(so){   // beside the letter: a thing that starts with its sound
      const w = document.createElement('button'); w.className = 'kktw'; w.setAttribute('aria-label', so[1]); w.innerHTML = `<img src="${art}kk-teach-${so[0]}.webp" alt="">`;
      g.appendChild(w); const line = so[1] + '! It starts with ' + ((C() && C().NAME[p.letter]) || '') + '.';
      tap(w, () => { snd('tap'); w.classList.remove('hi'); void w.offsetWidth; w.classList.add('hi'); say(line, true); });
    }
    box.appendChild(g); return {g, at: spots[k % spots.length]};
  });
  // a phone sees only the picture's middle (the card fills it): there two pieces stand small in the top corners, above the card, clear of the guide and Start
  function place(){ const W = innerWidth, H = innerHeight, sc = Math.max(W/PW, H/PH), ox = (W - PW*sc)/2, oy = (H - PH*sc)/2, sz = SIZE/100*PW*sc;
    let phone = 0;
    els.forEach(({g, at, word}) => { let x = ox + at[0]/100*PW*sc, y = oy + at[1]/100*PH*sc, s = sz;
      const out = x - s*.6 < 0 || x + s*.6 > W;
      if(out){ if(phone >= 2){ g.hidden = true; return; } s = Math.min(Math.max(52, sz), W*.15); x = phone ? W - s*.7 : s*.7; y = (o.top || 128) + s*.5; phone++; g._dn = s*.9; } else g._dn = 0;
      if(word) s *= 1.35;
      g.hidden = false; g.classList.toggle('flip', x > W/2); g.style.left = x + 'px'; g.style.top = y + 'px'; g.style.setProperty('--s', s + 'px'); }); }
  // never under a button (the way out, the chest, the sound): a piece that touches one is hidden
  const clear = () => { const bs = [...F.querySelectorAll('.kkicon, .qx, .qchest, .qgo, .qmute, button')].filter(b => !box.contains(b)).map(b => b.getBoundingClientRect()).filter(r => r.width);
    els.forEach(({g}) => { if(g.hidden) return; const hit = q => bs.some(r => q.left < r.right && r.left < q.right && q.top < r.bottom && r.top < q.bottom);
      const cd = F.querySelector('.qcard'), cr = cd && cd.getBoundingClientRect(), bad = q => hit(q) || (cr && cr.width && q.left < cr.right + 12 && cr.left - 12 < q.right && q.top < cr.bottom + 12 && cr.top - 12 < q.bottom);   // a little air around the card
      for(let k = 0; bad(g.getBoundingClientRect()); k++){   // a corner piece (phone) under a lamp: a little lower, while it stays above the card
        if(!g._dn || k >= 3){ g.hidden = true; return; }
        g.style.top = (parseFloat(g.style.top) + g._dn) + 'px'; }
      g.querySelectorAll('.kktw').forEach(w => { const q = w.getBoundingClientRect(); w.hidden = q.left < 0 || q.right > innerWidth || hit(q); }); }); };
  const place2 = () => { place(); clear(); };
  place(); setTimeout(clear, 50); setTimeout(place2, 1200); addEventListener('resize', place2);   // again once the card has slid in
  box._off = () => removeEventListener('resize', place2);
  return box;
}
function unmount(F){ const b = F && F.querySelector('.kkteach'); if(b){ if(b._off) b._off(); b.remove(); } }
root.KriahTeach = {mount, unmount, pieces, obj, SHAPE, AT, WORDS, SOUND, PAINT};
})(typeof self !== 'undefined' ? self : this);
