/* v2/app/grammar/g5-14.js: Grammar Level 5, Lesson 14: Capitals for proper nouns (MECH.L05.03). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 17. Our own sentences (her rule).
   One step past Lesson 12 (common and proper nouns): here he writes the capitals himself, in names of more than one
   word and in titles.
   The rules taught (each checked against words that could break them):
   - Every proper noun starts with a capital: people, places, boats, days, months (Cody, Baltimore, Shoshana, Monday, June).
   - In a name of two words, each word gets a capital (Chesapeake Bay, Glen Avenue).
   - A title gets a capital only before the name (Captain Turner, Reb Shimon); alone it stays small (the captain).
   - The word "the" before a boat's name stays small inside a sentence (the Shoshana).
   - The first word of a sentence always gets a capital (review).
   Break cases kept out: small words inside a long name (Statue of Liberty); family words used as names (Zeidy, Abba);
   seasons; holy books and the Divine Name; titles after a name.
   Two-right test: every "Which one is written right?" set has one line with every capital right; the decoys miss one
   capital or add one. Every tap sentence is written all small except the words that are right as they are, and the
   ask is to tap each word that needs a capital, so the first word of the sentence is tapped too when it is small.
   Builds give the right word and its small twin as a decoy tile; no build starts with a name (the first tile is shown
   small), so the twin is always a wrong line.
   Who's right?: Yehuda right in Together, Avrumi in the big step, Tzvi Hirsch in the check (rotation plan in the
   3L3 HANDOFF).
   Builds on: Level 5, Lesson 12: common and proper nouns. Engine: gr-unit.js.
   Story: Book B5, the lighthouse on iron legs; weekday chapters only. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WR = 'Which one is written right?';
var NC = 'Does the bold word need a capital?', NCO = ['Yes: it is a name.', 'No: it is any one of a kind.', 'Yes: it starts the sentence.'];
var TC = 'Tap each word that needs a capital.';
var FC = 'Fix the capitals. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-14', code: 'MECH.L05.03', shufPicks: true,
  skill: 'I can put capitals on proper nouns.',
  builds: 'Level 5, Lesson 12: common and proper nouns',
  game: { game: 'case', skill: 'MECH.L05.03' },
  notRight: {"Captain Turner steered then.": "the ask is to fix this sentence as it is written, not to move its words"},   /* CHECK2 2026-12-23: orders tworight.js flags that the ask rules out */
  alt: { 'The boys left Baltimore on Sunday.': ['On Sunday the boys left Baltimore.'], 'In July we visited the lighthouse.': ['We visited the lighthouse in July.'], 'Then Captain Turner steered.': ['Captain Turner then steered.'], 'The keeper waved on Monday.': ['On Monday the keeper waved.'], 'We saw the lighthouse in Chesapeake Bay.': ['In Chesapeake Bay we saw the lighthouse.'], 'We visited Reb Shimon in May.': ['In May we visited Reb Shimon.'] },   /* other right orders (GRAM-G5-C review, 3L4): a time or place phrase moved to the front or back; FIX4 */
  photos: [['/pics/core-c45-b5-ch1.webp', 'The workboat Shoshana and the lighthouse on iron legs'], ['/pics/core-c45-b5-ch11.webp', 'Two boys read the old 1904 logbook'], ['/pics/core-c45-b5-cover.webp', 'A screwpile lighthouse in a stormy bay at night']],
  hook: { label: 'Big letter, small letter', title: 'Which one is a name?',
    pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    pair: [{ text: 'We rode the boat.' }, { text: 'We rode the <b>Shoshana</b>.' }], point: 'A name gets a capital. Any boat does not.',
    lines: ['We rode the boat.', 'We rode the <b>Shoshana</b>.'] },
  hookb: P(WR, '', ['We rode the shoshana.', 'We rode the Shoshana.', 'We rode The Shoshana.'], 1, 'The boat\'s name gets a capital: <b>Shoshana</b>. The small word <b>the</b> stays small.', { pay: 'Right capital!' }),
  warm: [
    P('What is the bold word?', 'The <b>keeper</b> climbed the stairs.', ['a common noun', 'a proper noun', 'an abstract noun'], 0, 'Any keeper: a <b>common</b> noun.'),
    P('What is the bold word?', 'Cody showed great <b>courage</b>.', ['a concrete noun', 'an abstract noun', 'not a noun'], 1, 'Courage is an idea: <b>abstract</b>.')
  ],
  teach: [
    { label: 'names get capitals', title: 'Every name gets a capital.', text: 'Cody sailed to Baltimore on Monday.',
      steps: [['A person\'s name: <b>Cody</b>.', [0], 'hA'],
        ['A place\'s name: <b>Baltimore</b>.', [3], 'hA'],
        ['A day\'s name: <b>Monday</b>.', [5], 'hA']],
      end: 'Every proper noun starts with a capital.' },
    { label: 'two words', title: 'A name of two words', text: 'We crossed Chesapeake Bay in the Shoshana.',
      steps: [['Two words in the name: two capitals.', [2, 3], 'hA'],
        ['The small word <b>the</b> stays small.', [5], 'hB'],
        ['The boat\'s name gets a capital.', [6], 'hD']],
      end: 'Each main word of a name gets a capital.' },
    { label: 'titles', title: 'A title with a name', text: 'The captain smiled. Captain Turner smiled.',
      steps: [['Alone, <b>captain</b> stays small.', [1], 'hB'],
        ['With his name, <b>Captain</b> gets a capital.', [4], 'hA'],
        ['So does his name.', [5], 'hD']],
      end: 'A title gets a capital only before a name.' },
    { label: 'Name or not?', title: 'Ask: is it a name?', text: 'In June the bay was calm.',
      steps: [['<b>June</b> is a month: a capital.', [1], 'hA'],
        ['<b>Bay</b> alone can be any bay: small.', [3], 'hB'],
        ['Check each noun: is it a name?', [1, 3], 'hD']],
      end: 'A name gets a capital. Any one of a kind stays small.' }
  ],
  we: [
    W('Who is right?', 'Which one is written right?', ['Tzvi Hirsch', 'We met the Captain at the dock.<br>Captain is important.'], ['Yehuda', 'We met Captain Turner at the dock.<br>A title with a name.'], 1, 'A title gets a capital only with the name: <b>Captain Turner</b>.', { c: ['Binyamin', 'We met captain turner at the dock.<br>Only the first word.'], hint: 'Is there a name after the title?', pay: 'Yehuda got it!' }),
    P(NC, 'We waited on the <b>dock</b> for an hour.', NCO, 1, 'Any dock: no capital.', { hint: 'Is it a name?' }),
    T('we sailed past baltimore on friday.', ['we', 'baltimore', 'friday'], TC, 'Capitals: <b>We</b> (first word), <b>Baltimore</b>, <b>Friday</b>.', { hint: 'Do not forget the first word.' }),
    B('We crossed Chesapeake Bay.', FC, 'Two words in the name: <b>Chesapeake Bay</b>.', ['bay'], { show: S('we crossed chesapeake bay.'), hint: 'Each word of the name gets a capital.' })
  ],
  levels: ['Level 1: name or not?', 'Level 2: find the capitals', 'Level 3: fix them'],
  L1: [
    P(NC, 'The boys came home on <b>tuesday</b>.', NCO, 0, 'A day\'s name gets a capital: <b>Tuesday</b>.'),
    P(NC, 'A <b>gull</b> sat on the rail.', NCO, 1, 'Any gull: no capital.'),
    P(NC, '<b>the</b> fog came in at night.', NCO, 2, 'The first word of a sentence gets a capital: <b>The</b>.'),
    P(NC, 'The boat was called the <b>shoshana</b>.', NCO, 0, 'A boat\'s name gets a capital: <b>Shoshana</b>.'),
    P(NC, 'The <b>captain</b> checked the ropes.', NCO, 1, 'Alone, captain stays small. No capital.'),
    P(NC, 'We met <b>cody</b> at the dock.', NCO, 0, 'A person\'s name gets a capital: <b>Cody</b>.'),
    T('we sailed on the shoshana with cody.', ['we', 'shoshana', 'cody'], TC, '<b>We</b> starts the sentence. <b>Shoshana</b> is a boat\'s name and <b>Cody</b> is a person\'s name.', { mark: 'find', hint: 'The first word, and every name.' }),
    T('the gulls flew over chesapeake bay in june.', ['the', 'chesapeake', 'bay', 'june'], TC, '<b>The</b> starts the sentence. <b>Chesapeake Bay</b> is the name of a place: both words. <b>June</b> is a month.', { mark: 'find', hint: 'The first word, and every name: a place, a month.' }),
    T('yehuda and the keeper rang the bell on friday.', ['yehuda', 'friday'], TC, '<b>Yehuda</b> is a name and starts the sentence. <b>Friday</b> is a day. Any keeper stays small.', { mark: 'find', hint: 'Is keeper a name, or any keeper?' })
  ],
  L2: [
    P(WR, '', ['The storm came in march.', 'The Storm came in March.', 'The storm came in March.'], 2, 'A month gets a capital: <b>March</b>. Storm stays small.'),
    P(WR, '', ['Reb Shimon lit the lamp.', 'reb Shimon lit the lamp.', 'Reb Shimon lit the Lamp.'], 0, 'A title with a name gets capitals: <b>Reb Shimon</b>. Lamp stays small.'),
    P(WR, '', ['We sailed on Chesapeake bay.', 'We sailed on Chesapeake Bay.', 'We sailed on chesapeake Bay.'], 1, 'Two words in the name, two capitals: <b>Chesapeake Bay</b>.'),
    T('in june, cody met reb shimon.', ['in', 'june', 'cody', 'reb', 'shimon'], TC, 'Capitals: <b>In</b>, <b>June</b>, <b>Cody</b>, <b>Reb Shimon</b>.'),
    T('our boys took the shoshana to baltimore.', ['our', 'shoshana', 'baltimore'], TC, 'Capitals: <b>Our</b>, <b>Shoshana</b>, <b>Baltimore</b>. The small word <b>the</b> stays small.'),
    So('Which ones need a capital?', ['Capital', 'Small'], [['monday', 0], ['harbor', 1], ['cody', 0], ['captain', 1]], 'Capital: <b>Monday, Cody</b>. Small: <b>harbor, captain</b>.')
  ],
  L3: [
    B('We met Captain Turner.', FC, 'A title with a name: <b>Captain Turner</b>.', ['captain'], { show: S('we met captain turner.') }),
    B('The boys left Baltimore on Sunday.', FC, 'Names get capitals: <b>Baltimore</b>, <b>Sunday</b>.', ['baltimore'], { show: S('the boys left baltimore on sunday.') }),
    B('In July we visited the lighthouse.', FC, 'A month gets a capital: <b>July</b>. Lighthouse stays small.', ['july'], { show: S('in july we visited the lighthouse.') }),
    B('We waved to the captain.', FC, 'Alone, <b>captain</b> stays small.', ['Captain'], { show: S('we waved to the Captain.') })
  ],
  big: { label: 'Fix the logbook page', pic: '/pics/core-c45-b5-ch11.webp', alt: 'Two boys read the old 1904 logbook',
    lines: ['<b>Nosson copied a logbook page. The capitals are wrong:</b>', 'the shoshana left baltimore. then captain turner steered. we crossed chesapeake bay. the Keeper waved on monday.'],
    steps: [
      B('The Shoshana left Baltimore.', FC, 'Capitals: the first word, the boat\'s name, the city\'s name.', ['baltimore'], { from: 'the shoshana left baltimore.', to: 'The Shoshana left Baltimore.', pay: 'Fixed!' }),
      B('Then Captain Turner steered.', FC, 'A title with a name gets capitals: <b>Captain Turner</b>.', ['captain'], { from: 'then captain turner steered.', to: 'Then Captain Turner steered.' }),
      B('We crossed Chesapeake Bay.', FC, 'Two words in the name: two capitals.', ['bay'], { from: 'we crossed chesapeake bay.', to: 'We crossed Chesapeake Bay.' }),
      B('The keeper waved on Monday.', FC, 'Keeper stays small. <b>Monday</b> gets a capital.', ['Keeper'], { from: 'the Keeper waved on monday.', to: 'The keeper waved on Monday.' }),
      W('Who is right?', 'Which word on the page stays small?', ['Yehuda', 'Monday<br>It is just a day.'], ['Avrumi', 'Keeper<br>It can be any keeper.'], 1, '<b>Keeper</b> alone can be any keeper: small.', { c: ['Binyamin', 'Bay<br>It is a short word.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>We saw the Lighthouse in chesapeake Bay.</b>',
    opts: ['Lighthouse should be small, and Chesapeake needs a capital.', 'Bay should be small.', 'Nothing. It is right.'], right: 0,
    why: 'Any lighthouse stays small. <b>Chesapeake Bay</b> is a name: two capitals.', pay: 'Sharp eyes!',
    fix: B('We saw the lighthouse in Chesapeake Bay.', 'Fix it. Build it.', 'Lighthouse small, the name with capitals.', ['chesapeake']) },
  mixed: [
    P('What is it?', '<b>The radio crackled we waited.</b>', ['a run-on', 'a fragment', 'a whole sentence'], 0, 'Two whole sentences, no stop: a <b>run-on</b>.'),
    P('Which noun is abstract?', '<b>The boys felt hope on the deck.</b>', ['boys', 'hope', 'deck'], 1, '<b>Hope</b> is a feeling.'),
    P('Which word fits the meaning?', '<b>We tied the ropes ___ the storm came.</b> (the tying came first)', ['before', 'after', 'if'], 0, 'The ropes first: <b>before</b>.'),
    P('Does it need a comma?', '<b>Cody pulled the rope and tied it.</b>', ['Yes: two whole sentences.', 'No: one subject, two verbs.', 'No: two subjects, one verb.'], 1, 'One subject, two verbs: <b>no comma</b>.')
  ],
  check: [
    P(NC, 'We left on <b>wednesday</b>.', NCO, 0, 'A day\'s name: <b>Wednesday</b>.'),
    P(NC, 'The <b>lighthouse</b> stood on iron legs.', NCO, 1, 'Any lighthouse: no capital.'),
    P(NC, '<b>a</b> gull landed on the rail.', NCO, 2, 'The first word gets a capital: <b>A</b>.'),
    P(WR, '', ['We met Cody in august.', 'We met Cody in August.', 'We met cody in August.'], 1, 'A name and a month: <b>Cody</b>, <b>August</b>.'),
    P(WR, '', ['The Captain waved to us.', 'The captain waved to us.', 'the captain waved to us.'], 1, 'Captain alone stays small. The first word gets a capital.'),
    T('on sunday, nosson rode the shoshana.', ['on', 'sunday', 'nosson', 'shoshana'], TC, 'Capitals: <b>On</b>, <b>Sunday</b>, <b>Nosson</b>, <b>Shoshana</b>.'),
    So('Which ones need a capital?', ['Capital', 'Small'], [['june', 0], ['rope', 1], ['baltimore', 0], ['keeper', 1]], 'Capital: <b>June, Baltimore</b>. Small: <b>rope, keeper</b>.'),
    B('We visited Reb Shimon in May.', FC, 'A title with a name, and a month.', ['may'], { show: S('we visited reb shimon in may.') }),
    B('The boys rode the Shoshana home.', FC, 'The boat\'s name: <b>Shoshana</b>.', ['shoshana'], { show: S('the boys rode the shoshana home.') }),
    W('Who is right?', 'Which one is written right?', ['Yehuda', 'Reb shimon read the log.<br>Only the first word of a name.'], ['Tzvi Hirsch', 'Reb Shimon read the log.<br>A title and a name, both capitals.'], 1, 'A title with a name: <b>Reb Shimon</b>.', { c: ['Avrumi', 'Reb Shimon read the Log.<br>Log is important here.'] })
  ],
  done: { say: 'I can put capitals on names!', pic: '/pics/core-c45-b5-cover.webp', alt: 'A screwpile lighthouse in a stormy bay at night',
    made: 'Nosson\'s logbook page, fixed', home: 'Write your street and city with capitals.' }
});
