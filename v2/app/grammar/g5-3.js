/* v2/app/grammar/g5-3.js: Grammar Level 5, Lesson 3: Subjects and predicates (GRAM.L05.03). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 3. Our own sentences (her rule).
   One step past Level 4 (Lesson 2, which kept out helping verbs and words before the subject): here the simple
   predicate has a helping verb (was waiting, has fixed, will ring), and the subject can come after an opening part.
   The rules taught (each checked against sentences that could break it):
   - The complete subject is all the words that tell who or what. The simple subject is its main word (a name like
     Reb Shimon or Captain Turner counts as one).
   - The complete predicate is all the words that tell what the subject does. The simple predicate is the verb,
     with its helping verb (is, are, was, were, has, have, had, will).
   - The subject is not always first (At sunset, the boys rang the bell.). Find the verb first, then ask who or what did it.
   Break cases kept out: no "not" or other word between the helping verb and the verb (has not lit, was slowly
   rocking); no questions and no "There is"; no compound subjects (Lesson 4); no subject that is two nouns where one
   names the kind (fog bell, lantern room); the complete predicate is never asked of a sentence with an opening part
   (whether "At sunset" belongs to it is a question books answer two ways).
   Two-right test: the simple predicate choices are the verb alone, the verb with its helper, and the whole predicate,
   so only one is the simple predicate; every tap of a simple subject is a two-word name (Reb Shimon), so it is one name.
   Builds on: Level 5, Lesson 2: commands and exclamations. Engine: gr-unit.js. Story: Book B5, the lighthouse (Reb Shimon). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var SP = 'What is the simple predicate?', SS = 'What is the simple subject?';
GRU({
  id: 'gr-g5-3', code: 'GRAM.L05.03', shufPicks: true,
  skill: 'I can find the subject and the predicate, even with a helping verb.',
  builds: 'Level 5, Lesson 2: commands and exclamations',
  game: { game: 'switch-yard', skill: 'GRAM.L05.03' },
  alt: { 'At noon, Captain Turner will come.': ['At noon Captain Turner will come.'] },
  photos: [['/pics/core-c45-b5-ch3.webp', 'Reb Shimon lights Shabbos candles in the lighthouse'], ['/pics/core-c45-b5-ch4.webp', 'The Shabbos meal and zemiros in the lighthouse'], ['/pics/core-c45-b5-ch8.webp', 'Reb Shimon tells his story; the old logbook on the table']],
  hook: { label: 'Friday night', title: 'Who? And what did he do?',
    pic: '/pics/core-c45-b5-ch3.webp', alt: 'Reb Shimon lights Shabbos candles in the lighthouse',
    pair: [{ text: '<b>Reb Shimon</b> lit the candles.' }, { text: '<b>Reb Shimon</b> is lighting the candles.' }], point: 'Who: Reb Shimon. What he does: lit, or is lighting.',
    lines: ['<b>Reb Shimon</b> lit the candles.', '<b>Reb Shimon</b> is lighting the candles.'] },
  hookb: P('Which words tell what he is doing?', '<b>Reb Shimon is lighting the candles.</b>', ['is lighting', 'the candles', 'Reb Shimon'], 0, 'He <b>is lighting</b> them. <b>Is</b> helps the verb.', { pay: 'Is lighting!' }),
  warm: [
    P('Who is the subject?', '<b>Pour the grape juice.</b>', ['the grape juice', 'you (not said)', 'pour'], 1, 'Who must pour it? <b>You</b>. It is a command.'),
    P('Yehuda is amazed. Which end mark?', '<b>What a bright flame that is ___</b>', ['.', '?', '!'], 2, 'It does not ask. It shows feeling: <b>!</b>')
  ],
  teach: [
    { label: 'the two parts', title: 'Complete and simple', text: 'The tall keeper lit the lamp.',
      steps: [['The <b>complete subject</b> is all the words that tell who: <b>The tall keeper</b>.', [0, 1, 2], 'hA'],
        ['The <b>simple subject</b> is its main word: <b>keeper</b>.', [2], 'hD'],
        ['The <b>predicate</b> tells what he did: <b>lit the lamp</b>. The verb is <b>lit</b>.', [3, 4, 5], 'hB']],
      end: 'The simple subject is the main word. The simple predicate is the verb.' },
    { label: 'helping verbs', title: 'A helping verb counts too.', text: 'The boys were waiting for the boat.',
      steps: [['The predicate: <b>were waiting for the boat</b>.', [2, 3, 4, 5, 6], 'hB'],
        ['<b>Were</b> helps the verb <b>waiting</b>.', [2], 'hA'],
        ['The simple predicate is both words: <b>were waiting</b>.', [2, 3], 'hD']],
      end: 'Is, are, was, were, has, have, had, will: they can help a verb.' },
    { label: 'subject not first', title: 'The subject is not always first.', text: 'At sunset, the boys rang the bell.',
      steps: [['Find the verb first: <b>rang</b>.', [5], 'hB'],
        ['Ask: who rang? <b>The boys</b>. That is the subject.', [3, 4], 'hA'],
        ['<b>At sunset</b> tells when. It is not the subject.', [0, 1], 'hD']],
      end: 'Find the verb. Then ask who or what did it.' },
    { label: 'names', title: 'A name is one subject.', text: 'Reb Shimon is lighting the candles.',
      steps: [['Who is lighting? <b>Reb Shimon</b>. A name of two words is one subject.', [0, 1], 'hA'],
        ['The simple predicate: <b>is lighting</b>.', [2, 3], 'hB'],
        ['The rest tells more: <b>the candles</b>.', [4, 5], 'hD']],
      end: 'A two-word name is one simple subject.' }
  ],
  we: [
    W(SP, '<b>The boys were sleeping on the floor.</b>', ['Avrumi', 'sleeping<br>It is the action word.'], ['Tzvi Hirsch', 'were sleeping<br>The helping verb counts too.'], 1, 'The verb is <b>sleeping</b>, and <b>were</b> helps it. The simple predicate is <b>were sleeping</b>. All of it, with <b>on the floor</b>, is the complete predicate.', { c: ['Dovid', 'were sleeping on the floor<br>It is all of the predicate.'], hint: 'Is there a helping verb? Is the rest part of it?', pay: 'Tzvi Hirsch got it!' }),
    T('After the meal, Captain Turner told a story.', ['Captain', 'Turner'], 'Tap the simple subject.', 'Find the verb: <b>told</b>. Who told? <b>Captain Turner</b>. A name is one subject.', { hint: 'Find the verb. Who did it?' }),
    T('The candles were glowing on the table.', ['were', 'glowing'], 'Tap the simple predicate.', 'The verb <b>glowing</b> and its helper <b>were</b>: <b>were glowing</b>.', { hint: 'Find the verb and its helper.' }),
    P('What is the complete subject?', '<b>At noon, the tired crew ate lunch.</b>', ['At noon', 'the tired crew', 'the tired crew ate lunch'], 1, 'Who ate? <b>the tired crew</b>. <b>At noon</b> tells when.', { hint: 'Who ate?' })
  ],
  levels: ['Level 1: find the subject', 'Level 2: find the verb and its helper', 'Level 3: both parts'],
  L1: [
    P(SS, '<b>The brave captain steered the boat.</b>', ['brave', 'captain', 'steered'], 1, 'Who steered? The <b>captain</b>. Brave tells what kind.'),
    T('Captain Turner shook hands with the boys.', ['Captain', 'Turner'], 'Tap the simple subject.', 'Who shook hands? <b>Captain Turner</b>. A name counts as one.'),
    P(SS, '<b>After supper, the boys sang zemiros.</b>', ['supper', 'boys', 'zemiros'], 1, 'Who sang? The <b>boys</b>. <b>After supper</b> tells when.'),
    T('In the morning, Reb Shimon davened by the window.', ['Reb', 'Shimon'], 'Tap the simple subject.', 'Find the verb: <b>davened</b>. Who davened? <b>Reb Shimon</b>.'),
    P('What is the complete subject?', '<b>The old gray boat rocked all night long.</b>', ['boat', 'The old gray boat', 'rocked all night long'], 1, 'All the words that tell what rocked: <b>The old gray boat</b>.'),
    P(SS, '<b>Before dawn, the little boat came back.</b>', ['dawn', 'little', 'boat'], 2, 'What came back? The <b>boat</b>. <b>Before dawn</b> tells when.')
  ],
  L2: [
    T('The waves were crashing on the rocks.', ['were', 'crashing'], 'Tap the simple predicate.', 'The verb <b>crashing</b> and its helper: <b>were crashing</b>.'),
    T('Reb Shimon is lighting the lamp.', ['is', 'lighting'], 'Tap the simple predicate.', 'The verb <b>lighting</b> and its helper: <b>is lighting</b>.'),
    T('The boys will ring the bell at sunset.', ['will', 'ring'], 'Tap the simple predicate.', 'The verb <b>ring</b> and its helper: <b>will ring</b>.'),
    P(SP, '<b>Dovid has fixed the radio.</b>', ['fixed', 'has fixed', 'has fixed the radio'], 1, 'The verb <b>fixed</b> and its helper <b>has</b>: <b>has fixed</b>.'),
    P(SP, '<b>The boat was rocking all night.</b>', ['was rocking all night', 'rocking', 'was rocking'], 2, 'The verb <b>rocking</b> and its helper <b>was</b>: <b>was rocking</b>.'),
    P(SP, '<b>Yehuda carried the bags.</b>', ['carried', 'bags', 'carried the bags'], 0, 'There is no helper here. The verb is <b>carried</b>.')
  ],
  L3: [
    P('What is the complete predicate?', '<b>The boys were watching the green light.</b>', ['were watching', 'were watching the green light', 'The boys were watching the green light'], 1, 'All the words that tell what the boys did: <b>were watching the green light</b>.'),
    T('The small green boat was coming closer.', ['The', 'small', 'green', 'boat'], 'Tap the complete subject.', 'All the words that tell what was coming: <b>The small green boat</b>.'),
    T('At dawn, the tired boys were sleeping.', ['the', 'tired', 'boys'], 'Tap the complete subject.', 'Who were sleeping? <b>the tired boys</b>. <b>At dawn</b> tells when.'),
    B('Reb Shimon was climbing the stairs.', 'Build it. Use the right helper.', 'One man: <b>was climbing</b>. The simple predicate is <b>was climbing</b>.', ['were'], { show: '<p class="spsent">Reb Shimon ___ climbing the stairs.</p>' }),
    P('What is the complete predicate?', '<b>Captain Turner will tow the boat home.</b>', ['Captain Turner will tow the boat home', 'will tow', 'will tow the boat home'], 2, 'All the words that tell what he will do: <b>will tow the boat home</b>.'),
    P(SP, '<b>Before Shabbos, the crew had cleaned the boat.</b>', ['cleaned', 'had cleaned', 'Before Shabbos'], 1, 'The verb <b>cleaned</b> and its helper <b>had</b>: <b>had cleaned</b>.')
  ],
  big: { label: 'Read the old logbook', pic: '/pics/core-c45-b5-ch8.webp', alt: 'Reb Shimon tells his story; the old logbook lies on the table',
    lines: ['<b>The 1904 logbook, one page:</b>', 'At dawn, the old keeper was cleaning his lamp. A steamship was passing the light. Captain Turner will come at noon.'],
    steps: [
      T('At dawn, the old keeper was cleaning his lamp.', ['was', 'cleaning'], 'Tap the simple predicate.', 'The verb <b>cleaning</b> and its helper: <b>was cleaning</b>.', { pay: 'Was cleaning!' }),
      T('At dawn, the old keeper was cleaning his lamp.', ['the', 'old', 'keeper'], 'Tap the complete subject.', 'Who was cleaning? <b>the old keeper</b>. <b>At dawn</b> tells when.'),
      P(SP, '<b>A steamship was passing the light.</b>', ['passing', 'was passing', 'was passing the light'], 1, 'The verb and its helper: <b>was passing</b>.'),
      B('At noon, Captain Turner will come.', 'Start the line with At noon.', 'The subject is still <b>Captain Turner</b>. <b>At noon</b> tells when.', ['coming'], { from: 'Captain Turner will come at noon.', to: 'At noon, Captain Turner will come.' }),
      B('Two boys were reading the log.', 'Add a line. Use the right helper.', 'Subject: <b>Two boys</b>. Simple predicate: <b>were reading</b>.', ['was'], { to: '*', show: '<p class="spsent">Two boys ___ reading the log.</p>' })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: In <b>The boat was rocking.</b> the simple predicate is <b>rocking</b>.',
    opts: ['Nothing. Rocking is the verb.', 'It needs its helper: was rocking.', 'It is the boat. That is what rocked.'], right: 1,
    why: '<b>Was</b> helps the verb. The simple predicate is <b>was rocking</b>.', pay: 'Right!',
    fix: T('The boat was rocking.', ['was', 'rocking'], 'Tap the simple predicate.', 'The verb and its helper: <b>was rocking</b>.') },
  mixed: [
    P('What kind is it?', '<b>How quiet the bay is tonight</b>', ['Command', 'Exclamation', 'Question'], 1, 'It does not ask. It shows feeling. It is an <b>exclamation</b>.'),
    P('What is wrong with it?', '<b>Rang the fog bell twice.</b>', ['It has no subject: who?', 'It has no predicate.', 'It has both. Not whole.'], 0, 'Who rang it? It has <b>no subject</b>.'),
    P('Which one is a compound sentence?', '', ['The boys ate and sang zemiros.', 'The boys ate, and Reb Shimon sang.', 'The boys and Reb Shimon sang zemiros.'], 1, 'Two whole sentences joined with a comma and <b>and</b>.')
  ],
  check: [
    P(SS, '<b>The kind old keeper smiled.</b>', ['kind', 'smiled', 'keeper'], 2, 'Who smiled? The <b>keeper</b>. Kind and old tell about him.'),
    P(SS, '<b>After the storm, the boys ran outside.</b>', ['storm', 'boys', 'outside'], 1, 'Who ran? The <b>boys</b>. <b>After the storm</b> tells when.'),
    T('At sunrise, Reb Shimon opened the window.', ['Reb', 'Shimon'], 'Tap the simple subject.', 'Find the verb: <b>opened</b>. Who opened it? <b>Reb Shimon</b>.'),
    T('The boys are folding the blankets.', ['are', 'folding'], 'Tap the simple predicate.', 'The verb <b>folding</b> and its helper: <b>are folding</b>.'),
    T('Tzvi Hirsch will steer the boat.', ['will', 'steer'], 'Tap the simple predicate.', 'The verb <b>steer</b> and its helper: <b>will steer</b>.'),
    P(SP, '<b>Avrumi has packed his bag.</b>', ['packed', 'has packed', 'has packed his bag'], 1, 'The verb <b>packed</b> and its helper: <b>has packed</b>.'),
    P(SP, '<b>Dovid swept the floor.</b>', ['swept', 'swept the floor', 'floor'], 0, 'No helper here. The verb is <b>swept</b>.'),
    P('What is the complete subject?', '<b>Before lunch, the whole crew davened.</b>', ['Before lunch', 'the whole crew', 'the whole crew davened'], 1, 'All the words that tell who davened: <b>the whole crew</b>.'),
    P('What is the complete predicate?', '<b>The workboat was waiting at the dock.</b>', ['was waiting', 'The workboat was waiting at the dock', 'was waiting at the dock'], 2, 'All the words that tell what it was doing: <b>was waiting at the dock</b>.'),
    T('The tired captain was drinking hot tea.', ['The', 'tired', 'captain'], 'Tap the complete subject.', 'All the words that tell who was drinking: <b>The tired captain</b>.'),
    W(SS, '<b>In the evening, the keeper wrote in the log.</b>', ['Yehuda', 'evening<br>It comes first.'], ['Binyamin', 'log<br>He wrote in it.'], 2, 'Find the verb: <b>wrote</b>. Who wrote? The <b>keeper</b>. <b>In the evening</b> tells when.', { c: ['Avrumi', 'keeper<br>He is the one who wrote.'] }),
    B('Captain Turner was waving.', 'Build it. Use the right helper.', 'One man: <b>was waving</b>.', ['were'], { show: '<p class="spsent">Captain Turner ___ waving.</p>' })
  ],
  done: { say: 'I can find the subject and the predicate!', pic: '/pics/core-c45-b5-ch4.webp', alt: 'The Shabbos meal and zemiros in the lighthouse',
    made: 'The logbook page, read', home: 'At supper, say a sentence with was or will. Find its verb.' }
});
