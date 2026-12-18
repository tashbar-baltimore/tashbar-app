/* v2/app/grammar/g4-23.js: Grammar Level 4, Lesson 23: My, his, our, their (possessive pronouns, GRAM.L04.22). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - A possessive pronoun tells who owns it, in place of a name: Cody's map = his map; the boys' boat = their boat.
   - Before a thing: my, his, its, our, their (my lamp). Alone, at the end: mine, his, ours, theirs (The lamp is mine).
   - These never take an apostrophe: its, ours, theirs (it's means it is; there is no our's or their's).
   Left out on purpose: her, hers (not in this app's stories); your, yours (you is left out of this unit);
   whose. "his" is the same word both ways, so no item asks which kind "his" is.
   Builds on: Level 4, Lesson 11: apostrophe or plain plural (Cody's map).
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (the old logbook, whose is what). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?';
var TW = 'Tap every word that is wrong.';
var OWN = 'Tap every word that tells who owns.';
var PB = 'Build it. Use the right word.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"The book is ours now.":["Now the book is ours.","The book is now ours."]},
  id: 'gr-g4-23', shufPicks: true, code: 'GRAM.L04.22',
  skill: 'I can use my, his, our and their.',
  builds: 'Level 4, Lesson 11: apostrophe or plain plural',
  game: { game: 'switch-yard', skill: 'GRAM.L04.22' },
  alt: {},
  photos: [['/pics/core-c45-b5-ch11.webp', 'Two boys read the old 1904 logbook'], ['/pics/core-c45-b5-ch8.webp', 'Reb Shimon tells his story; the old logbook on the table'], ['/pics/core-c45-b5-ch5.webp', 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch']],
  hook: { label: 'Whose is it?', title: 'A word for <em>who owns it</em>',
    pic: '/pics/core-c45-b5-ch11.webp', alt: 'Two boys read the old 1904 logbook',
    pair: [{ text: '<b>Reb Shimon\'s</b> log is old.' }, { text: '<b>His</b> log is old.' }], point: '<b>His</b> takes the place of <b>Reb Shimon\'s</b>. It tells who owns the log.',
    lines: ['<b>Reb Shimon\'s</b> log is old.', '<b>His</b> log is old.', 'Today: my, his, its, our, their.'] },
  hookb: P('Which word fits?', '<b>The boys found a map. It was ___ map now.</b> (the boys kept it)', ['their', 'his', 'my'], 0, 'The boys own it: <b>their</b> map.', { pay: 'Their map!' }),
  warm: [
    P('Which word fits?', '<b>___ map was torn.</b> (one boy, Cody)', ['Codys', 'Cody\'s', 'Codys\''], 1, 'One boy owns it: <b>Cody\'s</b>.'),
    T('He row, and they rests.', ['row', 'rests'], 'Tap every verb that is wrong.', '<b>He rows</b>. <b>They rest</b>.')
  ],
  teach: [
    { label: 'before a thing', title: 'Before a thing: <em>my, our, their</em>', text: 'Cody has his lamp, and we have our map.',
      steps: [['<b>His lamp</b>: the lamp is Cody\'s.', [2, 3], 'hA'], ['<b>Our map</b>: the map is ours.', [8, 9], 'hB'], ['The word tells who owns the thing.', []]],
      end: 'My, his, its, our, their: before a thing.' },
    { label: 'alone', title: '<em>Mine, ours, theirs</em> stand alone.', text: 'The lamp is mine. The boat is theirs.',
      steps: [['<b>Mine</b>: no thing after it.', [3], 'hA'], ['<b>Theirs</b>: no thing after it.', [8], 'hB'], ['Alone at the end: mine, his, ours, theirs.', []]],
      end: 'Mine, ours, theirs: alone, at the end.' },
    { label: 'no mark', title: 'These words never take an <em>apostrophe</em>.', text: 'The boat lost its sail. The sail is ours.',
      steps: [['<b>Its sail</b>: no apostrophe.', [3, 4], 'hA'], ['<b>Ours</b>: no apostrophe.', [9], 'hB'], ['It\'s means it is. Its means it owns.', []]],
      end: 'Its, ours, theirs: no apostrophe.' }
  ],
  we: [
    P(FIT, '<b>Nosson lost ___ hat.</b> (his own hat)', ['their', 'his', 'our'], 1, 'Nosson owns it: <b>his</b> hat.', { hint: 'Who owns the hat?' }),
    T('We packed our bags, and the boys packed their food.', ['our', 'their'], OWN, '<b>Our</b> bags. <b>Their</b> food.', { hint: 'Who owns each thing?' }),
    B('The map is mine.', PB, 'Alone at the end: <b>mine</b>.', ['my'], { show: S('The map is ___. (my or mine)'), hint: 'Nothing comes after it.' }),
    W('Who is right?', '<b>The boat lost ___ sail.</b> (the sail on the boat)', ['Yehuda', 'it\'s'], ['Avrumi', 'its'], 1, 'The boat owns the sail: <b>its</b>, no apostrophe.', { c: ['Binyamin', 'their'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: who owns it?', 'Level 2: before a thing, or alone', 'Level 3: build and fix'],
  L1: [
    P(FIT, '<b>The boys rowed ___ boat.</b> (the boys own the boat)', ['his', 'their', 'my'], 1, 'The boys own it: <b>their</b> boat.'),
    P(FIT, '<b>Reb Shimon lit ___ lamp.</b> (his own lamp)', ['his', 'our', 'their'], 0, 'Reb Shimon owns it: <b>his</b> lamp.'),
    P(FIT, '<b>We ate ___ lunch on the rocks.</b> (we brought it)', ['their', 'his', 'our'], 2, 'We own it: <b>our</b> lunch.'),
    P(FIT, '<b>I lost my coat. Then I found ___ coat on the stairs.</b>', ['my', 'our', 'their'], 0, 'I own it: <b>my</b> coat.'),
    P(FIT, '<b>The gull flapped ___ wings.</b> (the gull has two wings)', ['it\'s', 'its', 'their'], 1, 'The gull owns them: <b>its</b> wings, no apostrophe.'),
    P(FIT, '<b>Cody and Dovid fed ___ fish.</b> (the two boys own the fish)', ['his', 'our', 'their'], 2, 'Two boys own them: <b>their</b> fish.')
  ],
  L2: [
    P(FIT, '<b>This lamp is ___.</b>', ['my', 'mine', 'mine\'s'], 1, 'Alone at the end: <b>mine</b>.'),
    T('The sail is our\'s, and the boat is their\'s.', ['our\'s', 'their\'s'], TW, 'No apostrophe: <b>ours</b>, <b>theirs</b>.'),
    P(FIT, '<b>The big boat is ___.</b>', ['their', 'theirs', 'their\'s'], 1, 'Alone at the end: <b>theirs</b>.'),
    P(FIT, '<b>Come in, because ___ cold outside.</b>', ['its', 'it\'s', 'theirs'], 1, 'It is cold: <b>it\'s</b>. The apostrophe stands for the missing i.'),
    T('This is mine map, and that bag is my.', ['mine', 'my'], TW, 'Before a thing: <b>my map</b>. Alone: <b>is mine</b>.'),
    P(FIT, '<b>That rope is ___.</b>', ['our', 'ours', 'our\'s'], 1, 'Alone at the end: <b>ours</b>.')
  ],
  L3: [
    B('Cody fixed his net.', PB, 'Cody owns it: <b>his</b> net.', ['their'], { show: S('Cody fixed ___ net. (his or their; it is his own net)') }),
    B('The boys cleaned their boat.', PB, 'The boys own it: <b>their</b> boat.', ['theirs'], { show: S('The boys cleaned ___ boat. (their or theirs; the boys own it)') }),
    B('The blue coat is mine.', PB, 'Alone at the end: <b>mine</b>.', ['my'], { show: S('The blue coat is ___. (my or mine)') }),
    B('The bell lost its rope.', PB, 'No apostrophe: <b>its</b> rope.', ['it\'s'], { show: S('The bell lost ___ rope. (its or it\'s; the rope on the bell)') }),
    B('We packed our bags.', PB, 'We own them: <b>our</b> bags.', ['ours'], { show: S('We packed ___ bags. (our or ours; we own them)') }),
    B('The old map is theirs.', PB, 'Alone, no apostrophe: <b>theirs</b>.', ['their\'s'], { show: S('The old map is ___. (theirs or their\'s)') })
  ],
  big: { label: 'Fix the log page', pic: '/pics/core-c45-b5-ch8.webp', alt: 'Reb Shimon tells his story; the old logbook on the table',
    lines: ['<b>Tzvi Hirsch wrote in the log:</b>', 'The boys found an old book. It\'s cover was torn. The book is our\'s now. Reb Shimon read his notes to us.'],
    steps: [
      T('The boys found an old book. It\'s cover was torn. The book is our\'s now. Reb Shimon read his notes to us.', ['It\'s', 'our\'s'], 'Tap the 2 words that are wrong.', '<b>Its cover</b> and <b>ours</b>: no apostrophe. <b>His notes</b> is right.', { pay: 'Both!' }),
      B('Its cover was torn.', 'Fix it. No apostrophe.', 'The book owns the cover: <b>its</b>.', ['It\'s'], { from: 'It\'s cover was torn.', to: 'Its cover was torn.' }),
      B('The book is ours now.', 'Fix it. No apostrophe.', 'Alone at the end: <b>ours</b>.', ['our\'s'], { from: 'The book is our\'s now.', to: 'The book is ours now.' }),
      B('Reb Shimon read his notes to us.', 'Build the line that was right.', '<b>His notes</b>: Reb Shimon owns them.', ['their'], { to: 'Reb Shimon read his notes to us.' }),
      B('The book is theirs too.', 'Add the end. Theirs or their?', 'Alone at the end: <b>theirs</b>.', ['their'], { to: '*', show: S('The book is ___ too. (their or theirs)') })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>The gull hurt it\'s wing.</b>',
    opts: ['It\'s means it is. The gull owns the wing: its.', 'It should be the gull hurt they wing.', 'Nothing is wrong with it.'], right: 0,
    why: 'Who owns the wing? The gull: <b>its wing</b>.', pay: 'Its wing!',
    fix: B('The gull hurt its wing.', 'Fix it. Build it.', 'No apostrophe: <b>its</b>.', ['it\'s']) },
  mixed: [
    P('Which verb fits?', '<b>They ___ hungry.</b>', ['is', 'are', 'am'], 1, '<b>They are</b>.'),
    P('Which pronoun fits?', '<b>Reb Shimon thanked Cody and ___.</b>', ['I', 'we', 'me'], 2, 'Cover <b>Cody and</b>: <b>thanked me</b>.'),
    P('Which word fits?', '<b>The ___ boat was fast.</b> (one captain)', ['captains', 'captain\'s', 'captains\''], 1, 'One captain owns it: <b>captain\'s</b>.')
  ],
  check: [
    P(FIT, '<b>Dovid washed ___ hands.</b> (his own hands)', ['his', 'their', 'our'], 0, 'Dovid owns them: <b>his</b> hands.'),
    T('The boys lost their oars, and we lost our rope.', ['their', 'our'], OWN, '<b>Their</b> oars. <b>Our</b> rope.'),
    B('The red boat is ours.', PB, 'Alone, no apostrophe: <b>ours</b>.', ['our\'s'], { show: S('The red boat is ___. (ours or our\'s)') }),
    P(FIT, '<b>The lamp lost ___ glass.</b> (the glass on the lamp)', ['it\'s', 'their', 'its'], 2, 'The lamp owns it: <b>its</b>.'),
    W('Who is right?', '<b>The old map is ___.</b>', ['Tzvi Hirsch', 'their'], ['Yehuda', 'their\'s'], 2, 'Alone, no apostrophe: <b>theirs</b>.', { c: ['Avrumi', 'theirs'] }),
    P(FIT, '<b>We sat in ___ seats.</b> (we own the seats)', ['their', 'our', 'ours'], 1, 'We own them: <b>our</b> seats.'),
    T('That hat is my, and this coat is mine\'s.', ['my', 'mine\'s'], TW, 'Alone at the end, both times: <b>mine</b>. No apostrophe.'),
    P(FIT, '<b>The boys hung ___ coats up.</b> (the boys own the coats)', ['his', 'their', 'theirs'], 1, 'The boys own them: <b>their</b> coats.'),
    B('I lost my glove.', PB, 'Before a thing: <b>my</b> glove.', ['mine'], { show: S('I lost ___ glove. (my or mine; my own glove)') }),
    P(FIT, '<b>This seat is ___.</b>', ['mine', 'my', 'mine\'s'], 0, 'Alone at the end: <b>mine</b>.'),
    W('Who is right?', '<b>Reb Shimon opened ___ book.</b> (his own book)', ['Yehuda', 'his'], ['Binyamin', 'their'], 0, 'Reb Shimon owns it: <b>his</b>.', { c: ['Dovid', 'our'] }),
    P(FIT, '<b>The dock lost ___ rope.</b> (the rope on the dock)', ['its', 'it\'s', 'their'], 0, 'The dock owns it: <b>its</b>.')
  ],
  done: { say: 'I can use my, his, our and their!', pic: '/pics/core-c45-b5-ch5.webp', alt: 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch',
    made: 'The log page, fixed', home: 'Point to three things at home. Say whose each one is.' }
});
