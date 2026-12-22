/* v2/app/grammar/g4-6.js: Grammar Level 4, Lesson 6: Run-on sentences and how to fix them (GRAM.L04.06). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against sentences that could break them):
   - A run-on runs two sentences together with nothing between them (The wind howled the boat rocked.).
   - A comma alone cannot join two sentences: that is a run-on too (The wind howled, the boat rocked.).
   - Fix it two ways: a period and a capital, or a comma and a joining word (and, but, or) from Lesson 4.
   - NOT run-ons: one subject with two verbs (The boat rocked and creaked.), a long sentence with one subject and
     predicate (Nosson looked out ... far away.), and a joined sentence with its comma and joining word.
   Yes/No items are half Yes, half No and include the long one-sentence case, so "long" never means "run-on".
   Every "fix it your way" build accepts both fixes (alt). Builds on: Level 4, Lesson 4: compound sentences.
   Engine: gr-unit.js. Story: Book B5, the night in the lighthouse (Reb Shimon Gold, Tzvi Hirsch and the crew). */
var B = GR.build, P = GR.pick, W = GR.who, F = GR.find, So = GR.sort, T = GR.tap;
var RS = ['A run-on', 'Written right'];
var YN = ['Yes', 'No'];
var RO = 'Run-on, fragment, or written right?';
var FIX = 'Which one fixes the run-on?';
var JW = 'Which joining word fits best?';
var PER = 'Fix it with a period and capital.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var YNP = function (show, right, why) { return P(RO, '<b>' + show + '</b>', ['A run-on', 'A fragment', 'Written right'], right === 'f' ? 1 : right ? 2 : 0, why, { keep: true }); };
GRU({
  id: 'gr-g4-6', shufPicks: true, code: 'GRAM.L04.06',
  skill: 'I can find a run-on sentence and fix it.',
  builds: 'Level 4, Lesson 4: compound sentences',
  game: { game: 'switch-yard', skill: 'GRAM.L04.06' },
  alt: {
    'We can row back, or we can wait here.': ['We can wait here, or we can row back.'],
    'The bell rang. It was loud.': ['The bell rang, and it was loud.'],
    'Dovid found a flashlight. We cheered.': ['Dovid found a flashlight, and we cheered.'],
    'The storm ended. We went to sleep.': ['The storm ended, and we went to sleep.'],
    'The fog lifted, and we saw the shore.': ['The fog lifted. We saw the shore.'],
    'The sun came up. We sailed home.': ['The sun came up, and we sailed home.']
  },
  photos: [['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch8.webp', 'Reb Shimon tells his story; the old logbook on the table'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'Storm on the bay', title: 'Too much in <em>one</em> breath',
    pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    pair: [{ text: '<b>The waves crashed the boat rocked we held on.</b>' }, { text: 'The waves crashed. The boat rocked. We held on.' }], point: 'A run-on has no stops. Today: fix run-on sentences.',
    lines: ['<b>The waves crashed the boat rocked we held on.</b>', 'No stops! It all runs together.', 'Today: fix <b>run-on sentences</b>.'] },
  hookb: P('How many sentences are run together?', '<b>The waves crashed the boat rocked we held on.</b>', ['two', 'three', 'four'], 1, 'Three: <b>The waves crashed. The boat rocked. We held on.</b>', { pay: 'Three! You split them.', keep: true }),
  warm: [
    P('Which joining word fits?', '<b>The lamp was bright, ___ the fog was thick.</b>', ['or', 'but', 'so'], 1, 'Bright, yet the fog was thick: something different. Use <b>but</b>.'),
    P('Where does the comma go?', '', ['Tzvi Hirsch rowed and, Dovid steered.', 'Tzvi Hirsch rowed, and Dovid steered.', 'Tzvi Hirsch, rowed and Dovid steered.'], 1, 'Two sentences: the comma goes right before <b>and</b>.')
  ],
  teach: [
    { label: 'what a run-on is', title: 'A <em>run-on</em> runs two sentences together.', text: 'The wind howled the boat rocked.',
      steps: [['<b>The wind howled</b> is a sentence.', [0, 1, 2], 'hA'], ['<b>The boat rocked</b> is a sentence too.', [3, 4, 5], 'hB'], ['Nothing stops between them. That is a <b>run-on</b>.', []]],
      end: 'Two sentences with no stop between them: a run-on.' },
    { label: 'a comma is not enough', title: 'A comma <em>alone</em> cannot join them.', text: 'The wind howled, the boat rocked.',
      steps: [['Two sentences again.', [0, 1, 2, 4, 5, 6], 'hA'], ['Only a comma between them. Still a <b>run-on</b>!', [3], 'hD'], ['A comma needs a joining word too: <b>, and</b>.', []]],
      end: 'A comma alone is not enough. Add a joining word too.' },
    { label: 'two ways to fix it', title: 'Fix it <em>two</em> ways.', text: 'The wind howled, and the boat rocked.', vs: 'The wind howled. The boat rocked.',
      steps: [['Way 1 (sentence 1): a period, then a capital letter.', []], ['Way 2 (sentence 2): a comma, then a joining word.', [3, 4], 'hD'], ['Both are right. Pick the one that sounds best.', []]],
      end: 'A period and a capital, or a comma and a joining word.' }
  ],
  we: [
    YNP('The fog rolled in we could not see the shore.', 0, 'Two sentences: <b>The fog rolled in</b> and <b>we could not see the shore</b>. Nothing stops between them.'),
    F('Tap every run-on.', ['The lamp went out, we lit a candle.', 'The lamp flickered and went out.', 'Reb Shimon climbed up he fixed the lamp.', 'We waited by the window.'], ['The lamp went out, we lit a candle.', 'Reb Shimon climbed up he fixed the lamp.'], 'Run-ons: <b>The lamp went out, we lit a candle</b> (a comma alone) and <b>Reb Shimon climbed up he fixed the lamp</b>. The other two have one subject each.', { hint: 'Look for two subjects.' }),
    B('The lamp went out. We lit a candle.', PER, 'A period ends the first sentence. <b>We</b> starts the next one with a capital.', [',', 'we'], { show: S('The lamp went out, we lit a candle.'), hint: 'Which word starts the second sentence?' }),
    W('Who fixed it right?', '<b>The bell rang it was loud.</b>', ['Avrumi', 'The bell rang, it was loud.'], ['Binyamin', 'The bell rang, and it was loud.'], 1, 'A comma alone cannot join two sentences. Binyamin added <b>and</b>.', { c: ['Dovid', 'The bell rang it, was loud.'], hint: 'Is a comma alone enough?', pay: 'Binyamin fixed it!' })
  ],
  levels: ['Level 1: run-on or not?', 'Level 2: pick the fix', 'Level 3: fix it yourself'],
  L1: [
    YNP('The boat rocked and creaked.', 1, 'One subject, <b>the boat</b>, with two verbs. It is one sentence.'),
    YNP('The waves were high we stayed below.', 0, 'Two sentences: <b>The waves were high</b> and <b>we stayed below</b>, with nothing between them.'),
    YNP('Tzvi Hirsch held the rope, Dovid tied it.', 0, 'Two sentences with only a comma between them. A comma alone is not enough.'),
    YNP('The fog was thick, but the light was bright.', 1, 'Two sentences, joined the right way: a comma and <b>but</b>.'),
    YNP('Nosson looked out the window and saw a green light far away.', 1, 'Long, but one subject, <b>Nosson</b>. Long is not the same as run-on.'),
    YNP('Because the fog was thick.', 'f', 'It starts with <b>because</b> and does not finish the thought. What happened? It is a fragment.'),
    So('Sort: run-on or written right?', RS, [['The lamp was bright we saw the rocks.', 0], ['The lamp was bright, and we saw the rocks.', 1], ['Dovid climbed the stairs, he was tired.', 0], ['Dovid climbed the long stairs to the top.', 1]], 'Run-ons: <b>The lamp was bright we saw</b> (no stop) and <b>Dovid climbed the stairs, he was tired</b> (a comma alone). The other two are written right.', { hint: 'Two sentences? Is there a period, or a comma and a joining word?' }),
    So('Sort: run-on or written right?', RS, [['The wind was cold, we went inside.', 0], ['The wind was cold. We went inside.', 1], ['Nosson held the map and looked at the bay.', 1], ['Nosson held the map he looked at the bay.', 0]], 'Run-ons: <b>The wind was cold, we went inside</b> (a comma alone) and <b>Nosson held the map he looked</b> (no stop). <b>Nosson held the map and looked</b> is one sentence: one subject, two verbs.', { hint: 'Find the subjects. Two of them? Then look for the stop.' }),
    So('Sort: run-on or written right?', RS, [['The gulls flew low the storm was near.', 0], ['The gulls flew low, so we knew the storm was near.', 1], ['Reb Shimon told us a long story about his first night at the lighthouse.', 1], ['Reb Shimon smiled, we sat down.', 0]], 'Run-ons: <b>The gulls flew low the storm was near</b> and <b>Reb Shimon smiled, we sat down</b>. The long story sentence has one subject. Long is not a run-on.', { hint: 'Long is not the same as run-on. Look for two sentences with no right stop.' })
  ],
  L2: [
    P(FIX, '<b>The rain stopped the stars came out.</b>', ['The rain stopped, the stars came out.', 'The rain stopped. The stars came out.', 'The rain. Stopped the stars came out.'], 1, 'A period after <b>stopped</b>, and a capital on <b>The</b>.'),
    P(FIX, '<b>The boat was small it was strong.</b>', ['The boat was small, but it was strong.', 'The boat was small, it was strong.', 'The boat was small but, it was strong.'], 0, 'A comma, then <b>but</b>: small, yet strong.'),
    P(FIX, '<b>Captain Turner called we answered.</b>', ['Captain Turner called. we answered.', 'Captain Turner called. We answered.', 'Captain Turner called, we answered.'], 1, 'A period, and the next sentence starts with a capital: <b>We</b>.'),
    P(JW, '<b>We can stay up ___ we can go to bed.</b>', ['but', 'or', 'because'], 1, 'A choice: stay up, or go to bed. Use <b>, or</b>.'),
    P(JW, '<b>The light was far away ___ Dovid saw it.</b>', ['but', 'or', 'so'], 0, 'Far away, yet he saw it: something surprising. Use <b>, but</b>.'),
    W('Who fixed it right?', '<b>Binyamin rang the bell the boat turned.</b>', ['Avrumi', 'Binyamin rang the bell, the boat turned.'], ['Dovid', 'Binyamin rang the bell. The boat turned.'], 1, 'A comma alone is not enough. Dovid used a period and a capital.', { c: ['Yehuda', 'Binyamin rang. The bell the boat turned.'] }),
    T('Our boat rocked we held the rail it was a long night.', ['we', 'it'], 'Three sentences run together. Tap the 2 words that start a new sentence.', 'Our boat rocked. <b>We</b> held the rail. <b>It</b> was a long night. Each needs a period before it and a capital.', { mark: 'find', hint: 'Find who did something. A new subject starts a new sentence.' }),
    T('The fog was thick we stayed close a bell rang twice.', ['we', 'a'], 'Three sentences run together. Tap the 2 words that start a new sentence.', 'The fog was thick. <b>We</b> stayed close. <b>A</b> bell rang twice. Each needs a period before it and a capital.', { mark: 'find', hint: 'Find each new subject: who or what did something?' }),
    F('Tap every right fix of this run-on: <b>The tide rose the boat floated.</b>', ['The tide rose. The boat floated.', 'The tide rose, and the boat floated.', 'The tide rose, the boat floated.', 'The tide rose. the boat floated.'], ['The tide rose. The boat floated.', 'The tide rose, and the boat floated.'], 'Two right ways: a period and a capital, or a comma and <b>and</b>. A comma alone is still a run-on, and a new sentence needs a capital.', { hint: 'There are two ways to fix it. Look for both.' })
  ],
  L3: [
    B('The waves were high. We stayed below.', PER, 'A period after <b>high</b>. <b>We</b> starts the next sentence.', ['we'], { show: S('The waves were high we stayed below.') }),
    B('It was late. We went to sleep.', PER, 'A period after <b>late</b>. <b>We</b> starts the next sentence.', ['we'], { show: S('It was late we went to sleep.') }),
    B('The fog was thick, but the light was bright.', 'Fix it using <b>, but</b>', 'Thick fog, yet a bright light: a comma, then <b>but</b>.', [], { show: S('The fog was thick the light was bright.') }),
    B('Tzvi Hirsch held the rope, and Dovid tied it.', 'Fix it using <b>, and</b>', 'Two sentences: a comma, then <b>and</b>.', [], { show: S('Tzvi Hirsch held the rope Dovid tied it.') }),
    B('We can row back, or we can wait here.', 'Fix it using <b>, or</b>', 'Two choices: a comma, then <b>or</b>.', [], { show: S('We can row back we can wait here.') }),
    B('The bell rang. It was loud.', 'Fix it your way.', 'A period and a capital, or a comma and <b>and</b>. Both are right.', ['it', ',', 'and'], { show: S('The bell rang it was loud.') })
  ],
  big: { label: 'Fix the storm log', pic: '/pics/core-c45-b5-ch8.webp', alt: 'Reb Shimon tells his story; the old logbook on the table',
    lines: ['<b>The boys\' storm log:</b>', 'The waves were huge our boat shook. Reb Shimon lit the lamp. The lamp went out, we were scared. The boat rocked and creaked. Dovid found a flashlight we cheered.'],
    steps: [
      F('Tap the 3 run-ons.', ['The waves were huge our boat shook.', 'Reb Shimon lit the lamp.', 'The lamp went out, we were scared.', 'The boat rocked and creaked.', 'Dovid found a flashlight we cheered.'], ['The waves were huge our boat shook.', 'The lamp went out, we were scared.', 'Dovid found a flashlight we cheered.'], 'Each run-on has two subjects with no right stop between them. <b>The boat rocked and creaked</b> has one subject.', { pay: 'You found all three!' }),
      B('The waves were huge. Our boat shook.', PER, 'A period after <b>huge</b>. <b>Our</b> starts the next sentence.', [','], { from: 'The waves were huge our boat shook.', to: 'The waves were huge. Our boat shook.' }),
      B('The lamp went out, and we were scared.', 'Fix it using <b>, and</b>', 'The comma stays, and <b>and</b> joins the two sentences.', [], { from: 'The lamp went out, we were scared.', to: 'The lamp went out, and we were scared.' }),
      B('Dovid found a flashlight. We cheered.', 'Fix it your way.', 'A period and a capital, or a comma and <b>and</b>. Both are right.', ['we', ',', 'and'], { from: 'Dovid found a flashlight we cheered.', to: '*' }),
      B('The storm ended. We went to sleep.', 'Add the last line. Fix it your way.', 'A period and a capital, or a comma and <b>and</b>.', ['we', ',', 'and'], { to: '*', show: S('The storm ended we went to sleep.') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin fixed a run-on. What went wrong?', wrote: 'Binyamin wrote: <b>The fog lifted, we saw the shore.</b>',
    opts: ['A comma alone cannot join two sentences.', 'It needs a second comma, right after the word fog.', 'Nothing is wrong with it.'], right: 0,
    why: 'Two sentences need more than a comma: <b>The fog lifted, and we saw the shore.</b> Or use a period.', pay: 'Fixed!',
    fix: B('The fog lifted, and we saw the shore.', 'Fix it. Build it.', 'A comma and <b>and</b>, or a period and a capital. Both are right.', ['.', 'We']) },
  mixed: [
    P('What kind of sentence is it?', '<b>Hold on to the rail ___</b>', ['Statement', 'Question', 'Command', 'Exclamation'], 2, 'It tells someone what to do. It is a <b>command</b>.'),
    P('What is the simple subject?', '<b>The old lighthouse stood in the bay.</b>', ['old', 'lighthouse', 'stood in the bay'], 1, 'What stood in the bay? The <b>lighthouse</b>. That is the simple subject.'),
    P('Compound or complex?', '<b>The boat turned when the bell rang.</b>', ['simple', 'compound', 'complex'], 2, '<b>When the bell rang</b> cannot stand alone. It is a <b>complex</b> sentence.')
  ],
  check: [
    YNP('When the lamp glowed.', 'f', 'It starts with <b>when</b> and does not finish the thought. What happened then? It is a fragment.'),
    YNP('Cody waved and smiled at the boys.', 1, 'One subject, <b>Cody</b>, with two verbs. One sentence.'),
    P(FIX, '<b>The tide came in the dock was wet.</b>', ['The tide came in, the dock was wet.', 'The tide came in. The dock was wet.', 'The tide. Came in the dock was wet.'], 1, 'A period after <b>in</b>, and a capital on <b>The</b>.'),
    B('The sun came up. We sailed home.', 'Fix it your way.', 'A period and a capital, or a comma and <b>and</b>. Both are right.', ['we', ',', 'and'], { show: S('The sun came up we sailed home.') }),
    B('The sea was rough, but we were safe.', 'Fix it using <b>, but</b>', 'Rough, yet safe: a comma, then <b>but</b>.', [], { show: S('The sea was rough we were safe.') }),
    W('Who fixed it right?', '<b>Reb Shimon smiled he told a story.</b>', ['Yehuda', 'Reb Shimon smiled. He told a story.'], ['Avrumi', 'Reb Shimon smiled, he told a story.'], 0, 'Yehuda used a period and a capital. A comma alone is not enough.', { c: ['Tzvi Hirsch', 'Reb Shimon smiled he. Told a story.'] }),
    F('Tap every run-on.', ['The gulls cried, the waves rolled.', 'The gulls circled and cried.', 'The rope was wet it slipped.', 'Dovid tied the rope tight.'], ['The gulls cried, the waves rolled.', 'The rope was wet it slipped.'], 'Run-ons: <b>The gulls cried, the waves rolled</b> (a comma alone) and <b>The rope was wet it slipped</b>.'),
    YNP('Reb Shimon read the log, and the boys listened.', 1, 'Two sentences, joined the right way: a comma and <b>and</b>.'),
    YNP('The bell rang, the boat turned.', 0, 'Two sentences with only a comma. A comma alone is not enough.'),
    P(FIX, '<b>Binyamin was cold he found a coat.</b>', ['Binyamin was cold. he found a coat.', 'Binyamin was cold, he found a coat.', 'Binyamin was cold. He found a coat.'], 2, 'A period, and the next sentence starts with a capital: <b>He</b>.'),
    B('We can sail now, or we can wait.', 'Fix it using <b>, or</b>', 'Two choices: a comma, then <b>or</b>.', [], { show: S('We can sail now we can wait.') }),
    P(JW, '<b>The boat was old ___ it still floated.</b>', ['or', 'but', 'so'], 1, 'Old, yet it still floated: something different. Use <b>, but</b>.')
  ],
  done: { say: 'I can fix a run-on!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'The storm log, fixed', home: 'Tell two things you did today. Stop between them.' }
});
