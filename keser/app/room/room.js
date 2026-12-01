/* KESER GIRLS 3.0 · HER CROWN & TROPHY ROOM (M. Heinemann 2026-12-01). Shows what the server says she earned (KGIRL.room() -> myRoom):
   her crown with a jewel for each badge, her jewel level and how close the next one is, days in a row, the badge wall and the trophy shelves.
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
  /* her crown: five points and a band, twelve settings; each badge she earned sets its jewel, filling from the top point outward, then the band */
  var SETS = [[200, 18], [130, 34], [270, 34], [60, 60], [340, 60], [200, 197], [158, 197], [242, 197], [116, 197], [284, 197], [74, 197], [326, 197]];
  function crown(metal, badges) { var m = METAL[metal] || METAL.gold, id = 'c' + (uid++);
    var h = '<svg class="crown" viewBox="0 0 400 250" role="img" aria-label="Her crown, with a jewel for each badge"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + m[0] + '"/><stop offset=".5" stop-color="' + m[1] + '"/><stop offset="1" stop-color="' + m[2] + '"/></linearGradient></defs>' +
      '<path d="M40 176 L60 70 L110 140 L130 44 L170 128 L200 26 L230 128 L270 44 L290 140 L340 70 L360 176 Z" fill="url(#' + id + ')" stroke="' + m[2] + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="34" y="172" width="332" height="50" rx="12" fill="url(#' + id + ')" stroke="' + m[2] + '" stroke-width="3"/>' +
      '<path d="M44 182h312M44 212h312" stroke="rgba(255,255,255,.55)" stroke-width="2"/>';
    var earned = badges.filter(function (b) { return b.earned; });
    SETS.forEach(function (p, i) { var b = earned[i], on = !!b, r = i < 5 ? 17 : 15;
      h += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r + 4) + '" fill="' + m[2] + '" opacity=".85"/>';
      if (on) { var c = JEWEL[b.jewel] || JEWEL.pearl, gid = 'j' + (uid++);
        h += '<defs><radialGradient id="' + gid + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".5" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient></defs>' +
          '<g class="jw on" style="--i:' + i + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="url(#' + gid + ')" stroke="' + c[2] + '" stroke-width="2"/><circle cx="' + (p[0] - r / 3) + '" cy="' + (p[1] - r / 3) + '" r="' + (r / 4) + '" fill="#fff" opacity=".85"/><title>' + esc(b.name) + '</title></g>'; }
      else h += '<circle class="jw" cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="rgba(20,6,40,.75)" stroke="rgba(255,255,255,.25)" stroke-width="1.5"/>'; });
    return h + '</svg>'; }
  function bar(have, need) { return '<div class="bar" aria-hidden="true"><i style="width:' + Math.max(3, Math.min(100, Math.round(100 * have / Math.max(1, need)))) + '%"></i></div>'; }

  function draw(r) {
    var on = r.badges.filter(function (b) { return b.earned; }).length, tr = r.trophies.filter(function (t) { return t.earned; }).length, L = r.level, nx = L.next;
    var span = nx ? nx.at - L.at : 1, got = nx ? r.gems - L.at : 1;
    var hero = '<div class="hero"><div class="panel crownbox">' + crown(r.crown, r.badges) +
      '<p class="count">' + (r.first ? esc(r.first) + ', your crown has ' : 'Your crown has ') + '<b>' + on + '</b> of ' + r.badges.length + ' jewels.' + (on < r.badges.length ? ' Earn badges to add more!' : ' It is complete!') + '</p></div>' +
      '<div class="panel lvl"><div class="lvlhead">' + gem(L.id, 74) + '<div class="t"><small>My level</small><b>' + esc(L.name) + '</b></div></div>' +
      '<div><p class="tonext" style="margin:0 0 6px">' + fmt(r.gems) + ' gems</p>' + bar(got, span) + '<p class="tonext">' + (nx ? fmt(nx.at - r.gems) + ' more gems to <b>' + esc(nx.name) + '</b>' : 'You reached the top level!') + '</p></div>' +
      '<div class="ladder" aria-label="The jewel levels">' + r.levels.map(function (l, i) { return '<span class="st' + (i <= L.i ? ' on' : '') + (i === L.i ? ' now' : '') + '">' + gem(l.id, 30) + esc(l.name) + '</span>'; }).join('') + '</div>' +
      '<div class="stats"><div class="stat"><b>' + r.streak.now + '</b><span>' + (r.streak.now === 1 ? 'day' : 'days') + ' in a row (best ' + r.streak.best + ')</span></div>' +
      '<div class="stat"><b>' + fmt(r.lessons) + '</b><span>lessons finished</span></div>' +
      '<div class="stat"><b>' + fmt(r.rights) + '</b><span>right answers</span></div>' +
      '<div class="stat"><b>' + tr + '</b><span>' + (tr === 1 ? 'trophy' : 'trophies') + '</span></div></div></div></div>';
    var badges = '<section class="panel"><div class="head"><h2 class="k-foil">My badges</h2><span class="pill">' + on + ' of ' + r.badges.length + '</span></div>' +
      '<p class="sub">Each badge sets a jewel in your crown and gives you extra gems.</p><div class="badges" id="badges">' + r.badges.map(function (b) {
        return '<div class="badge' + (b.earned ? ' on' : '') + '" data-b="' + esc(b.id) + '">' + gem(b.jewel, 52) + '<div class="w"><b>' + esc(b.name) + '</b><small>' + esc(b.what) + '</small>' +
          (b.earned ? '<span class="got">✓ In your crown · +' + b.gems + ' gems</span>' : bar(b.have, b.need) + '<small>' + fmt(b.have) + ' of ' + fmt(b.need) + '</small>') + '</div></div>'; }).join('') + '</div></section>';
    var shelf = '<section class="panel"><div class="head"><h2 class="k-foil">My trophies</h2><span class="pill">' + tr + ' of ' + r.trophies.length + '</span></div>' +
      '<p class="sub">Reach a new jewel level, or finish a whole lab, to win a trophy.</p><div class="shelf" id="shelf">' + r.trophies.map(function (t) {
        return '<div class="trophy' + (t.earned ? ' on' : '') + '" data-t="' + esc(t.id) + '">' + trophy(t.jewel, t.kind === 'lab') + '<b>' + esc(t.name) + '</b><small>' + (t.earned ? esc(t.what) : esc(t.what) + '<br>' + fmt(t.have) + ' of ' + fmt(t.need)) + '</small></div>'; }).join('') + '</div></section>';
    $('room').innerHTML = hero + badges + shelf;
  }
  function load() { var K = window.KGIRL;
    if (!K || !K.on) { $('room').innerHTML = '<div class="panel msg"><p>Sign in to see your crown, badges and trophies.</p><a class="k-btn" href="../signin.html">Sign in</a></div>'; return Promise.resolve(); }
    return K.room().then(draw, function (e) { $('room').innerHTML = '<p class="panel msg">' + esc(e.message || 'Something went wrong. Try again.') + '</p>'; }); }
  load();
  window.KROOM = { load: load, draw: draw };
})();
