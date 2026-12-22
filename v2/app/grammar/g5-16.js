/* v2/app/grammar/g5-16.js: Grammar Level 5, Lesson 16: More plurals and collective nouns (GRAM.L05.13). Seat GR-B (plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 20. Our own sentences (her rule).
   One step past Lesson 15 (plural spelling rules): the -o words, and group words (collective nouns) that take one verb.
   The rules taught (each checked against words that could break them):
   - Some -o words add -es: tomatoes, potatoes, heroes. Some add -s: radios, pianos, photos. Learned by heart (only these six).
   - A group word (team, crew, family, flock, class) names many as one: it takes is, has, flies (one verb).
   - Two groups: teams are.
   Break cases kept out: o words with two right plurals (zeros, zeroes; mosquitos); staff, audience, people (both ways);
   "are" after a group word is never offered as right (the British way is kept out of every item).
   Two-right test: every sort word fits one bin; every build has one blank to decide and its wrong form as the decoy tile.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Binyamin in the check.
   Builds on: Level 5, Lesson 15: singular and plural nouns. Engine: gr-unit.js.
   Story: Book B5, the workboat Shoshana: packing the boat for the crew's trip. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WP = 'Which plural is spelled right?', MP = 'Make it more than one. Build it.', PK = 'Pick the verb. Build it.', FIX = 'Fix it. Build it.';
var SE = 'Add -s or -es?', SEB = ['Add -s', 'Add -es'], VF = 'Which verb fits?', VB = ['is', 'are'], TG = 'Tap every group word.', TP = 'Tap every plural noun.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-16', code: 'GRAM.L05.13', shufPicks: true,
  skill: 'I can spell more plurals and group words.',
  builds: 'Level 5, Lesson 15: singular and plural nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.13' },
  alt: { 'Two pianos are in the hall.': ['In the hall are two pianos.'], 'The flock is on the rocks.': ['On the rocks is the flock.'] },
  photos: [['/pics/core-c45-b5-ch1.webp', 'The workboat Shoshana and the lighthouse on iron legs'], ['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys; Cody beside him']],
  hook: { label: 'Potatos or potatoes?', title: 'Two potato? Two potatoes!',
    pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    pair: [{ text: 'We packed two potato.' }, { text: 'We packed two <b>potatoes</b>.' }], point: 'Some words that end in o add -es.',
    lines: ['We packed two potato.', 'We packed two <b>potatoes</b>.'] },
  hookb: P(WP, 'Reb Shimon cut three ___.', ['tomatos', 'tomatoes', 'tomatoies'], 1, 'Tomato adds <b>-es</b>: tomatoes.', { pay: 'Spelled right!' }),
  warm: [
    So('How does each one change?', ['Add -s', 'Add -es', 'y to ies'], [['dish', 1], ['bay', 0], ['penny', 2], ['bell', 0]], 'Add -s: <b>bays, bells</b>. Add -es: <b>dishes</b>. y to ies: <b>pennies</b>.'),
    P(WP, 'Three ___ ran across the deck.', ['mouses', 'mice', 'mices'], 1, 'Mouse changes the word: <b>mice</b>.')
  ],
  teach: [
    { label: '-o words', title: 'Words that end in o', text: 'One tomato. Two tomatoes. One piano. Two pianos.',
      steps: [['<b>Tomato</b> adds <b>-es</b>.', [4], 'hA'],
        ['<b>Piano</b> adds just <b>-s</b>.', [10], 'hB'],
        ['Learn which ones add -es.', [1, 7], 'hD']],
      end: 'Add -es: tomatoes, potatoes, heroes. Add -s: radios, pianos, photos.' },
    { label: 'group words', title: 'A group word names many as one.', text: 'The crew is ready. The flock is flying.',
      steps: [['A <b>crew</b> is many people.', [1], 'hA'],
        ['It is one crew, so: <b>is</b>.', [2], 'hB'],
        ['A <b>flock</b> is one group of birds: <b>is</b>.', [6, 7], 'hD']],
      end: 'A group word takes is: team, crew, family, flock, class.' },
    { label: 'one group, two groups', title: 'One group or two?', text: 'One team is here. Two teams are here.',
      steps: [['One <b>team</b>: <b>is</b>.', [1, 2], 'hA'],
        ['Two <b>teams</b>: <b>are</b>.', [6, 7], 'hB']],
      end: 'One group: is. Two groups: are.' }
  ],
  we: [
    T('The class and the team waited at the dock.', ['class', 'team'], TG, '<b>class</b> and <b>team</b> each name a group.', { hint: 'Which words name many people as one?' }),
    So(SE, SEB, [['potato', 1], ['radio', 0], ['hero', 1], ['photo', 0]], 'Add -es: <b>potatoes, heroes</b>. Add -s: <b>radios, photos</b>.', { hint: 'Think of the words you learned.' }),
    W('Who is right?', 'The crew ___ ready.', ['Avrumi', 'are<br>A crew has many people.'], ['Tzvi Hirsch', 'is<br>A crew is one group.'], 1, 'A crew is one group: <b>is</b>.', { c: ['Yehuda', 'be<br>Use be for a group.'], hint: 'Is it one crew or many crews?', pay: 'Tzvi Hirsch got it!' }),
    B('The flock is flying south.', PK, 'One flock: <b>is</b>.', ['are'], { show: S('The flock ___ flying south.'), hint: 'A flock is one group.' })
  ],
  levels: ['Level 1: -s or -es', 'Level 2: group words', 'Level 3: build it'],
  L1: [
    So(SE, SEB, [['tomato', 1], ['piano', 0], ['potato', 1], ['radio', 0]], 'Add -es: <b>tomatoes, potatoes</b>. Add -s: <b>pianos, radios</b>.'),
    B('We bought five potatoes.', MP, 'Potato adds -es: <b>potatoes</b>.', ['potatos'], { show: S('We bought five ___. (potato)') }),
    B('Cody took three photos.', MP, 'Photo adds just -s: <b>photos</b>.', ['photoes'], { show: S('Cody took three ___. (photo)') }),
    T('The heroes fixed the radios on the boat.', ['heroes', 'radios'], TP, 'More than one: <b>heroes</b> and <b>radios</b>. Boat is one.'),
    P(WP, 'The school has two ___.', ['pianos', 'pianoes', 'pianies'], 0, 'Piano adds just -s: <b>pianos</b>.'),
    B('Two heroes came to the dock.', MP, 'Hero adds -es: <b>heroes</b>.', ['heros'], { show: S('Two ___ came to the dock. (hero)') })
  ],
  L2: [
    So(VF, VB, [['the crew', 0], ['the boys', 1], ['the flock', 0], ['the gulls', 1]], 'A group word takes <b>is</b>. Many boys, many gulls: <b>are</b>.'),
    T('Our family and our class sang at the dinner.', ['family', 'class'], TG, '<b>family</b> and <b>class</b> each name a group.'),
    F(TG, ['team', 'rope', 'flock', 'bell', 'crew'], ['team', 'flock', 'crew'], 'Group words: <b>team, flock, crew</b>.'),
    B('The team is on the boat.', PK, 'One team: <b>is</b>.', ['are'], { show: S('The team ___ on the boat.') }),
    P('Which one is written right?', '', ['The class is in the yard.', 'The class are in the yard.', 'The classes is in the yard.'], 0, 'One class: <b>is</b>.'),
    So(VF, VB, [['the family', 0], ['two families', 1], ['the class', 0], ['three classes', 1]], 'One group: <b>is</b>. More than one group: <b>are</b>.')
  ],
  L3: [
    B('The crew is packing tomatoes.', 'Build it right.', 'One crew: <b>is</b>. Tomato adds -es: <b>tomatoes</b>.', ['are', 'tomatos'], { show: S('The crew ___ packing ___. (tomato)') }),
    B('Our class is singing.', PK, 'One class: <b>is</b>.', ['are'], { show: S('Our class ___ singing.') }),
    B('The team has two radios.', 'Build it right.', 'One team: <b>has</b>. Radio adds -s: <b>radios</b>.', ['have', 'radioes'], { show: S('The team ___ two ___. (radio)') }),
    B('The family is eating potatoes.', 'Build it right.', 'One family: <b>is</b>. Potato adds -es: <b>potatoes</b>.', ['are', 'potatos'], { show: S('The family ___ eating ___. (potato)') })
  ],
  big: { label: 'Fix the packing list', pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    lines: ['<b>Avrumi\'s packing list for the boat, first try:</b>', 'The crew are ready. Pack ten potatos. Bring the radioes. Our class are coming too.'],
    steps: [
      B('The crew is ready.', FIX, 'One crew: <b>is</b>.', ['are'], { from: 'The crew are ready.', to: 'The crew is ready.', pay: 'On the list!' }),
      B('Pack ten potatoes.', FIX, 'Potato adds -es: <b>potatoes</b>.', ['potatos'], { from: 'Pack ten potatos.', to: 'Pack ten potatoes.' }),
      B('Bring the radios.', FIX, 'Radio adds just -s: <b>radios</b>.', ['radioes'], { from: 'Bring the radioes.', to: 'Bring the radios.' }),
      B('Our class is coming too.', FIX, 'One class: <b>is</b>.', ['are'], { from: 'Our class are coming too.', to: 'Our class is coming too.' }),
      W('Who is right?', 'Which line is right?', ['Avrumi', 'The team is here.<br>A team is one group.'], ['Yehuda', 'The team are here.<br>A team has many boys.'], 0, 'A team is one group: <b>is</b>.', { c: ['Binyamin', 'The teams is here.<br>Add -s to the group word.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Three heros came to help.</b>',
    opts: ['Hero adds -es: heroes.', 'It should be heroies.', 'Nothing. It is right.'], right: 0,
    why: '<b>Hero</b> adds -es: three <b>heroes</b>.', pay: 'Sharp!',
    fix: B('Three heroes came to help.', FIX, 'Hero adds -es: <b>heroes</b>.', ['heros']) },
  mixed: [
    P('How do you make it plural?', 'One <b>leaf</b>, two ___.', ['Change f to v and add -es.', 'Add -s.', 'Change the whole word.'], 0, 'Leaf changes: <b>leaves</b>.'),
    P('Which one is written right?', '', ['We sailed on the Bay of Fundy.', 'We sailed on the bay of fundy.', 'We sailed on the Bay of fundy.'], 0, 'A place name: each big word gets a capital.'),
    P('Which noun is an idea?', '<b>The crew showed great courage.</b>', ['crew', 'courage', 'great'], 1, '<b>Courage</b> is an idea: you cannot touch it.'),
    P('What is it?', '<b>The fog came in we went inside.</b>', ['a run-on', 'a fragment', 'a whole sentence'], 0, 'Two whole sentences, no stop: a <b>run-on</b>.')
  ],
  check: [
    So(SE, SEB, [['tomato', 1], ['photo', 0], ['hero', 1], ['piano', 0]], 'Add -es: <b>tomatoes, heroes</b>. Add -s: <b>photos, pianos</b>.'),
    B('We grew red tomatoes.', MP, 'Tomato adds -es: <b>tomatoes</b>.', ['tomatos'], { show: S('We grew red ___. (tomato)') }),
    B('The class is on the dock.', PK, 'One class: <b>is</b>.', ['are'], { show: S('The class ___ on the dock.') }),
    T('The team and the crew met the heroes.', ['team', 'crew'], TG, '<b>team</b> and <b>crew</b> name groups.'),
    So(VF, VB, [['the team', 0], ['the boats', 1], ['the crew', 0], ['two teams', 1]], 'One group: <b>is</b>. More than one: <b>are</b>.'),
    W('Who is right?', 'Our family ___ home.', ['Tzvi Hirsch', 'are<br>A family has many people.'], ['Binyamin', 'is<br>A family is one group.'], 1, 'A family is one group: <b>is</b>.', { c: ['Avrumi', 'be<br>Use be for a group.'] }),
    P(WP, 'Reb Shimon mashed the ___.', ['potatoes', 'potatos', 'potatoies'], 0, 'Potato adds -es: <b>potatoes</b>.'),
    B('Two pianos are in the hall.', MP, 'Piano adds just -s: <b>pianos</b>.', ['pianoes'], { show: S('Two ___ are in the hall. (piano)') }),
    F(TG, ['class', 'gull', 'family', 'dock', 'flock'], ['class', 'family', 'flock'], 'Group words: <b>class, family, flock</b>.'),
    T('The radios and the photos were on the shelf.', ['radios', 'photos'], TP, 'More than one: <b>radios</b> and <b>photos</b>. Shelf is one.'),
    B('The flock is on the rocks.', PK, 'One flock: <b>is</b>.', ['are'], { show: S('The flock ___ on the rocks.') }),
    P('Which one is written right?', '', ['The crew is tired.', 'The crew are tired.', 'The crews is tired.'], 0, 'One crew: <b>is</b>.')
  ],
  done: { say: 'I can spell more plurals and group words!', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    made: 'Avrumi\'s packing list', home: 'Say one group word at home: My family is ...' }
});
