/* v2/app/grammar/g5-24.js: Grammar Level 5, Lesson 24: Strong action verbs (GRAM.L05.20). Seat G5-TAIL (took GR-B over 2026-12-22; plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 28. Our own sentences (her rule).
   One step past Level 4, Lesson 12 (action verbs): an action can be seen or happen in the head, and a strong verb tells exactly how.
   The rules taught (each checked against words that could break them):
   - An action verb tells what the subject does: seen (climbed, rowed) or in the head (knew, wondered, hoped).
   - A strong verb tells exactly how (whispered, not said softly; raced, not went fast). Every strong-verb item has a clue line in ( )
     that only one choice fits.
   Break cases kept out: a card that is a noun and a verb alone (map, rope, light); linking verbs (g5-30); helping verbs (g5-28).
   Two-right test: every build's decoys are the weak verb and a verb that does not fit the clue (whispered for loudly).
   tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Yehuda in the check.
   Builds on: Level 4, Lesson 12: action verbs. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the boys write the storm log. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TA = 'Tap every action verb.', ST = 'Which verb is stronger?', BS = 'Use the strong verb. Build it.', AV = 'Which are action verbs? Tap each one.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-24', code: 'GRAM.L05.20', shufPicks: true,
  skill: 'I can pick a strong action verb.',
  builds: 'Level 4, Lesson 12: action verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L05.20' },
  photos: [['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch5.webp', 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch']],
  hook: { label: 'Which is stronger?', title: 'Which one do you see better?',
    pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    pair: [{ text: 'The waves hit the boat.' }, { text: 'The waves <b>pounded</b> the boat.' }], point: 'Pounded tells exactly how. It is a strong verb.',
    lines: ['The waves hit the boat.', 'The waves pounded the boat.'] },
  hookb: P(ST, S('Cody ___ to the dock. (ran very fast)'), ['raced', 'moved along', 'went'], 0, '<b>raced</b> tells exactly how fast.', { pay: 'Yes!' }),
  warm: [
    P('Which word is the subject?', S('The boxes in the cabin were wet.'), ['boxes', 'cabin', 'wet'], 0, 'Cover <b>in the cabin</b>. The boxes were wet.'),
    P('Which title is right?', '', ['The Light on the Rock', 'The Light On The Rock', 'the light on the rock'], 0, 'Capitals on the first, last and big words.')
  ],
  teach: [
    { label: 'action', title: 'What he does', text: 'Reb Shimon climbed the ladder.',
      steps: [['<b>climbed</b>: what he did.', [2], 'hA'],
        ['You can see it. An action verb.', [2], 'hB']],
      end: 'An action verb tells what someone does.' },
    { label: 'in the head', title: 'Actions you cannot see', text: 'Tzvi Hirsch wondered about the light.',
      steps: [['<b>wondered</b>: he did it in his head.', [2], 'hA'],
        ['It is still an action verb.', [2], 'hB']],
      end: 'Knew, hoped, wondered: actions in the head.' },
    { label: 'strong', title: 'Exactly how', text: 'Nosson whispered the news.',
      steps: [['<b>whispered</b>: he said it softly.', [1], 'hA'],
        ['One word tells exactly how. A strong verb.', [1], 'hB']],
      end: 'A strong verb tells exactly how.' }
  ],
  we: [
    T('The boys rowed and laughed.', ['rowed', 'laughed'], TA, '<b>rowed</b> and <b>laughed</b>: what the boys did.', { hint: 'What did the boys do?' }),
    F(AV, ['climbed', 'lantern', 'knew', 'island', 'rowed'], ['climbed', 'knew', 'rowed'], '<b>climbed, knew, rowed</b> are actions. Lantern and island are things.', { hint: 'Can you do it?' }),
    W('Who is right?', S('The wind ___ the door shut. (shut it hard)'), ['Tzvi Hirsch', '<b>slammed</b>.<br>It tells exactly how.'], ['Yehuda', '<b>closed</b>.<br>Closed is the stronger verb here.'], 0, 'Shut hard: <b>slammed</b> tells exactly how.', { c: ['Avrumi', '<b>door</b>.<br>The door is the action in this line.'], hint: 'Which word shows hard?', pay: 'Tzvi Hirsch got it!' }),
    B('Reb Shimon whispered a bracha.', BS, '<b>whispered</b>: he said it softly.', ['said', 'shouted'], { show: S('Reb Shimon said a bracha. (softly)'), hint: 'Softly: which verb?' })
  ],
  levels: ['Level 1: find the action', 'Level 2: seen or in the head', 'Level 3: the strong verb'],
  L1: [
    T('Cody jumped and waved.', ['jumped', 'waved'], TA, '<b>jumped</b> and <b>waved</b>: what Cody did.'),
    P('Which word is the action verb?', S('Nosson studied the old logbook.'), ['studied', 'old', 'logbook'], 0, '<b>studied</b>: what Nosson did.'),
    F(AV, ['carried', 'pillow', 'hoped', 'island', 'swam'], ['carried', 'hoped', 'swam'], '<b>carried, hoped, swam</b> are actions. Pillow and island are things.'),
    T('Captain Turner steered and called.', ['steered', 'called'], TA, '<b>steered</b> and <b>called</b>: what he did.')
  ],
  L2: [
    So('Seen or in the head?', ['seen', 'in the head'], [['climbed', 0], ['knew', 1], ['rowed', 0], ['wondered', 1]], 'You can see climbed and rowed. Knew and wondered happen in the head.'),
    P('Which action happens in the head?', '', ['knew', 'jumped', 'climbed'], 0, 'You cannot see knowing. <b>knew</b> is in the head.'),
    T('Tzvi Hirsch hoped and prayed.', ['hoped', 'prayed'], TA, '<b>hoped</b> and <b>prayed</b>: actions, even inside.'),
    F('Which happen in the head? Tap each one.', ['thought', 'swam', 'hoped', 'knew', 'carried'], ['thought', 'hoped', 'knew'], '<b>thought, hoped, knew</b> happen in the head.')
  ],
  L3: [
    P(ST, S('The waves ___ the boat. (hit it hard)'), ['pounded', 'bumped into', 'touched'], 0, 'Hit hard: <b>pounded</b>.'),
    B('Cody grabbed the rope.', BS, '<b>grabbed</b>: he took it fast.', ['took', 'touched'], { show: S('Cody took the rope. (fast)') }),
    P(ST, S('Nosson ___ up the stairs. (went very fast)'), ['dashed', 'walked', 'strolled'], 0, 'Went very fast: <b>dashed</b>.'),
    B('The boys shouted for help.', BS, '<b>shouted</b>: they said it loudly.', ['asked', 'whispered'], { show: S('The boys asked for help. (loudly)') })
  ],
  big: { label: 'Make the storm log come alive', pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    lines: ['<b>The storm log, first try:</b>', 'Reb Shimon talked into the radio. The waves hit the boat. We went to the cabin. The bell made noise.'],
    steps: [
      B('Reb Shimon shouted into the radio.', 'He said it loudly. Build it.', '<b>shouted</b>: he said it loudly.', ['talked', 'whispered'], { from: 'Reb Shimon talked into the radio.', to: '*', pay: 'In the log!' }),
      B('The waves pounded the boat.', 'They hit it hard. Build it.', '<b>pounded</b>: they hit it hard.', ['hit', 'tapped'], { from: 'The waves hit the boat.', to: '*' }),
      B('We hurried to the cabin.', 'We went fast. Build it.', '<b>hurried</b>: we went fast.', ['went', 'strolled'], { from: 'We went to the cabin.', to: '*' }),
      B('The bell clanged.', 'It made a loud noise. Build it.', '<b>clanged</b>: a loud ringing noise.', ['made', 'hummed'], { from: 'The bell made noise.', to: '*' }),
      W('Who is right?', S('Cody ___ at the boat. (looked a long time)'), ['Avrumi', '<b>stared</b>.<br>It tells exactly how.'], ['Tzvi Hirsch', '<b>looked</b>.<br>Looked says it best in this line.'], 0, 'Looked a long time: <b>stared</b>.', { c: ['Binyamin', '<b>boat</b>.<br>The boat is the action in this line.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Dovid went fast down the stairs.</b>',
    opts: ['One strong verb says it better: raced.', 'It needs a question mark.', 'Fast should come first.'], right: 0,
    why: 'Went fast is two weak words. <b>Dovid raced down the stairs.</b>', pay: 'You got it!',
    fix: B('Dovid raced down the stairs.', BS, '<b>raced</b>: he went fast.', ['went', 'walked'], { show: S('Dovid went fast down the stairs.') }) },
  mixed: [
    P('Which greeting is right?', '', ['Dear Zeidy,', 'Dear Zeidy.', 'dear Zeidy,'], 0, 'Capitals on Dear and Zeidy. A comma after it.'),
    P('Which word is the subject?', S('The note from the captain was short.'), ['note', 'captain', 'short'], 0, 'Cover <b>from the captain</b>. The note was short.'),
    P('Which words are the prepositional phrase?', S('The boat rocked near the rocks.'), ['near the rocks', 'the boat', 'rocked'], 0, '<b>near</b> starts it. <b>rocks</b> ends it.'),
    P('Which one is right?', S('Many boys own the boat.'), ['the boys\' boat', 'the boy\'s boat', 'the boys boat'], 0, 'Many owners that end in s: <b>boys\'</b>.')
  ],
  check: [
    T('The boys climbed and searched.', ['climbed', 'searched'], TA, '<b>climbed</b> and <b>searched</b>: what the boys did.'),
    P(ST, S('Binyamin ___ the door. (knocked hard)'), ['pounded on', 'tapped gently on', 'patted'], 0, 'Knocked hard: <b>pounded on</b>.'),
    F(AV, ['rowed', 'lantern', 'wondered', 'island', 'lifted'], ['rowed', 'wondered', 'lifted'], '<b>rowed, wondered, lifted</b> are actions. Lantern and island are things.'),
    W('Who is right?', S('Tzvi Hirsch ___ the news. (said it softly)'), ['Yehuda', '<b>whispered</b>.<br>It tells exactly how.'], ['Avrumi', '<b>said</b>.<br>Said is the strongest verb here.'], 0, 'Said softly: <b>whispered</b>.', { c: ['Binyamin', '<b>news</b>.<br>The news is the action in this line.'] }),
    B('Cody dashed to the dock.', BS, '<b>dashed</b>: he went fast.', ['went', 'strolled'], { show: S('Cody went to the dock. (fast)') }),
    So('Seen or in the head?', ['seen', 'in the head'], [['swam', 0], ['hoped', 1], ['lifted', 0], ['remembered', 1]], 'You can see swam and lifted. Hoped and remembered happen in the head.'),
    P(ST, S('The wind ___ all night. (blew loudly)'), ['howled', 'whispered', 'hummed'], 0, 'Blew loudly: <b>howled</b>.'),
    T('Nosson thought and wrote.', ['thought', 'wrote'], TA, '<b>thought</b> and <b>wrote</b>: actions, one in the head.'),
    B('The boat crashed into the dock.', BS, '<b>crashed</b>: it hit hard.', ['went', 'drifted'], { show: S('The boat went into the dock. (hit hard)') }),
    P('Which action happens in the head?', '', ['wondered', 'rowed hard', 'swam'], 0, 'You cannot see wondering. It is in the head.'),
    F('Which happen in the head? Tap each one.', ['knew', 'ran', 'believed', 'hoped', 'swam'], ['knew', 'believed', 'hoped'], '<b>knew, believed, hoped</b> happen in the head.'),
    B('Reb Shimon gripped the wheel.', BS, '<b>gripped</b>: he held it tight.', ['held', 'touched'], { show: S('Reb Shimon held the wheel. (tight)') })
  ],
  done: { say: 'I can pick a strong action verb!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'The storm log', home: 'Tell how you walked home. Use a strong verb.' }
});
