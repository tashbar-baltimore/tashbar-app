/* v2/app/grammar/g5-21.js: Grammar Level 5, Lesson 21: Prepositional phrases (GRAM.L05.18). Seat GR-B (plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 25. Our own sentences (her rule).
   One step past Level 4, Lesson 33 (prepositions): he finds the whole phrase, from the preposition to its noun, and adds one
   that tells where, when or how.
   The rules taught (each checked against words that could break them):
   - A preposition (in, on, under, over, across, near, with, after, before, to, from, behind, by, during, up, down, into, at)
     starts the phrase. The phrase ends with a noun.
   - A phrase can tell where, when or how.
   Break cases kept out: a preposition word with no noun after it (He looked up.); to + a verb (to swim); two phrases run together
   in one tap.
   Two-right test: every "add the phrase" build has its phrase-first order in alt; decoys are the plural noun, which cannot fit.
   tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Tzvi Hirsch in the check.
   Builds on: Level 4, Lesson 33: prepositions. Engine: gr-unit.js.
   Story: Book B2, Ridge Trail: Tzvi Hirsch writes the note for the ranger. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TP = 'Tap every word in the phrase.', TPR = 'Tap every preposition.', ADD = 'Add the phrase. Build it.',
  WR = 'Which words are the phrase?', IS = 'Is it a prepositional phrase?', BN = ['phrase', 'not a phrase'],
  TELL = 'What does the phrase tell?', TW = ['when', 'where', 'how'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-21', code: 'GRAM.L05.18', shufPicks: true,
  skill: 'I can find a prepositional phrase.',
  builds: 'Level 4, Lesson 33: prepositions',
  game: { game: 'switch-yard', skill: 'GRAM.L05.18' },
  alt: {
    'We slept near the fire.': ['Near the fire we slept.'],
    'The deer hid behind the tree.': ['Behind the tree the deer hid.'],
    'We waited during the storm.': ['During the storm we waited.'],
    'Scout ran to the ranger.': ['To the ranger Scout ran.'],
    'Avrumi built an arrow with white stones.': ['With white stones Avrumi built an arrow.'],
    'We rested by the stream.': ['By the stream we rested.'],
    'The boys ate lunch on the ledge.': ['On the ledge the boys ate lunch.'],
    'We went home after the hike.': ['After the hike we went home.'],
    'We camped under the ledge.': ['Under the ledge we camped.'],
    'We made an arrow on the rock.': ['On the rock we made an arrow.'],
    'The drone flew over the slope.': ['Over the slope the drone flew.'],
    'Scout found us at dawn.': ['At dawn Scout found us.']
  },
  photos: [['/pics/core-c45-b2-ch3.webp', 'Two boys crouch on their packs in the rain, lightning far off'], ['/pics/core-c45-b2-ch6.webp', 'Building a giant arrow of white stones at dawn']],
  hook: { label: 'Where?', title: 'Which one is a prepositional phrase?',
    pic: '/pics/core-c45-b2-ch3.webp', alt: 'Two boys crouch on their packs in the rain, lightning far off',
    pair: [{ text: 'We sat.' }, { text: 'We sat <b>under the ledge</b>.' }], point: 'A phrase like under the ledge tells where.',
    lines: ['We sat.', 'We sat under the ledge.'] },
  hookb: P('Which one is a prepositional phrase?', '', ['in the rain', 'the cold rain', 'it rained'], 0, '<b>in</b> starts it. <b>rain</b> ends it.', { pay: 'Yes!' }),
  warm: [
    P('Which word is a preposition?', S('The cap is on the rock.'), ['on', 'cap', 'is'], 0, '<b>on</b> tells where the cap is.'),
    B('The boys\' packs were wet.', 'Many boys own the packs. Build it.', 'Many owners that end in s: <b>boys\'</b>.', ['boy\'s'], { show: S('The ___ packs were wet. (boys)') })
  ],
  teach: [
    { label: 'the phrase', title: 'Start and end', text: 'Tzvi Hirsch slid down the slope.',
      steps: [['<b>down</b> is a preposition. It starts the phrase.', [3], 'hA'],
        ['The phrase ends with a noun: <b>slope</b>.', [4, 5], 'hB']],
      end: 'A preposition starts it. A noun ends it.' },
    { label: 'two phrases', title: 'One, then one more', text: 'After the storm, we sat under the ledge.',
      steps: [['<b>After the storm</b>: one phrase.', [0, 1, 2], 'hA'],
        ['<b>under the ledge</b>: one more.', [6, 7, 8], 'hB']],
      end: 'A sentence can have two phrases.' },
    { label: 'where or when', title: 'What it tells', text: 'We slept near the fire during the night.',
      steps: [['<b>near the fire</b> tells where.', [2, 3, 4], 'hA'],
        ['<b>during the night</b> tells when.', [5, 6, 7], 'hB']],
      end: 'A phrase can tell where, when or how.' }
  ],
  we: [
    T('Scout ran across the wet rocks.', ['across', 'the', 'wet', 'rocks'], TP, '<b>across</b> starts it. <b>rocks</b> ends it.', { hint: 'Find a word like in, on or across.' }),
    F(TPR, ['under', 'ledge', 'during', 'storm', 'near'], ['under', 'during', 'near'], '<b>under, during, near</b> start phrases. Ledge and storm are nouns.', { hint: 'Which ones are nouns? Leave them.' }),
    W('Who is right?', S('We ate after the hike.'), ['Avrumi', '<b>after the hike</b>.<br>after starts it. hike ends it.'], ['Tzvi Hirsch', '<b>We ate</b>.<br>It comes first.'], 0, '<b>after</b> starts it. The noun <b>hike</b> ends it.', { c: ['Yehuda', '<b>after</b>.<br>One word is the phrase.'], hint: 'Find the noun after after.', pay: 'Avrumi got it!' }),
    B('We slept near the fire.', ADD, '<b>near the fire</b> tells where.', ['fires'], { show: S('We slept. (Where? near the fire)'), hint: 'Put the phrase after slept.' })
  ],
  levels: ['Level 1: find it', 'Level 2: add one', 'Level 3: where or when'],
  L1: [
    T('The map was in my pack.', ['in', 'my', 'pack'], TP, '<b>in</b> starts it. <b>pack</b> ends it.'),
    T('We climbed up the steep slope.', ['up', 'the', 'steep', 'slope'], TP, '<b>up</b> starts it. <b>slope</b> ends it.'),
    F(TPR, ['behind', 'rock', 'from', 'with', 'trail'], ['behind', 'from', 'with'], '<b>behind, from, with</b> start phrases. Rock and trail are nouns.'),
    P('Which one is a prepositional phrase?', '', ['over the ridge', 'the tall ridge', 'ran fast'], 0, '<b>over</b> starts it. <b>ridge</b> ends it.'),
    T('The ranger came before lunch.', ['before', 'lunch'], TP, '<b>before</b> starts it. <b>lunch</b> ends it.')
  ],
  L2: [
    B('The deer hid behind the tree.', ADD, '<b>behind the tree</b> tells where.', ['trees'], { show: S('The deer hid. (Where? behind the tree)') }),
    So(IS, BN, [['under the ledge', 0], ['the wet ledge', 1], ['during the storm', 0], ['we waited', 1]], 'A phrase starts with a word like under. It ends with a noun.'),
    B('We waited during the storm.', ADD, '<b>during the storm</b> tells when.', ['storms'], { show: S('We waited. (When? during the storm)') }),
    B('Scout ran to the ranger.', ADD, '<b>to the ranger</b> tells where.', ['rangers'], { show: S('Scout ran. (Where? to the ranger)') }),
    B('Avrumi built an arrow with white stones.', ADD, '<b>with white stones</b> tells how.', ['stone'], { show: S('Avrumi built an arrow. (How? with white stones)') })
  ],
  L3: [
    T('A drone flew over the stone arrow.', ['over', 'the', 'stone', 'arrow'], 'Tap the phrase that tells where.', '<b>over the stone arrow</b> tells where.'),
    P(TELL, S('We left <b>after dawn</b>.'), TW, 0, '<b>after dawn</b> tells when.'),
    T('During the night we saw a far light.', ['During', 'the', 'night'], 'Tap the phrase that tells when.', '<b>During the night</b> tells when.'),
    P(TELL, S('We tied the cap <b>with a rope</b>.'), TW, 2, '<b>with a rope</b> tells how.')
  ],
  big: { label: 'Write the note for the ranger', pic: '/pics/core-c45-b2-ch6.webp', alt: 'Building a giant arrow of white stones at dawn',
    lines: ['<b>Tzvi Hirsch\'s note, first try:</b>', 'We camped. We made an arrow. The drone flew. Scout found us.'],
    steps: [
      B('We camped under the ledge.', 'Add: under the ledge. Build it.', '<b>under the ledge</b> tells where.', ['ledges'], { from: 'We camped.', to: '*', pay: 'In the note!' }),
      B('We made an arrow on the rock.', 'Add: on the rock. Build it.', '<b>on the rock</b> tells where.', ['rocks'], { from: 'We made an arrow.', to: '*' }),
      B('The drone flew over the slope.', 'Add: over the slope. Build it.', '<b>over the slope</b> tells where.', ['slopes'], { from: 'The drone flew.', to: '*' }),
      B('Scout found us at dawn.', 'Add: at dawn. Build it.', '<b>at dawn</b> tells when.', ['dawns'], { from: 'Scout found us.', to: '*' }),
      W('Who is right?', S('Scout ran down the path.'), ['Yehuda', '<b>down the path</b>.<br>down starts it. path ends it.'], ['Binyamin', '<b>Scout ran</b>.<br>It comes first.'], 0, '<b>down</b> starts it. The noun <b>path</b> ends it.', { c: ['Tzvi Hirsch', '<b>down</b>.<br>One word is the phrase.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>In "We sat near the fire," the phrase is near.</b>',
    opts: ['The phrase goes on to the noun: near the fire.', 'The phrase is We sat.', 'Nothing. It is right.'], right: 0,
    why: 'near starts it. The noun ends it: <b>near the fire</b>.', pay: 'You got it!',
    fix: B('We sat near the fire.', 'Add the noun. Build it.', 'near starts it. <b>fire</b> ends it.', ['fires'], { show: S('We sat near ___. (the fire)') }) },
  mixed: [
    P('Which one is right?', S('Two boys own the packs.'), ['the boys\' packs', 'the boy\'s packs', 'the boys packs'], 0, 'Many owners that end in s: <b>boys\'</b>.'),
    P('Which plural is right?', S('one goose, two ___'), ['geese', 'gooses', 'geeses'], 0, 'One goose, two <b>geese</b>.'),
    P('Which one has the commas right?', '', ['Reb Akiva, our rebbe, came.', 'Reb, Akiva our rebbe, came.', 'Reb Akiva, our, rebbe came.'], 0, 'The extra words have a comma on each side.'),
    P('Which one is right?', S('One ranger owns the radio.'), ['the ranger\'s radio', 'the rangers\' radio', 'the rangers radio'], 0, 'One owner: <b>ranger\'s</b>.')
  ],
  check: [
    T('Ranger Morales came up the trail.', ['up', 'the', 'trail'], TP, '<b>up</b> starts it. <b>trail</b> ends it.'),
    F(TPR, ['across', 'path', 'after', 'into', 'cap'], ['across', 'after', 'into'], '<b>across, after, into</b> start phrases. Path and cap are nouns.'),
    B('We rested by the stream.', ADD, '<b>by the stream</b> tells where.', ['streams'], { show: S('We rested. (Where? by the stream)') }),
    W('Who is right?', S('The cap fell into the creek.'), ['Tzvi Hirsch', '<b>into the creek</b>.<br>into starts it. creek ends it.'], ['Avrumi', '<b>The cap fell</b>.<br>It comes first.'], 0, '<b>into</b> starts it. The noun <b>creek</b> ends it.', { c: ['Yehuda', '<b>into</b>.<br>One word is the phrase.'] }),
    So(IS, BN, [['near the camp', 0], ['the old camp', 1], ['after supper', 0], ['we ate', 1]], 'A phrase starts with a word like near. It ends with a noun.'),
    T('Before dawn the boys packed.', ['Before', 'dawn'], 'Tap the phrase that tells when.', '<b>Before dawn</b> tells when.'),
    P(TELL, S('Scout ran <b>through the woods</b>.'), TW, 1, '<b>through the woods</b> tells where.'),
    B('The boys ate lunch on the ledge.', ADD, '<b>on the ledge</b> tells where.', ['ledges'], { show: S('The boys ate lunch. (Where? on the ledge)') }),
    T('Avrumi waved at the drone.', ['at', 'the', 'drone'], TP, '<b>at</b> starts it. <b>drone</b> ends it.'),
    P('Which one is a prepositional phrase?', '', ['with a rope', 'a long rope', 'tied it'], 0, '<b>with</b> starts it. <b>rope</b> ends it.'),
    F(TPR, ['under', 'rain', 'before', 'slope', 'over'], ['under', 'before', 'over'], '<b>under, before, over</b> start phrases. Rain and slope are nouns.'),
    B('We went home after the hike.', ADD, '<b>after the hike</b> tells when.', ['hikes'], { show: S('We went home. (When? after the hike)') })
  ],
  done: { say: 'I can find a prepositional phrase!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'The note for the ranger', home: 'Say where three things are. Use under, on or near.' }
});
