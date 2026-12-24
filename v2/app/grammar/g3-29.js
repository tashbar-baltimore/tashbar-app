/* v2/app/grammar/g3-29.js: Grammar Level 3, Lesson 29: Verbs.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 35, Verbs). Our own sentences.
   The rule taught: a verb tells what the subject does (carried, jumped) or is (is, are, was, were). Find the subject, then ask:
   what does it do, or what is it? Every sentence needs a verb.
   Break-tested: words that are things and actions (splash, nap, hug, yawn, fan, jump) are never cards alone: they are asked only inside a
   sentence, where they are things ("Eli made a big splash": the verb is made), which is the point of Level 3; helping verbs (is sailing,
   can see) wait for Lesson 44: no sentence here has two verb words in a row; no "to sail" (to + verb); no have/got/felt/looked/seemed
   (they can be either kind, Lesson 30); compound predicates (ran and jumped) have both verbs right in a "Tap every verb" ask.
   Two-right test: each pick sentence has exactly one verb; each tap line has exactly the verbs it names; build decoys make wrong English (big steps: thing words only, never a describing word or a verb, GRAM-G3-F note: 'red ship', 'wet ship', 'big ship' were second right lines)
   (The ship splash across, The ship red over), never a second right sentence.
   Builds on: Level 3, Lesson 10 (predicates). Engine: gr-unit.js. Story: The Little Red Ship (g1-ship pages). Seat 3L2. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var VB = 'Which word is the verb?', TV = 'Tap every verb.', SN = 'Which one is a sentence?';
GRU({
  id: 'gr-g3-29', shufPicks: true, code: 'GRAM.L03.22', game: { game: 'switch-yard', skill: 'GRAM.L03.22' },
  alt: {},
  skill: 'I can find the verb in a sentence.',
  builds: 'Level 3, Lesson 10: predicates',
  photos: [['/pics/g1-ship-p1.webp', 'On a hot day Shmuli and Eli fan themselves while Abba carries a big metal tub of water'], ['/pics/g1-ship-p4.webp', 'The little red ship zooms across the water in the tub while Shmuli and Eli cheer'], ['/pics/g1-ship-p6.webp', 'Hop jumps onto the tipping ship in the tub while Shmuli and Eli shout with their hands up']],
  hook: { label: 'The little red ship', title: 'What does it do?',
    pic: '/pics/g1-ship-cover.webp', alt: 'Shmuli and Eli splash their hands in a tub of water with a little red sailboat',
    pair: [{ text: 'The ship <b>zooms</b>.' }, { text: 'The ship <b>is</b> red.' }], point: 'A verb tells what the subject does or is. Zooms and is are verbs.',
    lines: ['<b>The ship zooms.</b>', 'What does the ship do?', 'Today: find the verb.'] },
  hookb: P(VB, sh('The ship zooms.'), ['The', 'ship', 'zooms'], 2, '<b>Zooms</b> tells what the ship does.', { pay: 'Zooms!' }),
  warm: [
    P('Which words are the predicate?', sh('The ship sailed across the tub.'), ['The ship sailed across the tub', 'sailed across the tub', 'The ship'], 1, 'The predicate tells what the ship did: <b>sailed across the tub</b>.'),
    P('Which words are the predicate?', sh('Hop jumped on the ship.'), ['Hop jumped on the ship', 'on the ship', 'jumped on the ship'], 2, 'The predicate tells what Hop did: <b>jumped on the ship</b>.')
  ],
  teach: [
    { label: 'does', title: 'A verb tells what it <em>does</em>.', text: 'Abba carried a big tub.',
      steps: [['Who? Abba.', [0], 'hA'], ['What did he do? Carried. Carried is the verb.', [1], 'hB']],
      end: 'A verb can tell what the subject does.' },
    { label: 'is', title: 'Or what it <em>is</em>.', text: 'The water was cold.',
      steps: [['What is it about? The water.', [1], 'hA'], ['Was tells what the water is. Was is a verb too.', [2], 'hB']],
      end: 'Is, are, was and were are verbs too.' },
    { label: 'find it', title: 'Find the <em>verb</em>.', text: 'Hop jumped onto the little ship.',
      steps: [['Find the subject: Hop.', [0], 'hA'], ['Ask: what did Hop do? Jumped.', [1], 'hB']],
      end: 'Find the subject. Then ask: what does it do, or what is it?' }
  ],
  we: [
    P(VB, sh('Shmuli held the red ship.'), ['Shmuli', 'held', 'ship'], 1, '<b>Held</b> tells what Shmuli did.', { hint: 'What did Shmuli do?' }),
    W('Which word is the verb? Who\'s right?', sh('The ship was wet.'), ['Avi', 'Was. It tells what the ship is.'], ['Dovid', 'Wet. It tells about the ship.'], 0, '<b>Was</b> is the verb: it tells what the ship is. Wet only tells how the ship is. Ship is the subject.', { c: ['Chaim', 'Ship. It is the main word.'], hint: 'Find the subject. What is it?', pay: 'Avi is right!' }),
    T('Eli cheered. Hop jumped.', ['cheered', 'jumped'], TV, '<b>Cheered</b> and <b>jumped</b> tell what Eli and Hop did.', { hint: 'Each sentence has one verb.' }),
    P(SN, '', ['The little red ship.', 'The ship sailed away.', 'Across the big tub.'], 1, 'A sentence needs a verb. <b>Sailed</b> tells what the ship did.', { hint: 'Which one has a verb?' })
  ],
  levels: ['Level 1: one verb', 'Level 2: every verb', 'Level 3: thing or action?'],
  L1: [
    P(VB, sh('Hop sleeps on a towel.'), ['Hop', 'sleeps', 'towel'], 1, '<b>Sleeps</b> tells what Hop does.'),
    P(VB, sh('The boys are wet.'), ['boys', 'are', 'wet'], 1, '<b>Are</b> tells what the boys are.'),
    P(VB, sh('Eli pushed the sailboat.'), ['pushed', 'Eli', 'sailboat'], 0, '<b>Pushed</b> tells what Eli did.'),
    P(VB, sh('The tub is full.'), ['tub', 'full', 'is'], 2, '<b>Is</b> tells what the tub is.'),
    P(VB, sh('Abba smiled at us.'), ['Abba', 'us', 'smiled'], 2, '<b>Smiled</b> tells what Abba did.'),
    P(VB, sh('The sailboat tipped over.'), ['sailboat', 'tipped', 'over'], 1, '<b>Tipped</b> tells what the sailboat did.'),
    T('Eli pushed the sailboat. It tipped over.', ['pushed', 'tipped'], TV, '<b>Pushed</b> tells what Eli did. <b>Tipped</b> tells what it did.', { hint: 'Find who or what in each sentence. Then ask: what did it do?' }),
    T('Hop sleeps on a towel. The towel is soft.', ['sleeps', 'is'], TV, '<b>Sleeps</b> tells what Hop does. <b>Is</b> tells what the towel is.', { hint: 'Is, are, was and were are verbs too.' }),
    T('The boys are wet. Abba smiled at them.', ['are', 'smiled'], TV, '<b>Are</b> tells what the boys are. <b>Smiled</b> tells what Abba did.', { hint: 'Is, are, was and were are verbs too.' })
  ],
  L2: [
    T('Shmuli smiled. Eli laughed.', ['smiled', 'laughed'], TV, '<b>Smiled</b> and <b>laughed</b>.'),
    T('Hop jumped and splashed.', ['jumped', 'splashed'], TV, 'Hop did two things: <b>jumped</b> and <b>splashed</b>.'),
    T('The duck sat on the ship. The fish was red.', ['sat', 'was'], TV, '<b>Sat</b> tells what the duck did. <b>Was</b> tells what the fish was.'),
    W('Which word is the verb? Who\'s right?', sh('Eli made a big splash.'), ['Naftali', 'Splash. A splash is something you do.'], ['Shmuli', 'Made. It tells what Eli did.'], 1, '<b>Made</b> tells what Eli did. Here splash is a thing he made: a big splash.', { c: ['Avi', 'Big. It tells about the splash.'] }),
    T('Abba filled the tub. We cheered.', ['filled', 'cheered'], TV, '<b>Filled</b> and <b>cheered</b>.'),
    T('The boys were hot. Abba fanned them.', ['were', 'fanned'], TV, '<b>Were</b> tells what the boys were. <b>Fanned</b> tells what Abba did.')
  ],
  L3: [
    P(VB, sh('Hop took a long nap.'), ['took', 'nap', 'long'], 0, '<b>Took</b> tells what Hop did. Here nap is a thing: a long nap.'),
    P(VB, sh('The splash soaked Hop.'), ['splash', 'soaked', 'Hop'], 1, '<b>Soaked</b> tells what the splash did. The splash is the subject.'),
    P(SN, '', ['A wet bunny on a towel.', 'Hop slept on a towel.', 'The towel in the sun.'], 1, 'It has a verb: <b>slept</b> tells what Hop did.'),
    B('Hop slept on a towel.', 'Build it. Add the verb.', '<b>Slept</b> is the verb: <b>Hop slept on a towel.</b>', ['sleeping'], { show: sh('Hop ___ on a towel.') }),
    T('Shmuli waved. Hop was sleepy.', ['waved', 'was'], TV, '<b>Waved</b> tells what Shmuli did. <b>Was</b> tells what Hop was.'),
    P(VB, sh('Eli gave Hop a hug.'), ['hug', 'gave', 'Hop'], 1, '<b>Gave</b> tells what Eli did. Here hug is a thing he gave.')
  ],
  big: { label: 'The ship story', pic: '/pics/g1-ship-p7.webp', alt: 'A giant splash from the tub soaks Shmuli, Eli and a surprised wet Hop, with the ship upside down',
    lines: ['<b>Eli wrote the ship story.</b>', 'Some lines lost their verbs. Put them back.'],
    steps: [
      T('Abba carried the tub. Shmuli held the ship.', ['carried', 'held'], 'Tap the 2 verbs still in the story.', '<b>Carried</b> and <b>held</b>.', { pay: 'Both!' }),
      B('The ship zoomed across the tub.', 'Add a verb. What did the ship do?', '<b>Zoomed</b> tells what the ship did.', ['towel', 'Abba'], { from: 'The ship ___ across the tub.', to: 'The ship zoomed across the tub.' }),
      B('Hop jumped onto the ship.', 'Add a verb. What did Hop do?', '<b>Jumped</b> tells what Hop did.', ['jumping'], { from: 'Hop ___ onto the ship.', to: 'Hop jumped onto the ship.' }),
      B('The ship tipped over.', 'Add a verb. What did the ship do?', '<b>Tipped</b> tells what the ship did.', ['soap', 'towel'], { from: 'The ship ___ over.', to: 'The ship tipped over.' }),
      B('Everyone was wet!', 'Add a verb that tells what everyone is.', '<b>Was</b> tells what everyone was.', ['cups', 'towel'], { from: 'Everyone ___ wet!', to: 'Everyone was wet!' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote a sentence. What went wrong?', wrote: '<b>The little red ship in the tub.</b>',
    opts: ['It has no verb. It needs one.', 'Ship needs a capital letter.', 'Tub needs an s: tubs.'], right: 0,
    why: 'Every sentence needs a verb: <b>The little red ship sailed in the tub.</b>', pay: 'A verb!',
    fix: B('The little red ship sailed in the tub.', 'Fix it. Add a verb.', '<b>Sailed</b> tells what the ship did.', ['sailing'], { show: fixit('The little red ship in the tub.') }) },
  mixed: [
    P('Two boys share a ball. Which is right?', '', ['the boy\'s ball', 'the boys ball', 'the boys\' ball'], 2, 'Two boys: <b>the boys\' ball</b>.'),
    P('Which word needs an apostrophe?', sh('Elis ship is red.'), ['Elis', 'ship', 'red'], 0, 'Eli owns the ship: <b>Eli\'s</b>.'),
    P('Which is the plural of box?', '', ['boxs', 'boxes', 'boxies'], 1, 'Box ends in x. Add es: <b>boxes</b>.')
  ],
  check: [
    P(VB, sh('Eli splashed the water.'), ['Eli', 'splashed', 'water'], 1, '<b>Splashed</b> tells what Eli did.'),
    P(VB, sh('The towel is warm.'), ['towel', 'warm', 'is'], 2, '<b>Is</b> tells what the towel is.'),
    T('Hop hid. Shmuli looked.', ['hid', 'looked'], TV, '<b>Hid</b> and <b>looked</b>.'),
    W('Which word is the verb? Who\'s right?', sh('Shmuli made a wish.'), ['Chaim', 'Wish. Wishing is something you do.'], ['Dovid', 'Shmuli. He does the action.'], 2, '<b>Made</b> tells what Shmuli did. Here wish is a thing he made. Shmuli is the subject.', { c: ['Eli', 'Made. It tells what Shmuli did.'] }),
    P(SN, '', ['The fish on the ship.', 'The fish fell off.', 'A yellow duck.'], 1, 'It has a verb: <b>fell</b>.'),
    P(VB, sh('The boys were happy.'), ['were', 'boys', 'happy'], 0, '<b>Were</b> tells what the boys were.'),
    T('Abba laughed and clapped.', ['laughed', 'clapped'], TV, 'Abba did two things: <b>laughed</b> and <b>clapped</b>.'),
    B('The duck sat on the ship.', 'Build it. Add the verb.', '<b>Sat</b> tells what the duck did.', ['sitting'], { show: sh('The duck ___ on the ship.') }),
    P(VB, sh('Eli gave a big yawn.'), ['yawn', 'gave', 'big'], 1, '<b>Gave</b> tells what Eli did. Here yawn is a thing.'),
    P(VB, sh('The ship sank.'), ['The', 'ship', 'sank'], 2, '<b>Sank</b> tells what the ship did.'),
    T('The tub was full. Abba smiled.', ['was', 'smiled'], TV, '<b>Was</b> and <b>smiled</b>.'),
    P(VB, sh('Shmuli dried the ship.'), ['dried', 'Shmuli', 'ship'], 0, '<b>Dried</b> tells what Shmuli did.')
  ],
  done: { say: 'I can find the verb!', pic: '/pics/g1-ship-p8.webp', alt: 'Hop sleeps on a striped towel while Shmuli and Eli tiptoe away with the ship',
    made: 'The ship story', home: 'Watch someone at home. Say three verbs for what he does.' }
});
