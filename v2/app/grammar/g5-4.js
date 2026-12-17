/* v2/app/grammar/g5-4.js: Grammar Level 5, Lesson 4: Compound subjects and predicates (GRAM.L05.04). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 4. Our own sentences (her rule).
   One step past Level 4 (Lesson 3, which kept every item in the past tense and only found the parts): here he JOINS
   two sentences into one with a compound subject or a compound predicate, and picks the verb for two in the present.
   The rules taught (each checked against sentences that could break them):
   - A compound subject is two subjects joined by and, sharing one predicate (Dovid and Yehuda rang the bell.).
   - A compound predicate is two verbs joined by and, sharing one subject (Reb Shimon smiled and waved.).
   - Two sentences with the same predicate join their subjects; two with the same subject join their predicates.
   - Two subjects joined by and are more than one, so a now-verb has no -s (Dovid and Yehuda ring the bell.).
   Break cases kept out: subjects joined by or (the verb follows the nearer one: not taught here; or-items are past
   tense); two names that make one thing (macaroni and cheese); "and" that joins two things he did something to
   (packed a map and a cup: one verb, so never offered with "nothing is compound"); lists of three (the last comma
   is right both ways). "The boys climbed, and Reb Shimon watched." is a compound SENTENCE: used only as a decoy.
   Two-right test: every join lists both orders of the two subjects or the two verbs in alt; agreement blanks are
   all now (every day, every night), never a past blank where rang and ring both fit the story.
   Builds on: Level 5, Lesson 3: subjects and predicates. Engine: gr-unit.js. Story: Book B5, the lighthouse (Reb Shimon). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WC = 'What is compound here?', WCO = ['the subject', 'the predicate', 'nothing'];
GRU({
  id: 'gr-g5-4', code: 'GRAM.L05.04',
  skill: 'I can join two sentences with a compound subject or predicate.',
  builds: 'Level 5, Lesson 3: subjects and predicates',
  game: { game: 'switch-yard', skill: 'GRAM.L05.04' },
  alt: { 'Avrumi and Binyamin swept the floor.': ['Binyamin and Avrumi swept the floor.'],
    'Reb Shimon cooked soup and sang zemiros.': ['Reb Shimon sang zemiros and cooked soup.'],
    'Dovid and Yehuda ring the bell.': ['Yehuda and Dovid ring the bell.'],
    'Avrumi and Binyamin sweep the floor every day.': ['Binyamin and Avrumi sweep the floor every day.'],
    'Tzvi Hirsch and Dovid fed the gulls.': ['Dovid and Tzvi Hirsch fed the gulls.'],
    'Captain Turner waved and smiled.': ['Captain Turner smiled and waved.'],
    'Avrumi and Yehuda climb the stairs every night.': ['Yehuda and Avrumi climb the stairs every night.'],
    'Binyamin and Dovid washed the cups.': ['Dovid and Binyamin washed the cups.'],
    'The boys and Reb Shimon daven every morning.': ['Reb Shimon and the boys daven every morning.'],
    'Avrumi and Yehuda swam to the rocks.': ['Yehuda and Avrumi swam to the rocks.'],
    'Dovid locked the door and turned off the light.': ['Dovid turned off the light and locked the door.'] },
  photos: [['/pics/core-c45-b5-ch7.webp', 'Reb Shimon davens at sunrise; the boys asleep on the floor'], ['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys'], ['/pics/core-c45-b5-ch10.webp', 'The crew charts four accounts in the bakery back room']],
  hook: { label: 'Saying it twice', title: 'Say it once, not twice.',
    pic: '/pics/core-c45-b5-ch7.webp', alt: 'Reb Shimon davens at sunrise while the boys sleep on the floor',
    pair: [{ text: 'Dovid rang the bell. Yehuda rang the bell.' }, { text: '<b>Dovid and Yehuda</b> rang the bell.' }], point: 'Join the two subjects. Say the rest once.',
    lines: ['Dovid rang the bell. Yehuda rang the bell.', '<b>Dovid and Yehuda</b> rang the bell.'] },
  hookb: P('Which one says it once?', '', ['Dovid rang the bell. Yehuda rang it.', 'Dovid and Yehuda rang the bell.', 'Dovid rang, Yehuda rang the bell.'], 1, '<b>Dovid and Yehuda rang the bell.</b> Two subjects, one predicate.', { pay: 'Said once!' }),
  warm: [
    P('What is the simple predicate?', '<b>The boys were sleeping by the stove.</b>', ['sleeping', 'were sleeping', 'were sleeping by the stove'], 1, 'The verb <b>sleeping</b> and its helper: <b>were sleeping</b>.'),
    P('What is the simple subject?', '<b>At sunrise, the old keeper davened.</b>', ['sunrise', 'keeper', 'davened'], 1, 'Who davened? The <b>keeper</b>. <b>At sunrise</b> tells when.')
  ],
  teach: [
    { label: 'compound subject', title: 'Two subjects, one predicate', text: 'Dovid and Yehuda rang the bell.',
      steps: [['Two subjects: <b>Dovid</b> and <b>Yehuda</b>.', [0, 2], 'hA'],
        ['<b>And</b> joins them.', [1], 'hD'],
        ['They share one predicate: <b>rang the bell</b>. This is a <b>compound subject</b>.', [3, 4, 5], 'hB']],
      end: 'A compound subject: two subjects, one predicate.' },
    { label: 'compound predicate', title: 'One subject, two verbs', text: 'Reb Shimon smiled and waved.',
      steps: [['One subject: <b>Reb Shimon</b>.', [0, 1], 'hA'],
        ['Two verbs: <b>smiled</b> and <b>waved</b>, joined by and.', [2, 3, 4], 'hB'],
        ['This is a <b>compound predicate</b>.', [2, 4], 'hD']],
      end: 'A compound predicate: one subject, two verbs.' },
    { label: 'join them', title: 'Join two sentences.', text: 'Dovid rang the bell. Yehuda rang the bell. Dovid and Yehuda rang the bell.',
      steps: [['Both say the same predicate: <b>rang the bell</b>.', [1, 2, 3, 6, 7, 8], 'hB'],
        ['Join the two subjects with <b>and</b>.', [10, 11, 12], 'hA'],
        ['Say the predicate once. One sentence, no repeat.', [13, 14, 15, 16], 'hD']],
      end: 'Same predicate? Join the subjects. Same subject? Join the verbs.' },
    { label: 'the verb for two', title: 'Two boys: no -s.', text: 'Dovid rings the bell. Dovid and Yehuda ring the bell.',
      steps: [['One boy, now: <b>Dovid rings</b>.', [0, 1], 'hA'],
        ['Two boys joined by and are more than one: <b>Dovid and Yehuda ring</b>.', [5, 6, 7, 8], 'hB'],
        ['So the verb for now has no -s.', [8], 'hD']],
      end: 'Two subjects joined by and: use the verb for more than one.' }
  ],
  we: [
    W('Who is right?', '<b>Dovid and Yehuda ___ the bell every night.</b>', ['Binyamin', 'rings<br>Dovid rings the bell.'], ['Avrumi', 'ring<br>Two boys are more than one.'], 1, 'Dovid and Yehuda are two boys, more than one. The verb for now has no -s: <b>ring</b>.', { c: ['Tzvi Hirsch', 'ringing<br>It is happening now.'], hint: 'How many boys ring it?', pay: 'Avrumi got it!' }),
    P(WC, '<b>Captain Turner waved and smiled.</b>', WCO, 1, 'One subject, two verbs: <b>waved and smiled</b>. A compound predicate.', { hint: 'Count the subjects. Count the verbs.' }),
    P('Which one has a compound subject?', '', ['The boys ate, and the captain sang.', 'The boys and the captain sang.', 'The boys ate and sang.'], 1, 'Two subjects share one verb: <b>The boys and the captain sang.</b>', { hint: 'Two subjects, one verb.' }),
    B('Tzvi Hirsch and Dovid fed the gulls.', 'Join them. Say the predicate once.', 'Same predicate, so join the subjects: <b>Tzvi Hirsch and Dovid fed the gulls.</b>', ['fed'], { show: '<p class="spsent">Tzvi Hirsch fed the gulls. Dovid fed the gulls.</p>', hint: 'Who fed the gulls? Join them with and.' })
  ],
  levels: ['Level 1: what is compound?', 'Level 2: join them', 'Level 3: the verb for two'],
  L1: [
    P(WC, '<b>Avrumi and Binyamin carried the bags.</b>', WCO, 0, 'Two subjects share one verb: a compound <b>subject</b>.'),
    P(WC, '<b>Yehuda opened the hatch and looked out.</b>', WCO, 1, 'One subject, two verbs: <b>opened and looked</b>.'),
    P(WC, '<b>Yehuda opened the hatch.</b>', WCO, 2, 'One subject (Yehuda), one verb (opened): <b>nothing</b> is compound.'),
    P('Which one has a compound predicate?', '', ['Reb Shimon read, and the boys slept.', 'Reb Shimon read and slept.', 'Reb Shimon and the boys read.'], 1, 'One subject, two verbs: <b>read and slept</b>.'),
    F('Tap every sentence with a compound subject.', ['Dovid and Avrumi swam', 'Dovid swam and rested', 'The boys and the captain ate', 'The wind blew, and we ran', 'Yehuda and Binyamin laughed'], ['Dovid and Avrumi swam', 'The boys and the captain ate', 'Yehuda and Binyamin laughed'], 'Two subjects, one verb: <b>Dovid and Avrumi swam</b>, <b>The boys and the captain ate</b>, <b>Yehuda and Binyamin laughed</b>.'),
    P(WC, '<b>The wind howled, and the waves rose.</b>', ['the subject', 'the predicate', 'it is two sentences'], 2, 'Each part has its own subject and verb: <b>two sentences</b> joined with a comma and and.')
  ],
  L2: [
    B('Binyamin and Dovid washed the cups.', 'Join them. Say the predicate once.', 'Same predicate, so join the subjects.', ['washed'], { show: '<p class="spsent">Binyamin washed the cups. Dovid washed the cups.</p>' }),
    B('Yehuda folded the nets and stacked them.', 'Join them. Say the subject once.', 'Same subject, so join the verbs: <b>folded ... and stacked</b>.', ['Yehuda'], { show: '<p class="spsent">Yehuda folded the nets. Yehuda stacked them.</p>' }),
    B('Captain Turner waved and smiled.', 'Join them. Say the subject once.', 'Same subject, so join the verbs: <b>waved and smiled</b>.', ['Captain'], { show: '<p class="spsent">Captain Turner waved. Captain Turner smiled.</p>' }),
    B('Reb Shimon read the log and closed it.', 'Join them. Say the subject once.', 'Same subject, so join the verbs: <b>read ... and closed</b>.', ['Reb'], { show: '<p class="spsent">Reb Shimon read the log. Reb Shimon closed it.</p>' }),
    P('Which one joins them best?', '<b>Avrumi slept late. Dovid slept late.</b>', ['Avrumi slept late, Dovid slept late.', 'Avrumi and Dovid slept late.', 'Avrumi slept and Dovid late.'], 1, 'Same predicate, so join the subjects: <b>Avrumi and Dovid slept late.</b>'),
    P('Which one joins them best?', '<b>The boat rocked. The boat creaked.</b>', ['The boat rocked and creaked.', 'The boat and the boat rocked.', 'The boat rocked, the boat creaked.'], 0, 'Same subject, so join the verbs: <b>rocked and creaked</b>.')
  ],
  L3: [
    P('Which verb fits?', '<b>Avrumi and Yehuda ___ the stairs every night.</b>', ['climbs', 'climb', 'climbing'], 1, 'Two boys, more than one: <b>climb</b>.'),
    P('Which verb fits?', '<b>Avrumi and Yehuda are ___ the stairs now.</b>', ['climbs', 'climbing', 'climb'], 1, 'After the helper <b>are</b>: <b>are climbing</b>.'),
    P('Which verb fits?', '<b>The wind and the rain ___ the windows every winter.</b>', ['shake', 'shakes', 'shaking'], 0, 'Two things joined by and: <b>shake</b>.'),
    B('Avrumi and Yehuda climb the stairs every night.', 'Build it. Pick the right verb.', 'Two boys, more than one: <b>climb</b>.', ['climbs'], { show: '<p class="spsent">Avrumi and Yehuda / climb or climbs / the stairs every night</p>' }),
    B('The boys and Reb Shimon daven every morning.', 'Build it. Pick the right verb.', 'The boys and Reb Shimon: more than one. <b>daven</b>.', ['davens'], { show: '<p class="spsent">The boys and Reb Shimon / daven or davens / every morning</p>' }),
    P('Which verb fits?', '<b>Binyamin ___ and sings every Shabbos.</b>', ['smile', 'smiling', 'smiles'], 2, 'One boy, with two verbs: <b>smiles and sings</b>.')
  ],
  big: { label: 'Shorten Dovid\'s report', pic: '/pics/core-c45-b5-ch10.webp', alt: 'The crew charts four accounts in the bakery back room',
    lines: ['<b>Dovid\'s report on Shabbos at the lighthouse:</b>', 'Avrumi swept the floor. Binyamin swept the floor. Reb Shimon cooked soup. Reb Shimon sang zemiros. The wind howled.'],
    steps: [
      GR.find('Tap the 2 lines with the same predicate.', ['Avrumi swept the floor.', 'Binyamin swept the floor.', 'Reb Shimon cooked soup.', 'Reb Shimon sang zemiros.', 'The wind howled.'], ['Avrumi swept the floor.', 'Binyamin swept the floor.'], 'Both say <b>swept the floor</b>.', { pay: 'Same predicate!' }),
      B('Avrumi and Binyamin swept the floor.', 'Join them. Say the predicate once.', 'Join the subjects: <b>Avrumi and Binyamin swept the floor.</b>', ['swept'], { from: 'Avrumi swept the floor. Binyamin swept the floor.', to: 'Avrumi and Binyamin swept the floor.' }),
      GR.find('Tap the 2 lines with the same subject.', ['Avrumi swept the floor.', 'Reb Shimon cooked soup.', 'Reb Shimon sang zemiros.', 'The wind howled.', 'Binyamin swept the floor.'], ['Reb Shimon cooked soup.', 'Reb Shimon sang zemiros.'], 'Both start with <b>Reb Shimon</b>.'),
      B('Reb Shimon cooked soup and sang zemiros.', 'Join them. Say the subject once.', 'Join the verbs: <b>cooked soup and sang zemiros</b>.', ['Reb'], { from: 'Reb Shimon cooked soup. Reb Shimon sang zemiros.', to: 'Reb Shimon cooked soup and sang zemiros.' }),
      B('Avrumi and Binyamin sweep the floor every day.', 'Now tell what they do every day.', 'Two boys, now: <b>sweep</b>, with no -s.', ['sweeps'], { show: '<p class="spsent">Avrumi and Binyamin / sweep or sweeps / the floor every day</p>', to: 'Avrumi and Binyamin sweep the floor every day.' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Dovid and Yehuda rings the bell.</b>',
    opts: ['It needs a comma after Dovid.', 'Rings should be ring. Two boys are more than one.', 'Nothing. It is right.'], right: 1,
    why: 'Dovid and Yehuda are two boys. The verb for now has no -s: <b>ring</b>.', pay: 'Right!',
    fix: B('Dovid and Yehuda ring the bell.', 'Fix it. Build it.', 'Two boys: <b>ring</b>.', ['rings']) },
  mixed: [
    P('What is the simple predicate?', '<b>Reb Shimon has lit the lamp.</b>', ['lit', 'has lit', 'has lit the lamp'], 1, 'The verb <b>lit</b> and its helper: <b>has lit</b>.'),
    P('Who is the subject?', '<b>Hand the rope to Dovid.</b>', ['Dovid', 'you (not said)', 'the rope'], 1, 'Who must hand it? <b>You</b>. It is a command.'),
    P('What is wrong with it?', '<b>Because the wind was strong.</b>', ['It has no subject: who?', 'It has no predicate.', 'It has both. Not whole.'], 2, 'It has a subject and a verb, but what happened? It is <b>not whole</b>.')
  ],
  check: [
    P(WC, '<b>Tzvi Hirsch and Avrumi rowed out.</b>', WCO, 0, 'Two subjects, one verb: a compound <b>subject</b>.'),
    P(WC, '<b>Binyamin jumped up and cheered.</b>', WCO, 1, 'One subject, two verbs: a compound <b>predicate</b>.'),
    P(WC, '<b>The captain tied the rope.</b>', WCO, 2, 'One subject, one verb: <b>nothing</b> is compound.'),
    P('Which one has a compound predicate?', '', ['Dovid and Avrumi ran.', 'Dovid ran, and Avrumi hid.', 'Dovid ran and hid.'], 2, 'One subject, two verbs: <b>ran and hid</b>.'),
    P('Which one joins them best?', '<b>Yehuda sang. Binyamin sang.</b>', ['Yehuda and Binyamin sang.', 'Yehuda sang, Binyamin sang.', 'Yehuda sang and Binyamin.'], 0, 'Same predicate, so join the subjects.'),
    P('Which one joins them best?', '<b>Dovid opened the box. Dovid smiled.</b>', ['Dovid opened, Dovid smiled the box.', 'Dovid and Dovid smiled.', 'Dovid opened the box and smiled.'], 2, 'Same subject, so join the verbs.'),
    P('Which verb fits?', '<b>Avrumi and Dovid ___ the dishes every night.</b>', ['washes', 'wash', 'washing'], 1, 'Two boys: <b>wash</b>.'),
    P('Which verb fits?', '<b>The captain and his son are ___ the boat today.</b>', ['paint', 'paints', 'painting'], 2, 'After the helper <b>are</b>: <b>are painting</b>.'),
    P('Which verb fits?', '<b>Tzvi Hirsch ___ the logbook every day.</b>', ['read', 'reading', 'reads'], 2, 'One boy, now: <b>reads</b>.'),
    B('Avrumi and Yehuda swam to the rocks.', 'Join them. Say the predicate once.', 'Same predicate, so join the subjects.', ['swam'], { show: '<p class="spsent">Avrumi swam to the rocks. Yehuda swam to the rocks.</p>' }),
    B('Dovid locked the door and turned off the light.', 'Join them. Say the subject once.', 'Same subject, so join the verbs.', ['Dovid'], { show: '<p class="spsent">Dovid locked the door. Dovid turned off the light.</p>' }),
    W('Who is right?', '<b>The boys climbed, and Reb Shimon watched.</b> What is it?', ['Dovid', 'A compound predicate<br>It has two verbs.'], ['Tzvi Hirsch', 'Two sentences joined<br>Each part has its own subject.'], 1, 'Each part has its own subject and verb, so it is <b>two sentences</b> joined with a comma and and.', { c: ['Yehuda', 'A compound subject<br>It names the boys and Reb Shimon.'] })
  ],
  done: { say: 'I can join sentences with compound parts!', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    made: 'Dovid\'s report, made shorter', home: 'Tell what two people at home do every day. Use and.' }
});
