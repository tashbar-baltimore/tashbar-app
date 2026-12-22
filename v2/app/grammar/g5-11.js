/* v2/app/grammar/g5-11.js: Grammar Level 5, Lesson 11: Run-ons and fragments: fix each one (GRAM.L05.09). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lessons 13-14 (joined; the review lesson goes to the game).
   Our own sentences (her rule).
   One step past Lesson 1 (fragments), Lesson 7 (run-ons) and Lesson 10 (a because part alone): here both mistakes come
   mixed, and he first decides which one it is, then uses the fix that fits.
   The rules taught (each checked against sentences that could break them):
   - A fragment is missing a part (who or what, or what happened) or is a because/when part alone.
   - A run-on is two whole sentences with no stop, or with only a comma (her book counts a comma splice as a run-on).
   - Fix a fragment: add the missing part, or join it to the sentence next to it.
   - Fix a run-on: a period, or a comma and a joining word.
   Break cases kept out: a command ("Hold the rail.") is whole, never a fragment; a line that is both at once; a
   "so"/"then" join (not taught); a because part joined after a comma at the end.
   Two-right test: every "Which one fixes it?" set has one fix only: the two others leave a fragment or a run-on, or
   change what happened. Builds name the fix (add a subject / a period / a comma and and); comma-and builds list the
   swapped order in alt (MISTAKES 96); period builds cannot swap (the second part starts with a capital tile).
   Who's right?: Binyamin right in Together, Yehuda in the big step, Avrumi in the check (wrong sides planned so nobody
   is wrong 3 times in a row across g5-10..15, MISTAKES 99).
   Builds on: Level 5, Lesson 7: run-ons. Engine: gr-unit.js.
   Story: Book B5, the lighthouse on iron legs (the workboat Shoshana, Reb Shimon, the boat light, Captain Turner);
   weekday chapters only (ch1, ch2, ch6, ch9, ch11, ch12). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var HB = ['Add the missing part', 'Put a period', 'Leave it'];
var WK = 'What is it?', WKO = ['a run-on', 'a fragment', 'a whole sentence'];
var FX = 'Which one fixes it?';
var HF = 'How do you fix it?', HFO = ['Add the missing part.', 'Put a period between them.', 'Leave it. It is whole.'];
var sp = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-11', code: 'GRAM.L05.09', shufPicks: true,
  skill: 'I can fix a run-on or a fragment.',
  builds: 'Level 5, Lesson 7: run-ons',
  game: { game: 'switch-yard', skill: 'GRAM.L05.09' },
  alt: { 'The boat rocked, and the waves were high.': ['The waves were high, and the boat rocked.'],
    'The wind was cold, but the boys stayed on deck.': ['The boys stayed on deck, but the wind was cold.'],
    'Because the radio was quiet, we waited.': ['We waited because the radio was quiet.'],
    'The light blinked, and Nosson waved back.': ['Nosson waved back, and the light blinked.'] },
  photos: [['/pics/core-c45-b5-ch1.webp', 'The workboat Shoshana and the lighthouse on iron legs'], ['/pics/core-c45-b5-ch6.webp', 'The boys spot a tiny green boat light far out on the water'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'Missing or too much?', title: 'Which one is broken?',
    pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    pair: [{ text: 'Tied the boat to the iron legs.' }, { text: 'The boat rocked the waves were high.' }], point: 'One is missing a part. One has too much.',
    lines: ['Tied the boat to the iron legs.', 'The boat rocked the waves were high.'] },
  hookb: P(WK, '<b>Tied the boat to the iron legs.</b>', WKO, 1, 'Who tied it? No subject: a <b>fragment</b>.', { pay: 'You got it!' }),
  warm: [
    P(WK, '<b>The fog rolled in we could not see.</b>', WKO, 0, 'Two whole sentences and no stop: a <b>run-on</b>.'),
    P('Which word fits the meaning?', '<b>We stayed inside ___ the storm was strong.</b> (the reason)', ['because', 'before', 'if'], 0, 'The reason: <b>because</b>.')
  ],
  teach: [
    { label: 'Which one?', title: 'First ask: which one is it?', text: 'Rocked in the waves. The boat rocked the waves were high.',
      steps: [['<b>Rocked in the waves</b> has no subject. A fragment.', [0, 1, 2, 3], 'hB'],
        ['<b>The boat rocked</b> is whole.', [5, 6, 7], 'hA'],
        ['<b>The waves were high</b> is whole too. No stop: a run-on.', [8, 9, 10, 11], 'hD']],
      end: 'Is a part missing? Or are two sentences run together?' },
    { label: 'fix a fragment', title: 'Add the missing part.', text: 'Rocked in the waves. The boat rocked in the waves.',
      steps: [['Who rocked? The subject is missing.', [0], 'hB'],
        ['Add a subject: <b>The boat</b>.', [5, 6], 'hA'],
        ['Now it is whole.', [5, 6, 7, 8, 9, 10], 'hD']],
      end: 'A fragment needs its missing part.' },
    { label: 'join a part', title: 'Or join it to the next sentence.', text: 'Because the fog came. We stayed in. We stayed in because the fog came.',
      steps: [['<b>Because the fog came</b> cannot stand alone.', [0, 1, 2, 3], 'hB'],
        ['<b>We stayed in</b> is whole.', [5, 6, 7], 'hA'],
        ['Join them into one sentence.', [9, 10, 11, 12, 13, 14, 15], 'hD']],
      end: 'A because part can join the sentence next to it.' },
    { label: 'fix a run-on', title: 'Split it or join it right.', text: 'The boat rocked, and the waves were high.',
      steps: [['Two whole sentences.', [0, 1, 2, 5, 6, 7, 8], 'hA'],
        ['Join them with a comma and <b>and</b>.', [3, 4], 'hB'],
        ['Or end the first one with a period.', [2], 'hD']],
      end: 'A run-on needs a period, or a comma and a joining word.' }
  ],
  we: [
    W('Who is right?', 'Fix it: <b>Waved from the deck.</b>', ['Avrumi', 'Waved from the deck, and smiled.<br>Add a joining word.'], ['Binyamin', 'Nosson waved from the deck.<br>Add who did it.'], 1, 'It has no subject. Add one: <b>Nosson waved from the deck.</b>', { c: ['Tzvi Hirsch', 'Waved. From the deck.<br>Add a period.'], hint: 'What part is missing?', pay: 'Binyamin got it!' }),
    P(WK, '<b>The light blinked, Nosson waved back.</b>', WKO, 0, 'Two whole sentences and only a comma: a <b>run-on</b>.', { hint: 'Is each side whole?' }),
    P(FX, '<b>When the storm ended.</b>', ['When the storm ended, we went on deck.', 'When the storm ended. Then we went on deck.', 'The storm. When it ended.'], 0, 'Join it to a whole sentence: <b>When the storm ended, we went on deck.</b>', { hint: 'Which one is whole?' }),
    B('The light blinked, and Nosson waved back.', 'Fix it with a comma and and.', 'Keep the comma and add <b>and</b>.', ['but'], { show: sp('The light blinked, Nosson waved back.'), hint: 'Put and after the comma.' })
  ],
  levels: ['Level 1: which one is it?', 'Level 2: pick the fix', 'Level 3: fix it'],
  L1: [
    P(WK, '<b>The workboat bumped the iron legs.</b>', WKO, 2, 'A subject, a verb, a whole thought: <b>a whole sentence</b>.'),
    P(WK, '<b>The wind howled the boys held on.</b>', WKO, 0, 'Two whole sentences and no stop: a <b>run-on</b>.'),
    P(WK, '<b>A tiny green light far out on the water.</b>', WKO, 1, 'What did the light do? No verb: a <b>fragment</b>.'),
    P(WK, '<b>Reb Shimon read the old logbook.</b>', WKO, 2, '<b>A whole sentence.</b>'),
    P(WK, '<b>Because the radio was quiet.</b>', WKO, 1, 'Because the radio was quiet, what? A <b>fragment</b>.'),
    P(WK, '<b>The fog lifted, we saw the shore.</b>', WKO, 0, 'Two sentences and only a comma: a <b>run-on</b>.'),
    So('Sort: what is it?', WKO, [['The waves hit the dock we ran inside.', 0], ['Up the narrow iron stairs.', 1], ['Reb Shimon lit the lamp.', 2]], 'Run-on: <b>The waves hit the dock we ran inside</b> (no stop). Fragment: <b>Up the narrow iron stairs</b> (who did what?). Whole: <b>Reb Shimon lit the lamp.</b>', { hint: 'Two sentences with no stop? A piece? Or whole?' }),
    So('Sort: what is it?', WKO, [['When the bell stopped.', 1], ['The boys slept on the floor.', 2], ['The lamp was bright, it lit the bay.', 0]], 'Fragment: <b>When the bell stopped</b> (then what?). Whole: <b>The boys slept on the floor.</b> Run-on: two sentences with only a comma.', { hint: 'Two sentences with no stop? A piece? Or whole?' }),
    So('Sort: what is it?', WKO, [['Cody tied the boat to the dock.', 2], ['The radio buzzed the captain called.', 0], ['A cold wet rope on the deck.', 1]], 'Whole: <b>Cody tied the boat to the dock.</b> Run-on: <b>The radio buzzed the captain called</b>. Fragment: <b>A cold wet rope on the deck</b> (did what?).', { hint: 'Two sentences with no stop? A piece? Or whole?' })
  ],
  L2: [
    P(HF, '<b>Climbed the iron stairs.</b>', HFO, 0, 'Who climbed? Add the subject.'),
    P(HF, '<b>The gulls cried the boat turned.</b>', HFO, 1, 'Two whole sentences: put a period between them.'),
    P(HF, '<b>Captain Turner shook our hands.</b>', HFO, 2, 'It is whole. Leave it.'),
    P(FX, '<b>The bell rang the gulls flew off.</b>', ['The bell rang. The gulls flew off.', 'The bell rang, the gulls flew off.', 'The bell rang the gulls. Flew off.'], 0, 'A period between the two sentences: <b>rang. The gulls</b>.'),
    P(FX, '<b>The old logbook on the shelf.</b>', ['The old logbook. On the shelf.', 'The old logbook sat on the shelf.', 'The old logbook on the dusty wooden shelf.'], 1, 'Add a verb: <b>The old logbook sat on the shelf.</b>'),
    P(FX, '<b>If the fog comes back.</b>', ['If the fog comes back.', 'If the fog comes back, we will ring the bell.', 'If the fog comes back. We will ring the bell then.'], 1, 'Join it to a whole sentence: <b>If the fog comes back, we will ring the bell.</b>'),
    So('Sort: how do you fix it?', HB, [['Rowed out to the boat.', 0], ['The tide rose the dock got wet.', 1], ['The gulls sat on the rail.', 2]], 'Add who: <b>Rowed out to the boat</b>. A period: <b>The tide rose. The dock got wet.</b> Leave it: <b>The gulls sat on the rail.</b> is whole.', { hint: 'A part missing? Two sentences? Or is it whole?' }),
    B('The gulls cried. Our boat turned.', 'Fix it with a period.', 'End the first sentence: <b>cried. Our boat turned.</b>', [','], { show: sp('The gulls cried our boat turned.') }),
    B('Captain Turner tied the rope.', 'Add who: Captain Turner. Build it.', 'Who tied it? <b>Captain Turner tied the rope.</b>', ['because'], { show: sp('Tied the rope.') })
  ],
  L3: [
    B('Reb Shimon climbed the iron stairs.', 'Add a subject. Build it.', 'Who climbed? <b>Reb Shimon</b>.', ['and'], { show: sp('Climbed the iron stairs.') }),
    B('The lamp glowed. Cody cheered.', 'Fix it with a period.', 'End the first sentence: <b>glowed. Cody</b>.', [','], { show: sp('The lamp glowed Cody cheered.') }),
    B('The wind was cold, but the boys stayed on deck.', 'Fix it with a comma and but.', 'The wind was cold, but they stayed. Use a comma and <b>but</b>.', ['and'], { show: sp('The wind was cold the boys stayed on deck.') }),
    B('We stayed in because the fog came.', 'Join the because part to the sentence.', '<b>We stayed in because the fog came.</b>', ['and'], { show: sp('We stayed in. Because the fog came.') })
  ],
  big: { label: 'Fix the keeper\'s log', pic: '/pics/core-c45-b5-ch11.webp', alt: 'Two boys read the old 1904 logbook',
    lines: ['<b>The boys copied the keeper\'s log. It has four mistakes:</b>', 'The boat rocked the waves were high. Watched the green light. The bell rang gulls flew off. Because the radio was quiet.'],
    steps: [
      B('The boat rocked, and the waves were high.', 'Fix it with a comma and and.', 'Two whole sentences: a comma and <b>and</b>.', ['but'], { from: 'The boat rocked the waves were high.', to: 'The boat rocked, and the waves were high.', pay: 'Fixed!' }),
      B('The boys watched the green light.', 'Add a subject. Build it.', 'Who watched? <b>The boys</b>.', ['and'], { from: 'Watched the green light.', to: 'The boys watched the green light.' }),
      B('The bell rang. Gulls flew off.', 'Fix it with a period.', 'End the first sentence: <b>rang. Gulls</b>.', [','], { from: 'The bell rang gulls flew off.', to: 'The bell rang. Gulls flew off.' }),
      B('Because the radio was quiet, we waited.', 'Add a whole sentence: we waited.', 'Part first, then a comma, then <b>we waited</b>.', ['and'], { from: 'Because the radio was quiet.', to: 'Because the radio was quiet, we waited.' }),
      W('Who is right?', 'Which line is a whole sentence?', ['Avrumi', 'The keeper wrote in the log the boys read it.<br>It is long, so it is whole.'], ['Yehuda', 'The keeper wrote in the log.<br>It has a subject and a verb.'], 1, 'One subject, one verb, a whole thought: <b>The keeper wrote in the log.</b>', { c: ['Binyamin', 'Wrote in the log at night.<br>It tells what happened.'] })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>The waves crashed. Against the iron legs.</b>',
    opts: ['Against the iron legs is a fragment.', 'It is a run-on.', 'Nothing. It is right.'], right: 0,
    why: '<b>Against the iron legs</b> has no subject and no verb. Join it: <b>The waves crashed against the iron legs.</b>', pay: 'Joined!',
    fix: B('The waves crashed against the iron legs.', 'Fix it. Build it.', 'Join the part to the sentence.', ['.']) },
  mixed: [
    P('Which one says it all, with no repeats?', '<b>Nosson saw a light. The light was green.</b>', ['Nosson saw a green light.', 'Nosson saw a light.', 'Nosson saw a light, the light was green.'], 0, '<b>Nosson saw a green light.</b>'),
    P('Does it need a comma?', '<b>When the boat came we waved.</b>', ['Yes: the joining part comes first.', 'No: the joining part comes last.', 'No: there is no joining part.'], 0, 'The when part comes first: <b>When the boat came, we waved.</b>'),
    P('Which joining word fits the meaning?', '<b>The sea was rough, ___ the boat stayed safe.</b> (the boat stayed safe anyway)', ['and', 'but', 'or'], 1, 'Rough, and still safe: <b>but</b>.'),
    P('What is compound here?', '<b>Reb Shimon lit the lamp and climbed down.</b>', ['the subject', 'the predicate', 'nothing'], 1, 'One subject, two verbs: a compound <b>predicate</b>.')
  ],
  check: [
    P(WK, '<b>Stood on the iron deck.</b>', WKO, 1, 'Who stood? A <b>fragment</b>.'),
    P(WK, '<b>The radio crackled Reb Shimon answered.</b>', WKO, 0, 'Two whole sentences, no stop: a <b>run-on</b>.'),
    P(WK, '<b>Cody waved to the boys.</b>', WKO, 2, '<b>A whole sentence.</b>'),
    P(HF, '<b>Pulled the rope tight.</b>', HFO, 0, 'Who pulled? Add the subject.'),
    P(HF, '<b>The sun set the sky turned pink.</b>', HFO, 1, 'Two whole sentences: a period between them.'),
    P(FX, '<b>After the storm passed.</b>', ['After the storm passed, the boys slept.', 'After the storm. Passed.', 'After the storm passed. Then the boys slept.'], 0, 'Join it to a whole sentence: <b>After the storm passed, the boys slept.</b>'),
    P(FX, '<b>The boat was small, it was strong.</b>', ['The boat was very small, it was very strong.', 'The boat was small, but it was strong.', 'The boat was small it was strong.'], 1, 'A comma and <b>but</b>: small, and still strong.'),
    B('The keeper lit the lamp.', 'Add a subject. Build it.', 'Who lit it? <b>The keeper</b>.', ['and'], { show: sp('Lit the lamp.') }),
    B('The fog lifted. We saw the shore.', 'Fix it with a period.', 'End the first sentence: <b>lifted. We</b>.', [','], { show: sp('The fog lifted we saw the shore.') }),
    W('Who is right?', 'Fix it: <b>The tide came in, the boat floated.</b>', ['Yehuda', 'The tide came in the boat floated.<br>Take out the comma.'], ['Avrumi', 'The tide came in, and the boat floated.<br>Add and after the comma.'], 1, 'Two whole sentences: a comma and <b>and</b>.', { c: ['Tzvi Hirsch', 'The tide came in, the boat floated.<br>It is already right.'] }),
    So('Sort: what is it?', WKO, [['The rain stopped we went out.', 0], ['After the long night.', 1], ['Dovid rang the fog bell.', 2]], 'Run-on: <b>The rain stopped we went out</b>. Fragment: <b>After the long night</b>. Whole: <b>Dovid rang the fog bell.</b>'),
    B('The fog was thick. We stayed inside.', 'Fix it with a period.', 'End the first sentence: <b>thick. We stayed inside.</b>', [','], { show: sp('The fog was thick, we stayed inside.') })
  ],
  done: { say: 'I can fix run-ons and fragments!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'The keeper\'s log, fixed', home: 'Find one long sentence in a book. Is it whole?' }
});
