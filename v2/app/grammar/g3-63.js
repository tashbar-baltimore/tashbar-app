/* v2/app/grammar/g3-63.js: Grammar Level 3, Lesson 63: Commas in a series and in dates (MECH.L03.15).
   SOURCE: skill and order from her Grade 3 grammar book (lessons 82-83; 83, the review, goes to the game). Our own sentences.
   The rules taught (growing Level 2, Lesson 13, which taught lists of things and Month day, year):
   (1) a list can be three or more actions or groups of words (bit the toast, gasped, and grinned): a comma after each but the last;
   (2) a day of the week gets a comma after it (Tuesday, March 3, 2026);
   (3) a date in the middle of a sentence gets a comma after the year too (On March 3, 2026, Shmuli ...).
   The comma before "and" (the serial comma): taught and used as in Level 2, Lesson 13, and never the point of an item: every build
   with it also takes the list without it (alt), and no pick, tap or count turns on that one comma.
   Every count choice (one, two, three) is right at least once in practice and once in the check (MISTAKES 47).
   Two-right test: every "punctuated right" pick has one right choice (the others miss a date comma, add a comma after the subject,
   or put one between two actions); every count is of date commas only; every weekday is the true weekday of its 2026 date.
   Builds (MISTAKES 65): a build that starts with On keeps its capital On (low: false), so the date cannot move to the end;
   every list build takes every order of its parts (LIST_ALT).
   Tiles: a comma is its own tile (PV.WTOK); the decoy is an extra comma tile.
   Who's right?: Yehuda (we), Avrumi (L2), Chaim (check).
   Builds on: Level 2, Lesson 13 (commas in a list and a date). Story: Shmuli's loose tooth (g1-tooth). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var PR = 'Which one is punctuated right?', HM = 'How many commas does it need?', TW = 'Tap each word a comma goes after.';
var BC = 'Build it with commas.', BD = 'Build the date with commas.', ONLY = 'Build it. Use commas only if needed.', RT = 'Which one is right? Who\'s right?';
var NC = ['Needs commas', 'No commas'];
var LISTS = [['Shmuli', ['bit the toast', 'gasped', 'grinned']], ['Eli', ['found the tooth', 'held it up', 'cheered'], 'time'], ['Abba checked', ['the floor', 'the cup', 'the jar']],
  ['I', ['bit the toast', 'felt a pop', 'gasped'], 'time'], ['We checked', ['the floor', 'the plate', 'the cup']], ['Abba', ['laughed', 'hugged me', 'made new toast']],
  ['Hop', ['hopped', 'sniffed', 'hid']], ['Eli', ['ate toast', 'drank milk', 'laughed']]];
/* a list build takes every order of its three parts, with or without the comma before and (MISTAKES 65: list parts swap and stay right);
   a list marked 'time' tells what happened first, next, last, so it keeps its one order (only the comma before and may go) */
var ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
var LIST_ALT = LISTS.reduce(function (o, L) {
  var say = function (x, ser) { return L[0] + ' ' + x[0] + ', ' + x[1] + (ser ? ', and ' : ' and ') + x[2] + '.'; };
  var n = say(L[1], true); o[n] = [];
  (L[2] === 'time' ? [[0, 1, 2]] : ORDERS).forEach(function (k) { var x = k.map(function (i) { return L[1][i]; }); [true, false].forEach(function (ser) { var t = say(x, ser); if (t !== n) o[n].push(t); }); });
  return o; }, {});
