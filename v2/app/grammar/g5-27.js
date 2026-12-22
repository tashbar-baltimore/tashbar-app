/* v2/app/grammar/g5-27.js: Grammar Level 5, Lesson 27: Keep one time in a story (GRAM.L05.23). Seat G5-TAIL (took GR-B over 2026-12-22; plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 31. Our own sentences (her rule).
   One step past g5-26 (past, present and future): a story told in the past stays in the past; find the verb that slips and fix it.
   The rules taught (each checked against words that could break them):
   - The first verb tells the time of the story. Every next verb stays in that time.
   - A verb that slips to now (finds, opens) goes back to the past (found, opened).
   Break cases kept out: lines where a real change of time is right (Yesterday ... Tomorrow), quotes, -ing forms. A verb he picks
   or builds is an -ed verb, one of the six taught in g5-26, or was; a first verb that only sets the time may be any common past (sat, held, gave).
   Two-right test: every build is one sentence whose decoys are the now form and the will form; no time word moves. tworight.js run.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Avrumi in the check.
   Builds on: g5-26: past, present and future. Engine: gr-unit.js.
   Story: Book B4, the map in Zeidy's attic: Yehuda writes the story of the box. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TS = 'Tap the verb that slips to now.', KP = 'Which verb fits the story?', FB = 'Fix the verb. Build it.', SS = 'Stays in the past, or slips?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-27', code: 'GRAM.L05.23', shufPicks: true,
  skill: 'I can keep a story in one time.',
  builds: 'g5-26: past, present and future',
  game: { game: 'switch-yard', skill: 'GRAM.L05.23' },
  alt: { 'Zeidy gave back the box. Yehuda thanked him.': ['Zeidy gave the box back. Yehuda thanked him.'] },
  notRight: {
    'He looked at the map. Nosson came in.': 'story order: Nosson came in comes first',
    'He looked at the photo. Nosson walked in.': 'story order: Nosson walked in comes first',
    'Yehuda made a list. The boys sat down.': 'story order: The boys sat down comes first',
    'He showed Zeidy the key. Yehuda climbed down.': 'story order: Yehuda climbed down comes first',
    'He found a map. Yehuda opened the box.': 'story order: Yehuda opened the box comes first',
    'Yehuda thanked him. Zeidy gave back the box.': 'story order: Zeidy gave back the box comes first',
    'He opened the box. Zeidy smiled.': 'story order: Zeidy smiled comes first'
  },
  photos: [['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night'], ['/pics/core-c45-b4-ch6-tape.webp', 'Taping the key back under the box in the attic']],
  hook: { label: 'Stay in the past', title: 'Which one is right?',
    pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    pair: [{ text: 'Zeidy showed the photo. He smiles.' }, { text: 'Zeidy <b>showed</b> the photo. He <b>smiled</b>.' }], point: 'Showed is the past. Smiled stays in the past.',
    lines: ['Zeidy showed the photo. He smiles.', 'Zeidy showed the photo. He smiled.'] },
  hookb: P(KP, S('Yehuda climbed to the attic. He ___ a box.'), ['found', 'finds', 'will find'], 0, 'Climbed is the past. Stay there: <b>found</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which verb fits?', S('Yesterday Dovid ___ the ruler. (drop)'), ['dropped', 'droped', 'drops'], 0, 'drop: double the p. <b>dropped</b>.'),
    P('Which verb fits?', S('The box of maps ___ heavy.'), ['is', 'are', 'were'], 0, 'Cover <b>of maps</b>. The box <b>is</b>.')
  ],
  teach: [
    { label: 'first verb', title: 'The first verb sets the time', text: 'Zeidy opened the box. He finds a map.',
      steps: [['<b>opened</b>: the past. The story is in the past.', [1], 'hA'],
        ['<b>finds</b> slips to now. Fix it: <b>found</b>.', [6], 'hB']],
      end: 'A story in the past stays in the past.' },
    { label: 'check each', title: 'Check every verb', text: 'We walked to the archive. Mr. Pollack opens a book.',
      steps: [['<b>walked</b>: the past.', [1], 'hA'],
        ['<b>opens</b> slips. Fix it: <b>opened</b>.', [9], 'hB']],
      end: 'Check every verb after the first.' }
  ],
  we: [
    T('Yehuda climbed the stairs. He sees a box.', ['sees'], TS, 'climbed is the past. <b>sees</b> slips. Fix it: saw.', { hint: 'climbed is the past. Check the next verb.' }),
    P(KP, S('The boys looked at the map. Nosson ___ a ship.'), ['saw', 'sees', 'will see'], 0, 'looked is the past. Stay there: <b>saw</b>.', { hint: 'Find the first verb.' }),
    W('Who is right?', S('Zeidy came up. He ___ the key.'), ['Binyamin', '<b>took</b>.<br>came is the past, so stay there.'], ['Avrumi', '<b>takes</b>.<br>He does it right now.'], 0, 'came is the past. Stay there: <b>took</b>.', { c: ['Tzvi Hirsch', '<b>will take</b>.<br>He takes it later.'], hint: 'Find the first verb.', pay: 'Binyamin got it!' }),
    B('Zeidy smiled. He opened the box.', FB, 'smiled is the past. Stay there: <b>opened</b>.', ['opens', 'will'], { from: 'Zeidy smiled. He opens the box.', to: '*', hint: 'smiled is the past.' })
  ],
  levels: ['Level 1: find the slip', 'Level 2: fix the slip', 'Level 3: a whole story'],
  L1: [
    T('We looked at the map. Avrumi points at the harbor.', ['points'], TS, 'looked is the past. <b>points</b> slips: pointed.'),
    So(SS, ['stays', 'slips'], [['Zeidy came. He sat down.', 0], ['Zeidy came. He sits down.', 1], ['We looked. We found it.', 0], ['We looked. We find it.', 1]], 'The first verb is the past. The next one stays there.'),
    T('Abba opened the paper. Yehuda finds the ship.', ['finds'], TS, 'opened is the past. <b>finds</b> slips: found.'),
    P(KP, S('Mr. Pollack opened the book. The page ___ wet.'), ['was', 'is', 'will be'], 0, 'opened is the past. Stay there: <b>was</b>.')
  ],
  L2: [
    B('Nosson walked in. He looked at the photo.', FB, 'walked is the past. Stay there: <b>looked</b>.', ['looks', 'will'], { from: 'Nosson walked in. He looks at the photo.', to: '*' }),
    P(KP, S('We went to the archive. Mr. Pollack ___ us in.'), ['helped', 'helps', 'will help'], 0, 'went is the past. Stay there: <b>helped</b>.'),
    B('The boys sat down. Yehuda made a list.', FB, 'sat is the past. Stay there: <b>made</b>.', ['makes', 'will'], { from: 'The boys sat down. Yehuda makes a list.', to: '*' }),
    W('Who is right?', S('Zeidy held the box. He ___ to the boys.'), ['Binyamin', '<b>talked</b>.<br>held is the past, so stay there.'], ['Tzvi Hirsch', '<b>talks</b>.<br>He talks right now.'], 0, 'held is the past. Stay there: <b>talked</b>.', { c: ['Avrumi', '<b>will talk</b>.<br>He talks later.'] })
  ],
  L3: [
    T('After Havdalah, Zeidy came in. He gave back the box. Yehuda thanks him.', ['thanks'], TS, 'came, gave: the past. <b>thanks</b> slips: thanked.'),
    So(SS, ['stays', 'slips'], [['We climbed up. We found a key.', 0], ['We climbed up. We find a key.', 1], ['Nosson came. He taped the key.', 0], ['Nosson came. He tapes the key.', 1]], 'The first verb is the past. The next one stays there.'),
    B('Yehuda climbed down. He showed Zeidy the key.', FB, 'climbed is the past. Stay there: <b>showed</b>.', ['shows', 'will'], { from: 'Yehuda climbed down. He shows Zeidy the key.', to: '*' }),
    P(KP, S('The boys left the attic. They ___ to the kitchen.'), ['went', 'go', 'will go'], 0, 'left is the past. Stay there: <b>went</b>.')
  ],
  big: { label: 'Fix Yehuda\'s story', pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Taping the key back under the box in the attic',
    lines: ['<b>Yehuda\'s story, first try:</b>', 'We climbed to the attic. Nosson sees the box. I take the key. We taped it back.'],
    steps: [
      T('We climbed to the attic. Nosson sees the box.', ['sees'], TS, 'climbed is the past. <b>sees</b> slips: saw.', { pay: 'Found it!' }),
      B('Nosson saw the box.', FB, 'see changes: <b>saw</b>.', ['sees', 'seed'], { from: 'Nosson sees the box.', to: '*', pay: 'In the story!' }),
      B('I took the key.', FB, 'take changes: <b>took</b>.', ['take', 'taked'], { from: 'I take the key.', to: '*' }),
      W('Who is right?', S('We taped it back. Then we ___ down.'), ['Tzvi Hirsch', '<b>climbed</b>.<br>taped is the past, so stay there.'], ['Avrumi', '<b>climb</b>.<br>We climb right now.'], 0, 'taped is the past. Stay there: <b>climbed</b>.', { c: ['Binyamin', '<b>will climb</b>.<br>We climb later.'] })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: 'Dovid wrote: <b>We looked at the old paper. Nosson points at the ship.</b>',
    opts: ['points slips to now: pointed.', 'looked should be looks.', 'Nothing is wrong with these sentences.'], right: 0,
    why: 'looked is the past: <b>Nosson pointed at the ship.</b>', pay: 'You got it!',
    fix: B('Nosson pointed at the ship.', FB, 'looked is the past. Stay there: <b>pointed</b>.', ['points', 'will'], { from: 'Nosson points at the ship.', to: '*' }) },
  mixed: [
    P('Which verb fits?', S('Tomorrow we ___ the Rav.'), ['will ask', 'asked', 'will asked'], 0, '<b>Tomorrow</b> is later: <b>will ask</b>.'),
    P('Which verb fits?', S('Scout and the ranger ___ near.'), ['were', 'was', 'has been'], 0, 'Two subjects joined by and: <b>were</b>.'),
    P('Which verb is stronger?', S('The wind ___ the door shut. (shut it hard)'), ['slammed', 'pushed', 'touched'], 0, 'Shut hard: <b>slammed</b>.'),
    P('Which word is the subject?', S('The map in the attic was old.'), ['map', 'attic', 'the attic'], 0, 'Cover <b>in the attic</b>. The map was old.')
  ],
  check: [
    T('Zeidy sat down. He tells a story.', ['tells'], TS, 'sat is the past. <b>tells</b> slips: told.'),
    P(KP, S('We came home. Ima ___ us a snack.'), ['made', 'makes', 'will make'], 0, 'came is the past. Stay there: <b>made</b>.'),
    B('Yehuda opened the box. He found a map.', FB, 'opened is the past. Stay there: <b>found</b>.', ['finds', 'will'], { from: 'Yehuda opened the box. He finds a map.', to: '*' }),
    W('Who is right?', S('Abba turned the knob. The page ___ bigger.'), ['Avrumi', '<b>looked</b>.<br>turned is the past, so stay there.'], ['Binyamin', '<b>looks</b>.<br>It looks bigger now.'], 0, 'turned is the past. Stay there: <b>looked</b>.', { c: ['Tzvi Hirsch', '<b>will look</b>.<br>It looks bigger later.'] }),
    So(SS, ['stays', 'slips'], [['We walked in. We saw a map.', 0], ['We walked in. We see a map.', 1], ['Zeidy smiled. He hugged Yehuda.', 0], ['Zeidy smiled. He hugs Yehuda.', 1]], 'The first verb is the past. The next one stays there.'),
    T('The boys went up. Nosson finds a key. They were glad.', ['finds'], TS, 'went is the past. <b>finds</b> slips: found.'),
    P(KP, S('Mr. Pollack opened the book. He ___ a page.'), ['turned', 'turns', 'will turn'], 0, 'opened is the past. Stay there: <b>turned</b>.'),
    B('Nosson came in. He looked at the map.', FB, 'came is the past. Stay there: <b>looked</b>.', ['looks', 'will'], { from: 'Nosson came in. He looks at the map.', to: '*' }),
    T('We looked at the photo. Zeidy points at a boy.', ['points'], TS, 'looked is the past. <b>points</b> slips: pointed.'),
    P(KP, S('The boys found the key. They ___ it back.'), ['taped', 'tape', 'will tape'], 0, 'found is the past. Stay there: <b>taped</b>.'),
    B('Zeidy gave back the box. Yehuda thanked him.', FB, 'gave is the past. Stay there: <b>thanked</b>.', ['thanks', 'will'], { from: 'Zeidy gave back the box. Yehuda thanks him.', to: '*' }),
    P(KP, S('We climbed down. We ___ the attic door.'), ['closed', 'close', 'will close'], 0, 'climbed is the past. Stay there: <b>closed</b>.')
  ],
  done: { say: 'I can keep a story in one time!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    made: 'Yehuda\'s story', home: 'Tell what you did last Shabbos. Keep every verb in the past.' }
});
