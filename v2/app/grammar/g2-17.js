/* v2/app/grammar/g2-17.js: Grammar Level 2, Lesson 17: Future with will (GRAM.L02.16).
   SOURCE: skill and order from her grammar books (Grade 2 map row 16). Our own sentences (her rule).
   The rule taught: will + an action word tells what has not happened yet. The action word after will has no -s and no -ed.
   Checked against breaking words: "going to" also tells the future, so the lesson says "one way"; Will as a name is never used;
   "read" is spelled the same now and before, so it is only used after will or as "reads" (never as a past-tense answer).
   Builds on: Lesson 16, past with -ed. Engine: gr-unit.js. Story: Eli reads (g1-reads). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var AN = ['Already happened', 'Not yet'];
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Tomorrow Eli will read the book.":["Eli will read the book tomorrow."],"Tomorrow Eli will read to Hop.":["Eli will read to Hop tomorrow."],"Soon Abba will turn off the light.":["Abba will turn off the light soon."],"Tomorrow the boys will help Abba.":["The boys will help Abba tomorrow."],"Tomorrow Eli will read.":["Eli will read tomorrow."],"Tomorrow Hop will sleep on the bed.":["Hop will sleep on the bed tomorrow."],"Soon Shmuli will shut the book.":["Shmuli will shut the book soon."]},
  id: 'gr-g2-17', code: 'GRAM.L02.16',
  skill: 'I can tell what will happen with will.',
  builds: 'Lesson 16: past with -ed',
  photos: [['/pics/g1-reads-p1.webp', 'Eli in pajamas jumps on his bed, laughing'], ['/pics/g1-reads-p5b.webp', 'Shmuli hands Eli the little Hop! book in bed'], ['/pics/g1-reads-p8b.webp', 'Eli reads the little Hop! book to Hop on the bed']],
  hook: { label: 'Bedtime', title: 'Now, and not yet.',
    pic: '/pics/g1-reads-p6b.webp', alt: 'Eli sounds out the little Hop! book with his finger under the line and his tongue out while Shmuli watches, delighted',
    pair: [{ text: 'Now Eli <b>reads</b>.' }, { text: 'Tomorrow Eli <b>will read</b>.' }], point: 'Will + an action word tells what has not happened yet.',
    lines: ['<b>Now Eli reads.</b>', '<b>Tomorrow Eli will read.</b>', 'Today: verbs for what has not happened yet.'] },
  hookb: P('Which one has not happened yet?', '', ['Eli talks to Hop.', 'Eli will talk to Hop.', 'Eli talked to Hop.'], 1, '<b>Will talk</b>: it has not happened yet.', { pay: 'Will talk is not yet!' }),
  warm: [
    F('Tap every verb that tells the past.', ['jumped', 'jumps', 'looked', 'looks', 'yelled', 'yells'], ['jumped', 'looked', 'yelled'], 'They end in -ed: <b>jumped, looked, yelled</b>.'),
    So('Now or already happened? Sort.', ['Now', 'Already happened'], [['Eli hugs Hop', 0], ['Eli pulled the rope', 1], ['Hop rested', 1], ['Hop rests', 0]], 'Already happened: <b>pulled, rested</b>. Now: <b>hugs, rests</b>.')
  ],
  teach: [
    { label: 'not yet', title: 'Not yet? Use <em>will</em>.', text: 'Tomorrow Eli will read to Hop.',
      steps: [['When? <b>Tomorrow</b>. Not yet.', [0], 'hA'], ['The word <b>will</b> tells: not yet.', [2], 'hB'], ['The action word: <b>read</b>.', [3], 'hD']],
      end: 'Will + an action word: it has not happened yet.' },
    { label: 'no -s', title: 'After <em>will</em>: no -s.', text: 'Shmuli will help, and Eli will read.',
      steps: [['<b>Will help</b>, not will helps.', [1, 2], 'hA'], ['<b>Will read</b>, not will reads.', [6, 7], 'hD'], ['After will, the action word has no -s, no -ed.', [2, 7], 'hB']],
      end: 'Will read. Will help. Will jump. Never will reads.' },
    { label: 'three times', title: 'Before, now, <em>not yet</em>.', text: 'Yesterday Eli looked. Now he reads. Tomorrow he will read.',
      steps: [['Before: <b>looked</b>, with -ed.', [0, 2], 'hB'], ['Now: <b>reads</b>, with -s.', [4, 6], 'hA'], ['Not yet: <b>will read</b>.', [8, 10, 11], 'hD']],
      end: 'Will is one way to tell what has not happened yet.' }
  ],
  we: [
    F('Tap every one that has not happened yet.', ['will read', 'reads', 'will hop', 'hopped', 'will help', 'helps'], ['will read', 'will hop', 'will help'], 'They use will: <b>will read, will hop, will help</b>.', { hint: 'Look for will.' }),
    B('Tomorrow Eli will read the book.', 'Build it. Pick the right verb.', 'After will, no -s: <b>will read</b>.', ['reads'], { show: S('Tomorrow Eli ___ the book.'), hint: 'What comes after will?' }),
    F('Tap every one that is right.', ['will read', 'will reads', 'will hop', 'will hops', 'will sleep', 'will sleeps'], ['will read', 'will hop', 'will sleep'], 'After will, no -s: <b>will read, will hop, will sleep</b>.', { hint: 'Does it end in -s?' }),
    W('Who\'s right?', 'Tomorrow Shmuli ___ a book.', ['Chaim', 'Shmuli will reads a book.'], ['Avi', 'Shmuli will read a book.'], 1, 'After will, no -s: <b>will read</b>.', { hint: 'Look after will.', pay: 'Avi got it!' })
  ],
  levels: ['Level 1: not yet?', 'Level 2: pick the verb', 'Level 3: build it right'],
  L1: [
    F('Tap every one that has not happened yet.', ['will jump', 'jumped', 'will sleep', 'sleeps', 'will talk', 'talked'], ['will jump', 'will sleep', 'will talk'], 'They use will: <b>will jump, will sleep, will talk</b>.'),
    F('Tap every time word for not yet.', ['tomorrow', 'yesterday', 'next week', 'last night', 'soon', 'last week'], ['tomorrow', 'next week', 'soon'], 'These tell about not yet: <b>tomorrow, next week, soon</b>.'),
    So('Already happened or not yet? Sort.', AN, [['Eli jumped', 0], ['Eli will jump', 1], ['Abba will smile', 1], ['Abba looked', 0]], 'Not yet: <b>will jump, will smile</b>. Already: <b>jumped, looked</b>.'),
    So('Already happened or not yet? Sort.', AN, [['Shmuli will help', 1], ['Shmuli helped', 0], ['Hop will hide', 1], ['Hop peeked', 0]], 'Not yet: <b>will help, will hide</b>. Already: <b>helped, peeked</b>.'),
    F('Tap every one that is right.', ['will talk', 'will talks', 'will open', 'will opens', 'will look', 'will looked'], ['will talk', 'will open', 'will look'], 'After will, no -s, no -ed: <b>will talk, will open, will look</b>.'),
    F('Tap every verb that fits.', ['will talk', 'will talked', 'talked', 'will sing', 'sang', 'will sings'], ['will talk', 'will sing'], 'Tomorrow is not yet: <b>will talk, will sing</b>.', { show: S('Tomorrow Eli ___ to Hop.') })
  ],
  L2: [
    F('Tap every verb that fits.', ['will open', 'will opens', 'opened', 'will hold', 'will held', 'held'], ['will open', 'will hold'], 'Tomorrow is not yet: <b>will open, will hold</b>.', { show: S('Tomorrow Abba ___ the book.') }),
    F('Tap every verb that fits.', ['will get', 'gets', 'got', 'will pick', 'picks', 'picked'], ['will get', 'will pick'], 'Next week is not yet: <b>will get, will pick</b>.', { show: S('Next week the boys ___ a new book.') }),
    F('Tap every verb that fits.', ['smiled', 'will smile', 'smiles', 'looked', 'will look', 'looks'], ['smiled', 'looked'], 'Last night already happened: <b>smiled, looked</b>.', { show: S('Last night Eli ___ at Hop.') }),
    P('Which one has not happened yet?', '', ['Eli thanks Shmuli.', 'Eli thanked Shmuli.', 'Eli will thank Shmuli.'], 2, '<b>Will thank</b>: it has not happened yet.'),
    P('Which is right?', 'Tomorrow Hop ___ on the bed.', ['will jumps', 'will jump', 'will jumped'], 1, 'After will, no -s, no -ed: <b>will jump</b>.'),
    F('Tap every verb that fits.', ['holds', 'will hold', 'held', 'opens', 'opened', 'will open'], ['holds', 'opens'], 'Now: one boy, so -s. <b>holds, opens</b>.', { show: S('Now Eli ___ the book.') })
  ],
  L3: [
    B('Tomorrow Eli will read to Hop.', 'Build it. Pick the right verb.', 'After will, no -s: <b>will read</b>.', ['reads'], { show: S('Tomorrow Eli ___ to Hop.') }),
    B('Next week Shmuli will get a book.', 'Build it. Pick the right verb.', 'After will, no -s: <b>will get</b>.', ['gets'], { show: S('Next week Shmuli ___ a book.') }),
    B('Soon Abba will turn off the light.', 'Build it. Pick the right verb.', 'After will, no -s: <b>will turn</b>.', ['turns'], { show: S('Soon Abba ___ off the light.') }),
    B('Tomorrow the boys will help Abba.', 'Build it. Pick the right verb.', 'After will, no -s, no -ed: <b>will help</b>.', ['helped'], { show: S('Tomorrow the boys ___ Abba.') }),
    GR.spell('will', 'Spell the word that tells not yet.', 'Tomorrow we ___ read.', '<b>Will</b> tells: not yet.'),
    GR.spell('jump', 'Spell the action word after will.', 'Hop will ___ on the bed.', 'After will, no -s, no -ed: <b>jump</b>.')
  ],
  big: { label: 'Fix Eli\'s plan', pic: '/pics/g1-reads-p5b.webp', alt: 'Shmuli hands Eli the little Hop! book in bed while Hop peeks from under the star blanket',
    lines: ['<b>Eli\'s plan for tomorrow:</b>', 'I will reads to Hop. Shmuli will helps me. Hop will sits on the bed. We will laughed.'],
    steps: [
      T('I will reads to Hop. Shmuli will helps me. Hop will sits on the bed. We will laughed.', ['reads', 'helps', 'sits', 'laughed'], 'Four verbs are wrong. Tap them.', 'After will, no -s, no -ed. Fix: <b>read, help, sit, laugh</b>.', { pay: 'You found all four!' }),
      B('I will read to Hop.', 'Fix it. Build it right.', 'After will, no -s: <b>will read</b>.', ['reads'], { from: 'I will reads to Hop.', to: 'I will read to Hop.' }),
      B('Shmuli will help me.', 'Fix it. Build it right.', 'After will, no -s: <b>will help</b>.', ['helps'], { from: 'Shmuli will helps me.', to: 'Shmuli will help me.' }),
      B('Hop will sit on the bed.', 'Fix it. Build it right.', 'After will, no -s: <b>will sit</b>.', ['sits'], { from: 'Hop will sits on the bed.', to: 'Hop will sit on the bed.' }),
      B('We will laugh.', 'Fix it. Build it right.', 'After will, no -ed: <b>will laugh</b>.', ['laughed'], { from: 'We will laughed.', to: 'We will laugh.' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote this. What went wrong?', wrote: 'Avi wrote: <b>Tomorrow Eli will reads.</b>',
    opts: ['Nothing is wrong.', 'After will, no -s: will read.', 'He needs -ed: will readed.'], right: 1,
    why: 'After will, the action word has no -s: <b>will read</b>.', pay: 'Will read!',
    fix: B('Tomorrow Eli will read.', 'Fix it. Build it right.', 'After will, no -s: <b>will read</b>.', ['reads']) },
  mixed: [
    F('Tap every verb that fits.', ['rolled', 'rolls', 'rested', 'rests', 'kicked', 'kicks'], ['rolled', 'rested', 'kicked'], 'Yesterday is over: <b>rolled, rested, kicked</b>.', { show: S('Yesterday Pita ___ in the mud.') }),
    P('Which word is a noun?', '<b>Eli will read the book.</b>', ['will', 'book', 'read'], 1, 'A noun names a thing: <b>book</b>.'),
    F('Tap every verb that fits.', ['holds', 'hold', 'opens', 'open', 'shuts', 'shut'], ['holds', 'opens', 'shuts'], 'Now, one boy: -s. <b>holds, opens, shuts</b>.', { show: S('Now Shmuli ___ the book.') })
  ],
  check: [
    F('Tap every verb that fits.', ['will help', 'helps', 'helped', 'will thank', 'thanks', 'thanked'], ['will help', 'will thank'], 'Tomorrow is not yet: <b>will help, will thank</b>.', { show: S('Tomorrow Shmuli ___ Eli.') }),
    So('Already happened or not yet? Sort.', AN, [['Abba will smile', 1], ['Abba laughed', 0], ['Eli will rest', 1], ['Eli looked', 0]], 'Not yet: <b>will smile, will rest</b>. Already: <b>laughed, looked</b>.'),
    B('Tomorrow Hop will sleep on the bed.', 'Build it. Pick the right verb.', 'After will, no -s: <b>will sleep</b>.', ['sleeps'], { show: S('Tomorrow Hop ___ on the bed.') }),
    W('Who\'s right?', 'Tomorrow Eli ___ a book.', ['Dovid', 'Eli will picks a book.'], ['Avi', 'Eli will pick a book.'], 1, 'After will, no -s, no -ed: <b>will pick</b>.', { c: ['Naftali', 'Eli will picked a book.'] }),
    F('Tap every time word for not yet.', ['soon', 'last night', 'next week', 'yesterday', 'tomorrow', 'last week'], ['soon', 'next week', 'tomorrow'], 'These tell about not yet: <b>soon, next week, tomorrow</b>.'),
    P('Which is right?', 'Soon Abba ___ off the light.', ['will turns', 'will turn', 'will turned'], 1, 'After will, no -s, no -ed: <b>will turn</b>.'),
    F('Tap every verb that fits.', ['will go', 'goes', 'went', 'will walk', 'walks', 'walked'], ['will go', 'will walk'], 'Next week is not yet: <b>will go, will walk</b>.', { show: S('Next week we ___ to Zeidy.') }),
    B('Soon Shmuli will shut the book.', 'Build it. Pick the right verb.', 'After will, no -s: <b>will shut</b>.', ['shuts'], { show: S('Soon Shmuli ___ the book.') }),
    F('Tap every verb that fits.', ['peeked', 'will peek', 'peeks', 'rested', 'will rest', 'rests'], ['peeked', 'rested'], 'Last night already happened: <b>peeked, rested</b>.', { show: S('Last night Hop ___ under the bed.') }),
    GR.spell('will', 'Spell the word that tells not yet.', 'Next week we ___ play.', '<b>Will</b> tells: not yet.'),
    So('Already happened or not yet? Sort.', AN, [['Hop will hide', 1], ['Hop jumped', 0], ['Shmuli will yawn', 1], ['Shmuli yawned', 0]], 'Not yet: <b>will hide, will yawn</b>. Already: <b>jumped, yawned</b>.'),
    W('Who\'s right?', 'Next week Shmuli ___ to Eli.', ['Avi', 'Shmuli will reads to Eli.'], ['Chaim', 'Shmuli will read to Eli.'], 1, 'Next week is not yet. After will, no -s: <b>will read</b>.', { c: ['Dovid', 'Shmuli reads to Eli.'] })
  ],
  done: { say: 'I can tell what will happen!', pic: '/pics/g1-reads-p8b.webp', alt: 'Hop sits on the bed facing Eli, who reads him the little Hop! book while Shmuli leans back on his pillow, smiling',
    made: 'Eli\'s plan you fixed', home: 'Tell one thing you will do tomorrow: I will read. I will help.' }
});
