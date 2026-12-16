/* v2/app/grammar/g2-4.js: Grammar Grade 2, Lesson 4: Subjects (the naming part).
   SOURCE: skill and order from her grammar books (Grade 3 book lessons 9-10: Subjects, Multiword Subjects). Our own sentences (her rule).
   The rule taught: the subject is who or what the sentence is about. Find it by asking "Who or what ___?" with the action word.
   A subject can be one word, many words, or two names joined by "and". The thing that gets the action is NOT the subject.
   Builds on: Lesson 3, commands and exclamations (and Lesson 1: the naming part). Engine: gr-unit.js. Story: Shmuli and Eli's sukkah. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var NT = ['Naming part (subject)', 'Telling part'];
GRU({
  id: 'gr-g2-4', code: 'GRAM.L02.04',
  skill: 'I can find the subject of a sentence.',
  builds: 'Lesson 1: the naming part',
  photos: [['/pics/g1-sukkah-p7.webp', 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah'], ['/pics/g1-sukkah-p4.webp', 'Abba carries a pot and talks to Eli by the sukkah'], ['/pics/g1-sukkah-p1.webp', 'Shmuli and Eli hold up a long paper chain']],
  hook: { label: 'Who did it?', title: 'Who is it about?',
    pic: '/pics/g1-sukkah-p4.webp', alt: 'Abba carries a pot and talks to Eli, who stands with his arms folded',
    pair: [{ text: '<b>Abba</b> carried the soup.' }, { text: '<b>The boys</b> ate the soup.' }], point: 'The subject tells who or what. It is the naming part.',
    lines: ['<b>Abba carried the soup.</b>', 'Who carried it? <b>Abba</b>.', 'Today: the <b>subject</b>, who or what a sentence is about.'] },
  hookb: W('Who carried the soup? Who\'s right?', '<b>Abba carried the soup.</b>', ['Dovid', 'the soup'], ['Avi', 'Abba'], 1, 'Ask: <b>who</b> carried? <b>Abba</b>. The soup did not carry anything!', { pay: 'Abba did it!' }),
  warm: [
    So('Sort: sentence or fragment?', ['Sentence', 'Fragment'], [['Avi set the table.', 0], ['Carried the soup.', 1], ['The bowls are hot.', 0], ['Sat next to Zeidy.', 1]], 'Sentences say who: <b>Avi set the table. The bowls are hot.</b>'),
    B('Eli carried the soup.', 'Fix the fragment. Add who. Build it.', 'Add who: <b>Eli carried the soup.</b>', ['carry'], { show: '<p class="spsent">Fragment: <s>Carried the soup.</s></p>' })
  ],
  teach: [
    { label: 'ask who', title: 'Ask <em>who</em> to find the subject.', text: 'Zeidy hung the lamp.',
      steps: [['Find the action: <b>hung</b>.', [1], 'hD'], ['Ask: <b>who</b> hung? Zeidy.', [0], 'hA'], ['Zeidy is the <b>subject</b>. The sentence is about him.', []]],
      end: 'Who did the action? That is the subject.' },
    { label: 'ask what', title: 'Ask <em>what</em> for things.', text: 'The cold rain fell all night.',
      steps: [['Find the action: <b>fell</b>.', [3], 'hD'], ['Ask: <b>what</b> fell? The cold rain.', [0, 1, 2], 'hA'], ['A subject can be <b>many words</b>.', []]],
      end: 'Who or what did it? All those words are the subject.' },
    { label: 'what it is about', title: 'The subject is what the sentence is <em>about</em>.', text: 'Shmuli and Eli dried the chairs.',
      steps: [['Who dried? Shmuli and Eli. Two names, one subject.', [0, 1, 2], 'hA'], ['The chairs got dried. They are in the telling part.', [4, 5], 'hB'], ['Most of the time, the subject does the action.', []]],
      end: 'The subject is who or what the sentence is about.' }
  ],
  we: [
    So('Sort: naming part or telling part?', NT, [['My little brother', 0], ['ran to the door', 1], ['The paper chain', 0], ['fell down', 1]], 'Naming parts: <b>My little brother, The paper chain</b>.', { hint: 'Ask: who or what?' }),
    W('Who is the subject? Who\'s right?', '<b>The wind shook the sukkah.</b>', ['Chaim', 'the sukkah'], ['Naftali', 'the wind'], 1, 'What shook? <b>The wind</b>. The sukkah got shaken.', { hint: 'Who or what did the shaking?', pay: 'Naftali found the doer!' }),
    T('The two tired boys went to bed.', ['The', 'two', 'tired', 'boys'], 'Tap every word of the subject.', 'Who went to bed? <b>The two tired boys</b>.', { hint: 'Who went to bed?' }),
    B('My big brother hung the lights.', 'Add a subject. Build it.', 'Who hung the lights? <b>My big brother</b>.', [], { show: '<p class="spsent">___ hung the lights.</p>', hint: 'Start with who did it.' })
  ],
  levels: ['Level 1: who or what?', 'Level 2: tap the subject', 'Level 3: add a subject'],
  L1: [
    P('Who is the subject?', '<b>Eli shook the towel.</b>', ['Eli', 'the towel', 'shook'], 0, 'Who shook? <b>Eli</b>.'),
    P('What is the subject?', '<b>The lamp lit the sukkah.</b>', ['the sukkah', 'lit', 'The lamp'], 2, 'What lit the sukkah? <b>The lamp</b>.'),
    T('The two boys swept the floor.', ['The', 'two', 'boys'], 'Tap every word of the subject.', 'Who swept? <b>The two boys</b>. All three words name them.'),
    So('Sort: naming part or telling part?', NT, [['Our new table', 0], ['got wet', 1], ['Abba and Zeidy', 0], ['ate fish', 1]], 'Naming parts: <b>Our new table, Abba and Zeidy</b>.'),
    So('Sort: naming part or telling part?', NT, [['The big pot', 0], ['was full', 1], ['Shmuli', 0], ['said a bracha', 1]], 'Naming parts: <b>The big pot, Shmuli</b>.'),
    W('Who is the subject? Who\'s right?', '<b>Shmuli hugged Zeidy.</b>', ['Eli', 'Zeidy'], ['Chaim', 'Shmuli'], 1, 'Who hugged? <b>Shmuli</b>. Zeidy got the hug.', { c: ['Avi', 'hugged'] })
  ],
  L2: [
    T('The wet paper chain fell down.', ['The', 'wet', 'paper', 'chain'], 'Tap every word of the subject.', 'What fell down? <b>The wet paper chain</b>.'),
    T('Abba and Zeidy built the walls.', ['Abba', 'and', 'Zeidy'], 'Tap every word of the subject.', 'Who built? <b>Abba and Zeidy</b>.'),
    T('My cousin Avi brought a lulav.', ['My', 'cousin', 'Avi'], 'Tap every word of the subject.', 'Who brought it? <b>My cousin Avi</b>.'),
    T('A big gray cloud covered the sun.', ['A', 'big', 'gray', 'cloud'], 'Tap every word of the subject.', 'What covered the sun? <b>A big gray cloud</b>.'),
    T('Our old wooden table got wet.', ['Our', 'old', 'wooden', 'table'], 'Tap every word of the subject.', 'What got wet? <b>Our old wooden table</b>.'),
    T('Shmuli and his brother sang.', ['Shmuli', 'and', 'his', 'brother'], 'Tap every word of the subject.', 'Who sang? <b>Shmuli and his brother</b>.')
  ],
  L3: [
    B('The tired boys went to sleep.', 'Add a subject. Build it.', 'Who went to sleep? <b>The tired boys</b>.', ['sleeps'], { show: '<p class="spsent">___ went to sleep.</p>' }),
    B('A loud wind shook the walls.', 'Add a subject. Build it.', 'What shook the walls? <b>A loud wind</b>.', ['shake'], { show: '<p class="spsent">___ shook the walls.</p>' }),
    B('Zeidy and I sang together.', 'Add a subject. Build it.', 'Who sang? <b>Zeidy and I</b>.', ['sing'], { show: '<p class="spsent">___ sang together.</p>' }),
    B('The hot soup smelled good.', 'Add a subject. Build it.', 'What smelled good? <b>The hot soup</b>.', ['smell'], { show: '<p class="spsent">___ smelled good.</p>' }),
    B('My little brother fell asleep.', 'Add a subject. Build it.', 'Who fell asleep? <b>My little brother</b>.', ['falls'], { show: '<p class="spsent">___ fell asleep.</p>' }),
    B('The bright lamp hung low.', 'Add a subject. Build it.', 'What hung low? <b>The bright lamp</b>.', ['hang'], { show: '<p class="spsent">___ hung low.</p>' })
  ],
  big: { label: 'Finish Eli\'s story', pic: '/pics/g1-sukkah-p5.webp', alt: 'Shmuli and Eli lean on the table and look out at the rain',
    lines: ['<b>Eli\'s story is missing its subjects:</b>', '___ began to fall. ___ ran inside. ___ made hot cocoa.'],
    steps: [
      So('Which subject fits each line? Sort them.', ['They tell who', 'They tell what'], [['Shmuli and I', 0], ['Big drops of rain', 1], ['Our kind Abba', 0], ['A cold wind', 1]], 'Who: <b>Shmuli and I, Our kind Abba</b>. What: <b>Big drops of rain, A cold wind</b>.', { pay: 'Now you have subjects to use!' }),
      B('Big drops of rain began to fall.', 'What began to fall? Build it.', 'What began to fall? <b>Big drops of rain</b>.', ['Abba'], { from: '___ began to fall.', to: 'Big drops of rain began to fall.' }),
      B('Shmuli and I ran inside.', 'Who ran inside? Build it.', 'Who ran inside? <b>Shmuli and I</b>.', ['rain'], { from: '___ ran inside.', to: 'Shmuli and I ran inside.' }),
      B('Our kind Abba made hot cocoa.', 'Who made cocoa? Build it.', 'Who made it? <b>Our kind Abba</b>.', ['wind'], { from: '___ made hot cocoa.', to: 'Our kind Abba made hot cocoa.' }),
      B('My brother drank the cocoa.', 'Add your own last line. Pick a subject.', 'Any who works: <b>My brother drank the cocoa.</b> or <b>Zeidy drank the cocoa.</b>', ['Zeidy', 'Eli'], { alt: ['Zeidy drank the cocoa.', 'Eli drank the cocoa.'], to: '*', show: '<p class="spsent">___ drank the cocoa.</p>' })
    ] },
  oops: { who: 'Avi', say: 'Avi says the subject is the soup. What went wrong?', wrote: 'Avi read: <b>Eli spilled the soup.</b>',
    opts: ['The sentence is about Eli, not the soup.', 'Soup is a person.', 'Soup needs a capital.'], right: 0,
    why: 'Who spilled? <b>Eli</b> did. The soup got spilled. The subject is <b>Eli</b>.', pay: 'Find who did the action!',
    fix: P('So what is the subject?', '<b>Eli spilled the soup.</b>', ['spilled', 'Eli', 'the soup'], 1, 'Who spilled? <b>Eli</b>.') },
  mixed: [
    P('What kind of sentence is it?', '<b>Bring me the cocoa.</b>', ['a statement', 'a question', 'a command', 'an exclamation'], 2, 'It tells you to do something. A command.'),
    B('Is the cocoa hot?', 'Turn it into a question.', 'Move <b>is</b> to the front: <b>Is the cocoa hot?</b>', ['.'], { show: '<p class="spsent">Statement: The cocoa is hot.</p>' }),
    So('Sort: sentence or fragment?', ['Sentence', 'Fragment'], [['The rain stopped.', 0], ['Two wet boots.', 1], ['We went out.', 0], ['Near the door.', 1]], 'Sentences: <b>The rain stopped. We went out.</b>'),
    P('Which end mark?', 'What a cozy night ___', ['.', '?', '!'], 2, 'A strong feeling: <b>What a cozy night!</b>')
  ],
  check: [
    P('Who is the subject?', '<b>Abba fixed the roof.</b>', ['the roof', 'Abba', 'fixed'], 1, 'Who fixed? <b>Abba</b>.'),
    P('What is the subject?', '<b>The thunder woke Eli.</b>', ['Eli', 'woke', 'The thunder'], 2, 'What woke Eli? <b>The thunder</b>. Eli did not do the waking.'),
    T('The two happy boys clapped.', ['The', 'two', 'happy', 'boys'], 'Tap every word of the subject.', 'Who clapped? <b>The two happy boys</b>.'),
    T('Zeidy and Abba said Kiddush.', ['Zeidy', 'and', 'Abba'], 'Tap every word of the subject.', 'Who said it? <b>Zeidy and Abba</b>.'),
    So('Sort: naming part or telling part?', NT, [['A tiny bird', 0], ['sat on the roof', 1], ['Our neighbor', 0], ['waved hello', 1]], 'Naming parts: <b>A tiny bird, Our neighbor</b>.'),
    B('The long paper chain broke.', 'Add a subject. Build it.', 'What broke? <b>The long paper chain</b>.', ['breaks'], { show: '<p class="spsent">___ broke.</p>' }),
    W('Who is the subject? Who\'s right?', '<b>Eli helped Zeidy.</b>', ['Shmuli', 'Eli'], ['Chaim', 'Zeidy'], 0, 'Who helped? <b>Eli</b>. Zeidy got the help.', { c: ['Dovid', 'helped'] }),
    P('Who is the subject?', '<b>My cousin swept the floor.</b>', ['My cousin', 'the floor', 'swept'], 0, 'Who swept? <b>My cousin</b>.'),
    T('A cold gray mist filled the yard.', ['A', 'cold', 'gray', 'mist'], 'Tap every word of the subject.', 'What filled the yard? <b>A cold gray mist</b>.'),
    B('Shmuli and I ate apples.', 'Add a subject. Build it.', 'Who ate? <b>Shmuli and I</b>.', ['eat'], { show: '<p class="spsent">___ ate apples.</p>' }),
    So('Sort: naming part or telling part?', NT, [['The new lamp', 0], ['glowed', 1], ['Eli and I', 0], ['read a book', 1]], 'Naming parts: <b>The new lamp, Eli and I</b>.'),
    W('What is the subject? Who\'s right?', '<b>The rain soaked the chairs.</b>', ['Dovid', 'the chairs'], ['Avi', 'the rain'], 1, 'What soaked them? <b>The rain</b>.', { c: ['Shmuli', 'soaked'] })
  ],
  done: { say: 'I can find the subject of a sentence!', pic: '/pics/g1-sukkah-p7.webp', alt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah',
    made: 'Eli\'s story, with the subjects you added', home: 'Point to a sentence in a book. Ask: who or what is it about?' }
});
