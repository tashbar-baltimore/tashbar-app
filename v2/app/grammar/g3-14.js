/* v2/app/grammar/g3-14.js: Grammar Level 3, Lesson 14: Punctuating simple and compound sentences.
   SOURCE: skill and order from her Grade 3 grammar book (lessons 17-18, Punctuating Simple and Compound Sentences; the second, a review, goes to the game). Our own sentences.
   The rules taught: a compound sentence gets a comma before its joining word (and, but, or). A simple sentence with two names or two actions joined with and gets no comma.
   Test it: cover the joining word. Is there a whole sentence on each side? Then a comma goes before it.
   Kept out (MISTAKES): every "does it need a comma?" sentence is shown with no comma at all, so the mark never gives it; simple builds carry a ',' decoy he must leave out;
   no lists of three (commas in a series were Level 2) and no "so" or "because" (not taught yet).
   Builds on: Level 3, Lesson 13: compound sentences. Engine: gr-unit.js. Story: the backyard campout (g2-camp pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var NC = ['add a comma before the joining word', 'keep the comma it has', 'no comma: leave it']   /* each is right somewhere (MISTAKES 47; FIX4 for 3L2) */, NQ = 'What should you do?', CB = ['Needs a comma', 'No comma'];
GRU({
  id: 'gr-g3-14', code: 'MECH.L03.03', game: { game: 'case', skill: 'MECH.L03.03' },
  alt: {},
  skill: 'I can put a comma in a compound sentence.',
  builds: 'Level 3, Lesson 13: compound sentences',
  photos: [['/pics/g2-camp-c1p2.webp', 'Dov points happily toward the sun while Shmuli, amazed, asks about a real campout'], ['/pics/g2-camp-c1p4.webp', 'Abba winks and hands the boys a box of homemade cupcakes'], ['/pics/g2-camp-c2p2.webp', 'The tent has flopped again as Dov\'s Abba hurries over smiling to help']],
  hook: { label: 'Comma or not?', title: 'Comma or <em>not</em>?',
    pic: '/pics/g2-camp-c1p4.webp', alt: 'At the kitchen table, Abba winks and hands the boys a box of homemade cupcakes',
    pair: [{ text: '<b>Abba winked and gave us cupcakes.</b>' }, { text: '<b>Abba winked, and we cheered.</b>' }], point: 'A whole sentence on each side of and? Put a comma before it.',
    lines: ['<b>Abba winked and gave us cupcakes.</b>', '<b>Abba winked, and we cheered.</b>', 'Why does only one have a comma?'] },
  hookb: P('Which one is a compound sentence?', '', ['Abba winked and gave us cupcakes.', 'Abba winked, and we cheered.', 'Abba winked at us.'], 1, 'Abba winked. We cheered. Two whole sentences joined: compound. It gets the comma.', { pay: 'You saw it!' }),
  warm: [
    P('What kind of sentence is it?', sh('Dov packed a bag, and Shmuli packed snacks.'), ['one simple sentence', 'a compound sentence', 'a fragment'], 1, 'Two subjects, each with its own predicate: compound.'),
    P('Which joining word fits best?', sh('We can play now, ___ we can play later.'), ['and', 'but', 'or'], 2, 'Now or later: a choice. <b>or</b>.')
  ],
  teach: [
    { label: 'compound: comma', title: 'A compound sentence gets a <em>comma</em>.', text: 'Abba winked, and we cheered.',
      steps: [['Abba winked. A whole sentence.', [0, 1], 'hA'], ['We cheered. A whole sentence.', [4, 5], 'hA'], ['The comma goes before the joining word.', [2], 'hB']],
      end: 'Compound sentence: a comma before and, but or or.' },
    { label: 'simple: no comma', title: 'A simple sentence gets <em>no</em> comma.', text: 'Abba winked and gave us cupcakes.',
      steps: [['Abba winked. A whole sentence.', [0, 1], 'hA'], ['Gave us cupcakes. Who? It does not say.', [3, 4, 5], 'hB'], ['Not two sentences. No comma.', [2], 'hB']],
      end: 'Two actions, one subject part: no comma.' },
    { label: 'the test', title: 'Cover the word and. <em>Test</em> both sides.', text: 'Eli slept and Hop slept too',
      steps: [['Left side: Eli slept. A whole sentence.', [0, 1], 'hA'], ['Right side: Hop slept too. A whole sentence.', [3, 4, 5], 'hA'], ['Two whole sentences. Put a comma before and.', [2], 'hB']],
      end: 'A whole sentence on each side? Then a comma before the joining word.' }
  ],
  we: [
    P(NQ, sh('Dov laughed and Shmuli laughed too.'), NC, 0, 'Dov laughed. Shmuli laughed too. Two whole sentences: <b>Dov laughed, and Shmuli laughed too.</b>', { hint: 'Cover and. Is each side a whole sentence?' }),
    W('Does it need a comma? Who\'s right?', sh('Eli sat up and rubbed his eyes.'), ['Dovid', 'Yes. Every and needs a comma before it.'], ['Avi', 'No. Rubbed his eyes has no who.'], 1, 'Rubbed his eyes is not a whole sentence. One subject part: no comma.', { hint: 'Cover and. Test the right side.', pay: 'Avi is right!' }),
    B('The tent flopped, but nobody was hurt.', 'Build it. Put the comma in.', 'Two whole sentences, so a comma before but.', [], { show: sh('The tent flopped but nobody was hurt.'), hint: 'The comma goes before the joining word.' }),
    B('Dov and Shmuli held the poles.', 'Build it. Does it need a comma?', 'Dov and Shmuli is one subject part. No comma.', [','], { show: sh('Dov and Shmuli held the poles.'), hint: 'Cover and. Is each side a whole sentence?', alt: ['Shmuli and Dov held the poles.'] })
  ],
  levels: ['Level 1: comma or no comma?', 'Level 2: where does it go?', 'Level 3: build it right'],
  L1: [
    P(NQ, sh('The sun set, and the sky turned pink.'), NC, 1, 'The sun set. The sky turned pink. Two whole sentences, and the comma is there before and.'),
    P(NQ, sh('Hop sniffed the crumbs and ate them.'), NC, 2, 'Ate them. Who? It does not say. One subject part: no comma.'),
    P(NQ, sh('Eli wanted to stay up but he fell asleep.'), NC, 0, 'Eli wanted to stay up. He fell asleep. Two whole sentences: a comma before but.'),
    P(NQ, sh('Dov and Eli ate cupcakes.'), NC, 2, 'Dov and Eli is one subject part. No comma.'),
    So('Sort them. The commas are left out.', CB, [['We sang and Abba clapped.', 0], ['We sang and clapped.', 1], ['Hop hid or he ran off.', 0], ['Hop hid and slept.', 1]], 'A whole sentence on each side needs a comma: <b>We sang, and Abba clapped. Hop hid, or he ran off.</b>'),
    P(NQ, sh('Shmuli woke up and looked outside.'), NC, 2, 'Looked outside. Who? It does not say. No comma.'),
    So('Sort them. The commas are left out.', CB, [['The fire was warm but the wind was cold.', 0], ['Dov sat and read.', 1], ['Eli ran but Hop was faster.', 0], ['Abba and Zeidy sang.', 1]], 'A whole sentence on each side needs a comma: <b>The fire was warm, but the wind was cold. Eli ran, but Hop was faster.</b>', { hint: 'Cover the joining word. Is there a whole sentence on each side?' }),
    So('Sort them. The commas are left out.', CB, [['We can hike or we can swim.', 0], ['Shmuli ate and drank.', 1], ['The moon rose and the stars came out.', 0], ['Dov or Eli will cook.', 1]], 'A whole sentence on each side needs a comma: <b>We can hike, or we can swim. The moon rose, and the stars came out.</b>', { hint: 'Cover the joining word. Is there a whole sentence on each side?' })
  ],
  L2: [
    P('Where does the comma go?', sh('The tent was small but everyone fit.'), ['after small', 'after but', 'after everyone'], 0, 'Before the joining word: <b>The tent was small, but everyone fit.</b>'),
    P('Where does the comma go?', sh('We can sleep now or we can talk.'), ['after or', 'after now', 'after can'], 1, 'Before the joining word: <b>We can sleep now, or we can talk.</b>'),
    W('Where does the comma go? Who\'s right?', sh('Dov packed snacks and Eli packed a quilt.'), ['Naftali', 'After and. It goes after the joining word.'], ['Chaim', 'After snacks. It goes before and.'], 1, 'Before the joining word: <b>Dov packed snacks, and Eli packed a quilt.</b>', { c: ['Avi', 'After Eli. It goes after the second name.'] }),
    P('Where does the comma go?', sh('The birds sang and the sun came up.'), ['after birds', 'after and', 'after sang'], 2, 'Before the joining word: <b>The birds sang, and the sun came up.</b>'),
    P('Which one is written right?', '', ['Abba smiled, and waved.', 'Abba smiled and waved.', 'Abba, smiled and waved.'], 1, 'One subject part, two actions: no comma. <b>Abba smiled and waved.</b>'),
    P('Which one is written right?', '', ['Eli slept and, Dov read.', 'Eli slept and Dov, read.', 'Eli slept, and Dov read.'], 2, 'Two whole sentences: a comma before and. <b>Eli slept, and Dov read.</b>'),
    T('The tent was small but everyone fit.', ['small', 'but'], 'Tap the 2 words the comma goes between.', 'Before the joining word: <b>The tent was small, but everyone fit.</b>', { hint: 'Find the joining word. The comma goes just before it.' }),
    T('The fire went out and we went to bed.', ['out', 'and'], 'Tap the 2 words the comma goes between.', 'Before the joining word: <b>The fire went out, and we went to bed.</b>', { hint: 'Find the joining word. The comma goes just before it.' }),
    T('We can roast corn or we can roast apples.', ['corn', 'or'], 'Tap the 2 words the comma goes between.', 'Before the joining word: <b>We can roast corn, or we can roast apples.</b>', { hint: 'Find the joining word. The comma goes just before it.' })
  ],
  L3: [
    B('Shmuli yawned, and Dov laughed.', 'Build it. Put the comma in.', 'Two whole sentences: a comma before and.', [], { show: sh('Shmuli yawned and Dov laughed.') }),
    B('Eli hugged Hop and fell asleep.', 'Build it. Does it need a comma?', 'Fell asleep has no who. No comma.', [','], { show: sh('Eli hugged Hop and fell asleep.'), one: 'time order' }),
    B('We can eat inside, or we can eat outside.', 'Build it. Put the comma in.', 'Two whole sentences: a comma before or.', [], { show: sh('We can eat inside or we can eat outside.') }),
    B('Abba and Dov fixed the tent.', 'Build it. Does it need a comma?', 'Abba and Dov is one subject part. No comma.', [','], { show: sh('Abba and Dov fixed the tent.'), alt: ['Dov and Abba fixed the tent.'] }),
    B('The tent fell, but we laughed.', 'Build it. Put the comma in.', 'Two whole sentences: a comma before but.', [], { show: sh('The tent fell but we laughed.') }),
    B('Hop climbed up and sat down.', 'Build it. Does it need a comma?', 'Sat down has no who. No comma.', [','], { show: sh('Hop climbed up and sat down.'), one: 'time order' })
  ],
  big: { label: 'Dov\'s campout plan', pic: '/pics/g2-camp-c1p2.webp', alt: 'In a green backyard at sunset, Dov points happily toward the sun while Shmuli, amazed, asks about a real campout',
    lines: ['<b>Dov\'s plan</b> has no commas at all!', 'Put a comma only where it belongs.'],
    steps: [
      So('First: which ones need a comma?', CB, [['We will set up the tent and Abba will help.', 0], ['We will eat and talk.', 1], ['Eli can come or he can stay.', 0], ['Shmuli and I will wake early.', 1]], 'A whole sentence on each side needs a comma.', { pay: 'All four!' }),
      B('We will set up the tent, and Abba will help.', 'Build it. Put the comma in.', 'Two whole sentences: a comma before and.', [], { from: 'We will set up the tent and Abba will help.', to: 'We will set up the tent, and Abba will help.', show: sh('We will set up the tent and Abba will help.') }),
      B('We will eat and talk.', 'Build it. Does it need a comma?', 'Talk has no who. No comma.', [','], { from: 'We will eat and talk.', to: 'We will eat and talk.', show: sh('We will eat and talk.') }),
      B('Eli can come, or he can stay.', 'Build it. Put the comma in.', 'Two whole sentences: a comma before or.', [], { from: 'Eli can come or he can stay.', to: 'Eli can come, or he can stay.', show: sh('Eli can come or he can stay.') }),
      B('It will be dark, but we will have a lantern.', 'Pick the joining word. Build it with the comma.', 'Dark, but a lantern: a turn. <b>It will be dark, but we will have a lantern.</b>', ['or'], { to: '*', show: sh('It will be dark ___ we will have a lantern.') })
    ] },
  oops: { who: 'Chaim', say: 'Chaim put in a comma. What went wrong?', wrote: 'Chaim wrote:<br><b>Shmuli packed a bag, and zipped it.</b>',
    opts: ['Zipped it has no who. No comma.', 'The comma goes after and.', 'It needs a question mark.'], right: 0,
    why: 'Cover and. Zipped it is not a whole sentence. One subject part: <b>Shmuli packed a bag and zipped it.</b>', pay: 'Sharp eyes!',
    fix: B('Shmuli packed a bag and zipped it.', 'Fix it. Build it.', 'No comma: <b>Shmuli packed a bag and zipped it.</b>', [',']) },
  mixed: [
    P('Which is the subject part?', sh('Hop and the turtle sat on a stone.'), ['Hop', 'Hop and the turtle', 'Hop and the turtle sat'], 1, 'Who sat? <b>Hop and the turtle</b>, both.'),
    P('What is it?', sh('Next to the big tent.'), ['a sentence', 'a fragment', 'a question'], 1, 'Who? What happened? It does not say. A fragment.'),
    P('Which end mark fits?', '<p class="spsent">Shmuli shouts with joy:<br><b>What a great campout this is___</b></p>', ['.', '?', '!'], 2, 'He shouts with joy. An exclamation mark.')
  ],
  check: [
    P(NQ, sh('Dov read and Eli drew.'), NC, 0, 'Dov read. Eli drew. Two whole sentences: a comma before and.'),
    P(NQ, sh('Eli read and drew.'), NC, 2, 'Drew has no who. No comma.'),
    P('Where does the comma go?', sh('The night was cold but the tent was warm.'), ['after but', 'after cold', 'after tent'], 1, 'Before the joining word: <b>The night was cold, but the tent was warm.</b>'),
    B('Abba called, and we ran inside.', 'Build it. Put the comma in.', 'Two whole sentences: a comma before and.', [], { show: sh('Abba called and we ran inside.') }),
    B('Dov and Eli shook hands.', 'Build it. Does it need a comma?', 'One subject part: no comma.', [','], { show: sh('Dov and Eli shook hands.'), alt: ['Eli and Dov shook hands.'] }),
    W('Does it need a comma? Who\'s right?', sh('We can sing or we can read.'), ['Dovid', 'Yes. Each side is a whole sentence.'], ['Avi', 'No. Or never takes a comma before it.'], 0, 'We can sing. We can read. A comma before or.', { c: ['Chaim', 'No. It is one short sentence.'] }),
    P('Which one is written right?', '', ['Hop ate a crumb and, slept.', 'Hop ate a crumb, and slept.', 'Hop ate a crumb and slept.'], 2, 'One subject part: no comma. <b>Hop ate a crumb and slept.</b>'),
    P(NQ, sh('The sun came up, and the birds sang.'), NC, 1, 'Two whole sentences, and the comma is there before and.'),
    B('I was cold, but Eli was warm.', 'Build it. Put the comma in.', 'Two whole sentences: a comma before but.', [], { show: sh('I was cold but Eli was warm.') }),
    P(NQ, sh('Shmuli and Dov tiptoed out.'), NC, 2, 'One subject part: no comma.'),
    P('Which one is written right?', '', ['We packed, and Abba drove.', 'We packed and, Abba drove.', 'We, packed and Abba drove.'], 0, 'Two whole sentences: a comma before and. <b>We packed, and Abba drove.</b>'),
    B('Eli woke up and smiled.', 'Build it. Does it need a comma?', 'Smiled has no who. No comma.', [','], { show: sh('Eli woke up and smiled.'), one: 'time order' }),
    T('The wind blew but the tent stayed up.', ['blew', 'but'], 'Tap the 2 words the comma goes between.', 'Before the joining word: <b>The wind blew, but the tent stayed up.</b>')
  ],
  done: { say: 'I can put commas in the right place!', pic: '/pics/g2-camp-c2p2.webp', alt: 'The tent has flopped again as Dov\'s Abba hurries over smiling to help, while the boys watch',
    made: 'Dov\'s campout plan, with commas', home: 'Say one sentence that needs a comma and one that does not.' }
});
