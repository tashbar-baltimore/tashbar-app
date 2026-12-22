/* v2/app/grammar/g5-12.js: Grammar Level 5, Lesson 12: Common and proper nouns (GRAM.L05.10). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 15. Our own sentences (her rule).
   One step past Level 4 nouns (a noun names a person, place or thing): here he tells a noun that can be any one of a
   kind from one that is the special name of one.
   The rules taught (each checked against words that could break them):
   - A common noun names any one of a kind (boat, bay, captain, day). It has no capital inside a sentence.
   - A proper noun is the name of one special person, place, boat, day or month (Nosson, Chesapeake Bay, the Shoshana,
     Tuesday, June). Every main word of it starts with a capital.
   - A title is part of a proper noun only with the name (Captain Turner); alone it is common (the captain).
   Break cases kept out: family words that work as names (Zeidy, Abba: never sorted); seasons (never sorted);
   names of holy books and the Divine Name (never); a word that is a name only sometimes (Rose, Bill).
   Two-right test: every sort word fits one pile only, read against both rules; every "Which noun is proper?" set has one
   proper noun, and decoys are common nouns or verbs; taps name only one-word proper nouns, so no tap is half right.
   Who's right?: Tzvi Hirsch right in Together, Yehuda in the big step, Binyamin in the check (rotation plan in the
   3L3 HANDOFF: nobody wrong 3 times in a row across g5-10..15, every face right once).
   Builds on: Level 5, Lesson 3: subjects and predicates (the subject is often a noun). Engine: gr-unit.js.
   Story: Book B5, the lighthouse on iron legs (the workboat Shoshana, Reb Shimon, Captain Turner, Cody, Chesapeake
   Bay); weekday chapters only. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TCN = 'Tap the 2 common nouns.';
var CP = 'What is the bold word?', CPO = ['a common noun', 'a proper noun', 'not a noun'];
var WP = 'Which noun is proper?';
var NM = 'Use the name. Build it.';
var sp = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-12', code: 'GRAM.L05.10', shufPicks: true,
  skill: 'I can tell a common noun from a proper noun.',
  builds: 'Level 5, Lesson 3: subjects and predicates',
  game: { game: 'switch-yard', skill: 'GRAM.L05.10' },
  alt: { 'The storm came on Tuesday.': ['On Tuesday the storm came.'], 'We got home on Thursday.': ['On Thursday we got home.'] },   /* other right orders (GRAM-G5-C review, 3L4): a time or place phrase moved to the front or back; FIX4 */
  photos: [['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys; Cody beside him'], ['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-cover.webp', 'A screwpile lighthouse in a stormy bay at night']],
  hook: { label: 'Any one, or that one?', title: 'A boat, or the Shoshana?',
    pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    pair: [{ text: 'A man spoke on the radio.' }, { text: '<b>Reb Shimon</b> spoke on the radio.' }], point: 'A name tells you exactly who.',
    lines: ['A man spoke on the radio.', '<b>Reb Shimon</b> spoke on the radio.'] },
  hookb: P(WP, '<b>Reb Shimon spoke on the radio.</b>', ['Reb Shimon', 'radio', 'spoke'], 0, '<b>Reb Shimon</b> is the name of one man.', { pay: 'Exactly who!' }),
  warm: [
    P('What is compound here?', '<b>The captain and the boys shook hands.</b>', ['the subject', 'the predicate', 'nothing'], 0, 'Two subjects share one verb: a compound <b>subject</b>.'),
    P('What is it?', '<b>Waited on the iron deck.</b>', ['a run-on', 'a fragment', 'a whole sentence'], 1, 'Who waited? A <b>fragment</b>.')
  ],
  teach: [
    { label: 'common or proper', title: 'Any one, or one special one?', text: 'The boy rode a boat. Nosson rode the Shoshana.',
      steps: [['<b>Boy</b> and <b>boat</b> can be any boy, any boat.', [1, 4], 'hB'],
        ['<b>Nosson</b> and <b>Shoshana</b> name one special one.', [6, 9], 'hA'],
        ['A proper noun starts with a capital.', [6, 9], 'hD']],
      end: 'Common: any one of a kind. Proper: one special name.' },
    { label: 'every word', title: 'Every word of the name', text: 'We crossed the bay. We crossed Chesapeake Bay.',
      steps: [['<b>The bay</b> can be any bay.', [3], 'hB'],
        ['<b>Chesapeake Bay</b> is one special bay.', [7, 8], 'hA'],
        ['Each main word of the name gets a capital.', [7, 8], 'hD']],
      end: 'A name of two words has two capitals.' },
    { label: 'titles', title: 'A title with a name', text: 'The captain waved. Captain Turner waved.',
      steps: [['<b>The captain</b> can be any captain.', [1], 'hB'],
        ['<b>Captain Turner</b> is one man\'s name.', [4, 5], 'hA'],
        ['The title is part of the name.', [4], 'hD']],
      end: 'A title is proper only with the name.' },
    { label: 'days and months', title: 'Days and months', text: 'On Tuesday the boys went home in June.',
      steps: [['<b>Tuesday</b> names one day of the week.', [1], 'hA'],
        ['<b>June</b> names one month.', [7], 'hA'],
        ['<b>Boys</b> can be any boys.', [3], 'hB']],
      end: 'Days and months are proper nouns.' }
  ],
  we: [
    W('Who is right?', 'Which one is a proper noun?', ['Avrumi', 'Lighthouse<br>It is one big building.'], ['Tzvi Hirsch', 'Baltimore<br>It is the name of one city.'], 1, '<b>Baltimore</b> is the name of one city. A lighthouse can be any lighthouse.', { c: ['Binyamin', 'Captain<br>A captain is important.'], hint: 'Is it a name?', pay: 'Tzvi Hirsch got it!' }),
    P(CP, 'The <b>radio</b> crackled all night.', CPO, 0, 'Any radio: a <b>common</b> noun.', { hint: 'Is it a name?' }),
    So('Sort the nouns.', ['Common', 'Proper'], [['lighthouse', 0], ['Cody', 1], ['bay', 0], ['Tuesday', 1]], 'Common: <b>lighthouse, bay</b>. Proper: <b>Cody, Tuesday</b>.', { hint: 'A name of one special one is proper.' }),
    B('Captain Turner waved.', NM, 'His name: <b>Captain Turner</b>.', ['captain'], { show: sp('The captain waved. (His name is Captain Turner.)'), hint: 'Use his name.' })
  ],
  levels: ['Level 1: common or proper?', 'Level 2: find the proper noun', 'Level 3: use the name'],
  L1: [
    P(CP, 'We tied up at the <b>dock</b>.', CPO, 0, 'Any dock: <b>common</b>.'),
    P(CP, 'We sailed on the <b>Shoshana</b>.', CPO, 1, 'The name of one boat: <b>proper</b>.'),
    P(CP, 'The boys <b>sailed</b> home.', CPO, 2, '<b>Sailed</b> is what they did: a verb, <b>not a noun</b>.'),
    P(CP, 'We came back on <b>Thursday</b>.', CPO, 1, 'The name of one day: <b>proper</b>.'),
    P(CP, 'The <b>keeper</b> wrote in the log.', CPO, 0, 'Any keeper: <b>common</b>.'),
    So('Sort the nouns.', ['Common', 'Proper'], [['captain', 0], ['Chesapeake Bay', 1], ['logbook', 0], ['June', 1], ['gull', 0], ['Reb Shimon', 1]], 'Common: <b>captain, logbook, gull</b>. Proper: <b>Chesapeake Bay, June, Reb Shimon</b>.'),
    T('Reb Shimon took the boys to the lighthouse.', ['boys', 'lighthouse'], TCN, 'Any boys, any lighthouse: <b>boys</b> and <b>lighthouse</b> are common. <b>Reb Shimon</b> is a name: proper.', { mark: 'find', hint: 'A common noun is any one of a kind. Names are proper.' }),
    T('Cody fixed the radio and the lamp on the Shoshana.', ['radio', 'lamp'], TCN, 'Any radio, any lamp: common. <b>Cody</b> and <b>Shoshana</b> are names: proper.', { mark: 'find', hint: 'A common noun is any one of a kind. Names are proper.' })
  ],
  L2: [
    P(WP, '<b>Cody carried the rope to the deck.</b>', ['Cody', 'rope', 'deck'], 0, '<b>Cody</b> is a name.'),
    P(WP, '<b>The boat left Baltimore at dawn.</b>', ['boat', 'Baltimore', 'dawn'], 1, '<b>Baltimore</b> is the name of one city.'),
    P(WP, '<b>The boys met Captain Turner at the dock.</b>', ['boys', 'dock', 'Captain Turner'], 2, '<b>Captain Turner</b>: a title with a name.'),
    P(WP, '<b>In March, the ice melted on the bay.</b>', ['ice', 'March', 'bay'], 1, '<b>March</b> is the name of one month.'),
    T('On Monday, Cody sailed to Baltimore.', ['Monday', 'Cody', 'Baltimore'], 'Tap every proper noun.', 'Proper: <b>Monday</b>, <b>Cody</b>, <b>Baltimore</b>.'),
    T('Nosson saw a gull near the Shoshana.', ['Nosson', 'Shoshana'], 'Tap every proper noun.', 'Proper: <b>Nosson</b> and <b>Shoshana</b>. A gull can be any gull.'),
    T('On Friday the crew cleaned the deck near Thomas Point.', ['crew', 'deck'], TCN, 'Any crew, any deck: common. <b>Friday</b> and <b>Thomas Point</b> are names: proper.', { mark: 'find', hint: 'A common noun is any one of a kind. Names are proper.' })
  ],
  L3: [
    B('We sailed on the Shoshana.', NM, 'The boat\'s name: <b>the Shoshana</b>.', ['boat'], { show: sp('We sailed on the boat. (Its name is the Shoshana.)') }),
    B('Reb Shimon lit the lamp.', NM, 'The keeper\'s name: <b>Reb Shimon</b>.', ['keeper'], { show: sp('The keeper lit the lamp. (His name is Reb Shimon.)') }),
    B('We crossed Chesapeake Bay.', NM, 'The bay\'s name: <b>Chesapeake Bay</b>.', ['bay'], { show: sp('We crossed the bay. (Its name is Chesapeake Bay.)') }),
    B('The storm came on Tuesday.', NM, 'The day\'s name: <b>Tuesday</b>.', ['day'], { show: sp('The storm came on a day. (The day was Tuesday.)') })
  ],
  big: { label: 'Make the trip notes exact', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    lines: ['<b>Nosson\'s trip notes, with the names on the side:</b>', 'We left a city. (Baltimore) A captain met us. (Captain Turner) His boy held the rope. (Cody) We got home on a day. (Thursday)'],
    steps: [
      B('We left Baltimore.', NM, 'The city\'s name: <b>Baltimore</b>.', ['city'], { from: 'We left a city.', to: 'We left Baltimore.', pay: 'Exact!' }),
      B('Captain Turner met us.', NM, 'A title with a name: <b>Captain Turner</b>.', ['captain'], { from: 'A captain met us.', to: 'Captain Turner met us.' }),
      B('Cody held the rope.', NM, 'His name: <b>Cody</b>.', ['boy'], { from: 'His boy held the rope.', to: 'Cody held the rope.' }),
      B('We got home on Thursday.', NM, 'The day\'s name: <b>Thursday</b>.', ['day'], { from: 'We got home on a day.', to: 'We got home on Thursday.' }),
      W('Who is right?', 'Which word in the notes is a common noun?', ['Tzvi Hirsch', 'Baltimore<br>It is a big place.'], ['Yehuda', 'Rope<br>It can be any rope.'], 1, '<b>Rope</b> can be any rope: a common noun.', { c: ['Avrumi', 'Thursday<br>Every week has one.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi sorted these. What went wrong?', wrote: 'Avrumi wrote: <b>Proper nouns: Cody, captain, Baltimore</b>',
    opts: ['Captain alone is common.', 'Cody is common.', 'Nothing. It is right.'], right: 0,
    why: 'Alone, <b>captain</b> can be any captain. It is proper only with a name: <b>Captain Turner</b>.', pay: 'Sharp!',
    fix: B('Captain Turner steered the boat.', 'Use the name. Build it.', 'A title with a name is proper.', ['captain']) },
  mixed: [
    P('What is it?', '<b>The radio crackled Reb Shimon answered.</b>', ['a run-on', 'a fragment', 'a whole sentence'], 0, 'Two whole sentences, no stop: a <b>run-on</b>.'),
    P('What is it?', '<b>Cody coiled the rope on the deck.</b>', ['a run-on', 'a fragment', 'a whole sentence'], 2, 'A subject, a verb, a whole thought: <b>a whole sentence</b>.'),
    P('Which word fits the meaning?', '<b>We rang the bell ___ the fog came in.</b> (the same time)', ['when', 'before', 'because'], 0, 'At the same time: <b>when</b>.'),
    P('Which one says it all, with no repeats?', '<b>The boat was small. The boat was fast.</b>', ['The boat was small.', 'The boat was small and fast.', 'The boat was small, the boat was fast.'], 1, '<b>The boat was small and fast.</b>'),
    P('Does it need a comma?', '<b>The fog was thick but the light was bright.</b>', ['Yes: two whole sentences.', 'No: one subject, two verbs.', 'No: two subjects, one verb.'], 0, 'Both sides are whole: a comma before <b>but</b>.')
  ],
  check: [
    P(CP, 'The <b>gulls</b> cried over the water.', CPO, 0, 'Any gulls: <b>common</b>.'),
    P(CP, 'We left on <b>Monday</b>.', CPO, 1, 'One day\'s name: <b>proper</b>.'),
    P(CP, 'The boat <b>rocked</b> in the waves.', CPO, 2, 'A verb: <b>not a noun</b>.'),
    P(WP, '<b>The keeper took Nosson up the stairs.</b>', ['keeper', 'Nosson', 'stairs'], 1, '<b>Nosson</b> is a name.'),
    P(WP, '<b>The lighthouse stands in Chesapeake Bay.</b>', ['lighthouse', 'Chesapeake Bay', 'stands'], 1, 'One special bay: <b>Chesapeake Bay</b>.'),
    So('Sort the nouns.', ['Common', 'Proper'], [['radio', 0], ['Captain Turner', 1], ['captain', 0], ['July', 1]], 'Common: <b>radio, captain</b>. Proper: <b>Captain Turner, July</b>.'),
    T('In June, Cody met the keeper.', ['June', 'Cody'], 'Tap every proper noun.', 'Proper: <b>June</b> and <b>Cody</b>. A keeper can be any keeper.'),
    B('We waved to Cody.', NM, 'His name: <b>Cody</b>.', ['boy'], { show: sp('We waved to the boy. (His name is Cody.)') }),
    B('The boat reached Baltimore.', NM, 'The city\'s name: <b>Baltimore</b>.', ['city'], { show: sp('The boat reached the city. (Its name is Baltimore.)') }),
    W('Who is right?', 'Which one is a common noun?', ['Yehuda', 'Shoshana<br>It is only a boat.'], ['Binyamin', 'Bay<br>It can be any bay.'], 1, '<b>Bay</b> alone can be any bay: common.', { c: ['Tzvi Hirsch', 'Chesapeake Bay<br>It has the word bay.'] })
  ],
  done: { say: 'I can tell common from proper!', pic: '/pics/core-c45-b5-cover.webp', alt: 'A screwpile lighthouse in a stormy bay at night',
    made: 'Nosson\'s exact trip notes', home: 'Name three people or places by their names.' }
});
