/* v2/app/grammar/g5-16.js: Grammar Level 5, Lesson 16: More plurals and collective nouns (GRAM.L05.13). Seat GR-BUILD (CORE-28).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 20. Our own sentences (her rule). Plan: grammar-3L3-G5D-PLAN.md.
   Story: Book B2, Ridge Trail: the crew packs for the hike and lays everything out on a poncho (core-c45-b2-ch4).
   The rules taught (one point a screen):
   - Some words that end in o add -es: tomatoes, potatoes, heroes, echoes. Learn them by heart.
   - Other words that end in o add -s: radios, pianos, photos, zoos, videos.
   - A collective noun names a group as one thing: team, crew, family, flock, class, herd.
   - A collective noun takes the verb for one: The crew is ready. The flock was in the field. The team has a map.
   PLAIN-WORDS-TAUGHT: collective noun
   Break cases kept out: words with two right plurals (zeros/zeroes, mosquitos/mosquitoes, volcanos/volcanoes, tornados);
   collective nouns that take both verbs (staff, audience, group, couple); "the people" (a plural noun); a collective noun with
   "of" and a plural after it ("a flock of geese is" reads both ways to many people), so every blank has the group word right
   before the verb; "were" after a collective noun is never shown as right.
   Two-right test: every o pick has one right spelling; every verb blank has its group noun right before it and the choices are
   one form for one and one for many (is/are, was/were, has/have); every sort card is a word that only means one group.
   Who's right?: Tzvi Hirsch right in Together, Binyamin in the big step, Yehuda in the check.
   Builds on: Level 5, Lesson 15: singular and plural nouns. Engine: gr-unit.js (scene and gap act). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WP = 'Which plural fits?', VB = 'Which verb fits?', MP = 'Make it more than one. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-16', code: 'GRAM.L05.13', shufPicks: true, scene: true,
  skill: 'I can spell plurals and use collective nouns.',
  builds: 'Level 5, Lesson 15: singular and plural nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.13' },
  alt: { 'The flock has a nest by the lake.': ['By the lake the flock has a nest.'], 'The crew is ready at six.': ['At six the crew is ready.'], 'We ate four tomatoes at the camp.': ['At the camp we ate four tomatoes.'], 'We packed six potatoes for the trip.': ['For the trip we packed six potatoes.'], 'The crew took two radios up the trail.': ['Up the trail the crew took two radios.'], 'The class is on the bus now.': ['Now the class is on the bus.', 'The class is now on the bus.'] },
  photos: [['/pics/core-c45-b2-ch1.webp', 'The bunk on Ridge Trail; Avrumi points at an anvil cloud'], ['/pics/core-c45-b2-ch4.webp', 'Everything from their packs laid out on a poncho; a deer runs off']],
  hook: { label: 'Pack for the hike', title: 'Potatos? Potatoes!',
    pic: '/pics/core-c45-b2-ch1.webp', alt: 'The bunk on Ridge Trail; Avrumi points at an anvil cloud',
    pair: [{ text: 'We packed two potatos.' }, { text: 'We packed two <b>potatoes</b>.' }],
    lines: ['We packed two potatos.', 'We packed two <b>potatoes</b>.'] },
  hookb: P(WP, 'We packed two ___.', ['potatos', 'potatoes', 'potatoies'], 1, '<b>Potato</b> is one of the o words that add <b>-es</b>.', { pay: 'Packed!' }),
  warm: [
    P('Which plural fits?', 'Two ___ fell off the tree.', ['leafs', 'leaves', 'leafes'], 1, 'Leaf changes f to v: <b>leaves</b>.'),
    P('Which plural fits?', 'We saw three ___ on the trail.', ['citys', 'cities', 'cityes'], 1, 'A t before y: change y to i, add -es: <b>cities</b>.')
  ],
  teach: [
    { label: 'o words with -es', title: 'Some o words add -es.', text: 'One tomato. Two tomatoes. One hero. Two heroes.',
      steps: [['<b>Tomato</b> ends in o. It adds <b>-es</b>.', [4], 'hA'],
        ['<b>Hero</b> adds <b>-es</b> too.', [10], 'hB'],
        ['These four add -es: tomatoes, potatoes, heroes, echoes.', [4, 10], 'hD']],
      end: 'Tomatoes, potatoes, heroes and echoes add -es.' },
    { label: 'o words with -s', title: 'Other o words add -s.', text: 'One radio. Two radios. One piano. Two pianos.',
      steps: [['<b>Radio</b> just adds <b>-s</b>.', [4], 'hA'],
        ['<b>Piano</b> just adds <b>-s</b>.', [10], 'hB'],
        ['Photos, zoos and videos add -s too.', [4, 10], 'hD']],
      end: 'Radios, pianos, photos, zoos and videos add -s.' },
    { label: 'collective nouns', title: 'A collective noun names a group.', text: 'The crew packed the bags.',
      steps: [['<b>Crew</b> means a lot of people.', [1], 'hA'],
        ['But it names them as one group.', [1], 'hB'],
        ['Team, family, flock and class are collective nouns too.', [1], 'hD']],
      end: 'A collective noun names a group as one thing.' },
    { label: 'one group, one verb', title: 'One group takes is, was or has.', text: 'The crew is ready.',
      steps: [['<b>Crew</b> is one group.', [1], 'hA'],
        ['So the verb is the one for one: <b>is</b>.', [2], 'hB'],
        ['The same for was and has: The team <b>was</b> late.', [1, 2], 'hD']],
      end: 'A collective noun takes is, was or has.' }
  ],
  we: [
    W('Who is right?', 'The crew ___ ready to go.', ['Avrumi', 'The crew are ready.<br>A crew is many boys.'], ['Tzvi Hirsch', 'The crew is ready.<br>A crew is one group.'], 1, '<b>Crew</b> names one group: <b>is</b>.', { c: ['Yehuda', 'The crew be ready.<br>Use be for a group.'], hint: 'Is a crew one group or many groups?', pay: 'Tzvi Hirsch got it!' }),
    P(WP, 'We ate baked ___ for supper.', ['potatos', 'potatoes', 'potatoies'], 1, 'Potato adds -es: <b>potatoes</b>.', { hint: 'Potato is one of the four -es words.' }),
    So('How does each one become more than one?', ['Add -es', 'Add -s'], [['hero', 0], ['radio', 1], ['echo', 0], ['photo', 1]], 'Add -es: <b>heroes, echoes</b>. Add -s: <b>radios, photos</b>.', { hint: 'Tomatoes, potatoes, heroes and echoes add -es.' }),
    T('Our family met the class at the trail.', ['family', 'class'], 'Tap the 2 collective nouns.', '<b>Family</b> and <b>class</b> each name a group as one thing. Trail is one place.', { hint: 'Which words name a group as one thing?' })
  ],
  levels: ['Level 1: find the group', 'Level 2: pick the spelling', 'Level 3: build it'],
  L1: [
    T('The team saw a herd of deer on the hill.', ['team', 'herd'], 'Tap the 2 collective nouns.', 'A <b>team</b> of boys and a <b>herd</b> of deer: each is one group.'),
    T('A flock flew over our crew at dawn.', ['flock', 'crew'], 'Tap the 2 collective nouns.', 'A <b>flock</b> of birds and our <b>crew</b> of boys: each is one group.'),
    T('Our class sang for the family in the hall.', ['class', 'family'], 'Tap the 2 collective nouns.', '<b>Class</b> and <b>family</b> each name a group as one thing.'),
    T('The herd ran when the team came near.', ['herd', 'team'], 'Tap the 2 collective nouns.', 'A <b>herd</b> of deer and a <b>team</b> of boys: each is one group.'),
    P(VB, 'The crew ___ the map.', ['has', 'have', 'having'], 0, 'One group: <b>has</b>.'),
    P(VB, 'The boys ___ at the trail.', ['was', 'were', 'being'], 1, '<b>Boys</b> is a plural, not a group word: <b>were</b>.')
  ],
  L2: [
    P(WP, 'Ranger Morales showed us two ___.', ['videos', 'videoes', 'videose'], 0, 'Video adds -s: <b>videos</b>.'),
    P(WP, 'We heard two ___ in the valley.', ['echos', 'echoes', 'echose'], 1, 'Echo adds -es: <b>echoes</b>.'),
    P(WP, 'The boys took ten ___ of the stone arrow.', ['photoes', 'photos', 'photose'], 1, 'Photo adds -s: <b>photos</b>.'),
    P(WP, 'Dovid cut up three ___ for the soup.', ['tomatos', 'tomatoes', 'tomatose'], 1, 'Tomato adds -es: <b>tomatoes</b>.'),
    P(VB, 'The team ___ ready for the hike.', ['is', 'are', 'being'], 0, 'One group: <b>is</b>.'),
    So('How does each one become more than one?', ['Add -es', 'Add -s'], [['potato', 0], ['zoo', 1], ['tomato', 0], ['piano', 1]], 'Add -es: <b>potatoes, tomatoes</b>. Add -s: <b>zoos, pianos</b>.')
  ],
  L3: [
    B('We packed six potatoes for the trip.', MP, 'Potato adds -es: <b>potatoes</b>.', ['potatos'], { show: S('We packed six ___ for the trip. (potato)') }),
    B('The crew took two radios up the trail.', MP, 'Radio adds -s: <b>radios</b>.', ['radioes'], { show: S('The crew took two ___ up the trail. (radio)') }),
    B('The class is on the bus now.', 'Build it with the right verb.', 'One group: <b>is</b>.', ['are'], { show: S('The class ___ on the bus now. (is or are?)') }),
    B('The flock has a nest by the lake.', 'Build it with the right verb.', 'One group: <b>has</b>.', ['have'], { show: S('The flock ___ a nest by the lake. (has or have?)') })
  ],
  big: { label: 'Fix the packing list', pic: '/pics/core-c45-b2-ch4.webp', alt: 'Everything from their packs laid out on a poncho; a deer runs off',
    lines: ['<b>Binyamin\'s packing list, first try:</b>', 'Pack four tomatos. Bring two radioes. The crew are ready at six. Our team have the map.'],
    steps: [
      B('Pack four tomatoes.', MP, 'Tomato adds -es: <b>tomatoes</b>.', ['tomatos'], { from: 'Pack four tomatos.', to: 'Pack four tomatoes.', pay: 'On the list!' }),
      B('Bring two radios.', MP, 'Radio adds -s: <b>radios</b>.', ['radioes'], { from: 'Bring two radioes.', to: 'Bring two radios.' }),
      B('The crew is ready at six.', 'Fix the verb. Build it.', 'One group: <b>is</b>.', ['are'], { from: 'The crew are ready at six.', to: 'The crew is ready at six.' }),
      B('Our team has the map.', 'Fix the verb. Build it.', 'One group: <b>has</b>.', ['have'], { from: 'Our team have the map.', to: 'Our team has the map.' }),
      W('Who is right?', 'Which line is right?', ['Avrumi', 'Two pianoes<br>Every o word adds -es.'], ['Binyamin', 'Two pianos<br>Piano just adds -s.'], 1, 'Piano adds -s: <b>pianos</b>.', { c: ['Tzvi Hirsch', 'Two pianose<br>Add -se to an o.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The herd were by the lake.</b>',
    opts: ['A herd is one group: was.', 'Herd should be herds.', 'Nothing. It is right.'], right: 0,
    why: 'A <b>herd</b> is one group, so it takes <b>was</b>.', pay: 'You got it!',
    fix: B('The herd was by the lake.', 'Fix it. Build it.', 'One group: <b>was</b>.', ['were']) },
  mixed: [
    P('Which plural fits?', 'We cut the bread with two ___.', ['knifes', 'knives', 'knivs'], 1, 'Knife changes f to v: <b>knives</b>.'),
    P('Which noun is abstract?', '<b>The boys felt joy on the trail.</b>', ['boys', 'joy', 'trail'], 1, '<b>Joy</b> is a feeling.'),
    P('Which plural fits?', 'Two ___ got lost on Ridge Trail.', ['boyes', 'boys', 'boies'], 1, 'A vowel before y: just add -s: <b>boys</b>.'),
    P('What is it?', '<b>The rain came we ran to the ledge.</b>', ['a run-on', 'a fragment', 'a whole sentence'], 0, 'Two whole sentences, no stop: a <b>run-on</b>.')
  ],
  check: [
    T('The crew put up the tent for the class.', ['crew', 'class'], 'Tap the 2 collective nouns.', '<b>Crew</b> and <b>class</b> each name a group as one thing.'),
    T('My family watched a flock of geese.', ['family', 'flock'], 'Tap the 2 collective nouns.', '<b>Family</b> and <b>flock</b> each name a group as one thing. Geese is a plural.'),
    P(WP, 'The camp has two ___.', ['zooes', 'zoos', 'zoose'], 1, 'Zoo adds -s: <b>zoos</b>.'),
    P(WP, 'The boys were the ___ of the day.', ['heros', 'heroes', 'heroies'], 1, 'Hero adds -es: <b>heroes</b>.'),
    P(WP, 'We packed two ___ for lunch.', ['potatos', 'potatoes', 'potatose'], 1, 'Potato adds -es: <b>potatoes</b>.'),
    B('The rangers have a red cap.', 'Build it with the right verb.', '<b>Rangers</b> is a plural, not a group word: <b>have</b>.', ['has'], { show: S('The rangers ___ a red cap. (has or have?)') }),
    B('The class was in the bunk.', 'Build it with the right verb.', 'One group: <b>was</b>.', ['were'], { show: S('The class ___ in the bunk. (was or were?)') }),
    So('How does each one become more than one?', ['Add -es', 'Add -s'], [['echo', 0], ['video', 1], ['hero', 0], ['radio', 1]], 'Add -es: <b>echoes, heroes</b>. Add -s: <b>videos, radios</b>.'),
    B('Tzvi Hirsch took three photos of the deer.', MP, 'Photo adds -s: <b>photos</b>.', ['photoes'], { show: S('Tzvi Hirsch took three ___ of the deer. (photo)') }),
    B('The team is on the trail.', 'Build it with the right verb.', 'One group: <b>is</b>.', ['are'], { show: S('The team ___ on the trail. (is or are?)') }),
    B('We ate four tomatoes at the camp.', MP, 'Tomato adds -es: <b>tomatoes</b>.', ['tomatos'], { show: S('We ate four ___ at the camp. (tomato)') }),
    W('Who is right?', 'The flock ___ in the field.', ['Binyamin', 'The flock were in the field.<br>A flock is many birds.'], ['Yehuda', 'The flock was in the field.<br>A flock is one group.'], 1, 'A <b>flock</b> is one group: <b>was</b>.', { c: ['Avrumi', 'The flock be in the field.<br>Use be for a group.'] })
  ],
  done: { say: 'I can spell plurals and use collective nouns!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'Binyamin\'s packing list', home: 'Name two groups in your home, like your family.' }
});
