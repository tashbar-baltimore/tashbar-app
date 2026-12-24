/* v2/app/reading/r3-7.js: Reading Level 3, Lesson 7: First, next, finally: the order of events (RDG.L03.07). Seat RD.
   SOURCE: her Reaching Higher (canva.md section 4): sequence of events with order words; her spelling strand (fix the misspelled
   words). Our own story, The Snack Stand, on the library's g1-snack pictures. Engine: ../grammar/gr-unit.js as it is.
   Rule 11: present tense; no -ed/-ing/-est word over 4 letters. Misspelled words are only ones he can sound out (stannd, plumz, nekst).
   Rules taught: order words tell when (first, next, then, after that, finally); finally tells the last thing; with no order word,
   ask what must happen first.
   Two-right test: every 'what comes first / next / last' item is pinned by an order word on screen or by a thing that must come
   first (you open a book before you read it); the start / middle / end sort has 2 cards per bin and no card that fits two bins.
   Who's right?: Avrumi (we), Naftali (L2), Avi (check). Builds on: Level 3, Lesson 6 (a word's meaning from the words around it). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WF = 'Which word fits?', SP = 'Which one has no mistake?', FS = 'Fix the word. Build it.';
var CH = [
  'First, Shmuli and Eli carry an old stand to the street. Hop rides in a box.',
  'Next, they fill it with plums and rolls. Eli holds up a big plum. “Who wants a snack?”',
  'Then three boys run by with a ball. They do not stop.',
  'Shmuli and Eli sit on the step. They are sad. No one buys a snack.',
  'After that, Abba and Zeidy come with Pita the donkey. Zeidy calls out, “Fresh plums! Warm rolls!”',
  'The three boys hear Zeidy. They turn back and run to the stand.',
  'Soon lots of boys come. Shmuli and Eli hand out plums and rolls.',
  'Finally, the stand is empty. They all sit and eat a plum together.'
];
/* RD-NEWCHECK2: the check is on a NEW story, "The Badge on the Bridge" (library picture g2-badge-c2p1, unused elsewhere), told
   with order words (first, next, then, after that, finally); then 2 questions back on The Snack Stand. */
