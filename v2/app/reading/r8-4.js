/* v2/app/reading/r8-4.js: Reading Level 8, Lesson 4: Nonfiction and story side by side (RDG.L08.04). Seat RD-BUILD-78.
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4: the frum story, then a nonfiction connection).
   Both texts are our own: "How a Sefer Torah Is Written" (nonfiction) and "One Letter" (a story: Avrumi, whose Abba is a
   sofer, C45-map section 5). Facts kept to what is known: klaf from a kosher animal; a quill and black ink; every letter
   must stand alone, not touching another; 304,805 letters; one letter missing or broken and the Torah cannot be used
   until it is fixed; about a year to write. Kodesh: reviewed by a rebbe once live.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1..r8-3; the side-by-side teach card uses `vs`.
   Rules taught: nonfiction gives true facts; a story shows people, what they do and how they feel; read them side by side:
   find what is in both, what is only in one, and use the facts to explain the story (why Abba stopped).
   The oops: saying the nonfiction tells how Abba felt.
   Two-right test: every "nonfiction only, story only, in both" card was checked against both texts word by word.
   Who's right?: Tzvi Hirsch (we), Yehuda (L2), Binyamin (check); oops Chaim.
   Builds on: Level 8, Lesson 3 (history through a novel). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WH = 'Where does it say so?';
var BINS = ['nonfiction only', 'story only', 'in both'];
var NF = [
  'A sofer writes a Sefer Torah on klaf, a parchment made from the skin of a kosher animal.',
  'He uses a quill and special black ink. Every letter must stand alone. No letter may touch another one.',
  'A Sefer Torah has 304,805 letters. If even one letter is missing or broken, the Torah cannot be used until it is fixed.',
  'Writing a whole Sefer Torah takes about a year.'
];
var ST = [
  'Avrumi sat very still beside Abba\'s desk. Abba dipped his quill and wrote one letter, then another.',
  'Suddenly Abba stopped. A tiny drop of ink had spread toward the next letter. He held his breath.',
  'Abba took a thin, sharp tool. Slowly, he scraped the drop away. Now each letter stood alone again.',
  'Avrumi asked why he worked so slowly. Abba smiled. He said that a Torah needs every single letter.'
];
var NFB = '<p class="spsent"><b>Nonfiction:</b> ' + NF[1] + '</p>';
var PIC = '/pics/lang-sent-sefer-torah-shul.webp', ALT = 'Men and boys dance in shul around a new sefer Torah in a velvet cover';
GRU({
  id: 'rd-r8-4', code: 'RDG.L08.04', game: { game: 'word-tower', skill: 'RDG.L08.04' }, shufPicks: true, per: 5,
  grower: { label: 'Side by side', slots: 40 },
  skill: 'I can read nonfiction and a story side by side.',
  builds: 'Level 8, Lesson 3: history through a novel',
  photos: [[PIC, ALT], ['/pics/kkriyah-torah.webp', 'A sefer Torah in a plain blue velvet cover with gold bands']],
  hook: { label: 'One Letter', title: 'Nonfiction and story', pic: PIC, alt: ALT,
    lines: ['<b>One Letter</b>', 'Avrumi watches his Abba write a Torah.', 'Today: a true text and a story, side by side.'] },
  hookb: P('Why did Abba stop?', ST[1], ['Ink spread toward a letter.', 'He was tired of writing for so long.', 'Avrumi called him.'], 0, 'Ink spread. <b>The facts will tell why that matters.</b>', { pay: 'Now find out why!' }),
  warm: [
    P('What is historical fiction?', '', ['real history with made-up people', 'a diary someone kept every day', 'a list of dates and the kings of that time'], 0, '<b>Real history with made-up people</b>.'),
    P('Where do you check the history?', '', ['in a nonfiction book', 'in a comic book', 'in another novel about him'], 0, 'In <b>a nonfiction book</b>.')
  ],
  teach: [
    { label: 'nonfiction', title: 'Nonfiction gives facts', text: 'No letter may touch another one.',
      steps: [['Nonfiction gives <b>true facts</b>.', [], 'hA'], ['The fact: letters must <b>not touch</b>.', [0, 1, 2, 3], 'hA']],
      end: 'Nonfiction teaches what is true.' },
    { label: 'a story', title: 'A story shows people', text: 'Abba stopped and held his breath.',
      steps: [['A story shows a person: <b>Abba</b>.', [0], 'hD'], ['And how he feels: <b>held his breath</b>.', [3, 4, 5], 'hB']],
      end: 'A story shows people and how they feel.' },
    { label: 'side by side', title: 'The fact explains the story', vs: 'No letter may touch another one.', text: 'Ink spread toward the next letter.',
      steps: [['Read them side by side.', [], 'hA'], ['Now you know why Abba stopped: <b>the letters might touch</b>.', [1, 2, 3, 4, 5], 'hA']],
      end: 'The facts explain the story.' }
  ],
  we: [
    T(NF[1], ['quill', 'ink'], 'What does a sofer write with? Tap 2 words.', 'A <b>quill</b> and black <b>ink</b>.', { hint: 'Read the first sentence.' }),
    T(ST[1], ['held'], 'How does Abba feel? Tap the word.', 'He <b>held</b> his breath: he is worried.', { hint: 'What did he do with his breath?' }),
    So(WH, BINS, [['A Torah has 304,805 letters.', 0], ['Avrumi sat by the desk.', 1], ['A sofer uses a quill.', 2], ['Abba scraped the drop away.', 1]], 'Nonfiction only: <b>the letters count</b>. Story only: <b>Avrumi, the scraping</b>. Both: <b>a quill</b>.', { hint: 'Look for it in each text.' }),
    W(RT, 'Why did Abba scrape the drop away?', ['Tzvi Hirsch', 'Letters may not touch. The nonfiction says so.'], ['Naftali', 'He did not like the color.'], 0, 'Tzvi Hirsch uses the fact to explain the story: <b>letters may not touch</b>.', { c: ['Chaim', 'He wanted to start over.'], show: NFB, hint: 'What does the nonfiction say?', pay: 'Tzvi Hirsch used the fact!' })
  ],
  levels: ['Level 1: fact or story', 'Level 2: One Letter', 'Level 3: side by side'],
  L1: [
    P('Which is nonfiction?', '', ['A guide to how bees make honey.', 'A tale of a bee who sings songs to all the flowers.', 'A poem about a bee.'], 0, 'True facts about bees: <b>nonfiction</b>.'),
    P('What does a story show?', '', ['people and how they feel', 'only a long list of facts and numbers', 'a map of a country'], 0, 'A story shows <b>people and feelings</b>.'),
    T('Shmuli held the jar tightly. His hands shook as the bee buzzed near.', ['shook'], 'Tap how he feels.', 'His hands <b>shook</b>: he is afraid.'),
    T('Bees can sting only once. Then the bee dies.', ['once'], 'Tap the fact word.', 'A bee stings only <b>once</b>.'),
    P('Why read them side by side?', '', ['The facts explain the story.', 'They are the very same text, word for word.', 'Stories never have facts.'], 0, '<b>The facts explain the story.</b>'),
    So(WH, BINS, [['honey', 2], ['Shmuli was afraid.', 1], ['A bee stings only once.', 0], ['Shmuli held a jar.', 1]], 'Both: <b>honey</b>. Story only: <b>Shmuli</b>. Nonfiction only: <b>stings once</b>.', { show: '<p class="spsent"><b>Nonfiction:</b> Bees make honey. A bee stings only once.</p><p class="spsent"><b>Story:</b> Shmuli held a jar of honey. He was afraid of the bee.</p>' }),
    P('Which tells how a person feels?', '', ['a story', 'a list of facts', 'a dictionary'], 0, '<b>A story</b> shows feelings.')
  ],
  L2: [
    T(NF[0], ['klaf'], 'What does a sofer write on? Tap the word.', 'He writes on <b>klaf</b>.'),
    T(NF[0], ['kosher', 'animal'], 'Where does klaf come from? Tap 2 words.', 'From the skin of a <b>kosher animal</b>.'),
    T(NF[3], ['year'], 'How long does it take? Tap the word.', 'About a <b>year</b>.'),
    T(ST[0], ['still'], 'How did Avrumi sit? Tap the word.', 'He sat very <b>still</b>.'),
    W(RT, 'Why did Avrumi sit so still?', ['Yehuda', 'So Abba could write with care.'], ['Chaim', 'He was asleep.'], 0, 'Yehuda puts it together: a sofer must be careful with <b>every letter</b>.', { c: ['Avrumi', 'He was cold.'], pay: 'Yehuda put it together!' }),
    T(ST[2], ['sharp', 'tool'], 'What did Abba use? Tap 2 words.', 'A thin, <b>sharp tool</b>.'),
    P('What did Abba say a Torah needs?', ST[3], ['every single letter', 'a fast sofer', 'a lot of black ink and a new quill'], 0, 'A Torah needs <b>every single letter</b>.')
  ],
  L3: [
    So(WH, BINS, [['It takes about a year.', 0], ['Abba smiled.', 1], ['A sofer writes with ink.', 2], ['Klaf comes from a kosher animal.', 0]], 'Nonfiction only: <b>a year, klaf</b>. Story only: <b>Abba smiled</b>. Both: <b>ink</b>.'),
    P('Which fact explains why Abba worked so slowly?', NF[2], ['One broken letter and the Torah cannot be used.', 'A Torah is made of klaf from the skin of a kosher animal.', 'It takes a year.'], 0, 'One letter matters: <b>a broken letter makes it unusable</b>.'),
    P('What does only the story give?', '', ['how Abba and Avrumi felt', 'how many letters there are', 'what klaf is'], 0, 'Only the story shows <b>how they felt</b>.'),
    B('The fact explains why Abba stopped.', 'Build it.', 'Side by side: <b>the fact explains why Abba stopped</b>.', ['felt']),
    P('What is the same in both?', '', ['Every letter matters.', 'Avrumi sits by the desk.', 'There are 304,805 letters.'], 0, 'Both show it: <b>every letter matters</b>.'),
    P(WH, 'Abba held his breath.', ['only in the story', 'only in the nonfiction', 'in both'], 0, 'Feelings are <b>only in the story</b>.'),
    P(WH, 'A sofer dips a quill in ink.', ['in both', 'only in the story', 'only in the nonfiction'], 0, 'Quill and ink are in <b>both</b>.')
  ],
  big: { label: 'My side by side chart', pic: PIC, alt: ALT,
    lines: ['<b>Make a side by side chart.</b>', 'Facts, story, and what is in both.'],
    steps: [
      T(NF[1], ['alone'], 'The rule: how must each letter stand?', 'Every letter must stand <b>alone</b>.', { to: 'Fact: every letter stands alone.' }),
      T(ST[1], ['spread'], 'What did the ink do? Tap the word.', 'The ink had <b>spread</b>.', { to: 'Story: ink spread toward a letter.' }),
      P('Why did Abba stop?', ST[1], ['The letters might touch.', 'The quill in his hand broke in two.', 'It was time to eat.'], 0, 'The fact explains it: <b>letters may not touch</b>.', { show: NFB, to: 'Why: the letters might touch.' }),
      So(WH, BINS, [['304,805 letters', 0], ['Avrumi asked why.', 1], ['a quill', 2], ['Abba scraped the drop.', 1]], 'Nonfiction only: <b>the count</b>. Story only: <b>Avrumi, scraping</b>. Both: <b>a quill</b>.', { to: 'Both: a quill, ink, every letter.' }),
      P('What do both teach?', '', ['Every letter of the Torah matters.', 'Ink is black.', 'Abba likes to sit at his big wooden desk.'], 0, 'Together: <b>every letter matters</b>.', { to: 'Both: every letter matters.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim read both. What went wrong?', wrote: 'Chaim writes: <b>The nonfiction tells how Abba felt.</b>',
    opts: ['The story tells how Abba felt. Nonfiction gives facts.', 'Abba is not in the story at all, only in the facts.', 'Felt needs two t letters.'], right: 0,
    why: 'Abba is only in the story. Nonfiction gives <b>facts</b>, not his feelings.', pay: 'Facts here, feelings there!',
    fix: B('The story tells how Abba felt.', 'Fix it. Build it.', '<b>The story</b> shows how Abba felt.', ['nonfiction'], { show: fixit('The nonfiction tells how Abba felt.') }) },
  mixed: [
    P('In the 1492 novel, who is made up?', '', ['Yosef', 'Queen Isabella', 'the Sultan of Turkey'], 0, '<b>Yosef</b> is made up by the author.'),
    P('What do quote marks show?', '', ['a person\u2019s exact words', 'the name of a book', 'where a chapter ends in a book'], 0, 'Quote marks hold <b>exact words</b>.'),
    P('Which is a theme?', '', ['Every letter matters.', 'a quill', 'the desk in the next room'], 0, 'A lesson: <b>every letter matters</b>.'),
    P('Which question word fits?', 'Answer: <b>about a year</b>', ['How long', 'Who', 'Where'], 0, 'A length of time: <b>How long</b>.')
  ],
  check: [
    T(NF[2], ['missing'], 'Tap the word that means not there.', 'A letter that is <b>missing</b>.'),
    So(WH, BINS, [['Klaf is parchment.', 0], ['Avrumi sat still.', 1], ['a quill and ink', 2], ['Abba smiled.', 1]], 'Nonfiction only: <b>klaf</b>. Story only: <b>Avrumi, smiled</b>. Both: <b>quill and ink</b>.'),
    T(ST[3], ['slowly'], 'How did Abba work? Tap the word.', 'He worked <b>slowly</b>.'),
    W(RT, 'Why does a Torah need every letter?', ['Binyamin', 'One missing letter and it cannot be used.'], ['Yehuda', 'Letters are pretty.'], 0, 'Binyamin uses the fact: <b>one letter missing, it cannot be used</b>.', { c: ['Naftali', 'Abba likes to count.'] }),
    T(NF[1], ['touch'], 'What may no letter do? Tap the word.', 'No letter may <b>touch</b> another.'),
    P('Which is nonfiction?', '', ['How a Sefer Torah Is Written', 'One Letter, a story', 'The Road From Toledo, a novel'], 0, 'True facts: <b>How a Sefer Torah Is Written</b>.'),
    P('What does a story show?', '', ['people and how they feel', 'only true facts and numbers', 'a list of tools'], 0, 'A story shows <b>people and feelings</b>.'),
    P(WH, 'A Sefer Torah has 304,805 letters.', ['only in the nonfiction', 'only in the story', 'in both'], 0, 'The count is <b>only in the nonfiction</b>.'),
    T(ST[2], ['again'], 'Tap the word that means once more.', 'Each letter stood alone <b>again</b>.'),
    P('Why did Abba scrape the ink?', ST[2], ['So no letter would touch another.', 'So the klaf would look shiny and new.', 'So Avrumi could have a turn to try it too.'], 0, 'The fact: <b>no letter may touch another</b>.'),
    P('Why read them side by side?', '', ['The facts explain the story.', 'Both are made up.', 'Both are long lists of facts and numbers.'], 0, '<b>The facts explain the story.</b>'),
    P('What do both texts teach?', '', ['Every letter matters.', 'Ink is cheap.', 'Writing a Torah is quick and fast.'], 0, 'Both show: <b>every letter matters</b>.')
  ],
  done: { say: 'I can read them side by side!', pic: '/pics/kkriyah-torah.webp', alt: 'A sefer Torah in a plain blue velvet cover with gold bands',
    made: 'My side by side chart', home: 'Read a true page and a story on the same topic. What is in both?' }
});
