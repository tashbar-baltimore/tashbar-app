/* v2/app/grammar/g3-66.js: Grammar Level 3, Lesson 66: Adverbs that tell how (GRAM.L03.51).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 87). Our own sentences.
   The rules taught: an adverb tells about an action word (verb). An adverb that tells how answers "How did he do it?"
   Many adverbs that tell how end in -ly (careful, carefully). An adjective tells about a thing; an adverb tells about an action.
   Break-tested: only -ly adverbs made from a plain adjective (carefully, gently, happily, loudly, neatly, proudly, quietly, sadly,
   slowly, softly, quickly, safely); no fast, hard or well (they have no -ly: Lesson 68); no -ly words that are not adverbs (friendly,
   lovely, Lily, fly, jelly); a "which word fits" blank after an action only offers adjectives that are plainly wrong there
   (smiled happy, carried it careful), never slow, loud or quick (people say "go slow"), and before a noun only the adjective fits.
   An adverb can stand before or after its verb, so every build that ends in an adverb lists the other order in alt (MISTAKES 65);
   the big step fixes lines with picks, never builds.
   Two-right test: each tap has one adverb in its line; each pick one right word; the sort is by what the word tells about
   (a thing or an action), with both forms of one word in each pair.
   Who's right?: Chaim (we), Avi (L2), Naftali (check).
   Builds on: Level 3, Lesson 61 (adjectives). Story: the little red ship (g1-ship). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WW = 'Which word fits?', TH = 'Tap the word that tells how.', FB = 'Fix it. Build it.', RT = 'Which word fits? Who\'s right?',
  WH = 'Which word tells how?', WR = 'Which one is written right?';
var BINS = ['Tells about a thing', 'Tells how'];
GRU({
  id: 'gr-g3-66', code: 'GRAM.L03.51', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.51' },
  alt: {   /* an adverb can come before its verb too (MISTAKES 65) */
    'Abba carried the tub carefully.': ['Abba carefully carried the tub.'],
    'Eli smiled happily.': ['Eli happily smiled.'],
    'Shmuli held the ship proudly.': ['Shmuli proudly held the ship.'],
    'Hop slept quietly.': ['Hop quietly slept.'],
    'Eli set the duck down gently.': ['Eli gently set the duck down.', 'Eli set down the duck gently.', 'Eli gently set down the duck.'],
    'The boys stacked the towels neatly.': ['The boys neatly stacked the towels.'],
    'Shmuli waved sadly.': ['Shmuli sadly waved.'],
    'Hop crawled softly on the towel.': ['Hop softly crawled on the towel.', 'Hop crawled on the towel softly.'] },
  skill: 'I can find adverbs that tell how.',
  builds: 'Level 3, Lesson 61: adjectives',
  photos: [['/pics/g1-ship-p2.webp', 'Shmuli proudly holds up a little red toy sailboat while Hop peeks out from a bush'], ['/pics/g1-ship-p4.webp', 'The little red ship zooms across the water in the tub while Shmuli and Eli cheer'], ['/pics/g1-ship-p8.webp', 'Hop sleeps curled up on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship']],
  hook: { label: 'The little red ship', title: 'How did it <em>sail</em>?',
    pic: '/pics/g1-ship-p4.webp', alt: 'The little red ship zooms across the water in the tub while Shmuli and Eli cheer',
    pair: [{ text: 'The ship sailed.' }, { text: 'The ship sailed <b>quickly</b>.' }], point: 'Quickly tells how it sailed.',
    lines: ['<b>The boys had a little red ship.</b>', 'It sailed in a tub of water.', 'Today: words that tell how.'] },
  hookb: P(WH, S('The ship sailed quickly.'), ['ship', 'sailed', 'quickly'], 2, 'How did it sail? <b>Quickly</b>.', { pay: 'Quickly!' }),
  warm: [
    P('Which word is the adjective?', S('Shmuli has a red ship.'), ['has', 'red', 'ship'], 1, 'What kind of ship? <b>Red</b>.'),
    P(WW, S('The tub is ___ than the pot.'), ['big', 'bigger', 'biggest'], 1, 'Than: two things. <b>Bigger</b>.')
  ],
  teach: [
    { label: 'tells how', title: 'An adverb tells <em>how</em>.', text: 'The ship sailed slowly.',
      steps: [['<b>Sailed</b> is the action.', [2], 'hB'], ['How did it sail? <b>Slowly</b>.', [3], 'hD']],
      end: 'Ask: how did he do it?' },
    { label: '-ly', title: 'Many end in <em>-ly</em>.', text: 'Abba carried the tub carefully.',
      steps: [['<b>Carried</b> is the action.', [1], 'hB'], ['How? <b>Carefully</b>: careful + ly.', [4], 'hD']],
      end: 'Careful + ly = carefully. Happy: y turns to i, happily. Gentle: drop the e, gently.' },
    { label: 'thing or action', title: 'A thing, or an <em>action</em>?', text: 'The quiet boy spoke quietly.',
      steps: [['<b>Quiet</b> tells about the boy.', [1], 'hA'], ['<b>Quietly</b> tells how he spoke.', [4], 'hD']],
      end: 'Adjective: a thing. Adverb: an action.' }
  ],
  we: [
    T('Shmuli held the ship proudly.', ['proudly'], TH, 'How did he hold it? <b>Proudly</b>.', { hint: 'Find the action. Then ask how.' }),
    W(RT, S('Eli smiled ___.'), ['Chaim', 'Happily. It tells how he smiled.'], ['Avi', 'Happy. Eli is happy.'], 0, 'It tells how he smiled: <b>happily</b>.', { c: ['Dovid', 'Happiest. He is very happy.'], hint: 'Smiled is an action.', pay: 'Chaim got it!' }),
    So('What does it tell about?', BINS, [['a slow ship', 0], ['sailed slowly', 1], ['a loud splash', 0], ['shouted loudly', 1]], 'A thing: slow ship, loud splash. How: <b>sailed slowly, shouted loudly</b>.', { hint: 'Is the word next to a thing or an action?' }),
    B('Abba carried the tub carefully.', FB, 'How did he carry it? <b>Carefully</b>.', ['careful'], { show: fixit('Abba carried the tub careful.'), hint: 'Careful + ly.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the word', 'Level 3: fix it'],
  L1: [
    T('Hop jumped quickly onto the ship.', ['quickly'], TH, 'How did Hop jump? <b>Quickly</b>.'),
    P(WH, S('Eli tapped the water gently.'), ['tapped', 'water', 'gently'], 2, 'How did he tap it? <b>Gently</b>.'),
    T('The boys cheered loudly.', ['loudly'], TH, 'How did they cheer? <b>Loudly</b>.'),
    So('What does it tell about?', BINS, [['a soft towel', 0], ['spoke softly', 1], ['a neat pile', 0], ['folded neatly', 1], ['a sad face', 0], ['waved sadly', 1]], 'A thing: towel, pile, face. How: <b>softly, neatly, sadly</b>.'),
    T('Hop slept quietly in the sun.', ['quietly'], TH, 'How did Hop sleep? <b>Quietly</b>.'),
    P('Which word is the action?', S('Shmuli waved sadly.'), ['Shmuli', 'waved', 'sadly'], 1, 'The action: <b>waved</b>. Sadly tells how.')
  ],
  L2: [
    P(WW, S('Shmuli has a ___ boat.'), ['quickly', 'small', 'slowly'], 1, 'Before the noun boat: <b>small</b>. Quickly and slowly tell how.'),
    P(WW, S('Abba lifted the tub ___.'), ['careful', 'carefully', 'happy'], 1, 'Lifted is an action: <b>carefully</b>.'),
    W(RT, S('Eli put the duck down ___.'), ['Naftali', 'Gentle. The duck is small.'], ['Avi', 'Gently. It tells how he put it.'], 1, 'Put is an action: <b>gently</b>.', { c: ['Shmuli', 'Gentler. It is softer.'], pay: 'Avi got it!' }),
    P(WW, S('Hop has ___ ears.'), ['soft', 'softly', 'gently'], 0, 'Before the noun ears: <b>soft</b>.'),
    P(WW, S('The boys smiled ___.'), ['happy', 'happily', 'happier'], 1, 'Smiled is an action: <b>happily</b>.'),
    P(WW, S('Eli folded the towel ___.'), ['neat', 'neatly', 'neater'], 1, 'Folded is an action: <b>neatly</b>.')
  ],
  L3: [
    B('Eli smiled happily.', FB, 'How did he smile? <b>Happily</b>.', ['happy'], { show: fixit('Eli smiled happy.') }),
    B('Shmuli held the ship proudly.', FB, 'How did he hold it? <b>Proudly</b>.', ['proud'], { show: fixit('Shmuli held the ship proud.') }),
    B('Eli set the duck down gently.', FB, 'How did he set it? <b>Gently</b>.', ['gentle'], { show: fixit('Eli set the duck down gentle.') }),
    B('The boys stacked the towels neatly.', FB, 'How did they stack them? <b>Neatly</b>.', ['neat'], { show: fixit('The boys stacked the towels neat.') })
  ],
  big: { label: 'The ship note', pic: '/pics/g1-ship-p7.webp', alt: 'A giant splash from the tub soaks Shmuli, Eli and a surprised wet Hop, with the ship upside down in the water',
    lines: ['<b>Shmuli wrote about the ship.</b>', 'Five words should tell how. Fix them.'],
    steps: [
      P(WR, S('<b>Abba filled the tub careful.</b>'), ['Abba filled the tub carefully.', 'Abba filled the tub careful.', 'Abba filled the tub carefuly.'], 0, 'Filled is an action: <b>carefully</b>.', { from: 'Abba filled the tub careful.', to: 'Abba filled the tub carefully.', pay: 'Fixed!' }),
      P(WR, S('<b>Shmuli showed the ship proud.</b>'), ['Shmuli showed the ship proudly.', 'Shmuli showed the ship proud.', 'Shmuli showed the ship proudy.'], 0, 'Showed is an action: <b>proudly</b>.', { from: 'Shmuli showed the ship proud.', to: 'Shmuli showed the ship proudly.' }),
      P(WR, S('<b>Hop jumped in happy.</b>'), ['Hop jumped in happily.', 'Hop jumped in happy.', 'Hop jumped in happyly.'], 0, 'Jumped is an action: <b>happily</b>.', { from: 'Hop jumped in happy.', to: 'Hop jumped in happily.' }),
      P(WR, S('<b>We tiptoed away quiet.</b>'), ['We tiptoed away quietly.', 'We tiptoed away quiet.', 'We tiptoed away quietely.'], 0, 'Tiptoed is an action: <b>quietly</b>.', { from: 'We tiptoed away quiet.', to: 'We tiptoed away quietly.' }),
      P(WR, S('<b>Eli dried Hop gentle.</b>'), ['Eli dried Hop gently.', 'Eli dried Hop gentle.', 'Eli dried Hop gentley.'], 0, 'Dried is an action: <b>gently</b>.', { from: 'Eli dried Hop gentle.', to: 'Eli dried Hop gently.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote about Hop. What went wrong?', wrote: 'Hop crawled <b>soft</b> on the towel.',
    opts: ['Crawled is an action: use softly.', 'Hop needs a small letter.', 'Towel should be towels.'], right: 0,
    why: 'How did he crawl? <b>Hop crawled softly on the towel.</b>', pay: 'Softly!',
    fix: B('Hop crawled softly on the towel.', FB, 'Crawled is an action: <b>softly</b>.', ['soft'], { show: fixit('Hop crawled soft on the towel.') }) },
  mixed: [
    P(WW, S('Hop is the ___ of all.'), ['small', 'smaller', 'smallest'], 2, 'Of all: <b>smallest</b>.'),
    P('Which one is punctuated right?', '', ['Eli got a duck, a fish, and a ship.', 'Eli got a duck a fish and a ship.', 'Eli got, a duck, a fish and a ship.'], 0, 'Commas between the three things: <b>a duck, a fish, and a ship</b>.'),
    P(WW, S('Shmuli has ___ old towel.'), ['a', 'an', 'two'], 1, 'Old starts with o: <b>an</b> old towel.'),
    P('Which word is the adjective?', S('Eli found a yellow duck.'), ['found', 'yellow', 'duck'], 1, 'What kind of duck? <b>Yellow</b>.')
  ],
  check: [
    T('The ship sailed slowly across the tub.', ['slowly'], TH, 'How did it sail? <b>Slowly</b>.'),
    P(WW, S('Eli patted Hop ___.'), ['gentle', 'gently', 'gentler'], 1, 'Patted is an action: <b>gently</b>.'),
    B('Shmuli waved sadly.', FB, 'How did he wave? <b>Sadly</b>.', ['sad'], { show: fixit('Shmuli waved sad.') }),
    P(WH, S('Abba laughed loudly at the splash.'), ['laughed', 'loudly', 'splash'], 1, 'How did he laugh? <b>Loudly</b>.'),
    W(RT, S('The boys tiptoed ___.'), ['Chaim', 'Quiet. Hop is asleep.'], ['Avi', 'Quieter. It is softer.'], 2, 'Tiptoed is an action: <b>quietly</b>.', { c: ['Naftali', 'Quietly. It tells how they walked.'] }),
    So('What does it tell about?', BINS, [['a careful boy', 0], ['carried carefully', 1], ['a happy dog', 0], ['played happily', 1], ['a quick fish', 0], ['swam quickly', 1]], 'A thing: boy, dog, fish. How: <b>carefully, happily, quickly</b>.'),
    P(WW, S('Shmuli has a ___ voice.'), ['loud', 'loudly', 'gently'], 0, 'Before the noun voice: <b>loud</b>.'),
    T('Hop ate the carrot happily.', ['happily'], TH, 'How did Hop eat? <b>Happily</b>.'),
    B('Hop slept quietly.', FB, 'How did he sleep? <b>Quietly</b>.', ['quiet'], { show: fixit('Hop slept quiet.') }),
    P('Which word is the action?', S('Eli pushed the ship gently.'), ['pushed', 'ship', 'gently'], 0, 'The action: <b>pushed</b>. Gently tells how.'),
    P(WW, S('The boys folded the towels ___.'), ['neat', 'neatly', 'neatest'], 1, 'Folded is an action: <b>neatly</b>.'),
    P(WH, S('Shmuli held the rope tightly.'), ['held', 'rope', 'tightly'], 2, 'How did he hold it? <b>Tightly</b>.')
  ],
  done: { say: 'I can find adverbs that tell how!', pic: '/pics/g1-ship-p8.webp', alt: 'Hop sleeps curled up on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship',
    made: 'The ship note', home: 'At home, say how you did one thing: slowly, neatly, quietly.' }
});
