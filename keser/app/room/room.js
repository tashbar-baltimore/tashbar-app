/* KESER GIRLS 3.0 · MY ROOM: her room and Gem Shop (decor.js, M. Heinemann 2026-12-02), crown and trophies (M. Heinemann 2026-12-01). Shows what the server says she earned (KGIRL.room() -> myRoom):
   her crown with a jewel for each level she reached, her jewel level and how close the next one is, days in a row, the badge wall and the trophy shelves.
   Nothing here decides an amount. The crown, the jewels and the trophies are drawn in code (no picture files). KROOM at the end is for the tests. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmt = function (n) { return Number(n || 0).toLocaleString('en-US'); };
  /* each jewel's colour: [light, main, dark] */
  /* M. Heinemann's pictures (art/pics/keser-jewel-*, keser-crown-*, keser-trophy-*; 2026-12-02: "the crowns and the gems ... should all be made
     through chat"). Each picture sits inside a small svg so the page's sizes and glows stay the same. */
  var JPIC = { pearl: '/pics/keser-jewel-pearl.webp', amethyst: '/pics/keser-jewel-amethyst.webp', sapphire: '/pics/keser-jewel-sapphire.webp',
    emerald: '/pics/keser-jewel-emerald.webp', ruby: '/pics/keser-jewel-ruby.webp', diamond: '/pics/keser-jewel-diamond.webp', topaz: '/pics/keser-jewel-topaz.webp',
    rose: '/pics/keser-jewel-rose.webp', aqua: '/pics/keser-jewel-aqua.webp', garnet: '/pics/keser-jewel-garnet.webp', citrine: '/pics/keser-jewel-citrine.webp',
    opal: '/pics/keser-jewel-opal.webp', crown: '/pics/keser-crown-empty.webp' };
  var CROWN = '/pics/keser-crown-empty.webp', CUSHION = '/pics/keser-crown-cushion.webp', TROPHY = '/pics/keser-trophy-gold.webp', LABTROPHY = '/pics/keser-trophy-book.webp';
  function gem(j, size) { return '<svg viewBox="0 0 64 64" width="' + (size || 64) + '" height="' + (size || 64) + '" aria-hidden="true"><image href="' + (JPIC[j] || JPIC.pearl) + '" x="2" y="2" width="60" height="60"/></svg>'; }
  function trophy(j, lab) {
    if (lab) return '<svg viewBox="0 0 120 140" aria-hidden="true"><image href="' + LABTROPHY + '" x="7" y="1" width="106" height="138"/></svg>';
    /* the gold cup, with the jewel of her level set in its round setting (measured on the picture: centre 50% across, 29% down, 23% wide) */
    var w = 120, h = 130, x = 0, y = 10, d = w * .2;
    return '<svg viewBox="0 0 120 140" aria-hidden="true"><image href="' + TROPHY + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>' +
      (j && j !== 'crown' ? '<image href="' + JPIC[j] + '" x="' + (x + w * .501 - d / 2) + '" y="' + (y + h * .29 - d / 2) + '" width="' + d + '" height="' + d + '"/>'
        : '<image href="' + CROWN + '" x="' + (x + w * .501 - 15) + '" y="' + (y + h * .29 - 10) + '" width="30" height="20"/>') + '</svg>'; }
  /* HER CROWN (M. Heinemann 2026-12-02: "the crown should get jewels based on the level that she is at like an amethyst for finishing the first
     level"): her crown on its velvet cushion. Each jewel level she reaches sets its jewel in one of the five settings (Amethyst, Sapphire, Emerald,
     Ruby, then Diamond at the top); at the Crown level it shines. Settings measured on the picture (crown drawn at x 40, y 10, 320 wide). */
  var POINTS = [[75.7, 124, 28], [128.9, 107, 33], [270.4, 107, 33], [324.2, 124, 28], [200.3, 98.3, 38]];   /* Amethyst, Sapphire, Emerald, Ruby, Diamond (the top) */
  function twinkle(x, y, r, d) { return '<path class="tw" style="animation-delay:' + d + 's" d="M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'z" fill="#fff"/>'; }
  function crown(metal, lvl) { var top = lvl >= 6;
    var h = '<svg class="crown' + (top ? ' shine' : '') + '" viewBox="0 0 400 370" role="img" aria-label="Her crown, with a jewel for each level she reached">' +
      (top ? '<g class="rays" opacity=".55">' + [0, 30, 60, 90, 120, 150].map(function (a) { return '<rect x="196" y="-60" width="8" height="380" fill="#F6E3B0" opacity=".35" transform="rotate(' + a + ' 200 140)"/>'; }).join('') + '</g>' : '') +
      '<image href="' + CUSHION + '" x="30" y="184" width="340" height="182"/><image href="' + CROWN + '" x="40" y="10" width="320" height="215.4"/>';
    ['amethyst', 'sapphire', 'emerald', 'ruby', 'diamond'].forEach(function (j, i) { var p = POINTS[i], s = p[2];
      h += lvl >= i + 1 ? '<image class="jw on" style="--i:' + i + '" href="' + JPIC[j] + '" x="' + (p[0] - s / 2) + '" y="' + (p[1] - s / 2) + '" width="' + s + '" height="' + s + '"/>' : '<circle class="jw" cx="' + p[0] + '" cy="' + p[1] + '" r="0"/>'; });
    if (top) h += twinkle(110, 40, 12, 0) + twinkle(300, 34, 10, .6) + twinkle(200, 8, 14, 1.1) + twinkle(52, 150, 9, 1.6) + twinkle(352, 150, 9, .3);
    else POINTS.forEach(function (p, i) { if (lvl >= i + 1) h += twinkle(p[0] + 14, p[1] - 14, 7, i * .5); });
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
    var cards = m.shop.filter(function (it) { return it.slot === TAB && (it.price > 0 || KDECOR.has(it.id)); })   /* a free card only when it has a picture (M. Heinemann 2026-12-02: "if there is no image take out the free one") */.map(function (it) { var have = !!own[it.id], up = m.placed[it.slot] === it.id, short = it.price - m.spend;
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
