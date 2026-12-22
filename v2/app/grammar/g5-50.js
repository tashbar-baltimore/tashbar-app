/* v2/app/grammar/g5-50.js: Grammar Level 5, Lesson 50: More about complex sentences (GRAM.L05.41). Seat GR-B (plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 61. Our own sentences (her rule).
   One step past Lesson 10 (because, when, if) and Lesson 47 (a clause that cannot stand alone): he joins two sentences
   himself and picks the joining word by what it means, with although (a surprise) new.
   The rules taught (each checked against words that could break them):
   - A complex sentence: a clause that can stand alone and one that cannot, joined by a joining word.
   - The joining word shows how they fit: because (why); when, before, after (when); if (what must happen first);
     although (a surprise).
   - Here the joining word comes in the middle, so no comma (the comma comes in Lesson 51).
   Break cases kept out: since (time or why: two ways); which and that clauses (Level 6); a joining word first (comma: Lesson 51);
   a decoy word that would also make sense (every build shows its meaning in ( ), and the decoy means something else).
   Two-right test: every build's decoy is a word whose meaning the ( ) rules out; tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Binyamin in the check.
   Builds on: Level 5, Lesson 47: independent and dependent clauses. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the night of the fog, written in the crew's logbook. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var TD = 'Tap the clause that cannot stand alone.', JOIN = 'Join them. Build it.', MEAN = 'What does it tell?', MB = ['Why', 'When', 'A surprise'],
  WF = 'Which word fits?', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-50', code: 'GRAM.L05.41', shufPicks: true,
  skill: 'I can write a complex sentence.',
  builds: 'Level 5, Lesson 47: independent and dependent clauses',
  game: { game: 'switch-yard', skill: 'GRAM.L05.41' },
  photos: [['/pics/core-c45-b5-ch8.webp', 'Reb Shimon tells his story; the old logbook on the table'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'Join them', title: 'Two sentences, one idea',
    pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    pair: [{ text: 'We rang the bell. The fog came in.' }, { text: 'We rang the bell <b>because</b> the fog came in.' }], point: 'The joining word shows how the two fit.',
    lines: ['We rang the bell. The fog came in.', 'We rang the bell because the fog came in.'] },
  hookb: P('What does because tell?', S('We rang the bell because the fog came in.'), ['why', 'when', 'a surprise'], 0, '<b>because</b> tells why we rang it.', { pay: 'Yes!' }),
  warm: [
    P('Which one can stand alone?', '', ['The fog came in.', 'when the fog came in', 'because the fog came in'], 0, 'No joining word: it can stand alone.'),
    So('Clause or phrase?', ['Clause', 'Phrase'], [['the bell rang', 0], ['in the fog', 1], ['we climbed up', 0], ['on the stairs', 1]], 'Clause: a subject and a verb. Phrase: no subject and verb.')
  ],
  teach: [
    { label: 'two clauses', title: 'A <em>complex sentence</em>', text: 'We rang the bell because the fog came in.',
      steps: [['<b>We rang the bell</b> can stand alone.', [0, 1, 2, 3], 'hA'],
        ['<b>because the fog came in</b> cannot.', [4, 5, 6, 7, 8], 'hB'],
        ['<b>because</b> tells why.', [4], 'hD']],
      end: 'A complex sentence: a clause that stands alone, and one that cannot.' },
    { label: 'when', title: 'Words that tell when', text: 'We ate before the boat came.',
      steps: [['<b>before</b> tells when.', [2], 'hA'],
        ['First we ate. Then the boat came.', [3, 4, 5], 'hB']],
      end: 'when, before, after: they tell when.' },
    { label: 'if', title: 'The word <em>if</em>', text: 'We will sail if the sea is calm.',
      steps: [['<b>if</b>: this must happen first.', [3], 'hA'],
        ['The sea must be calm. Then we sail.', [4, 5, 6, 7], 'hB']],
      end: 'if tells what must happen first.' },
    { label: 'although', title: 'The word <em>although</em>', text: 'We swam although it was cold.',
      steps: [['<b>although</b> tells a surprise.', [2], 'hA'],
        ['It was cold, but we still swam!', [3, 4, 5], 'hB']],
      end: 'although: it happened anyway.' }
  ],
  we: [
    So(MEAN, MB, [['because the sea was rough', 0], ['after we ate', 1], ['although it was cold', 2], ['when the bell rang', 1]], 'Why: <b>because</b>. When: <b>after, when</b>. A surprise: <b>although</b>.', { hint: 'Look at the first word.' }),
    T('We stayed inside because the fog was thick.', ['because', 'the', 'fog', 'was', 'thick'], TD, '<b>because the fog was thick</b> cannot stand alone.', { hint: 'Start at the joining word.' }),
    W('Who is right?', 'We swam ___ the water was cold. (a surprise)', ['Tzvi Hirsch', 'although<br>A surprise: although.'], ['Avrumi', 'because<br>It tells why.'], 0, 'Cold water, and we swam anyway: <b>although</b>.', { c: ['Yehuda', 'if<br>It must happen first.'], hint: 'Which word tells a surprise?', pay: 'Tzvi Hirsch got it!' }),
    B('The boat was late because the sea was rough.', JOIN, 'Why was it late? <b>because</b> the sea was rough.', ['although'], { show: S('The boat was late. The sea was rough. (why)'), hint: 'Which word tells why?' })
  ],
  levels: ['Level 1: find it', 'Level 2: the joining word', 'Level 3: join them'],
  L1: [
    T('Reb Shimon smiled when the boys came in.', ['when', 'the', 'boys', 'came', 'in'], TD, '<b>when the boys came in</b> cannot stand alone.'),
    So(MEAN, MB, [['before the sun set', 1], ['because we were tired', 0], ['although the boat was old', 2], ['after the storm ended', 1]], 'Why: <b>because</b>. When: <b>before, after</b>. A surprise: <b>although</b>.'),
    T('We kept going although the stairs were steep.', ['although', 'the', 'stairs', 'were', 'steep'], TD, '<b>although the stairs were steep</b> cannot stand alone.'),
    P(WF, S('The boys ran out ___ the bell rang. (at that time)'), ['when', 'although', 'because'], 0, 'At that time: <b>when</b>.'),
    T('The bell rang after the fog came.', ['after', 'the', 'fog', 'came'], TD, '<b>after the fog came</b> cannot stand alone.')
  ],
  L2: [
    B('We lit a lamp when it got dark.', JOIN, 'At that time: <b>when</b>.', ['although'], { show: S('We lit a lamp. It got dark. (at that time)') }),
    B('We will sail if the sea is calm.', JOIN, 'It must happen first: <b>if</b>.', ['although'], { show: S('We will sail. The sea is calm. (it must happen first)') }),
    B('Cody laughed although he was wet.', JOIN, 'Wet, and he laughed anyway: <b>although</b>.', ['because'], { show: S('Cody laughed. He was wet. (a surprise)') }),
    B('We ate after Reb Shimon lit the candles.', JOIN, 'First the candles, then we ate: <b>after</b>.', ['although'], { show: S('We ate. Reb Shimon lit the candles. (first the candles)') }),
    P(WF, S('We stayed inside ___ it was raining. (why)'), ['because', 'although', 'if'], 0, 'Why we stayed inside: <b>because</b>.')
  ],
  L3: [
    B('The boys slept after the storm ended.', JOIN, 'First the storm ended: <b>after</b>.', ['although', 'if'], { show: S('The boys slept. The storm ended. (first the storm)') }),
    B('We rang the bell because the fog was thick.', JOIN, 'Why we rang it: <b>because</b>.', ['although', 'if'], { show: S('We rang the bell. The fog was thick. (why)') }),
    B('Reb Shimon climbed up although his leg hurt.', JOIN, 'His leg hurt, and he climbed anyway: <b>although</b>.', ['because', 'if'], { show: S('Reb Shimon climbed up. His leg hurt. (a surprise)') }),
    B('We can go home if the boat comes.', JOIN, 'It must happen first: <b>if</b>.', ['although', 'because'], { show: S('We can go home. The boat comes. (it must happen first)') })
  ],
  big: { label: 'Write the logbook', pic: '/pics/core-c45-b5-ch8.webp', alt: 'Reb Shimon tells his story; the old logbook on the table',
    lines: ['<b>The crew\'s logbook, first try:</b>', 'We rang the bell. The fog came in. We stayed up. We were tired. We saw a light. The clock struck two. We will sleep. The sun comes up.'],
    steps: [
      B('We rang the bell because the fog came in.', JOIN, 'Why: <b>because</b>.', ['although'], { from: 'We rang the bell. The fog came in. (why)', to: '*', pay: 'In the logbook!' }),
      B('We stayed up although we were tired.', JOIN, 'A surprise: <b>although</b>.', ['because'], { from: 'We stayed up. We were tired. (a surprise)', to: '*' }),
      B('We saw a light when the clock struck two.', JOIN, 'At that time: <b>when</b>.', ['although'], { from: 'We saw a light. The clock struck two. (at that time)', to: '*' }),
      B('We will sleep after the sun comes up.', JOIN, 'First the sun: <b>after</b>.', ['although'], { from: 'We will sleep. The sun comes up. (first the sun)', to: '*' }),
      W('Who is right?', 'Is it a complex sentence?<br><b>We rang the bell, and the fog came in.</b>', ['Avrumi', 'No.<br>Both parts can stand alone.'], ['Yehuda', 'Yes.<br>It has two clauses.'], 0, 'With <b>and</b>, both parts stand alone: not complex.', { c: ['Binyamin', 'Yes.<br>It has the word and.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>We stayed inside although it was raining.</b>',
    opts: ['The rain is why. Use because.', 'It needs a comma before although.', 'Nothing. It is right.'], right: 0,
    why: 'The rain is the reason, not a surprise: <b>because</b>.', pay: 'You got it!',
    fix: B('We stayed inside because it was raining.', FIX, 'Why: <b>because</b>.', ['although']) },
  mixed: [
    P('Which one is a phrase?', '', ['up the dark stairs', 'we went up the stairs', 'the stairs were dark'], 0, 'No subject and verb: <b>up the dark stairs</b>.'),
    P('Which one has the commas right?', '', ['Reb Shimon, our host, waved.', 'Reb Shimon, our host waved.', 'Reb Shimon our, host, waved.'], 0, 'A comma on each side of the appositive.'),
    P(WF, S('___ boat is the Shoshana.'), ['Their', 'There', 'They\'re'], 0, 'Owned by them: <b>Their</b> boat.'),
    P('Which one can stand alone?', '', ['The lamp turned.', 'If the lamp turned.', 'After the lamp turned.'], 0, 'No joining word: <b>The lamp turned.</b>')
  ],
  check: [
    T('Cody waved when the boat came in.', ['when', 'the', 'boat', 'came', 'in'], TD, '<b>when the boat came in</b> cannot stand alone.'),
    So(MEAN, MB, [['because the bell was loud', 0], ['before we ate', 1], ['although the sea was calm', 2], ['when the lamp turned', 1]], 'Why: <b>because</b>. When: <b>before, when</b>. A surprise: <b>although</b>.'),
    B('We stayed up because the storm was loud.', JOIN, 'Why: <b>because</b>.', ['although'], { show: S('We stayed up. The storm was loud. (why)') }),
    W('Who is right?', 'We kept rowing ___ our arms hurt. (a surprise)', ['Binyamin', 'although<br>A surprise: although.'], ['Tzvi Hirsch', 'because<br>It tells why.'], 0, 'Our arms hurt, and we rowed anyway: <b>although</b>.', { c: ['Avrumi', 'when<br>It tells a time.'] }),
    B('We will eat if Reb Shimon is ready.', JOIN, 'It must happen first: <b>if</b>.', ['although'], { show: S('We will eat. Reb Shimon is ready. (it must happen first)') }),
    T('Avrumi slept although the wind howled.', ['although', 'the', 'wind', 'howled'], TD, '<b>although the wind howled</b> cannot stand alone.'),
    P(WF, S('We sang ___ the meal was over. (first the meal)'), ['after', 'because', 'although'], 0, 'First the meal, then we sang: <b>after</b>.'),
    B('The boys cheered when the boat arrived.', JOIN, 'At that time: <b>when</b>.', ['although'], { show: S('The boys cheered. The boat arrived. (at that time)') }),
    T('We left before the sun came up.', ['before', 'the', 'sun', 'came', 'up'], TD, '<b>before the sun came up</b> cannot stand alone.'),
    B('Cody smiled although he was cold.', JOIN, 'Cold, and he smiled anyway: <b>although</b>.', ['because'], { show: S('Cody smiled. He was cold. (a surprise)') }),
    P('Which word tells a surprise?', '', ['although', 'because', 'when'], 0, '<b>although</b> tells a surprise.'),
    So(MEAN, MB, [['after the rain stopped', 1], ['although we were late', 2], ['because the lamp broke', 0]], 'Why: <b>because</b>. When: <b>after</b>. A surprise: <b>although</b>.')
  ],
  done: { say: 'I can write a complex sentence!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'The crew\'s logbook', home: 'Tell Abba one thing with although: I ate it although ...' }
});
