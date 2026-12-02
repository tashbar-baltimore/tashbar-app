/* KESER GIRLS 3.0 · MY ROOM: her room and Gem Shop (decor.js, M. Heinemann 2026-12-02), crown and trophies (M. Heinemann 2026-12-01). Shows what the server says she earned (KGIRL.room() -> myRoom):
   her crown with a jewel for each level she reached, her jewel level and how close the next one is, days in a row, the badge wall and the trophy shelves.
   Nothing here decides an amount. The crown, the jewels and the trophies are drawn in code (no picture files). KROOM at the end is for the tests. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmt = function (n) { return Number(n || 0).toLocaleString('en-US'); };
  /* each jewel's colour: [light, main, dark] */
  var JEWEL = { pearl: ['#FFFFFF', '#EDE3D6', '#B9A894'], amethyst: ['#E6CCFF', '#9B59D0', '#4E1F7A'], sapphire: ['#C9D8FF', '#2E5BD8', '#152C78'],
    emerald: ['#C8F5DE', '#1E9E6A', '#0C4F33'], ruby: ['#FFC9D2', '#C8213F', '#650E1F'], diamond: ['#FFFFFF', '#CFEFFF', '#7FB3D0'], crown: ['#FFF4CC', '#E9C46A', '#9C7224'],
    topaz: ['#FFE5BF', '#E8A33C', '#8A5512'], rose: ['#FFD3E4', '#E86FA0', '#8E2C55'], aqua: ['#CFFAFA', '#3CC7C9', '#147172'], garnet: ['#F2B6C0', '#8E1B2E', '#4A0814'],
    citrine: ['#FFF6C4', '#F2D13C', '#9A7F0E'], opal: ['#F4FFFF', '#B8E3E9', '#6FA0B8'] };
  /* the metal of her crown, from the crown colour she has */
  var METAL = { gold: ['#FFF1C2', '#E9C46A', '#9C7224'], rose: ['#FFE0EA', '#E8A0B8', '#9A4F6A'], pearl: ['#FFFFFF', '#E8E0D4', '#A89A88'], sapphire: ['#DCE6FF', '#7E9BE6', '#344F9E'],
    emerald: ['#D9F7E8', '#5CC495', '#226E4C'], amethyst: ['#EEDDFF', '#B08AD8', '#5D2B88'], ruby: ['#FFD9DF', '#E06A7E', '#8A1F33'] };
  var uid = 0;
  function gem(j, size) { var c = JEWEL[j] || JEWEL.pearl, id = 'g' + (uid++);
    return '<svg viewBox="0 0 64 64" width="' + (size || 64) + '" height="' + (size || 64) + '" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".45" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs>' +
      '<path d="M18 6h28l14 18-28 36L4 24z" fill="url(#' + id + ')" stroke="' + c[2] + '" stroke-width="1.5"/>' +
      '<path d="M4 24h56M18 6l-6 18 20 36M46 6l6 18-20 36M18 6l14 18 14-18M12 24l20-18 20 18" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/>' +
      '<path d="M20 9l-4 12h10z" fill="rgba(255,255,255,.7)"/></svg>'; }
  function trophy(j, lab) { var c = JEWEL[j] || JEWEL.crown, g = JEWEL.crown, id = 't' + (uid++);
    return '<svg viewBox="0 0 120 140" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + g[2] + '"/><stop offset=".35" stop-color="' + g[0] + '"/><stop offset=".7" stop-color="' + g[1] + '"/><stop offset="1" stop-color="' + g[2] + '"/></linearGradient></defs>' +
      '<path d="M30 18c-18 0-22 8-20 18 2 12 14 22 26 24M90 18c18 0 22 8 20 18-2 12-14 22-26 24" fill="none" stroke="url(#' + id + ')" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M26 12h68v18c0 26-14 46-34 46S26 56 26 30z" fill="url(#' + id + ')" stroke="' + g[2] + '" stroke-width="2"/>' +
      '<path d="M52 76h16l4 24H48z" fill="url(#' + id + ')"/><rect x="34" y="100" width="52" height="12" rx="3" fill="url(#' + id + ')" stroke="' + g[2] + '" stroke-width="1.5"/>' +
      '<rect x="26" y="112" width="68" height="16" rx="4" fill="' + (lab ? '#4B2A85' : c[2]) + '" stroke="' + g[2] + '" stroke-width="2"/>' +
      '<g transform="translate(44 26) scale(.5)">' + (lab ? '<path d="M8 50V14l24 14 24-14v36z" fill="#4B2A85" stroke="#F6E3B0" stroke-width="3"/><path d="M8 14l24-10 24 10" fill="none" stroke="#F6E3B0" stroke-width="3"/>'
        : '<path d="M18 6h28l14 18-28 36L4 24z" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="2"/><path d="M4 24h56M18 6l14 18 14-18" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>') + '</g>' +
      '<path d="M34 18c2 18 6 30 14 40" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linecap="round"/></svg>'; }
  /* HER CROWN (M. Heinemann 2026-12-02: "make the crown look better ... the crown should get jewels based on the level that she is at like an
     amethyst for finishing the first level"): a jeweled crown on a velvet cushion. She starts with the pearl in the band; each jewel level she
     reaches sets its jewel in one of the five points (Amethyst, Sapphire, Emerald, Ruby, then Diamond at the top); at the Crown level it shines. */
  var POINTS = [[70, 154], [135, 134], [265, 134], [330, 154], [200, 124]];   /* Amethyst, Sapphire, Emerald, Ruby, Diamond (the top) */
  function facet(x, y, s, j, cls) { var c = JEWEL[j] || JEWEL.pearl, id = 'f' + (uid++);
    return '<g class="' + (cls || '') + '"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".5" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs>' +
      '<g transform="translate(' + x + ' ' + y + ') scale(' + (s / 32) + ')">' +
      '<path d="M-14-30h28l16 16v28l-16 16h-28l-16-16v-28z" fill="url(#' + id + ')" stroke="' + c[2] + '" stroke-width="2.5"/>' +
      '<path d="M-8-16h16l8 8v16l-8 8h-16l-8-8v-16z" fill="' + c[1] + '" stroke="rgba(255,255,255,.55)" stroke-width="1.6"/>' +
      '<path d="M-14-30l6 14M14-30l-6 14M30-14l-14 6M30 14l-14-6M14 30l-6-14M-14 30l6-14M-30 14l14-6M-30-14l14 6" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>' +
      '<path d="M-10-26h10l-6 9z" fill="rgba(255,255,255,.85)"/></g></g>'; }
  function socket(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s / 32) + ')"><path d="M-14-30h28l16 16v28l-16 16h-28l-16-16v-28z" fill="rgba(25,8,45,.82)" stroke="rgba(255,240,200,.35)" stroke-width="2.5"/></g>'; }
  function twinkle(x, y, r, d) { return '<path class="tw" style="animation-delay:' + d + 's" d="M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'z" fill="#fff"/>'; }
  function crown(metal, lvl) { var m = METAL[metal] || METAL.gold, g = 'c' + (uid++), sh = 'h' + (uid++), vel = 'v' + (uid++), cu = 'u' + (uid++), top = lvl >= 6;
    var h = '<svg class="crown' + (top ? ' shine' : '') + '" viewBox="0 0 400 320" role="img" aria-label="Her crown, with a jewel for each level she reached"><defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + m[0] + '"/><stop offset=".45" stop-color="' + m[1] + '"/><stop offset=".8" stop-color="' + m[2] + '"/><stop offset="1" stop-color="' + m[1] + '"/></linearGradient>' +
      '<linearGradient id="' + sh + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".3" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>' +
      '<radialGradient id="' + vel + '" cx=".5" cy=".75" r=".75"><stop offset="0" stop-color="#8E52C2"/><stop offset=".6" stop-color="#5D2B88"/><stop offset="1" stop-color="#2A1650"/></radialGradient>' +
      '<radialGradient id="' + cu + '" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#9B2C48"/><stop offset=".7" stop-color="#6E1428"/><stop offset="1" stop-color="#3E0814"/></radialGradient></defs>' +
      (top ? '<g class="rays" opacity=".55">' + [0, 30, 60, 90, 120, 150].map(function (a) { return '<rect x="196" y="-40" width="8" height="300" fill="#F6E3B0" opacity=".35" transform="rotate(' + a + ' 200 140)"/>'; }).join('') + '</g>' : '') +
      /* the velvet cushion with gold tassels */
      '<path d="M40 262 Q40 236 90 232 L310 232 Q360 236 360 262 Q360 292 310 296 L90 296 Q40 292 40 262z" fill="url(#' + cu + ')"/>' +
      '<path d="M60 250 Q200 236 340 250" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M44 266 l-10 22 M356 266 l10 22" stroke="#D4AA50" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="292" r="6" fill="#D4AA50"/><circle cx="366" cy="292" r="6" fill="#D4AA50"/>' +
      /* the velvet cap inside the crown */
      '<path d="M62 196 Q66 70 200 62 Q334 70 338 196z" fill="url(#' + vel + ')"/>' +
      /* the five points */
      '<path d="M40 200 L52 132 Q66 104 80 132 L104 172 L118 104 Q133 74 148 104 L170 164 L186 82 Q200 50 214 82 L230 164 L252 104 Q267 74 282 104 L296 172 L320 132 Q334 104 348 132 L360 200z" fill="url(#' + g + ')" stroke="' + m[2] + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M40 200 L52 132 Q66 104 80 132 L104 172 L118 104 Q133 74 148 104 L170 164 L186 82 Q200 50 214 82 L230 164 L252 104 Q267 74 282 104 L296 172 L320 132 Q334 104 348 132 L360 200z" fill="url(#' + sh + ')"/>' +
      /* ball finials */
      [[66, 104], [133, 74], [200, 50], [267, 74], [334, 104]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + (p[1] - 8) + '" r="8" fill="url(#' + g + ')" stroke="' + m[2] + '" stroke-width="2"/><circle cx="' + (p[0] - 2.5) + '" cy="' + (p[1] - 10.5) + '" r="2.5" fill="#fff" opacity=".8"/>'; }).join('') +
      /* the band, with rows of little pearls */
      '<rect x="30" y="192" width="340" height="50" rx="12" fill="url(#' + g + ')" stroke="' + m[2] + '" stroke-width="3"/><rect x="30" y="192" width="340" height="50" rx="12" fill="url(#' + sh + ')"/>';
    for (var x = 44; x <= 356; x += 13) h += '<circle cx="' + x + '" cy="199" r="3.2" fill="#FFF8EC" stroke="#B9A894" stroke-width=".8"/><circle cx="' + x + '" cy="235" r="3.2" fill="#FFF8EC" stroke="#B9A894" stroke-width=".8"/>';
    /* engraved scrolls on the band, and the pearl she starts with in the middle */
    h += '<path d="M80 217 q14 -12 28 0 t28 0 M264 217 q14 -12 28 0 t28 0" fill="none" stroke="' + m[2] + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<ellipse cx="200" cy="217" rx="20" ry="15" fill="' + m[2] + '"/><ellipse cx="200" cy="217" rx="16" ry="12" fill="#FFF8EC"/><ellipse cx="195" cy="212" rx="5" ry="3.5" fill="#fff"/>' +
      '<circle cx="150" cy="217" r="7" fill="' + m[2] + '"/><circle cx="150" cy="217" r="5" fill="#FFF8EC"/><circle cx="250" cy="217" r="7" fill="' + m[2] + '"/><circle cx="250" cy="217" r="5" fill="#FFF8EC"/>';
    /* a jewel for each level she reached */
    ['amethyst', 'sapphire', 'emerald', 'ruby', 'diamond'].forEach(function (j, i) { var p = POINTS[i], s = i === 4 ? 21 : i === 0 || i === 3 ? 17 : 19;
      h += lvl >= i + 1 ? facet(p[0], p[1], s, j, 'jw on') : socket(p[0], p[1], s - 2) + '<circle class="jw" cx="' + p[0] + '" cy="' + p[1] + '" r="0"/>'; });
    if (top) h += twinkle(120, 70, 12, 0) + twinkle(300, 60, 10, .6) + twinkle(200, 20, 14, 1.1) + twinkle(52, 170, 9, 1.6) + twinkle(352, 168, 9, .3);
    else POINTS.forEach(function (p, i) { if (lvl >= i + 1) h += twinkle(p[0] + 15, p[1] - 15, 7, i * .5); });
    return h + '</svg>'; }
  function bar(have, need) { return '<div class="bar" aria-hidden="true"><i style="width:' + Math.max(3, Math.min(100, Math.round(100 * have / Math.max(1, need)))) + '%"></i></div>'; }

  function draw(r) {
    var on = r.badges.filter(function (b) { return b.earned; }).length, tr = r.trophies.filter(function (t) { return t.earned; }).length, L = r.level, nx = L.next;
    var span = nx ? nx.at - L.at : 1, got = nx ? r.gems - L.at : 1;
    var hero = '<div class="hero"><div class="panel crownbox">' + crown(r.crown, L.i) +
      '<p class="count">' + (L.i >= 6 ? (r.first ? esc(r.first) + ', you' : 'You') + ' reached the <b>Crown</b> level. Your crown shines!' : (r.first ? esc(r.first) + ', your crown has ' : 'Your crown has ') + '<b>' + Math.min(L.i, 5) + '</b> of 5 jewels. ' + (nx ? 'Reach <b>' + esc(nx.name) + '</b> to add ' + (L.i === 5 ? 'the crown\'s shine' : 'the next jewel') + '!' : '')) + '</p></div>' +
      '<div class="panel lvl"><div class="lvlhead">' + gem(L.id, 74) + '<div class="t"><small>My level</small><b>' + esc(L.name) + '</b></div></div>' +
      '<div><p class="tonext" style="margin:0 0 6px">' + fmt(r.gems) + ' gems</p>' + bar(got, span) + '<p class="tonext">' + (nx ? fmt(nx.at - r.gems) + ' more gems to <b>' + esc(nx.name) + '</b>' : 'You reached the top level!') + '</p></div>' +
      '<div class="ladder" aria-label="The jewel levels">' + r.levels.map(function (l, i) { return '<span class="st' + (i <= L.i ? ' on' : '') + (i === L.i ? ' now' : '') + '">' + gem(l.id, 30) + esc(l.name) + '</span>'; }).join('') + '</div>' +
      '<div class="stats"><div class="stat"><b>' + r.streak.now + '</b><span>' + (r.streak.now === 1 ? 'day' : 'days') + ' in a row (best ' + r.streak.best + ')</span></div>' +
      '<div class="stat"><b>' + fmt(r.lessons) + '</b><span>lessons finished</span></div>' +
      '<div class="stat"><b>' + fmt(r.rights) + '</b><span>right answers</span></div>' +
      '<div class="stat"><b>' + tr + '</b><span>' + (tr === 1 ? 'trophy' : 'trophies') + '</span></div></div></div></div>';
    var badges = '<section class="panel"><div class="head"><h2 class="k-foil">My badges</h2><span class="pill">' + on + ' of ' + r.badges.length + '</span></div>' +
      '<p class="sub">Every badge gives you extra gems. Collect them all!</p><div class="badges" id="badges">' + r.badges.map(function (b) {
        return '<div class="badge' + (b.earned ? ' on' : '') + '" data-b="' + esc(b.id) + '">' + gem(b.jewel, 52) + '<div class="w"><b>' + esc(b.name) + '</b><small>' + esc(b.what) + '</small>' +
          (b.earned ? '<span class="got">✓ Earned · +' + b.gems + ' gems</span>' : bar(b.have, b.need) + '<small>' + fmt(b.have) + ' of ' + fmt(b.need) + '</small>') + '</div></div>'; }).join('') + '</div></section>';
    var shelf = '<section class="panel"><div class="head"><h2 class="k-foil">My trophies</h2><span class="pill">' + tr + ' of ' + r.trophies.length + '</span></div>' +
      '<p class="sub">Reach a new jewel level, or finish a whole lab, to win a trophy.</p><div class="cabinet"><div class="shelf" id="shelf">' + r.trophies.map(function (t) {
        return '<div class="trophy' + (t.earned ? ' on' : '') + '" data-t="' + esc(t.id) + '">' + trophy(t.jewel, t.kind === 'lab') + (t.earned ? '' : '<span class="lock" aria-hidden="true">🔒</span>') +
          '<div class="plank" aria-hidden="true"></div><div class="plate"><b>' + esc(t.name) + '</b><small>' + (t.earned ? esc(t.what) : esc(t.what) + ' · ' + fmt(t.have) + ' of ' + fmt(t.need)) + '</small></div></div>'; }).join('') + '</div></div></section>';
    R = r;
    $('room').innerHTML = (r.room ? mine(r) + shop(r) : '') + hero + shelf + badges; fill();
  }
  /* HER ROOM AND HER GEM SHOP (M. Heinemann 2026-12-02: "a room she decorates but with the crown that adds gems as she levels up. can it be like a
     store that she can buy things with the gems as she gets them but still keeps the calculation for when she hits 1000 gems she gets a house
     point ... still have some trophies in her room but have a place where she can buy things with her gems"). The server sets every price and
     checks every buy (buyItem / placeItem in server/keser.js); spending never lowers her level or her house's points. */
  var R = null, TAB = 'wall', ASK = null;
  var SLOTNAME = { wall: 'Walls', window: 'Windows', bed: 'Beds', rug: 'Rugs', desk: 'Desks', chair: 'Chairs', lamp: 'Lights', shelf: 'Shelves', plant: 'Plants', frame: 'Pictures', extra: 'Windowsill' };
  function spendChip(n) { return '<span class="spend" id="spendN">' + gem('amethyst', 22) + '<b>' + fmt(n) + '</b> gems to spend</span>'; }
  function mine(r) { var m = r.room;
    return '<section class="panel myroom" id="myroom"><div class="head"><h2 class="k-foil">' + (r.first ? esc(r.first) + '\'s room' : 'My room') + '</h2>' + spendChip(m.spend) + '</div>' +
      '<p class="sub">Earn gems as you learn. Spend them in the Gem Shop to make your room yours! Your crown gets a new jewel at every level.</p>' +
      '<div class="scenebox">' + KDECOR.scene(m.placed, crown(r.crown, r.level.i), 'Her room, with what she chose') + '</div>' +
      '<p class="keep">Spending gems never takes away your level or your house points. Every 1,000 gems you earn is still a point for your house!</p></section>'; }
  function shop(r) { var m = r.room, own = {}; m.owned.forEach(function (id) { own[id] = 1; });
    var tabs = m.slots.map(function (sl) { return '<button class="tab" role="tab" data-tab="' + sl + '" aria-selected="' + (sl === TAB) + '">' + esc(SLOTNAME[sl] || sl) + '</button>'; }).join('');
    var cards = m.shop.filter(function (it) { return it.slot === TAB; }).map(function (it) { var have = !!own[it.id], up = m.placed[it.slot] === it.id, short = it.price - m.spend;
      var act = up ? '<span class="inroom">✓ In my room</span>' : have ? '<button class="k-btn sm" data-use="' + it.id + '">' + (it.price ? 'Put it up' : 'Use this') + '</button>'
        : short > 0 ? '<span class="need">' + fmt(short) + ' more gems</span>' : '<button class="k-btn sm buy" data-buy="' + it.id + '">Buy</button>';
      return '<div class="item' + (up ? ' up' : '') + (have ? ' have' : '') + '" data-item="' + it.id + '"><div class="pic">' + KDECOR.icon(it) + '</div><b>' + esc(it.name) + '</b>' +
        '<span class="price">' + (it.price ? gem('amethyst', 16) + fmt(it.price) : 'Free') + (have && it.price ? ' · yours' : '') + '</span>' + act + '</div>'; }).join('');
    return '<section class="panel" id="shop"><div class="head"><h2 class="k-foil">Gem Shop</h2>' + spendChip(m.spend) + '</div>' +
      '<p class="sub">Pick a spot in your room, then buy something for it. You can switch back to anything you own, free.</p>' +
      '<div class="tabs" role="tablist" aria-label="Spots in my room">' + tabs + '</div><div class="items" id="items">' + cards + '</div></section>'; }
  function redrawRoom() { var a = $('myroom'), b = $('shop'), t = document.createElement('div');
    t.innerHTML = mine(R) + shop(R); a.replaceWith(t.children[0]); b.replaceWith(t.children[0]); }
  function toast(t) { var e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('on'); }, 3200); }
  function ask(it) { ASK = it; var m = R.room, p = Object.assign({}, m.placed); p[it.slot] = it.id;
    $('askPic').innerHTML = KDECOR.scene(p, crown(R.crown, R.level.i), 'Her room with the ' + it.name);
    $('askT').textContent = 'Buy the ' + it.name + '?'; $('askS').innerHTML = 'It costs <b>' + fmt(it.price) + '</b> gems. You will have <b>' + fmt(m.spend - it.price) + '</b> left to spend.';
    $('ask').hidden = false; $('askYes').focus(); }
  function close() { $('ask').hidden = true; ASK = null; }
  function busy(on) { document.body.classList.toggle('busy', on); }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-tab],[data-buy],[data-use],#askYes,#askNo,#ask'); if (!b || !R) return;
    if (b.dataset.tab) { TAB = b.dataset.tab; var t = document.createElement('div'); t.innerHTML = shop(R); $('shop').replaceWith(t.children[0]); var tb = document.querySelector('[data-tab="' + TAB + '"]'); if (tb) tb.focus(); return; }
    if (b.dataset.buy) { var it = R.room.shop.find(function (x) { return x.id === b.dataset.buy; }); if (it) ask(it); return; }
    if (b.id === 'askNo' || (b.id === 'ask' && e.target === b)) return close();
    if (b.id === 'askYes' && ASK) { var buy = ASK; busy(true);
      return window.KGIRL.buy(buy.id).then(function (room) { R.room = room; close(); redrawRoom(); toast('Your ' + buy.name.toLowerCase() + ' is in your room!'); $('myroom').scrollIntoView({ behavior: 'smooth', block: 'start' }); $('myroom').classList.add('wow'); },
        function (er) { close(); toast(er.message || 'Something went wrong. Try again.'); }).then(function () { busy(false); }); }
    if (b.dataset.use) { var u = R.room.shop.find(function (x) { return x.id === b.dataset.use; }); busy(true);
      return window.KGIRL.place(b.dataset.use).then(function (room) { R.room = room; redrawRoom(); toast(u ? 'Done! Look at your room.' : 'Done!'); }, function (er) { toast(er.message || 'Something went wrong. Try again.'); }).then(function () { busy(false); }); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('ask').hidden) close(); });
  /* the last shelf row runs the whole width of the cabinet */
  function fill() { var sh = $('shelf'); if (!sh) return; sh.querySelectorAll('.empty').forEach(function (e) { e.remove(); });
    var cols = getComputedStyle(sh).gridTemplateColumns.split(' ').length, n = sh.children.length, k = (cols - n % cols) % cols;
    for (var i = 0; i < k; i++) { var e = document.createElement('div'); e.className = 'trophy empty'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<div class="gap"></div><div class="plank"></div>'; sh.appendChild(e); } }
  addEventListener('resize', fill);
  function load() { var K = window.KGIRL;
    if (!K || !K.on) { $('room').innerHTML = '<div class="panel msg"><p>Sign in to see your room, your crown and your trophies.</p><a class="k-btn" href="../signin.html">Sign in</a></div>'; return Promise.resolve(); }
    return K.room().then(draw, function (e) { $('room').innerHTML = '<p class="panel msg">' + esc(e.message || 'Something went wrong. Try again.') + '</p>'; }); }
  load();
  window.KROOM = { load: load, draw: draw, tab: function (t) { TAB = t; } };
})();
