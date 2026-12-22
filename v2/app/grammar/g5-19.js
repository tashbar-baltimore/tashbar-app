/* v2/app/grammar/g5-19.js: Grammar Level 5, Lesson 19: Possessive nouns (GRAM.L05.16). Seat GR-B (plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 23. Our own sentences (her rule).
   One step past Level 4, Lesson 10 (possessive nouns) and Lesson 11 (apostrophe or plural): one owner, even when the owner
   ends in s (the boss's desk, Yossi Weiss's coat), and saying "the map of Zeidy" the short way (Zeidy's map).
   The rules taught (each checked against words that could break them):
   - One owner: add 's (Cody's hat, the boat's rope).
   - The owner ends in s: still add 's in our books (the boss's desk, the bus's door, Yossi Weiss's coat).
   - "the map of Zeidy" says the same as "Zeidy's map": the owner comes first, with 's.
   Break cases kept out: it's and its (Level 5, Lesson 44); more than one owner (Lesson 20); a "the X of Y" that is not owning
   (a cup of tea, the city of Baltimore): every "of" item is a thing that belongs to someone.
   Two-right test: every build has one owner word to change; the decoy is the same word without the mark or as a plural.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Yehuda in the check.
   Builds on: Level 4, Lesson 10: possessive nouns. Engine: gr-unit.js.
   Story: Book B4, The Map in Zeidy's Attic: the boys label the places on Zeidy's old harbor map. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var OWN = 'Tap every owner word.', SHORT = 'Say it the short way. Build it.', MARK = 'Add the marks. Build it.', FIX = 'Fix it. Build it.',
  WS = 'Which one is spelled right?', WHO = 'Who is the owner?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-19', code: 'GRAM.L05.16', shufPicks: true,
  skill: 'I can write a noun that owns something.',
  builds: 'Level 4, Lesson 10: possessive nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.16' },
  alt: { 'Zeidy\'s box is in the attic.': ['In the attic is Zeidy\'s box.'] },
  photos: [['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives back the box']],
  hook: { label: 'Whose map?', title: 'Whose map is it?',
    pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    pair: [{ text: 'the map of Zeidy' }, { text: '<b>Zeidy\'s</b> map' }], point: 'One owner: add \'s.',
    lines: ['the map of Zeidy', '<b>Zeidy\'s</b> map'] },
  hookb: P(WHO, S('Avrumi held Zeidy\'s map.'), ['Zeidy', 'the map', 'Avrumi'], 0, 'Zeidy owns the map: <b>Zeidy\'s</b>.', { pay: 'Yes!' }),
  warm: [
    T('Reb Shimon, the keeper, waved.', ['the', 'keeper'], 'Tap the appositive.', '<b>the keeper</b> names Reb Shimon again.'),
    P('Which plural is spelled right?', 'Two ___ swam in the lake. (moose)', ['moose', 'mooses', 'meese'], 0, 'Moose stays the same: <b>moose</b>.')
  ],
  teach: [
    { label: 'one owner', title: 'One owner: add \'s.', text: 'Cody\'s hat. The boat\'s rope.',
      steps: [['<b>Cody</b> owns the hat: <b>Cody\'s</b>.', [0], 'hA'],
        ['The boat has a rope: <b>boat\'s</b>.', [4], 'hB']],
      end: 'One owner: add \'s.' },
    { label: 'ends in s', title: 'The owner ends in s.', text: 'The boss\'s desk. Yossi Weiss\'s map.',
      steps: [['<b>Boss</b> ends in s. Still add \'s.', [1], 'hA'],
        ['<b>Weiss</b> ends in s. Still add \'s.', [5], 'hB']],
      end: 'One owner, even with s at the end: add \'s.' },
    { label: 'say it short', title: 'Say it the short way.', text: 'The map of Zeidy is old. Zeidy\'s map is old.',
      steps: [['<b>the map of Zeidy</b>', [1, 2, 3], 'hA'],
        ['The short way: <b>Zeidy\'s map</b>.', [7, 8], 'hB']],
      end: 'The owner comes first, with \'s.' }
  ],
  we: [
    T('Dovid\'s cap fell on the boat\'s deck.', ['Dovid\'s', 'boat\'s'], OWN, 'Owners: <b>Dovid\'s</b> cap, the <b>boat\'s</b> deck.', { hint: 'Look for \'s.' }),
    B('We found Zeidy\'s map.', SHORT, 'Zeidy owns it: <b>Zeidy\'s map</b>.', ['Zeidys'], { show: S('We found the map of Zeidy.'), hint: 'The owner comes first.' }),
    W('Who is right?', 'Say it the short way:<br><b>the desk of the boss</b>', ['Binyamin', 'the boss\'s desk<br>One boss: add \'s.'], ['Avrumi', 'the bosses desk<br>Add es after s.'], 0, 'One boss: add \'s. <b>the boss\'s desk</b>.', { c: ['Yehuda', 'the boss desk\'s<br>Put \'s at the end.'], hint: 'How many bosses?', pay: 'Binyamin got it!' }),
    B('The boat\'s rope is long.', SHORT, 'The boat owns the rope: <b>the boat\'s rope</b>.', ['boats'], { show: S('The rope of the boat is long.'), hint: 'One boat: add \'s.' })
  ],
  levels: ['Level 1: find the owner', 'Level 2: say it short', 'Level 3: add the marks'],
  L1: [
    T('Avrumi\'s flashlight lit Zeidy\'s map.', ['Avrumi\'s', 'Zeidy\'s'], OWN, 'Owners: <b>Avrumi\'s</b> flashlight, <b>Zeidy\'s</b> map.'),
    T('The box\'s lid covered the key\'s tag.', ['box\'s', 'key\'s'], OWN, 'Owners: the <b>box\'s</b> lid, the <b>key\'s</b> tag.'),
    P(WHO, S('Cody read the captain\'s letter.'), ['the captain', 'the letter', 'Cody'], 0, 'The letter belongs to <b>the captain</b>.'),
    T('The boss\'s desk is by Dovid\'s chair.', ['boss\'s', 'Dovid\'s'], OWN, 'Owners: the <b>boss\'s</b> desk, <b>Dovid\'s</b> chair.'),
    So('Owner or more than one?', ['Owns something', 'More than one'], [['Cody\'s', 0], ['boats', 1], ['the bus\'s', 0], ['buses', 1]], '\'s: an owner. Just s or es: more than one.')
  ],
  L2: [
    B('The bus\'s door opened.', SHORT, 'One bus: add \'s. <b>the bus\'s door</b>.', ['buses'], { show: S('The door of the bus opened.') }),
    B('Yossi Weiss\'s coat is wet.', SHORT, 'Weiss ends in s. Still add \'s: <b>Weiss\'s</b>.', ['Weisses'], { show: S('The coat of Yossi Weiss is wet.') }),
    P(WS, '', ['the boss\'s desk', 'the bosses desk', 'the boss desk\'s'], 0, 'One boss: add \'s.'),
    B('The tower\'s light is bright.', SHORT, 'One tower: <b>the tower\'s light</b>.', ['towers'], { show: S('The light of the tower is bright.') }),
    B('Zeidy\'s box is in the attic.', SHORT, 'Zeidy owns it: <b>Zeidy\'s box</b>.', ['Zeidys'], { show: S('The box of Zeidy is in the attic.') })
  ],
  L3: [
    B('Cody\'s dog ate Avrumi\'s sandwich.', MARK, 'Two owners, two marks: <b>Cody\'s</b>, <b>Avrumi\'s</b>.', ['Codys', 'Avrumis'], { show: S('Codys dog ate Avrumis sandwich.') }),
    B('The class\'s map hung on the wall.', SHORT, 'One class: add \'s. <b>the class\'s map</b>.', ['classes'], { show: S('The map of the class hung on the wall.') }),
    B('Dovid\'s brother found the ship\'s name.', MARK, 'Two owners, two marks: <b>Dovid\'s</b>, <b>ship\'s</b>.', ['Dovids', 'ships'], { show: S('Dovids brother found the ships name.') }),
    B('The boss\'s son sat in Zeidy\'s chair.', MARK, 'Two owners, two marks: <b>boss\'s</b>, <b>Zeidy\'s</b>.', ['bosses', 'Zeidys'], { show: S('The bosss son sat in Zeidys chair.') })
  ],
  big: { label: 'Label the map', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    lines: ['<b>The labels on Zeidy\'s old map, first try:</b>', 'This is the captains house. This is the ships dock. This is Zeidys school. This is the boss office.'],
    steps: [
      B('This is the captain\'s house.', FIX, 'One captain: <b>captain\'s</b>.', ['captains'], { from: 'This is the captains house.', to: 'This is the captain\'s house.', pay: 'Labeled!' }),
      B('This is the ship\'s dock.', FIX, 'One ship: <b>ship\'s</b>.', ['ships'], { from: 'This is the ships dock.', to: 'This is the ship\'s dock.' }),
      B('This is Zeidy\'s school.', FIX, 'Zeidy owns it: <b>Zeidy\'s</b>.', ['Zeidys'], { from: 'This is Zeidys school.', to: 'This is Zeidy\'s school.' }),
      B('This is the boss\'s office.', FIX, 'One boss: <b>boss\'s</b>.', ['bosses'], { from: 'This is the boss office.', to: 'This is the boss\'s office.' }),
      W('Who is right?', 'Say it the short way:<br><b>the cap of Avrumi Katz</b>', ['Tzvi Hirsch', 'Avrumi Katz\'s cap<br>One owner: add \'s.'], ['Yehuda', 'Avrumi Katzes cap<br>Add es after z.'], 0, 'One owner: add \'s. <b>Avrumi Katz\'s cap</b>.', { c: ['Binyamin', 'Avrumi Katz cap<br>No mark after a name.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>We sat in Zeidys attic.</b>',
    opts: ['It needs \'s: Zeidy\'s.', 'It needs es: Zeidyes.', 'Nothing. It is right.'], right: 0,
    why: 'Zeidy owns the attic: <b>Zeidy\'s attic</b>.', pay: 'Sharp!',
    fix: B('We sat in Zeidy\'s attic.', FIX, 'Zeidy owns it: <b>Zeidy\'s</b>.', ['Zeidys']) },
  mixed: [
    P('Which one has the commas right?', '', ['Cody, our friend, waved.', 'Cody our friend, waved.', 'Cody, our friend waved.'], 0, 'In the middle: a comma on each side.'),
    P('Which plural is spelled right?', 'Three ___ flew by. (goose)', ['geese', 'gooses', 'goose'], 0, 'Goose changes the word: <b>geese</b>.'),
    P('Which one fits?', 'We found two old ___. (map)', ['maps', 'map\'s', 'maps\''], 0, 'Nobody owns anything: <b>maps</b>.'),
    P('Which verb fits?', S('Our family ___ at the table.'), ['is', 'are', 'be'], 0, 'A family is one group: <b>is</b>.')
  ],
  check: [
    T('Nosson\'s bike hit the bus\'s wheel.', ['Nosson\'s', 'bus\'s'], OWN, 'Owners: <b>Nosson\'s</b> bike, the <b>bus\'s</b> wheel.'),
    B('We read the captain\'s letter.', SHORT, 'One captain: <b>the captain\'s letter</b>.', ['captains'], { show: S('We read the letter of the captain.') }),
    P(WS, '', ['Yossi Weiss\'s hat', 'Yossi Weisses hat', 'Yossi Weiss hat\'s'], 0, 'Weiss ends in s. Still add \'s.'),
    B('The boss\'s car is red.', SHORT, 'One boss: add \'s. <b>the boss\'s car</b>.', ['bosses'], { show: S('The car of the boss is red.') }),
    W('Who is right?', 'Say it the short way:<br><b>the roof of the house</b>', ['Yehuda', 'the house\'s roof<br>One house: add \'s.'], ['Avrumi', 'the houses roof<br>Just add s.'], 0, 'One house: add \'s. <b>the house\'s roof</b>.', { c: ['Tzvi Hirsch', 'the house roof\'s<br>Put \'s at the end.'] }),
    T('Binyamin\'s coat was on Yehuda\'s chair.', ['Binyamin\'s', 'Yehuda\'s'], OWN, 'Owners: <b>Binyamin\'s</b> coat, <b>Yehuda\'s</b> chair.'),
    B('Zeidy\'s key fit the lock.', SHORT, 'Zeidy owns it: <b>Zeidy\'s key</b>.', ['Zeidys'], { show: S('The key of Zeidy fit the lock.') }),
    P(WHO, S('Nosson saw the keeper\'s lamp.'), ['the keeper', 'the lamp', 'Nosson'], 0, 'The lamp belongs to <b>the keeper</b>.'),
    B('Cody\'s map showed the town\'s dock.', MARK, 'Two owners, two marks: <b>Cody\'s</b>, <b>town\'s</b>.', ['Codys', 'towns'], { show: S('Codys map showed the towns dock.') }),
    T('The class\'s trip was on Avi\'s list.', ['class\'s', 'Avi\'s'], OWN, 'Owners: the <b>class\'s</b> trip, <b>Avi\'s</b> list.'),
    B('The tower\'s bell rang.', SHORT, 'One tower: <b>the tower\'s bell</b>.', ['towers'], { show: S('The bell of the tower rang.') }),
    So('Owner or more than one?', ['Owns something', 'More than one'], [['Zeidy\'s', 0], ['ships', 1], ['the boss\'s', 0], ['bosses', 1]], '\'s: an owner. Just s or es: more than one.')
  ],
  done: { say: 'I can write a noun that owns something!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    made: 'The labels on Zeidy\'s map', home: 'Name three things at home the short way: Abba\'s chair, ...' }
});
