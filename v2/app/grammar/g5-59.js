/* v2/app/grammar/g5-59.js: Grammar Level 5, Lesson 59: Adverbs that tell how much (GRAM.L05.48). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-58 (adverbs tell about a verb): very, too, so, quite, almost, really tell how much about an adjective or another adverb.
   The rules taught (each checked against words that could break them):
   - A how-much word sits right before the word it tells about: very cold (an adjective), very slowly (an adverb).
   - How-much words taught: very, too, so, quite, almost, really.
   - Find the word it tells about: the next word.
   Break cases kept out: real as an adverb (real good); only and just; too meaning also (me too).
   Two-right test: each tap sentence has one how-much word and one word it tells about. tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Binyamin in the check.
   Builds on: g5-58: adverbs. Engine: gr-unit.js.
   Story: Book B2, Ridge Trail: the boys tell how bad the night was. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TH = 'Tap the how-much word.', TB = 'Tap the how-much word and its word.', WT = 'Which word does it tell about?', BH = 'Add the how-much word. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-59', code: 'GRAM.L05.48', shufPicks: true,
  skill: 'I can find adverbs that tell how much.',
  builds: 'g5-58: adverbs',
  game: { game: 'switch-yard', skill: 'GRAM.L05.48' },
  photos: [['/pics/core-c45-b2-ch3.webp', 'Two boys crouch on their packs in the rain, lightning far off'], ['/pics/core-c45-b2-ch5.webp', 'Night under the ledge, the Big Dipper, a far light']],
  hook: { label: 'How cold?', title: 'Which tells more?',
    pic: '/pics/core-c45-b2-ch5.webp', alt: 'Night under the ledge, the Big Dipper, a far light',
    pair: [{ text: 'The night was cold.' }, { text: 'The night was <b>very</b> cold.' }], point: 'very tells how cold. very is an adverb.',
    lines: ['The night was cold.', 'The night was very cold.'] },
  hookb: P(WT, S('The night was very cold.'), ['cold', 'night', 'was'], 0, '<b>very</b> tells how <b>cold</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which word is the adverb?', S('Scout ran quickly up the slope.'), ['quickly', 'ran', 'the slope'], 0, '<b>quickly</b> tells how he ran.'),
    P('Which word fits?', S('Of all the nights, this was the ___. (cold)'), ['coldest', 'colder', 'most cold'], 0, 'All the nights: <b>coldest</b>.')
  ],
  teach: [
    { label: 'how much', title: 'How cold?', text: 'The rain was very cold.',
      steps: [['<b>cold</b> tells about the rain.', [4], 'hA'],
        ['<b>very</b> tells how cold.', [3], 'hB']],
      end: 'very, too, so, quite, almost, really.' },
    { label: 'how fast', title: 'How slowly?', text: 'We walked too slowly.',
      steps: [['<b>slowly</b> tells how we walked.', [3], 'hA'],
        ['<b>too</b> tells how slowly.', [2], 'hB']],
      end: 'It tells about the next word.' }
  ],
  we: [
    T('The slope was quite steep.', ['quite'], TH, '<b>quite</b> tells how steep.', { hint: 'Which word tells how steep?' }),
    P(WT, S('Tzvi Hirsch slid so fast.'), ['fast', 'slid', 'Tzvi Hirsch'], 0, '<b>so</b> tells how <b>fast</b>.', { hint: 'Look at the next word.' }),
    W('Who is right?', S('The boys were almost asleep.'), ['Avrumi', '<b>almost</b> tells about <b>asleep</b>.<br>It tells how much.'], ['Yehuda', '<b>almost</b> tells about <b>boys</b>.<br>The boys are almost.'], 0, '<b>almost</b> tells how much asleep.', { c: ['Binyamin', '<b>almost</b> tells about <b>were</b>.<br>It sits near the verb.'], hint: 'Look at the next word.', pay: 'Avrumi got it!' }),
    B('The ledge was really dry.', BH, '<b>really</b> tells how dry.', ['real', 'dried'], { show: S('The ledge was dry. (really)'), hint: 'It goes before dry.' })
  ],
  levels: ['Level 1: find it', 'Level 2: its word', 'Level 3: both'],
  L1: [
    T('The wind was too strong.', ['too'], TH, '<b>too</b> tells how strong.'),
    F('Tap every how-much word.', ['very', 'cap', 'almost', 'wet', 'quite', 'trail'], ['very', 'almost', 'quite'], 'very, almost, quite tell how much.'),
    B('The cap was so wet.', BH, '<b>so</b> tells how wet.', ['sew', 'wetter'], { show: S('The cap was wet. (so)') }),
    T('Avrumi was very tired.', ['very'], TH, '<b>very</b> tells how tired.')
  ],
  L2: [
    P(WT, S('The night was quite long.'), ['long', 'night', 'was'], 0, '<b>quite</b> tells how <b>long</b>.'),
    T('Scout ran very quickly.', ['very', 'quickly'], TB, '<b>very</b> tells how <b>quickly</b>.'),
    So('What does it tell about?', ['a describing word', 'a how-word'], [['very cold', 0], ['very slowly', 1], ['so wet', 0], ['too quickly', 1]], 'cold, wet: describing words. slowly, quickly: how-words.'),
    T('The ranger came really soon.', ['really', 'soon'], TB, '<b>really</b> tells how <b>soon</b>.')
  ],
  L3: [
    B('We waited too long.', BH, '<b>too</b> tells how long.', ['two', 'to'], { show: S('We waited long. (too)') }),
    T('The stones were almost white.', ['almost', 'white'], TB, '<b>almost</b> tells how <b>white</b>.'),
    P(WT, S('Tzvi Hirsch spoke so softly.'), ['softly', 'spoke', 'Tzvi Hirsch'], 0, '<b>so</b> tells how <b>softly</b>.'),
    W('Who is right?', S('The trail was very muddy.'), ['Avrumi', 'The how-much word is <b>very</b>.<br>It tells how muddy.'], ['Binyamin', 'The how-much word is <b>muddy</b>.<br>It tells about the trail.'], 0, '<b>very</b> tells how muddy.', { c: ['Yehuda', 'There is none.<br>Only -ly words are adverbs.'] })
  ],
  big: { label: 'Tell how bad the night was', pic: '/pics/core-c45-b2-ch3.webp', alt: 'Two boys crouch on their packs in the rain, lightning far off',
    lines: ['<b>Tzvi Hirsch\'s note, first try:</b>', 'The rain was cold. The lightning came close. We were tired.'],
    steps: [
      B('The rain was very cold.', 'How cold? Add it. Build it.', '<b>very</b> tells how cold.', ['vary', 'colder'], { from: 'The rain was cold.', to: '*', show: S('The rain was cold. (very)'), pay: 'In the note!' }),
      B('The lightning came too close.', 'How close? Add it. Build it.', '<b>too</b> tells how close.', ['two', 'closer'], { from: 'The lightning came close.', to: '*', show: S('The lightning came close. (too)') }),
      B('We were so tired.', 'How tired? Add it. Build it.', '<b>so</b> tells how tired.', ['sew', 'tire'], { from: 'We were tired.', to: '*', show: S('We were tired. (so)') }),
      W('Who is right?', S('The ranger walked quite slowly.'), ['Yehuda', '<b>quite</b> tells about <b>slowly</b>.<br>It tells how slowly.'], ['Avrumi', '<b>quite</b> tells about <b>ranger</b>.<br>He is quite.'], 0, '<b>quite</b> tells how <b>slowly</b>.', { c: ['Binyamin', '<b>quite</b> tells about <b>walked</b>.<br>It is the verb.'] })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: 'Dovid wrote: <b>In "The slope was very steep," very tells about slope.</b>',
    opts: ['very tells how steep.', 'very tells about was.', 'Nothing is wrong with what he wrote.'], right: 0,
    why: '<b>very</b> tells about the next word: <b>steep</b>.', pay: 'You got it!',
    fix: T('The slope was very steep.', ['very', 'steep'], TB, '<b>very</b> tells how <b>steep</b>.') },
  mixed: [
    P('Which word is the adverb?', S('The drone flew overhead.'), ['overhead', 'flew', 'the drone'], 0, '<b>overhead</b> tells where it flew.'),
    P('Which word fits?', S('This trail is ___ than that one. (bad)'), ['worse', 'worst', 'more bad'], 0, 'Two trails: <b>worse</b>.'),
    P('Which words fit?', S('Of the two boys, Avrumi was ___. (careful)'), ['more careful', 'most careful', 'carefuller'], 0, 'Two. Long word: <b>more careful</b>.'),
    P('Which verb fits?', S('Scout and the ranger ___ near.'), ['were', 'was', 'is'], 0, 'Two subjects joined by and: <b>were</b>.')
  ],
  check: [
    T('The water was too deep.', ['too'], TH, '<b>too</b> tells how deep.'),
    P(WT, S('Scout barked really loudly.'), ['loudly', 'barked', 'Scout'], 0, '<b>really</b> tells how <b>loudly</b>.'),
    B('The poncho was quite big.', BH, '<b>quite</b> tells how big.', ['quiet', 'bigger'], { show: S('The poncho was big. (quite)') }),
    W('Who is right?', S('We were almost home.'), ['Binyamin', '<b>almost</b> tells how much.<br>We were almost home.'], ['Yehuda', '<b>almost</b> is the verb.<br>It tells what we did.'], 0, '<b>almost</b> tells how much.', { c: ['Avrumi', 'There is no how-much word.<br>Only -ly words count.'] }),
    T('The rocks were very slippery.', ['very', 'slippery'], TB, '<b>very</b> tells how <b>slippery</b>.'),
    F('Tap every how-much word.', ['so', 'rock', 'too', 'wet', 'really', 'slid'], ['so', 'too', 'really'], 'so, too, really tell how much.'),
    So('What does it tell about?', ['a describing word', 'a how-word'], [['quite dark', 0], ['quite quickly', 1], ['too steep', 0], ['so softly', 1]], 'dark, steep: describing words. quickly, softly: how-words.'),
    B('Tzvi Hirsch was very glad.', BH, '<b>very</b> tells how glad.', ['vary', 'gladly'], { show: S('Tzvi Hirsch was glad. (very)') }),
    P(WT, S('The drone came so close.'), ['close', 'came', 'the drone'], 0, '<b>so</b> tells how <b>close</b>.'),
    T('The fire burned too slowly.', ['too', 'slowly'], TB, '<b>too</b> tells how <b>slowly</b>.'),
    T('The cap was almost dry.', ['almost'], TH, '<b>almost</b> tells how dry.'),
    P(WT, S('The ranger was really kind.'), ['kind', 'ranger', 'was'], 0, '<b>really</b> tells how <b>kind</b>.')
  ],
  done: { say: 'I can find adverbs that tell how much!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'Tzvi Hirsch\'s note', home: 'Say how hungry you are. Use very or so.' }
});
