/* v2/app/grammar/g5-20.js: Grammar Level 5, Lesson 20: Plural possessive nouns (GRAM.L05.17). Seat GR-B (plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 24. Our own sentences (her rule).
   One step past Lesson 19 (one owner: 's) and Lesson 15 (plurals): many owners.
   The rules taught (each checked against words that could break them):
   - Many owners, and the plural ends in s: add just ' (the boys' boat, the birds' nests).
   - Many owners, and the plural has no s: add 's (the children's room, the men's shul, the people's coats).
   - First ask: one owner or many? Every item shows how many (the coats of the boys, two brothers, one rebbe).
   Break cases kept out: names that end in s as many owners (the Weisses'); a phrase where one owner or many both fit
   (the boy's bikes / the boys' bikes with nothing to say how many); it's and its.
   Two-right test: every build shows the owners in a "the X of the Y" line, so one form is right; the decoy is the other form.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Binyamin in the check.
   Builds on: Level 5, Lesson 19: possessive nouns (one owner). Engine: gr-unit.js.
   Story: Book B1, the shul: the boys make the signs for the shul dinner. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var HOW = 'One owner or many?', HB = ['One owner', 'Many owners'], SHORT = 'Say it the short way. Build it.', MARK = 'Add the marks. Build it.',
  FIX = 'Fix it. Build it.', WS = 'Which one is spelled right?', MANY = 'Tap every word that shows many owners.', MANYF = 'Tap every one with many owners.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-20', code: 'GRAM.L05.17', shufPicks: true,
  skill: 'I can write nouns that many people own.',
  builds: 'Level 5, Lesson 19: possessive nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.17' },
  alt: { 'The men\'s hats hung by the door.': ['By the door hung the men\'s hats.'], 'The men\'s coats are in the hall.': ['In the hall are the men\'s coats.'] },
  photos: [['/pics/core-c45-b1-ch10.webp', 'A boy shows a homemade wind alarm to Rabbi Feldman and the boys in a sukkah'], ['/pics/core-c45-b1-cover.webp', 'Four boys stare into an empty silver box']],
  hook: { label: 'One boy or many?', title: 'One boy or many boys?',
    pic: '/pics/core-c45-b1-cover.webp', alt: 'Four boys stare into an empty silver box',
    pair: [{ text: 'the <b>boy\'s</b> box (one boy)' }, { text: 'the <b>boys\'</b> box (four boys)' }], point: 'Many owners ending in s: add just \'.',
    lines: ['the boy\'s box (one boy)', 'the boys\' box (four boys)'] },
  hookb: P('Who owns the box?', S('The boys\' box is empty.'), ['many boys', 'one boy', 'the shul'], 0, '<b>boys\'</b>: the mark is after the s. Many boys.', { pay: 'Yes!' }),
  warm: [
    B('We found Zeidy\'s map.', SHORT, 'Zeidy owns it: <b>Zeidy\'s map</b>.', ['Zeidys'], { show: S('We found the map of Zeidy.') }),
    P('Which plural is spelled right?', 'Two ___ sang. (child)', ['children', 'childs', 'childrens'], 0, 'Child changes: <b>children</b>.')
  ],
  teach: [
    { label: 'many owners', title: 'Many owners, ending in s', text: 'One boy\'s hat. Two boys\' hats.',
      steps: [['One boy: <b>boy\'s</b>.', [1], 'hA'],
        ['Two boys: <b>boys\'</b>. Just add \'.', [5], 'hB']],
      end: 'Many owners ending in s: add just \'.' },
    { label: 'no s at the end', title: 'Many owners, no s', text: 'The children\'s room. The men\'s shul.',
      steps: [['<b>Children</b> has no s: add <b>\'s</b>.', [1], 'hA'],
        ['<b>Men</b> has no s: add <b>\'s</b>.', [5], 'hB']],
      end: 'Many owners with no s at the end: add \'s.' },
    { label: 'how many?', title: 'First ask: how many owners?', text: 'The boy\'s bikes. The boys\' bikes.',
      steps: [['<b>boy\'s</b>: one boy owns them.', [1], 'hA'],
        ['<b>boys\'</b>: many boys own them.', [5], 'hB']],
      end: 'One owner: \'s. Many owners with s: just \'.' }
  ],
  we: [
    So(HOW, HB, [['the boy\'s', 0], ['the boys\'', 1], ['the man\'s', 0], ['the men\'s', 1]], 'One: <b>boy\'s, man\'s</b>. Many: <b>boys\', men\'s</b>.', { hint: 'Is the owner word one or many?' }),
    B('The boys\' coats were wet.', SHORT, 'Many boys: <b>the boys\' coats</b>.', ['boy\'s'], { show: S('The coats of the boys were wet.'), hint: 'Boys ends in s.' }),
    W('Who is right?', 'Say it the short way:<br><b>the room of the children</b>', ['Tzvi Hirsch', 'the children\'s room<br>No s at the end: add \'s.'], ['Avrumi', 'the childrens\' room<br>Many owners: add \'.'], 0, 'Children has no s: add \'s. <b>the children\'s room</b>.', { c: ['Yehuda', 'the childrens room<br>No mark at all.'], hint: 'Does children end in s?', pay: 'Tzvi Hirsch got it!' }),
    T('The boys\' bikes were by the teachers\' room.', ['boys\'', 'teachers\''], MANY, 'Many owners: <b>boys\'</b> and <b>teachers\'</b>.', { hint: 'Look for the mark after the s.' })
  ],
  levels: ['Level 1: one or many?', 'Level 2: say it short', 'Level 3: add the marks'],
  L1: [
    So(HOW, HB, [['the dog\'s', 0], ['the dogs\'', 1], ['the child\'s', 0], ['the children\'s', 1]], 'One: <b>dog\'s, child\'s</b>. Many: <b>dogs\', children\'s</b>.'),
    T('We saw the ships\' sails and the men\'s boots.', ['ships\'', 'men\'s'], MANY, 'Many owners: <b>ships\'</b> and <b>men\'s</b>.'),
    F(MANYF, ['the boys\'', 'the boy\'s', 'the men\'s', 'the man\'s', 'the birds\''], ['the boys\'', 'the men\'s', 'the birds\''], 'Many owners: <b>the boys\', the men\'s, the birds\'</b>.'),
    T('The children\'s coats hung in the teachers\' room.', ['children\'s', 'teachers\''], MANY, 'Many owners: <b>children\'s</b> and <b>teachers\'</b>.'),
    P('Who owns the nest?', S('The bird\'s nest was high.'), ['one bird', 'many birds', 'the tree'], 0, '<b>bird\'s</b>: the mark is before the s. One bird.')
  ],
  L2: [
    B('The men\'s shul is near.', SHORT, 'Men has no s: <b>men\'s</b>.', ['mens\''], { show: S('The shul of the men is near.') }),
    B('The birds\' nests were high.', SHORT, 'Many birds: <b>birds\'</b>.', ['bird\'s'], { show: S('The nests of the birds were high.') }),
    P(WS, '', ['the children\'s room', 'the childrens\' room', 'the childrens room'], 0, 'Children has no s: add \'s.'),
    B('The teachers\' lunch was ready.', SHORT, 'Many teachers: <b>teachers\'</b>.', ['teacher\'s'], { show: S('The lunch of the teachers was ready.') }),
    B('The people\'s coats were wet.', SHORT, 'People has no s: <b>people\'s</b>.', ['peoples\''], { show: S('The coats of the people were wet.') })
  ],
  L3: [
    B('The boys\' kites and Cody\'s kite flew.', MARK, 'Many boys: <b>boys\'</b>. One Cody: <b>Cody\'s</b>.', ['boys', 'Codys'], { show: S('The boys kites and Codys kite flew. (many boys)') }),
    B('The men\'s hats hung by the door.', SHORT, 'Men has no s: <b>men\'s</b>.', ['mens'], { show: S('The hats of the men hung by the door.') }),
    B('The dogs\' bowls were empty.', SHORT, 'Many dogs: <b>dogs\'</b>.', ['dog\'s'], { show: S('The bowls of the dogs were empty.') }),
    B('The children\'s songs were loud.', SHORT, 'Children has no s: <b>children\'s</b>.', ['childrens\''], { show: S('The songs of the children were loud.') })
  ],
  big: { label: 'Fix the dinner signs', pic: '/pics/core-c45-b1-ch10.webp', alt: 'A boy shows a homemade wind alarm to Rabbi Feldman and the boys in a sukkah',
    lines: ['<b>The signs for the shul dinner, first try:</b>', 'This is the mens table. This is the childrens room. This is the boy\'s choir (all the boys). This is the rebbes\' table (one rebbe).'],
    steps: [
      B('This is the men\'s table.', FIX, 'Men has no s: <b>men\'s</b>.', ['mens'], { from: 'This is the mens table.', to: 'This is the men\'s table.', pay: 'Sign fixed!' }),
      B('This is the children\'s room.', FIX, 'Children has no s: <b>children\'s</b>.', ['childrens\''], { from: 'This is the childrens room.', to: 'This is the children\'s room.' }),
      B('This is the boys\' choir.', FIX, 'All the boys: <b>boys\'</b>.', ['boy\'s'], { from: 'This is the boy\'s choir (all the boys).', to: 'This is the boys\' choir.' }),
      B('This is the rebbe\'s table.', FIX, 'One rebbe: <b>rebbe\'s</b>.', ['rebbes\''], { from: 'This is the rebbes\' table (one rebbe).', to: 'This is the rebbe\'s table.' }),
      W('Who is right?', 'Say it the short way:<br><b>the coats of the guests</b>', ['Avrumi', 'the guests\' coats<br>Many guests, ending in s: add \'.'], ['Yehuda', 'the guest\'s coats<br>Add \'s to every owner.'], 0, 'Many guests: <b>the guests\' coats</b>.', { c: ['Binyamin', 'the guests\'s coats<br>Add \'s after the s.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The mens\' coats are in the hall.</b>',
    opts: ['Men has no s: it should be men\'s.', 'It should be mans\'.', 'Nothing. It is right.'], right: 0,
    why: 'Men has no s at the end: add \'s. <b>men\'s</b>.', pay: 'Sharp!',
    fix: B('The men\'s coats are in the hall.', FIX, 'Men has no s: <b>men\'s</b>.', ['mens\'']) },
  mixed: [
    P('Which one is spelled right?', '', ['the boss\'s desk', 'the bosses desk', 'the boss desk\'s'], 0, 'One boss: add \'s.'),
    P('Which one has the commas right?', '', ['We met Cody, our friend.', 'We met Cody our, friend.', 'We met, Cody our friend.'], 0, 'At the end: one comma before it.'),
    P('Which one fits?', 'We packed two big ___. (box)', ['boxes', 'box\'s', 'boxes\''], 0, 'Nobody owns anything: <b>boxes</b>.'),
    P('Which verb fits?', S('The class ___ in the shul.'), ['is', 'are', 'be'], 0, 'A class is one group: <b>is</b>.')
  ],
  check: [
    So(HOW, HB, [['the cat\'s', 0], ['the cats\'', 1], ['the woman\'s', 0], ['the women\'s', 1]], 'One: <b>cat\'s, woman\'s</b>. Many: <b>cats\', women\'s</b>.'),
    B('The boys\' boat is blue.', SHORT, 'Many boys: <b>boys\'</b>.', ['boy\'s'], { show: S('The boat of the boys is blue.') }),
    T('The campers\' packs were by the children\'s tent.', ['campers\'', 'children\'s'], MANY, 'Many owners: <b>campers\'</b> and <b>children\'s</b>.'),
    W('Who is right?', 'Say it the short way:<br><b>the toys of the babies</b>', ['Binyamin', 'the babies\' toys<br>Many babies, ending in s: add \'.'], ['Tzvi Hirsch', 'the baby\'s toys<br>Add \'s to the owner.'], 0, 'Many babies: <b>the babies\' toys</b>.', { c: ['Avrumi', 'the babys\' toys<br>Add \' after baby.'] }),
    B('The children\'s lunch was ready.', SHORT, 'Children has no s: <b>children\'s</b>.', ['childrens\''], { show: S('The lunch of the children was ready.') }),
    F(MANYF, ['the dogs\'', 'the dog\'s', 'the women\'s', 'the woman\'s', 'the ships\''], ['the dogs\'', 'the women\'s', 'the ships\''], 'Many owners: <b>the dogs\', the women\'s, the ships\'</b>.'),
    P(WS, '', ['the men\'s hats', 'the mens\' hats', 'the mens hats'], 0, 'Men has no s: add \'s.'),
    B('The two brothers\' bikes were new.', SHORT, 'Two brothers: <b>brothers\'</b>.', ['brother\'s'], { show: S('The bikes of the two brothers were new.') }),
    B('The people\'s cheers were loud.', SHORT, 'People has no s: <b>people\'s</b>.', ['peoples\''], { show: S('The cheers of the people were loud.') }),
    T('The teachers\' cars and the boys\' bikes were wet.', ['teachers\'', 'boys\''], MANY, 'Many owners: <b>teachers\'</b> and <b>boys\'</b>.'),
    P('Which one fits?', 'One boy owns it: the ___ cap.', ['boy\'s', 'boys\'', 'boys'], 0, 'One boy: <b>boy\'s</b>.'),
    B('The sailors\' ropes were long.', SHORT, 'Many sailors: <b>sailors\'</b>.', ['sailor\'s'], { show: S('The ropes of the sailors were long.') })
  ],
  done: { say: 'I can write nouns that many people own!', pic: '/pics/core-c45-b1-cover.webp', alt: 'Four boys stare into an empty silver box',
    made: 'The shul dinner signs', home: 'At home, say it the short way: the room of the children.' }
});
