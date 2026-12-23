/* v2/app/grammar/g5-25.js: Grammar Level 5, Lesson 25: The verb matches its subject (GRAM.L05.21). Seat G5-TAIL (took GR-B over 2026-12-22; plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 29. Our own sentences (her rule).
   One step past Level 4, Lesson 14 (subject and verb agree) and g5-22 (the subject is never in a phrase): cover the phrase, find the
   subject, and match the verb; two subjects joined by and take the many verb.
   The rules taught (each checked against words that could break them):
   - A phrase between the subject and the verb never changes the verb: cover it (The box of maps is heavy.).
   - One subject: is, was, has. Many: are, were, have.
   - Two subjects joined by and are many (Avrumi and Yehuda are ready.).
   Break cases kept out: or/nor; there is/there are; everyone, each, nobody (g5-38); a group noun (team, crew); a phrase that starts with
   along with or as well as.
   Two-right test: builds with two subjects joined by and carry the swapped order in alt; decoys are the other number of be.
   tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Binyamin in the check.
   Builds on: Level 4, Lesson 14: subject and verb agree; g5-22. Engine: gr-unit.js.
   Story: Book B2, Ridge Trail: Dovid writes the rescue report at the trailhead. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var VF = 'Which verb fits?', TSV = 'Tap the subject and its verb.', CB = 'Cover the phrase. Build it.', TWO = 'Two subjects. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-25', code: 'GRAM.L05.21', shufPicks: true,
  skill: 'I can make the verb match its subject.',
  builds: 'g5-22: the subject is never in a phrase',
  game: { game: 'switch-yard', skill: 'GRAM.L05.21' },
  alt: {
    'Scout and the drone have looked.': ['The drone and Scout have looked.'],
    'Avrumi and Yehuda are ready.': ['Yehuda and Avrumi are ready.'],
    'The map and the compass are in the pack.': ['The compass and the map are in the pack.', 'In the pack are the map and the compass.'],
    'Scout and the ranger were near the boys.': ['The ranger and Scout were near the boys.'],
    'Tzvi Hirsch and Avrumi were safe.': ['Avrumi and Tzvi Hirsch were safe.']
  },
  photos: [['/pics/core-c45-b2-ch9.webp', 'Dovid watches the drone screen at the trailhead'], ['/pics/core-c45-b2-ch4.webp', 'Everything from their packs laid out on a poncho; a deer runs off']],
  hook: { label: 'Cover it', title: 'Which one is right?',
    pic: '/pics/core-c45-b2-ch4.webp', alt: 'Everything from their packs laid out on a poncho; a deer runs off',
    pair: [{ text: 'The box of maps are heavy.' }, { text: 'The box <s>of maps</s> <b>is</b> heavy.' }], point: 'Cover of maps. The box is heavy.',
    lines: ['The box of maps are heavy.', 'The box of maps is heavy.'] },
  hookb: P(VF, S('The box of maps ___ heavy.'), ['is', 'are', 'were'], 0, 'Cover <b>of maps</b>. The box <b>is</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which verb is stronger?', S('Cody ___ to the dock. (ran very fast)'), ['raced', 'moved along', 'went'], 0, 'Ran very fast: <b>raced</b>.'),
    P('Which word is the subject?', S('The leaves on the path were wet.'), ['leaves', 'path', 'the path'], 0, 'Cover <b>on the path</b>. The leaves were wet.')
  ],
  teach: [
    { label: 'cover it', title: 'Cover the phrase', text: 'The box of maps is heavy.',
      steps: [['Cover the phrase: <b>of maps</b>.', [2, 3], 'hA'],
        ['<b>The box is</b>: one box, is.', [0, 1, 4], 'hB']],
      end: 'A phrase never changes the verb.' },
    { label: 'many', title: 'Many, then are', text: 'The caps on the hook are red.',
      steps: [['Cover <b>on the hook</b>.', [2, 3, 4], 'hA'],
        ['<b>The caps are</b>: many caps, are.', [0, 1, 5], 'hB']],
      end: 'One: is, was, has. Many: are, were, have.' },
    { label: 'and', title: 'Two subjects', text: 'Avrumi and Tzvi Hirsch were wet.',
      steps: [['Two subjects joined by <b>and</b>.', [0, 1, 2, 3], 'hA'],
        ['Two is many: <b>were</b>.', [4], 'hB']],
      end: 'And makes many: are, were, have.' }
  ],
  we: [
    P(VF, S('The caps on the hook ___ red.'), ['are', 'is', 'has been'], 0, 'Cover <b>on the hook</b>. The caps <b>are</b>.', { hint: 'Cover the phrase first.' }),
    T('The pack with the stones was heavy.', ['pack', 'was'], TSV, 'Cover <b>with the stones</b>. The <b>pack was</b> heavy.', { hint: 'Cover with the stones.' }),
    W('Who is right?', S('The leader of the boys ___ tall.'), ['Avrumi', '<b>is</b>.<br>Cover of the boys. The leader is.'], ['Yehuda', '<b>are</b>.<br>Boys is right next to the verb.'], 0, 'Cover <b>of the boys</b>. The leader <b>is</b>.', { c: ['Binyamin', '<b>were</b>.<br>There are many boys, so were.'], hint: 'Cover the phrase.', pay: 'Avrumi got it!' }),
    B('Avrumi and Yehuda are ready.', TWO, 'Two subjects joined by and: <b>are</b>.', ['is', 'was'], { show: S('Avrumi and Yehuda ___ ready. (is or are?)'), hint: 'And makes many.' })
  ],
  levels: ['Level 1: cover the phrase', 'Level 2: two subjects', 'Level 3: both'],
  L1: [
    P(VF, S('The ranger with the dogs ___ here.'), ['is', 'are', 'were'], 0, 'Cover <b>with the dogs</b>. The ranger <b>is</b>.'),
    T('The cap of the boys is red.', ['cap', 'is'], TSV, 'Cover <b>of the boys</b>. The <b>cap is</b> red.'),
    B('The boxes of food were wet.', CB, 'Cover <b>of food</b>. The boxes <b>were</b>.', ['was', 'is'], { show: S('The boxes of food ___ wet. (was or were?)') }),
    P(VF, S('The stones near the arrow ___ white.'), ['are', 'is', 'was'], 0, 'Cover <b>near the arrow</b>. The stones <b>are</b>.')
  ],
  L2: [
    So('Is or are?', ['is', 'are'], [['Avrumi ___ ready.', 0], ['Avrumi and Yehuda ___ ready.', 1], ['The trail ___ steep.', 0], ['The trail and the rock ___ steep.', 1]], 'One: <b>is</b>. Two joined by and: <b>are</b>.'),
    B('The map and the compass are in the pack.', TWO, 'Two subjects joined by and: <b>are</b>.', ['is', 'was'], { show: S('The map and the compass ___ in the pack. (is or are?)') }),
    P(VF, S('Scout and the ranger ___ near.'), ['were', 'was', 'has been'], 0, 'Two subjects joined by and: <b>were</b>.'),
    T('Tzvi Hirsch and Avrumi were cold.', ['Tzvi', 'Hirsch', 'Avrumi', 'were'], 'Tap the two subjects and the verb.', 'Two subjects: <b>were</b>.')
  ],
  L3: [
    B('The light from the towers was bright.', CB, 'Cover <b>from the towers</b>. The light <b>was</b>.', ['were', 'are'], { show: S('The light from the towers ___ bright. (was or were?)') }),
    P(VF, S('Avrumi and his friend ___ hungry.'), ['have been', 'has been', 'was'], 0, 'Two subjects joined by and: <b>have been</b>.'),
    T('The drone over the boys was loud.', ['drone', 'was'], TSV, 'Cover <b>over the boys</b>. The <b>drone was</b> loud.'),
    So('Was or were?', ['was', 'were'], [['The pack of the boys ___ wet.', 0], ['The boys in the tent ___ wet.', 1], ['Scout and Dovid ___ wet.', 1], ['The rope on the rocks ___ wet.', 0]], 'Cover the phrase. And makes many.')
  ],
  big: { label: 'Fix the rescue report', pic: '/pics/core-c45-b2-ch9.webp', alt: 'Dovid watches the drone screen at the trailhead',
    lines: ['<b>Dovid\'s rescue report, first try:</b>', 'The boys on the trail is lost. The leader of the rangers are here. Scout and the drone has looked. The map of the trails were old.'],
    steps: [
      B('The boys on the trail are lost.', 'Fix the verb. Build it.', 'Cover <b>on the trail</b>. The boys <b>are</b>.', ['is', 'was'], { from: 'The boys on the trail is lost.', to: '*', pay: 'In the report!' }),
      B('The leader of the rangers is here.', 'Fix the verb. Build it.', 'Cover <b>of the rangers</b>. The leader <b>is</b>.', ['are', 'were'], { from: 'The leader of the rangers are here.', to: '*' }),
      B('Scout and the drone have looked.', 'Fix the verb. Build it.', 'Two subjects joined by and: <b>have</b>.', ['has', 'is'], { from: 'Scout and the drone has looked.', to: '*' }),
      B('The map of the trails was old.', 'Fix the verb. Build it.', 'Cover <b>of the trails</b>. The map <b>was</b>.', ['were', 'are'], { from: 'The map of the trails were old.', to: '*' }),
      W('Who is right?', S('The boots by the door ___ muddy.'), ['Yehuda', '<b>are</b>.<br>Cover by the door. The boots are.'], ['Binyamin', '<b>is</b>.<br>Door is one, so is.'], 0, 'Cover <b>by the door</b>. The boots <b>are</b>.', { c: ['Avrumi', '<b>was</b>.<br>The door comes right before it.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>The box of maps are heavy.</b>',
    opts: ['Cover of maps. The box is.', 'Maps should be one map.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'Cover <b>of maps</b>: <b>The box of maps is heavy.</b>', pay: 'You got it!',
    fix: B('The box of maps is heavy.', CB, 'Cover <b>of maps</b>. The box <b>is</b>.', ['are', 'were'], { show: S('The box of maps ___ heavy. (is or are?)') }) },
  mixed: [
    P('Which verb is stronger?', S('The wind ___ all night. (blew loudly)'), ['howled', 'whispered softly', 'hummed'], 0, 'Blew loudly: <b>howled</b>.'),
    P('Which word is the subject?', S('The note from the ranger was short.'), ['note', 'ranger', 'short'], 0, 'Cover <b>from the ranger</b>. The note was short.'),
    P('Which words are the prepositional phrase?', S('We slept under the ledge.'), ['under the ledge', 'we slept', 'slept under the ledge'], 0, '<b>under</b> starts it. <b>ledge</b> ends it.'),
    P('Which closing is right?', '', ['Your friend,', 'Your Friend,', 'your friend.'], 0, 'Only the first word gets a capital. A comma after it.')
  ],
  check: [
    P(VF, S('The bag of stones ___ heavy.'), ['is', 'are', 'were'], 0, 'Cover <b>of stones</b>. The bag <b>is</b>.'),
    T('The boys near the fire were warm.', ['boys', 'were'], TSV, 'Cover <b>near the fire</b>. The <b>boys were</b> warm.'),
    B('Scout and the ranger were near the boys.', TWO, 'Two subjects joined by and: <b>were</b>.', ['was', 'is'], { show: S('Scout and the ranger ___ near the boys. (was or were?)') }),
    W('Who is right?', S('The tent with the poles ___ up.'), ['Binyamin', '<b>is</b>.<br>Cover with the poles. The tent is.'], ['Avrumi', '<b>are</b>.<br>Poles is many, so are.'], 0, 'Cover <b>with the poles</b>. The tent <b>is</b>.', { c: ['Yehuda', '<b>were</b>.<br>The poles are right before it.'] }),
    So('Is or are?', ['is', 'are'], [['The cap ___ red.', 0], ['The cap and the coat ___ red.', 1], ['The rock by the trees ___ big.', 0], ['The rocks by the tree ___ big.', 1]], 'Cover the phrase. And makes many.'),
    P(VF, S('Dovid and Reb Akiva ___ at the trailhead.'), ['were', 'was', 'is'], 0, 'Two subjects joined by and: <b>were</b>.'),
    B('The leader of the rangers was calm.', CB, 'Cover <b>of the rangers</b>. The leader <b>was</b>.', ['were', 'are'], { show: S('The leader of the rangers ___ calm. (was or were?)') }),
    T('The cups on the rock are full.', ['cups', 'are'], TSV, 'Cover <b>on the rock</b>. The <b>cups are</b> full.'),
    P(VF, S('The drone with the cameras ___ over us.'), ['was', 'were', 'are'], 0, 'Cover <b>with the cameras</b>. The drone <b>was</b>.'),
    B('Tzvi Hirsch and Avrumi were safe.', TWO, 'Two subjects joined by and: <b>were</b>.', ['was', 'is'], { show: S('Tzvi Hirsch and Avrumi ___ safe. (was or were?)') }),
    So('Has or have?', ['has', 'have'], [['The ranger ___ a radio.', 0], ['The ranger and Scout ___ a truck.', 1], ['The box of maps ___ a lid.', 0], ['The boys in the bunk ___ caps.', 1]], 'Cover the phrase. And makes many.'),
    P(VF, S('The trees on the ridge ___ tall.'), ['are', 'is', 'was'], 0, 'Cover <b>on the ridge</b>. The trees <b>are</b>.')
  ],
  done: { say: 'I can make the verb match its subject!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'The rescue report', home: 'Say two things about your family. Cover the phrase.' }
});
