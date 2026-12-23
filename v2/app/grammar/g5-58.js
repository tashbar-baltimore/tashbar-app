/* v2/app/grammar/g5-58.js: Grammar Level 5, Lesson 58: Adverbs (GRAM.L05.47). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-52 (adjectives tell about a noun): an adverb tells about a verb: how, when or where. Many end in -ly.
   The rules taught (each checked against words that could break them):
   - An adverb tells about a verb. Ask: how? when? where?
   - How: slowly, quickly, loudly, carefully, softly. When: now, soon, later, yesterday, early. Where: here, there, downstairs, away, everywhere.
   - Many how-words end in -ly.
   Break cases kept out: -ly adjectives (friendly, lovely, lonely); words that can be prepositions (inside, up, down, out, near).
   Two-right test: each tap sentence has one adverb; each sort card one adverb. tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Yehuda in the check.
   Builds on: g5-52: adjectives. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the boys write the storm log. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TA = 'Tap the adverb.', WA = 'Which word is the adverb?', AQ = 'How, when or where?', BA = 'Add the adverb. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-58', code: 'GRAM.L05.47', shufPicks: true,
  skill: 'I can find adverbs.',
  builds: 'g5-52: adjectives',
  game: { game: 'switch-yard', skill: 'GRAM.L05.47' },
  alt: {
    'The boys waited downstairs.': ['Downstairs the boys waited.'],
    'Reb Shimon spoke calmly into the radio.': ['Reb Shimon calmly spoke into the radio.', 'Reb Shimon spoke into the radio calmly.', 'Calmly Reb Shimon spoke into the radio.'],
    'The boat came back safely.': ['The boat safely came back.', 'Safely the boat came back.', 'The boat came safely back.'],
    'Reb Shimon climbed the stairs slowly.': ['Reb Shimon slowly climbed the stairs.', 'Slowly Reb Shimon climbed the stairs.'],
    'The boat will come soon.': ['Soon the boat will come.'],
    'Cody rang the bell loudly.': ['Cody loudly rang the bell.', 'Loudly Cody rang the bell.'],
    'We will row home tomorrow.': ['Tomorrow we will row home.'],
    'Nosson carefully lit the lamp.': ['Nosson lit the lamp carefully.', 'Carefully Nosson lit the lamp.'],
    'The waves crashed loudly.': ['Loudly the waves crashed.', 'The waves loudly crashed.'],
    'Reb Shimon spoke softly.': ['Softly Reb Shimon spoke.']
  },
  photos: [['/pics/core-c45-b5-ch5.webp', 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch'], ['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio']],
  hook: { label: 'How did he climb?', title: 'Which tells how?',
    pic: '/pics/core-c45-b5-ch5.webp', alt: 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch',
    pair: [{ text: 'Reb Shimon climbed.' }, { text: 'Reb Shimon climbed <b>slowly</b>.' }], point: 'slowly tells how he climbed. It is an adverb.',
    lines: ['Reb Shimon climbed.', 'Reb Shimon climbed slowly.'] },
  hookb: P(WA, S('Cody rang the bell loudly.'), ['loudly', 'rang', 'the bell'], 0, '<b>loudly</b> tells how he rang.', { pay: 'Yes!' }),
  warm: [
    P('Which word is an adjective?', S('The tall tower stood on the rock.'), ['tall', 'stood', 'rock'], 0, '<b>tall</b> tells what kind of tower.'),
    P('Which word fits?', S('Of all the nights, this was the ___. (bad)'), ['worst', 'worse', 'most bad'], 0, 'All the nights: <b>worst</b>.')
  ],
  teach: [
    { label: 'how', title: 'How did he do it?', text: 'Reb Shimon climbed the stairs slowly.',
      steps: [['The verb: <b>climbed</b>.', [2], 'hA'],
        ['How did he climb? <b>slowly</b>. An adverb.', [5], 'hB']],
      end: 'Many how-words end in -ly.' },
    { label: 'when', title: 'When?', text: 'The boat will come soon.',
      steps: [['The verb: <b>will come</b>.', [2, 3], 'hA'],
        ['When? <b>soon</b>. An adverb.', [4], 'hB']],
      end: 'When-words: now, soon, later, early.' },
    { label: 'where', title: 'Where?', text: 'The boys waited downstairs.',
      steps: [['The verb: <b>waited</b>.', [2], 'hA'],
        ['Where? <b>downstairs</b>. An adverb.', [3], 'hB']],
      end: 'An adverb tells how, when or where.' }
  ],
  we: [
    T('The waves crashed loudly.', ['loudly'], TA, 'How did they crash? <b>loudly</b>.', { hint: 'Ask: how did they crash?' }),
    P('What does it tell?', S('We will row home tomorrow. (tomorrow)'), ['when', 'how', 'where'], 0, '<b>tomorrow</b> tells when.', { hint: 'Does it tell how, when or where?' }),
    W('Who is right?', S('Reb Shimon spoke softly.'), ['Tzvi Hirsch', 'The adverb is <b>softly</b>.<br>It tells how he spoke.'], ['Yehuda', 'The adverb is <b>Reb Shimon</b>.<br>It tells who spoke.'], 0, '<b>softly</b> tells how he spoke.', { c: ['Avrumi', 'The adverb is <b>spoke</b>.<br>It is the action.'], hint: 'Ask: how did he speak?', pay: 'Tzvi Hirsch got it!' }),
    B('Nosson carefully lit the lamp.', BA, '<b>carefully</b> tells how he lit it.', ['careful', 'care'], { show: S('Nosson lit the lamp. (with care)'), hint: 'Which word ends in -ly?' })
  ],
  levels: ['Level 1: how', 'Level 2: when and where', 'Level 3: all three'],
  L1: [
    T('Cody quickly grabbed the rope.', ['quickly'], TA, 'How did he grab? <b>quickly</b>.'),
    P(WA, S('The boys sang happily at the meal.'), ['happily', 'sang', 'at the meal'], 0, '<b>happily</b> tells how they sang.'),
    B('Reb Shimon climbed the stairs slowly.', BA, '<b>slowly</b> tells how he climbed.', ['slow', 'slower'], { show: S('Reb Shimon climbed the stairs. (not fast)') }),
    F('Tap every adverb.', ['quietly', 'lamp', 'bravely', 'tall', 'softly', 'rope'], ['quietly', 'bravely', 'softly'], 'Each one tells how.')
  ],
  L2: [
    So('When or where?', ['when', 'where'], [['now', 0], ['here', 1], ['later', 0], ['there', 1], ['early', 0], ['away', 1]], 'When: now, later, early. Where: here, there, away.'),
    T('The boat will come soon.', ['soon'], TA, 'When will it come? <b>soon</b>.'),
    P(WA, S('The gulls flew away.'), ['away', 'flew', 'the gulls'], 0, '<b>away</b> tells where they flew.'),
    B('We will row home tomorrow.', BA, '<b>tomorrow</b> tells when.', ['tomorrows', 'day'], { show: S('We will row home. (the next day)') })
  ],
  L3: [
    So(AQ, ['how', 'when', 'where'], [['slowly', 0], ['soon', 1], ['downstairs', 2], ['loudly', 0], ['yesterday', 1], ['everywhere', 2]], 'How: slowly, loudly. When: soon, yesterday. Where: downstairs, everywhere.'),
    T('Cody looked everywhere for the key.', ['everywhere'], TA, 'Where did he look? <b>everywhere</b>.'),
    P('What does it tell?', S('The fog came early. (early)'), ['when', 'how', 'where'], 0, '<b>early</b> tells when.'),
    W('Who is right?', S('The kind keeper waved warmly.'), ['Tzvi Hirsch', 'The adverb is <b>warmly</b>.<br>It tells how he waved.'], ['Avrumi', 'The adverb is <b>kind</b>.<br>It tells about the keeper.'], 0, '<b>warmly</b> tells how he waved. <b>kind</b> tells about the keeper: an adjective.', { c: ['Yehuda', 'The adverb is <b>keeper</b>.<br>He did the waving.'] })
  ],
  big: { label: 'Finish the storm log', pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    lines: ['<b>The storm log, first try:</b>', 'The waves crashed. Reb Shimon spoke into the radio. The boat came back.'],
    steps: [
      B('The waves crashed loudly.', 'How? Add it. Build it.', '<b>loudly</b> tells how they crashed.', ['loud', 'louder'], { from: 'The waves crashed.', to: '*', show: S('The waves crashed. (with a big noise)'), pay: 'In the log!' }),
      B('Reb Shimon spoke calmly into the radio.', 'How? Add it. Build it.', '<b>calmly</b> tells how he spoke.', ['calm', 'calmer'], { from: 'Reb Shimon spoke into the radio.', to: '*', show: S('Reb Shimon spoke into the radio. (in a calm way)') }),
      B('The boat came back safely.', 'How? Add it. Build it.', '<b>safely</b> tells how it came.', ['safe', 'safer'], { from: 'The boat came back.', to: '*', show: S('The boat came back. (with no harm)') }),
      W('Who is right?', S('The boys ran upstairs.'), ['Avrumi', 'The adverb is <b>upstairs</b>.<br>It tells where they ran.'], ['Yehuda', 'The adverb is <b>boys</b>.<br>They did the running.'], 0, '<b>upstairs</b> tells where.', { c: ['Tzvi Hirsch', 'There is no adverb.<br>Only -ly words are adverbs.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>In "Cody rang the bell loudly," the adverb is bell.</b>',
    opts: ['loudly tells how he rang.', 'rang is the adverb.', 'Nothing is wrong. bell is the adverb.'], right: 0,
    why: 'Ask how he rang: <b>loudly</b>.', pay: 'You got it!',
    fix: T('Cody rang the bell loudly.', ['loudly'], TA, 'How did he ring? <b>loudly</b>.') },
  mixed: [
    P('Which word fits?', S('Of the two lamps, this one is ___. (good)'), ['better', 'best', 'more good'], 0, 'Two lamps: <b>better</b>.'),
    P('Which word fits?', S('Of all the waves, this one was the ___. (big)'), ['biggest', 'bigger', 'bigest'], 0, 'All. Double the g: <b>biggest</b>.'),
    P('Which is the main verb?', S('The boys were watching the sea.'), ['watching', 'were', 'the sea'], 0, 'The last verb: <b>watching</b>.'),
    P('Which word is an adjective?', S('Reb Shimon held a bright lamp.'), ['bright', 'held', 'a lamp'], 0, '<b>bright</b> tells what kind of lamp.')
  ],
  check: [
    T('Reb Shimon worked quietly.', ['quietly'], TA, 'How did he work? <b>quietly</b>.'),
    P(WA, S('The boat left early.'), ['early', 'left', 'the boat'], 0, '<b>early</b> tells when it left.'),
    B('Cody rang the bell loudly.', BA, '<b>loudly</b> tells how he rang.', ['loud', 'louder'], { show: S('Cody rang the bell. (with a big noise)') }),
    W('Who is right?', S('The boys waited there.'), ['Yehuda', 'The adverb is <b>there</b>.<br>It tells where they waited.'], ['Avrumi', 'There is no adverb.<br>Only -ly words are adverbs.'], 0, '<b>there</b> tells where.', { c: ['Tzvi Hirsch', 'The adverb is <b>waited</b>.<br>It is the action.'] }),
    So(AQ, ['how', 'when', 'where'], [['bravely', 0], ['now', 1], ['here', 2], ['later', 1]], 'How: bravely. When: now, later. Where: here.'),
    T('The gulls flew away.', ['away'], TA, 'Where did they fly? <b>away</b>.'),
    P('What does it tell?', S('Nosson lit the lamp carefully. (carefully)'), ['how', 'when', 'where'], 0, '<b>carefully</b> tells how.'),
    F('Tap every adverb.', ['soon', 'boat', 'there', 'dark', 'gently', 'wave'], ['soon', 'there', 'gently'], 'soon: when. there: where. gently: how.'),
    B('The boys waited downstairs.', BA, '<b>downstairs</b> tells where.', ['down', 'stairs'], { show: S('The boys waited. (on the floor below)') }),
    T('Yesterday the storm stopped.', ['Yesterday'], TA, 'When did it stop? <b>Yesterday</b>.'),
    P(WA, S('Cody bravely held the rope.'), ['bravely', 'held', 'the rope'], 0, '<b>bravely</b> tells how he held it.'),
    P('What does it tell?', S('We looked everywhere. (everywhere)'), ['where', 'how', 'when'], 0, '<b>everywhere</b> tells where.')
  ],
  done: { say: 'I can find adverbs!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'The storm log', home: 'Say how you walk to shul. Use an adverb.' }
});
