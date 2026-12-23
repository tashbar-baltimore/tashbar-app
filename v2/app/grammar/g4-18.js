/* v2/app/grammar/g4-18.js: Grammar Level 4, Lesson 18: Irregular verbs (GRAM.L04.17). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - Most verbs add -ed in the past. Some change instead, and take no -ed: sing sang, eat ate, run ran, swim swam,
     take took, tell told, write wrote, bring brought, think thought, buy bought, catch caught.
   - Say it aloud: told sounds right, telled does not.
   Left out on purpose: has / have + a past form (has sung, Level 5); verbs whose wrong form is a real word (singed,
   ringed, seed): every wrong form a boy sees is a made-up word (bringed, catched, sanged), read aloud first (MISTAKES 38).
   Every blank says when and which verb, so he decides by the rule.
   Builds on: Level 4, Lesson 13: past, present and future.
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (zemiros, Reb Shimon's story). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var PAST = 'Which past verb is right?';
var CHG = 'Tap every verb that changes in the past.';
var TW = 'Tap every verb that is wrong.';
var PB = 'Build it. Use the past verb.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-18', shufPicks: true, code: 'GRAM.L04.17',
  skill: 'I can use past verbs that change.',
  builds: 'Level 4, Lesson 13: past, present and future',
  game: { game: 'switch-yard', skill: 'GRAM.L04.17' },
  alt: { 'He brought the boat home.': ['He took the boat home.'] },
  photos: [['/pics/core-c45-b5-ch4.webp', 'The Shabbos meal and zemiros in the lighthouse'], ['/pics/core-c45-b5-ch8.webp', 'Reb Shimon tells his story; the old logbook on the table'], ['/pics/core-c45-b5-ch3.webp', 'Reb Shimon lights the Shabbos candles in the lighthouse']],
  hook: { label: 'Sing, sang', title: 'Past verbs that <em>change</em>',
    pic: '/pics/core-c45-b5-ch4.webp', alt: 'The Shabbos meal and zemiros in the lighthouse',
    pair: [{ text: 'Today we <b>sing</b>.' }, { text: 'Last night we <b>sang</b>.' }], point: 'Some verbs change in the past. <b>Sing</b> becomes <b>sang</b>, with no -ed.',
    lines: ['Today we <b>sing</b>.', 'Last night we <b>sang</b>.', 'Today: past verbs that <b>change</b>.'] },
  hookb: P('Which one tells about last night?', '', ['Last night we sing zemiros.', 'Last night we sang zemiros.', 'Last night we sanged zemiros.'], 1, 'Sing changes in the past: <b>sang</b>. No -ed.', { pay: 'Sang!' }),
  warm: [
    P('Which verb fits?', '<b>Yesterday, the boys ___ the boat.</b>', ['paint', 'painted', 'will paint'], 1, 'Yesterday: the past. <b>Painted</b>.'),
    T('The lamp was bright, and the boys were happy.', ['was', 'were'], 'Tap every linking verb.', 'Links: <b>was</b> bright, <b>were</b> happy.')
  ],
  teach: [
    { label: 'some change', title: 'Some past verbs <em>change</em>.', text: 'Last night we sang and ate.',
      steps: [['<b>Sing</b> changes to <b>sang</b>.', [3], 'hD'], ['<b>Eat</b> changes to <b>ate</b>.', [5], 'hD'], ['These verbs take no -ed.', []], ['More like them: swim, <b>swam</b>. Run, <b>ran</b>. Write, <b>wrote</b>.', []]],
      end: 'Some verbs change in the past. They take no -ed.' },
    { label: 'ought and aught', title: 'Some end in <em>-ought</em> or <em>-aught</em>.', text: 'Cody brought fish, and he caught more.',
      steps: [['<b>Bring</b> becomes <b>brought</b>.', [1], 'hD'], ['<b>Catch</b> becomes <b>caught</b>.', [6], 'hD'], ['<b>Think</b> becomes <b>thought</b>. <b>Buy</b> becomes <b>bought</b>.', []]],
      end: 'Bring, think, buy, catch: brought, thought, bought, caught.' },
    { label: 'by heart', title: 'Learn them by <em>heart</em>.', text: 'Reb Shimon told a story and took out the log.',
      steps: [['<b>Tell</b> becomes <b>told</b>.', [2], 'hD'], ['<b>Take</b> becomes <b>took</b>.', [6], 'hD'], ['Not telled, not taked!', []]],
      end: 'Say it aloud. Told sounds right. Telled does not.' }
  ],
  we: [
    P(PAST, '<b>Yesterday, we ___ to the dock.</b> (swim)', ['swimmed', 'swam', 'swammed'], 1, 'Swim changes in the past: <b>swam</b>.', { hint: 'Say each one aloud.' }),
    F(CHG, ['sing', 'jump', 'bring', 'look', 'catch'], ['sing', 'bring', 'catch'], 'They change: <b>sang, brought, caught</b>. Jump and look just add -ed.', { hint: 'Say each one with yesterday.' }),
    B('Cody caught a big fish.', PB, 'Catch changes: <b>caught</b>.', ['catched', 'catches'], { show: S('(yesterday) Cody ___ a big fish. (catch)'), hint: 'Catch becomes caught.' }),
    W('Who is right?', '<b>Last night we ___ zemiros.</b> (sing)', ['Tzvi Hirsch', 'sang'], ['Dovid', 'sanged'], 0, 'Sing changes: <b>sang</b>. No -ed.', { c: ['Yehuda', 'sing'], pay: 'Tzvi Hirsch got it!' })
  ],
  levels: ['Level 1: pick the past verb', 'Level 2: find the ones that change', 'Level 3: build it in the past'],
  L1: [
    P(PAST, '<b>Yesterday, Cody ___ fish.</b> (bring)', ['bringed', 'brought', 'brang'], 1, 'Bring changes: <b>brought</b>.'),
    P(PAST, '<b>Last night, Reb Shimon ___ about the storm.</b> (think)', ['thought', 'thinked', 'thoughted'], 0, 'Think changes: <b>thought</b>.'),
    P(PAST, '<b>Yesterday, Nosson ___ a crab.</b> (catch)', ['catched', 'caughted', 'caught'], 2, 'Catch changes: <b>caught</b>.'),
    P(PAST, '<b>Last week, Avrumi ___ a letter.</b> (write)', ['wrote', 'writed', 'wroted'], 0, 'Write changes: <b>wrote</b>.'),
    P(PAST, '<b>Yesterday, we ___ the boat out.</b> (take)', ['taked', 'took', 'tooked'], 1, 'Take changes: <b>took</b>.'),
    P(PAST, '<b>Last night, Reb Shimon ___ us a story.</b> (tell)', ['telled', 'tolded', 'told'], 2, 'Tell changes: <b>told</b>.')
  ],
  L2: [
    F(CHG, ['sing', 'walk', 'think', 'jump', 'buy'], ['sing', 'think', 'buy'], 'They change: <b>sang, thought, bought</b>. Walk and jump just add -ed.'),
    T('Last night we sanged and eated.', ['sanged', 'eated'], TW, 'Sing and eat change: <b>sang</b> and <b>ate</b>.'),
    T('Cody bringed fish and catched more.', ['bringed', 'catched'], TW, 'Bring and catch change: <b>brought</b> and <b>caught</b>.'),
    F(CHG, ['catch', 'look', 'tell', 'write', 'help'], ['catch', 'tell', 'write'], 'They change: <b>caught, told, wrote</b>. Look and help just add -ed.'),
    T('Reb Shimon telled a story and taked the log.', ['telled', 'taked'], TW, 'Tell and take change: <b>told</b> and <b>took</b>.'),
    T('We thinked and runned home.', ['thinked', 'runned'], TW, 'Think and run change: <b>thought</b> and <b>ran</b>.')
  ],
  L3: [
    B('Reb Shimon told us a story.', PB, 'Tell changes: <b>told</b>.', ['telled', 'tells'], { show: S('(last night) Reb Shimon ___ us a story. (tell)') }),
    B('The boys sang zemiros.', PB, 'Sing changes: <b>sang</b>.', ['sanged', 'sing'], { show: S('(last night) The boys ___ zemiros. (sing)') }),
    B('Nosson brought the lamp.', PB, 'Bring changes: <b>brought</b>.', ['bringed', 'brings'], { show: S('(yesterday) Nosson ___ the lamp. (bring)') }),
    B('We ate fish for dinner.', PB, 'Eat changes: <b>ate</b>.', ['eated', 'eat'], { show: S('(yesterday) We ___ fish for dinner. (eat)') }),
    B('Cody thought about the storm.', PB, 'Think changes: <b>thought</b>.', ['thinked', 'thinks'], { show: S('(yesterday) Cody ___ about the storm. (think)') }),
    B('The boys ran to the dock.', PB, 'Run changes: <b>ran</b>.', ['runned', 'run'], { show: S('(yesterday) The boys ___ to the dock. (run)') })
  ],
  big: { label: 'Fix the story notes', pic: '/pics/core-c45-b5-ch8.webp', alt: 'Reb Shimon tells his story; the old logbook on the table',
    lines: ['<b>Avrumi\'s notes on the story:</b>', 'Reb Shimon telled us his story. A storm catched his boat. He thinked fast. He swam to the light.'],
    steps: [
      T('Reb Shimon telled us his story. A storm catched his boat. He thinked fast. He swam to the light.', ['telled', 'catched', 'thinked'], 'Tap the 3 wrong past verbs.', 'They change: <b>told, caught, thought</b>. <b>Swam</b> is right.', { pay: 'All three!' }),
      B('Reb Shimon told us his story.', 'Fix it. Tell changes.', 'Tell changes: <b>told</b>.', ['telled'], { from: 'Reb Shimon telled us his story.', to: 'Reb Shimon told us his story.' }),
      B('A storm caught his boat.', 'Fix it. Catch changes.', 'Catch changes: <b>caught</b>.', ['catched'], { from: 'A storm catched his boat.', to: 'A storm caught his boat.' }),
      B('He thought fast.', 'Fix it. Think changes.', 'Think changes: <b>thought</b>.', ['thinked'], { from: 'He thinked fast.', to: 'He thought fast.' }),
      B('He brought the boat home.', 'Add a line. Bring or take?', 'Bring changes: <b>brought</b>. Take changes: <b>took</b>.', ['bringed', 'took'], { to: '*', show: S('He ___ the boat home. (bring or take)') })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: 'Dovid wrote: <b>We taked the boat out.</b>',
    opts: ['Take changes. It should be took.', 'It should be takes.', 'Nothing is wrong with it.'], right: 0,
    why: 'Take changes in the past: <b>We took the boat out.</b>', pay: 'Took!',
    fix: B('We took the boat out.', 'Fix it. Build it.', 'Take changes: <b>took</b>.', ['taked']) },
  mixed: [
    P('What does the verb do here?', '<b>The sea was calm.</b>', ['It is an action.', 'It links.', 'It helps an -ing verb.'], 1, 'No -ing verb after it: <b>was</b> links.', { keep: true }),
    P('Which verb fits?', '<b>Right now, Cody ___ the net.</b>', ['are fixing', 'is fixing', 'were fixing'], 1, 'Now, one man: <b>is fixing</b>.'),
    P('Which word fits?', '<b>Two ___ hung on the wall.</b>', ['net\'s', 'nets', 'nets\''], 1, 'The nets own nothing: <b>nets</b>.')
  ],
  check: [
    P(PAST, '<b>Yesterday, Avrumi ___ a map.</b> (buy)', ['buyed', 'bought', 'boughted'], 1, 'Buy changes: <b>bought</b>.'),
    T('Cody catched a fish and bringed it home.', ['catched', 'bringed'], TW, 'They change: <b>caught</b> and <b>brought</b>.'),
    F(CHG, ['run', 'help', 'swim', 'open', 'take'], ['run', 'swim', 'take'], 'They change: <b>ran, swam, took</b>. Help and open just add -ed.'),
    B('Reb Shimon told the boys a story.', PB, 'Tell changes: <b>told</b>.', ['telled', 'tells'], { show: S('(last night) Reb Shimon ___ the boys a story. (tell)') }),
    W('Who is right?', '<b>Yesterday, Nosson ___ about the light.</b> (think)', ['Binyamin', 'thinked'], ['Avrumi', 'thought'], 1, 'Think changes: <b>thought</b>.', { c: ['Dovid', 'thinks'] }),
    P(PAST, '<b>Last night, we ___ fish.</b> (eat)', ['ate', 'eated', 'eatted'], 0, 'Eat changes: <b>ate</b>.'),
    T('We sanged and runned to the bell.', ['sanged', 'runned'], TW, 'They change: <b>sang</b> and <b>ran</b>.'),
    P(PAST, '<b>Last week, the crew ___ a big net.</b> (bring)', ['brang', 'bringed', 'brought'], 2, 'Bring changes: <b>brought</b>.'),
    F(CHG, ['eat', 'look', 'write', 'think', 'call'], ['eat', 'write', 'think'], 'They change: <b>ate, wrote, thought</b>. Look and call just add -ed.'),
    B('The boys swam to the boat.', PB, 'Swim changes: <b>swam</b>.', ['swimmed', 'swim'], { show: S('(yesterday) The boys ___ to the boat. (swim)') }),
    W('Who is right?', '<b>Last week, Avrumi ___ a letter.</b> (write)', ['Yehuda', 'wrote'], ['Tzvi Hirsch', 'writed'], 0, 'Write changes: <b>wrote</b>.', { c: ['Binyamin', 'writes'] }),
    B('We took the lamp upstairs.', PB, 'Take changes: <b>took</b>.', ['taked', 'take'], { show: S('(yesterday) We ___ the lamp upstairs. (take)') })
  ],
  done: { say: 'I know past verbs that change!', pic: '/pics/core-c45-b5-ch3.webp', alt: 'Reb Shimon lights the Shabbos candles in the lighthouse',
    made: 'Avrumi\'s story notes, fixed', home: 'Tell Abba three things you did today. Use sang, ate, or brought.' }
});