var NS = { title: 'The Badge on the Bridge', pic: '/pics/g2-badge-c2p1.webp',
  alt: 'Shmuli slips on a stone on the bridge and his round badge with a blue gem flies out of his hand while two boys gasp and Hop peeks from the leaves',
  text: 'Shmuli has a new badge. It is round, with a blue gem. First, he shows it to Dov and Shaul. Next, the boys walk to the old bridge. Then Shmuli steps on a wet stone. He slips! The badge flies out of his hand. The boys gasp. After that, the badge lands in the leaves. Hop hops to it and sniffs it. Finally, Dov picks it up and hands it back. Shmuli says, \u201cThank you!\u201d' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/g1-snack-p1.webp','/pics/g1-snack-p2.webp','/pics/g1-snack-p3.webp','/pics/g1-snack-p4.webp','/pics/g1-snack-p5.webp','/pics/g1-snack-p6.webp','/pics/g1-snack-p7.webp','/pics/g1-snack-p8.webp'],
  alts: ['Two boys carry a heavy wooden stand with a rolled-up striped awning through a sunny stone courtyard, and Hop peeks out of a cardboard box', 'One boy holds up a big plum and the other holds a warm bun at their snack stand, while Hop peeks out from under the table', 'Three boys in kippahs run past the snack stand with a ball while two surprised boys behind the stand reach out to them', 'Two sad boys sit on the step in front of their snack stand with their chins in their hands, while Hop smiles on the counter', 'Three boys in kippahs, seen from behind, look up at the snack stand where Abba, Zeidy, Pita and Hop smile over baskets of plums and challah', 'Three running boys turn back to the snack stand, where Abba and Zeidy are smiling and Hop sits on the counter', 'A crowd of laughing boys pet Hop and share plums and challah at the stand while Abba, Zeidy and Pita laugh along', 'A crowd of happy boys eat plums and buns at the stand while Hop hugs the one big plum and Abba, Zeidy and Pita laugh'],
  id: 'rd-r3-7', code: 'RDG.L03.07', game: { game: 'word-tower', skill: 'RDG.L03.07' }, shufPicks: true, alt: { 'First, they carry the stand out.': ['First, they carry out the stand.'] },
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell the order of a story: first, next, finally.',
  builds: 'Level 3, Lesson 6: a word\'s meaning from the words around it',
  photos: [['/pics/g1-snack-p2.webp', 'Eli holds up a plum and Shmuli holds up a roll at their stand full of plums and rolls'], ['/pics/g1-snack-p4.webp', 'Two sad boys sit on the step in front of their snack stand with their chins in their hands, while Hop smiles on the counter'], ['/pics/g1-snack-p6.webp', 'Running boys turn back to the snack stand, where Abba and Zeidy are smiling and Hop sits on the counter']],
  hook: { label: 'The Snack Stand', title: 'What comes first?',
    pic: '/pics/g1-snack-cover.webp', alt: 'Shmuli and Eli stand behind a snack stand with plums and rolls while Hop sits on the counter',
    lines: ['<b>Shmuli and Eli make a snack stand.</b>', 'But no one comes!', 'Today: tell what comes first, next and last.'] },
  hookb: P('What do the boys make?', CH[0] + ' ' + CH[1], ['a snack stand', 'a sukkah', 'a snowman'], 0, 'They fill a stand with plums and rolls: <b>a snack stand</b>.', { pay: 'A stand!' }),
  warm: [
    P('What does lugs mean?', 'Eli lugs the box. It is so heavy!', ['carries', 'drops', 'opens'], 0, 'A heavy box: <b>carries</b>.'),
    P(WF, '<b>They run ___ the stand.</b>', ['to', 'too', 'two'], 0, 'To a place: <b>to</b> the stand.')
  ],
  teach: [
    { label: 'order words', title: 'Words that tell when', text: 'First, they carry the stand. Next, they fill it.',
      steps: [['<b>First</b> tells what comes at the start.', [0], 'hA'], ['<b>Next</b> tells what comes after it.', [7], 'hD']],
      end: 'Order words tell when: first, next, then, after that, finally.' },
    { label: 'the last thing', title: 'Finally is the end', text: 'Finally, they all sit and eat.',
      steps: [['<b>Finally</b> tells the last thing.', [0], 'hA'], ['They sit and eat. That is the end.', [4, 5, 6], 'hD']],
      end: 'Finally means last.' },
    { label: 'no order word', title: 'No order word?', text: 'They carry the stand out. They fill it with plums.',
      steps: [['There is no order word here.', [], 'hB'], ['But you must <b>carry</b> it out before you <b>fill</b> it.', [1, 7], 'hD']],
      end: 'No order word? Ask: what must happen first?' }
  ],
  we: [
    P('What comes first?', CH[0] + ' ' + CH[1], ['They carry the stand.', 'They fill it with plums.', 'Eli holds up a plum.'], 0, 'It says <b>First</b>: they carry the stand.', { hint: 'Find the word First.' }),
    T('Next, they fill it with plums and rolls.', ['Next'], 'Tap the order word.', '<b>Next</b> tells when.', { hint: 'Which word tells when?' }),
    P('What comes right after the boys run by?', CH[2] + ' ' + CH[3], ['Shmuli and Eli sit, sad.', 'Abba and Zeidy come.', 'They all eat a plum.'], 0, 'Right after: <b>they sit on the step, sad</b>.', { hint: 'Read the next sentence.' }),
    W(RT, 'They fill the stand. They eat a plum. They carry the stand. Which comes last?', ['Avrumi', 'They eat a plum. Finally, they all eat.'], ['Dovid', 'They carry the stand. It is a big job.'], 0, 'Carry, then fill, then eat: <b>they eat a plum</b> last.', { c: ['Yehuda', 'They fill the stand. Plums come last.'], hint: 'What must happen at the end?', pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: order in little stories', 'Level 2: order in The Snack Stand', 'Level 3: fix the mistakes'],
  L1: [
    P('What comes first?', 'First, Avi gets a cup. Next, he pours milk. Finally, he drinks it.', ['He gets a cup.', 'He pours milk.', 'He drinks it.'], 0, 'It says <b>First</b>: he gets a cup.'),
    P('What comes last?', 'First, Dov puts on socks. Then he puts on shoes. Finally, he ties them.', ['He ties them.', 'He puts on socks.', 'He puts on shoes.'], 0, 'It says <b>Finally</b>: he ties them.'),
    P('What comes in the middle?', 'First, Naftali opens the sefer. Next, he reads a line. Finally, he shuts it.', ['He reads a line.', 'He opens the sefer.', 'He shuts it.'], 0, 'It says <b>Next</b>: he reads a line.'),
    T('First, wash your hands. Then make a bracha. Finally, eat.', ['First', 'Then', 'Finally'], 'Tap the 3 order words.', 'Order words: <b>First, Then, Finally</b>.'),
    P('What must come first?', 'They eat the cake. They bake the cake. They mix the eggs.', ['They mix the eggs.', 'They bake the cake.', 'They eat the cake.'], 0, 'You mix before you bake: <b>They mix the eggs.</b>'),
    P('Which word tells the last thing?', '', ['finally', 'first', 'next'], 0, '<b>Finally</b> means last.'),
    P('What comes next?', 'Chaim digs a hole. Next, he puts in a seed.', ['He puts in a seed.', 'He digs a hole.', 'He picks the fruit.'], 0, 'It says <b>Next</b>: he puts in a seed.')
  ],
  L2: [
    P('What do the boys do first?', CH[0], ['carry a stand to the street', 'sit on the step', 'eat a plum'], 0, 'It says <b>First</b>: they carry a stand.'),
    P('What happens after the boys run by?', CH[2] + ' ' + CH[3], ['Shmuli and Eli sit, sad.', 'They fill the stand.', 'They carry the stand.'], 0, 'Next in the story: <b>they sit on the step, sad</b>.'),
    W(RT, CH[4] + ' ' + CH[5] + ' What comes right after Zeidy calls out?', ['Naftali', 'The three boys turn back.'], ['Avi', 'The boys run by with a ball.'], 0, 'They <b>hear Zeidy</b> and turn back.', { c: ['Binyamin', 'Shmuli and Eli fill the stand.'], pay: 'Naftali got it!' }),
    P('Which order word starts the last part?', CH[7], ['Finally', 'Soon', 'First'], 0, '<b>Finally</b> tells the last thing.'),
    P('Why do the three boys turn back?', CH[5], ['They hear Zeidy.', 'They want their ball.', 'It is late.'], 0, 'It says: <b>The three boys hear Zeidy.</b>'),
    P('What comes before they sit on the step?', '', ['Three boys run by.', 'Lots of boys come.', 'They eat a plum.'], 0, 'First the boys run by. Then they sit, sad.')
  ],
  L3: [
    So('Sort them.', ['at the start', 'in the middle', 'at the end'], [['They carry the stand.', 0], ['They fill it with plums.', 0], ['Boys run by.', 1], ['They sit, sad.', 1], ['The stand is empty.', 2], ['They eat a plum.', 2]], 'Start: <b>carry, fill</b>. Middle: <b>run by, sit, sad</b>. End: <b>the stand is empty, eat</b>.'),
    T('The boys fill the stannd with plumz.', ['stannd', 'plumz'], 'Tap 2 words with a mistake.', '<b>stand</b> and <b>plums</b>.'),
    B('They fill the stand.', FS, '<b>Stand</b>: one n.', ['stannd'], { show: fixit('They fill the stannd.') }),
    P(SP, '', ['first', 'frist', 'furst'], 0, '<b>first</b>: f, i, r, s, t.'),
    P(SP, '', ['finally', 'finaly', 'fynally'], 0, '<b>finally</b>: two l\'s.'),
    B('Next, they fill the stand.', FS, '<b>Next</b>: n, e, x, t.', ['Nekst'], { show: fixit('Nekst, they fill the stand.') })
  ],
  big: { label: 'The order card', pic: '/pics/g1-snack-p8.webp', alt: 'Shmuli, Eli and the boys eat plums and rolls by the stand with Abba and Zeidy',
    lines: ['<b>Make an order card for The Snack Stand.</b>', 'Then fix the mistakes.'],
    steps: [
      P('What comes first?', '', ['They carry the stand out.', 'They sit on the step.', 'Boys come back.'], 0, '<b>First</b>, they carry it out.', { to: 'First, they carry the stand out.' }),
      P('What comes next?', '', ['They fill it with plums and rolls.', 'They eat a plum.', 'Zeidy calls out.'], 0, '<b>Next</b>, they fill it.', { to: 'Next, they fill it with plums and rolls.' }),
      P('What happens after that?', '', ['Zeidy calls out, and the boys come.', 'They carry the stand.', 'Hop rides in a box.'], 0, 'Zeidy calls, and <b>the boys come</b>.', { to: 'After that, Zeidy calls out, and the boys come.' }),
      P('What happens finally?', '', ['They all eat a plum.', 'Boys run by.', 'They fill the stand.'], 0, '<b>Finally</b>, they all eat.', { to: 'Finally, they all eat a plum.' }),
      T('Frist, Zeidy calls out. The boys come bak.', ['Frist', 'bak'], 'Tap 2 words with a mistake.', '<b>First</b> and <b>back</b>.'),
      So('Sort the words.', ['at the start', 'in the middle', 'at the end'], [['first', 0], ['to begin', 0], ['next', 1], ['then', 1], ['finally', 2], ['at last', 2]], 'Start: <b>first, to begin</b>. Middle: <b>next, then</b>. End: <b>finally, at last</b>.')
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote the order. What went wrong?', wrote: 'Dovid wrote: <b>Finally, they carry the stand out.</b>',
    opts: ['That comes first, not last.', 'Stand needs a capital.', 'Carry needs an s.'], right: 0,
    why: 'They carry the stand out at the start: <b>First, they carry the stand out.</b>', pay: 'First!',
    fix: B('First, they carry the stand out.', 'Fix it. Build it.', 'At the start: <b>First</b>.', ['Finally'], { show: fixit('Finally, they carry the stand out.') }) },
  mixed: [
    P('What does timid mean?', 'Hop is timid. He hides in the box.', ['shy', 'loud', 'big'], 0, 'He hides: <b>shy</b>.'),
    P('Why are Shmuli and Eli sad?', CH[3], ['No one buys a snack.', 'It rains on the plums.', 'Hop runs away.'], 0, 'It says: <b>No one buys a snack.</b>'),
    P(WF, '<b>Eli has ___ plums.</b>', ['two', 'to', 'too'], 0, 'The number: <b>two</b> plums.'),
    P('How do the boys feel at the end?', CH[7], ['happy', 'sad', 'cross'], 0, 'They all sit and eat together: <b>happy</b>.')
  ],
  check: [
    P('What comes first?', NS.text, ['Shmuli shows the badge.', 'Shmuli slips.', 'Dov picks it up.'], 0, 'It says <b>First, he shows it to Dov and Shaul.</b>'),
    P('What happens next?', NS.text, ['They walk to the bridge.', 'The badge flies.', 'Hop sniffs it.'], 0, 'It says <b>Next, the boys walk to the old bridge.</b>'),
    P('Why does the badge fly out?', NS.text, ['Shmuli slips.', 'Hop sniffs it.', 'Dov throws it.'], 0, 'He steps on a wet stone. <b>He slips!</b>'),
    P('What happens after the boys gasp?', NS.text, ['The badge lands in the leaves.', 'Shmuli shows the badge.', 'They walk to the bridge.'], 0, 'It says <b>After that, the badge lands in the leaves.</b>'),
    T(NS.text, ['Finally'], 'Tap the word that tells the last thing.', '<b>Finally</b> tells the last thing.'),
    P('Who gives the badge back?', NS.text, ['Dov', 'Shaul', 'Hop'], 0, 'It says <b>Finally, Dov picks it up and hands it back.</b>'),
    W(RT, 'The badge lands. Shmuli slips. Dov picks it up. Which comes first?', ['Avi', 'Shmuli slips. Then the badge can fly.'], ['Chaim', 'The badge lands. It is first in the list.'], 0, 'He must slip before it can fly: <b>Shmuli slips</b> first.', { c: ['Naftali', 'Dov picks it up.'] }),
    B('Shmuli slips on a stone.', FS, '<b>Slips</b>: s, l, i, p, s.', ['slipz'], { show: fixit('Shmuli slipz on a stone.') }),
    P('What comes first?', 'First, Eli gets the ball. Next, he throws it. Finally, Dov catches it.', ['Eli gets the ball.', 'He throws it.', 'Dov catches it.'], 0, 'It says <b>First</b>: Eli gets the ball.'),
    P('What must come first?', 'They read the book. They open the book.', ['They open the book.', 'They read the book.', 'They lose the book.'], 0, 'You open it before you read it: <b>They open the book.</b>'),
    P('Back to The Snack Stand. What is in the stand?', CH[1], ['plums and rolls', 'cake and milk', 'toys and balls'], 0, 'It says: <b>plums and rolls</b>.'),
    P('Back to The Snack Stand. What happens after Abba and Zeidy come?', CH[4] + ' ' + CH[5], ['The three boys turn back.', 'The boys carry the stand.', 'Hop rides in a box.'], 0, 'They <b>hear Zeidy and turn back</b>.')
  ],
  done: { say: 'I can tell the order of a story!', pic: '/pics/g1-snack-p8.webp', alt: 'Shmuli, Eli and the boys eat plums and rolls by the stand with Abba and Zeidy',
    made: 'The order card', home: 'Tell your family 3 things you did today: first, next, finally.' }
});
