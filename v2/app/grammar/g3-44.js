/* v2/app/grammar/g3-44.js: Grammar Level 3, Lesson 44: Main verbs and helping verbs (GRAM.L03.32).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 55). Our own sentences.
   The rules taught (one point a screen): (1) the main verb shows the action; a helping verb comes before it and helps it (Eli is
   running.); (2) is, are, was, were, has, have, had and will can help a main verb (Pita has eaten the card.); (3) is helps when an
   action word comes after it; with a describing word (Eli is happy.) it links (Lesson 40).
   Break-tested: a word alone is never sorted (has alone can be a main verb: has a cat; is alone can link), so sorts are whole
   sentences about is; has, have and had are tapped only with a main verb after them; no do, does or did questions; no not between
   the two verbs; can, could and should are left out; a time word decides was or is, were or are.
   Two-right test: each pick has one right answer; every tap target is in its line once.
   Who's right?: Avi (we), Naftali (L2), Chaim (check).
   Builds on: Lesson 40 (linking verbs). Engine: gr-unit.js. Story: the clue hunt (g2-clue pages). Seat 3L2. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var TH = 'Tap the helping verb.', TM = 'Tap the main verb.', TB = 'Tap the helping verb and the main verb.';
var FH = 'Which helping verb fits?', FM = 'Which main verb fits?', MAIN = 'Which word is the main verb?', HELPS = 'In which sentence does is help?';
var HL = 'Does is help, or does it link?', BINS = ['Is helps', 'Is links'], ONE = 'Which one is written right?', SP = 'Which one is spelled right?';
GRU({
  id: 'gr-g3-44', shufPicks: true, code: 'GRAM.L03.32', game: { game: 'switch-yard', skill: 'GRAM.L03.32' },
  alt: {},
  skill: 'I can find the main verb and the helping verb.',
  builds: 'Lesson 40: linking verbs',
  photos: [['/pics/g2-clue-c2p1.webp', 'Shmuli pulls on a wet card at a pen fence. Eli holds his nose'], ['/pics/g2-clue-c2p3.webp', 'Four small pictures of two boys searching all over the farm'], ['/pics/g2-clue-c3p1.webp', 'A gray donkey pushes a red barn door with his nose. Two boys watch']],
  hook: { label: 'The Clue Hunt', title: 'A verb can have a <em>helper</em>.',
    pic: '/pics/g2-clue-cover.webp', alt: 'Shmuli and Eli run with blue cards. Pita the donkey has a card in his mouth',
    pair: [{ text: 'Pita eats the card.' }, { text: 'Pita <b>is</b> eating the card.' }], point: 'Is helps eating. Eating shows the action.',
    lines: ['<b>Zeidy hid clue cards on the farm.</b>', 'Shmuli and Eli hunt for them.', 'Today: main verbs and helping verbs.'] },
  hookb: P('Which word is the helping verb?', S('Pita is eating the card.'), ['is', 'eating', 'Pita'], 0, '<b>Is</b> helps the main verb, eating.', { pay: 'Is helps!' }),
  warm: [
    P('Which word is a linking verb?', S('The card was wet.'), ['was', 'card', 'wet'], 0, '<b>Was</b> links the card to wet.'),
    P(SP, S('is not'), ['isn\'t', 'is\'nt', 'isnt'], 0, 'The apostrophe goes where the o was: <b>isn\'t</b>.')
  ],
  teach: [
    { label: 'the main verb', title: 'The <em>main</em> verb shows the action.', vs: 'Eli runs.', text: 'Eli is running.',
      steps: [['Running shows the action. It is the main verb.', [2], 'hA'], ['Is helps it. It is the helping verb.', [1], 'hB']],
      end: 'A helping verb comes before the main verb.' },
    { label: 'helping verbs', title: 'Some <em>helping</em> verbs.', vs: 'Pita ate the card.', text: 'Pita has eaten the card.',
      steps: [['Eaten is the main verb.', [2], 'hA'], ['Has helps it.', [1], 'hB']],
      end: 'Is, are, was, were, has, have, had and will can help a main verb.' },
    { label: 'help or link', title: 'Is can <em>help</em> or <em>link</em>.', vs: 'Eli is happy.', text: 'Eli is jumping.',
      steps: [['Jumping is an action, so is helps it.', [1, 2], 'hA'], ['In Eli is happy, is links. Happy is not an action.', [], 'hB']],
      end: 'Is helps when an action word comes after it.' }
  ],
  we: [
    T('The boys are searching.', ['are'], TH, '<b>Are</b> helps the main verb, searching.', { hint: 'Which word comes before the action?' }),
    W('Which word is the main verb? Who\'s right?', S('Pita has eaten the card.'), ['Avi', 'Eaten. It shows the action.'], ['Shmuli', 'Has. It comes first.'], 0, '<b>Eaten</b> is the main verb. <b>Has</b> helps it.', { c: ['Chaim', 'Card. It is a thing.'], hint: 'Which word shows the action?', pay: 'Avi is right!' }),
    So(HL, BINS, [['Eli is running.', 0], ['Zeidy is tall.', 1], ['Pita is chewing.', 0], ['The card is wet.', 1], ['Hop is hiding.', 0], ['Eli is happy.', 1]], 'Is helps: running, chewing, hiding. Is links: tall, wet, happy.', { hint: 'Is the word after is an action?' }),
    P(FH, S('<b>The boys ___ looking for clues.</b>'), ['are', 'is', 'has'], 0, 'More than one boy: <b>are looking</b>.', { hint: 'One boy, or more?' })
  ],
  levels: ['Level 1: find the verbs', 'Level 2: pick the helping verb', 'Level 3: help or link'],
  L1: [
    T('Pita has eaten the card.', ['has'], TH, '<b>Has</b> helps the main verb, eaten.'),
    T('Zeidy will open the barn.', ['will'], TH, '<b>Will</b> helps the main verb, open.'),
    T('Eli was running.', ['running'], TM, '<b>Running</b> shows the action.'),
    P(MAIN, S('The brothers are pulling the rope.'), ['pulling', 'are', 'brothers'], 0, '<b>Pulling</b> shows the action. Are helps it.'),
    T('Hop is hiding in the hay.', ['is', 'hiding'], TB, '<b>Is</b> helps. <b>Hiding</b> is the main verb.'),
    T('The boys have found a clue.', ['found'], TM, '<b>Found</b> shows the action. Have helps it.')
  ],
  L2: [
    P(FH, S('<b>Pita ___ eaten the card!</b>'), ['has', 'have', 'is'], 0, 'One donkey: <b>has eaten</b>.'),
    P(FH, S('<b>Tomorrow Zeidy ___ hide a prize.</b>'), ['will', 'is', 'has'], 0, 'Tomorrow: <b>will hide</b>.'),
    W('Which word is the helping verb? Who\'s right?', S('Hop was sitting on the sill.'), ['Eli', 'Sill. It is the last word.'], ['Naftali', 'Was. It helps sitting.'], 1, '<b>Was</b> helps the main verb, sitting.', { c: ['Avi', 'Hop. He does it.'], pay: 'Naftali is right!' }),
    P(FH, S('<b>Yesterday Eli ___ running fast.</b>'), ['was', 'were', 'is'], 0, 'One boy, before: <b>was running</b>.'),
    P(FH, S('<b>The boys ___ found three clues.</b>'), ['have', 'has', 'is'], 0, 'More than one boy: <b>have found</b>.'),
    P(FH, S('<b>Now the boys ___ walking to the barn.</b>'), ['are', 'is', 'has'], 0, 'More than one boy, now: <b>are walking</b>.')
  ],
  L3: [
    So(HL, BINS, [['Hop is sleeping.', 0], ['The barn is red.', 1], ['Zeidy is smiling.', 0], ['The rope is long.', 1], ['Shmuli is pulling.', 0], ['Pita is gray.', 1]], 'Is helps: sleeping, smiling, pulling. Is links: red, long, gray.'),
    P(FM, S('<b>Eli is ___ the gate.</b>'), ['closing', 'closed', 'closes'], 0, 'After is: <b>closing</b>.'),
    P(FM, S('<b>Pita has ___ the card.</b>'), ['chewed', 'chewing', 'chews'], 0, 'After has: <b>chewed</b>.'),
    P(HELPS, '', ['Eli is climbing.', 'Eli is very tall.', 'Eli is so happy today.'], 0, 'Climbing is an action: <b>Eli is climbing.</b>'),
    P(FM, S('<b>Shmuli will ___ the rope.</b>'), ['pull', 'pulled', 'pulling'], 0, 'After will: <b>pull</b>.'),
    T('The wagon was full. The boys were pulling it.', ['were', 'pulling'], TB, '<b>Were</b> helps <b>pulling</b>. In the wagon was full, was links.')
  ],
  big: { label: 'Zeidy\'s clue cards', pic: '/pics/g2-clue-c3p3.webp', alt: 'A smiling grandfather opens his arms in a barn. A boy points at a donkey',
    lines: ['<b>Write the clue cards with Zeidy.</b>', 'Pick the verb for each card.'],
    steps: [
      P(FH, S('<b>Clue 1: Pita ___ hiding a card.</b>'), ['is', 'are', 'have'], 0, 'One donkey: <b>is hiding</b>.', { to: '1. Pita is hiding a card.' }),
      P(FM, S('<b>Clue 2: The boys have ___ the gate.</b>'), ['opened', 'opening', 'open'], 0, 'After have: <b>opened</b>.', { to: '2. The boys have opened the gate.' }),
      P(FH, S('<b>Clue 3: The prize ___ wait in the barn.</b>'), ['will', 'is', 'has'], 0, '<b>Will wait</b>.', { to: '3. The prize will wait in the barn.' }),
      P(FM, S('<b>Clue 4: Zeidy is ___ for you!</b>'), ['waiting', 'waited', 'waits'], 0, 'After is: <b>waiting</b>.', { to: '4. Zeidy is waiting for you!' }),
      T('Hop was sitting on the wagon.', ['was', 'sitting'], TB, '<b>Was</b> helps. <b>Sitting</b> is the main verb.')
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote a clue. What went wrong?', wrote: 'Chaim wrote <b>Pita is eat the card.</b>',
    opts: ['After is, the main verb needs -ing: eating.', 'It needs are.', 'Card needs a capital.'], right: 0,
    why: 'Is helps an -ing verb: <b>Pita is eating the card.</b>', pay: 'Eating!',
    fix: P('Fix it. Which one is right?', S('Pita is eat the card.'), ['Pita is eating the card.', 'Pita is eats the card.', 'Pita are eating the card.'], 0, '<b>Pita is eating the card.</b>') },
  mixed: [
    P(ONE, '', ['Zeidy\'s barn is red.', 'Zeidys barn is red.', 'Zeidy barn\'s is red.'], 0, 'The barn belongs to Zeidy: <b>Zeidy\'s barn</b>.'),
    P(SP, S('was not'), ['wasn\'t', 'was\'nt', 'wasnt'], 0, 'The apostrophe goes where the o was: <b>wasn\'t</b>.'),
    P(ONE, '', ['Where is the last clue?', 'Where is the last clue.', 'where is the last clue?'], 0, 'It asks: <b>Where is the last clue?</b>'),
    P('Which linking verb fits?', S('<b>The clues ___ blue.</b>'), ['are', 'is', 'am'], 0, 'More than one: <b>are</b>.')
  ],
  check: [
    T('Eli is climbing the fence.', ['is'], TH, '<b>Is</b> helps the main verb, climbing.'),
    P(FH, S('<b>The boys ___ found the barn.</b>'), ['have', 'has', 'is'], 0, 'More than one boy: <b>have found</b>.'),
    T('Pita was chewing a card.', ['chewing'], TM, '<b>Chewing</b> shows the action.'),
    So(HL, BINS, [['Hop is hopping.', 0], ['The barn is big.', 1], ['Zeidy is laughing.', 0]], 'Is helps: hopping, laughing. Is links: big.'),
    W('Which word is the helping verb? Who\'s right?', S('Shmuli will pull the wagon.'), ['Chaim', 'Will. It helps pull.'], ['Dovid', 'Wagon. It is the last word.'], 0, '<b>Will</b> helps the main verb, pull.', { c: ['Avi', 'Shmuli. He does it.'] }),
    P(FM, S('<b>Eli has ___ a clue.</b>'), ['found', 'finding', 'finds'], 0, 'After has: <b>found</b>.'),
    P(FH, S('<b>Tomorrow we ___ hunt again.</b>'), ['will', 'are', 'have'], 0, 'Tomorrow: <b>will hunt</b>.'),
    P(HELPS, '', ['Pita is running.', 'Pita is gray.', 'Pita is hungry.'], 0, 'Running is an action: <b>Pita is running.</b>'),
    T('The boys were pulling the rope.', ['were', 'pulling'], TB, '<b>Were</b> helps. <b>Pulling</b> is the main verb.'),
    P(FM, S('<b>Zeidy is ___ the door.</b>'), ['opening', 'opened', 'opens'], 0, 'After is: <b>opening</b>.'),
    P(MAIN, S('Hop has jumped on the wagon.'), ['jumped', 'has', 'wagon'], 0, '<b>Jumped</b> shows the action. Has helps it.'),
    P(FH, S('<b>Yesterday the boys ___ searching.</b>'), ['were', 'was', 'are'], 0, 'More than one boy, before: <b>were searching</b>.')
  ],
  done: { say: 'I can find helping verbs!', pic: '/pics/g2-clue-c3p4.webp', alt: 'Two boys pull hard on a rope tied to a full blue wagon. A grandfather laughs',
    made: 'Zeidy\'s clue cards', home: 'Say what you are doing now. Which word helps?' }
});
