/* v2/app/reading/r4-1.js: Reading Level 4, Lesson 1: Prove it: the sentence that shows the answer (RDG.L04.01). Seat RD.
   SOURCE: her Our Sages Showed the Way, story 1 (canva.md section 4), retold in our words in
   docs/v2-all/pieces/reading-sages/01-maaser.md (Yerushalmi Dmai 1, Rabbi Pinchas ben Yair; measured FK 3.9, Level 4);
   her homophone review (this lesson: week, weak). Pictures: Dot's RD34 story paintings (silo, Rabbi Pinchas, the well); the field on pages 0-1 and the opener (the mice stay a surprise). Engine:
   ../grammar/gr-unit.js as it is. Rule 11 (Level 4): Level 2 spelling plus the endings taught in Level 3; the story's own
   words culprit, plight, summoned are taught from the sentence around them.
   Rules taught: proof is the sentence that shows the answer; point to the words, do not guess; many sentences are true,
   pick the one that answers the question.
   Two-right test: in every "Which sentence proves ...?" item the three choices are sentences of the text, and only one
   shows the answer (a sentence that only hints, like a sled for snow, is left out of the text); week/weak blanks offer
   week, weak and a third word that makes no real sentence, each blank pinned (seven days: week; not strong: weak).
   Who's right?: Chaim (we), Avrumi (L2), Naftali (check); oops Binyamin. Builds on: Level 3, Lesson 9 (find the clues). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
/* the teach steps light words by place: ix finds a phrase's places in the text (the stage's own word split; it drops quote marks and colons, so teach texts have none) */
var ix = function (t, ph) { var w = t.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g), p = ph.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g);
  for (var i = 0; i <= w.length - p.length; i++) { if (p.every(function (x, k) { return w[i + k] === x; })) return p.map(function (_, k) { return i + k; }); }
  throw new Error('ix: ' + ph); };
var t1 = 'Reuven lit a candle. There were hundreds of mice! The mice were the thieves.',
  t2 = 'The people promised to take maaser. The mice never came back.',
  t3 = 'Your wheat is not me\'usar. You did not take maaser.';
var RT = 'Who\'s right?', WF = 'Which word fits?', PR = 'Which sentence proves it?';
var CH = [
  'Reuven\'s silo was full of wheat. In the morning, half of it was gone! Shimon said, “The same thing happened to me!”',
  'Reuven said, “Someone is stealing our wheat at night. Let\'s hide in the silo tonight and see who it is.”',
  'That night the two men sat in the cold, dark silo. They waited and waited. Slowly they began to doze off.',
  'Suddenly they heard a scratching sound. Reuven lit a candle. There were the thieves: hundreds of mice! So these were the culprits.',
  'In the morning they learned that every silo in town had the same plight. The mice were eating all the wheat.',
  'Rabbi Pinchas ben Yair was visiting the town. He summoned all the mice. He listened to them. Then he turned to the people.',
  '“The mice say your wheat is not me\'usar,” he said. “You did not take maaser.” The people promised to take maaser. The mice never came back.',
  'In another town, the wells dried up. Rabbi Pinchas asked, “Are you careful with maaser?” They were not. They promised to keep maaser. The wells filled up again.'
];
var NS = { title: 'The Bridge Test', pic: '/pics/g4-bridge-c4.webp', alt: 'In a basement workshop a craft-stick bridge snaps at one end and sand sprays across the floor from the tipped bucket as the boys stare',
  text: 'Their teacher gave the boys a job: build a bridge out of craft sticks. It must hold a bucket of sand. Binyamin and Avrumi worked in the basement all week. Avrumi glued the sticks together. On Thursday they hung the bucket and poured in the sand. Crack! One end of the bridge snapped. Sand sprayed across the floor. Everyone stared in shock. \u201cIt was too weak at the end,\u201d said Binyamin. \u201cNext time we will add more sticks.\u201d' };
