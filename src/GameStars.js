/* GameStars.js: THE STAR CHART, the server side of the Chumash word game (Games Sprint row G-K2, 2026-12-03; design docs/games/designs/G-K2.md).
   The sky above the Study Hall is a fixed chart: every constellation is one family of words, every star has its own place. A Chumash word
   rests on the telescope's panel; he swings to the family it belongs to, then focuses on its star. The page: src/GameStarsUI.html (the world)
   on src/GameCoreUI.html (the core). Money, mastery and evidence: src/GameCore.js.
   KODESH (master prompt L3): no Divine Name in any form (not even the substitute form) appears anywhere in this file; every phrase is cut from
   a pasuk that has no Name in it at all (Bereishis 1:13, 1:15, 1:19, 1:23, 1:30, 2:1, 2:6). tests/lib/gamestars.js checks it.
   Every item is an array of strings: [kind, what the panel shows, the ONE RIGHT answer, ...]. answer() is always d[2]. Kinds:
     aim   [aim, word, RIGHT meaning, family]                    swing to the word's family, then its star (the family is the sort)
     front [front, word, RIGHT joined meaning, letter, base]     the front letter's star, then the word's star ("and" + "a tree")
     lit   [lit, phrase, RIGHT meaning, n]                       word n (from 1, right to left) of the phrase is lit: its meaning
     find  [find, words, RIGHT "n,m", what to find]              light every word (from 1, right to left) that fits
     trace [trace, words, RIGHT "a|b|c", made|english]          light the English pieces in order: the order made, or English order
     recall [recall, word, RIGHT meaning, family]                as aim, but the family's stars show no words: he knows the place
   Every meaning is the rung's own lesson's (src/OneBiteDataKodesh.html, LK.CHU.L02.02-L02.05). lit and trace answers are phrase lamps
   (a row of English lamps under the panel for that phrase only), not stars of the fixed sky. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
/* the families of the sky, chapter 1 (The Beginning, the six days, the little front letters): each meaning star lives in exactly one */
var GS_FAMILY = {
  b0: { name: 'The Beginning', stars: ['darkness', 'water'] },   /* there before the first day (Bereishis 1:2): neither made nor named on a day */
  d1: { name: 'Day 1', stars: ['light', 'evening', 'morning', 'day', 'night'] },   /* a Day family: what was made or named on that day */
  d2: { name: 'Day 2', stars: ['sky dome', 'sky'] },
  d3: { name: 'Day 3', stars: ['land', 'grass', 'a seed', 'a tree', 'fruit'] },
  d4: { name: 'Day 4', stars: ['lights in the sky'] },
  d5: { name: 'Day 5', stars: ['birds'] },
  d6: { name: 'Day 6', stars: [] },   /* dim in chapter 1: its words (animals, a person) are taught on later rungs and join it then */
  fr: { name: 'Little front letters', stars: ['and', 'the', 'in', 'to', 'from'] }
};
var GS_BANK = {
  /* A1 First Chumash words: light and sky (LK.CHU.L02.02; only words its lesson teaches: tests/lib/gamestars.js checks) */
  A1: [
    ['aim', 'אוֹר', 'light', 'd1'], ['aim', 'יוֹם', 'day', 'd1'], ['aim', 'לַיְלָה', 'night', 'd1'], ['aim', 'עֶרֶב', 'evening', 'd1'],
    ['aim', 'בֹּקֶר', 'morning', 'd1'], ['aim', 'חֹשֶׁךְ', 'darkness', 'b0'], ['aim', 'רָקִיעַ', 'sky dome', 'd2'], ['aim', 'שָׁמַיִם', 'sky', 'd2'],
    ['recall', 'אוֹר', 'light', 'd1'], ['recall', 'יוֹם', 'day', 'd1'], ['recall', 'לַיְלָה', 'night', 'd1'], ['recall', 'עֶרֶב', 'evening', 'd1'],
    ['recall', 'בֹּקֶר', 'morning', 'd1'], ['recall', 'חֹשֶׁךְ', 'darkness', 'b0'], ['recall', 'רָקִיעַ', 'sky dome', 'd2'], ['recall', 'שָׁמַיִם', 'sky', 'd2'],
    ['trace', 'רָקִיעַ · אוֹר', 'light|sky dome', 'made'],
    ['trace', 'אֶרֶץ · שָׁמַיִם · לַיְלָה', 'night|sky|land', 'made'],
    ['trace', 'עֵץ · רָקִיעַ · בֹּקֶר', 'morning|sky dome|a tree', 'made'],
    ['find', 'אוֹר · שָׁמַיִם · לַיְלָה · אֶרֶץ · בֹּקֶר', '1,3,5', 'every word made or named on Day 1'],
    ['find', 'יוֹם · רָקִיעַ · חֹשֶׁךְ · עֶרֶב · שָׁמַיִם', '2,5', 'every word made or named on Day 2'],
    ['find', 'חֹשֶׁךְ · אוֹר · מַיִם · יוֹם', '1,3', 'every word there before the first day (The Beginning)']
  ],
  /* A2 First Chumash words: land and water (LK.CHU.L02.02; only words its lesson teaches) */
  A2: [
    ['aim', 'אֶרֶץ', 'land', 'd3'], ['aim', 'מַיִם', 'water', 'b0'], ['aim', 'דֶּשֶׁא', 'grass', 'd3'], ['aim', 'זֶרַע', 'a seed', 'd3'],
    ['aim', 'עֵץ', 'a tree', 'd3'], ['aim', 'פְּרִי', 'fruit', 'd3'],
    ['recall', 'אֶרֶץ', 'land', 'd3'], ['recall', 'מַיִם', 'water', 'b0'], ['recall', 'דֶּשֶׁא', 'grass', 'd3'], ['recall', 'זֶרַע', 'a seed', 'd3'],
    ['recall', 'עֵץ', 'a tree', 'd3'], ['recall', 'פְּרִי', 'fruit', 'd3'],
    ['trace', 'עֵץ · אוֹר · שָׁמַיִם', 'light|sky|a tree', 'made'],
    ['trace', 'זֶרַע · רָקִיעַ · חֹשֶׁךְ', 'darkness|sky dome|a seed', 'made'],
    ['trace', 'פְּרִי · מַיִם · יוֹם', 'water|day|fruit', 'made'],
    ['trace', 'דֶּשֶׁא · חֹשֶׁךְ · רָקִיעַ', 'darkness|sky dome|grass', 'made'],
    ['find', 'עֵץ · יוֹם · פְּרִי · לַיְלָה · זֶרַע', '1,3,5', 'every word made or named on Day 3'],
    ['find', 'דֶּשֶׁא · אוֹר · מַיִם · פְּרִי', '1,4', 'every word made or named on Day 3'],
    ['find', 'זֶרַע · לַיְלָה · עֵץ · שָׁמַיִם', '1,3', 'every word made or named on Day 3'],
    ['find', 'יוֹם · אֶרֶץ · מַיִם · עֵץ · חֹשֶׁךְ', '3,5', 'every word there before the first day (The Beginning)']
  ],
  /* A3 The hook vav in front: and (LK.CHU.L02.03) */
  A3: [
    ['front', 'וְעֵץ', 'and a tree', 'ו', 'a tree'], ['front', 'וְעוֹף', 'and birds', 'ו', 'birds'], ['front', 'וְחֹשֶׁךְ', 'and darkness', 'ו', 'darkness'],
    ['front', 'וְאוֹר', 'and light', 'ו', 'light'], ['front', 'וְלַיְלָה', 'and night', 'ו', 'night'], ['front', 'וּפְרִי', 'and fruit', 'ו', 'fruit'],
    ['front', 'וּבֹקֶר', 'and morning', 'ו', 'morning'], ['front', 'וְיוֹם', 'and day', 'ו', 'day'], ['front', 'וּמַיִם', 'and water', 'ו', 'water'],
    ['front', 'וְאֶרֶץ', 'and land', 'ו', 'land'], ['front', 'וְזֶרַע', 'and a seed', 'ו', 'a seed'], ['front', 'וְשָׁמַיִם', 'and sky', 'ו', 'sky'],
    ['front', 'וְעֶרֶב', 'and evening', 'ו', 'evening'], ['front', 'וְדֶשֶׁא', 'and grass', 'ו', 'grass'],
    ['trace', 'עֵץ וּפְרִי', 'a tree|and|fruit', 'english'], ['trace', 'יוֹם וְלַיְלָה', 'day|and|night', 'english'],
    ['trace', 'עֶרֶב וּבֹקֶר', 'evening|and|morning', 'english'], ['trace', 'אוֹר וְחֹשֶׁךְ', 'light|and|darkness', 'english'],
    ['find', 'עֵץ · וְעוֹף · יוֹם · וּמַיִם · אוֹר', '2,4', 'every word with the hook ו (and) in front'],
    ['find', 'וְזֶרַע · אֶרֶץ · וּבֹקֶר · לַיְלָה', '1,3', 'every word with the hook ו (and) in front']
  ],
  /* A4 Little letters in front: the, in, to, from (LK.CHU.L02.04) */
  A4: [
    ['front', 'הָאָרֶץ', 'the land', 'ה', 'land'], ['front', 'בָּאָרֶץ', 'in the land', 'ב', 'land'], ['front', 'לָאוֹר', 'to the light', 'ל', 'light'],
    ['front', 'בַּיּוֹם', 'in the day', 'ב', 'day'], ['front', 'הַיּוֹם', 'the day', 'ה', 'day'], ['front', 'הַמַּיִם', 'the water', 'ה', 'water'],
    ['front', 'בַּמַּיִם', 'in the water', 'ב', 'water'], ['front', 'הַשָּׁמַיִם', 'the sky', 'ה', 'sky'], ['front', 'בַּשָּׁמַיִם', 'in the sky', 'ב', 'sky'],
    ['front', 'מֵעֵץ', 'from a tree', 'מ', 'a tree'], ['front', 'הָעוֹף', 'the birds', 'ה', 'birds'], ['front', 'בַּלַּיְלָה', 'in the night', 'ב', 'night'],
    ['front', 'הָעֵץ', 'the tree', 'ה', 'a tree'], ['front', 'בָּעֵץ', 'in the tree', 'ב', 'a tree'], ['front', 'הַזֶּרַע', 'the seed', 'ה', 'a seed'],
    ['trace', 'וְהָאָרֶץ', 'and|the|land', 'english'], ['trace', 'וְהַשָּׁמַיִם', 'and|the|sky', 'english'], ['trace', 'וְהַמַּיִם', 'and|the|water', 'english'],
    ['find', 'הָאָרֶץ · בַּיּוֹם · מֵעֵץ · הַמַּיִם · לָאוֹר', '1,4', 'every word with ה (the) in front'],
    ['find', 'בָּאָרֶץ · הַיּוֹם · בַּמַּיִם · מֵעֵץ', '1,3', 'every word with ב (in) in front']
  ],
  /* A5 Word by word: one word of a real phrase lit (LK.CHU.L02.05) */
  A5: [
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם שְׁלִישִׁי', 'evening', '2'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם שְׁלִישִׁי', 'morning', '4'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם רְבִיעִי', 'day', '5'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם חֲמִישִׁי', 'and there was', '1'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם רְבִיעִי', 'evening', '2'],
    ['lit', 'וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם', 'for lights', '2'],
    ['lit', 'וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם', 'in the sky dome', '3'],
    ['lit', 'וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם', 'the sky', '4'],
    ['lit', 'לְהָאִיר עַל הָאָרֶץ', 'the land', '3'],
    ['lit', 'וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ', 'and the land', '3'],
    ['lit', 'וּלְכָל עוֹף הַשָּׁמַיִם', 'birds', '2'],
    ['lit', 'וּלְכָל חַיַּת הָאָרֶץ', 'the land', '3'],
    ['lit', 'וְאֵד יַעֲלֶה מִן הָאָרֶץ', 'from', '3'],
    ['trace', 'וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ', 'the sky|and the land|were finished', 'english'],
    ['trace', 'מִן הָאָרֶץ', 'from|the land', 'english'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם חֲמִישִׁי', 'morning', '4'],
    ['trace', 'וּלְכָל עוֹף הַשָּׁמַיִם', 'and for every|bird of|the sky', 'english'],
    ['find', 'וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ', '2,3', 'every word that has "the" in it'],
    ['find', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם שְׁלִישִׁי', '1,3', 'every word that means "and there was"'],
    ['find', 'וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם', '2,3,4', 'every word with ל, ב or ה in front']
  ]
};
(function () {
  function bank(id) { return function () { return GS_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [
    { id: 'A1', ch: 's1', op: 'star', skill: 'LK.CHU.L02.02', name: 'First words: light and sky' },
    { id: 'A2', ch: 's1', op: 'star', skill: 'LK.CHU.L02.02', name: 'First words: land and sea' },
    { id: 'A3', ch: 's1', op: 'star', skill: 'LK.CHU.L02.03', name: 'The ו in front' },
    { id: 'A4', ch: 's1', op: 'star', skill: 'LK.CHU.L02.04', name: 'Little letters in front' },
    { id: 'A5', ch: 's1', op: 'star', skill: 'LK.CHU.L02.05', name: 'Word by word' }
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
