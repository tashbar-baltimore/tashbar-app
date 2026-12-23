/* v2/app/grammar/g2-6.js: Grammar Grade 2, Lesson 6: Joining two subjects or two predicates with "and".
   SOURCE: skill and order from her grammar books (Grade 3 book lessons 10, 13 and 30: Multiword Subjects, Compound Predicates, Combining Sentences). Our own sentences (her rule).
   The rule taught: when two sentences share a part, say that part once and join the other parts with "and".
   Same predicate: join the subjects (Eli and Shmuli sold plums). Same subject: join the predicates (Abba baked buns and sliced plums).
   Builds on: Lesson 5, predicates (and Lesson 4, subjects). Engine: gr-unit.js. Story: Shmuli and Eli's snack stand. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var SP = ['the subject (naming part)', 'the predicate (telling part)', 'Neither. Every word is different.'],   /* a third choice longer than both (MISTAKES 7c) */ JN = ['Joined subjects', 'Joined predicates'];
var two = function (a, b) { return '<p class="spsent">' + a + '<br>' + b + '</p>'; };
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {},
  notRight: {"Abba sold them and baked buns.":"them comes before the buns it means"},
  oneOrder: {"We set up and sold plums.":"time order: they set up first"},
  id: 'gr-g2-6', code: 'GRAM.L02.06',
  alt: { 'Eli and Shmuli wiped the stand.': ['Shmuli and Eli wiped the stand.'], 'The boys and Zeidy cheered.': ['Zeidy and the boys cheered.'], 'Eli counted the coins and smiled.': ['Eli smiled and counted the coins.'],
    'Abba and Zeidy bought buns.': ['Zeidy and Abba bought buns.'], 'The plums and buns sold fast.': ['The buns and plums sold fast.'], 'Shmuli and Eli waved.': ['Eli and Shmuli waved.'], 'Abba and Zeidy laughed.': ['Zeidy and Abba laughed.'],
    'Eli sold plums and buns.': ['Eli sold buns and plums.'], 'Shmuli and Abba carried the stand.': ['Abba and Shmuli carried the stand.'], 'Zeidy paid and took a plum.': ['Zeidy took a plum and paid.'], 'Eli and Zeidy shared a bun.': ['Zeidy and Eli shared a bun.'], 'Shmuli swept the floor and sat down.': ['Shmuli sat down and swept the floor.'],
    'Eli and Zeidy cheered.': ['Zeidy and Eli cheered.', 'Abba and Zeidy cheered.', 'Zeidy and Abba cheered.', 'Eli and Abba cheered.', 'Abba and Eli cheered.'] },
  skill: 'I can join two sentences with and.',
  builds: 'Lesson 5: predicates',
  photos: [['/pics/g1-snack-p1.webp', 'Two boys carry a wooden snack stand through a courtyard'], ['/pics/g1-snack-p2.webp', 'One boy holds up a plum and the other holds a bun at the stand'], ['/pics/g1-snack-p8.webp', 'Happy boys eat plums and buns at the stand']],
  hook: { label: 'The snack stand', title: 'Join with and.',
    pic: '/pics/g1-snack-cover.webp', alt: 'Two smiling boys stand behind their snack stand',
    pair: [{ text: 'Eli <b>sold plums</b>. Shmuli <b>sold plums</b>.' }, { text: 'Eli <b>and</b> Shmuli sold plums.' }], point: 'Both boys sold plums. Join the names with and.',
    lines: ['Abba wrote: <b>Eli sold plums. Shmuli sold plums.</b>', 'That says <b>sold plums</b> two times!', 'Today: join them with <b>and</b>.'] },
  hookb: P('Which one says <b>sold plums</b> only one time?', '', ['Eli and Shmuli sold plums.', 'Eli sold plums and Shmuli sold plums.', 'Eli sold plums. Shmuli sold plums.'], 0, 'Join the two names: <b>Eli and Shmuli</b>. Say <b>sold plums</b> once.', { pay: 'One smooth sentence!' }),
  warm: [
    T('The two boys carried the stand.', ['carried', 'the', 'stand'], 'Tap every word of the predicate.', 'What did the boys do? <b>carried the stand</b>.'),
    So('Sort: subject or predicate?', ['Subject (who or what)', 'Predicate (does or is)'], [['A big plum', 0], ['fell off', 1], ['Zeidy', 0], ['picked it up', 1]], 'Predicates: <b>fell off, picked it up</b>.')
  ],
  teach: [
    { label: 'join the subjects', title: 'Same telling part? Join the <em>subjects</em>.', text: 'Eli and Shmuli sold plums.',
      steps: [['Two sentences: Eli sold plums. Shmuli sold plums.', []], ['Both say <b>sold plums</b>. Say the same part one time.', [3, 4], 'hB'], ['Join the two subjects with <b>and</b>.', [0, 1, 2], 'hA']],
      end: 'Same predicate? Join the subjects with and.' },
    { label: 'join the predicates', title: 'Same naming part? Join the <em>predicates</em>.', text: 'Abba baked buns and sliced plums.',
      steps: [['Two sentences: Abba baked buns. Abba sliced plums.', []], ['Both are about <b>Abba</b>. Say him once.', [0], 'hA'], ['Join the two predicates with <b>and</b>.', [1, 2, 3, 4, 5], 'hB']],
      end: 'Same subject? Join the predicates with and.' },
    { label: 'find the repeat', title: 'First find the part that <em>repeats</em>.', text: 'Zeidy smiled and waved.',
      steps: [['Zeidy smiled. Zeidy waved.', []], ['What repeats? <b>Zeidy</b>, the subject.', [0], 'hA'], ['Keep it once. Join the rest: <b>smiled and waved</b>.', [1, 2, 3], 'hB']],
      end: 'Find the repeat. Keep it once. Join the rest with and.' }
  ],
  we: [
    P('Which part is the same?', two('Eli wiped the stand.', 'Shmuli wiped the stand.'), SP, 1, 'Both say <b>wiped the stand</b>. The predicate is the same. Join the subjects.', { hint: 'Which words show up twice?' }),
    W('Who joined them right? Who\'s right?', two('Abba came.', 'Zeidy came.'), ['Avi', 'Abba came and Zeidy.'], ['Dovid', 'Abba and Zeidy came.'], 1, 'Join the subjects: <b>Abba and Zeidy</b>. Then say <b>came</b> once.', { hint: 'Put the two names together.', pay: 'Dovid joined the subjects!' }),
    B('Eli and Shmuli wiped the stand.', 'Join them with and. Build it.', 'Join the subjects: <b>Eli and Shmuli wiped the stand.</b>', ['wiped'], { show: two('Eli wiped the stand.', 'Shmuli wiped the stand.'), hint: 'Start with the two names.' }),
    T('Zeidy tasted a plum and laughed.', ['tasted', 'laughed'], 'Tap the two actions Zeidy did.', 'Zeidy <b>tasted</b> a plum <b>and laughed</b>. Two predicates, one subject.', { hint: 'What did Zeidy do?' })
  ],
  levels: ['Level 1: what repeats?', 'Level 2: subjects or predicates?', 'Level 3: join them'],
  L1: [
    P('Which part is the same?', two('Abba baked buns.', 'Abba sold buns.'), SP, 0, 'Both are about <b>Abba</b>. The subject is the same. Join the predicates.'),
    P('Which part is the same?', two('The boys laughed.', 'Zeidy laughed.'), SP, 1, 'Both say <b>laughed</b>. The predicate is the same. Join the subjects.'),
    P('Which part is the same?', two('Shmuli counted coins.', 'Shmuli smiled.'), SP, 0, 'Both are about <b>Shmuli</b>. Join the predicates.'),
    P('Which part is the same?', two('Eli ate a plum.', 'Abba sold buns.'), SP, 2, 'Nothing is the same: <b>Eli</b> and <b>Abba</b>, <b>ate a plum</b> and <b>sold buns</b>. No part can be shared.'),
    W('Who joined them right? Who\'s right?', two('Eli sang.', 'Eli clapped.'), ['Chaim', 'Eli sang and clapped.'], ['Naftali', 'Eli sang. And clapped.'], 0, 'The subject repeats. Say <b>Eli</b> once: <b>Eli sang and clapped.</b>', { c: ['Avi', 'Eli and Eli sang and clapped.'] }),
    W('Can they be joined? Who\'s right?', two('The buns were warm.', 'The plums were sweet.'), ['Eli', 'Nothing is the same. No part can be shared.'], ['Shmuli', 'The buns and plums were warm.'], 0, 'Nothing repeats, so no part can be shared. Shmuli\'s line changes what it says: the plums were sweet, not warm.', { c: ['Avi', 'The buns were warm and sweet.'] })
  ],
  L2: [
    So('Sort: joined subjects or joined predicates?', JN, [['Eli and Abba sat.', 0], ['Zeidy came and ate.', 1], ['The boys and men waved.', 0], ['Shmuli ran and hid.', 1]], 'Two doers: <b>Eli and Abba, The boys and men</b>. Two actions: <b>came and ate, ran and hid</b>.'),
    So('Sort: joined subjects or joined predicates?', JN, [['Abba washed and dried the cups.', 1], ['Shmuli and Eli counted coins.', 0], ['Zeidy and Abba laughed.', 0], ['Eli jumped and cheered.', 1]], 'Two doers: <b>Shmuli and Eli, Zeidy and Abba</b>. Two actions: <b>washed and dried, jumped and cheered</b>.'),
    T('Abba and Zeidy fixed the stand.', ['Abba', 'Zeidy'], 'Tap the two people who fixed it.', '<b>Abba</b> and <b>Zeidy</b>: a joined subject.'),
    T('Eli picked plums and filled a box.', ['picked', 'filled'], 'Tap the two action words.', 'Eli <b>picked</b> plums and <b>filled</b> a box: a joined predicate.'),
    T('A plum and a bun fell down.', ['plum', 'bun'], 'Tap the two things that fell.', 'A <b>plum</b> and a <b>bun</b> fell: a joined subject.'),
    T('Shmuli smiled and waved goodbye.', ['smiled', 'waved'], 'Tap the two action words.', 'Shmuli <b>smiled</b> and <b>waved</b>: a joined predicate.')
  ],
  L3: [
    B('Abba baked buns and sold them.', 'Join them with and. Build it.', 'Say <b>Abba</b> once. Join the predicates.', ['Abba'], { show: two('Abba baked buns.', 'Abba sold them.') }),
    B('The boys and Zeidy cheered.', 'Join them with and. Build it.', 'Join the subjects: <b>The boys and Zeidy</b>.', ['cheered'], { show: two('The boys cheered.', 'Zeidy cheered.') }),
    B('Eli counted the coins and smiled.', 'Join them with and. Build it.', 'Say <b>Eli</b> once. Join the predicates.', ['Eli'], { show: two('Eli counted the coins.', 'Eli smiled.') }),
    B('Abba and Zeidy bought buns.', 'Join them with and. Build it.', 'Join the subjects: <b>Abba and Zeidy</b>.', ['bought'], { show: two('Abba bought buns.', 'Zeidy bought buns.') }),
    B('Shmuli swept the floor and sat down.', 'Join them with and. Build it.', 'Say <b>Shmuli</b> once. Join the predicates.', ['Shmuli'], { show: two('Shmuli swept the floor.', 'Shmuli sat down.') }),
    B('The plums and buns sold fast.', 'Join them with and. Build it.', 'Join the subjects: <b>The plums and buns</b>.', ['sold'], { show: two('The plums sold fast.', 'The buns sold fast.') })
  ],
  big: { label: 'Fix Avi\'s stand report', pic: '/pics/g1-snack-p7.webp', alt: 'Boys share plums and challah at the stand while Abba and Zeidy laugh',
    lines: ['<b>Cousin Avi\'s report:</b>', 'We set up. We sold plums. Shmuli waved. Eli waved. Abba laughed. Zeidy laughed.'],
    steps: [
      So('Find the pairs that can join. Sort them.', ['Same predicate: join subjects', 'Same subject: join predicates'], [['Shmuli waved. Eli waved.', 0], ['We set up. We sold plums.', 1], ['Abba laughed. Zeidy laughed.', 0]], '<b>Waved</b> and <b>laughed</b> repeat: join the subjects. <b>We</b> repeats: join the predicates.', { pay: 'You found all three pairs!' }),
      B('We set up and sold plums.', 'Join them with and. Build it.', 'Say <b>We</b> once. Join the predicates.', ['We'], { from: 'We set up. We sold plums.', to: 'We set up and sold plums.' }),
      B('Shmuli and Eli waved.', 'Join them with and. Build it.', 'Join the subjects: <b>Shmuli and Eli waved.</b>', ['waved'], { from: 'Shmuli waved. Eli waved.', to: 'Shmuli and Eli waved.' }),
      B('Abba and Zeidy laughed.', 'Join them with and. Build it.', 'Join the subjects: <b>Abba and Zeidy laughed.</b>', ['laughed'], { from: 'Abba laughed. Zeidy laughed.', to: 'Abba and Zeidy laughed.' }),
      B('Eli and Zeidy cheered.', 'Add your own line. Join two people.', 'Any two people joined with and: <b>Eli and Zeidy cheered.</b>', ['Abba'], { to: '*', show: '<p class="spsent">Pick two people: ___ and ___ cheered.</p>' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim joined two sentences. What went wrong?', wrote: 'Chaim wrote: <b>Eli sold plums and Eli sold buns.</b>',
    opts: ['He wrote Eli sold two times.', 'He needs a question mark.', 'He joined two subjects.'], right: 0,
    why: 'The subject repeats. Say <b>Eli</b> once and join what he did: <b>Eli sold plums and buns.</b>', pay: 'No repeats!',
    fix: B('Eli sold plums and buns.', 'Fix it. Build it.', 'Say <b>Eli sold</b> once: <b>Eli sold plums and buns.</b>', ['Eli']) },
  mixed: [
    P('Which is the action word?', '<b>Zeidy tasted the challah.</b>', ['Zeidy', 'challah', 'tasted'], 2, 'What did Zeidy do? He <b>tasted</b>.'),
    T('The two hungry boys ran over.', ['The', 'two', 'hungry', 'boys'], 'Tap every word of the subject.', 'Who ran over? <b>The two hungry boys</b>.'),
    P('What kind of sentence is it?', '<b>How sweet this plum is!</b>', ['a statement', 'a question', 'a command', 'an exclamation'], 3, 'A strong feeling. An exclamation.'),
    So('Sort: sentence or fragment?', ['Sentence', 'Fragment'], [['The stand opened.', 0], ['A box of buns.', 1], ['Abba paid.', 0], ['Next to the stand.', 1]], 'Sentences: <b>The stand opened. Abba paid.</b>')
  ],
  check: [
    P('Which part is the same?', two('Zeidy sat down.', 'Abba sat down.'), SP, 1, 'Both say <b>sat down</b>. Join the subjects.'),
    P('Which part is the same?', two('Eli opened the box.', 'Eli took a bun.'), SP, 0, 'Both are about <b>Eli</b>. Join the predicates.'),
    B('Shmuli and Abba carried the stand.', 'Join them with and. Build it.', 'Join the subjects: <b>Shmuli and Abba</b>.', ['carried'], { show: two('Shmuli carried the stand.', 'Abba carried the stand.') }),
    B('Zeidy paid and took a plum.', 'Join them with and. Build it.', 'Say <b>Zeidy</b> once. Join the predicates.', ['Zeidy'], { show: two('Zeidy paid.', 'Zeidy took a plum.') }),
    So('Sort: joined subjects or joined predicates?', JN, [['Eli and Zeidy sang.', 0], ['Abba bowed and smiled.', 1], ['The men and boys ate.', 0], ['Shmuli tripped and fell.', 1]], 'Two doers: <b>Eli and Zeidy, The men and boys</b>.'),
    W('Who joined them right? Who\'s right?', two('The plums fell.', 'The buns fell.'), ['Dovid', 'The plums and buns fell.'], ['Avi', 'The plums fell and buns.'], 0, 'Join the subjects: <b>The plums and buns fell.</b>', { c: ['Shmuli', 'Plums buns fell.'] }),
    T('Abba washed the cups and dried them.', ['washed', 'dried'], 'Tap the two action words.', 'Abba <b>washed</b> and <b>dried</b>: a joined predicate.'),
    T('Eli and his cousin sold buns.', ['Eli', 'cousin'], 'Tap the two people who sold buns.', '<b>Eli</b> and his <b>cousin</b>: a joined subject.'),
    P('Which part is the same?', two('The boys cheered.', 'Zeidy smiled.'), SP, 2, 'Nothing is the same: <b>The boys</b> and <b>Zeidy</b>, <b>cheered</b> and <b>smiled</b>. No part can be shared.'),
    B('Eli and Zeidy shared a bun.', 'Join them with and. Build it.', 'Join the subjects: <b>Eli and Zeidy</b>.', ['shared'], { show: two('Eli shared a bun.', 'Zeidy shared a bun.') }),
    W('Who joined them right? Who\'s right?', two('Shmuli counted.', 'Shmuli smiled.'), ['Chaim', 'Shmuli counted and Shmuli smiled.'], ['Naftali', 'Shmuli counted and smiled.'], 1, 'Say <b>Shmuli</b> once: <b>Shmuli counted and smiled.</b>', { c: ['Eli', 'Shmuli counted smiled.'] }),
    So('Sort: joined subjects or joined predicates?', JN, [['Abba and Eli cleaned up.', 0], ['Zeidy sat and rested.', 1], ['The buns and plums ran out.', 0], ['Eli yawned and stretched.', 1]], 'Two doers: <b>Abba and Eli, The buns and plums</b>.')
  ],
  done: { say: 'I can join two sentences with and!', pic: '/pics/g1-snack-p8.webp', alt: 'Happy boys eat plums and buns at the stand',
    made: 'Avi\'s report, joined with and', home: 'Say two short sentences about your family. Then join them with and.' }
});
