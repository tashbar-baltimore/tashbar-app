/* v2/app/grammar/g6-26.js: Grammar Level 6, Lesson 26: Conjunctions: coordinating and correlative (GRAM.L06.26). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Vayigash: Yehuda steps forward, Yosef and Binyamin weep, wagons and food for Yaakov;
   a snowy week in Teves). Story: Dov's Vayigash sheet.
   The rules taught, each checked against words that could break it:
   - A coordinating conjunction (and, but, or, so) joins words or whole sentences; pick it by meaning: and adds, but goes the other
     way, or gives a choice, so shows a result.
   - Correlative conjunctions come in pairs: both/and, either/or, neither/nor, not only/but also.
   - Breakers: and/but/so can each make English in many blanks, so every joining blank carries its meaning in brackets (one more
     thing / the other way / a choice / a result) and each word is right somewhere; for, nor alone and yet are not asked; verb
     agreement after either/or and neither/nor is kept out (both subjects are always singular names, or the verb is will + verb);
     every pair build lists its swapped order in alt; no part starts with a pronoun for a noun in the other part.
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere (MISTAKES 47). Who's right?: Binyamin right
   in Together, Yehuda in the check.
   Builds on: Level 6, Lesson 25 (pronouns after prepositions). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', JW = 'Which conjunction fits the meaning?', PR = 'Which word completes the pair?';
var TPH = 'Tap the prepositional phrase.', TPAIR = 'Tap the pair of conjunctions.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-26', code: 'GRAM.L06.26', per: 5, shufPicks: true,
  skill: 'I can join ideas with conjunctions.',
  builds: 'Level 6, Lesson 25: pronouns after prepositions',
  game: { game: 'switch-yard', skill: 'GRAM.L06.26' },
  alt: { 'Both Yosef and Binyamin cried.': ['Both Binyamin and Yosef cried.'], 'Either Dov or Ezra will read.': ['Either Ezra or Dov will read.'],
    'Neither Reuven nor Levi knew.': ['Neither Levi nor Reuven knew.'], 'The trip was long, but Yaakov was glad.': ['Yaakov was glad, but the trip was long.'],
    'Not only snow but also ice fell.': ['Not only ice but also snow fell.'], 'Neither Reuven nor Levi spoke.': ['Neither Levi nor Reuven spoke.'],
    'Both Yosef and Binyamin wept.': ['Both Binyamin and Yosef wept.'], 'The trip was long, but Yaakov went.': ['Yaakov went, but the trip was long.'],
    'Yosef sent food, and Pharaoh sent wagons.': ['Pharaoh sent wagons, and Yosef sent food.'], 'Either Akiva or Menachem will lead.': ['Either Menachem or Akiva will lead.'],
    'Either Akiva or Ezra will sweep.': ['Either Ezra or Akiva will sweep.'], 'Both Abba and Zeidy came.': ['Both Zeidy and Abba came.'] },
  photos: [['/pics/lang-mech-newsletter-desk.webp', 'A boy with glasses marks a printed sheet with a red pen'], ['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses while a father shovels']],
  hook: { label: 'Or or nor', title: 'Or or <em>nor</em>?',
    pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy with glasses marks a printed sheet with a red pen',
    pair: [{ text: 'Neither Reuven <b>or</b> Levi spoke.' }, { text: 'Neither Reuven <b>nor</b> Levi spoke.' }],
    point: 'Neither always takes its partner: <b>nor</b>.',
    lines: ['Neither Reuven or Levi spoke.', 'Neither Reuven nor Levi spoke.'] },
  hookb: P(PR, S('Both Yosef ___ Binyamin cried.'), ['and', 'or', 'nor'], 0, 'Both goes with <b>and</b>.', { pay: 'And!' }),
  warm: [
    P(FIT, '<b>The rebbe sat between Ezra and ___.</b>', ['me', 'I', 'he'], 0, 'Between is a preposition: <b>me</b>.'),
    T('Yosef sent food to them.', ['to', 'them'], TPH, '<b>To them</b>: them is the object.')
  ],
  teach: [
    { label: 'joining words', title: 'A <em>conjunction</em> joins', text: 'Yehuda spoke, and Yosef listened.',
      steps: [['<b>And</b> is a conjunction. It joins.', [3], 'hD'], ['Each side is whole: <b>Yehuda spoke</b>, <b>Yosef listened</b>.', [0, 1, 4, 5], 'hA']],
      end: 'And, but, or and so join words or sentences.' },
    { label: 'pick by meaning', title: 'Pick it by <em>meaning</em>', text: 'Yosef could not hold back, so he cried.',
      steps: [['<b>So</b> shows a result.', [6], 'hD'], ['The result: <b>he cried</b>.', [7, 8], 'hB']],
      end: 'And adds. But goes the other way. Or is a choice. So is a result.' },
    { label: 'pairs', title: 'Some come in <em>pairs</em>', vs: 'Neither Reuven or Shimon spoke.', text: 'Neither Reuven nor Shimon spoke.',
      steps: [['<b>Neither</b> comes first.', [0], 'hA'], ['Its partner is always <b>nor</b>.', [2], 'hB']],
      end: 'Both and. Either or. Neither nor. Not only, but also.' }
  ],
  we: [
    P(JW, S('The brothers were afraid, ___ Yosef spoke kindly. (the other way)'), ['but', 'and', 'so'], 0, 'Afraid, and still he was kind: <b>but</b>.', { hint: 'Does it go the other way?' }),
    T('Both Yehuda and Binyamin stood before Yosef.', ['Both', 'and'], TPAIR, '<b>Both ... and</b>: a pair.', { hint: 'Find both. Find its partner.' }),
    P(PR, S('Either Dov ___ Ezra will read the sheet.'), ['or', 'nor', 'and'], 0, 'Either goes with <b>or</b>.', { hint: 'What is the partner of either?' }),
    W('Who is right?', '<b>Neither Reuven ___ Levi knew it was Yosef.</b> Which fits?', ['Binyamin', 'Nor. Neither goes with nor.'], ['Avrumi', 'Or. Or sounds fine to me.'], 0, 'Neither takes its partner: <b>nor</b>.', { c: ['Yehuda', 'And. There are two brothers.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: and, but, or, so', 'Level 2: pairs', 'Level 3: build with them'],
  L1: [
    P(JW, S('Yaakov was old, ___ he went to Egypt. (the other way)'), ['but', 'so', 'or'], 0, 'Old, and still he went: <b>but</b>.'),
    P(JW, S('The famine was hard, ___ the brothers went for food. (a result)'), ['so', 'but', 'or'], 0, 'The famine made them go: <b>so</b>.'),
    P(JW, S('Will you shovel the walk, ___ will you salt the steps? (a choice)'), ['or', 'so', 'but'], 0, 'One or the other: <b>or</b>.'),
    T('Yosef hugged Binyamin and cried.', ['and'], 'Tap the conjunction.', '<b>And</b> joins hugged and cried.'),
    P(JW, S('Yosef sent wagons, ___ he sent food for the trip. (one more thing)'), ['and', 'but', 'or'], 0, 'One more thing: <b>and</b>.'),
    F('Tap every conjunction.', ['and', 'but', 'with', 'so', 'under'], ['and', 'but', 'so'], 'They join: <b>and, but, so</b>. With and under are prepositions.'),
    P(JW, S('It snowed all night, ___ school opened late. (a result)'), ['so', 'or', 'but'], 0, 'The snow made it late: <b>so</b>.')
  ],
  L2: [
    P(PR, S('___ Yosef and Binyamin cried.'), ['Both', 'Either', 'Neither'], 0, 'And goes with <b>both</b>.'),
    P(PR, S('Either Akiva ___ Menachem will lead the minyan.'), ['or', 'nor', 'and'], 0, 'Either goes with <b>or</b>.'),
    P(PR, S('Neither the snow ___ the cold stopped us.'), ['nor', 'or', 'and'], 0, 'Neither goes with <b>nor</b>.'),
    P(PR, S('Yosef forgave not only Reuven ___ also the others.'), ['but', 'and', 'or'], 0, 'Not only goes with <b>but also</b>.'),
    T('Either Dov or Ezra will read the sheet.', ['Either', 'or'], TPAIR, '<b>Either ... or</b>.'),
    P(PR, S('Both the boys ___ their rebbe went sledding.'), ['and', 'or', 'nor'], 0, 'Both goes with <b>and</b>.'),
    P(PR, S('___ Reuven nor Shimon knew it was Yosef.'), ['Neither', 'Either', 'Both'], 0, 'Nor goes with <b>neither</b>.')
  ],
  L3: [
    B('Both Yosef and Binyamin cried.', 'Use both ... and. Build it.', '<b>Both</b> Yosef <b>and</b> Binyamin.', ['or'], { show: S('Yosef cried. Binyamin cried.') }),
    B('Either Dov or Ezra will read.', 'Use either ... or. Build it.', '<b>Either</b> Dov <b>or</b> Ezra.', ['nor'], { show: S('Dov will read. Or Ezra will read.') }),
    B('Neither Reuven nor Levi knew.', 'Use neither ... nor. Build it.', '<b>Neither</b> Reuven <b>nor</b> Levi.', ['or'], { show: S('Reuven did not know. Levi did not know.') }),
    B('The road was icy, so we walked slowly.', 'Join them with so. Build it.', 'The ice is the reason: <b>, so</b>.', ['but'], { show: S('The road was icy. We walked slowly.') }),
    B('The trip was long, but Yaakov was glad.', 'Join them with but. Build it.', 'Long, and still glad: <b>, but</b>.', ['so'], { show: S('The trip was long. Yaakov was glad.') }),
    B('Not only snow but also ice fell.', 'Use not only ... but also. Build it.', '<b>Not only</b> snow <b>but also</b> ice.', ['and'], { show: S('Snow fell. Ice fell too.') })
  ],
  big: { label: 'Fix Dov\'s Vayigash sheet', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy with glasses marks a printed sheet with a red pen',
    lines: ['<b>Dov\'s Vayigash sheet:</b>', 'Neither Reuven or Levi spoke. Both Yosef or Binyamin wept. The trip was long, so Yaakov went. Yosef sent food, or Pharaoh sent wagons.'],
    steps: [
      B('Neither Reuven nor Levi spoke.', 'Fix the pair. Build it.', 'Neither goes with <b>nor</b>.', ['or'], { from: 'Neither Reuven or Levi spoke.', to: 'Neither Reuven nor Levi spoke.' }),
      B('Both Yosef and Binyamin wept.', 'Fix the pair. Build it.', 'Both goes with <b>and</b>.', ['or'], { from: 'Both Yosef or Binyamin wept.', to: 'Both Yosef and Binyamin wept.' }),
      B('The trip was long, but Yaakov went.', 'Fix the meaning. Build it.', 'Long, and still he went: <b>but</b>.', ['so'], { from: 'The trip was long, so Yaakov went.', to: 'The trip was long, but Yaakov went.' }),
      B('Yosef sent food, and Pharaoh sent wagons.', 'Fix the meaning. Build it.', 'Both happened, not a choice: <b>and</b>.', ['or'], { from: 'Yosef sent food, or Pharaoh sent wagons.', to: 'Yosef sent food, and Pharaoh sent wagons.' }),
      P('Which word joins two sentences in the sheet?', '', ['but', 'Levi', 'trip'], 0, '<b>But</b> joins the trip was long and Yaakov went.')
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Either Akiva nor Menachem will lead.</b>',
    opts: ['Either goes with or, not nor.', 'Akiva needs a comma after it.', 'Nothing is wrong with it.'], right: 0,
    why: 'Either takes or: <b>Either Akiva or Menachem will lead.</b>', pay: 'Or!',
    fix: B('Either Akiva or Menachem will lead.', 'Fix it. Build it.', 'Either goes with <b>or</b>.', ['nor']) },
  mixed: [
    P(FIT, '<b>Dov and ___ shoveled the walk.</b>', ['I', 'me', 'him'], 0, 'Not after a preposition. Cover Dov: <b>I</b> shoveled.'),
    P(FIT, '<b>The brothers didn\'t say ___.</b>', ['anything', 'nothing', 'none'], 0, 'Didn\'t is the no: <b>anything</b>.'),
    P(PR, S('Neither the cold ___ the wind kept us inside.'), ['nor', 'or', 'and'], 0, 'Neither goes with <b>nor</b>.'),
    T('Yehuda spoke well.', ['well'], 'Tap the adverb.', '<b>Well</b> tells how he spoke.')
  ],
  check: [
    P(JW, S('The brothers were hungry, ___ they went to Egypt. (a result)'), ['so', 'but', 'or'], 0, 'Hunger made them go: <b>so</b>.'),
    P(PR, S('Both Yehuda ___ Binyamin stood before Yosef.'), ['and', 'or', 'nor'], 0, 'Both goes with <b>and</b>.'),
    T('Neither Reuven nor Levi spoke.', ['Neither', 'nor'], TPAIR, '<b>Neither ... nor</b>.'),
    P(JW, S('The snow was deep, ___ we walked to shul. (the other way)'), ['but', 'so', 'or'], 0, 'Deep snow, and still we went: <b>but</b>.'),
    B('Either Akiva or Ezra will sweep.', 'Use either ... or. Build it.', '<b>Either</b> Akiva <b>or</b> Ezra.', ['nor'], { show: S('Akiva will sweep. Or Ezra will sweep.') }),
    P(PR, S('Yosef forgave not only Yehuda ___ also Shimon.'), ['but', 'and', 'or'], 0, 'Not only goes with <b>but also</b>.'),
    W('Who is right?', '<b>The roads were icy, ___ the bus came late.</b> Which fits?', ['Yehuda', 'So. The ice made the bus late.'], ['Avrumi', 'But. It goes the other way.'], 0, 'The ice made it late: a result, <b>so</b>.', { c: ['Binyamin', 'Or. It is a choice.'] }),
    P(JW, S('Do you want cocoa, ___ do you want tea? (a choice)'), ['or', 'and', 'so'], 0, 'One or the other: <b>or</b>.'),
    F('Tap every conjunction.', ['nor', 'under', 'or', 'into'], ['nor', 'or'], 'They join: <b>nor, or</b>. Under and into are prepositions.'),
    P(PR, S('___ the boys or their fathers will shovel.'), ['Either', 'Neither', 'Both'], 0, 'Or goes with <b>either</b>.'),
    B('Both Abba and Zeidy came.', 'Use both ... and. Build it.', '<b>Both</b> Abba <b>and</b> Zeidy.', ['or'], { show: S('Abba came. Zeidy came.') }),
    P(JW, S('Yosef cried, ___ his brothers cried too. (one more thing)'), ['and', 'so', 'but'], 0, 'One more thing: <b>and</b>.')
  ],
  done: { say: 'I can join ideas with conjunctions!', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    made: 'Dov\'s Vayigash sheet, fixed', home: 'Tell what Yosef and Binyamin did. Use both ... and.' }
});
