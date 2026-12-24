/* v2/app/grammar/g3-10.js: Grammar Level 3, Lesson 10: Predicates.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 12, Predicates). Our own sentences.
   The rules taught: the predicate tells what the subject does or is. It is every word after the subject (in a telling sentence).
   When a helping word like can, will or is comes before the action, the predicate starts at that word (The goat can jump.: can jump).
   Kept out (MISTAKES): no questions here (the subject moves), no "there is/are", no passives; taps find 2+ words that are each once in the sentence;
   choices are parts of the sentence as it shows them, so capitals never give the answer.
   Builds on: Level 3, Lessons 7-9 (subjects, fragments). Engine: gr-unit.js. Story: Zeidy's barn party (g1-barn pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var MS = ['Who or what (the subject)', 'What happened (predicate)'];
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var TP = 'Tap every word of the predicate.', WP = 'Which is the predicate?', PM = 'Which predicate makes sense?';
GRU({
  id: 'gr-g3-10', code: 'GRAM.L03.08', game: { game: 'switch-yard', skill: 'GRAM.L03.08' },
  alt: { 'Eli clapped his hands.': ['Eli waved his hands.', 'Eli raised his hands.'] },
  skill: 'I can find the predicate of a sentence.',
  builds: 'Level 3, Lesson 7: subjects',
  photos: [['/pics/g1-barn-p2.webp', 'Abba, Shmuli and Eli run happily down a dirt path toward the farm'], ['/pics/g1-barn-p7.webp', 'Shmuli gently pets a soft baby goat while Eli claps'], ['/pics/g1-barn-p3.webp', 'Shmuli, Eli and Abba eat corn at a table with jam jars and challah']],
  hook: { label: 'What happened?', title: 'What <em>happened</em>?',
    pic: '/pics/g1-barn-p2.webp', alt: 'Abba, Shmuli and Eli run happily down a dirt path toward the farm with their arms out',
    pair: [{ text: '<b>Abba, Shmuli and Eli</b> ...' }, { text: 'Abba, Shmuli and Eli <b>ran down the path.</b>' }], point: 'The predicate tells what the subject does or is.',
    lines: ['<b>Abba, Shmuli and Eli</b> ...', 'What did they do?', 'The part that tells it is the predicate.'] },
  hookb: P('What did they do?', sh('Abba, Shmuli and Eli ran down the path.'), ['Abba, Shmuli and Eli', 'the path', 'ran down the path'], 2, 'What did they do? They <b>ran down the path</b>. That is the predicate.', { pay: 'You found it!' }),
  warm: [
    T('The tall brown horse neighed.', ['The', 'tall', 'brown', 'horse'], 'Tap every word of the whole subject.', 'Who neighed? <b>The tall brown horse</b>.'),
    P('Which fixes it?', sh('Eli jumped. Into the hay.'), ['Eli. Jumped into the hay.', 'Eli jumped into the hay.', 'Eli jumped. Into, the hay.'], 1, 'Join them: <b>Eli jumped into the hay.</b>')
  ],
  teach: [
    { label: 'the predicate', title: 'The <em>predicate</em> tells what happened.', text: 'The baby goat drank warm milk.',
      steps: [['The subject: the baby goat.', [0, 1, 2], 'hA'], ['What did she do? Drank warm milk.', [3, 4, 5], 'hB'], ['Every word after the subject is the predicate.', [3, 4, 5], 'hB']],
      end: 'The predicate tells what the subject does.' },
    { label: 'does or is', title: 'It can tell what it <em>is</em>, too.', text: 'The barn was dark and quiet.',
      steps: [['The subject: the barn.', [0, 1], 'hA'], ['The barn did not do anything. The predicate tells what it was.', [2, 3, 4, 5], 'hB']],
      end: 'The predicate tells what the subject does or is.' },
    { label: 'a helping word', title: 'A <em>helping word</em> comes along.', text: 'The little goat can jump high.',
      steps: [['The subject: the little goat.', [0, 1, 2], 'hA'], ['The action is jump. Can helps it.', [3, 4], 'hB'], ['So the predicate starts at can: can jump high.', [3, 4, 5], 'hB']],
      end: 'Can, will or is before the action is part of the predicate.' }
  ],
  we: [
    T('The donkey wore a party hat.', ['wore', 'a', 'party', 'hat'], TP, 'What did the donkey do? <b>wore a party hat</b>.', { hint: 'Find the subject first. Then take the rest.' }),
    W('Where does the predicate start? Who\'s right?', sh('Zeidy will light the lantern.'), ['Avi', 'At light. It is the action word.'], ['Dovid', 'At will. It helps the action.'], 1, 'Will helps the action. The predicate is <b>will light the lantern</b>.', { hint: 'Is there a helping word?', pay: 'Dovid is right!' }),
    T('The hay was soft and warm.', ['was', 'soft', 'and', 'warm'], TP, 'What was the hay? <b>was soft and warm</b>.', { hint: 'What was the hay?' }),
    B('The hungry goats ate the corn.', 'Give the hungry goats a predicate. Build it.', 'What did they do? <b>ate the corn</b>.', ['barn'], { show: sh('The hungry goats ___.'), hint: 'What can hungry goats do?' })
  ],
  levels: ['Level 1: find the predicate', 'Level 2: tap the whole predicate', 'Level 3: give it a predicate'],
  L1: [
    P(WP, sh('Shmuli petted the soft goat.'), ['the soft goat', 'petted the soft goat', 'Shmuli petted the soft goat'], 1, 'What did Shmuli do? <b>petted the soft goat</b>.'),
    P(WP, sh('The old barn creaked loudly.'), ['creaked loudly', 'the old barn', 'the old barn creaked loudly'], 0, 'What did the barn do? <b>creaked loudly</b>.'),
    P(WP, sh('My Zeidy is very kind.'), ['my Zeidy', 'my Zeidy is very kind', 'is very kind'], 2, 'What is Zeidy? <b>is very kind</b>.'),
    W('Where does the predicate start? Who\'s right?', sh('The goats will sleep soon.'), ['Naftali', 'At will. It helps the action.'], ['Chaim', 'At sleep. It is the action word.'], 0, 'Will helps sleep. The predicate is <b>will sleep soon</b>.', { c: ['Avi', 'At soon. It tells when.'] }),
    P(WP, sh('Eli can climb the fence.'), ['climb the fence', 'can climb the fence', 'Eli can climb the fence'], 1, 'Can helps climb. The predicate is <b>can climb the fence</b>.'),
    So('Sort the parts.', MS, [['the jam', 0], ['was sticky', 1], ['Abba', 0], ['cut the challah', 1]], 'What happened: <b>was sticky, cut the challah</b>.')
  ],
  L2: [
    T('Abba and Eli ate two ears of corn.', ['ate', 'two', 'ears', 'of', 'corn'], TP, 'What did they do? <b>ate two ears of corn</b>.'),
    T('The lights blinked all night.', ['blinked', 'all', 'night'], TP, 'What did the lights do? <b>blinked all night</b>.'),
    T('The mother goat is very gentle.', ['is', 'very', 'gentle'], TP, 'What is she? <b>is very gentle</b>.'),
    T('Hop can hide in the hay.', ['can', 'hide', 'in', 'the', 'hay'], TP, 'Can helps hide: <b>can hide in the hay</b>.', { hint: 'Is there a helping word?' }),
    T('The red wagon rolled down the hill.', ['rolled', 'down', 'the', 'hill'], TP, 'What did the wagon do? <b>rolled down the hill</b>.'),
    T('My brothers will help Zeidy.', ['will', 'help', 'Zeidy'], TP, 'Will helps help: <b>will help Zeidy</b>.')
  ],
  L3: [
    P(PM, sh('The baby goat ___.'), ['drank milk', 'glowed bright', 'was sliced'], 0, 'A baby goat can drink milk: <b>The baby goat drank milk.</b>'),
    P(PM, sh('The lantern ___.'), ['ate the corn', 'glowed brightly', 'ran away very fast'], 1, 'A lantern can glow: <b>The lantern glowed brightly.</b>'),
    B('The donkey brayed at the moon.', 'Give the donkey a predicate. Build it.', 'What did the donkey do? <b>brayed at the moon</b>.', ['jam'], { show: sh('The donkey ___.') }),
    P(PM, sh('The fresh challah ___.'), ['barked at us', 'jumped up very high', 'smelled so good'], 2, 'Challah can smell good: <b>The fresh challah smelled so good.</b>'),
    B('Zeidy will feed the goats.', 'Give Zeidy a predicate with will. Build it.', 'Will helps feed: <b>Zeidy will feed the goats.</b>', ['barn'], { show: sh('Zeidy ___.') }),
    B('The hay is soft.', 'Tell what the hay is. Build it.', 'What is the hay? <b>is soft</b>.', ['ran'], { show: sh('The hay ___.') })
  ],
  big: { label: 'What happened at the party?', pic: '/pics/g1-barn-p7.webp', alt: 'Shmuli gently pets a soft baby goat while Eli claps his hands and the mother goat smiles',
    lines: ['<b>Shmuli\'s party list</b> tells who, but not what happened!', 'Give each one a predicate.'],
    steps: [
      So('First, sort the parts of Shmuli\'s story.', MS, [['the baby goat', 0], ['was so soft', 1], ['Eli', 0], ['clapped his hands', 1]], 'What happened: <b>was so soft, clapped his hands</b>.', { pay: 'All four!' }),
      B('Shmuli petted the baby goat.', 'What did Shmuli do? Build it.', 'What did he do? <b>petted the baby goat</b>.', ['lantern'], { from: 'Shmuli ___.', to: 'Shmuli petted the baby goat.', show: sh('Shmuli ___. (pet the baby goat)') }),
      B('The baby goat was so soft.', 'What was the baby goat? Build it.', 'What was she? <b>was so soft</b>.', ['ran'], { from: 'The baby goat ___.', to: 'The baby goat was so soft.', show: sh('The baby goat ___. (so soft)') }),
      B('The mother goat will rest.', 'Use will. Build it.', 'Will helps rest: <b>The mother goat will rest.</b>', ['can'], { from: 'The mother goat ___.', to: 'The mother goat will rest.', show: sh('The mother goat ___. (will, rest)') }),
      B('Eli clapped his hands.', 'Pick what Eli did. Build it.', 'Any of them works: <b>Eli clapped his hands.</b>', ['waved', 'raised'], { to: '*', show: sh('Eli ___ his hands.') })
    ] },
  oops: { who: 'Dovid', say: 'Dovid tapped the predicate. What went wrong?', wrote: '<b>The goat can jump high.</b><br>Dovid tapped: <b>jump high</b>',
    opts: ['He left out can. It helps jump.', 'He should have tapped the goat.', 'This sentence has no predicate.'], right: 0,
    why: 'Can helps the action. The predicate is <b>can jump high</b>.', pay: 'Sharp eyes!',
    fix: T('The goat can jump high.', ['can', 'jump', 'high'], 'Fix it. Tap every word of the predicate.', 'Can helps jump: <b>can jump high</b>.') },
  mixed: [
    P('Which is the main word of the subject?', sh('The tall wooden fence fell.'), ['wooden', 'tall', 'fence'], 2, 'The thing itself is the <b>fence</b>.'),
    P('Which part is the fragment?', sh('We sang songs. The fire was warm.'), ['We sang songs.', 'The fire was warm.', 'Both are whole.'], 2, 'Each part tells who or what, and what happened. Both are whole.'),
    P('What is it?', sh('Can you hold the lantern?'), ['a command', 'an exclamation', 'a question'], 2, 'It asks something. It ends with a question mark: a question.')
  ],
  check: [
    P(WP, sh('The donkey ate a carrot.'), ['the donkey', 'ate a carrot', 'the donkey ate a carrot'], 1, 'What did the donkey do? <b>ate a carrot</b>.'),
    T('The lights shone on the table.', ['shone', 'on', 'the', 'table'], TP, 'What did the lights do? <b>shone on the table</b>.'),
    P(WP, sh('Shmuli is a good helper.'), ['is a good helper', 'Shmuli is a good helper', 'a good helper'], 0, 'What is Shmuli? <b>is a good helper</b>.'),
    W('Where does the predicate start? Who\'s right?', sh('Eli can hold the baby goat.'), ['Dovid', 'At hold. It is the action word.'], ['Avi', 'At can. It helps the action.'], 1, 'Can helps hold. The predicate is <b>can hold the baby goat</b>.', { c: ['Chaim', 'At the baby goat. It tells what he holds.'] }),
    T('The hens will lay eggs.', ['will', 'lay', 'eggs'], TP, 'Will helps lay: <b>will lay eggs</b>.'),
    P(PM, sh('The full moon ___.'), ['ate the jam', 'rose up high', 'barked loudly'], 1, 'The moon can rise: <b>The full moon rose up high.</b>'),
    So('Sort the parts.', MS, [['the goats', 0], ['ran to Zeidy', 1], ['the corn', 0], ['was sweet', 1]], 'What happened: <b>ran to Zeidy, was sweet</b>.'),
    B('The little goat drank milk.', 'Give the little goat a predicate. Build it.', 'What did she do? <b>drank milk</b>.', ['table'], { show: sh('The little goat ___.') }),
    P(WP, sh('Abba will drive us home.'), ['drive us home', 'Abba will drive us home', 'will drive us home'], 2, 'Will helps drive. The predicate is <b>will drive us home</b>.'),
    T('The old barn was dark and cold.', ['was', 'dark', 'and', 'cold'], TP, 'What was the barn? <b>was dark and cold</b>.'),
    P(PM, sh('The kind farmer ___.'), ['waved at us', 'was made of jam', 'glowed all night'], 0, 'A farmer can wave: <b>The kind farmer waved at us.</b>'),
    T('Shmuli and Eli fed the hens.', ['fed', 'the', 'hens'], TP, 'What did they do? <b>fed the hens</b>.')
  ],
  done: { say: 'I can find the predicate!', pic: '/pics/g1-barn-p3.webp', alt: 'Shmuli, Eli and Abba laugh and eat corn at a table with jam jars and challah',
    made: 'Shmuli\'s party list, with what happened', home: 'Tell what three people in your family did today. Say the whole predicate.' }
});
