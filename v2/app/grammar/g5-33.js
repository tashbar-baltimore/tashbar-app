/* v2/app/grammar/g5-33.js: Grammar Level 5, Lesson 33: A pronoun matches its noun (GRAM.L05.28). Seat G5-TAIL (plan grammar-3L3-G5D-PLAN.md, rows of seat GR-B split 2026-12-22).
   SOURCE: skill and order from her Grade 5 grammar book, lessons 41-43 (the review lesson goes to the game). Our own sentences (her rule).
   One step past Level 4, Lesson 20 (pronouns): the pronoun has to match the noun it stands for, and it has to be clear which noun.
   The rules taught (each checked against words that could break them):
   - One boy or man: he, his, him. One thing: it, its. Many: they, their, them.
   - Two boys named, and he could mean either: say the name again so it is clear.
   Break cases kept out: everyone, each, every ... their (two ways in books; g5-31 Level 6); it for a group (the crew, the team);
   an animal with a name (his or its: both used); girls and women (her, she: not in our stories here).
   Two-right test: builds keep the subject first, decoys are the pronouns of the other number; the drone line with a moving phrase
   carries its other order in alt. tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Binyamin in the check.
   Builds on: Level 4, Lesson 20: pronouns. Engine: gr-unit.js.
   Story: Book B2, Ridge Trail: Avrumi writes his letter home. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TPN = 'Tap the pronoun and its noun.', FIT = 'Which word fits?', CLR = 'Which one is clear?', BP = 'Use the right pronoun. Build it.',
  TE = 'Tap every pronoun.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-33', code: 'GRAM.L05.28', shufPicks: true,
  skill: 'I can match a pronoun to its noun.',
  builds: 'Level 4, Lesson 20: pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.28' },
  alt: {
    'The drone found us with its camera.': ['With its camera the drone found us.']
  },
  photos: [['/pics/core-c45-b2-ch1.webp', 'The bunk on Ridge Trail; Avrumi points at an anvil cloud'], ['/pics/core-c45-b2-ch4.webp', 'Everything from their packs laid out on a poncho; a deer runs off']],
  hook: { label: 'Who is he?', title: 'Which one is clear?',
    pic: '/pics/core-c45-b2-ch1.webp', alt: 'The bunk on Ridge Trail; Avrumi points at an anvil cloud',
    pair: [{ text: 'Avrumi saw Tzvi Hirsch. He waved.' }, { text: 'Avrumi saw Tzvi Hirsch. <b>Tzvi Hirsch</b> waved.' }], point: 'He could be either boy. Say the name again.',
    lines: ['Avrumi saw Tzvi Hirsch. He waved.', 'Avrumi saw Tzvi Hirsch. Tzvi Hirsch waved.'] },
  hookb: P(FIT, S('The boys packed ___ bags.'), ['their', 'his', 'theirs'], 0, 'The boys are many: <b>their</b>.', { pay: 'Yes!' }),
  warm: [
    P(FIT, S('We have ___ supper. (eat)'), ['eaten', 'ate', 'eated'], 0, 'After have: the third form, <b>eaten</b>.'),
    P('How do you show a product name?', S('Sea Breeze soap'), ['no marks', 'quotation marks', 'a capital on soap'], 0, 'A product: capitals on the brand, <b>no marks</b>.')
  ],
  teach: [
    { label: 'one', title: 'One boy, one pronoun', text: 'Avrumi lost his cap.',
      steps: [['<b>Avrumi</b>: one boy.', [0], 'hA'],
        ['So the pronoun is <b>his</b>.', [2], 'hB']],
      end: 'The pronoun matches its noun.' },
    { label: 'many', title: 'Many, then their', text: 'The boys packed their bags.',
      steps: [['<b>The boys</b>: more than one.', [0, 1], 'hA'],
        ['So the pronoun is <b>their</b>.', [3], 'hB']],
      end: 'One: he, his, it, its. Many: they, their.' },
    { label: 'clear', title: 'Say the name again', text: 'Avrumi saw Tzvi Hirsch. Tzvi Hirsch waved.',
      steps: [['Two boys. <b>He</b> could mean either.', [0, 2, 3], 'hA'],
        ['So say the name again.', [5, 6], 'hB']],
      end: 'Two boys? Say the name again.' }
  ],
  we: [
    T('The drone lost its signal.', ['drone', 'its'], TPN, '<b>its</b> stands for the <b>drone</b>: one thing.', { hint: 'Find its. Who owns the signal?' }),
    P(FIT, S('The rangers drove ___ truck.'), ['their', 'his', 'they'], 0, 'The rangers are many: <b>their</b>.', { hint: 'One ranger or many?' }),
    W('Who is right?', S('Avrumi gave Tzvi Hirsch the map. ___ was happy.'), ['Avrumi', '<b>Tzvi Hirsch</b> was happy.<br>Two boys: say the name.'], ['Yehuda', '<b>He</b> was happy.<br>He is short and clear.'], 0, 'Two boys. <b>He</b> could mean either. Say the name.', { c: ['Binyamin', '<b>It</b> was happy.<br>The map comes last.'], hint: 'Could he mean two boys?', pay: 'Avrumi got it!' }),
    B('The boys packed their bags.', BP, 'Many boys: <b>their</b>.', ['his', 'its'], { show: S('The boys packed ___ bags.'), hint: 'One or many?' })
  ],
  levels: ['Level 1: one or many', 'Level 2: find its noun', 'Level 3: make it clear'],
  L1: [
    P(FIT, S('The drone turned ___ light on.'), ['its', 'their', 'it'], 0, 'One drone: <b>its</b>.'),
    So('His or their?', ['his', 'their'], [['Avrumi lost ___ cap.', 0], ['The boys lost ___ caps.', 1], ['Yehuda found ___ pack.', 0], ['The rangers drove ___ truck.', 1]], 'One boy: <b>his</b>. Many: <b>their</b>.'),
    T('Tzvi Hirsch dropped his map.', ['Tzvi', 'Hirsch', 'his'], TPN, '<b>his</b> stands for <b>Tzvi Hirsch</b>.'),
    B('The rangers checked their radios.', BP, 'Many rangers: <b>their</b>.', ['his', 'its'], { show: S('The rangers checked ___ radios.') })
  ],
  L2: [
    P(FIT, S('The boys hiked fast. ___ reached the ledge.'), ['They', 'He', 'It'], 0, 'The boys are many: <b>They</b>.'),
    T('The stones were white, so they shone.', ['stones', 'they'], TPN, '<b>they</b> stands for the <b>stones</b>.'),
    B('Avrumi built the arrow, and he smiled.', BP, 'One boy: <b>he</b>.', ['they', 'it'], { show: S('Avrumi built the arrow, and ___ smiled.') }),
    F('Which pronouns stand for many? Tap each one.', ['they', 'their', 'he', 'them', 'his'], ['they', 'their', 'them'], 'Many: <b>they, their, them</b>. He and his are one.')
  ],
  L3: [
    P(CLR, '', ['Avrumi called Yehuda. Yehuda was tired.', 'Avrumi called Yehuda. He was tired.', 'Avrumi called Yehuda. They were tired.'], 0, 'Two boys. Say the name: <b>Yehuda was tired</b>.'),
    So('Clear or not clear?', ['clear', 'not clear'], [['Dovid saw Reb Akiva. Dovid waved.', 0], ['Dovid saw Reb Akiva. He waved.', 1], ['Avrumi lost his cap.', 0], ['Avrumi met Yehuda. He laughed.', 1]], 'Two people and <b>he</b>? Not clear. Say the name.'),
    T('Avrumi lost his cap, and he looked for it.', ['his', 'he', 'it'], TE, '<b>his, he</b> stand for Avrumi. <b>it</b> stands for the cap.'),
    P('Who does he mean?', S('Reb Akiva called Avrumi. He was worried.'), ['not clear', 'Reb Akiva', 'Avrumi'], 0, 'Two people. <b>He</b> could be either. Say the name.')
  ],
  big: { label: 'Fix Avrumi\'s letter home', pic: '/pics/core-c45-b2-ch1.webp', alt: 'The bunk on Ridge Trail; Avrumi points at an anvil cloud',
    lines: ['<b>Avrumi\'s letter home, first try:</b>', 'The boys lost his way. The drone found us with their camera. The rangers drove its truck. Avrumi met Tzvi Hirsch, and he cried.'],
    steps: [
      B('The boys lost their way.', 'Fix the pronoun. Build it.', 'Many boys: <b>their</b>.', ['his', 'its'], { from: 'The boys lost his way.', to: '*', pay: 'In the letter!' }),
      B('The drone found us with its camera.', 'Fix the pronoun. Build it.', 'One drone: <b>its</b>.', ['their', 'his'], { from: 'The drone found us with their camera.', to: '*' }),
      B('The rangers drove their truck.', 'Fix the pronoun. Build it.', 'Many rangers: <b>their</b>.', ['its', 'his'], { from: 'The rangers drove its truck.', to: '*' }),
      P(CLR, '', ['Avrumi met Tzvi Hirsch, and Tzvi Hirsch cried.', 'Avrumi met Tzvi Hirsch, and he cried.', 'Avrumi met Tzvi Hirsch, and they cried.'], 0, 'Two boys. Say the name again.', { from: 'Avrumi met Tzvi Hirsch, and he cried.', to: 'Avrumi met Tzvi Hirsch, and Tzvi Hirsch cried.' }),
      W('Who is right?', S('The boys saw the drone. ___ waved at it.'), ['Yehuda', '<b>They</b> waved.<br>The boys are many.'], ['Binyamin', '<b>He</b> waved.<br>Boys take he.'], 0, 'The boys are many: <b>They</b>.', { c: ['Avrumi', '<b>It</b> waved.<br>The drone comes last.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>The ranger checked their map.</b>',
    opts: ['One ranger: his, not their.', 'Map should be maps here.', 'Nothing is wrong. It is right.'], right: 0,
    why: 'One ranger: <b>The ranger checked his map.</b>', pay: 'You got it!',
    fix: B('The ranger checked his map.', 'Fix the pronoun. Build it.', 'One ranger: <b>his</b>.', ['their', 'its'], { show: S('The ranger checked ___ map.') }) },
  mixed: [
    P(FIT, S('Yesterday we ___ to the lake. (go)'), ['went', 'gone', 'goed'], 0, 'No helper: the past form, <b>went</b>.'),
    P('Which word is the linking verb?', S('The trail looked steep.'), ['looked', 'steep', 'the trail'], 0, 'The trail was steep. <b>looked</b> links.'),
    P(FIT, S('Scout has ___ the cap.'), ['found', 'finding', 'find'], 0, 'Has, then the past form: <b>found</b>.'),
    P('How do you show the title?', S('a song: Light the Lamp'), ['quotation marks', 'slanted letters', 'no marks'], 0, 'A song is short: <b>quotation marks</b>.')
  ],
  check: [
    T('The ranger raised his radio.', ['ranger', 'his'], TPN, '<b>his</b> stands for the <b>ranger</b>: one man.'),
    P(FIT, S('Reb Akiva lost ___ pen.'), ['his', 'their', 'them'], 0, 'One man: <b>his</b>.'),
    So('His or their?', ['his', 'their'], [['Tzvi Hirsch tied ___ boots.', 0], ['The boys tied ___ boots.', 1], ['Reb Akiva read ___ list.', 0], ['The campers read ___ lists.', 1]], 'One: <b>his</b>. Many: <b>their</b>.'),
    W('Who is right?', S('Yehuda met Binyamin. Binyamin laughed.'), ['Binyamin', 'It is clear.<br>Two boys: the name says who.'], ['Avrumi', 'Use <b>He</b> laughed.<br>He is always clear.'], 0, 'Two boys. <b>He</b> could mean either. The name is clear.', { c: ['Yehuda', 'Use <b>They</b> laughed.<br>Two boys, so they.'] }),
    B('The boys found their trail.', BP, 'Many boys: <b>their</b>.', ['his', 'its'], { show: S('The boys found ___ trail.') }),
    T('The drone flew, and it beeped.', ['drone', 'it'], TPN, '<b>it</b> stands for the <b>drone</b>.'),
    P(CLR, '', ['Dovid met Reb Akiva. Reb Akiva smiled.', 'Dovid met Reb Akiva. He smiled at once.', 'Dovid met Reb Akiva. They smiled.'], 0, 'Two people. Say the name again.'),
    F('Which pronouns stand for one? Tap each one.', ['he', 'they', 'his', 'it', 'their'], ['he', 'his', 'it'], 'One: <b>he, his, it</b>. They and their are many.'),
    B('Avrumi waved, and he smiled.', BP, 'One boy: <b>he</b>.', ['they', 'it'], { show: S('Avrumi waved, and ___ smiled.') }),
    P(FIT, S('Avrumi ran. ___ hid in the trees.'), ['He', 'They', 'Its'], 0, 'One boy: <b>He</b>.'),
    So('Clear or not clear?', ['clear', 'not clear'], [['Yehuda saw Avrumi. Avrumi waved.', 0], ['Yehuda saw Avrumi. He waved.', 1], ['The boys ate their lunch.', 0], ['Reb Akiva met Dovid. He smiled.', 1]], 'Two people and <b>he</b>? Not clear. Say the name.'),
    T('The boys lit the fire, and they sat by it.', ['they', 'it'], TE, '<b>they</b>: the boys. <b>it</b>: the fire.')
  ],
  done: { say: 'I can match a pronoun to its noun!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'Avrumi\'s letter home', home: 'Tell about two friends. Make it clear who did what.' }
});
