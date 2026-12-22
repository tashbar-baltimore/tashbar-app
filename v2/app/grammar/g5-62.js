/* v2/app/grammar/g5-62.js: Grammar Level 5, Lesson 62: No-words and their short forms (GRAM.L05.50). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past Grade 4 contractions: a no-word says no. not joins a verb in a short form; the mark takes the o's place.
   The rules taught (each checked against words that could break them):
   - No-words: no, not, never, nobody, nothing, nowhere, none.
   - Short forms with not: is not, isn't; did not, didn't; cannot, can't (n and o go out); was not, wasn't; do not, don't. The mark goes where the o was.
   - won't is special: will not.
   Break cases kept out: ain't; hardly and barely; double negatives (g5-63).
   Two-right test: every short-form build has one place for the mark; decoys put the mark in the wrong place. tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Yehuda in the check.
   Builds on: Level 4: contractions. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the boys write what did not happen in the storm. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TN = 'Tap the no-word.', SF = 'Which short form is right?', BS = 'Use the short form. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-62', code: 'GRAM.L05.50', shufPicks: true,
  skill: 'I can use no-words and their short forms.',
  builds: 'Level 4: contractions',
  game: { game: 'switch-yard', skill: 'GRAM.L05.50' },
  alt: {
    'We don\'t row at night.': ['At night we don\'t row.'],
    'The boat won\'t leave tonight.': ['Tonight the boat won\'t leave.'],
    'The boat won\'t come tonight.': ['Tonight the boat won\'t come.']
  },
  photos: [['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch5.webp', 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch']],
  hook: { label: 'Where is the o?', title: 'Which one is right?',
    pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    pair: [{ text: 'The boat did\'nt stop.' }, { text: 'The boat <b>didn\'t</b> stop.' }], point: 'did not: the mark takes the o\'s place. didn\'t.',
    lines: ['The mark is in the wrong place.', 'The boat didn\'t stop.'] },
  hookb: P(SF, S('The lamp ___ on. (is not)'), ['isn\'t', 'is\'nt', 'isnt'], 0, 'is not: the mark takes the o\'s place. <b>isn\'t</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which word is the adverb?', S('The waves crashed loudly.'), ['loudly', 'crashed', 'the waves'], 0, '<b>loudly</b> tells how they crashed.'),
    P('Which words fit?', S('Of all the boys, Cody rowed the ___. (hard)'), ['hardest', 'harder', 'most hard'], 0, 'All the boys: <b>hardest</b>.')
  ],
  teach: [
    { label: 'no-words', title: 'Words that say no', text: 'Nobody saw the boat. We found nothing.',
      steps: [['<b>Nobody</b>: no person.', [0], 'hA'],
        ['<b>nothing</b>: no thing.', [7], 'hB']],
      end: 'no, not, never, nobody, nothing, nowhere, none.' },
    { label: 'short form', title: 'not gets short', text: 'did not didn\'t',
      steps: [['<b>did not</b>: two words.', [0, 1], 'hA'],
        ['The o goes out. The mark takes its place: <b>didn\'t</b>.', [2], 'hB']],
      end: 'isn\'t, didn\'t, wasn\'t, don\'t. cannot: can\'t.' },
    { label: 'special', title: 'won\'t is special', text: 'will not won\'t',
      steps: [['<b>will not</b>.', [0, 1], 'hA'],
        ['It changes: <b>won\'t</b>.', [2], 'hB']],
      end: 'won\'t means will not.' }
  ],
  we: [
    T('The light never went out.', ['never'], TN, '<b>never</b> says no.', { hint: 'Which word says no?' }),
    P(SF, S('Cody ___ see the rocks. (cannot)'), ['can\'t', 'cann\'t', 'ca\'nt'], 0, 'cannot: n and o go out. <b>can\'t</b>.', { hint: 'Two letters go out.' }),
    W('Who is right?', S('The boat ___ come back yet. (will not)'), ['Tzvi Hirsch', '<b>won\'t</b>.<br>will not is special.'], ['Yehuda', '<b>willn\'t</b>.<br>The mark takes the o\'s place.'], 0, 'will not is special: <b>won\'t</b>.', { c: ['Avrumi', '<b>wo\'nt</b>.<br>The mark goes before n.'], hint: 'will not is special.', pay: 'Tzvi Hirsch got it!' }),
    B('The radio wasn\'t working.', BS, 'was not: <b>wasn\'t</b>.', ['was\'nt', 'wasnt'], { show: S('The radio was not working.'), hint: 'The mark takes the o\'s place.' })
  ],
  levels: ['Level 1: no-words', 'Level 2: short forms', 'Level 3: both'],
  L1: [
    F('Tap every no-word.', ['nowhere', 'lamp', 'none', 'boat', 'never', 'rope'], ['nowhere', 'none', 'never'], 'nowhere, none, never say no.'),
    T('The key was nowhere.', ['nowhere'], TN, '<b>nowhere</b>: no place.'),
    P('Which no-word fits?', S('___ of the boats came back. (not one)'), ['None', 'Nobody', 'Nowhere'], 0, 'not one: <b>None</b>.'),
    T('Nobody rang the bell.', ['Nobody'], TN, '<b>Nobody</b>: no person.')
  ],
  L2: [
    So(SF, ['right', 'wrong'], [['isn\'t', 0], ['is\'nt', 1], ['don\'t', 0], ['dont', 1], ['wasn\'t', 0], ['was\'nt', 1]], 'The mark takes the o\'s place: isn\'t, don\'t, wasn\'t.'),
    B('Reb Shimon didn\'t sleep.', BS, 'did not: <b>didn\'t</b>.', ['did\'nt', 'didnt'], { show: S('Reb Shimon did not sleep.') }),
    P(SF, S('We ___ go out in the storm. (do not)'), ['don\'t', 'do\'nt', 'dont'], 0, 'do not: <b>don\'t</b>.'),
    W('Who is right?', S('The bell ___ ring. (did not)'), ['Tzvi Hirsch', '<b>didn\'t</b>.<br>The mark takes the o\'s place.'], ['Avrumi', '<b>did\'nt</b>.<br>The mark goes after did.'], 0, 'did not: <b>didn\'t</b>.', { c: ['Yehuda', '<b>didnt</b>.<br>No mark is needed.'] })
  ],
  L3: [
    P('What does it mean?', S('won\'t'), ['will not', 'would not', 'want not'], 0, '<b>won\'t</b> means will not.'),
    T('The fog isn\'t lifting.', ['isn\'t'], TN, '<b>isn\'t</b>: is not.'),
    B('The boat won\'t leave tonight.', BS, 'will not: <b>won\'t</b>.', ['willn\'t', 'wont'], { show: S('The boat will not leave tonight.') }),
    F('Tap every one spelled right.', ['can\'t', 'ca\'nt', 'wasn\'t', 'wasnt', 'won\'t', 'willn\'t'], ['can\'t', 'wasn\'t', 'won\'t'], 'can\'t: n and o go out. won\'t is special.')
  ],
  big: { label: 'Write what did not happen', pic: '/pics/core-c45-b5-ch5.webp', alt: 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch',
    lines: ['<b>The storm log, first try:</b>', 'The lamp did\'nt go out. The boat wont come tonight. We cann\'t see the rocks.'],
    steps: [
      B('The lamp didn\'t go out.', 'Fix the short form. Build it.', 'did not: <b>didn\'t</b>.', ['did\'nt', 'didnt'], { from: 'The lamp did\'nt go out.', to: '*', pay: 'In the log!' }),
      B('The boat won\'t come tonight.', 'Fix the short form. Build it.', 'will not: <b>won\'t</b>.', ['wont', 'willn\'t'], { from: 'The boat wont come tonight.', to: '*' }),
      B('We can\'t see the rocks.', 'Fix the short form. Build it.', 'cannot: n and o go out. <b>can\'t</b>.', ['cann\'t', 'cant'], { from: 'We cann\'t see the rocks.', to: '*' }),
      W('Who is right?', S('___ was on the dock. (no person)'), ['Avrumi', '<b>Nobody</b>.<br>no person: nobody.'], ['Yehuda', '<b>Nothing</b>.<br>It says no.'], 0, 'no person: <b>Nobody</b>.', { c: ['Tzvi Hirsch', '<b>Nowhere</b>.<br>It says no too.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>The radio was\'nt on.</b>',
    opts: ['The mark takes the o\'s place: wasn\'t.', 'It needs won\'t.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'was not: <b>The radio wasn\'t on.</b>', pay: 'You got it!',
    fix: B('The radio wasn\'t on.', BS, 'was not: <b>wasn\'t</b>.', ['was\'nt', 'wasnt'], { show: S('The radio was not on.') }) },
  mixed: [
    P('Which word tells how much?', S('The night was very dark.'), ['very', 'dark', 'the night'], 0, '<b>very</b> tells how dark.'),
    P('Which words fit?', S('Cody spoke ___ than Reb Shimon. (softly)'), ['more softly', 'softlier', 'most softly'], 0, 'Two. -ly: <b>more softly</b>.'),
    P('Which word fits?', S('Of the two lamps, this one is ___. (good)'), ['better', 'best', 'more good'], 0, 'Two lamps: <b>better</b>.'),
    P('Which is the main verb?', S('The boat has not come.'), ['come', 'has', 'the boat'], 0, 'Skip not. The last verb: <b>come</b>.')
  ],
  check: [
    T('The keeper never slept.', ['never'], TN, '<b>never</b> says no.'),
    P(SF, S('The rope ___ long. (is not)'), ['isn\'t', 'is\'nt', 'isnt'], 0, 'is not: <b>isn\'t</b>.'),
    B('Cody didn\'t see the light.', BS, 'did not: <b>didn\'t</b>.', ['did\'nt', 'didnt'], { show: S('Cody did not see the light.') }),
    W('Who is right?', S('We ___ row in the dark. (cannot)'), ['Yehuda', '<b>can\'t</b>.<br>n and o go out.'], ['Avrumi', '<b>cann\'t</b>.<br>Keep both n\'s.'], 0, 'cannot: <b>can\'t</b>.', { c: ['Tzvi Hirsch', '<b>ca\'nt</b>.<br>The mark goes after ca.'] }),
    F('Tap every no-word.', ['nothing', 'bell', 'no', 'fog', 'nobody', 'dock'], ['nothing', 'no', 'nobody'], 'nothing, no, nobody say no.'),
    P(SF, S('The boys ___ leave tomorrow. (will not)'), ['won\'t', 'willn\'t', 'wont'], 0, 'will not is special: <b>won\'t</b>.'),
    So(SF, ['right', 'wrong'], [['didn\'t', 0], ['did\'nt', 1], ['can\'t', 0], ['cant', 1]], 'The mark takes the o\'s place.'),
    T('We saw nothing in the fog.', ['nothing'], TN, '<b>nothing</b>: no thing.'),
    B('The radio isn\'t loud.', BS, 'is not: <b>isn\'t</b>.', ['is\'nt', 'isnt'], { show: S('The radio is not loud.') }),
    P('Which no-word fits?', S('The key was ___ to be found. (no place)'), ['nowhere', 'nobody', 'none'], 0, 'no place: <b>nowhere</b>.'),
    B('We don\'t row at night.', BS, 'do not: <b>don\'t</b>.', ['do\'nt', 'dont'], { show: S('We do not row at night.') }),
    P(SF, S('The light ___ bright. (was not)'), ['wasn\'t', 'was\'nt', 'wasnt'], 0, 'was not: <b>wasn\'t</b>.')
  ],
  done: { say: 'I can use no-words and their short forms!', pic: '/pics/core-c45-b5-ch4.webp', alt: 'The Shabbos meal and zemiros in the lighthouse',
    made: 'The storm log', home: 'Say one thing you can\'t do yet. Use a short form.' }
});
