/* MORNING EXPRESS (docs/games/morning-express-design.md): THE SIDDUR FLUENCY PACK. Data only, no drawing.
   Read by the memory engine (learn.js, copied unchanged from web/games/midbar-dash/) as window.MD_DATA, and by the game and its tests.
   Every line: its word-groups in order (the cars), and for each car two wrong cars that boys really pick:
     skip  - a car further on (the eye jumps ahead)       back - a car he already read (lost his place)
     look  - a real word or words that look alike          other - the same start from another tefillah
   Never the Divine Name: ה׳ and אלקים only (tests/lib/morningexpress.js checks). Kodesh is reviewed by a rebbe after it is live. */
(function (root) {
  'use strict';
  var LINES = [
    { id: 'W1.1', world: 'W1', key: 'modeh', title: 'Modeh Ani', men: 2,
      groups: [
        { he: 'מוֹדֶה אֲנִי', wrong: [['מוֹדִים אֲנַחְנוּ', 'other'], ['מֶלֶךְ חַי וְקַיָּם', 'skip']] },
        { he: 'לְפָנֶיךָ', wrong: [['לְפָנַי', 'look'], ['מֶלֶךְ חַי וְקַיָּם', 'skip']] },
        { he: 'מֶלֶךְ חַי וְקַיָּם', wrong: [['מֶלֶךְ הָעוֹלָם', 'other'], ['שֶׁהֶחֱזַרְתָּ בִּי', 'skip']] },
        { he: 'שֶׁהֶחֱזַרְתָּ בִּי', wrong: [['נִשְׁמָתִי', 'skip'], ['לְפָנֶיךָ', 'back']] },
        { he: 'נִשְׁמָתִי', wrong: [['נְשָׁמָה', 'look'], ['בְּחֶמְלָה', 'skip']] },
        { he: 'בְּחֶמְלָה', wrong: [['בְּשִׂמְחָה', 'look'], ['רַבָּה אֱמוּנָתֶךָ', 'skip']] },
        { he: 'רַבָּה אֱמוּנָתֶךָ', wrong: [['רַב חֶסֶד', 'look'], ['נִשְׁמָתִי', 'back']] }
      ] }
  ];
  /* the How to do it line for each kind of wrong car (12 words or fewer, with the right next words added by the game) */
  var WHY = { skip: 'Not so fast! You skipped a car.', back: 'You already read that one. Find your place.', look: 'Look closely at every letter. It only looks the same.', other: 'Same start, different tefillah. Read to the end.' };

  var items = {}, order = [], worlds = [{ id: 'W1', name: 'Snow Pass', goal: 'Read Modeh Ani in order, smoothly.', levels: [] }];
  LINES.forEach(function (L) {
    var ids = [], words = [];
    L.groups.forEach(function (g, i) {
      var id = L.key + '.' + (i + 1); ids.push(id); order.push(id);
      items[id] = { id: id, kind: 'group', he: g.he, line: L.id, n: i, wrong: g.wrong, step: L.id, hook: i ? 'Read the last car. Which words come right after it?' : 'Which words start the line? Look at the board.' };
      g.he.split(' ').forEach(function (w) { words.push(w); });
    });
    /* the trestle: the whole line word by word; the wrong lantern is the word right after it (a skip), or the word before at the end */
    var wids = words.map(function (w, i) { var id = L.key + '.w' + (i + 1); order.push(id);
      var wr = i + 1 < words.length && words[i + 1] !== w ? words[i + 1] : words[i - 1];
      items[id] = { id: id, kind: 'word', he: w, line: L.id, n: i, wrong: [[wr, i + 1 < words.length ? 'skip' : 'back']], step: L.id, hook: 'Read word by word. Which word comes next?' };
      return id; });
    L.items = ids; L.words = wids;
    var w = worlds.filter(function (x) { return x.id === L.world; })[0];
    w.levels.push({ id: L.id, world: L.world, title: L.title, step: L.id, items: ids.concat(wids), cars: ids, words: wids, men: L.men, key: L.key });
  });
  function level(id) { for (var i = 0; i < worlds.length; i++) for (var j = 0; j < worlds[i].levels.length; j++) if (worlds[i].levels[j].id === id) return worlds[i].levels[j]; return null; }
  var D = { game: 'morning-express', lines: LINES, items: items, order: order, worlds: worlds, level: level, steps: LINES.map(function (L) { return L.id; }), spot: {}, why: WHY,
    minyan: 10, art: {} };
  root.MD_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : this);
