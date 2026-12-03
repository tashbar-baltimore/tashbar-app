/* GameStars.js: THE STAR CHART, the server side of the Chumash word game (Games Sprint row G-K2, 2026-12-03; design docs/games/designs/G-K2.md).
   The sky above the Study Hall is a fixed chart: every constellation is one family of words, every star has its own place. A Chumash word
   rests on the telescope's panel; he swings to the family it belongs to, then focuses on its star. The page: src/GameStarsUI.html (the world)
   on src/GameCoreUI.html (the core). Money, mastery and evidence: src/GameCore.js.
   KODESH (master prompt L3): no Divine Name in any form (not even the substitute form) appears anywhere in this file; every phrase is cut from
   a pasuk that has no Name in it at all (Bereishis 1:13, 1:15, 1:19, 1:23, 1:30, 2:1, 2:6); word rows (" · ") are single words, not a pasuk. tests/lib/gamestars.js checks it.
   Every item is an array of strings: [kind, what the panel shows, the ONE RIGHT answer, ...]. answer() is always d[2]. Kinds:
     aim   [aim, word, RIGHT meaning, family]                    swing to the word's family, then its star (the family is the sort)
     front [front, word, RIGHT joined meaning, letter, base]     the front letter's star, then the word's star ("and" + "a tree")
     lit   [lit, phrase, RIGHT meaning, n]                       word n (from 1, right to left) of the phrase is lit: its meaning
     find  [find, words, RIGHT "n,m", what to find]              light every word (from 1, right to left) that fits
     trace [trace, words, RIGHT "a|b|c", made|english|steps]    light the pieces in order: the order made, English order, or the steps (step-ring)
     recall [recall, word, RIGHT meaning, family]                as aim, but the family's stars show no words: he knows the place
   Every meaning is the rung's own lesson's (src/OneBiteDataKodesh.html, LK.CHU.L02.02-L02.05). lit and trace answers are phrase lamps
   (a row of English lamps under the panel for that phrase only), not stars of the fixed sky. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
/* the families of the sky, chapter 1 (The Beginning, the six days, the little front letters): each meaning star lives in exactly one */
var GS_FAMILY = {
  d1: { name: 'Day 1', stars: ['light', 'day', 'night'] },   /* a Day family: made or named on that day (the L02.02 lesson's own day sort) */
  d2: { name: 'Day 2', stars: ['sky'] },
  d3: { name: 'Day 3', stars: ['land', 'a tree'] },
  d4: { name: 'Day 4', stars: [] }, d5: { name: 'Day 5', stars: [] }, d6: { name: 'Day 6', stars: [] },   /* dim in chapter 1: their words are taught on later rungs */
  w: { name: 'The Waters', stars: ['water'] },   /* along the horizon, mirrored in the lake: water is in no day sort of the lesson */
  fr: { name: 'Little front letters', stars: ['and', 'the', 'in', 'to', 'from'] },
  said: { name: 'What was said', stars: ['let there be'] },   /* the L02.05 lesson's sort: what was said, or what happened */
  happened: { name: 'What happened', stars: ['and there was'] },
  talk: { name: 'Talk words', stars: ['and said'] }
};
/* Every word he is asked is one its rung's lesson (or an earlier one) teaches WITH its meaning (tests/lib/gamestars.js holds the taught list). */
var GS_BANK = {
  /* A1 First Chumash words (LK.CHU.L02.02): the lesson's seven words: light, day, night, sky, land, a tree, water */
  A1: [
    ['aim', 'אוֹר', 'light', 'd1'], ['aim', 'יוֹם', 'day', 'd1'], ['aim', 'לַיְלָה', 'night', 'd1'], ['aim', 'שָׁמַיִם', 'sky', 'd2'],
    ['aim', 'אֶרֶץ', 'land', 'd3'], ['aim', 'עֵץ', 'a tree', 'd3'], ['aim', 'מַיִם', 'water', 'w'],
    ['recall', 'אוֹר', 'light', 'd1'], ['recall', 'יוֹם', 'day', 'd1'], ['recall', 'לַיְלָה', 'night', 'd1'], ['recall', 'שָׁמַיִם', 'sky', 'd2'],
    ['recall', 'אֶרֶץ', 'land', 'd3'], ['recall', 'עֵץ', 'a tree', 'd3'], ['recall', 'מַיִם', 'water', 'w'],
    ['trace', 'עֵץ · שָׁמַיִם · אוֹר', 'light|sky|a tree', 'made'],
    ['trace', 'אֶרֶץ · שָׁמַיִם · יוֹם', 'day|sky|land', 'made'],
    ['trace', 'שָׁמַיִם · לַיְלָה', 'night|sky', 'made'],
    ['find', 'אוֹר · אֶרֶץ · יוֹם · עֵץ · לַיְלָה', '1,3,5', 'every word made or named on Day 1'],
    ['find', 'עֵץ · אוֹר · אֶרֶץ · שָׁמַיִם', '1,3', 'every word made or named on Day 3'],
    ['find', 'יוֹם · שָׁמַיִם · לַיְלָה · אֶרֶץ', '2', 'every word made or named on Day 2']
  ],
  /* A2 The hook vav in front: and (LK.CHU.L02.03), on the seven words */
  A2: [
    ['front', 'וְאוֹר', 'and light', 'ו', 'light'], ['front', 'וְיוֹם', 'and day', 'ו', 'day'], ['front', 'וְלַיְלָה', 'and night', 'ו', 'night'],
    ['front', 'וְשָׁמַיִם', 'and sky', 'ו', 'sky'], ['front', 'וְאֶרֶץ', 'and land', 'ו', 'land'], ['front', 'וְעֵץ', 'and a tree', 'ו', 'a tree'],
    ['front', 'וּמַיִם', 'and water', 'ו', 'water'],
    ['trace', 'יוֹם וְלַיְלָה', 'day|and|night', 'english'], ['trace', 'שָׁמַיִם וָאָרֶץ', 'sky|and|land', 'english'],
    ['trace', 'עֵץ וּמַיִם', 'a tree|and|water', 'english'],
    ['trace', 'וְעֵץ', 'look at the first letter|find the hook|say and, then the word', 'steps'],
    ['find', 'וְעֵץ · אוֹר · וּמַיִם · יוֹם · וְלַיְלָה', '1,3,5', 'every word with the hook ו (and) in front'],
    ['find', 'עֵץ · וְאוֹר · שָׁמַיִם · וְאֶרֶץ', '2,4', 'every word with the hook ו (and) in front'],
    ['find', 'וְיוֹם · לַיְלָה · וְשָׁמַיִם · מַיִם', '1,3', 'every word with the hook ו (and) in front'],
    ['find', 'אֶרֶץ · וְעֵץ · וּמַיִם · אוֹר · וְיוֹם', '2,3,5', 'every word with the hook ו (and) in front'],
    ['find', 'וְאֶרֶץ · וְשָׁמַיִם · עֵץ', '1,2', 'every word with the hook ו (and) in front'],
    ['find', 'לַיְלָה · וְאוֹר · וּמַיִם', '2,3', 'every word with the hook ו (and) in front'],
    ['find', 'וְעֵץ · יוֹם', '1', 'every word with the hook ו (and) in front'],
    ['find', 'מַיִם · וְלַיְלָה · אֶרֶץ · וְיוֹם · שָׁמַיִם', '2,4', 'every word with the hook ו (and) in front'],
    ['find', 'וְאוֹר · וְלַיְלָה · עֵץ · שָׁמַיִם', '1,2', 'every word with the hook ו (and) in front']
  ],
  /* A3 Little letters in front: the, in, to, from (LK.CHU.L02.04), on the seven words */
  A3: [
    ['front', 'הָאָרֶץ', 'the land', 'ה', 'land'], ['front', 'הַשָּׁמַיִם', 'the sky', 'ה', 'sky'], ['front', 'הַיּוֹם', 'the day', 'ה', 'day'],
    ['front', 'בַּיּוֹם', 'in the day', 'ב', 'day'], ['front', 'הָאוֹר', 'the light', 'ה', 'light'], ['front', 'לָאוֹר', 'to the light', 'ל', 'light'],
    ['front', 'בָּאָרֶץ', 'in the land', 'ב', 'land'], ['front', 'הָעֵץ', 'the tree', 'ה', 'a tree'], ['front', 'בָּעֵץ', 'in the tree', 'ב', 'a tree'],
    ['front', 'הַמַּיִם', 'the water', 'ה', 'water'], ['front', 'בַּמַּיִם', 'in the water', 'ב', 'water'], ['front', 'הַלַּיְלָה', 'the night', 'ה', 'night'],
    ['front', 'בַּלַּיְלָה', 'in the night', 'ב', 'night'], ['front', 'בַּשָּׁמַיִם', 'in the sky', 'ב', 'sky'], ['front', 'מֵעֵץ', 'from a tree', 'מ', 'a tree'],
    ['trace', 'וְהָאָרֶץ', 'and|the|land', 'english'], ['trace', 'וְהַשָּׁמַיִם', 'and|the|sky', 'english'], ['trace', 'וְהַמַּיִם', 'and|the|water', 'english'],
    ['find', 'הָאָרֶץ · בַּיּוֹם · מֵעֵץ · הַמַּיִם · לָאוֹר', '1,4', 'every word whose first letter is ה (the)'],
    ['find', 'בָּאָרֶץ · הַיּוֹם · בַּמַּיִם · מֵעֵץ', '1,3', 'every word whose first letter is ב (in)']
  ],
  /* A4 Word by word (LK.CHU.L02.05): one word of a real phrase lit (only words taught by now); let there be, and there was, and said */
  A4: [
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם שְׁלִישִׁי', 'day', '5'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם רְבִיעִי', 'day', '5'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם שְׁלִישִׁי', 'and there was', '1'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם חֲמִישִׁי', 'and there was', '3'],
    ['lit', 'וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם', 'the sky', '4'],
    ['lit', 'לְהָאִיר עַל הָאָרֶץ', 'the land', '3'],
    ['lit', 'וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ', 'the sky', '2'],
    ['lit', 'וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ', 'and the land', '3'],
    ['lit', 'וּלְכָל חַיַּת הָאָרֶץ', 'the land', '3'],
    ['lit', 'וּלְכָל עוֹף הַשָּׁמַיִם', 'the sky', '3'],
    ['lit', 'וְאֵד יַעֲלֶה מִן הָאָרֶץ', 'the land', '4'],
    ['aim', 'יְהִי', 'let there be', 'said'], ['aim', 'וַיְהִי', 'and there was', 'happened'], ['aim', 'וַיֹּאמֶר', 'and said', 'talk'],
    ['trace', 'וַיֹּאמֶר · יְהִי · אוֹר', 'and said|let there be|light', 'english'],
    ['trace', 'וַיְהִי · לַיְלָה', 'and there was|night', 'english'],
    ['trace', 'וַיְהִי · יוֹם', 'and there was|day', 'english'],
    ['find', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם שְׁלִישִׁי', '1,3', 'every word that means "and there was"'],
    ['find', 'יְהִי · וַיְהִי · וַיֹּאמֶר · וַיְהִי', '2,4', 'every word that means "and there was"'],
    ['find', 'וַיְהִי · אוֹר · יְהִי · לַיְלָה', '3', 'the word that means "let there be"']
  ]
};
(function () {
  function bank(id) { return function () { return GS_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [
    { id: 'A1', ch: 's1', op: 'star', skill: 'LK.CHU.L02.02', name: 'First words' },
    { id: 'A2', ch: 's1', op: 'star', skill: 'LK.CHU.L02.03', name: 'The ו in front' },
    { id: 'A3', ch: 's1', op: 'star', skill: 'LK.CHU.L02.04', name: 'Little letters in front' },
    { id: 'A4', ch: 's1', op: 'star', skill: 'LK.CHU.L02.05', name: 'Word by word' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  GC_GAMES.stars = {
    id: 'stars',
    name: 'The Star Chart',
    levels: L,
    chapters: [{ id: 's1', name: 'The Six Days' }],
    families: GS_FAMILY,
    answer: function (lv, d) { return !d || d[2] == null ? null : String(d[2]); },
    target: function (grade) { return grade != null && grade <= 3 ? 6000 : grade != null && grade <= 5 ? 5000 : 4500; },
    show: function (lv, d) { return d && d[1] ? String(d[1]) : ''; },
    masters: {}   /* LK.CHU is a BOTH unit: the lesson check decides mastery (GAME-PLAN section 8, decision 2); every answer is evidence under its rung */
  };
})();