RDU({
  pages: CH, pics: ['/pics/golden-barley-field-close.webp', '/pics/golden-barley-field-close.webp', '/pics/rd4-silo-mice.webp', '/pics/rd4-silo-mice.webp', '/pics/rd4-silo-mice.webp', '/pics/rd4-rabbi-pinchas-mice.webp', '/pics/rd4-rabbi-pinchas-mice.webp', '/pics/rd4-wells-filled.webp'],
  alts: ['Ripe golden grain growing in a field', 'Ripe golden grain growing in a field', 'Two men with a candle find mice all over the wheat in a silo.', 'Two men with a candle find mice all over the wheat in a silo.', 'Two men with a candle find mice all over the wheat in a silo.', 'An old rabbi, seen from behind, sits by the town square full of mice.', 'An old rabbi, seen from behind, sits by the town square full of mice.', 'Men smile as water spills over the top of a village well.'],
  id: 'rd-r4-1', code: 'RDG.L04.01', game: { game: 'word-tower', skill: 'RDG.L04.01' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can prove my answer with a sentence from the story.',
  builds: 'Level 3, Lesson 9: find the clues',
  photos: [['/pics/rd4-silo-mice.webp', 'Two men with a candle find mice all over the wheat in a silo'], ['/pics/rd4-rabbi-pinchas-mice.webp', 'An old rabbi, seen from behind, sits by the town square full of mice'], ['/pics/rd4-wells-filled.webp', 'Men smile as water spills over the top of a village well']],
  hook: { label: 'The Mice and the Maaser', title: 'Prove it',
    pic: '/pics/golden-barley-field-close.webp', alt: 'Ripe golden grain growing in a field',
    lines: ['<b>Half the wheat is gone!</b>', 'Who took it? The story will show you.', 'Today: find the sentence that proves it.'] },
  hookb: P('What did Reuven find in the morning?', CH[0], ['Half his wheat was gone.', 'His silo was on fire.', 'A big cat was sleeping in his silo.'], 0, 'It says: <b>half of it was gone</b>.', { pay: 'Half was gone!' }),
  warm: [
    P('Who had the jam?', 'The jam jar is empty. Eli has red jam on his chin.', ['Eli', 'Abba', 'the cat'], 0, 'Jam on his chin is the clue: <b>Eli</b>.'),
    P(WF, '<b>Please ___ your name.</b>', ['write', 'right', 'ride'], 0, 'With a pen: <b>write</b>.')
  ],
  teach: [
    { label: 'find the proof', title: 'The proof shows the answer', text: t1,
      steps: [['Ask: who are the <b>thieves</b>?', ix(t1, 'the thieves'), 'hA'], ['This sentence shows it: <b>hundreds of mice</b>.', ix(t1, 'There were hundreds of mice'), 'hD']],
      end: 'Proof is the sentence that shows the answer.' },
    { label: 'do not guess', title: 'Point to the words', text: t2,
      steps: [['Did the mice come back? Look for <b>the mice</b>.', ix(t2, 'The mice'), 'hA'], ['<b>never came back</b>: that is the proof.', ix(t2, 'never came back'), 'hD']],
      end: 'Do not guess. Point to the words that show it.' },
    { label: 'the one that answers', title: 'Pick the sentence that answers', text: t3,
      steps: [['Why did the mice come? Ask about the <b>wheat</b>.', ix(t3, 'Your wheat'), 'hA'], ['<b>You did not take maaser.</b> That tells why.', ix(t3, 'You did not take maaser .'), 'hD']],
      end: 'Many sentences are true. Pick the one that answers the question.' }
  ],
  we: [
    P('Which sentence proves Reuven lost wheat?', CH[0], ['In the morning, half of it was gone!', 'Reuven\'s silo was full of wheat.', 'They waited and waited.'], 0, 'This one shows it: <b>half of it was gone</b>.', { hint: 'Which one says the wheat is gone?' }),
    T('There were the thieves: hundreds of mice!', ['mice'], 'Tap the word that shows the thieves.', 'The thieves were <b>mice</b>!', { hint: 'Who are the thieves?' }),
    P('Who summoned the mice?', CH[5], ['Rabbi Pinchas ben Yair', 'Reuven', 'Shimon'], 0, 'It says: <b>He summoned all the mice</b>. He is Rabbi Pinchas.', { hint: 'Read the first two sentences.' }),
    W(RT, CH[6] + ' Why did the mice eat the wheat?', ['Chaim', 'The wheat was not me\'usar. Rabbi Pinchas said so.'], ['Yehuda', 'Mice like wheat. I just think so.'], 0, 'Chaim points to the proof: <b>your wheat is not me\'usar</b>.', { c: ['Dovid', 'The silo was cold and dark.'], hint: 'Who points to the story?', pay: 'Chaim proved it!' })
  ],
  levels: ['Level 1: find the proof', 'Level 2: The Mice and the Maaser', 'Level 3: week or weak?'],
  L1: [
    P('Which sentence proves it is raining?', 'Dov wakes up. He looks out. Rain taps on the window.', ['Rain taps on the window.', 'Dov wakes up.', 'He looks out.'], 0, '<b>Rain taps on the window</b>: that shows rain.'),
    P('Which sentence proves Avi is hungry?', 'Avi comes home from school. His tummy rumbles. He hangs up his coat.', ['His tummy rumbles.', 'Avi comes home from school.', 'He hangs up his coat.'], 0, 'A tummy that rumbles: <b>he is hungry</b>.'),
    P('Which sentence proves the soup is hot?', 'Ima sets the soup on the table. Steam rises from the bowl. Eli gets a spoon.', ['Steam rises from the bowl.', 'Ima sets the soup on the table.', 'Eli gets a spoon.'], 0, 'Steam means hot: <b>Steam rises from the bowl.</b>'),
    P('Which sentence proves Chaim read well?', 'Chaim stands up. He reads the pasuk with no mistakes. Then he sits down.', ['He reads the pasuk with no mistakes.', 'Chaim stands up.', 'Then he sits down.'], 0, 'No mistakes: <b>he read well</b>.'),
    P('Which sentence proves it snowed?', 'Naftali eats his breakfast. Snow covers the yard. He runs out the door.', ['Snow covers the yard.', 'Naftali eats his breakfast.', 'He runs out the door.'], 0, '<b>Snow covers the yard.</b>'),
    P('Which sentence proves the shop is closed?', 'Yehuda walks to the shop. The door is locked. A bird sits on the roof.', ['The door is locked.', 'Yehuda walks to the shop.', 'A bird sits on the roof.'], 0, 'A locked door: <b>the shop is closed</b>.'),
    P('What is proof?', '', ['the words in the text that show it', 'a good guess from what you already know', 'the part of the story you like best'], 0, 'Proof is <b>the words in the text that show it</b>.')
  ],
  L2: [
    P('Why did the men hide in the silo?', CH[1], ['to see who was stealing the wheat', 'to sleep in a warm spot for the night', 'to eat some wheat'], 0, 'Reuven says: <b>see who it is</b>.'),
    P('Which sentence proves the men were tired?', CH[2], ['Slowly they began to doze off.', 'They waited and waited.', 'That night the two men sat in the cold, dark silo.'], 0, 'To doze off is to fall asleep: <b>they were tired</b>.'),
    W(RT, CH[3] + ' Who were the thieves?', ['Avrumi', 'The mice. It says: hundreds of mice!'], ['Binyamin', 'Two men. They were in the silo.'], 0, 'Avrumi points to the words: <b>hundreds of mice</b>.', { c: ['Tzvi Hirsch', 'A cat. Cats hunt at night.'], pay: 'Avrumi proved it!' }),
    P('What plight did the whole town have?', CH[4], ['The mice were eating all the wheat.', 'The wells in town were drying up.', 'The silo was too cold at night for them.'], 0, 'It says: <b>The mice were eating all the wheat.</b>'),
    P('Which sentence proves the mice left for good?', CH[6], ['The mice never came back.', 'The people promised to take maaser.', '“You did not take maaser.”'], 0, '<b>never came back</b>: they left for good.'),
    P('How did the second town\'s problem end?', CH[7], ['The wells filled up again.', 'The mice ran away from the town.', 'They dug a new well.'], 0, 'It says: <b>The wells filled up again.</b>')
  ],
  L3: [
    So('Sort them.', ['week: seven days', 'weak: not strong'], [['Shabbos comes once a ___.', 0], ['We learn it all ___.', 0], ['See you next ___.', 0], ['The sick boy feels ___.', 1], ['With no water, the wheat grew ___.', 1], ['This old string is ___.', 1]], 'Seven days: <b>week</b>. Not strong: <b>weak</b>.'),
    P(WF, '<b>The mice came night after night, all ___.</b>', ['week', 'weak', 'wick'], 0, 'Seven days: <b>week</b>.'),
    P(WF, '<b>With no water, the wheat was thin and ___.</b>', ['weak', 'week', 'wake'], 0, 'Not strong: <b>weak</b>.'),
    P(WF, '<b>Reuven was ___ from no sleep.</b>', ['weak', 'week', 'wake'], 0, 'Not strong: <b>weak</b>.'),
    P(WF, '<b>A ___ has seven days.</b>', ['week', 'weak', 'woke'], 0, 'Seven days: <b>week</b>.'),
    B('Reuven felt weak.', 'Fix it. Build it.', 'Not strong: <b>weak</b>.', ['week'], { low: false, show: fixit('Reuven felt week.') })
  ],
  big: { label: 'The proof card', pic: '/pics/rd4-rabbi-pinchas-mice.webp', alt: 'An old rabbi, seen from behind, sits by the town square full of mice',
    lines: ['<b>Make a proof card for The Mice and the Maaser.</b>', 'Then fix week and weak.'],
    steps: [
      P('Who took the wheat?', '', ['hundreds of mice', 'two men from town', 'a fox'], 0, '<b>Hundreds of mice.</b>', { to: 'Who: hundreds of mice.' }),
      P(PR, 'Who took the wheat?', ['There were the thieves: hundreds of mice!', 'They waited and waited.', 'Reuven lit a candle.'], 0, 'This sentence shows it: <b>hundreds of mice</b>.', { to: 'Proof: “There were the thieves: hundreds of mice!”' }),
      P('Why did the mice come?', '', ['The wheat was not me\'usar.', 'The silo was dark and quiet at night.', 'The men fell asleep.'], 0, 'Rabbi Pinchas says: <b>not me\'usar</b>.', { to: 'Why: they did not take maaser.' }),
      P(PR, 'Did the mice leave for good?', ['The mice never came back.', 'He summoned all the mice.', 'Rabbi Pinchas was visiting the town.'], 0, '<b>never came back</b>: they left for good.', { to: 'Proof: “The mice never came back.”' }),
      B('I feel weak.', 'Fix it. Build it.', 'Not strong: <b>weak</b>.', ['week'], { show: fixit('I feel week.') }),
      So('Sort them. Proof answers a question.', ['a question', 'proof', 'not proof'], [['Who took the wheat?', 0], ['Why did the mice come?', 0], ['There were the thieves: hundreds of mice!', 1], ['You did not take maaser.', 1], ['Reuven lit a candle.', 2], ['They waited and waited.', 2]], 'Proof answers a question: <b>hundreds of mice; you did not take maaser</b>.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin has an answer. What went wrong?', wrote: 'Binyamin says: <b>A cat chased the mice away.</b>',
    opts: ['The story never says that. He has no proof.', 'Cat needs a capital.', 'Mice needs an s.'], right: 0,
    why: 'No sentence says a cat came. The proof: <b>The mice never came back.</b>', pay: 'Show the proof!',
    fix: B('The mice never came back.', 'Fix it. Build it.', 'The proof is in the story: <b>The mice never came back.</b>', ['cat'], { show: fixit('A cat chased the mice away.') }) },
  mixed: [
    P('What does culprit mean?', 'So these were the culprits! The mice ate the wheat.', ['the one who did the wrong thing', 'a kind of wheat that grows in a field', 'a candle'], 0, 'The mice ate the wheat: <b>the ones who did the wrong thing</b>.'),
    P('What does plight mean?', 'Every silo had the same plight. The mice ate all the wheat.', ['a bad problem', 'a big party for the whole town', 'a long trip'], 0, 'Mice ate all the wheat: <b>a bad problem</b>.'),
    P(WF, '<b>Turn ___ at the well.</b>', ['right', 'write', 'ride'], 0, 'Not left: <b>right</b>.'),
    P('What is the message?', CH[7], ['Keep the mitzvah of maaser.', 'Wells in a town are very deep.', 'Mice like wheat.'], 0, 'Both towns learned it: <b>keep the mitzvah of maaser</b>.')
  ],
  checkStory: NS,
  check: [
    P('What was the bridge made of?', NS.text, ['craft sticks', 'big stones and sand', 'red bricks'], 0, 'The job: <b>build a bridge out of craft sticks</b>.'),
    P('What did the bridge have to hold?', NS.text, ['a bucket of sand', 'all the boys in the class', 'a big pile of books'], 0, 'It says: <b>It must hold a bucket of sand.</b>'),
    P('Where did the boys build it? Prove it.', NS.text, ['in the basement', 'in the shul yard', 'in their teacher\'s car'], 0, 'It says: <b>Binyamin and Avrumi worked in the basement all week.</b>'),
    P('Who glued the sticks? Prove it.', NS.text, ['Avrumi', 'their teacher', 'Yehuda'], 0, 'It says: <b>Avrumi glued the sticks together.</b>'),
    P('When did they test the bridge?', NS.text, ['on Thursday', 'on Shabbos', 'the next year'], 0, 'It says: <b>On Thursday they hung the bucket and poured in the sand.</b>'),
    P('The bridge did not pass. Prove it.', NS.text, ['One end snapped.', 'It held all the sand.', 'The boys cheered and clapped.'], 0, 'It says: <b>One end of the bridge snapped.</b>', { also: [5] }),
    P('The test made a mess. Prove it.', NS.text, ['Sand sprayed across the floor.', 'The boys ate cake.', 'The glue dried fast.'], 0, 'It says: <b>Sand sprayed across the floor.</b>'),
    P('Nobody expected it to break. Prove it.', NS.text, ['Everyone stared in shock.', 'Their teacher went home early.', 'Avrumi laughed and ran upstairs.'], 0, 'They were shocked: <b>Everyone stared in shock.</b>'),
    P('What went wrong, says Binyamin?', NS.text, ['It was too weak at the end.', 'The sand was much too wet.', 'The bucket had a hole.'], 0, 'He says: <b>\u201cIt was too weak at the end,\u201d said Binyamin.</b>'),
    P('What is their plan for next time?', NS.text, ['add more sticks', 'use a much smaller bucket', 'give up on bridges'], 0, 'He says: <b>\u201cNext time we will add more sticks.\u201d</b>'),
    W(RT, CH[5] + ' What did Rabbi Pinchas do?', ['Naftali', 'He called the mice. It says: He summoned all the mice.'], ['Yehuda', 'He set a trap. Mice go in traps.'], 0, 'Naftali points to the words: <b>He summoned all the mice.</b>', { c: ['Avrumi', 'He ran away. Mice are scary.'] }),
    P('How do you prove an answer?', '', ['Point to the sentence that shows it.', 'Say it in a loud voice so all can hear.', 'Pick the one you like.'], 0, '<b>Point to the sentence that shows it.</b>'),
    P('Which sentence proves Rabbi Pinchas was right?', CH[7], ['The wells filled up again.', 'In another town, the wells dried up.', 'They promised to keep maaser.'], 0, 'They kept maaser, and <b>the wells filled up again</b>.')
  ],
  done: { say: 'I can prove it!', pic: '/pics/rd4-wells-filled.webp', alt: 'Men smile as water spills over the top of a village well',
    made: 'The proof card', home: 'Read a story at home. Ask a question. Point to the proof.' }
});
