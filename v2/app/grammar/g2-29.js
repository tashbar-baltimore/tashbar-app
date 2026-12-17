/* v2/app/grammar/g2-29.js: Grammar Level 2, Lesson 29: Adverbs, how, when and where (GRAM.L02.28).
   SOURCE: skill and order from her grammar books (Grade 2 map row 28). Our own sentences (her rule).
   The rule taught: an adverb tells how, when or where an action happens. Many how words end in -ly: quiet, quietly.
   Checked against breaking words: friendly, lovely, silly (-ly words that tell about a noun) are never used; fast, hard, early, late,
   loud, slow, tight (one word for both) are never used, so 'reads slow' is never judged; in, up, down, home (they also start a
   where-phrase or name a place) are never used; today, tonight are never the naming part; no where-phrase (in bed) stands
   next to a where-question. How words: slowly, softly, loudly, quickly, gently, quietly, carefully, politely, sadly.
   When: now, soon, later, tonight, today. Where: here, there, inside, outside, upstairs, downstairs, away.
   Two-right test: an adverb can move (Eli slowly reads), so every build lists its other right order in alt; a build's first
   word is a name, so 'Slowly Eli reads' cannot be built with its capital. Decoys are words that cannot fit (reading, quiet).
   Builds on: Lesson 14, action verbs. Engine: gr-unit.js. Story: Eli reads (g1-reads). Shmuli writes the note. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var HWW = ['how', 'when', 'where'];
var ADV = 'Tap every adverb.';
var SORT = 'How, when or where? Sort.';
var RIGHT = 'Which one is right?';
GRU({
  id: 'gr-g2-29', code: 'GRAM.L02.28',
  skill: 'I can find adverbs that tell how, when and where.',
  builds: 'Lesson 14: action verbs',
  alt: {
    'Eli reads slowly.': ['Eli slowly reads.'],
    'Shmuli reads quietly.': ['Shmuli quietly reads.'],
    'Eli taps the page gently.': ['Eli gently taps the page.'],
    'Hop hops carefully.': ['Hop carefully hops.'],
    'Eli asks politely.': ['Eli politely asks.'],
    'Shmuli reads softly.': ['Shmuli softly reads.']
  },
  photos: [['/pics/g1-reads-p2.webp', 'Eli tugs Shmuli\'s sleeve at bedtime'], ['/pics/g1-reads-p6b.webp', 'Eli sounds out the little book'], ['/pics/g1-reads-p8b.webp', 'Eli reads to Hop on the bed']],
  hook: { label: 'Eli reads', title: 'Which one tells you how?',
    pic: '/pics/g1-reads-p6b.webp', alt: 'Eli, in blue striped pajamas, sounds out a little picture book with his finger under the line and his tongue out while Shmuli watches, delighted, and Hop peeks from the blanket',
    pair: [{ text: 'Eli reads.' }, { text: 'Eli reads <b>slowly</b>.' }], point: 'Slowly tells how Eli reads.',
    lines: ['<b>Eli reads.</b>', '<b>Eli reads slowly.</b>', 'Today: adverbs.'] },
  hookb: P('Which word tells how?', S('Shmuli whispers softly.'), ['Shmuli', 'whispers', 'softly'], 2, 'How does he whisper? <b>Softly</b>.', { pay: 'Softly, right!' }),
  warm: [
    P('Which word is the action?', S('Chaim jumps on the bed.'), ['Chaim', 'jumps', 'bed'], 1, 'What does Chaim do? He <b>jumps</b>.'),
    P('Which word is the action?', S('Zeidy pours the milk.'), ['pours', 'Zeidy', 'milk'], 0, 'What does Zeidy do? He <b>pours</b>.')
  ],
  teach: [
    { label: 'how', title: 'An adverb tells <em>how</em>.', text: 'Eli reads slowly.',
      steps: [['<b>Reads</b> is the action.', [1], 'hA'], ['How does Eli read? <b>Slowly</b>.', [2], 'hB']],
      end: 'Slowly is an adverb. It tells how.' },
    { label: 'add -ly', title: 'Many how words add <em>-ly</em>.', text: 'Shmuli is quiet. He reads quietly.',
      steps: [['<b>Quiet</b> tells about Shmuli.', [2], 'hA'], ['<b>Quietly</b> tells how he reads.', [6], 'hB']],
      end: 'How does he do it? Add -ly.' },
    { label: 'when', title: 'An adverb tells <em>when</em>.', text: 'Shmuli reads tonight.',
      steps: [['<b>Reads</b> is the action.', [1], 'hA'], ['When does he read? <b>Tonight</b>.', [2], 'hB']],
      end: 'Now, soon, later, tonight tell when.' },
    { label: 'where', title: 'An adverb tells <em>where</em>.', text: 'Hop sleeps inside.',
      steps: [['<b>Sleeps</b> is the action.', [1], 'hA'], ['Where does Hop sleep? <b>Inside</b>.', [2], 'hB']],
      end: 'Here, inside, upstairs tell where.' }
  ],
  we: [
    T('Eli reads slowly now.', ['slowly', 'now'], ADV, '<b>Slowly</b> tells how. <b>Now</b> tells when.', { hint: 'Ask: how? when? where?' }),
    So(SORT, HWW, [['softly', 0], ['soon', 1], ['upstairs', 2], ['quickly', 0], ['later', 1], ['here', 2]], 'How: <b>softly, quickly</b>. When: <b>soon, later</b>. Where: <b>upstairs, here</b>.', { hint: 'Ask each one: how, when or where?' }),
    B('Eli reads slowly.', 'Build it. Tell how Eli reads.', 'How? <b>Slowly</b>.', ['reading'], { hint: 'Start with Eli.' }),
    W('Who\'s right?', 'Which word tells where? Hop sleeps upstairs tonight.', ['Chaim', 'Tonight. It tells about his sleep.'], ['Naftali', 'Upstairs. It tells where he sleeps.'], 1, 'Where does Hop sleep? <b>Upstairs</b>. Tonight tells when. Sleeps is the action.', { c: ['Dovid', 'Sleeps. It is what Hop does.'], hint: 'Ask: where?', pay: 'Naftali got it!' })
  ],
  levels: ['Level 1: find the adverb', 'Level 2: how, when or where', 'Level 3: build and spell it'],
  L1: [
    F('Tap every word that tells how.', ['slowly', 'soon', 'softly', 'here', 'loudly', 'now'], ['slowly', 'softly', 'loudly'], 'How: <b>slowly, softly, loudly</b>.'),
    P('Which word tells when?', S('Avi reads now.'), ['Avi', 'reads', 'now'], 2, 'When does he read? <b>Now</b>.'),
    T('Tonight Shmuli reads softly.', ['Tonight', 'softly'], ADV, '<b>Tonight</b> tells when. <b>Softly</b> tells how.'),
    P('Which word tells where?', S('Hop hides here.'), ['Hop', 'hides', 'here'], 2, 'Where does Hop hide? <b>Here</b>.'),
    F('Tap every word that tells when.', ['later', 'gently', 'today', 'outside', 'soon', 'sadly'], ['later', 'today', 'soon'], 'When: <b>later, today, soon</b>.'),
    T('Abba waits downstairs and sings softly.', ['downstairs', 'softly'], ADV, '<b>Downstairs</b> tells where. <b>Softly</b> tells how.')
  ],
  L2: [
    So(SORT, HWW, [['gently', 0], ['tonight', 1], ['outside', 2], ['sadly', 0], ['now', 1], ['there', 2]], 'How: <b>gently, sadly</b>. When: <b>tonight, now</b>. Where: <b>outside, there</b>.'),
    P(RIGHT, '', ['Eli asks polite.', 'Eli asks politely.', 'Eli asks politeness.'], 1, 'How does Eli ask? <b>Politely</b>, with -ly.'),
    W('Who\'s right?', 'Which word tells how? Eli turns the page carefully.', ['Yehuda', 'Carefully. It tells how he turns it.'], ['Avi', 'Page. It is what he turns.'], 0, 'How does he turn it? <b>Carefully</b>. Page is a noun. Turns is the action.', { c: ['Binyamin', 'Turns. It is the action.'] }),
    P('Which word tells when?', S('Dovid will read later.'), ['Dovid', 'later', 'read'], 1, 'When will he read? <b>Later</b>.'),
    P(RIGHT, '', ['Shmuli reads quiet.', 'Shmuli reads quietness.', 'Shmuli reads quietly.'], 2, 'How does he read? <b>Quietly</b>.'),
    So(SORT, HWW, [['away', 2], ['loudly', 0], ['soon', 1], ['inside', 2], ['quickly', 0], ['today', 1]], 'How: <b>loudly, quickly</b>. When: <b>soon, today</b>. Where: <b>away, inside</b>.')
  ],
  L3: [
    B('Eli reads slowly.', 'Build it. Tell how Eli reads.', 'How? <b>Slowly</b>.', ['reading']),
    B('Shmuli reads quietly.', 'Build it. Tell how Shmuli reads.', 'How? <b>Quietly</b>, with -ly.', ['quiet']),
    B('Hop sleeps inside.', 'Build it. Tell where Hop sleeps.', 'Where? <b>Inside</b>.', ['sleeping']),
    GR.spell('softly', 'Spell the adverb.', 'Shmuli reads ___.', 'Soft + ly: <b>softly</b>.', { tiles: ['s', 'o', 'f', 't', 'l', 'y', 'e', 'i'], boxes: 8 }),
    B('Eli asks politely.', 'Build it. Tell how Eli asks.', 'How? <b>Politely</b>, with -ly.', ['polite']),
    GR.spell('slowly', 'Spell the adverb.', 'Eli reads ___.', 'Slow + ly: <b>slowly</b>.', { tiles: ['s', 'l', 'o', 'w', 'l', 'y', 'e', 'i'], boxes: 8 })
  ],
  big: { label: 'Fix Shmuli\'s bedtime note', pic: '/pics/g1-reads-p8b.webp', alt: 'Hop the bunny sits on the bed facing Eli, who reads him a little picture book, while Shmuli leans back on his pillow, smiling, in the moonlight',
    lines: ['<b>Shmuli\'s bedtime note:</b>', 'I read quiet. Eli taps the page gentle. Hop hops careful. Eli asks polite.'],
    steps: [
      T('I read quiet. Eli taps the page gentle. Hop hops careful. Eli asks polite.', ['quiet', 'gentle', 'careful', 'polite'], 'Four words are wrong. Tap them.', 'Each one tells how, so it needs <b>-ly</b>.', { mark: 'fix', pay: 'You found all four!' }),
      B('I read quietly.', 'Fix it. Build it right.', 'How? <b>Quietly</b>.', ['quiet'], { from: 'I read quiet.', to: 'I read quietly.', alt: ['I quietly read.'] }),
      B('Eli taps the page gently.', 'Fix it. Build it right.', 'How? <b>Gently</b>.', ['gentle'], { from: 'Eli taps the page gentle.', to: 'Eli taps the page gently.' }),
      B('Hop hops carefully.', 'Fix it. Build it right.', 'How? <b>Carefully</b>.', ['careful'], { from: 'Hop hops careful.', to: 'Hop hops carefully.' }),
      B('Eli asks politely.', 'Fix it. Build it right.', 'How? <b>Politely</b>.', ['polite'], { from: 'Eli asks polite.', to: 'Eli asks politely.' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote this. What went wrong?', wrote: 'Avi wrote: <b>Shmuli reads quiet.</b>',
    opts: ['Nothing is wrong.', 'It tells how he reads, so it needs -ly: quietly.', 'Reads needs -ed: Shmuli readed.'], right: 1,
    why: 'How does he read? <b>Quietly</b>, with -ly.', pay: 'Quietly, right!',
    fix: B('Shmuli reads quietly.', 'Fix it. Build it right.', 'How? <b>Quietly</b>.', ['quiet']) },
  mixed: [
    P('Which word fits?', S('Eli is ___ than Hop.'), ['tallest', 'taller', 'tall'], 1, 'Than: two. <b>Taller</b>.'),
    P(RIGHT, '', ['Shmuli has a old book.', 'Shmuli has an old book.', 'Shmuli has an book.'], 1, 'Old starts with o: <b>an old book</b>.'),
    P('Which word tells what kind?', S('Eli wears blue pajamas.'), ['wears', 'blue', 'pajamas'], 1, 'What kind of pajamas? <b>Blue</b>.'),
    P('Which word tells how?', S('Moshe sings softly.'), ['Moshe', 'sings', 'softly'], 2, 'How does he sing? <b>Softly</b>.'),
    P('Which short word means the same?', S('I am in bed.'), ['he\'s', 'we\'re', 'I\'m'], 2, 'I am: <b>I\'m</b>.')
  ],
  check: [
    T('Eli reads quickly today.', ['quickly', 'today'], ADV, '<b>Quickly</b> tells how. <b>Today</b> tells when.'),
    P('Which word tells where?', S('Abba waits outside.'), ['waits', 'outside', 'Abba'], 1, 'Where does Abba wait? <b>Outside</b>.'),
    So(SORT, HWW, [['softly', 0], ['later', 1], ['here', 2], ['gently', 0], ['tonight', 1], ['upstairs', 2]], 'How: <b>softly, gently</b>. When: <b>later, tonight</b>. Where: <b>here, upstairs</b>.'),
    B('Shmuli reads softly.', 'Build it. Tell how Shmuli reads.', 'How? <b>Softly</b>.', ['soft']),
    P(RIGHT, '', ['Hop hops careful.', 'Hop hops carefully.', 'Hop hops carefulness.'], 1, 'How does Hop hop? <b>Carefully</b>.'),
    W('Who\'s right?', 'Which word tells when? Eli will read soon.', ['Avrumi', 'Read. It is what Eli will do.'], ['Naftali', 'Eli. He is the one who reads.'], 2, 'When will he read? <b>Soon</b>.', { c: ['Dovid', 'Soon. It tells when he will read.'] }),
    F('Tap every word that tells where.', ['inside', 'slowly', 'there', 'now', 'outside', 'loudly'], ['inside', 'there', 'outside'], 'Where: <b>inside, there, outside</b>.'),
    P('Which word tells how?', S('Naftali claps loudly.'), ['Naftali', 'claps', 'loudly'], 2, 'How does he clap? <b>Loudly</b>.'),
    B('Hop sleeps inside.', 'Build it. Tell where Hop sleeps.', 'Where? <b>Inside</b>.', ['sleeping']),
    So(SORT, HWW, [['quietly', 0], ['now', 1], ['away', 2], ['sadly', 0], ['soon', 1], ['downstairs', 2]], 'How: <b>quietly, sadly</b>. When: <b>now, soon</b>. Where: <b>away, downstairs</b>.'),
    P(RIGHT, '', ['Eli taps the page gently.', 'Eli taps the page gentle.', 'Eli taps the page gentleness.'], 0, 'How does he tap? <b>Gently</b>.'),
    GR.spell('quickly', 'Spell the adverb.', 'Eli reads ___.', 'Quick + ly: <b>quickly</b>.', { tiles: ['q', 'u', 'i', 'c', 'k', 'l', 'y', 'e'], boxes: 8 })
  ],
  done: { say: 'I can find adverbs!', pic: '/pics/g1-reads-p7b.webp', alt: 'The two brothers hug and laugh in bed while the little picture book lies open on the blanket and Hop peeks out from under the covers',
    made: 'Shmuli\'s bedtime note you fixed', home: 'Tell how, when and where you read tonight.' }
});