GRU({
  id: 'gr-g3-63', code: 'MECH.L03.15', shufPicks: true, game: { game: 'case', skill: 'MECH.L03.15' },
  /* CHECK2 (docs/v2-all/program/tworight.js): the 'time' lists keep their one order, by their meaning */
  oneOrder: LISTS.filter(function (L) { return L[2] === 'time'; }).reduce(function (o, L) { o[L[0] + ' ' + L[1][0] + ', ' + L[1][1] + ', and ' + L[1][2] + '.'] = 'time order: first, next, last'; return o; }, {}),
  alt: Object.assign(LIST_ALT, { 'Hop sniffed the jam and hopped away.': ['Hop hopped away and sniffed the jam.'] }),
  skill: 'I can put commas in a list of actions and in a full date.',
  builds: 'Level 2, Lesson 13: commas in a list and a date',
  photos: [['/pics/g1-tooth-p2.webp', 'Shmuli bites a slice of toast with jam and a tiny white tooth sticks out of the bite while Eli watches'], ['/pics/g1-tooth-p5.webp', 'Shmuli crawls under the table, Abba lifts the tablecloth and Eli peers into a cup, all searching'], ['/pics/g1-tooth-p7.webp', 'Eli holds up the bitten toast and points at a tiny tooth stuck in the jam while Shmuli and Abba lean in']],
  hook: { label: 'The lost tooth', title: 'Where do the <em>commas</em> go?',
    pic: '/pics/g1-tooth-p1.webp', alt: 'Shmuli, eyes crossed, wiggles a loose front tooth with his finger while Eli watches',
    pair: [{ text: 'Shmuli wiggled his tooth bit his toast and gasped.' }, { text: 'Shmuli wiggled his tooth<b>,</b> bit his toast<b>,</b> and gasped.' }], point: 'Commas keep the actions apart.',
    lines: ['<b>Shmuli had a loose tooth.</b>', 'Then he bit his toast.', 'Today: commas in lists and dates.'] },
  hookb: P(PR, '', ['Eli gasped, laughed, and clapped.', 'Eli gasped laughed and clapped.', 'Eli, gasped laughed and clapped.'], 0, 'Three actions: <b>gasped, laughed, and clapped</b>.', { pay: 'Commas!' }),
  warm: [
    P('Which word fits?', S('Shmuli has ___ loose tooth.'), ['a', 'an', 'two'], 0, 'Loose starts with l: <b>a</b> loose tooth.'),
    P(PR, '', ['May 4, 2026', 'May, 4 2026', 'May 4 2026'], 0, 'Between the day and the year: <b>May 4, 2026</b>.')
  ],
  teach: [
    { label: 'actions', title: 'A list can be <em>actions</em>.', text: 'Shmuli ate toast, drank milk, and smiled.',
      steps: [['Three actions: <b>ate toast</b>, <b>drank milk</b>, <b>smiled</b>.', [1, 2, 4, 5, 8], 'hB'], ['A comma after each one but the last.', [3, 6], 'hD']],
      end: 'Three or more actions: commas, then and.' },
    { label: 'the weekday', title: 'In a date, the weekday gets a <em>comma</em>.', text: 'He lost it on Tuesday, March 3, 2026.',
      steps: [['The day of the week: <b>Tuesday</b>. Then a comma.', [4, 5], 'hA'], ['Between the day and the year: a comma.', [8], 'hD']],
      end: 'Tuesday, March 3, 2026.' },
    { label: 'in the middle', title: 'A date in the <em>middle</em>.', text: 'On March 3, 2026, Shmuli lost a tooth.',
      steps: [['The date: <b>March 3, 2026</b>.', [1, 2, 3, 4], 'hB'], ['More words come after the year: a comma.', [5], 'hD']],
      end: 'Words after the year? Put a comma after it.' }
  ],
  we: [
    P(PR, '', ['Hop sniffed, hopped, and hid.', 'Hop sniffed hopped, and hid.', 'Hop, sniffed, hopped and hid.'], 0, 'A comma after each action but the last: <b>sniffed, hopped, and hid</b>.', { hint: 'Never a comma right after Hop.' }),
    W(RT, S('Shmuli lost it on ___.'), ['Chaim', 'Tuesday March 3, 2026. One comma is enough.'], ['Naftali', 'Tuesday, March, 3, 2026. A comma after each word.'], 2, 'After the weekday and before the year: <b>Tuesday, March 3, 2026</b>.', { c: ['Yehuda', 'Tuesday, March 3, 2026. After Tuesday and after 3.'], hint: 'Look for the weekday.', pay: 'Yehuda got it!' }),
    T('On Tuesday March 3 2026 Shmuli lost a tooth.', ['Tuesday', '3', '2026'], TW, 'After the weekday, the day and the year: <b>On Tuesday, March 3, 2026, Shmuli</b>.', { hint: 'More words come after the year.' }),
    B('Shmuli bit the toast, gasped, and grinned.', BC, 'Three actions: <b>Shmuli bit the toast, gasped, and grinned.</b>', [','], { show: S('Shmuli bit the toast gasped and grinned.'), hint: 'Find the three actions.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the right one', 'Level 3: build it'],
  L1: [
    T('Abba looked under the plate, in the cup, and on the floor.', ['plate', 'cup', 'floor'], 'Tap the three places Abba looked.', 'Three places: <b>plate, cup, floor</b>.'),
    So('Sort them. Does it need commas?', NC, [['ate toast drank milk and smiled', 0], ['ate toast and smiled', 1], ['Tuesday March 3', 0], ['in March', 1], ['Monday June 1 2026', 0], ['on Monday', 1]], 'Three actions or a full date: <b>commas</b>. Two actions, a month or a day alone: <b>no commas</b>.'),
    P(PR, '', ['Monday, June 1, 2026', 'Monday June 1, 2026', 'Monday, June, 1 2026'], 0, 'After the weekday and before the year: <b>Monday, June 1, 2026</b>.'),
    T('Shmuli grinned, Eli clapped, and Abba laughed.', ['grinned', 'clapped', 'laughed'], 'Tap the three actions.', 'Three actions: <b>grinned, clapped, laughed</b>.'),
    P(HM, S('On March 3 2026 Shmuli lost a tooth.'), ['one', 'two', 'three'], 1, 'After 3 and after 2026: <b>two</b>.'),
    P(HM, S('He lost it on March 3 2026.'), ['one', 'two', 'three'], 0, 'Between the day and the year: <b>one</b>. The date ends the sentence.')
  ],
  L2: [
    P(PR, '', ['Eli ran, slid, and fell.', 'Eli ran slid, and fell.', 'Eli, ran, slid and fell.'], 0, 'A comma after each action but the last: <b>ran, slid, and fell</b>.'),
    P(PR, '', ['On June 2, 2026 we went home.', 'On June 2, 2026, we went home.', 'On June, 2 2026, we went home.'], 1, 'Words after the year: <b>On June 2, 2026, we went home.</b>'),
    W(RT, S('Abba found it on Tuesday March 3 2026.'), ['Avrumi', 'Tuesday, March 3, 2026.'], ['Binyamin', 'Tuesday March, 3, 2026.'], 0, 'After the weekday and before the year: <b>Tuesday, March 3, 2026</b>.', { c: ['Avi', 'Tuesday, March, 3 2026.'], pay: 'Avrumi got it!' }),
    P(PR, '', ['Shmuli looked in the cup on the plate, and under the jar.', 'Shmuli looked in the cup, on the plate, and under the jar.', 'Shmuli, looked in the cup, on the plate and under the jar.'], 1, 'Three places: <b>in the cup, on the plate, and under the jar</b>.'),
    P(HM, S('On Sunday June 7 2026 we ate pancakes.'), ['two', 'three', 'four'], 1, 'After Sunday, after 7 and after 2026: <b>three</b>.'),
    P(PR, '', ['Abba wiped the table and smiled.', 'Abba wiped, the table and smiled.', 'Abba wiped the table, and, smiled.'], 0, 'Only two actions: <b>no comma</b>.')
  ],
  L3: [
    B('Eli found the tooth, held it up, and cheered.', BC, 'Three actions: <b>Eli found the tooth, held it up, and cheered.</b>', [','], { show: S('Eli found the tooth held it up and cheered.') }),
    B('Shmuli lost a tooth on Tuesday, March 3, 2026.', BD, 'After the weekday and before the year: <b>Tuesday, March 3, 2026</b>.', [','], { show: S('on Tuesday March 3 2026') }),
    B('On March 3, 2026, the tooth fell out.', BD, 'Words after the year: <b>On March 3, 2026, the tooth fell out.</b>', [','], { low: false, show: S('On March 3 2026 the tooth fell out.') }),
    B('Abba checked the floor, the cup, and the jar.', BC, 'Three places: <b>the floor, the cup, and the jar</b>.', [','], { show: S('Abba checked the floor the cup and the jar.') }),
    B('Hop sniffed the jam and hopped away.', ONLY, 'Only two actions: <b>no comma</b>.', [','], { show: S('Hop sniffed the jam and hopped away.') }),
    B('On Monday, June 1, 2026, Eli lost a tooth.', BD, 'Weekday, day, year, then more words: <b>On Monday, June 1, 2026, Eli</b>.', [','], { low: false, show: S('On Monday June 1 2026 Eli lost a tooth.') })
  ],
  big: { label: 'Shmuli\'s tooth note', pic: '/pics/g1-tooth-p8.webp', alt: 'Shmuli grins with a gap in his front teeth and holds up the tiny tooth while Eli and Abba laugh',
    lines: ['<b>Shmuli wrote about his tooth.</b>', 'Put the commas back where they go.'],
    steps: [
      B('On Tuesday, March 3, 2026, my tooth came out.', 'Fix the first sentence.', 'Weekday, day, year, then more words: <b>On Tuesday, March 3, 2026, my</b>.', [','], { low: false, from: 'On Tuesday March 3 2026 my tooth came out.', to: 'On Tuesday, March 3, 2026, my tooth came out.' }),
      B('I bit the toast, felt a pop, and gasped.', 'Fix the next one.', 'Three actions: <b>I bit the toast, felt a pop, and gasped.</b>', [','], { from: 'I bit the toast felt a pop and gasped.', to: 'I bit the toast, felt a pop, and gasped.' }),
      B('We checked the floor, the plate, and the cup.', 'Fix the next one.', 'Three places: <b>the floor, the plate, and the cup</b>.', [','], { from: 'We checked the floor the plate and the cup.', to: 'We checked the floor, the plate, and the cup.' }),
      B('Eli found it in the jam!', 'Does this one need a comma?', 'No list and no date: <b>no comma</b>.', [','], { from: 'Eli found it in the jam!', to: 'Eli found it in the jam!' }),
      B('Abba laughed, hugged me, and made new toast.', 'Fix the last one.', 'Three actions: <b>Abba laughed, hugged me, and made new toast.</b>', [','], { from: 'Abba laughed hugged me and made new toast.', to: 'Abba laughed, hugged me, and made new toast.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote a date. What went wrong?', wrote: 'On May 9, 2026 Dovid lost a tooth.',
    opts: ['More words come after 2026: put a comma after it.', 'May needs a small letter.', 'A comma goes after May.'], right: 0,
    why: 'Words after the year: <b>On May 9, 2026, Dovid lost a tooth.</b>', pay: 'A comma!',
    fix: B('On May 9, 2026, Dovid lost a tooth.', BD, 'Words after the year: <b>On May 9, 2026, Dovid lost a tooth.</b>', [','], { low: false, show: S('On May 9, 2026 Dovid lost a tooth.') }) },
  mixed: [
    P('Which word is the adjective?', S('Shmuli has a tiny tooth.'), ['has', 'tiny', 'tooth'], 1, 'What kind of tooth? <b>Tiny</b>.'),
    P('Which word fits?', S('Eli ate ___ apple.'), ['a', 'an', 'two'], 1, 'Apple starts with a: <b>an</b> apple.'),
    P('Which word fits?', S('The jar lost ___ lid.'), ['it\'s', 'its', 'it'], 1, 'Whose lid: <b>its</b>.'),
    P('Which contraction fits?', S('___ a funny day! (It is)'), ['It\'s', 'Its', 'It\'ll'], 0, 'It is: <b>It\'s</b>.')
  ],
  check: [
    P(PR, '', ['Eli washed, dried, and packed the cups.', 'Eli washed dried and packed the cups.', 'Eli washed dried, and, packed the cups.'], 0, 'Three actions: <b>washed, dried, and packed</b>.'),
    T('Shmuli lost it on Tuesday March 3 2026.', ['Tuesday', '3'], TW, 'After Tuesday and after 3: <b>Tuesday, March 3, 2026</b>. The date ends the sentence.'),
    B('Hop hopped, sniffed, and hid.', BC, 'Three actions: <b>Hop hopped, sniffed, and hid.</b>', [','], { show: S('Hop hopped sniffed and hid.') }),
    P(HM, S('We went to the park on June 5 2026.'), ['one', 'two', 'three'], 0, 'Between the day and the year: <b>one</b>. The date ends the sentence.'),
    W(RT, S('Abba wrote the date: Monday June 1 2026'), ['Naftali', 'Monday June 1, 2026.'], ['Chaim', 'Monday, June 1, 2026.'], 1, 'After the weekday and before the year: <b>Monday, June 1, 2026</b>.', { c: ['Yehuda', 'Monday, June, 1, 2026.'] }),
    So('Sort them. Does it need commas?', NC, [['swept dusted and mopped', 0], ['swept and mopped', 1], ['Sunday May 3', 0], ['in May', 1], ['Friday May 8 2026', 0], ['on Friday', 1]], 'Three actions or a full date: <b>commas</b>. Two actions, a month or a day alone: <b>no commas</b>.'),
    P(HM, S('On Friday May 8 2026 Hop ate jam.'), ['one', 'two', 'three'], 2, 'After Friday, after 8 and after 2026: <b>three</b>.'),
    B('On Sunday, May 3, 2026, Eli read a book.', BD, 'Weekday, day, year, then more words: <b>On Sunday, May 3, 2026, Eli</b>.', [','], { low: false, show: S('On Sunday May 3 2026 Eli read a book.') }),
    T('On June 2 2026 Shmuli grinned.', ['2', '2026'], TW, 'Between the day and the year, and after the year: <b>On June 2, 2026, Shmuli</b>.'),
    P(PR, '', ['Shmuli smiled and showed the gap.', 'Shmuli smiled, and showed the gap.', 'Shmuli, smiled and showed the gap.'], 0, 'Only two actions: <b>no comma</b>.'),
    B('Eli ate toast, drank milk, and laughed.', BC, 'Three actions: <b>Eli ate toast, drank milk, and laughed.</b>', [','], { show: S('Eli ate toast drank milk and laughed.') }),
    P(HM, S('He lost it on Friday May 8 2026.'), ['one', 'two', 'three'], 1, 'After Friday and after 8: <b>two</b>. The date ends the sentence.')
  ],
  done: { say: 'I can put commas in lists and dates!', pic: '/pics/g1-tooth-cover.webp', alt: 'Shmuli grins at the table showing a gap in his front teeth while Eli looks amazed',
    made: 'Shmuli\'s tooth note', home: 'Write today\'s date with the day of the week.' }
});
