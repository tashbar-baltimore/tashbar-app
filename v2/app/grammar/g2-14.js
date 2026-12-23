/* v2/app/grammar/g2-14.js: Grammar Level 2, Lesson 14: Action verbs (GRAM.L02.13).
   SOURCE: skill and order from her grammar books (Grade 2 map row 13). Our own sentences (her rule).
   The rule taught: an action verb tells what someone or something does (pushed, zoomed). Animals and things act too.
   Some actions are quiet (slept, thought). Words that tell what kind, where or how are not verbs.
   Cards with no sentence use only words that are never verbs (tub, bush, yard, little, happy) and verbs that are never
   nouns in the past form (zoomed, tiptoed), so no card fits both bins. Build decoys: a second action verb that also fits (accepted, alt) and a noun that fits nowhere (bush, yard, sky).
   Builds on: Lesson 5, predicates (the action word starts the predicate). Engine: gr-unit.js. Story: the little red ship (g1-ship). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var AV = ['Action verb', 'Not an action verb'];
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Then we laughed.":["We laughed then."]},
  id: 'gr-g2-14', code: 'GRAM.L02.13',
  skill: 'I can find the action verb in a sentence.',
  builds: 'Lesson 5: predicates, the telling part',
  alt: {
    'The ship zoomed across the tub.': ['The ship raced across the tub.', 'The ship sailed across the tub.'],
    'Hop jumped on the ship.': ['Hop hopped on the ship.'],
    'The water splashed us.': ['The water soaked us.'],
    'Then we laughed.': ['Then we cheered.', 'Then we clapped.'],
    'Shmuli pushed the ship.': ['Shmuli pulled the ship.'], 'Hop jumped into the tub.': ['Hop dove into the tub.'], 'Abba filled the tub.': ['Abba emptied the tub.'],
    'Eli dried the ship.': ['Eli wiped the ship.'], 'Eli rocked the ship.': ['Eli shook the ship.']
  },
  photos: [['/pics/g1-ship-p4.webp', 'The little red ship zooms across the water in the tub while Shmuli and Eli cheer'], ['/pics/g1-ship-p7.webp', 'A giant splash from the tub soaks Shmuli, Eli and a surprised wet Hop'], ['/pics/g1-ship-p8.webp', 'Hop sleeps on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship']],
  hook: { label: 'What did they do?', title: 'Action words.',
    pic: '/pics/g1-ship-p4.webp', alt: 'The little red ship zooms across the water in the tub while Shmuli and Eli cheer',
    pair: [{ text: 'The ship <b>zoomed</b>.' }, { text: 'The boys <b>cheered</b>.' }], point: 'An action verb tells what someone did.',
    lines: ['The ship <b>zoomed</b>. The boys <b>cheered</b>.', 'These words tell what they did.', 'Today: <b>action verbs</b>.'] },
  hookb: P('What did the ship do?', '<b>The ship zoomed across the tub.</b>', ['across', 'zoomed', 'tub'], 1, 'It <b>zoomed</b>. That word tells what the ship did.', { pay: 'Zoom! You found it!' }),
  warm: [
    T('Abba carried the big tub.', ['carried', 'the', 'big', 'tub'], 'Tap every word of the predicate.', 'What did Abba do? <b>carried the big tub</b>.'),
    P('Where does the predicate start?', '<b>The little red ship sank.</b>', ['at little', 'at ship', 'at sank'], 2, '<b>The little red ship</b> is the subject. The action <b>sank</b> starts the predicate.')
  ],
  teach: [
    { label: 'what he does', title: 'An <em>action verb</em> tells what someone does.', text: 'Shmuli pushed the little red ship.',
      steps: [['Who? <b>Shmuli</b>.', [0], 'hA'], ['What did he do? He <b>pushed</b>.', [1], 'hD'], ['<b>Pushed</b> is an <b>action verb</b>.', []]],
      end: 'An action verb tells what someone or something does.' },
    { label: 'things act too', title: 'Animals and things do actions <em>too</em>.', text: 'The ship zoomed across the tub.',
      steps: [['The subject: <b>The ship</b>.', [0, 1], 'hA'], ['What did it do? It <b>zoomed</b>.', [2], 'hD'], ['<b>Across the tub</b> tells where. Not a verb.', [3, 4, 5], 'hC']],
      end: 'Find what the subject did. That word is the action verb.' },
    { label: 'quiet actions', title: 'Some actions are <em>quiet</em>.', text: 'Hop slept on the warm towel.',
      steps: [['Who? <b>Hop</b>.', [0], 'hA'], ['What did he do? He <b>slept</b>.', [1], 'hD'], ['You cannot hear it, but Hop did it!', []]],
      end: 'Loud or quiet, an action verb tells what someone did.' }
  ],
  we: [
    So('Sort: action verb or not?', AV, [['zoomed', 0], ['tub', 1], ['laughed', 0], ['little', 1]], 'Action verbs: <b>zoomed, laughed</b>.', { hint: 'Can someone do it?' }),
    T('Eli jumped up and clapped.', ['jumped', 'clapped'], 'Tap the two action verbs.', 'What did Eli do? He <b>jumped</b> and <b>clapped</b>.', { hint: 'What did Eli do?' }),
    P('Which word is the action verb?', '<b>Hop hid behind the bush.</b>', ['behind', 'hid', 'bush'], 1, 'What did Hop do? He <b>hid</b>.', { hint: 'What did Hop do?' }),
    W('Who\'s right?', '<b>Shmuli and Eli cheered loudly.</b>', ['Avi', 'The action verb is loudly.'], ['Dovid', 'The action verb is cheered.'], 1, 'What did they do? They <b>cheered</b>. <b>loudly</b> tells how.', { hint: 'What did they do?', pay: 'Dovid found the action!' })
  ],
  levels: ['Level 1: find the action', 'Level 2: tap two actions', 'Level 3: add an action verb'],
  L1: [
    So('Sort: action verb or not?', AV, [['splashed', 0], ['yard', 1], ['tiptoed', 0], ['happy', 1]], 'Action verbs: <b>splashed, tiptoed</b>.'),
    So('Sort: action verb or not?', AV, [['bush', 1], ['dropped', 0], ['yellow', 1], ['carried', 0]], 'Action verbs: <b>dropped, carried</b>.'),
    So('Sort: action verb or not?', AV, [['pushed', 0], ['bunny', 1], ['slept', 0], ['big', 1]], 'Action verbs: <b>pushed, slept</b>.'),
    P('Which word is the action verb?', '<b>Abba carried a heavy tub.</b>', ['heavy', 'carried', 'Abba'], 1, 'What did Abba do? He <b>carried</b>.'),
    P('Which word is the action verb?', '<b>The sun shone on the yard.</b>', ['shone', 'yard', 'sun'], 0, 'What did the sun do? It <b>shone</b>.'),
    P('Which word is the action verb?', '<b>The yellow boat floated.</b>', ['yellow', 'boat', 'floated'], 2, 'What did the boat do? It <b>floated</b>.')
  ],
  L2: [
    T('Abba filled the tub and smiled.', ['filled', 'smiled'], 'Tap the two action verbs.', 'What did Abba do? He <b>filled</b> and <b>smiled</b>.'),
    T('Shmuli grabbed the ship and ran.', ['grabbed', 'ran'], 'Tap the two action verbs.', 'What did Shmuli do? He <b>grabbed</b> and <b>ran</b>.'),
    T('Hop jumped on and squeaked.', ['jumped', 'squeaked'], 'Tap the two action verbs.', 'What did Hop do? He <b>jumped</b> and <b>squeaked</b>.'),
    T('Eli and Avi ran and hid.', ['ran', 'hid'], 'Tap the two action verbs.', 'What did Eli and Avi do? They <b>ran</b> and <b>hid</b>. The first and joins two names.'),
    T('Eli wiped his face and laughed.', ['wiped', 'laughed'], 'Tap the two action verbs.', 'What did Eli do? He <b>wiped</b> and <b>laughed</b>.'),
    T('The ship tipped and flipped.', ['tipped', 'flipped'], 'Tap the two action verbs.', 'What did the ship do? It <b>tipped</b> and <b>flipped</b>.')
  ],
  L3: [
    P('Which action verb fits?', 'Hop ___ into the water.', ['bush', 'jumped', 'yellow'], 1, 'What did Hop do? He <b>jumped</b>.'),
    P('Which action verb fits?', 'Eli ___ the duck on the ship.', ['placed', 'little', 'bush'], 0, 'What did Eli do? He <b>placed</b> the duck.'),
    P('Which action verb fits?', 'The boys ___ away on tiptoe.', ['happy', 'tub', 'crept'], 2, 'What did the boys do? They <b>crept</b>.'),
    B('Shmuli pushed the ship.', 'Pick an action verb. Build it.', 'An action verb tells what he did: <b>pushed</b> or <b>pulled</b>.', ['pulled', 'bush'], { show: S('Shmuli ___ the ship.') }),
    B('Hop jumped into the tub.', 'Pick an action verb. Build it.', 'An action verb tells what Hop did: <b>jumped</b> or <b>dove</b>.', ['dove', 'yard'], { show: S('Hop ___ into the tub.') }),
    B('Abba filled the tub.', 'Pick an action verb. Build it.', 'An action verb tells what Abba did: <b>filled</b> or <b>emptied</b>.', ['emptied', 'sky'], { show: S('Abba ___ the tub.') })
  ],
  big: { label: 'Make Eli\'s story zoom', pic: '/pics/g1-ship-p7.webp', alt: 'A giant splash from the tub soaks Shmuli, Eli and a surprised wet Hop',
    lines: ['<b>Eli\'s ship story:</b>', 'The ship went across the tub. Hop went on the ship. The water went on us.'],
    steps: [
      P('Which word does Eli use too much?', '', ['ship', 'went', 'water'], 1, 'Eli says <b>went</b> three times. A stronger action verb shows what really happened.', { pay: 'You spotted it!' }),
      B('The ship zoomed across the tub.', 'Use a new action verb, not went.', 'The ship <b>zoomed</b> (or raced, or sailed). Now we can see it!', ['raced', 'sailed', 'went'], { from: 'The ship went across the tub.', to: '*' }),
      B('Hop jumped on the ship.', 'Use a new action verb, not went.', 'Hop <b>jumped</b> (or hopped) on the ship.', ['hopped', 'went'], { from: 'Hop went on the ship.', to: '*' }),
      B('The water splashed us.', 'Use a new action verb, not went.', 'The water <b>splashed</b> (or soaked) us.', ['soaked', 'went'], { from: 'The water went on us.', to: '*' }),
      B('Then we laughed.', 'Add the last line. Pick a verb.', 'Then we <b>laughed</b> (or cheered, or clapped).', ['cheered', 'clapped'], { to: '*', show: S('Then we ___.') })
    ] },
  oops: { who: 'Dovid', say: 'Dovid picked the verb. What went wrong?', wrote: 'Dovid says: In <b>The little ship sank.</b> the verb is <b>little</b>.',
    opts: ['Little tells what kind. Sank is the verb.', 'Ship is the verb.', 'Nothing is wrong.'], right: 0,
    why: '<b>Little</b> tells what kind of ship. What did the ship do? It <b>sank</b>.', pay: 'The ship sank!',
    fix: P('Which is the action verb?', '<b>The little ship sank.</b>', ['little', 'ship', 'sank'], 2, 'What did the ship do? It <b>sank</b>.') },
  mixed: [
    P('Where does the comma go?', 'May 8 2026', ['May, 8 2026', 'May 8, 2026', 'May 8 2026,'], 1, 'Between the day and the year: <b>May 8, 2026</b>.'),
    P('Which word needs a mark?', '<b>Elis ships sank.</b>', ['ships', 'Elis', 'sank'], 1, "The ships belong to Eli: <b>Eli's</b>. <b>ships</b> is just more than one."),
    T('The red ship sank in the tub.', ['The', 'red', 'ship'], 'Tap every word of the subject.', 'What sank? <b>The red ship</b>. That is the subject.')
  ],
  check: [
    So('Sort: action verb or not?', AV, [['tiptoed', 0], ['bush', 1], ['shouted', 0], ['little', 1]], 'Action verbs: <b>tiptoed, shouted</b>.'),
    T('Hop sniffed and hopped away.', ['sniffed', 'hopped'], 'Tap the two action verbs.', 'What did Hop do? He <b>sniffed</b> and <b>hopped</b>.'),
    P('Which word is the action verb?', '<b>The water spilled out.</b>', ['water', 'spilled', 'out'], 1, 'What did the water do? It <b>spilled</b>.'),
    W('Who\'s right?', '<b>Eli waved happily.</b>', ['Naftali', 'The verb is waved.'], ['Dovid', 'The verb is happily.'], 0, 'What did Eli do? He <b>waved</b>. <b>happily</b> tells how.', { c: ['Avi', 'The verb is Eli.'] }),
    P('Which action verb fits?', 'Abba ___ the tub with water.', ['yellow', 'bunny', 'filled'], 2, 'What did Abba do? He <b>filled</b> the tub.'),
    B('Eli dried the ship.', 'Pick an action verb. Build it.', 'An action verb tells what Eli did: <b>dried</b> or <b>wiped</b>.', ['wiped', 'yard'], { show: S('Eli ___ the ship.') }),
    So('Sort: action verb or not?', AV, [['yard', 1], ['grabbed', 0], ['happy', 1], ['cheered', 0]], 'Action verbs: <b>grabbed, cheered</b>.'),
    T('Abba laughed and the boys clapped.', ['laughed', 'clapped'], 'Tap the two action verbs.', 'What did Abba do? He <b>laughed</b>. What did the boys do? They <b>clapped</b>.'),
    P('Which word is the action verb?', '<b>Hop slept on a towel.</b>', ['slept', 'towel', 'Hop'], 0, 'What did Hop do? He <b>slept</b>, a quiet action.'),
    P('Which action verb fits?', 'The ship ___ in the tub.', ['bobbed', 'red', 'bush'], 0, 'What did the ship do? It <b>bobbed</b>.'),
    B('Eli rocked the ship.', 'Pick an action verb. Build it.', 'An action verb tells what Eli did: <b>rocked</b> or <b>shook</b>.', ['shook', 'bush'], { show: S('Eli ___ the ship.') }),
    T('Abba laughed at the joke and clapped.', ['laughed', 'clapped'], 'Tap the two action verbs.', 'What did Abba do? He <b>laughed</b> and <b>clapped</b>.')
  ],
  done: { say: 'I can find action verbs!', pic: '/pics/g1-ship-p8.webp', alt: 'Hop sleeps on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship',
    made: 'The lines you made zoom', home: 'Act out three action verbs at home: jump, clap, wave.' }
});
