/* KESER GIRLS 3.0 · HER ROOM (M. Heinemann 2026-12-02: "a room she decorates but with the crown that adds gems as she levels up. can it be like
   a store that she can buy things with the gems as she gets them"; "all the graphics of the pictures and the room and the lamps and the books
   and the desk and the rugs ... including the crowns and the gems ... should all be made through chat"). Her room is built from M. Heinemann's
   pictures in the shared art library (art/pics/keser-*.webp, catalog rows "Keser room"): the empty room, her wallpaper, a window, curtains, a
   picture, her crown on its bracket, a shelf, a light, a rug, her bed, a chair, a desk, a plant and something on the windowsill. Each spot shows
   the thing she put up there (placed, from the server). KDECOR.scene(placed, crownSvg) draws the room on an 800 x 450 stage; KDECOR.icon(item)
   shows one thing alone, for its card in the shop. */
(function () {
  var n = 0;
  /* each thing: its picture and where it stands in the room [x, y, width, height] (800 x 450; the floor starts at 326) */
  var PIC = {
    'wall-lilac': '/pics/keser-wall-lilac.webp', 'wall-rose': '/pics/keser-wall-rose.webp', 'wall-mint': '/pics/keser-wall-mint.webp', 'wall-sky': '/pics/keser-wall-sky.webp', 'wall-gold': '/pics/keser-wall-gold.webp',
    'window-plain': '/pics/keser-window-plain.webp', 'window-lace': '/pics/keser-curtains-lace.webp', 'window-velvet': '/pics/keser-curtains-velvet.webp',
    'frame-hills': '/pics/keser-frame-hills.webp', 'frame-flowers': '/pics/keser-frame-flowers.webp', 'frame-sea': '/pics/keser-frame-sea.webp',
    'shelf-books': '/pics/keser-shelf-books.webp', 'shelf-plants': '/pics/keser-shelf-plants.webp',
    'lamp-table': '/pics/keser-lamp-table.webp', 'lamp-fairy': '/pics/keser-lamp-fairy.webp', 'lamp-chandelier': '/pics/keser-lamp-chandelier.webp',
    'rug-round': '/pics/keser-rug-round.webp', 'rug-fringe': '/pics/keser-rug-fringe.webp', 'rug-heart': '/pics/keser-rug-heart.webp',
    'bed-simple': '/pics/keser-bed-simple.webp', 'bed-day': '/pics/keser-bed-day.webp', 'bed-canopy': '/pics/keser-bed-canopy.webp',
    'chair-bean': '/pics/keser-chair-bean.webp', 'chair-arm': '/pics/keser-chair-arm.webp',
    'desk-white': '/pics/keser-desk-white.webp', 'desk-wood': '/pics/keser-desk-wood.webp',
    'plant-pot': '/pics/keser-plant-pot.webp', 'plant-vase': '/pics/keser-plant-vase.webp', 'plant-tree': '/pics/keser-plant-tree.webp',
    'rug-plain': '/pics/keser-rug-plain.webp', 'chair-wood': '/pics/keser-chair-wood.webp', 'plant-small': '/pics/keser-plant-small.webp', 'frame-rainbow': '/pics/keser-frame-rainbow.webp',   /* the free ones (2026-12-02) */
    'extra-bear': '/pics/keser-extra-bear.webp', 'extra-fish': '/pics/keser-extra-fish.webp', 'extra-candles': '/pics/keser-extra-candles.webp'
  };
  var ROOM = '/pics/keser-room-empty.webp', WINDOW = PIC['window-plain'];
  /* where each one stands: bottom-centred on [cx, bottom] at width w (height from the picture's own shape: h = w * r) */
  var AT = {
    'window-lace': [655, 222, 214, .9], 'window-velvet': [655, 225, 220, .95],
    'frame-hills': [168, 152, 118, .787], 'frame-flowers': [168, 162, 88, 1.206], 'frame-sea': [168, 156, 106, .943],
    'shelf-books': [400, 262, 168, .476], 'shelf-plants': [400, 262, 168, .501],
    'lamp-table': [332, 432, 62, 1.559], 'lamp-chandelier': [272, 82, 66, 1.291],
    'rug-round': [445, 448, 230, .3], 'rug-fringe': [445, 448, 236, .33], 'rug-heart': [445, 450, 220, .38],
    'bed-simple': [158, 434, 280, .573], 'bed-day': [158, 434, 280, .581], 'bed-canopy': [158, 436, 290, .807],
    'chair-bean': [440, 436, 98, .841], 'chair-arm': [440, 436, 86, 1.146],
    'desk-white': [660, 434, 200, .864], 'desk-wood': [660, 434, 200, .851],
    'plant-pot': [526, 438, 52, 1.07], 'plant-vase': [526, 438, 48, 1.107], 'plant-tree': [526, 440, 66, 1.295],
    'rug-plain': [445, 448, 220, .339], 'chair-wood': [440, 436, 62, 1.532], 'plant-small': [526, 438, 44, 1.145], 'frame-rainbow': [168, 152, 104, .866],
    'extra-bear': [655, 197, 38, 1.255], 'extra-fish': [655, 197, 44, .927], 'extra-candles': [655, 197, 34, 1.654]
  };
  function img(href, x, y, w, h, keep) { return '<image href="' + href + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '"' + (keep ? '' : ' preserveAspectRatio="none"') + '/>'; }
  function put(id) { var a = AT[id], p = PIC[id]; if (!a || !p) return ''; var w = a[2], h = w * a[3]; return img(p, a[0] - w / 2, a[1] - h, w, h); }
  function wall(id, u) { var p = PIC[id] || PIC['wall-lilac'];
    return '<defs><pattern id="' + u + 'w" width="170" height="170" patternUnits="userSpaceOnUse">' + img(p, 0, 0, 170, 170) + '</pattern></defs><rect width="800" height="327" fill="url(#' + u + 'w)"/>'; }
  function fairy() { var h = ''; for (var x = -10; x < 800; x += 150) h += img(PIC['lamp-fairy'], x, -26, 160, 95); return h; }

  /* her room: placed = { wall: id, window: id, ... }; crown = her crown's svg (room.js), shown small on its bracket */
  function scene(placed, crown, label) { var u = 'r' + (n++) + '_', p = placed || {};
    var mini = crown ? crown.replace('<svg class="crown', '<svg x="338" y="20" width="124" height="115" class="mini').replace(/ role="img"[^>]*?aria-label="[^"]*"/, '') : '';
    return '<svg class="scene" viewBox="0 0 800 450" role="img" aria-label="' + (label || 'Her room') + '">' +
      img(ROOM, 0, 0, 800, 450) + wall(p.wall, u) + img(WINDOW, 575, 40, 160, 170.5) + put(p.window) + put(p.frame) + (p.lamp === 'lamp-chandelier' ? put('lamp-chandelier') : '') +
      '<path d="M354 134 h92 l-8 9 h-76z" fill="#C9A24A"/><path d="M372 143 l28 20 28 -20" fill="none" stroke="#9C7224" stroke-width="3"/>' + mini +
      put(p.shelf) + put(p.rug) + put(p.bed || 'bed-simple') + (p.lamp === 'lamp-table' ? put('lamp-table') : '') + put(p.chair) + put(p.desk) + put(p.plant) + put(p.extra) +
      (p.lamp === 'lamp-fairy' ? fairy() : '') + '</svg>'; }

  /* one thing alone, for its card in the shop; the free "nothing here" choices show an empty dashed ring */
  function icon(it) { var p = PIC[it.id];
    if (it.slot === 'wall') return '<span class="tile" style="background-image:url(' + p + ')" aria-hidden="true"></span>';
    if (it.id === 'window-plain') return '<img src="' + WINDOW + '" alt="" loading="lazy">';
    if (it.slot === 'window') return '<span class="layer" aria-hidden="true"><img src="' + WINDOW + '" alt="" class="under"><img src="' + p + '" alt="" loading="lazy"></span>';
    if (!p) return '<svg viewBox="0 0 100 75" aria-hidden="true"><circle cx="50" cy="37" r="18" fill="none" stroke="#8A7A9A" stroke-width="2.5" stroke-dasharray="5 4"/></svg>';
    return '<img src="' + p + '" alt="" loading="lazy">'; }

  window.KDECOR = { scene: scene, icon: icon, has: function (id) { return !!PIC[id]; } };
})();
