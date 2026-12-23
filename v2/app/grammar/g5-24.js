/* v2/app/grammar/g5-24.js: Grammar Level 5, Lesson 24: Strong action verbs (GRAM.L05.20). Seat GR-B (plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 28. Our own sentences (her rule).
   One step past Level 4, Lesson 12 (action verbs): he finds actions you can see and actions in the head, and picks the strong verb
   that tells exactly how, from a clue line.
   The rules taught (each checked against words that could break them):
   - An action verb tells what the subject does: you can see it (climbed) or it happens in the head (wondered, knew).
   - A strong verb tells exactly how: whispered, not said softly. The clue line says how, so only one verb fits.
   Break cases kept out: a lone card that is a noun and a verb (map, rope, light); linking verbs (Lesson 30).
   Two-right test: each "use a strong verb" build has a plain verb and a verb of the wrong kind as decoys; those sentences are in
   notRight (they do not match the clue). tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Binyamin in the check.
   Builds on: Level 4, Lesson 12: action verbs. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: Cody makes the logbook strong. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TAV = 'Tap every action verb.', STR = 'Use a strong verb. Build it.', BEST = 'Which verb fits the clue?',
  SRT = 'Sort each action verb.', BN = ['you can see it', 'in the head'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var NC = 'It does not match the clue.';
GRU({
  id: 'gr-g5-24', code: 'GRAM.L05.20', shufPicks: true,
  skill: 'I can pick a strong action verb.',
  builds: 'Level 4, Lesson 12: action verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L05.20' },
  notRight: { 'The boys went to the dock.': NC, 'The boys crawled to the dock.': NC, 'Reb Shimon said the news.': NC, 'Reb Shimon shouted the news.': NC,
    'The waves went on the rocks.': NC, 'The waves tapped on the rocks.': NC, 'The lamp flickered all night.': NC, 'Captain Turner said to the crew.': NC,
    'Captain Turner mumbled to the crew.': NC, 'The boys walked to the boat.': NC, 'The boys crept to the boat.': NC, 'Cody frowned at the captain.': NC,
    'Cody looked at the captain.': NC, 'The boat raced to the shore.': NC, 'The boat went to the shore.': NC, 'The wind whispered.': NC,
    'Big waves tapped on the rocks.': NC, 'The boys crawled up the stairs.': NC, 'Reb Shimon shouted to us.': NC, 'The fog bell hummed.': NC },
  photos: [['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'Hear it', title: 'Which one do you hear?',
    pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    pair: [{ text: 'The wind <b>blew</b>.' }, { text: 'The wind <b>howled</b>.' }], point: 'A strong verb tells exactly how.',
    lines: ['The wind blew.', 'The wind howled.'] },
  hookb: P('Which word is an action verb?', '', ['rowed', 'stairs', 'fog'], 0, '<b>rowed</b> tells what someone did.', { pay: 'Yes!' }),
  warm: [
    T('The boys rowed and sang.', ['rowed', 'sang'], TAV, '<b>rowed</b> and <b>sang</b> tell what the boys did.'),
    P('Which title is right?', '', ['A Light in the Fog', 'A Light In the Fog', 'A light in the Fog'], 0, 'In and the stay small in the middle.')
  ],
  teach: [
    { label: 'see it', title: 'You can see it', text: 'Cody climbed the stairs.',
      steps: [['<b>climbed</b> tells what Cody did.', [1], 'hA']],
      end: 'An action verb tells what the subject does.' },
    { label: 'in the head', title: 'In the head', text: 'Avrumi wondered about the light.',
      steps: [['<b>wondered</b> happens in his head.', [1], 'hA']],
      end: 'Some actions happen in the head: knew, wondered, hoped.' },
    { label: 'strong', title: 'Exactly how', text: 'He said it softly. He whispered it.',
      steps: [['<b>said softly</b>: two words.', [1, 3], 'hA'],
        ['<b>whispered</b>: one strong verb.', [6], 'hB']],
      end: 'A strong verb tells exactly how.' }
  ],
  we: [
    T('Cody climbed the stairs and rang the bell.', ['climbed', 'rang'], TAV, '<b>climbed</b> and <b>rang</b> tell what Cody did.', { hint: 'What did Cody do?' }),
    So(SRT, BN, [['climbed', 0], ['knew', 1], ['rowed', 0], ['wondered', 1]], 'You can see climbed and rowed. Knew and wondered happen in the head.', { hint: 'Can you see him do it?' }),
    W('Who is right?', 'The wind ___ all night. (very loud)', ['Tzvi Hirsch', '<b>howled</b><br>It tells how loud.'], ['Avrumi', '<b>moved</b><br>Wind moves.'], 0, '<b>howled</b> fits the clue: very loud.', { c: ['Yehuda', '<b>whispered</b><br>It is a strong verb.'], hint: 'Read the clue: very loud.', pay: 'Tzvi Hirsch got it!' }),
    B('The boys raced to the dock.', STR, '<b>raced</b> tells how fast.', ['went', 'crawled'], { show: S('The boys went to the dock. (very fast)'), hint: 'Which verb means very fast?' })
  ],
  levels: ['Level 1: find the action', 'Level 2: make it strong', 'Level 3: strong and right'],
  L1: [
    T('The gulls dove and caught a fish.', ['dove', 'caught'], TAV, '<b>dove</b> and <b>caught</b> tell what the gulls did.'),
    F(TAV, ['knew', 'fog', 'rowed', 'bell', 'hoped'], ['knew', 'rowed', 'hoped'], '<b>knew, rowed, hoped</b> are actions. Fog and bell are nouns.'),
    So(SRT, BN, [['pulled', 0], ['remembered', 1], ['waved', 0], ['believed', 1]], 'You can see pulled and waved. Remembered and believed happen in the head.'),
    T('Avrumi wondered about the boat. Cody guessed.', ['wondered', 'guessed'], TAV, 'Both happen in the head.'),
    P('Which word is an action verb?', 'Reb Shimon lit the lamp.', ['lit', 'lamp', 'Reb'], 0, '<b>lit</b> tells what he did.')
  ],
  L2: [
    B('Reb Shimon whispered the news.', STR, '<b>whispered</b> tells how softly.', ['said', 'shouted'], { show: S('Reb Shimon said the news. (very softly)') }),
    P(BEST, 'The tired boy ___ up the stairs. (slowly)', ['trudged', 'raced', 'skipped'], 0, '<b>trudged</b>: slow, tired steps.'),
    B('The waves crashed on the rocks.', STR, '<b>crashed</b> tells how hard.', ['went', 'tapped'], { show: S('The waves hit the rocks. (very hard)') }),
    P(BEST, 'Cody ___ at the joke. (very loud)', ['roared', 'smiled', 'sighed'], 0, '<b>roared</b> fits very loud.'),
    B('The lamp blazed all night.', STR, '<b>blazed</b> tells how bright.', ['was', 'flickered'], { show: S('The lamp shone all night. (very bright)') })
  ],
  L3: [
    T('The boat rocked, and Cody gripped the rail.', ['rocked', 'gripped'], TAV, '<b>rocked</b> and <b>gripped</b> are actions.'),
    B('Captain Turner shouted to the crew.', STR, '<b>shouted</b> tells how loud.', ['said', 'mumbled'], { show: S('Captain Turner called to the crew. (very loud)') }),
    So(SRT, BN, [['hauled', 0], ['decided', 1], ['tied', 0], ['forgot', 1]], 'You can see hauled and tied. Decided and forgot happen in the head.'),
    P(BEST, 'The gull ___ the fish from the water. (fast)', ['snatched', 'dropped', 'watched'], 0, '<b>snatched</b>: took it fast.')
  ],
  big: { label: 'Make the logbook strong', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    lines: ['<b>Cody\'s log, first try:</b>', 'The wind blew very loud. Big waves hit the rocks hard. The boys went up the stairs fast. Reb Shimon said it to us softly.'],
    steps: [
      B('The wind howled.', STR, '<b>howled</b> tells how loud.', ['whispered'], { from: 'The wind blew very loud.', to: '*', pay: 'Strong!' }),
      B('Big waves crashed on the rocks.', STR, '<b>crashed</b> tells how hard.', ['tapped'], { from: 'Big waves hit the rocks hard.', to: '*' }),
      B('The boys raced up the stairs.', STR, '<b>raced</b> tells how fast.', ['crawled'], { from: 'The boys went up the stairs fast.', to: '*' }),
      B('Reb Shimon whispered to us.', STR, '<b>whispered</b> tells how softly.', ['shouted'], { from: 'Reb Shimon said it to us softly.', to: '*' }),
      W('Who is right?', 'Cody ___ the heavy rope. (hard work)', ['Avrumi', '<b>hauled</b><br>It tells it was hard work.'], ['Yehuda', '<b>had</b><br>Any verb is fine.'], 0, '<b>hauled</b> fits the clue: hard work.', { c: ['Binyamin', '<b>tossed</b><br>It is a strong verb.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The fog bell made a sound very loudly.</b>',
    opts: ['Use one strong verb: clanged.', 'Fog needs a capital.', 'Nothing. It is right.'], right: 0,
    why: '<b>The fog bell clanged.</b> One strong verb tells it.', pay: 'Sharp!',
    fix: B('The fog bell clanged.', STR, '<b>clanged</b> tells how loud.', ['made', 'hummed'], { show: S('The fog bell made a sound. (very loud)') }) },
  mixed: [
    P('Which title is right?', '', ['The Boy and the Sea', 'The Boy And the Sea', 'The boy and the Sea'], 0, 'And and the stay small in the middle.'),
    P('What is the subject?', 'The lamp in the tower was bright.', ['lamp', 'tower', 'bright'], 0, 'Cover <b>in the tower</b>. The lamp was bright.'),
    P('Which date is right?', '', ['July 4, 2026', 'July, 4 2026', 'July 4 2026,'], 0, 'The comma goes between the day and the year.'),
    P('Which one is right?', '', ['Where is the keeper?', 'Where is the keeper.', 'where is the keeper?'], 0, 'It asks: <b>?</b>')
  ],
  check: [
    T('The crew pulled the rope and tied the boat.', ['pulled', 'tied'], TAV, '<b>pulled</b> and <b>tied</b> tell what the crew did.'),
    F(TAV, ['remembered', 'tower', 'climbed', 'net', 'dreamed'], ['remembered', 'climbed', 'dreamed'], '<b>remembered, climbed, dreamed</b> are actions. Tower and net are nouns.'),
    B('The boys dashed to the boat.', STR, '<b>dashed</b> tells how fast.', ['walked', 'crept'], { show: S('The boys went to the boat. (very fast)') }),
    W('Who is right?', 'The baby gull ___ for food. (loud and high)', ['Binyamin', '<b>squawked</b><br>It tells how it sounded.'], ['Tzvi Hirsch', '<b>asked</b><br>Any verb is fine.'], 0, '<b>squawked</b> fits the clue: loud and high.', { c: ['Yehuda', '<b>whispered</b><br>It is a strong verb.'] }),
    So(SRT, BN, [['rowed', 0], ['knew', 1], ['swam', 0], ['hoped', 1]], 'You can see rowed and swam. Knew and hoped happen in the head.'),
    P(BEST, 'Avrumi ___ in the cold wind. (he shook)', ['shivered', 'laughed', 'yawned'], 0, '<b>shivered</b>: he shook from the cold.'),
    B('Cody grinned at the captain.', STR, '<b>grinned</b> tells how happy.', ['frowned', 'looked'], { show: S('Cody smiled big at the captain. (very happy)') }),
    T('Reb Shimon remembered the storm and sighed.', ['remembered', 'sighed'], TAV, '<b>remembered</b> and <b>sighed</b> are actions.'),
    P('Which word is an action verb?', 'The keeper polished the lamp.', ['polished', 'keeper', 'lamp'], 0, '<b>polished</b> tells what he did.'),
    B('The boat drifted to the shore.', STR, '<b>drifted</b> tells how slowly.', ['raced', 'went'], { show: S('The boat moved to the shore. (slowly, no oars)') }),
    F(TAV, ['wondered', 'gull', 'scrubbed', 'deck', 'guessed'], ['wondered', 'scrubbed', 'guessed'], '<b>wondered, scrubbed, guessed</b> are actions. Gull and deck are nouns.'),
    P(BEST, 'The bell ___ in the fog. (loud, again and again)', ['clanged', 'hummed', 'rested'], 0, '<b>clanged</b> fits loud, again and again.')
  ],
  done: { say: 'I can pick a strong action verb!', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    made: 'Cody\'s strong logbook', home: 'Say what you did today. Use one strong verb.' }
});
