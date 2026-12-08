/* GameStars.js: THE STAR CHART, the server side of the Chumash word game (Games Sprint row G-K2, 2026-12-03; design docs/games/designs/G-K2.md).
   The sky above the Study Hall is a fixed chart: every constellation is one family of words, every star has its own place. A Chumash word
   rests on the telescope's panel; he swings to the family it belongs to, then focuses on its star. The page: src/GameStarsUI.html (the world)
   on src/GameCoreUI.html (the core). Money, mastery and evidence: src/GameCore.js.
   KODESH (master prompt L3): no Divine Name in any form (not even the substitute form) appears anywhere in this file; every phrase is cut from
   a pasuk that has no Name in it at all (Bereishis 1:13, 1:15, 1:19, 1:23, 1:30, 2:1, 2:6, and 28:10-11 for the C3 road); word rows (" · ") are single words, not a pasuk. tests/lib/gamestars.js checks it.
   Every item is an array of strings: [kind, what the panel shows, the ONE RIGHT answer, ...]. answer() is always d[2]. Kinds:
     aim   [aim, word, RIGHT meaning, family]                    swing to the word's family, then its star (the family is the sort)
     front [front, word, RIGHT joined meaning, letter, base]     the front letter's star, then the word's star ("and" + "a tree")
     lit   [lit, phrase, RIGHT meaning, n]                       word n (from 1, right to left) of the phrase is lit: its meaning
     find  [find, words, RIGHT "n,m", what to find]              light every word (from 1, right to left) that fits
     trace [trace, words, RIGHT "a|b|c", made|english|steps]    light the pieces in order: the order made, English order, or the steps (step-ring)
     count [count, words, RIGHT number, the question, the positions that count]               the number pad on the brass panel (a type check)
     recall [recall, word, RIGHT meaning, family]                as aim, but the family's stars show no words: he knows the place
   Every meaning is the rung's own lesson's (src/OneBiteDataKodesh.html, LK.CHU.L02.02-L02.05). lit and trace answers are phrase lamps
   (a row of English lamps under the panel for that phrase only), not stars of the fixed sky. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
/* the families of the sky, chapter 1 (The Beginning, the six days, the little front letters): each meaning star lives in exactly one */
var GS_FAMILY = {
  d1: { name: 'Day 1', stars: ['light', 'day', 'night'] },   /* a Day family: the words the Torah makes or names in that day's account (the L02.02 lesson's own day sort; the sky and the land were created in 1:1 and named on Days 2 and 3) */
  d2: { name: 'Day 2', stars: ['sky', 'a sky dome'] },
  d3: { name: 'Day 3', stars: ['land', 'a tree', 'fruit', 'a seed'] },
  d4: { name: 'Day 4', stars: ['lights in the sky'] }, d5: { name: 'Day 5', stars: [] }, d6: { name: 'Day 6', stars: [] },   /* a star joins its family on the rung that teaches it */
  w: { name: 'Waters', stars: ['water'] },   /* along the horizon, mirrored in the lake: water is in no day sort of the lesson */
  fr: { name: 'Front letters', stars: ['and', 'the', 'in', 'to', 'from'] },
  said: { name: 'What was said', stars: ['let there be'] },   /* the L02.05 lesson's sort: what was said, or what happened */
  happened: { name: 'What happened', stars: ['and there was'] },
  talk: { name: 'Talk words', stars: ['and said'] },
  num: { name: 'Numbers', stars: ['one'] },
  roots: { name: 'The Roots', stars: ['say', 'call', 'create'] },   /* chapter 2: each root star shows its three letters and its meaning */
  tails: { name: 'The Tails', stars: ['his or its', 'them or their', 'her or its', 'my', 'your (one person)', 'our', 'your (all of you)'] },   /* chapter 3 adds my, your, our, your-all (L04.02) */
  doers: { name: 'The Doers', stars: ['I did', 'we did', 'I will', 'he or it will', 'you will', 'we will'] },   /* L04.03: past shows who at the end, future at the front */
  road: { name: 'The Road to Charan', stars: ['and he went out', 'and he went', 'and he stayed the night', 'and he took', 'and he put', 'and he lay down'] },   /* L04.04: Bereishis 28:10-11 */
  shabbos: { name: 'The Seventh Day', stars: ['and He rested', 'and He blessed', 'and He made holy'] },   /* L04.04 */
  times: { name: 'The Two Times', stars: ['it happened', 'let it be'] }   /* not in the sky: the brass time-ring beside the scope (L03.03, the flip) */
};
/* Every word he is asked is one its rung's lesson (or an earlier one) teaches WITH its meaning (tests/lib/gamestars.js holds the taught list). */
var GS_BANK = {
  /* A1 First Chumash words (LK.CHU.L02.02): the lesson's seven words: light, day, night, sky, land, a tree, water */
  A1: [
    ['aim', 'אוֹר', 'light', 'd1'], ['aim', 'יוֹם', 'day', 'd1'], ['aim', 'לַיְלָה', 'night', 'd1'], ['aim', 'שָׁמַיִם', 'sky', 'd2'],
    ['aim', 'אֶרֶץ', 'land', 'd3'], ['aim', 'עֵץ', 'a tree', 'd3'], ['aim', 'מַיִם', 'water', 'w'],
    ['recall', 'אוֹר', 'light', 'd1'], ['recall', 'יוֹם', 'day', 'd1'], ['recall', 'לַיְלָה', 'night', 'd1'], ['recall', 'שָׁמַיִם', 'sky', 'd2'],
    ['recall', 'מַיִם', 'water', 'w'],
    ['trace', 'אֶרֶץ · אוֹר · שָׁמַיִם', 'light|sky|land', 'made'],
    ['trace', 'שָׁמַיִם · לַיְלָה · אֶרֶץ', 'night|sky|land', 'made'],
    ['trace', 'עֵץ · יוֹם · שָׁמַיִם', 'day|sky|a tree', 'made'],
    ['trace', 'עֵץ · שָׁמַיִם · אוֹר', 'light|sky|a tree', 'made'],
    ['trace', 'שָׁמַיִם · יוֹם · אֶרֶץ', 'day|sky|land', 'made'],
    ['trace', 'עֵץ · לַיְלָה · שָׁמַיִם', 'night|sky|a tree', 'made'],
    ['find', 'אוֹר · עֵץ · יוֹם · אֶרֶץ · לַיְלָה', '1,3,5', 'every word whose star is in Day 1'],
    ['find', 'עֵץ · יוֹם · אוֹר · אֶרֶץ', '1,4', 'every word whose star is in Day 3'],
    ['find', 'יוֹם · שָׁמַיִם · לַיְלָה · אֶרֶץ', '2', 'every word whose star is in Day 2']
  ],
  /* A2 The hook vav in front: and (LK.CHU.L02.03), on the seven words */
  A2: [
    ['front', 'וְאוֹר', 'and light', 'ו', 'light'], ['front', 'וְיוֹם', 'and day', 'ו', 'day'], ['front', 'וְלַיְלָה', 'and night', 'ו', 'night'],
    ['front', 'וְשָׁמַיִם', 'and sky', 'ו', 'sky'], ['front', 'וְאֶרֶץ', 'and land', 'ו', 'land'], ['front', 'וְעֵץ', 'and a tree', 'ו', 'a tree'],
    ['front', 'וּמַיִם', 'and water', 'ו', 'water'],
    ['trace', 'יוֹם · וְעֵץ', 'day|and|a tree', 'english'], ['trace', 'לַיְלָה · וְאֶרֶץ', 'night|and|land', 'english'],
    ['trace', 'עֵץ · וּמַיִם', 'a tree|and|water', 'english'],
    ['find', 'וְלַיְלָה · אוֹר · וּמַיִם · יוֹם · וְעֵץ', '1,3,5', 'every word with the hook ו (and) in front'],
    ['find', 'עֵץ · וְאוֹר · שָׁמַיִם · יוֹם · וְאֶרֶץ', '2,5', 'every word with the hook ו (and) in front'],
    ['find', 'לַיְלָה · מַיִם · וְיוֹם · וְשָׁמַיִם', '3,4', 'every word with the hook ו (and) in front'],
    ['find', 'מַיִם · וְיוֹם · אֶרֶץ · וְלַיְלָה · שָׁמַיִם', '2,4', 'every word with the hook ו (and) in front'],
    ['trace', 'אֶרֶץ · וּמַיִם', 'land|and|water', 'english'], ['trace', 'שָׁמַיִם · וְעֵץ', 'sky|and|a tree', 'english'],
    ['trace', 'עֵץ · וְלַיְלָה', 'a tree|and|night', 'english'], ['trace', 'מַיִם · וְאֶרֶץ', 'water|and|land', 'english'],
    ['find', 'וְאוֹר · יוֹם · וּמַיִם · לַיְלָה', '1,3', 'every word with the hook ו (and) in front'], ['find', 'עֵץ · וְשָׁמַיִם · מַיִם · וְיוֹם · וְאֶרֶץ', '2,4,5', 'every word with the hook ו (and) in front']
  ],
  /* A3 Little letters in front: the, in, to, from (LK.CHU.L02.04), on the seven words */
  A3: [
    ['front', 'הָאָרֶץ', 'the land', 'ה', 'land'], ['front', 'הַשָּׁמַיִם', 'the sky', 'ה', 'sky'], ['front', 'הַיּוֹם', 'the day', 'ה', 'day'],
    ['front', 'בַּיּוֹם', 'in the day', 'ב', 'day'], ['front', 'הָאוֹר', 'the light', 'ה', 'light'], ['front', 'לָאוֹר', 'to the light', 'ל', 'light'],
    ['front', 'בָּאָרֶץ', 'in the land', 'ב', 'land'], ['front', 'הָעֵץ', 'the tree', 'ה', 'a tree'], ['front', 'בָּעֵץ', 'in the tree', 'ב', 'a tree'],
    ['front', 'הַמַּיִם', 'the water', 'ה', 'water'], ['front', 'בַּמַּיִם', 'in the water', 'ב', 'water'], ['front', 'הַלַּיְלָה', 'the night', 'ה', 'night'],
    ['front', 'בַּלַּיְלָה', 'in the night', 'ב', 'night'], ['front', 'בַּשָּׁמַיִם', 'in the sky', 'ב', 'sky'], ['front', 'מֵעֵץ', 'from a tree', 'מ', 'a tree'],
    ['trace', 'וְהָאָרֶץ', 'and|the|land', 'english'], ['trace', 'וְהַשָּׁמַיִם', 'and|the|sky', 'english'], ['trace', 'וְהַמַּיִם', 'and|the|water', 'english'],
    ['find', 'הָאָרֶץ · מֵעֵץ · בַּיּוֹם · הַמַּיִם · לָאוֹר', '1,4', 'every word whose first letter is ה (the)'],
    ['find', 'בָּאָרֶץ · הַיּוֹם · בַּמַּיִם · מֵעֵץ', '1,3', 'every word whose first letter is ב (in)'],
    ['find', 'הָעֵץ · לָאוֹר · בַּלַּיְלָה', '2', 'every word whose first letter is ל (to)'],
    ['find', 'הַשָּׁמַיִם · מֵעֵץ · בָּעֵץ', '2', 'every word whose first letter is מ (from)']
  ],
  /* A4 Word by word (LK.CHU.L02.05): one word of a real phrase lit (only words taught by now); let there be, and there was, and said */
  A4: [
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם שְׁלִישִׁי', 'day', '5'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם רְבִיעִי', 'day', '5'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם שְׁלִישִׁי', 'and there was', '1'],
    ['lit', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם חֲמִישִׁי', 'and there was', '3'],
    ['lit', 'וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם', 'the sky', '4'],
    ['lit', 'לְהָאִיר עַל־הָאָרֶץ', 'the land', '3'],
    ['lit', 'וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ', 'the sky', '2'],
    ['lit', 'וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ', 'and the land', '3'],
    ['lit', 'וּלְכָל־חַיַּת הָאָרֶץ', 'the land', '3'],
    ['lit', 'וּלְכָל־עוֹף הַשָּׁמַיִם', 'the sky', '3'],
    ['lit', 'וְאֵד יַעֲלֶה מִן־הָאָרֶץ', 'the land', '4'],
    ['aim', 'יְהִי', 'let there be', 'said'], ['aim', 'וַיְהִי', 'and there was', 'happened'], ['aim', 'וַיֹּאמֶר', 'and said', 'talk'],
    ['trace', 'וַיְהִי · אֶרֶץ · וְעֵץ', 'and there was|land|and|a tree', 'english'],
    ['trace', 'וַיְהִי · לַיְלָה · וְאֶרֶץ', 'and there was|night|and|land', 'english'],
    ['trace', 'וַיְהִי · עֵץ · וּמַיִם', 'and there was|a tree|and|water', 'english'],
    ['find', 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם שְׁלִישִׁי', '1,3', 'every word that means "and there was"'],
    ['find', 'יְהִי · וַיְהִי · עֵץ · וַיֹּאמֶר · לַיְלָה', '2', 'the word that means "and there was"'],
    ['find', 'וַיְהִי · עֵץ · יְהִי · לַיְלָה', '3', 'the word that means "let there be"']
  ],
  /* B1 Root to meaning (LK.CHU.L03.01): the say, call and create roots. The level asks "Swing to its root". */
  B1: [
    ['aim', 'וַיֹּאמֶר', 'say', 'roots'], ['aim', 'לֵאמֹר', 'say', 'roots'], ['aim', 'וַיִּקְרָא', 'call', 'roots'],
    ['aim', 'קָרָא', 'call', 'roots'], ['aim', 'וַיִּבְרָא', 'create', 'roots'], ['aim', 'בָּרָא', 'create', 'roots'],
    ['recall', 'וַיֹּאמֶר', 'say', 'roots'], ['recall', 'לֵאמֹר', 'say', 'roots'], ['recall', 'וַיִּקְרָא', 'call', 'roots'],
    ['recall', 'קָרָא', 'call', 'roots'], ['recall', 'וַיִּבְרָא', 'create', 'roots'], ['recall', 'בָּרָא', 'create', 'roots'],
    ['find', 'וַיֹּאמֶר · וַיִּקְרָא · לֵאמֹר · וַיִּבְרָא', '1,3', 'every word with the say root'],
    ['find', 'קָרָא · בָּרָא · וַיִּקְרָא · לֵאמֹר', '1,3', 'every word with the call root'],
    ['find', 'וַיֹּאמֶר · בָּרָא · קָרָא · וַיִּבְרָא', '2,4', 'every word with the create root'],
    ['find', 'לֵאמֹר · בָּרָא · וַיִּקְרָא', '1', 'every word with the say root'],
    ['trace', 'וַיִּבְרָא', 'and|He created', 'english'], ['trace', 'וַיִּקְרָא', 'and|He called', 'english'],
    ['count', 'קָרָא · וַיֹּאמֶר · בָּרָא · לֵאמֹר', '2', 'How many words have the say root?', '2,4'], ['count', 'וַיִּבְרָא · וַיִּקְרָא · בָּרָא', '2', 'How many words have the create root?', '1,3']
  ],
  /* B2 His, her, their: the tails (LK.CHU.L03.02). The level asks "Which tail? Light its star". אֹתוֹ means him or it (the lesson's own match), not his: so it is left out of the game (review 18). */
  B2: [
    ['aim', 'לְמִינוֹ', 'his or its', 'tails'], ['aim', 'מְלַאכְתּוֹ', 'his or its', 'tails'],
    ['aim', 'אֹתָם', 'them or their', 'tails'], ['aim', 'לָהֶם', 'them or their', 'tails'], ['aim', 'לְמִינָהּ', 'her or its', 'tails'],
    ['recall', 'לְמִינָהּ', 'her or its', 'tails'], ['recall', 'לְמִינוֹ', 'his or its', 'tails'], ['recall', 'מְלַאכְתּוֹ', 'his or its', 'tails'],
    ['recall', 'אֹתָם', 'them or their', 'tails'], ['recall', 'לָהֶם', 'them or their', 'tails'],
    ['find', 'אֹתָם · הַמַּיִם · לָהֶם · שָׁמַיִם', '1,3', 'every word with a tail that means them'],
    ['find', 'מְלַאכְתּוֹ · הַמַּיִם · אֹתָם · שָׁמַיִם', '3', 'every word with a tail that means them'],
    ['find', 'שָׁמַיִם · לָהֶם · לְמִינוֹ · מַיִם', '2', 'every word with a tail that means them'],
    ['find', 'לְמִינוֹ · אֹתָם · מְלַאכְתּוֹ · שָׁמַיִם', '1,3', 'every word with a hook tail (ו)'],
    ['find', 'לָהֶם · מְלַאכְתּוֹ · לְמִינוֹ · מַיִם', '2,3', 'every word with a hook tail (ו)'],
    ['find', 'מְלַאכְתּוֹ · לְמִינוֹ · אֹתָם', '1,2', 'every word with a hook tail (ו)'],
    ['find', 'אֹתָם · לְמִינָהּ · מְלַאכְתּוֹ · לָהֶם', '2', 'every word with a dotted ה tail (her or its)'],
    ['find', 'לְמִינָהּ · מְלַאכְתּוֹ · לָהֶם', '1', 'every word with a dotted ה tail (her or its)'],
    ['count', 'אֹתָם · שָׁמַיִם · לָהֶם · הַמַּיִם', '2', 'How many words have a tail that means them?', '1,3'],
    ['count', 'לְמִינוֹ · אֹתָם · מְלַאכְתּוֹ · לְמִינָהּ', '2', 'How many words have a hook tail?', '1,3'],
    ['trace', 'לָהֶם', 'to|them', 'english'], ['trace', 'וְלָהֶם', 'and|to them', 'english']
  ],
  /* B3 Future form, past meaning: the flip (LK.CHU.L03.03). The level asks "Turn the ring to its time" (the brass time-ring). */
  B3: [
    ['aim', 'וַיֹּאמֶר', 'it happened', 'times'], ['aim', 'וַתּוֹצֵא', 'it happened', 'times'], ['aim', 'וַיַּרְא', 'it happened', 'times'],
    ['aim', 'וַיִּקְרָא', 'it happened', 'times'], ['aim', 'וַיְהִי', 'it happened', 'times'],
    ['aim', 'יְהִי', 'let it be', 'times'], ['aim', 'תּוֹצֵא', 'let it be', 'times'],
    ['recall', 'וַיֹּאמֶר', 'it happened', 'times'], ['recall', 'וַתּוֹצֵא', 'it happened', 'times'], ['recall', 'וַיַּרְא', 'it happened', 'times'],
    ['recall', 'וַיִּקְרָא', 'it happened', 'times'], ['recall', 'וַיְהִי', 'it happened', 'times'],
    ['recall', 'יְהִי', 'let it be', 'times'], ['recall', 'תּוֹצֵא', 'let it be', 'times'],
    ['count', 'וַיַּרְא · יְהִי · וַיִּקְרָא · תּוֹצֵא', '2', 'How many words have the flip (it happened)?', '1,3'],
    ['find', 'יְהִי · וַיַּרְא · תּוֹצֵא · וַיֹּאמֶר', '2,4', 'every word with the flip (it happened)'],
    ['find', 'וַיִּקְרָא · תּוֹצֵא · וַיְהִי · יְהִי', '1,3', 'every word with the flip (it happened)'],
    ['count', 'יְהִי · וַתּוֹצֵא · וַיֹּאמֶר · תּוֹצֵא', '2', 'How many words have the flip (it happened)?', '2,3'],
    ['trace', 'וַתּוֹצֵא', 'and|it brought out', 'english'], ['trace', 'וַיַּרְא', 'and|He saw', 'english']
  ],
  /* B4 Chumash words 100 (LK.CHU.L03.07): fruit, seed, one, and the sky words again */
  B4: [
    ['aim', 'פְּרִי', 'fruit', 'd3'], ['aim', 'זֶרַע', 'a seed', 'd3'], ['aim', 'אֶחָד', 'one', 'num'], ['aim', 'עֵץ', 'a tree', 'd3'],
    ['aim', 'מַיִם', 'water', 'w'], ['aim', 'רָקִיעַ', 'a sky dome', 'd2'], ['aim', 'מְאֹרֹת', 'lights in the sky', 'd4'],
    ['recall', 'פְּרִי', 'fruit', 'd3'], ['recall', 'זֶרַע', 'a seed', 'd3'], ['recall', 'אֶחָד', 'one', 'num'], ['recall', 'עֵץ', 'a tree', 'd3'],
    ['recall', 'מַיִם', 'water', 'w'], ['recall', 'רָקִיעַ', 'a sky dome', 'd2'], ['recall', 'מְאֹרֹת', 'lights in the sky', 'd4'],
    ['find', 'פְּרִי · אוֹר · זֶרַע · רָקִיעַ · עֵץ', '1,3,5', 'every word whose star is in Day 3'],
    ['find', 'מַיִם · שָׁמַיִם · הַמַּיִם · הַשָּׁמַיִם', '1,3', 'every word with water in its meaning'],
    ['find', 'עֵץ · רָקִיעַ · פְּרִי · מְאֹרֹת', '2,4', 'every word for something up in the sky'],
    ['trace', 'פְּרִי · מְאֹרֹת · רָקִיעַ', 'a sky dome|fruit|lights in the sky', 'made'],
    ['trace', 'זֶרַע · שָׁמַיִם · אוֹר', 'light|sky|a seed', 'made'],
    ['trace', 'פְּרִי · וְזֶרַע', 'fruit|and|a seed', 'english']
  ],
  /* B5 Chumash words 100, second night (LK.CHU.L03.07): the chapter's boss round. Recall only: every word by its place alone, the whole sky up. */
  B5: [
    ['recall', 'אוֹר', 'light', 'd1'], ['recall', 'יוֹם', 'day', 'd1'], ['recall', 'לַיְלָה', 'night', 'd1'], ['recall', 'שָׁמַיִם', 'sky', 'd2'],
    ['recall', 'רָקִיעַ', 'a sky dome', 'd2'], ['recall', 'אֶרֶץ', 'land', 'd3'], ['recall', 'עֵץ', 'a tree', 'd3'], ['recall', 'פְּרִי', 'fruit', 'd3'],
    ['recall', 'זֶרַע', 'a seed', 'd3'], ['recall', 'מְאֹרֹת', 'lights in the sky', 'd4'], ['recall', 'מַיִם', 'water', 'w'], ['recall', 'אֶחָד', 'one', 'num'],
    ['find', 'לַיְלָה · עֵץ · אוֹר · זֶרַע · יוֹם', '1,3,5', 'every word whose star is in Day 1'],
    ['find', 'זֶרַע · רָקִיעַ · אֶרֶץ · מְאֹרֹת', '1,3', 'every word whose star is in Day 3'],
    ['find', 'מְאֹרֹת · פְּרִי · רָקִיעַ · זֶרַע', '1', 'every word whose star is in Day 4'],
    ['find', 'אֶחָד · שָׁמַיִם · פְּרִי · רָקִיעַ', '2,4', 'every word whose star is in Day 2'],
    ['trace', 'מְאֹרֹת · אוֹר · פְּרִי', 'light|fruit|lights in the sky', 'made'],
    ['trace', 'עֵץ · רָקִיעַ · יוֹם', 'day|a sky dome|a tree', 'made'],
    ['trace', 'זֶרַע · וּפְרִי', 'a seed|and|fruit', 'english'],
    ['trace', 'מַיִם · וְעֵץ', 'water|and|a tree', 'english']
  ],
  /* C1 All the endings (LK.CHU.L04.02): whose? my, your (one), our, your (all), their. The level asks "Whose is it? Light its tail". */
  C1: [
    ['aim', 'אָחִי', 'my', 'tails'], ['aim', 'בְנִי', 'my', 'tails'], ['aim', 'אָבִי', 'my', 'tails'],
    ['aim', 'אָחִיךָ', 'your (one person)', 'tails'], ['aim', 'אָבִיךָ', 'your (one person)', 'tails'],
    ['aim', 'אָחִינוּ', 'our', 'tails'], ['aim', 'אָבִינוּ', 'our', 'tails'], ['aim', 'בְשָׂרֵנוּ', 'our', 'tails'],
    ['aim', 'אֲחִיכֶם', 'your (all of you)', 'tails'], ['aim', 'אֲבִיכֶם', 'your (all of you)', 'tails'],
    ['aim', 'אֲבִיהֶם', 'them or their', 'tails'], ['aim', 'שְׁנֵיהֶם', 'them or their', 'tails'],
    ['recall', 'אָבִי', 'my', 'tails'], ['recall', 'אָבִיךָ', 'your (one person)', 'tails'], ['recall', 'אָבִינוּ', 'our', 'tails'],
    ['recall', 'אֲבִיכֶם', 'your (all of you)', 'tails'], ['recall', 'אֲבִיהֶם', 'them or their', 'tails'],
    ['find', 'אָחִי · אָחִינוּ · בְנִי · אֲחִיכֶם', '1,3', 'every word with the my tail'],
    ['find', 'אֲבִיכֶם · אָבִינוּ · אֲבִיהֶם · אָחִינוּ', '2,4', 'every word with the our tail'],
    ['count', 'אֲחִיכֶם · אָבִיךָ · אֲבִיכֶם · אָבִי', '2', 'How many words have the tail that means "your, all of you"?', '1,3']
  ],
  /* C2 Who is doing it (LK.CHU.L04.03): past shows who at the end, future at the front. The level asks "Who is doing it?" (the who-lens first). */
  C2: [
    ['aim', 'שַׂמְתִּי', 'I did', 'doers'], ['aim', 'עָשִׂיתִי', 'I did', 'doers'], ['aim', 'רָאִינוּ', 'we did', 'doers'], ['aim', 'שָׁמָעְנוּ', 'we did', 'doers'],
    ['aim', 'אֲעַשְּׂרֶנּוּ', 'I will', 'doers'], ['aim', 'אֶעֱזׇבְךָ', 'I will', 'doers'], ['aim', 'יִרְאֶה', 'he or it will', 'doers'], ['aim', 'יִהְיֶה', 'he or it will', 'doers'],
    ['aim', 'תִּתֶּן', 'you will', 'doers'], ['aim', 'תֵּלֵךְ', 'you will', 'doers'], ['aim', 'נֵלְכָה', 'we will', 'doers'],
    ['recall', 'שַׂמְתִּי', 'I did', 'doers'], ['recall', 'רָאִינוּ', 'we did', 'doers'], ['recall', 'יִרְאֶה', 'he or it will', 'doers'],
    ['recall', 'תִּתֶּן', 'you will', 'doers'], ['recall', 'נֵלְכָה', 'we will', 'doers'],
    ['find', 'תֵּלֵךְ · שַׂמְתִּי · יִרְאֶה · עָשִׂיתִי', '2,4', 'every word with the I-did ending'],
    ['find', 'שָׁמָעְנוּ · נֵלְכָה · רָאִינוּ · יִהְיֶה', '1,3', 'every word with the we-did ending'],
    ['count', 'יִרְאֶה · תִּתֶּן · יִהְיֶה · אֲעַשְּׂרֶנּוּ', '2', 'How many words say he or it will?', '1,3'],
    ['count', 'עָשִׂיתִי · תֵּלֵךְ · אֶעֱזׇבְךָ · נֵלְכָה', '1', 'How many words say I will?', '3']
  ],
  /* C3 Familiar words alone (LK.CHU.L04.04): the road to Charan and the seventh day. No little pictures on the stars from here on. */
  C3: [
    ['aim', 'וַיֵּצֵא', 'and he went out', 'road'], ['aim', 'וַיֵּלֶךְ', 'and he went', 'road'], ['aim', 'וַיָּלֶן', 'and he stayed the night', 'road'],
    ['aim', 'וַיִּקַּח', 'and he took', 'road'], ['aim', 'וַיָּשֶׂם', 'and he put', 'road'], ['aim', 'וַיִּשְׁכַּב', 'and he lay down', 'road'],
    ['aim', 'וַיִּשְׁבֹּת', 'and He rested', 'shabbos'], ['aim', 'וַיְבָרֶךְ', 'and He blessed', 'shabbos'], ['aim', 'וַיְקַדֵּשׁ', 'and He made holy', 'shabbos'], 
    ['recall', 'וַיֵּצֵא', 'and he went out', 'road'], ['recall', 'וַיֵּלֶךְ', 'and he went', 'road'], ['recall', 'וַיִּשְׁכַּב', 'and he lay down', 'road'], ['recall', 'וַיְבָרֶךְ', 'and He blessed', 'shabbos'], ['recall', 'וַיִּשְׁבֹּת', 'and He rested', 'shabbos'],
    ['lit', 'וַיֵּצֵא יַעֲקֹב מִבְּאֵר שָׁבַע וַיֵּלֶךְ חָרָנָה', 'and he went', '5'],
    ['lit', 'וַיֵּצֵא יַעֲקֹב מִבְּאֵר שָׁבַע', 'and he went out', '1'],
    ['lit', 'וַיִּפְגַּע בַּמָּקוֹם וַיָּלֶן שָׁם', 'and he stayed the night', '3'],
    ['lit', 'וַיִּקַּח מֵאַבְנֵי הַמָּקוֹם וַיָּשֶׂם מְרַאֲשֹׁתָיו', 'and he put', '4'],
    ['find', 'וַיִּקַּח · וַיְקַדֵּשׁ · וַיָּלֶן · וַיִּשְׁבֹּת', '1,3', 'every word from the road to Charan'],
    ['find', 'וַיְבָרֶךְ · וַיֵּצֵא · מְלַאכְתּוֹ · וַיָּשֶׂם', '2,4', 'every word from the road to Charan']
  ]
};
(function () {
  function bank(id) { return function () { return GS_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [
    { id: 'A1', ask: 'Where does it live?', ch: 's1', op: 'star', skill: 'LK.CHU.L02.02', name: 'First words' },
    { id: 'A2', ask: 'Where does it live?', ch: 's1', op: 'star', skill: 'LK.CHU.L02.03', name: 'The hook letter in front' },
    { id: 'A3', ask: 'Where does it live?', ch: 's1', op: 'star', skill: 'LK.CHU.L02.04', name: 'Little letters in front' },
    { id: 'A4', ask: 'Where does it live?', ch: 's1', op: 'star', skill: 'LK.CHU.L02.05', name: 'Word by word' },
    { id: 'B1', ask: 'Swing to its root', ch: 's2', op: 'star', skill: 'LK.CHU.L03.01', name: 'Root to meaning' },
    { id: 'B2', ask: 'Which tail? Light its star', ch: 's2', op: 'star', skill: 'LK.CHU.L03.02', name: 'His, her, their' },
    { id: 'B3', ask: 'Turn the ring to its time', ch: 's2', op: 'star', skill: 'LK.CHU.L03.03', name: 'The flip' },
    { id: 'B4', ask: 'Where does it live?', ch: 's2', op: 'star', skill: 'LK.CHU.L03.07', name: 'Chumash words 100' },
    { id: 'B5', ask: 'Where does it live?', ch: 's2', op: 'star', skill: 'LK.CHU.L03.07', name: 'Chumash words 100: the long night' },
    { id: 'C1', ask: 'Whose is it? Light its tail', ch: 's3', op: 'star', skill: 'LK.CHU.L04.02', name: 'All the endings' },
    { id: 'C2', ask: 'Who is doing it?', ch: 's3', op: 'star', skill: 'LK.CHU.L04.03', name: 'Who is doing it' },
    { id: 'C3', ask: 'Where does it live?', ch: 's3', op: 'star', skill: 'LK.CHU.L04.04', name: 'Words alone' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  GC_GAMES.stars = {
    id: 'stars',
    name: 'The Star Chart',
    levels: L,
    chapters: [{ id: 's1', name: 'The Six Days' }, { id: 's2', name: 'Root Lights' }, { id: 's3', name: 'The Long Watch' }],   /* each level's ask is the panel's question: one right family per word in a level */
    families: GS_FAMILY,
    answer: function (lv, d) { return !d || d[2] == null ? null : String(d[2]); },
    target: function (grade) { return grade != null && grade <= 3 ? 6000 : grade != null && grade <= 5 ? 5000 : 4500; },
    show: function (lv, d) { return d && d[1] ? String(d[1]) : ''; },
    masters: {}   /* LK.CHU is a BOTH unit: the lesson check decides mastery (GAME-PLAN section 8, decision 2); every answer is evidence under its rung */
  };
})();
