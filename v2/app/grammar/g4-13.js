/* v2/app/grammar/g4-13.js: Grammar Level 4, Lesson 13: Past, present and future (GRAM.L04.12). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - Past: it already happened. Many verbs add -ed (visited); some change (find, found; write, wrote; take, took).
   - Present: it happens now or every day (reads, sings; one person adds -s).
   - Future: it has not happened yet: will plus the verb (will visit).
   Every blank has a time word (yesterday, now, every day, tomorrow, next week), so the answer comes from the meaning.
   Left out on purpose: read (past and present look the same), "is going to", "Tomorrow we visit" (a present that means
   the future), helping verbs other than will (Lesson 14). Wrong past forms are made-up words (finded, writed), never real
   words. Builds on: Level 4, Lesson 12: action verbs.
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (1904 then, the boys today). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var T3 = ['Past', 'Present', 'Future'];
var WHEN = 'When does it happen?';
var SORTT = 'Sort: past, present or future?';
var FITV = 'Which verb fits?';
var TIMEB = 'Build it. Use the time word.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Tomorrow we will visit the shul.":["We will visit the shul tomorrow."],"Yesterday we took the bus.":["We took the bus yesterday."],"Tomorrow Zeidy will show us.":["Zeidy will show us tomorrow."],"Now Yehuda writes the date.":["Yehuda writes the date now."],"Tomorrow we will visit the harbor.":["We will visit the harbor tomorrow."],"Tomorrow we will ask Zeidy.":["We will ask Zeidy tomorrow."],"Yesterday we found the old shul.":["We found the old shul yesterday."],"Tomorrow we will open the box.":["We will open the box tomorrow."],"Yesterday Avrumi found the street.":["Avrumi found the street yesterday."]},
  id: 'gr-g4-13', shufPicks: true, code: 'GRAM.L04.12',
  skill: 'I can tell if a verb shows past, present or future.',
  builds: 'Level 4, Lesson 12: action verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L04.12' },
  alt: { 'Tomorrow we will ask Zeidy.': ['Tomorrow we will tell Zeidy.'] },
  photos: [['/pics/core-c45-b4-cover.webp', 'In the attic, Yehuda points to the star on the old map as Zeidy thinks'], ['/pics/core-c45-b4-ch3-microfilm.webp', 'The boys read a 1904 newspaper on microfilm'], ['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night']],
  hook: { label: 'Then, now, later', title: 'When did it <em>happen</em>?',
    pic: '/pics/core-c45-b4-cover.webp', alt: 'In the attic, Yehuda points to the star on the old map as Zeidy thinks',
    pair: [{ text: 'In 1904, a fire <b>burned</b> the city.' }, { text: 'Tomorrow, the boys <b>will visit</b> the harbor.' }], point: 'A verb shows when: in the past, now, or later.',
    lines: ['In 1904, a fire <b>burned</b> the city. That is the past.', 'Today, Yehuda <b>reads</b> about it. That is now.', 'Tomorrow, the boys <b>will visit</b> the harbor.'] },
  hookb: P('When did the fire burn?', '<b>In 1904, a fire burned the city.</b>', ['Now', 'Later', 'In the past'], 2, '1904 was long ago. <b>Burned</b> is the past.', { keep: true, pay: 'The past!' }),
  warm: [
    P('Which word is the action verb?', '<b>Nosson wondered about the newspaper.</b>', ['Nosson', 'wondered', 'newspaper'], 1, 'He did it in his mind: <b>wondered</b>.'),
    P('Which word fits?', '<b>The ___ bike was red.</b> (one boy)', ['boys', 'boy\'s', 'boys\''], 1, 'One owner: <b>boy\'s</b>.')
  ],
  teach: [
    { label: 'past', title: 'The <em>past</em>: it already happened.', text: 'Yesterday the boys visited the archive.',
      steps: [['<b>Yesterday</b>: it already happened.', [0], 'hA'], ['Many past verbs end in <b>-ed</b>: <b>visited</b>.', [3], 'hD'], ['Some change: find becomes <b>found</b>, write becomes <b>wrote</b>.', []]],
      end: 'Past: add -ed, or the word changes.' },
    { label: 'present', title: 'The <em>present</em>: it happens now.', text: 'Now Yehuda reads the old news.',
      steps: [['<b>Now</b>: it is happening today.', [0], 'hA'], ['<b>Reads</b> is the present.', [2], 'hD'], ['One person gets <b>-s</b>: he reads.', [2], 'hB']],
      end: 'Present: it happens now, or every day.' },
    { label: 'future', title: 'The <em>future</em>: will plus a verb.', text: 'Tomorrow we will visit the harbor.',
      steps: [['<b>Tomorrow</b>: it has not happened yet.', [0], 'hA'], ['Future: <b>will</b> plus a verb.', [2, 3], 'hD'], ['<b>Will visit</b>: no -ed, no -s.', [3], 'hB']],
      end: 'Future: will plus the verb.' }
  ],
  we: [
    So(SORTT, T3, [['the fire burned', 0], ['we will look', 2], ['Zeidy sings', 1], ['Yehuda found it', 0]], 'Past: <b>burned, found</b>. Present: <b>sings</b>. Future: <b>will look</b>.', { hint: 'Already, now, or not yet?' }),
    P(FITV, '<b>Yesterday, Avrumi ___ a map.</b>', ['draws', 'drew', 'will draw'], 1, 'Yesterday: the past. Draw becomes <b>drew</b>.', { hint: 'Did it already happen?' }),
    B('Tomorrow we will visit the shul.', 'Build it. Make it the future.', 'Tomorrow: the future. <b>Will visit</b>.', ['visited', 'visits'], { show: S('Tomorrow we ___ the shul. (visit)'), hint: 'Future: will plus the verb.' }),
    W('Who is right?', '<b>Last week, Zeidy ___ the box.</b>', ['Tzvi Hirsch', 'opened'], ['Dovid', 'opens'], 0, 'Last week: the past. <b>Opened</b>.', { c: ['Yehuda', 'will open'], pay: 'Tzvi Hirsch got it!' })
  ],
  levels: ['Level 1: when does it happen?', 'Level 2: pick the verb', 'Level 3: build it with the time'],
  L1: [
    P(WHEN, '<b>Zeidy wrote the date.</b>', T3, 0, '<b>Wrote</b> is a changed word: write, wrote. Past.', { keep: true }),
    P(WHEN, '<b>The boys will find the shul.</b>', T3, 2, '<b>Will find</b>: it has not happened yet. Future.', { keep: true }),
    P(WHEN, '<b>Yehuda opens the newspaper.</b>', T3, 1, '<b>Opens</b>: it is happening now. Present.', { keep: true }),
    So(SORTT, T3, [['the boys looked', 0], ['Dovid will ask', 2], ['Nosson listens', 1], ['we took notes', 0]], 'Past: <b>looked, took</b>. Present: <b>listens</b>. Future: <b>will ask</b>.'),
    P(WHEN, '<b>Avrumi found the street.</b>', T3, 0, '<b>Found</b> is a changed word: find, found. Past.', { keep: true }),
    So(SORTT, T3, [['Zeidy will tell', 2], ['the archivist helps', 1], ['the lock broke', 0], ['we will wait', 2]], 'Past: <b>broke</b>. Present: <b>helps</b>. Future: <b>will tell, will wait</b>.')
  ],
  L2: [
    P(FITV, '<b>Tomorrow, the crew ___ the harbor.</b>', ['visited', 'visiting', 'will visit'], 2, 'Tomorrow: the future. <b>Will visit</b>.'),
    P(FITV, '<b>Yesterday, Nosson ___ a letter.</b>', ['wrote', 'writes', 'writed'], 0, 'Yesterday: the past. Write becomes <b>wrote</b>.'),
    P(FITV, '<b>Now, Zeidy ___ the old song.</b>', ['sang', 'sings', 'will sing'], 1, 'Now: the present. <b>Sings</b>.'),
    P(FITV, '<b>Last night, we ___ the key.</b>', ['find', 'finded', 'found'], 2, 'Last night: the past. Find becomes <b>found</b>.'),
    P(FITV, '<b>Next week, Avrumi ___ a new map.</b>', ['will draw', 'drew', 'drawing'], 0, 'Next week: the future. <b>Will draw</b>.'),
    P(FITV, '<b>Every day, Dovid ___ his notes.</b>', ['checked', 'checks', 'will check'], 1, 'Every day: the present. <b>Checks</b>.')
  ],
  L3: [
    B('Yesterday we took the bus.', TIMEB, 'Yesterday: the past. Take becomes <b>took</b>.', ['take', 'taked'], { show: S('Yesterday we ___ the bus. (take)') }),
    B('Tomorrow Zeidy will show us.', TIMEB, 'Tomorrow: the future. <b>Will show</b>.', ['showed', 'showing'], { show: S('Tomorrow Zeidy ___ us. (show)') }),
    B('Now Yehuda writes the date.', TIMEB, 'Now: the present. <b>Writes</b>.', ['wrote', 'writed'], { show: S('Now Yehuda ___ the date. (write)') }),
    B('Last night the boys found a clue.', TIMEB, 'Last night: the past. Find becomes <b>found</b>.', ['finded', 'finds'], { show: S('Last night the boys ___ a clue. (find)') }),
    B('Next week we will ask the archivist.', TIMEB, 'Next week: the future. <b>Will ask</b>.', ['asked', 'asks'], { show: S('Next week we ___ the archivist. (ask)') }),
    B('Every day Avrumi draws a map.', TIMEB, 'Every day: the present. <b>Draws</b>.', ['drew', 'drawed'], { show: S('Every day Avrumi ___ a map. (draw)') })
  ],
  big: { label: 'Fix the report', pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'The boys read a 1904 newspaper on microfilm',
    lines: ['<b>Yehuda\'s report:</b>', 'In 1904 a fire burns the city. A young man carry a box. Today we read about it. Tomorrow we visited the harbor.'],
    steps: [
      T('In 1904 a fire burns the city. A young man carry a box. Today we read about it. Tomorrow we visited the harbor.', ['burns', 'carry', 'visited'], 'Tap the 3 verbs in the wrong time.', '1904 is the past: <b>burned, carried</b>. Tomorrow is the future: <b>will visit</b>.', { pay: 'All three!' }),
      B('In 1904 a fire burned the city.', 'Fix it. 1904 is the past.', '1904 is the past: <b>burned</b>.', ['burns', 'burn'], { from: 'In 1904 a fire burns the city.', to: 'In 1904 a fire burned the city.' }),
      B('A young man carried a box.', 'Fix it. Make it the past.', 'The past: <b>carried</b>.', ['carry', 'carries'], { from: 'A young man carry a box.', to: 'A young man carried a box.' }),
      B('Tomorrow we will visit the harbor.', 'Fix it. Make it the future.', 'Tomorrow: <b>will visit</b>.', ['visited', 'visits'], { from: 'Tomorrow we visited the harbor.', to: 'Tomorrow we will visit the harbor.' }),
      B('Tomorrow we will ask Zeidy.', 'Add a line about tomorrow.', 'Tomorrow: the future. <b>Will</b> plus a verb.', ['asked', 'asks'], { to: '*', show: S('Tomorrow we ___ Zeidy. (ask)') })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>Yesterday we finded the old shul.</b>',
    opts: ['Find changes in the past. It should be found.', 'It should be will find.', 'Nothing is wrong with it.'], right: 0,
    why: 'Find changes in the past: <b>Yesterday we found the old shul.</b>', pay: 'Found!',
    fix: B('Yesterday we found the old shul.', 'Fix it. Build it.', 'Find becomes <b>found</b>.', ['finded', 'find']) },
  mixed: [
    P('Which word is the action verb?', '<b>Binyamin guessed the answer.</b>', ['Binyamin', 'guessed', 'answer'], 1, 'He did it in his mind: <b>guessed</b>.'),
    P('Which word fits?', '<b>Zeidy kept three ___.</b>', ['photo\'s', 'photos', 'photos\''], 1, 'The photos own nothing: <b>photos</b>.'),
    P('Which word fits?', '<b>Stay inside ___ the rain stops.</b>', ['until', 'but', 'or'], 0, 'Stay there up to the time it stops: <b>until</b>.')
  ],
  check: [
    P(WHEN, '<b>The boys will ask Zeidy.</b>', T3, 2, '<b>Will ask</b>: not yet. Future.', { keep: true }),
    P(FITV, '<b>Yesterday, Yehuda ___ the lid.</b>', ['lifts', 'lifted', 'will lift'], 1, 'Yesterday: the past. <b>Lifted</b>.'),
    So(SORTT, T3, [['Avrumi drew', 0], ['Nosson will call', 2], ['Zeidy sings', 1], ['the boys ran', 0]], 'Past: <b>drew, ran</b>. Present: <b>sings</b>. Future: <b>will call</b>.'),
    B('Tomorrow we will open the box.', TIMEB, 'Tomorrow: the future. <b>Will open</b>.', ['opened', 'opens'], { show: S('Tomorrow we ___ the box. (open)') }),
    W('Who is right?', '<b>Last night, Dovid ___ a note.</b>', ['Yehuda', 'wrote'], ['Binyamin', 'writes'], 0, 'Last night: the past. <b>Wrote</b>.', { c: ['Avrumi', 'will write'] }),
    P(FITV, '<b>Every day, Zeidy ___ a song.</b>', ['sang', 'will sing', 'sings'], 2, 'Every day: the present. <b>Sings</b>.'),
    P(WHEN, '<b>Nosson took the key.</b>', T3, 0, '<b>Took</b> is a changed word: take, took. Past.', { keep: true }),
    P(FITV, '<b>Next week, the boys ___ the harbor.</b>', ['will visit', 'visited', 'visits'], 0, 'Next week: the future. <b>Will visit</b>.'),
    So(SORTT, T3, [['we will wait', 2], ['the archivist helps', 1], ['Yehuda found it', 0], ['the box broke', 0]], 'Past: <b>found, broke</b>. Present: <b>helps</b>. Future: <b>will wait</b>.'),
    B('Yesterday Avrumi found the street.', TIMEB, 'Yesterday: the past. Find becomes <b>found</b>.', ['finded', 'finds'], { show: S('Yesterday Avrumi ___ the street. (find)') }),
    W('Who is right?', '<b>Tomorrow, Zeidy ___ us the shul.</b>', ['Avrumi', 'showed'], ['Dovid', 'will show'], 1, 'Tomorrow: the future. <b>Will show</b>.', { c: ['Yehuda', 'showing'] }),
    P(WHEN, '<b>Dovid checks his notes.</b>', T3, 1, '<b>Checks</b>: it happens now. Present.', { keep: true })
  ],
  done: { say: 'I can show when it happens!', pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    made: 'Yehuda\'s report, fixed', home: 'Tell one thing you did, do, and will do.' }
});
