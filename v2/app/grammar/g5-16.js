/* v2/app/grammar/g5-16.js: Grammar Level 5, Lesson 16: More plurals and group nouns (GRAM.L05.13). Seat Z-GRAM-G5.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 20. Our own sentences (her rule).
   One step past Lesson 15 (plural spelling rules): the -o words, and nouns that name one group.
   The rules taught (each checked against words that could break them):
   - Some o words add -es: potato, tomato, hero (potatoes, tomatoes, heroes). Others add -s: radio, piano, photo. These six are
     learned by heart; no other o word is asked.
   - A group noun names one group: crew, team, class, family, flock, herd, band. One group takes the one-verb: the crew is,
     the team runs.
   Break cases kept out: o words with two right plurals (zero, volcano, mosquito); group words that take both verbs (staff,
   audience, people); "bunk" (a group and a bed); a group noun after "of" (a flock of birds: two nouns).
   Two-right test: every pick has one right spelling; every sort word fits one pile; every verb tap sentence has one group noun
   per verb; builds give the wrong spelling or the wrong verb as the decoy tile; tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Yehuda in the check (rotation in Z-GRAM-G5-HANDOFF.md).
   Builds on: Level 5, Lesson 15: plural nouns. Engine: gr-unit.js.
   Story: Book B2, the bunk on Ridge Trail (Reb Akiva, Ranger Morales, Scout the search dog). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var WP = 'Which plural is spelled right?';
var MP = 'Make it more than one. Build it.', MV = 'Build it. Pick the right verb.';
var GW = 'Tap every group noun.', WV = 'Tap the two wrong verbs.';
var SO = ['Add -s', 'Add -es'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-16', code: 'GRAM.L05.13', shufPicks: true,
  skill: 'I can use -o plurals and group nouns.',
  builds: 'Level 5, Lesson 15: plural nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.13' },
  photos: [['/pics/core-c45-b2-ch4.webp', 'Two boys lay out water, trail mix, rugelach, a flashlight, a compass and whistles on an orange poncho'], ['/pics/core-c45-b2-ch1.webp', 'A counselor and a line of camp boys on a forest trail look up at a giant flat-topped storm cloud'], ['/pics/core-c45-b2-ch10.webp', 'A boy stands and tells a story at a night campfire while a ranger holds up a red cap and a brown dog in an orange vest rests']],
  hook: { label: 'One or many?', title: 'Two tomatos? Two tomatoes!',
    pic: '/pics/core-c45-b2-ch4.webp', alt: 'Two boys lay out water, trail mix, rugelach, a flashlight, a compass and whistles on an orange poncho',
    pair: [{ text: 'We packed two tomatos.' }, { text: 'We packed two <b>tomatoes</b>.' }], point: 'Some o words add -es.',
    lines: ['We packed two tomatos.', 'We packed two <b>tomatoes</b>.'] },
  hookb: P(WP, 'Avrumi packed three ___.', ['potatos', 'potatoes', 'potatoe'], 1, 'Potato is an -es word: <b>potatoes</b>.', { pay: 'Spelled right!' }),
  warm: [
    P('Which plural is spelled right?', 'We set out two ___.', ['benchs', 'benches', 'benchies'], 1, 'Bench ends in ch: <b>benches</b>.'),
    P('Which plural is spelled right?', 'Three ___ hid in the shed.', ['mice', 'mouses', 'mices'], 0, 'Mouse changes the word: <b>mice</b>.')
  ],
  teach: [
    { label: 'o words', title: 'Some o words add -es.', text: 'One potato. Two potatoes. One radio. Two radios.',
      steps: [['<b>Potato</b> adds <b>-es</b>.', [4], 'hA'],
        ['<b>Radio</b> adds just <b>-s</b>.', [10], 'hB'],
        ['Learn which o words take -es.', [1, 7], 'hD']],
      end: 'Potatoes, tomatoes, heroes. Radios, pianos, photos.' },
    { label: 'group nouns', title: 'One group of many boys.', text: 'The crew is ready. The boys are ready.',
      steps: [['<b>Crew</b> names one group.', [1], 'hA'],
        ['One group: <b>is</b>.', [2], 'hB'],
        ['Many boys: <b>are</b>.', [6, 7], 'hD']],
      end: 'A group noun is one group: the crew is.' },
    { label: 'group verbs', title: 'One team runs.', text: 'The team runs fast. The boys run fast.',
      steps: [['<b>Team</b> is one group.', [1], 'hA'],
        ['One group: the verb gets <b>-s</b>.', [2], 'hB'],
        ['Many boys: no -s.', [6, 7], 'hD']],
      end: 'Group nouns: crew, team, class, family, flock, herd, band.' }
  ],
  we: [
    W('Who is right?', 'One hero, two ___.', ['Avrumi', 'Heros<br>Just add -s.'], ['Tzvi Hirsch', 'Heroes<br>Hero is an -es word.'], 1, 'Hero takes -es: <b>heroes</b>.', { c: ['Yehuda', 'Heroies<br>Add -ies.'], hint: 'Is hero on the -es list?', pay: 'Tzvi Hirsch got it!' }),
    T('The crew hiked. The class waited by the van.', ['crew', 'class'], GW, 'Each one names a group: <b>crew</b>, <b>class</b>.', { hint: 'Which words name a group of boys?' }),
    So('Add -s or -es?', SO, [['radio', 0], ['tomato', 1], ['photo', 0], ['hero', 1]], 'Add -s: <b>radios, photos</b>. Add -es: <b>tomatoes, heroes</b>.', { hint: 'Tomato and hero are on the -es list.' }),
    B('The team is at the trail.', MV, 'Team is one group: <b>is</b>.', ['are'], { show: S('The team ___ at the trail. (is or are)'), hint: 'Is a team one group or many?' })
  ],
  levels: ['Level 1: find them', 'Level 2: spell and fix', 'Level 3: build it'],
  L1: [
    So('Add -s or -es?', SO, [['piano', 0], ['potato', 1], ['radio', 0], ['tomato', 1]], 'Add -s: <b>pianos, radios</b>. Add -es: <b>potatoes, tomatoes</b>.'),
    So('Add -s or -es?', SO, [['hero', 1], ['photo', 0], ['potato', 1], ['piano', 0]], 'Add -s: <b>photos, pianos</b>. Add -es: <b>heroes, potatoes</b>.'),
    T('The herd ran past the class on the hill.', ['herd', 'class'], GW, 'A <b>herd</b> and a <b>class</b> are groups. A hill is one thing.'),
    T('Our family and the band sat by the fire.', ['family', 'band'], GW, 'A <b>family</b> and a <b>band</b> are groups.'),
    So('Does it name a group?', ['A group', 'Not a group'], [['flock', 0], ['tent', 1], ['team', 0], ['ranger', 1]], 'Groups: <b>flock, team</b>. One thing or one person: tent, ranger.'),
    P(WP, 'The boys heard two ___.', ['radioes', 'radios', 'radio'], 1, 'Radio just adds -s: <b>radios</b>.')
  ],
  L2: [
    P(WP, 'We sliced two ___ for the salad.', ['tomatos', 'tomatoes', 'tomatoe'], 1, 'Tomato is an -es word: <b>tomatoes</b>.'),
    P(WP, 'Dovid took ten ___ of the trail.', ['photoes', 'photo', 'photos'], 2, 'Photo just adds -s: <b>photos</b>.'),
    T('The class are hiking. The flock fly away.', ['are', 'fly'], WV, 'One group: <b>the class is</b>, <b>the flock flies</b>.'),
    T('The band play. The herd run past.', ['play', 'run'], WV, 'One group: <b>the band plays</b>, <b>the herd runs</b>.'),
    B('The heroes found the boys.', MP, 'Hero is an -es word: <b>heroes</b>.', ['heros'], { show: S('The ___ found the boys. (hero)') }),
    B('The family is at the camp.', MV, 'A family is one group: <b>is</b>.', ['are'], { show: S('The family ___ at the camp. (is or are)') })
  ],
  L3: [
    B('Reb Akiva packed three potatoes.', MP, 'Potato is an -es word: <b>potatoes</b>.', ['potatos'], { show: S('Reb Akiva packed three ___. (potato)') }),
    B('The team waits by the trail.', MV, 'One team: <b>waits</b>.', ['wait'], { show: S('The team ___ by the trail. (wait)') }),
    B('Two radios sat in the van.', MP, 'Radio just adds -s: <b>radios</b>.', ['radioes'], { show: S('Two ___ sat in the van. (radio)') }),
    B('The flock flies over the lake.', MV, 'One flock: <b>flies</b>.', ['fly'], { show: S('The flock ___ over the lake. (fly)') }),
    B('The class sings by the fire.', MV, 'One class: <b>sings</b>.', ['sing'], { show: S('The class ___ by the fire. (sing)') })
  ],
  big: { label: 'Fix the hike list', pic: '/pics/core-c45-b2-ch4.webp', alt: 'Two boys lay out water, trail mix, rugelach, a flashlight, a compass and whistles on an orange poncho',
    lines: ['<b>Tzvi Hirsch\'s list for the hike, first try:</b>', 'Pack two tomatos. Bring the radioes. The crew are ready. Take photoes of the trail.'],
    steps: [
      B('Pack two tomatoes.', MP, 'Tomato is an -es word: <b>tomatoes</b>.', ['tomatos'], { from: 'Pack two tomatos.', to: 'Pack two tomatoes.', pay: 'On the list!' }),
      B('Bring the radios.', MP, 'Radio just adds -s: <b>radios</b>.', ['radioes'], { from: 'Bring the radioes.', to: 'Bring the radios.' }),
      B('The crew is ready.', MV, 'A crew is one group: <b>is</b>.', ['are'], { from: 'The crew are ready.', to: 'The crew is ready.' }),
      B('Take photos of the trail.', MP, 'Photo just adds -s: <b>photos</b>.', ['photoes'], { from: 'Take photoes of the trail.', to: 'Take photos of the trail.' }),
      W('Who is right?', 'Which one is right?', ['Yehuda', 'The team are set.<br>A team has many boys: are.'], ['Avrumi', 'The team is set.<br>A team is one group: is.'], 1, 'A team is one group: <b>is</b>.', { c: ['Binyamin', 'The teams is set.<br>Add -s to team.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The class are going on a hike.</b>',
    opts: ['A class is one group: is.', 'It should say classes.', 'Nothing. It is right.'], right: 0,
    why: 'A <b>class</b> is one group: the class <b>is</b> going.', pay: 'Sharp!',
    fix: B('The class is going on a hike.', 'Fix it. Build it.', 'One class: <b>is</b>.', ['are']) },
  mixed: [
    P('Which plural is spelled right?', 'Two ___ blew off the tree.', ['leafs', 'leaves', 'leafes'], 1, 'Leaf changes f to v: <b>leaves</b>.'),
    P('Which one is written right?', '', ['We hiked on Ridge Trail.', 'We hiked on ridge trail.', 'We hiked on Ridge trail.'], 0, 'A name of two words: two capitals.'),
    P('Which noun is abstract?', '<b>The boys felt fear in the storm.</b>', ['boys', 'fear', 'storm'], 1, '<b>Fear</b> is a feeling.'),
    P('What is it?', '<b>The rain stopped the boys ran out.</b>', ['a run-on', 'a fragment', 'a whole sentence'], 0, 'Two whole sentences, no stop: a <b>run-on</b>.')
  ],
  check: [
    P(WP, 'The ranger has two ___.', ['radioes', 'radios', 'radio'], 1, 'Radio just adds -s: <b>radios</b>.'),
    P(WP, 'We ate baked ___.', ['potatoes', 'potatos', 'potatoe'], 0, 'Potato is an -es word: <b>potatoes</b>.'),
    P(WP, 'The ___ of the story won.', ['heros', 'heroes', 'heroe'], 1, 'Hero is an -es word: <b>heroes</b>.'),
    So('Add -s or -es?', SO, [['piano', 0], ['tomato', 1], ['photo', 0], ['hero', 1]], 'Add -s: <b>pianos, photos</b>. Add -es: <b>tomatoes, heroes</b>.'),
    T('The herd is big. The team is fast.', ['herd', 'team'], GW, 'A <b>herd</b> and a <b>team</b> are groups.'),
    T('Our family sings. The band plays.', ['family', 'band'], GW, 'A <b>family</b> and a <b>band</b> are groups.'),
    T('The flock rest. The crew wait.', ['rest', 'wait'], WV, 'One group: <b>the flock rests</b>, <b>the crew waits</b>.'),
    B('The class is on the trail.', MV, 'One class: <b>is</b>.', ['are'], { show: S('The class ___ on the trail. (is or are)') }),
    B('Abba bought ten tomatoes.', MP, 'Tomato is an -es word: <b>tomatoes</b>.', ['tomatos'], { show: S('Abba bought ten ___. (tomato)') }),
    B('The band plays at the camp.', MV, 'One band: <b>plays</b>.', ['play'], { show: S('The band ___ at the camp. (play)') }),
    B('We have two pianos.', MP, 'Piano just adds -s: <b>pianos</b>.', ['pianoes'], { show: S('We have two ___. (piano)') }),
    W('Who is right?', 'One piano, two ___.', ['Binyamin', 'Pianoes<br>Every o word adds -es.'], ['Yehuda', 'Pianos<br>Piano just adds -s.'], 1, 'Piano just adds -s: <b>pianos</b>.', { c: ['Tzvi Hirsch', 'Pianoies<br>Add -ies.'] })
  ],
  done: { say: 'I can use -o plurals and group nouns!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'A boy stands and tells a story at a night campfire while a ranger holds up a red cap and a brown dog in an orange vest rests',
    made: 'Tzvi Hirsch\'s hike list', home: 'Tell your family three group nouns.' }
});
