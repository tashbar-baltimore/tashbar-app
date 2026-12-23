/* v2/app/grammar/g2-5.js: Grammar Grade 2, Lesson 5: Predicates (the telling part).
   SOURCE: skill and order from her grammar books (Grade 3 book lessons 12 and 14: Predicates, Complete Sentences). Our own sentences (her rule).
   The rule taught: the predicate tells what the subject does or is. It usually starts with the action word (or is / was; helpers like can and will come first) and runs to the end mark.
   Subject + predicate = a complete sentence. Builds on: Lesson 4, subjects. Engine: gr-unit.js. Story: Shmuli and Eli's sukkah. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var NT = ['Subject (who or what)', 'Predicate (does or is)'];
GRU({
  id: 'gr-g2-5', code: 'GRAM.L02.05',
  skill: 'I can find the predicate of a sentence.',
  builds: 'Lesson 4: subjects',
  photos: [['/pics/g1-sukkah-p2.webp', 'Shmuli hangs a paper chain in the sukkah'], ['/pics/g1-sukkah-p8.webp', 'Eli laughs as a drop of rain lands on his kippah'], ['/pics/g1-sukkah-p3.webp', 'Shmuli, Eli and Abba run through the rain with a box']],
  hook: { label: 'What did he do?', title: 'What did he do?',
    pic: '/pics/g1-sukkah-p8.webp', alt: 'Eli laughs with his hands out as a drop of rain splashes on his kippah',
    pair: [{ text: 'Eli <b>laughed at the rain</b>.' }, { text: 'Abba <b>carried the soup</b>.' }], point: 'The predicate tells what the subject does or is.',
    lines: ['<b>Eli laughed at the rain.</b>', 'Who? <b>Eli</b>, the subject.', 'What did he do? <b>laughed at the rain</b>. That is the <b>predicate</b>.'] },
  hookb: T('Eli laughed at the rain.', ['laughed', 'at', 'the', 'rain'], 'Tap what Eli did.', 'What did Eli do? <b>laughed at the rain</b>. That is the predicate.', { pay: 'You found what he did!' }),
  warm: [
    T('My little brother found a frog.', ['My', 'little', 'brother'], 'Tap every word of the subject.', 'Who found it? <b>My little brother</b>.'),
    W('Who is the subject? Who\'s right?', '<b>The wind blew the leaves.</b>', ['Dovid', 'the leaves'], ['Avi', 'the wind'], 1, 'What blew? <b>The wind</b>.', { c: ['Eli', 'blew'] })
  ],
  teach: [
    { label: 'what he did', title: 'The <em>predicate</em> tells what the subject did.', text: 'Eli shook the wet chairs.',
      steps: [['The subject: <b>Eli</b>.', [0], 'hA'], ['Ask: what did Eli do? <b>shook the wet chairs</b>.', [1, 2, 3, 4], 'hB'], ['That is the <b>predicate</b>, the telling part.', []]],
      end: 'Subject: who. Predicate: what he did.' },
    { label: 'the action word', title: 'The predicate usually starts with the <em>action word</em>.', text: 'The hot soup bubbled in the pot.',
      steps: [['The subject: <b>The hot soup</b>.', [0, 1, 2], 'hA'], ['The action word: <b>bubbled</b>. The predicate starts here.', [3], 'hD'], ['It runs to the end: <b>bubbled in the pot</b>.', [3, 4, 5, 6], 'hB']],
      end: 'Find the action word. The predicate usually starts there.' },
    { label: 'what he is', title: 'Some predicates tell what someone <em>is</em>.', text: 'Zeidy was very happy.',
      steps: [['The subject: <b>Zeidy</b>.', [0], 'hA'], ['No action here. <b>was</b> tells how he is.', [1], 'hD'], ['The predicate: <b>was very happy</b>.', [1, 2, 3], 'hB']],
      end: 'A predicate tells what the subject does, or what it is.' }
  ],
  we: [
    So('Sort: subject or predicate?', NT, [['The big pot', 0], ['boiled over', 1], ['Abba', 0], ['moved the pot', 1]], 'Predicates: <b>boiled over, moved the pot</b>.', { hint: 'Does it tell what happened?' }),
    W('Where does the predicate start? Who\'s right?', '<b>The tired boys climbed into bed.</b>', ['Avi', 'It starts at climbed.'], ['Naftali', 'It starts at boys.'], 0, '<b>The tired boys</b> is the subject. The action <b>climbed</b> starts the predicate.', { hint: 'Find the action word.', pay: 'Avi found the action word!' }),
    T('Shmuli hung the long paper chain.', ['hung', 'the', 'long', 'paper', 'chain'], 'Tap every word of the predicate.', 'What did Shmuli do? <b>hung the long paper chain</b>.', { hint: 'What did Shmuli do?' }),
    B('The rain fell all night.', 'Add a predicate. Build it.', 'What did the rain do? <b>fell all night</b>.', [], { show: '<p class="spsent">The rain ___</p>', hint: 'The subject comes first.' })
  ],
  levels: ['Level 1: the action word', 'Level 2: tap the predicate', 'Level 3: add a predicate'],
  L1: [
    P('Which is the action word?', '<b>Abba carried the potatoes.</b>', ['Abba', 'carried', 'potatoes'], 1, 'What did Abba do? He <b>carried</b>. The predicate starts there.'),
    P('Which is the action word?', '<b>The lantern swung in the wind.</b>', ['swung', 'lantern', 'wind'], 0, 'What did the lantern do? It <b>swung</b>.'),
    T('Eli ran in and sat down.', ['ran', 'sat'], 'Tap the two action words.', 'What did Eli do? He <b>ran</b> in and <b>sat</b> down.'),
    So('Sort: subject or predicate?', NT, [['A cold wind', 0], ['blew all day', 1], ['My cousin', 0], ['is in the sukkah', 1]], 'Predicates: <b>blew all day, is in the sukkah</b>.'),
    So('Sort: subject or predicate?', NT, [['Shmuli and Eli', 0], ['ate supper', 1], ['The paper chain', 0], ['was wet', 1]], 'Predicates: <b>ate supper, was wet</b>.'),
    W('Where does the predicate start? Who\'s right?', '<b>My big brother sang a song.</b>', ['Eli', 'It starts at sang.'], ['Shmuli', 'It starts at big.'], 0, '<b>My big brother</b> is the subject. <b>sang</b> starts the predicate.', { c: ['Avi', 'It starts at brother.'] })
  ],
  L2: [
    T('Eli wiped the wet table.', ['wiped', 'the', 'wet', 'table'], 'Tap every word of the predicate.', 'What did Eli do? <b>wiped the wet table</b>.'),
    T('The two boys ran out fast.', ['ran', 'out', 'fast'], 'Tap every word of the predicate.', 'What did the boys do? <b>ran out fast</b>.'),
    T('Zeidy told us a long story.', ['told', 'us', 'a', 'long', 'story'], 'Tap every word of the predicate.', 'What did Zeidy do? <b>told us a long story</b>.'),
    T('Our sukkah was warm and dry.', ['was', 'warm', 'and', 'dry'], 'Tap every word of the predicate.', 'How was the sukkah? It <b>was warm and dry</b>.'),
    T('A tiny bird landed on the roof.', ['landed', 'on', 'the', 'roof'], 'Tap every word of the predicate.', 'What did the bird do? <b>landed on the roof</b>.'),
    T('Abba and I said Kiddush.', ['said', 'Kiddush'], 'Tap every word of the predicate.', 'What did we do? <b>said Kiddush</b>.')
  ],
  L3: [
    B('Eli dried the cups.', 'Add a predicate. Build it.', 'What did Eli do? <b>dried the cups</b>.', ['dry'], { show: '<p class="spsent">Eli ___</p>' }),
    B('The lamp glowed all night.', 'Add a predicate. Build it.', 'What did the lamp do? <b>glowed all night</b>.', ['glow'], { show: '<p class="spsent">The lamp ___</p>' }),
    B('Zeidy sang a niggun.', 'Add a predicate. Build it.', 'What did Zeidy do? <b>sang a niggun</b>.', ['sing'], { show: '<p class="spsent">Zeidy ___</p>' }),
    B('The boys were very cold.', 'Add a predicate. Build it.', 'What were the boys? <b>were very cold</b>.', ['was'], { show: '<p class="spsent">The boys ___</p>' }),
    B('My cousin brought a lulav.', 'Add a predicate. Build it.', 'What did he do? <b>brought a lulav</b>.', ['bring'], { show: '<p class="spsent">My cousin ___</p>' }),
    B('The chairs got soaked.', 'Add a predicate. Build it.', 'What happened to the chairs? <b>got soaked</b>.', ['get'], { show: '<p class="spsent">The chairs ___</p>' })
  ],
  big: { label: 'Finish Shmuli\'s list', pic: '/pics/g1-sukkah-p1.webp', alt: 'Shmuli and Eli hold up a long paper chain at the kitchen table',
    lines: ['<b>Shmuli\'s list of who did what. The predicates are missing!</b>', 'Abba ___. Eli ___. I ___.'],
    steps: [
      F('Which pieces can be predicates? Tap them.', ['built the walls', 'the walls', 'made a paper chain', 'a paper chain', 'hung the lamp'], ['built the walls', 'made a paper chain', 'hung the lamp'], 'A predicate starts with the action: <b>built, made, hung</b>. <b>the walls</b> has no action.', { pay: 'You found the predicates!' }),
      B('Abba built the walls.', 'What did Abba do? Build it.', 'Abba (subject) <b>built the walls</b> (predicate).', ['Eli'], { from: 'Abba ___.', to: 'Abba built the walls.' }),
      B('Eli made a paper chain.', 'What did Eli do? Build it.', 'Eli (subject) <b>made a paper chain</b> (predicate).', ['walls'], { from: 'Eli ___.', to: 'Eli made a paper chain.' }),
      B('I hung the lamp.', 'Shmuli wrote about himself. What did he do?', 'I (subject) <b>hung the lamp</b> (predicate).', ['hang'], { from: 'I ___.', to: 'I hung the lamp.' }),
      B('Zeidy told a story.', 'Add your own line for Zeidy.', 'Any predicate that tells what he did: <b>Zeidy told a story.</b> or <b>Zeidy sang a song.</b>', ['sang', 'song'], { alt: ['Zeidy sang a song.'], to: '*', show: '<p class="spsent">Zeidy ___</p>' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid tapped this predicate. What went wrong?', wrote: 'The big <b>dog barked loudly</b>.',
    opts: ['He tapped part of the subject.', 'He forgot the end mark.', 'Barked is not an action.'], right: 0,
    why: 'Who barked? <b>The big dog</b>. That is the subject. The predicate is <b>barked loudly</b>.', pay: 'The predicate starts at the action!',
    fix: T('The big dog barked loudly.', ['barked', 'loudly'], 'Tap only the predicate.', 'The predicate: <b>barked loudly</b>.') },
  mixed: [
    T('The two little boys laughed.', ['The', 'two', 'little', 'boys'], 'Tap every word of the subject.', 'Who laughed? <b>The two little boys</b>.'),
    P('What kind of sentence is it?', '<b>Close the window.</b>', ['a statement', 'a question', 'a command', 'an exclamation'], 2, 'It tells you to do something. A command.'),
    B('Can we eat now?', 'Turn it into a question.', 'Move <b>can</b> to the front: <b>Can we eat now?</b>', ['.'], { show: '<p class="spsent">Statement: We can eat now.</p>' }),
    So('Sort: sentence or fragment?', ['Sentence', 'Fragment'], [['Abba smiled.', 0], ['The wet towel.', 1], ['Eli fell asleep.', 0], ['On the roof.', 1]], 'Sentences: <b>Abba smiled. Eli fell asleep.</b>')
  ],
  check: [
    P('Which is the action word?', '<b>Eli spilled the lemonade.</b>', ['lemonade', 'spilled', 'Eli'], 1, 'What did Eli do? He <b>spilled</b>.'),
    T('Abba fixed the broken lamp.', ['fixed', 'the', 'broken', 'lamp'], 'Tap every word of the predicate.', 'What did Abba do? <b>fixed the broken lamp</b>.'),
    So('Sort: subject or predicate?', NT, [['The tired baby', 0], ['fell asleep', 1], ['Zeidy', 0], ['was proud', 1]], 'Predicates: <b>fell asleep, was proud</b>.'),
    B('The wind shook the roof.', 'Add a predicate. Build it.', 'What did the wind do? <b>shook the roof</b>.', ['shake'], { show: '<p class="spsent">The wind ___</p>' }),
    W('Where does the predicate start? Who\'s right?', '<b>Our kind neighbor brought cake.</b>', ['Naftali', 'It starts at brought.'], ['Chaim', 'It starts at kind.'], 0, '<b>Our kind neighbor</b> is the subject. <b>brought</b> starts the predicate.', { c: ['Avi', 'It starts at neighbor.'] }),
    T('The boys were wet and cold.', ['were', 'wet', 'and', 'cold'], 'Tap every word of the predicate.', 'What were the boys? <b>were wet and cold</b>.'),
    P('Which is the action word?', '<b>A frog jumped into the puddle.</b>', ['frog', 'puddle', 'jumped'], 2, 'What did the frog do? It <b>jumped</b>.'),
    B('Shmuli read a sefer.', 'Add a predicate. Build it.', 'What did Shmuli do? <b>read a sefer</b>.', ['reads'], { show: '<p class="spsent">Shmuli ___</p>' }),
    T('My cousin Avi waved goodbye.', ['waved', 'goodbye'], 'Tap every word of the predicate.', 'What did Avi do? <b>waved goodbye</b>.'),
    So('Sort: subject or predicate?', NT, [['A loud clap of thunder', 0], ['shook the house', 1], ['Eli', 0], ['hid under a blanket', 1]], 'Predicates: <b>shook the house, hid under a blanket</b>.'),
    P('Which is the action word?', '<b>Zeidy cut the challah.</b>', ['cut', 'Zeidy', 'challah'], 0, 'What did Zeidy do? He <b>cut</b>.'),
    W('Where does the predicate start? Who\'s right?', '<b>The little lamb ran away.</b>', ['Dovid', 'It starts at little.'], ['Avi', 'It starts at ran.'], 1, '<b>The little lamb</b> is the subject. <b>ran</b> starts the predicate.', { c: ['Eli', 'It starts at lamb.'] })
  ],
  done: { say: 'I can find the predicate of a sentence!', pic: '/pics/g1-sukkah-p7.webp', alt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah',
    made: 'Shmuli\'s list, with the predicates you added', home: 'Tell someone what each person at home did today. Say who, then what he did.' }
});
