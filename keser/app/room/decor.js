/* KESER GIRLS 3.0 · HER ROOM, DRAWN IN CODE (M. Heinemann 2026-12-02: "a room she decorates but with the crown that adds gems as she levels up.
   can it be like a store that she can buy things with the gems as she gets them"). One picture of her room, 800 x 450: the wall, a window, a
   picture, her crown on its bracket, a shelf, a light, the floor, a rug, her bed, a chair, a desk, a plant and something on the windowsill.
   Each spot shows the thing she put up there (placed, from the server). No picture files, no text inside the picture, nothing with a face
   except a teddy bear. KDECOR.scene(placed, crownSvg) draws the room; KDECOR.icon(id) draws one thing alone, for its shop card. */
(function () {
  var n = 0;
  function rnd(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function lg(id, x2, y2, stops) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') + '</linearGradient>'; }
  function rg(id, stops, cx, cy, r) { return '<radialGradient id="' + id + '" cx="' + (cx || .5) + '" cy="' + (cy || .5) + '" r="' + (r || .5) + '">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') + '</radialGradient>'; }

  /* ---------- the wall (0..312) ---------- */
  var WALL = {
    'wall-lilac': function (u) { return '<defs>' + lg(u + 'w', 0, 1, [[0, '#E4D3F4'], [1, '#CBB2E6']]) + '</defs><rect width="800" height="312" fill="url(#' + u + 'w)"/>'; },
    'wall-rose': function (u) { return '<defs><pattern id="' + u + 'p" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#F8DCE6"/><circle cx="10" cy="10" r="5" fill="#EE9DBA"/><circle cx="30" cy="30" r="5" fill="#EE9DBA"/><circle cx="9" cy="9" r="1.6" fill="#fff" opacity=".7"/><circle cx="29" cy="29" r="1.6" fill="#fff" opacity=".7"/></pattern></defs><rect width="800" height="312" fill="url(#' + u + 'p)"/>'; },
    'wall-mint': function (u) { return '<defs><pattern id="' + u + 'p" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#DDF4EA"/><rect width="20" height="44" fill="#B4E4CF"/><rect x="20" width="2" height="44" fill="#fff" opacity=".7"/></pattern></defs><rect width="800" height="312" fill="url(#' + u + 'p)"/>'; },
    'wall-sky': function (u) { var r = rnd(7), h = '<defs>' + lg(u + 'w', 0, 1, [[0, '#18224F'], [1, '#3D4F9C']]) + '</defs><rect width="800" height="312" fill="url(#' + u + 'w)"/>';
      for (var i = 0; i < 60; i++) { var x = r() * 800, y = r() * 300, s = 1 + r() * 2.2; h += i % 6 ? '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (s / 2).toFixed(2) + '" fill="#FFF8DC" opacity="' + (.5 + r() * .5).toFixed(2) + '"/>' : '<path d="M' + x.toFixed(1) + ' ' + (y - s * 3).toFixed(1) + 'L' + (x + s).toFixed(1) + ' ' + (y - s).toFixed(1) + 'L' + (x + s * 3).toFixed(1) + ' ' + y.toFixed(1) + 'L' + (x + s).toFixed(1) + ' ' + (y + s).toFixed(1) + 'L' + x.toFixed(1) + ' ' + (y + s * 3).toFixed(1) + 'L' + (x - s).toFixed(1) + ' ' + (y + s).toFixed(1) + 'L' + (x - s * 3).toFixed(1) + ' ' + y.toFixed(1) + 'L' + (x - s).toFixed(1) + ' ' + (y - s).toFixed(1) + 'z" fill="#FFE9A8"/>'; }
      return h + '<circle cx="90" cy="70" r="26" fill="#FFF4C8"/><circle cx="102" cy="62" r="24" fill="#22306A"/>'; },
    'wall-gold': function (u) { return '<defs><pattern id="' + u + 'p" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#F5E6BD"/><path d="M28 4L52 28 28 52 4 28z" fill="none" stroke="#D8B661" stroke-width="2"/><circle cx="28" cy="28" r="6" fill="#E4C677"/><circle cx="0" cy="0" r="4" fill="#E4C677"/><circle cx="56" cy="0" r="4" fill="#E4C677"/><circle cx="0" cy="56" r="4" fill="#E4C677"/><circle cx="56" cy="56" r="4" fill="#E4C677"/></pattern></defs><rect width="800" height="312" fill="url(#' + u + 'p)"/><rect y="250" width="800" height="62" fill="#E9D293" opacity=".7"/><rect y="248" width="800" height="5" fill="#C9A24A"/>'; }
  };
  function floor(u) { var h = '<defs>' + lg(u + 'f', 0, 1, [[0, '#B98652'], [1, '#8C5E33']]) + '</defs><rect y="312" width="800" height="138" fill="url(#' + u + 'f)"/>';
    [330, 352, 378, 408, 442].forEach(function (y, i) { h += '<path d="M0 ' + y + 'H800" stroke="#6E4524" stroke-width="1.4" opacity=".55"/>'; for (var x = (i % 2) * 70 + 40; x < 800; x += 150) h += '<path d="M' + x + ' ' + (y - ([18, 22, 26, 30, 34][i])) + 'V' + y + '" stroke="#6E4524" stroke-width="1.2" opacity=".4"/>'; });
    return h + '<rect y="304" width="800" height="12" fill="#FFF6EA"/><rect y="315" width="800" height="3" fill="#000" opacity=".12"/>'; }

  /* ---------- the window (570..730 x 50..215), its curtains and the sill ---------- */
  function windowFrame(u) { return '<defs>' + lg(u + 'g', 0, 1, [[0, '#9ED3F5'], [.7, '#D8F0FF'], [1, '#F4FBFF']]) + '</defs>' +
    '<rect x="566" y="46" width="168" height="174" rx="6" fill="#FFF8F0" stroke="#D9CBBB" stroke-width="2"/><rect x="578" y="58" width="144" height="152" fill="url(#' + u + 'g)"/>' +
    '<path d="M578 186 Q620 160 660 176 T722 166 V210 H578z" fill="#8CCB7E"/><path d="M578 198 Q640 182 722 196 V210 H578z" fill="#6DB062"/><circle cx="690" cy="88" r="14" fill="#FFE9A0" opacity=".9"/>' +
    '<rect x="647" y="58" width="6" height="152" fill="#FFF8F0"/><rect x="578" y="131" width="144" height="6" fill="#FFF8F0"/>' +
    '<rect x="556" y="210" width="188" height="12" rx="3" fill="#FFFDF8" stroke="#D9CBBB" stroke-width="1.5"/><rect x="560" y="222" width="180" height="5" fill="#000" opacity=".1"/>'; }
  var WINDOW = {
    'window-plain': function () { return '<rect x="574" y="52" width="152" height="16" rx="3" fill="#F2EBE2" stroke="#D9CBBB"/>'; },
    'window-lace': function (u) { var s = '<defs><pattern id="' + u + 'l" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.5" fill="#fff"/></pattern></defs><rect x="548" y="38" width="204" height="5" rx="2.5" fill="#C9A24A"/>';
      [[556, 604], [744, 696]].forEach(function (p) { var a = p[0], b = p[1], d = 'M' + a + ' 42 L' + b + ' 42 Q' + (b + (b > a ? 8 : -8)) + ' 130 ' + b + ' 214 L' + a + ' 214z';
        s += '<path d="' + d + '" fill="#FFFFFF" opacity=".55"/><path d="' + d + '" fill="url(#' + u + 'l)" opacity=".8"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="2"/>'; });
      for (var x = 556; x < 744; x += 16) s += '<path d="M' + x + ' 42 h16 v14 q-8 10 -16 0z" fill="#fff" opacity=".85"/>';
      return s; },
    'window-velvet': function (u) { var s = '<defs>' + lg(u + 'v', 1, 0, [[0, '#4E1037'], [.35, '#8E2557'], [.6, '#6A1844'], [1, '#3E0B2B']]) + '</defs><rect x="544" y="36" width="212" height="6" rx="3" fill="#C9A24A"/><circle cx="544" cy="39" r="6" fill="#E4C677"/><circle cx="756" cy="39" r="6" fill="#E4C677"/>';
      s += '<path d="M548 42 H600 Q590 120 604 160 Q596 200 610 226 H548z" fill="url(#' + u + 'v)"/><path d="M752 42 H700 Q710 120 696 160 Q704 200 690 226 H752z" fill="url(#' + u + 'v)"/>';
      s += '<rect x="586" y="150" width="22" height="7" rx="3" fill="#E4C677"/><rect x="692" y="150" width="22" height="7" rx="3" fill="#E4C677"/><path d="M548 42 H752 V62 Q726 76 700 62 Q676 76 650 62 Q624 76 600 62 Q574 76 548 62z" fill="url(#' + u + 'v)"/>';
      for (var x = 574; x < 740; x += 26) s += '<path d="M' + x + ' 68 v8" stroke="#E4C677" stroke-width="2"/><circle cx="' + x + '" cy="78" r="3" fill="#E4C677"/>';
      return s; }
  };

  /* ---------- a picture on the wall (120..240 x 70..150) ---------- */
  function frameBox(inner) { return '<rect x="116" y="66" width="128" height="88" rx="4" fill="#C9A24A" stroke="#8E6A22" stroke-width="2"/><rect x="124" y="74" width="112" height="72" fill="#FFF8EC"/>' + inner + '<rect x="124" y="74" width="112" height="72" fill="none" stroke="#8E6A22" stroke-width="1.5"/>'; }
  var FRAME = {
    'frame-none': function () { return ''; },
    'frame-hills': function () { return frameBox('<rect x="124" y="74" width="112" height="72" fill="#BFE6FF"/><circle cx="210" cy="92" r="9" fill="#FFE07A"/><path d="M124 130 Q150 100 178 124 Q200 106 236 122 V146 H124z" fill="#7CC36E"/><path d="M124 138 Q170 122 236 140 V146 H124z" fill="#4E9E4C"/>'); },
    'frame-flowers': function () { return frameBox('<rect x="124" y="74" width="112" height="72" fill="#FDF0F4"/><path d="M168 144 h24 l-4 -22 h-16z" fill="#7FB3D0"/><path d="M180 122 V96 M174 124 Q166 106 160 98 M186 124 Q196 108 200 100" stroke="#4E9E4C" stroke-width="2.5" fill="none"/>' +
      [[180, 92, '#E86FA0'], [158, 95, '#F2D13C'], [202, 97, '#B08AD8']].map(function (f) { return [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="' + f[0] + '" cy="' + (f[1] - 6) + '" rx="4" ry="6" fill="' + f[2] + '" transform="rotate(' + a + ' ' + f[0] + ' ' + f[1] + ')"/>'; }).join('') + '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="3" fill="#FFE07A"/>'; }).join('')); },
    'frame-sea': function () { return frameBox('<rect x="124" y="74" width="112" height="44" fill="#CDEBFF"/><rect x="124" y="116" width="112" height="30" fill="#3C8FD0"/><path d="M124 124 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 M124 134 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke="#BFE3FF" stroke-width="2" fill="none"/><path d="M172 114 h28 l-5 7 h-18z" fill="#8A5A2C"/><path d="M186 113 V86 l14 24z" fill="#fff"/><circle cx="140" cy="88" r="7" fill="#FFE07A"/>'); }
  };

  /* ---------- a shelf on the wall (320..480, plank at 222) ---------- */
  function plank() { return '<rect x="318" y="222" width="164" height="9" rx="2" fill="#9A6A30"/><rect x="318" y="222" width="164" height="2" fill="#F6E3B0" opacity=".6"/><path d="M336 231 v16 l14 -16z M464 231 v16 l-14 -16z" fill="#7A4E20"/>'; }
  var SHELF = {
    'shelf-none': function () { return ''; },
    'shelf-books': function () { var c = ['#2E3A7A', '#7A1F2E', '#1E5E46', '#2E3A7A', '#5D2B88', '#7A1F2E', '#C9A24A', '#2E3A7A', '#1E5E46', '#7A1F2E', '#5D2B88'], x = 328, s = '';
      c.forEach(function (col, i) { var w = 9 + (i * 7) % 5, h = 40 + (i * 13) % 14; s += '<rect x="' + x + '" y="' + (222 - h) + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + col + '"/><rect x="' + x + '" y="' + (222 - h + 6) + '" width="' + w + '" height="2" fill="#E4C677"/><rect x="' + x + '" y="' + (222 - 10) + '" width="' + w + '" height="2" fill="#E4C677"/>'; x += w + 1.5; });
      return s + '<path d="M' + (x + 4) + ' 222 l20 -38 l6 3 l-16 35z" fill="#B23A5E"/><rect x="' + (x + 34) + '" y="196" width="22" height="26" rx="2" fill="#E9C46A"/><circle cx="' + (x + 45) + '" cy="209" r="5" fill="#9B59D0"/>' + plank(); },
    'shelf-plants': function () { return [340, 392, 444].map(function (x, i) { return '<path d="M' + (x - 13) + ' 196 h26 l-4 26 h-18z" fill="' + ['#D9774A', '#E8E0D4', '#7FB3D0'][i] + '"/><rect x="' + (x - 15) + '" y="193" width="30" height="5" rx="2" fill="' + ['#B85E35', '#CFC5B8', '#5E92AE'][i] + '"/>' +
      (i === 1 ? '<path d="M' + x + ' 194 q-22 10 -26 40 M' + x + ' 194 q20 14 22 44" stroke="#3E8E4A" stroke-width="2.5" fill="none"/>' + [[-14, 208], [-22, 222], [12, 210], [20, 228]].map(function (p) { return '<ellipse cx="' + (x + p[0]) + '" cy="' + p[1] + '" rx="5" ry="3.5" fill="#5DB06A"/>'; }).join('')
        : '<ellipse cx="' + x + '" cy="184" rx="9" ry="14" fill="#4E9E4C"/><ellipse cx="' + (x - 9) + '" cy="188" rx="6" ry="11" fill="#6DBE6A" transform="rotate(-25 ' + (x - 9) + ' 188)"/><ellipse cx="' + (x + 9) + '" cy="188" rx="6" ry="11" fill="#6DBE6A" transform="rotate(25 ' + (x + 9) + ' 188)"/>' + (i === 2 ? '<circle cx="' + x + '" cy="172" r="4" fill="#E86FA0"/>' : '')); }).join('') + plank(); }
  };

  /* ---------- lights ---------- */
  var LAMP = {
    'lamp-none': function () { return ''; },
    'lamp-table': function (u) { return '<defs>' + rg(u + 'gl', [[0, '#FFE9A8', .75], [1, '#FFE9A8', 0]]) + '</defs><circle cx="342" cy="300" r="70" fill="url(#' + u + 'gl)"/>' +
      '<rect x="312" y="330" width="62" height="74" rx="4" fill="#F4ECE2" stroke="#CDBFAE" stroke-width="2"/><rect x="318" y="346" width="50" height="22" rx="3" fill="#EBE0D2" stroke="#CDBFAE"/><circle cx="343" cy="357" r="3" fill="#C9A24A"/><rect x="316" y="404" width="6" height="14" fill="#CDBFAE"/><rect x="364" y="404" width="6" height="14" fill="#CDBFAE"/>' +
      '<path d="M336 330 q-6 -8 0 -14 h14 q6 6 0 14z" fill="#E9C46A"/><rect x="341" y="296" width="4" height="22" fill="#C9A24A"/><path d="M322 298 l8 -26 h26 l8 26z" fill="#FFF1D6" stroke="#E8C98E" stroke-width="1.5"/>'; },
    'lamp-fairy': function () { var s = '<path d="M0 18 Q100 52 200 22 Q300 52 400 20 Q500 52 600 22 Q700 52 800 18" fill="none" stroke="#5E5248" stroke-width="1.5"/>', c = ['#FFE08A', '#FFB6CF', '#BDE7FF', '#FFE08A', '#D7C2FF'];
      for (var i = 0; i <= 26; i++) { var x = i * 800 / 26, k = (x % 200) / 200, y = 20 + Math.sin(k * Math.PI) * 27; s += '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" r="9" fill="' + c[i % 5] + '" opacity=".35"/><circle cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" r="4" fill="' + c[i % 5] + '"/>'; }
      return s; },
    'lamp-chandelier': function (u) { var s = '<defs>' + rg(u + 'cg', [[0, '#FFF1C2', .7], [1, '#FFF1C2', 0]]) + '</defs><circle cx="200" cy="44" r="58" fill="url(#' + u + 'cg)"/><path d="M200 0 V26" stroke="#C9A24A" stroke-width="2.5"/>' +
      '<path d="M160 40 Q200 70 240 40" fill="none" stroke="#C9A24A" stroke-width="4"/><path d="M176 40 Q200 58 224 40" fill="none" stroke="#E4C677" stroke-width="3"/><ellipse cx="200" cy="30" rx="10" ry="6" fill="#E4C677"/>';
      [160, 180, 200, 220, 240].forEach(function (x, i) { var y = i === 2 ? 46 : i % 2 ? 44 : 38; s += '<rect x="' + (x - 3) + '" y="' + (y - 16) + '" width="6" height="14" rx="2" fill="#FFF8EC"/><path d="M' + x + ' ' + (y - 24) + ' q4 5 0 8 q-4 -3 0 -8z" fill="#FFC24A"/>'; });
      [170, 190, 210, 230].forEach(function (x) { s += '<path d="M' + x + ' 50 l3 7 -3 7 -3 -7z" fill="#E6F6FF" stroke="#9FC6E0" stroke-width=".8"/>'; });
      return s; }
  };

  /* ---------- the rug (centre 420, 410) ---------- */
  var RUG = {
    'rug-none': function () { return ''; },
    'rug-round': function () { return '<ellipse cx="420" cy="412" rx="136" ry="30" fill="#E98DAF"/><ellipse cx="420" cy="412" rx="112" ry="23" fill="none" stroke="#FFD3E4" stroke-width="4"/><ellipse cx="420" cy="412" rx="60" ry="11" fill="#F5B6CC"/>'; },
    'rug-fringe': function () { var s = '<path d="M296 392 H544 L560 440 H280z" fill="#7B4BB0"/><path d="M312 400 H528 L540 432 H300z" fill="none" stroke="#E4C677" stroke-width="3"/>';
      [360, 420, 480].forEach(function (x) { s += '<path d="M' + x + ' 404 l18 12 -18 12 -18 -12z" fill="#B08AD8" stroke="#E4C677" stroke-width="1.5"/>'; });
      for (var i = 0; i < 18; i++) s += '<path d="M' + (284 + i * 15.5) + ' 440 v8" stroke="#F6E3B0" stroke-width="2"/>';
      return s; },
    'rug-heart': function () { return '<g transform="translate(420 414) scale(1.9 .62)"><path d="M0 26 C-70 -14 -46 -58 0 -30 C46 -58 70 -14 0 26z" fill="#D9365E"/><path d="M0 16 C-52 -12 -36 -44 0 -22 C36 -44 52 -12 0 16z" fill="none" stroke="#FFD3E4" stroke-width="3"/></g>'; }
  };

  /* ---------- her bed (30..300) ---------- */
  var BED = {
    'bed-simple': function () { return '<rect x="30" y="226" width="20" height="134" rx="5" fill="#A8743E"/><rect x="282" y="282" width="16" height="78" rx="4" fill="#A8743E"/>' +
      '<rect x="48" y="300" width="236" height="26" fill="#FFFDF8"/><path d="M96 296 H286 V336 Q190 344 96 336z" fill="#B48CDD"/><path d="M96 296 H286 V304 H96z" fill="#D3BDF0"/><rect x="54" y="276" width="56" height="24" rx="11" fill="#FFFFFF" stroke="#E4DAD0" stroke-width="1.5"/>' +
      '<rect x="48" y="336" width="236" height="10" fill="#8C5E33"/><rect x="56" y="346" width="8" height="18" fill="#7A4E20"/><rect x="268" y="346" width="8" height="18" fill="#7A4E20"/>'; },
    'bed-day': function () { return '<rect x="40" y="246" width="250" height="56" rx="14" fill="#E8E0D4" stroke="#CFC2B0" stroke-width="2"/>' +
      '<path d="M30 260 q0 -22 22 -22 q18 0 18 20 v102 h-40z" fill="#F4EEE6" stroke="#CFC2B0" stroke-width="2"/><path d="M300 260 q0 -22 -22 -22 q-18 0 -18 20 v102 h40z" fill="#F4EEE6" stroke="#CFC2B0" stroke-width="2"/>' +
      '<rect x="62" y="304" width="208" height="30" rx="10" fill="#7FC8B8"/><rect x="62" y="304" width="208" height="7" rx="3" fill="#A7DDD1"/>' +
      '<rect x="76" y="268" width="50" height="38" rx="12" fill="#F2A7C3" transform="rotate(-8 101 287)"/><rect x="138" y="270" width="52" height="36" rx="12" fill="#FFE29A"/><rect x="204" y="268" width="50" height="38" rx="12" fill="#B08AD8" transform="rotate(8 229 287)"/><circle cx="164" cy="288" r="5" fill="#F2A7C3"/>' +
      '<rect x="56" y="334" width="220" height="12" fill="#CFC2B0"/><rect x="66" y="346" width="8" height="18" fill="#A89A88"/><rect x="258" y="346" width="8" height="18" fill="#A89A88"/>'; },
    'bed-canopy': function (u) { var s = '<defs>' + lg(u + 'q', 1, 0, [[0, '#FFD3E4'], [.5, '#FBE7EF'], [1, '#FFD3E4']]) + '</defs>' +
      '<rect x="34" y="170" width="8" height="194" fill="#F4ECE2" stroke="#D9CBBB"/><rect x="288" y="170" width="8" height="194" fill="#F4ECE2" stroke="#D9CBBB"/><circle cx="38" cy="166" r="6" fill="#E4C677"/><circle cx="292" cy="166" r="6" fill="#E4C677"/>' +
      '<path d="M38 172 H292 V184 Q254 206 216 186 Q178 206 140 186 Q102 206 64 186 Q50 196 38 190z" fill="url(#' + u + 'q)" stroke="#F2A7C3" stroke-width="1.5"/>' +
      '<path d="M42 186 Q66 260 48 340 L42 340z M288 186 Q264 260 282 340 L288 340z" fill="#FFE6EF" opacity=".8"/>' +
      '<path d="M46 220 h22 q8 0 8 8 v104 h-30z" fill="#F4ECE2" stroke="#D9CBBB" stroke-width="1.5"/>' +
      '<rect x="70" y="300" width="214" height="24" fill="#FFFFFF"/><path d="M110 294 H286 V338 Q196 346 110 338z" fill="#F7B8CF"/>';
      for (var x = 120; x < 280; x += 22) for (var y = 302; y < 334; y += 14) s += '<path d="M' + x + ' ' + y + ' l5 5 -5 5 -5 -5z" fill="#FFF0F5" opacity=".9"/>';
      return s + '<rect x="74" y="274" width="52" height="26" rx="12" fill="#FFFFFF" stroke="#F2C4D5" stroke-width="1.5"/><rect x="92" y="282" width="34" height="20" rx="9" fill="#F2A7C3"/>' +
        '<rect x="66" y="338" width="224" height="10" fill="#E8DCCD"/><rect x="72" y="348" width="7" height="16" fill="#CDBFAE"/><rect x="276" y="348" width="7" height="16" fill="#CDBFAE"/>'; }
  };

  /* ---------- a chair (390..490) ---------- */
  var CHAIR = {
    'chair-none': function () { return ''; },
    'chair-bean': function (u) { return '<defs>' + rg(u + 'b', [[0, '#7FD3D4'], [1, '#2E8F9A']], .4, .3, .7) + '</defs><path d="M394 420 Q386 378 410 352 Q440 328 470 352 Q496 376 488 420 Q440 432 394 420z" fill="url(#' + u + 'b)"/><path d="M414 362 Q438 346 462 360" stroke="#BDF1F1" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><ellipse cx="441" cy="424" rx="50" ry="6" fill="#000" opacity=".18"/>'; },
    'chair-arm': function (u) { return '<defs>' + lg(u + 'a', 0, 1, [[0, '#D9708F'], [1, '#A33E5E']]) + '</defs><ellipse cx="440" cy="424" rx="54" ry="6" fill="#000" opacity=".18"/>' +
      '<path d="M404 312 Q440 296 476 312 V376 H404z" fill="url(#' + u + 'a)"/><path d="M404 312 Q440 296 476 312" stroke="#F2A7C3" stroke-width="3" fill="none"/>' +
      '<rect x="398" y="368" width="84" height="26" rx="8" fill="#C2557A"/><rect x="390" y="344" width="20" height="54" rx="9" fill="#B14869"/><rect x="470" y="344" width="20" height="54" rx="9" fill="#B14869"/>' +
      '<rect x="398" y="394" width="6" height="26" fill="#7A4E20"/><rect x="476" y="394" width="6" height="26" fill="#7A4E20"/>' + [416, 440, 464].map(function (x) { return '<circle cx="' + x + '" cy="336" r="2.5" fill="#F6E3B0"/>'; }).join(''); }
  };

  /* ---------- a desk under the window (530..750, top at 300) ---------- */
  var DESK = {
    'desk-none': function () { return ''; },
    'desk-white': function () { return '<rect x="526" y="296" width="228" height="12" rx="3" fill="#FFFFFF" stroke="#D8D2CA" stroke-width="2"/><rect x="536" y="308" width="8" height="112" fill="#EDE8E1" stroke="#D8D2CA"/><rect x="668" y="308" width="78" height="112" fill="#FAF7F2" stroke="#D8D2CA" stroke-width="2"/>' +
      '<rect x="674" y="316" width="66" height="30" rx="3" fill="#fff" stroke="#D8D2CA"/><rect x="674" y="352" width="66" height="30" rx="3" fill="#fff" stroke="#D8D2CA"/><circle cx="707" cy="331" r="3" fill="#E4C677"/><circle cx="707" cy="367" r="3" fill="#E4C677"/>' +
      '<rect x="562" y="268" width="22" height="28" rx="3" fill="#B08AD8"/><path d="M566 268 l-4 -18 M572 268 v-20 M578 268 l5 -17" stroke-width="3" stroke-linecap="round" stroke="#E86FA0"/><path d="M572 248 v-2" stroke="#F2D13C" stroke-width="3"/>' +
      '<rect x="600" y="286" width="48" height="10" rx="2" fill="#FFE29A"/><rect x="604" y="278" width="40" height="8" rx="2" fill="#BDE7FF"/>'; },
    'desk-wood': function (u) { return '<defs>' + lg(u + 'd', 0, 1, [[0, '#8A5A2C'], [1, '#5E3A18']]) + '</defs><rect x="524" y="294" width="232" height="14" rx="3" fill="url(#' + u + 'd)"/><rect x="524" y="294" width="232" height="3" fill="#C99A62"/>' +
      '<rect x="534" y="308" width="10" height="112" fill="#6E4524"/><rect x="664" y="308" width="84" height="112" fill="#7A4E26"/><rect x="670" y="316" width="72" height="30" rx="3" fill="#8A5A2C"/><rect x="670" y="352" width="72" height="30" rx="3" fill="#8A5A2C"/><rect x="670" y="388" width="72" height="26" rx="3" fill="#8A5A2C"/>' +
      '<circle cx="706" cy="331" r="3" fill="#E4C677"/><circle cx="706" cy="367" r="3" fill="#E4C677"/><circle cx="706" cy="401" r="3" fill="#E4C677"/>' +
      [['#2E3A7A', 0], ['#7A1F2E', 9], ['#1E5E46', 17], ['#C9A24A', 24]].map(function (b) { return '<rect x="' + (556 + b[1]) + '" y="' + (250 + b[1] % 5) + '" width="8" height="' + (44 - b[1] % 5) + '" rx="1" fill="' + b[0] + '"/>'; }).join('') +
      '<path d="M606 292 l24 -6 l24 6 v-14 l-24 -6 l-24 6z" fill="#FFFDF8" stroke="#CFC2B0" stroke-width="1.2"/><path d="M630 286 v-14" stroke="#CFC2B0"/><path d="M612 284 h12 M612 280 h12 M636 280 h12 M636 284 h10" stroke="#B9A894" stroke-width="1"/>'; }
  };

  /* ---------- a plant on the floor (495..528) ---------- */
  var PLANT = {
    'plant-none': function () { return ''; },
    'plant-pot': function () { return '<path d="M496 384 h34 l-5 38 h-24z" fill="#D9774A"/><rect x="493" y="380" width="40" height="7" rx="3" fill="#B85E35"/>' + [[-22, -40], [-10, -54], [4, -58], [16, -48], [26, -34], [-26, -22], [28, -18]].map(function (p) { return '<path d="M513 382 Q' + (513 + p[0] * .4) + ' ' + (382 + p[1] * .6) + ' ' + (513 + p[0]) + ' ' + (382 + p[1]) + '" stroke="#3E8E4A" stroke-width="2" fill="none"/><ellipse cx="' + (513 + p[0]) + '" cy="' + (382 + p[1]) + '" rx="9" ry="5" fill="#4FA85C" transform="rotate(' + (p[0] * 2) + ' ' + (513 + p[0]) + ' ' + (382 + p[1]) + ')"/>'; }).join(''); },
    'plant-vase': function () { return '<path d="M504 420 q-10 -22 2 -40 h14 q12 18 2 40z" fill="#BDE7FF" opacity=".85" stroke="#7FB3D0" stroke-width="1.5"/><path d="M513 380 V340 M508 382 Q494 360 490 348 M518 382 Q530 362 536 350" stroke="#3E8E4A" stroke-width="2.4" fill="none"/>' +
      [[513, 334, '#E86FA0'], [489, 344, '#F2D13C'], [537, 346, '#FFFFFF'], [500, 356, '#B08AD8'], [526, 358, '#E86FA0']].map(function (f) { return [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="' + f[0] + '" cy="' + (f[1] - 5) + '" rx="3.6" ry="5.4" fill="' + f[2] + '" transform="rotate(' + a + ' ' + f[0] + ' ' + f[1] + ')"/>'; }).join('') + '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="2.6" fill="#E8A33C"/>'; }).join(''); },
    'plant-tree': function () { return '<path d="M494 386 h38 l-5 36 h-28z" fill="#F4ECE2" stroke="#CDBFAE" stroke-width="1.5"/><rect x="491" y="381" width="44" height="7" rx="3" fill="#E4DAD0"/><path d="M513 384 V320" stroke="#7A4E20" stroke-width="5"/>' +
      '<circle cx="513" cy="300" r="32" fill="#3E8E4A"/><circle cx="496" cy="292" r="18" fill="#4FA85C"/><circle cx="530" cy="290" r="18" fill="#4FA85C"/><circle cx="513" cy="278" r="16" fill="#5DB06A"/>' +
      [[498, 302], [526, 306], [512, 284], [532, 288], [494, 284]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="4" fill="#F7DC3C" stroke="#D9B21E" stroke-width=".8"/>'; }).join(''); }
  };

  /* ---------- on the windowsill (centre 650, sill top at 210) ---------- */
  var EXTRA = {
    'extra-none': function () { return ''; },
    'extra-bear': function () { return '<g transform="translate(650 210)"><ellipse cx="0" cy="-16" rx="17" ry="16" fill="#B07A45"/><ellipse cx="0" cy="-13" rx="10" ry="10" fill="#E2BE8C"/><circle cx="0" cy="-40" r="13" fill="#B07A45"/><circle cx="-11" cy="-51" r="5" fill="#B07A45"/><circle cx="11" cy="-51" r="5" fill="#B07A45"/><circle cx="-11" cy="-51" r="2.5" fill="#E2BE8C"/><circle cx="11" cy="-51" r="2.5" fill="#E2BE8C"/>' +
      '<ellipse cx="0" cy="-35" rx="6" ry="4.5" fill="#E2BE8C"/><circle cx="0" cy="-37" r="1.8" fill="#3A2412"/><circle cx="-5" cy="-43" r="1.6" fill="#3A2412"/><circle cx="5" cy="-43" r="1.6" fill="#3A2412"/><ellipse cx="-12" cy="-2" rx="7" ry="5" fill="#B07A45"/><ellipse cx="12" cy="-2" rx="7" ry="5" fill="#B07A45"/><path d="M-9 -27 l9 4 9 -4 -2 6 -7 -2 -7 2z" fill="#E86FA0"/></g>'; },
    'extra-fish': function (u) { return '<defs>' + rg(u + 'fw', [[0, '#DDF4FF'], [1, '#7FC3E8']], .4, .4, .7) + '</defs><circle cx="650" cy="186" r="25" fill="#E9F8FF" opacity=".6" stroke="#9FD0EA" stroke-width="2"/><path d="M627 182 Q650 176 673 182 A23 23 0 0 1 627 182z" fill="url(#' + u + 'fw)"/>' +
      '<rect x="628" y="160" width="44" height="5" rx="2.5" fill="#BFE3F5"/><g transform="translate(652 192)"><ellipse rx="8" ry="5" fill="#F28C28"/><path d="M7 0 l7 -5 v10z" fill="#F28C28"/><circle cx="-4" cy="-1" r="1.2" fill="#3A2412"/></g><path d="M640 206 q4 -4 8 0 t8 0" stroke="#4FA85C" stroke-width="2" fill="none"/><circle cx="660" cy="176" r="2" fill="#fff"/><circle cx="664" cy="170" r="1.4" fill="#fff"/>'; },
    'extra-candles': function (u) { return '<defs>' + lg(u + 's', 1, 0, [[0, '#9AA3AE'], [.4, '#F4F7FA'], [1, '#8A939E']]) + rg(u + 'fl', [[0, '#FFE9A8', .9], [1, '#FFE9A8', 0]]) + '</defs>' +
      [632, 668].map(function (x) { return '<circle cx="' + x + '" cy="152" r="16" fill="url(#' + u + 'fl)"/><path d="M' + (x - 12) + ' 210 h24 l-4 -5 h-6 l-1 -26 h4 v-4 h-14 v4 h4 l-1 26 h-6z" fill="url(#' + u + 's)"/><rect x="' + (x - 4) + '" y="158" width="8" height="18" rx="1.5" fill="#FFFDF5"/><path d="M' + x + ' 145 q5 7 0 12 q-5 -5 0 -12z" fill="#FFB43C"/><path d="M' + x + ' 150 q2 3 0 6 q-2 -3 0 -6z" fill="#FFF4C8"/>'; }).join(''); }
  };

  var DRAW = {}; [WALL, WINDOW, FRAME, SHELF, LAMP, RUG, BED, CHAIR, DESK, PLANT, EXTRA].forEach(function (o) { for (var k in o) DRAW[k] = o[k]; });
  function d(id, u) { var f = DRAW[id]; return f ? f(u) : ''; }

  /* her room: placed = { wall: id, window: id, ... }; crown = her crown's svg (room.js), shown small on its bracket */
  function scene(placed, crown, label) { var u = 'r' + (n++) + '_', p = placed || {};
    var mini = crown ? crown.replace('<svg class="crown', '<svg x="338" y="30" width="124" height="99" class="mini').replace(/ role="img"[^>]*?aria-label="[^"]*"/, '') : '';
    return '<svg class="scene" viewBox="0 0 800 450" role="img" aria-label="' + (label || 'Her room') + '">' +
      d(p.wall || 'wall-lilac', u) + windowFrame(u) + d(p.window, u) + '<g transform="translate(0 12)">' + d(p.frame, u) + '</g>' +
      '<path d="M352 128 h96 l-8 10 h-80z" fill="#C9A24A"/><path d="M372 138 l28 22 28 -22" fill="none" stroke="#9C7224" stroke-width="3"/>' + mini +
      d(p.shelf, u) + floor(u) + d(p.rug, u) + d(p.bed || 'bed-simple', u) + (p.lamp === 'lamp-table' ? d('lamp-table', u) : '') + d(p.chair, u) + d(p.desk, u) + d(p.plant, u) + d(p.extra, u) +
      (p.lamp && p.lamp !== 'lamp-table' ? d(p.lamp, u) : '') + '</svg>'; }

  /* one thing alone, for its card in the shop */
  var CROP = { wall: '200 60 260 170', window: '540 30 220 200', frame: '106 56 148 108', shelf: '312 150 176 100', rug: '270 372 300 82', bed: '24 160 282 210', chair: '380 290 120 140',
    desk: '518 240 244 186', plant: '470 250 90 176', extra: '600 136 100 80', 'lamp-table': '296 260 96 164', 'lamp-fairy': '0 0 220 80', 'lamp-chandelier': '150 0 100 74' };
  function icon(it) { var u = 'i' + (n++) + '_', vb = CROP[it.id] || CROP[it.slot] || '0 0 800 450', none = it.price === 0 && it.slot !== 'wall' && it.slot !== 'bed' && it.slot !== 'window';
    var bg = it.slot === 'wall' ? '' : it.slot === 'window' || it.slot === 'frame' || it.slot === 'shelf' || it.slot === 'extra' || it.id === 'lamp-fairy' || it.id === 'lamp-chandelier' ? WALL['wall-lilac'](u) : floor(u) + '<rect width="800" height="312" fill="#EADDF6"/>';
    var body = it.slot === 'window' ? windowFrame(u) + d(it.id, u) : it.slot === 'extra' && it.id !== 'extra-none' ? windowFrame(u) + d(it.id, u) : d(it.id, u);
    if (none) body = '';
    var vbs = vb.split(' ').map(Number);
    return '<svg viewBox="' + vb + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + (it.slot === 'wall' ? d(it.id, u) : bg) + body +
      (none ? '<circle cx="' + (vbs[0] + vbs[2] / 2) + '" cy="' + (vbs[1] + vbs[3] / 2) + '" r="' + (Math.min(vbs[2], vbs[3]) * .22) + '" fill="none" stroke="#8A7A9A" stroke-width="' + (Math.min(vbs[2], vbs[3]) * .03) + '" stroke-dasharray="' + (Math.min(vbs[2], vbs[3]) * .05) + '"/>' : '') + '</svg>'; }

  window.KDECOR = { scene: scene, icon: icon, has: function (id) { return !!DRAW[id]; } };
})();
