/* v2/app/grammar/g3-30.js: Grammar Level 3, Lesson 30: Action verbs.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 36, Action verbs). Our own sentences.
   The rules taught (one point a screen): an action verb tells what someone or something does (cut, ran, carried). Actions you do in your
   head count too (think, wish, hope: as her book teaches). Is, are, was and were are verbs, but not action verbs: nobody does anything.
   Break-tested: feel, look, smell, taste, seem, become, grow, get and have can be action or not ("Eli looked at it" / "Eli looked sad"):
   never used; "know" is left out (books differ); bare cards in the sort are only words with one job (jumped, ran, thinks, laughed, hung;
   is, are, was, were; sukkah, table, chair, happy, red), never rain, chain, wet, hope or hopes, which are also things or other actions;
   helping verbs (is hanging) wait for Lesson 44: no is + -ing anywhere.
   Two-right test: each pick sentence has one action verb or none; "Is there an action verb?" asks offer the being verb, a describing word
   and "No action verb"; build decoys fit nowhere in the line (cups; was, were or is where they make no English, or only the line with no action, which the ask rules out), never a describing word or a thing that fits (GRAM-G3-F note: 'the long chain', 'the wet boys' were second right lines).
   Builds on: Level 3, Lesson 29 (verbs). Engine: gr-unit.js. Story: Rain on the Sukkah (g1-sukkah pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var AV = 'Which word is the action verb?', TA = 'Tap every action verb.', ANY = 'Is there an action verb?', HAS = 'Which sentence has an action verb?';
var BINS = ['Action verb', 'Verb, not an action', 'Not a verb'], NO = 'No action verb', BU = 'Build it. Use an action verb.';
GRU({
  id: 'gr-g3-30', code: 'GRAM.L03.23', game: { game: 'switch-yard', skill: 'GRAM.L03.23' },
  alt: {},
  skill: 'I can find action verbs.',
  builds: 'Level 3, Lesson 29: verbs',
  photos: [['/pics/g1-sukkah-p1.webp', 'Shmuli and Eli hold up a long green and red paper chain at a kitchen table with scissors and paper scraps'], ['/pics/g1-sukkah-p3.webp', 'Shmuli, Eli and Abba run through the pouring rain with a box of decorations over their heads, laughing'], ['/pics/g1-sukkah-p7.webp', 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah with challah, chicken and salads on the table']],
  hook: { label: 'Rain on the sukkah', title: 'Action or not?',
    pic: '/pics/g1-sukkah-cover.webp', alt: 'Shmuli and Eli share an umbrella in the rain outside a decorated sukkah with a paper chain and fruit',
    pair: [{ text: 'Shmuli <b>hangs</b> the chain.' }, { text: 'The chain <b>is</b> long.' }], point: 'You can see Shmuli hang it: hangs is an action verb. Is is a verb, but nobody does anything.',
    lines: ['<b>Shmuli hangs the chain.</b>', 'What does he do?', 'Today: find the action verbs.'] },
  hookb: P(AV, sh('Shmuli hangs the chain.'), ['Shmuli', 'hangs', 'chain'], 1, '<b>Hangs</b> tells what Shmuli does. You can see him do it.', { pay: 'Hangs!' }),
  warm: [
    P('Which word is the verb?', sh('Hop hid in a box.'), ['Hop', 'hid', 'box'], 1, '<b>Hid</b> tells what Hop did.'),
    P('Which word is the verb?', sh('The chain is long.'), ['chain', 'long', 'is'], 2, '<b>Is</b> tells what the chain is.')
  ],
  teach: [
    { label: 'you can do it', title: 'An action you can <em>do</em>.', text: 'Eli cut the paper.',
      steps: [['What did Eli do? Cut.', [1], 'hA'], ['You can act it out. Cut is an action verb.', [1], 'hB']],
      end: 'An action verb tells what someone does.' },
    { label: 'in your head', title: 'Thinking is an <em>action</em> too.', text: 'Abba thinks about the rain.',
      steps: [['Abba does it in his head: thinks.', [1], 'hA'], ['Think, wish and hope are action verbs too.', []]],
      end: 'An action you do in your head is still an action verb.' },
    { label: 'not an action', title: 'Is is <em>not</em> an action.', text: 'The sukkah is wet.',
      steps: [['Is tells what the sukkah is.', [2], 'hD'], ['Nobody does anything. Is is a verb, but not an action verb.', []]],
      end: 'Is, are, was and were are verbs, but not action verbs.' }
  ],
  we: [
    P(AV, sh('Eli held the chain.'), ['Eli', 'held', 'chain'], 1, '<b>Held</b> tells what Eli did.', { hint: 'What did Eli do?' }),
    W('Is there an action verb? Who\'s right?', sh('The rain was cold.'), ['Avi', 'Yes, was. It is a verb.'], ['Dovid', 'No. Was tells what the rain is.'], 1, '<b>No action verb.</b> Was is a verb, but nobody does anything. Cold tells how the rain is.', { c: ['Naftali', 'Yes, cold. You can feel cold.'], hint: 'Does anyone do anything?', pay: 'Dovid is right!' }),
    So('What kind of word is it?', BINS, [['jumped', 0], ['is', 1], ['sukkah', 2], ['thinks', 0], ['were', 1], ['happy', 2]], 'Actions: jumped, thinks. Verbs, not actions: is, were. Not verbs: sukkah, happy.', { hint: 'Can you do it? Is it is, are, was or were?' }),
    T('Shmuli climbed up. Eli held the end.', ['climbed', 'held'], TA, '<b>Climbed</b> and <b>held</b> tell what the boys did.', { hint: 'One action in each sentence.' })
  ],
  levels: ['Level 1: find the action', 'Level 2: action or not?', 'Level 3: build with actions'],
  L1: [
    P(AV, sh('Abba carried a pot.'), ['Abba', 'carried', 'pot'], 1, '<b>Carried</b> tells what Abba did.'),
    P(AV, sh('Eli wished for sun.'), ['wished', 'Eli', 'sun'], 0, '<b>Wished</b> is an action in Eli\'s head.'),
    P(AV, sh('The boys ran outside.'), ['boys', 'outside', 'ran'], 2, '<b>Ran</b> tells what the boys did.'),
    P(ANY, sh('The sukkah was pretty.'), ['Yes: was', 'Yes: pretty', NO], 2, 'Was is a verb, but not an action. <b>No action verb.</b>'),
    P(AV, sh('Zeidy ate the soup.'), ['ate', 'soup', 'Zeidy'], 0, '<b>Ate</b> tells what Zeidy did.'),
    P(AV, sh('Shmuli thinks of a plan.'), ['plan', 'thinks', 'Shmuli'], 1, '<b>Thinks</b> is an action in his head.'),
    T('Abba carried a pot. Zeidy ate the soup.', ['carried', 'ate'], TA, '<b>Carried</b> tells what Abba did. <b>Ate</b> tells what Zeidy did.', { hint: 'Ask: what did each one do?' }),
    T('The sky was gray, but the boys ran outside and laughed.', ['ran', 'laughed'], TA, '<b>Ran</b> and <b>laughed</b> are actions. <b>Was</b> is a verb, but nobody does anything.', { hint: 'Was is a verb, but not an action.' }),
    T('Eli wished for sun. The sukkah was pretty, and Shmuli smiled.', ['wished', 'smiled'], TA, '<b>Wished</b> is an action in his head. <b>Smiled</b> is an action too. <b>Was</b> is not an action.', { hint: 'An action can be in your head, like wish or think.' })
  ],
  L2: [
    So('What kind of word is it?', BINS, [['hung', 0], ['are', 1], ['table', 2], ['laughed', 0], ['was', 1], ['red', 2]], 'Actions: hung, laughed. Verbs, not actions: are, was. Not verbs: table, red.'),
    T('Hop hid under the table. Abba laughed.', ['hid', 'laughed'], TA, '<b>Hid</b> and <b>laughed</b>.'),
    W('Which word is the action verb? Who\'s right?', sh('Eli thinks about the rain.'), ['Chaim', 'Thinks. Thinking is an action too.'], ['Shmuli', 'Rain. Rain falls down.'], 0, '<b>Thinks</b> is an action in Eli\'s head. Here rain is a thing.', { c: ['Avi', 'There is none. You cannot see thinking.'] }),
    P(ANY, sh('The boys were happy.'), ['Yes: were', 'Yes: happy', NO], 2, 'Were is a verb, but not an action. <b>No action verb.</b>'),
    P(ANY, sh('The boys smiled.'), ['Yes: smiled', 'Yes: boys', NO], 0, '<b>Smiled</b> tells what the boys did.'),
    T('Zeidy sang. The boys clapped.', ['sang', 'clapped'], TA, '<b>Sang</b> and <b>clapped</b>.')
  ],
  L3: [
    B('Shmuli hung the chain.', BU, '<b>Hung</b> tells what Shmuli did.', ['were', 'and'], { show: sh('Shmuli ___ the chain. (He put it up.)') }),
    B('Eli cut the paper.', BU, '<b>Cut</b> tells what Eli did.', ['were', 'and'], { show: sh('Eli ___ the paper. (He used scissors.)') }),
    P(HAS, '', ['The rain was cold.', 'The boys ran outside.', 'The sukkah is pretty.'], 1, '<b>Ran</b> tells what the boys did.'),
    T('Abba thinks. Eli wishes for sun.', ['thinks', 'wishes'], TA, '<b>Thinks</b> and <b>wishes</b>: actions in their heads.'),
    P(HAS, '', ['Zeidy is happy.', 'The soup was hot.', 'Zeidy ate soup.'], 2, '<b>Ate</b> tells what Zeidy did.'),
    B('The boys ate in the sukkah.', BU, '<b>Ate</b> tells what the boys did.', ['were', 'and'], { show: sh('The boys ___ in the sukkah. (They had soup.)') })
  ],
  big: { label: 'The sukkah list', pic: '/pics/g1-sukkah-p2.webp', alt: 'Shmuli stands on a step stool and hangs the paper chain across the sukkah while Eli holds the other end',
    lines: ['<b>Eli wrote what everyone did to get ready for Sukkos.</b>', 'Make each line tell an action.'],
    steps: [
      T('Shmuli hung the chain. Eli held the end. The sukkah was pretty. Abba carried the box.', ['hung', 'held', 'carried'], 'Tap the 3 action verbs.', '<b>Hung, held, carried</b>. Was is a verb, but not an action.', { pay: 'All three!' }),
      B('The boys ran in the rain.', 'Make it an action. What did they do?', '<b>Ran</b> tells what the boys did.', ['were'], { from: 'The boys were in the rain.', to: 'The boys ran in the rain.' }),
      B('Eli waved by the door.', 'Make it an action. What did he do?', '<b>Waved</b> tells what Eli did.', ['were'], { from: 'Eli was by the door.', to: 'Eli waved by the door.' }),
      B('Hop hid under the chair.', 'Make it an action. What did Hop do?', '<b>Hid</b> tells what Hop did.', ['were'], { from: 'Hop was under the chair.', to: 'Hop hid under the chair.' }),
      B('Abba ate at the table.', 'Make it an action. What did he do?', '<b>Ate</b> tells what Abba did.', ['were'], { from: 'Abba was at the table.', to: 'Abba ate at the table.' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali tapped the action verb. What went wrong?', wrote: 'The boys <b>were</b> happy.',
    opts: ['Were is not an action.', 'He should tap boys.', 'He should tap happy.'], right: 0,
    why: 'Were tells what the boys are. Nobody does anything, so there is <b>no action verb</b>.', pay: 'Right!',
    fix: B('The boys clapped.', 'Fix it. Give it an action verb.', '<b>Clapped</b> is an action.', ['is'], { show: fixit('The boys were happy.') }) },
  mixed: [
    P('Which word is the verb?', sh('The ship was red.'), ['ship', 'was', 'red'], 1, '<b>Was</b> tells what the ship was.'),
    P('Where does the apostrophe go? (two boys)', sh('the boys bikes'), ['boy\'s', 'boys\'', 'no apostrophe'], 1, 'Two boys: <b>boys\'</b>.'),
    P('Which word fits? (many men)', sh('The ___ hats were black.'), ['mens\'', 'men\'s', 'mens'], 1, 'Men has no s at the end: <b>men\'s</b>.')
  ],
  check: [
    P(AV, sh('Eli climbed the ladder.'), ['Eli', 'climbed', 'ladder'], 1, '<b>Climbed</b> tells what Eli did.'),
    P(ANY, sh('The chain was long.'), ['Yes: was', 'Yes: long', NO], 2, 'Was is a verb, but not an action. <b>No action verb.</b>'),
    T('Shmuli cut. Eli taped.', ['cut', 'taped'], TA, '<b>Cut</b> and <b>taped</b>.'),
    So('What kind of word is it?', BINS, [['ran', 0], ['is', 1], ['chair', 2], ['thinks', 0]], 'Actions: ran, thinks. Verb, not an action: is. Not a verb: chair.'),
    W('Which word is the action verb? Who\'s right?', sh('Abba wishes for sun.'), ['Naftali', 'Sun. The sun shines.'], ['Avi', 'There is none. You cannot see a wish.'], 2, '<b>Wishes</b> is an action in Abba\'s head.', { c: ['Dovid', 'Wishes. Wishing is an action too.'] }),
    P(HAS, '', ['The soup is hot.', 'Zeidy stirred the soup.', 'The soup was good.'], 1, '<b>Stirred</b> tells what Zeidy did.'),
    P(AV, sh('The boys hope for sun.'), ['boys', 'hope', 'sun'], 1, '<b>Hope</b> is an action in their heads.'),
    B('Hop jumped on the chair.', BU, '<b>Jumped</b> tells what Hop did.', ['is'], { show: sh('Hop ___ on the chair.') }),
    P(ANY, sh('Zeidy smiled.'), ['Yes: smiled', 'Yes: Zeidy', NO], 0, '<b>Smiled</b> tells what Zeidy did.'),
    T('Abba stirred. Zeidy poured.', ['stirred', 'poured'], TA, '<b>Stirred</b> and <b>poured</b>.'),
    P(AV, sh('The boys are hungry. Abba cooks.'), ['are', 'hungry', 'cooks'], 2, '<b>Cooks</b> tells what Abba does. Are is not an action.'),
    P(HAS, '', ['The boys ran home.', 'The boys were wet.', 'The sukkah is big.'], 0, '<b>Ran</b> tells what the boys did.')
  ],
  done: { say: 'I can find action verbs!', pic: '/pics/g1-sukkah-p7.webp', alt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah with challah, chicken and salads on the table',
    made: 'The sukkah list', home: 'Act out three action verbs for your family.' }
});
