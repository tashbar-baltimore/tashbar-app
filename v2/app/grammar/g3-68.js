/* v2/app/grammar/g3-68.js: Grammar Level 3, Lesson 68: Adverbs that compare (GRAM.L03.53).
   SOURCE: skill and order from her Grade 3 grammar book (lessons 91-92; the review lesson goes to the game). Our own sentences.
   The rules taught: an adverb can compare two actions: add -er and use than (ran faster than Eli). To compare three or more, add
   -est and use the (ran the fastest of all). With nothing to compare, use the plain word (ran fast).
   Break-tested: only short adverbs that just add -er and -est (fast, hard, high, late, long); no -ly words (more slowly: Lesson 69),
   no well/badly/far/early (spelling or word changes); every compare word follows an action word, never is or was (Eli is faster:
   an adjective, Lesson 64). Every blank is pinned by than (-er), the ... of all / of the three (-est) or very (plain); "can run ___"
   is never a blank (faster could compare to no one said). Two names around than swap and stay right, so builds list the swap in
   alt (MISTAKES 65). Every count choice (two, three or more, none) is right at least once in practice and in the check (MISTAKES 47).
   Two-right test: each tap line has one compare word; each pick one right form.
   Who's right?: Naftali (we), Chaim (L2), Dovid (check).
   Builds on: Level 3, Lesson 67 (adverbs that tell where and when) and Lesson 64 (adjectives that compare). Story: the snack stand
   (g1-snack). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WW = 'Which word fits?', TC = 'Tap the adverb that compares.', FB = 'Fix it. Build it.', RT = 'Which word fits? Who\'s right?',
  HM = 'How many does it compare?', WR = 'Which one is written right?';
var BINS = ['-er: two', '-est: three or more'];
GRU({
  id: 'gr-g3-68', code: 'GRAM.L03.53', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.53' },
  alt: {   /* the two names around than swap and stay right (MISTAKES 65) */
    'Eli jumped higher than Avi.': ['Avi jumped higher than Eli.'], 'Dov ran faster than Eli.': ['Eli ran faster than Dov.'],
    'Shmuli worked harder than Chaim.': ['Chaim worked harder than Shmuli.'], 'Avi ran faster than Chaim.': ['Chaim ran faster than Avi.'],
    'Dov worked harder than Avi.': ['Avi worked harder than Dov.'] },
  skill: 'I can compare actions with -er and -est.',
  builds: 'Level 3, Lesson 67: adverbs that tell where and when',
  photos: [['/pics/g1-snack-p2.webp', 'One boy holds up a big plum and the other holds a warm bun at their snack stand, while Hop peeks out from under the table'], ['/pics/g1-snack-p5.webp', 'Three boys in kippahs look up at the snack stand where Abba, Zeidy, Pita and Hop smile over baskets of plums and challah'], ['/pics/g1-snack-p7.webp', 'A crowd of laughing boys pet Hop and share plums and challah at the stand while Abba, Zeidy and Pita laugh along']],
  hook: { label: 'The snack stand', title: 'Fast, <em>faster</em>, <em>fastest</em>',
    pic: '/pics/g1-snack-p3.webp', alt: 'Three boys in kippahs run past the snack stand with a ball while two surprised boys behind the stand reach out to them',
    pair: [{ text: 'Dov ran fast.' }, { text: 'Dov ran <b>faster</b> than Eli.' }], point: 'Faster compares how two boys ran.',
    lines: ['<b>The boys had a snack stand.</b>', 'Three boys ran past with a ball.', 'Today: adverbs that compare.'] },
  hookb: P(WW, S('Dov ran ___ than Eli.'), ['fast', 'faster', 'fastest'], 1, 'Than: two boys. <b>Faster</b>.', { pay: 'Faster!' }),
  warm: [
    P('Which word tells when?', S('We will open the stand soon.'), ['open', 'stand', 'soon'], 2, 'When will we open it? <b>Soon</b>.'),
    P(WW, S('This plum is ___ than that one.'), ['soft', 'softer', 'softest'], 1, 'Than: two plums. <b>Softer</b>.')
  ],
  teach: [
    { label: '-er', title: 'Two actions: add <em>-er</em>.', text: 'Eli ran faster than Dov.',
      steps: [['<b>Ran</b> is the action.', [1], 'hB'], ['<b>Faster than</b>: two boys.', [2, 3], 'hD']],
      end: 'Two: -er and than.' },
    { label: '-est', title: 'Three or more: add <em>-est</em>.', text: 'Avi ran the fastest of all.',
      steps: [['<b>Of all</b>: many boys.', [4, 5], 'hB'], ['<b>The fastest</b>: -est.', [2, 3], 'hD']],
      end: 'Three or more: the -est.' },
    { label: 'plain', title: 'Nothing to compare? <em>No ending</em>.', text: 'Dov ran fast.',
      steps: [['<b>Ran</b> is the action.', [1], 'hB'], ['<b>Fast</b>: no one to compare.', [2], 'hD']],
      end: 'No than, no of all: the plain word.' }
  ],
  we: [
    T('Avi kicked the ball harder than Dov.', ['harder'], TC, 'Harder than Dov: <b>harder</b>.', { hint: 'Find the word before than.' }),
    W(RT, S('Chaim ran the ___ of the three.'), ['Shmuli', 'Faster. He is fast.'], ['Naftali', 'Fastest. Of the three means many.'], 1, 'Of the three: <b>fastest</b>.', { c: ['Avi', 'Fast. No ending.'], hint: 'Look for of the three.', pay: 'Naftali got it!' }),
    So('Which ending fits?', BINS, [['Eli and Dov', 0], ['the two boys', 0], ['all the boys', 1], ['the three runners', 1]], 'Two: <b>-er</b>. Three or more: <b>-est</b>.', { hint: 'Count the runners.' }),
    B('Eli jumped higher than Avi.', FB, 'Than: two boys. <b>Higher</b>.', ['highest'], { show: fixit('Eli jumped highest than Avi.'), hint: 'Look for than.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the word', 'Level 3: fix it'],
  L1: [
    T('Dov ran faster than Avi.', ['faster'], TC, 'Than: <b>faster</b>.'),
    P(HM, S('Avi threw the ball the highest of all.'), ['two', 'three or more', 'it compares none'], 1, 'The highest of all: <b>three or more</b>.'),
    T('Shmuli worked harder than Eli.', ['harder'], TC, 'Than: <b>harder</b>.'),
    P(HM, S('Eli waited longer than Shmuli.'), ['two', 'three or more', 'it compares none'], 0, 'Longer than Shmuli: <b>two</b>.'),
    P(HM, S('Hop hopped fast.'), ['two', 'three or more', 'it compares none'], 2, 'Hopped fast compares nothing: <b>none</b>.'),
    T('Chaim came the latest of all.', ['latest'], TC, 'Of all: <b>latest</b>.')
  ],
  L2: [
    P(WW, S('Shmuli worked ___ than Eli.'), ['hard', 'harder', 'hardest'], 1, 'Than: <b>harder</b>.'),
    P(WW, S('Dov jumped the ___ of the three.'), ['high', 'higher', 'highest'], 2, 'Of the three: <b>highest</b>.'),
    W(RT, S('Avi waited ___ than Dov.'), ['Chaim', 'Longer. Than means two.'], ['Eli', 'Longest. He waited a lot.'], 0, 'Than: two boys. <b>Longer</b>.', { c: ['Dovid', 'Long. No ending.'], pay: 'Chaim got it!' }),
    P(WW, S('Hop ran very ___.'), ['fast', 'faster', 'fastest'], 0, 'Very: nothing to compare. <b>Fast</b>.'),
    P(WW, S('Abba came home ___ than Zeidy.'), ['late', 'later', 'latest'], 1, 'Than: <b>later</b>.'),
    P(WW, S('Eli threw the ball the ___ of all.'), ['hard', 'harder', 'hardest'], 2, 'Of all: <b>hardest</b>.')
  ],
  L3: [
    B('Dov ran faster than Eli.', FB, 'Than: <b>faster</b>.', ['fastest'], { show: fixit('Dov ran fastest than Eli.') }),
    B('Avi kicked the hardest of all.', FB, 'Of all: <b>the hardest</b>.', ['harder'], { show: fixit('Avi kicked the harder of all.') }),
    B('Shmuli worked harder than Chaim.', FB, 'Than: <b>harder</b>.', ['hardest'], { show: fixit('Shmuli worked hardest than Chaim.') }),
    B('Hop hopped the highest of all.', FB, 'Of all: <b>the highest</b>.', ['higher'], { show: fixit('Hop hopped the higher of all.') })
  ],
  big: { label: 'The game note', pic: '/pics/g1-snack-p6.webp', alt: 'Three running boys turn back to the snack stand, where Abba and Zeidy are smiling and Hop sits on the counter',
    lines: ['<b>Shmuli wrote about the ball game.</b>', 'Five words compare wrong. Fix them.'],
    steps: [
      P(WR, S('<b>Dov ran fastest than Eli.</b>'), ['Dov ran faster than Eli.', 'Dov ran fastest than Eli.', 'Dov ran more faster than Eli.'], 0, 'Than: two boys. <b>faster</b>.', { from: 'Dov ran fastest than Eli.', to: 'Dov ran faster than Eli.', pay: 'Fixed!' }),
      P(WR, S('<b>Avi kicked the harder of all.</b>'), ['Avi kicked the hardest of all.', 'Avi kicked the harder of all.', 'Avi kicked the most hardest of all.'], 0, 'Of all: <b>hardest</b>.', { from: 'Avi kicked the harder of all.', to: 'Avi kicked the hardest of all.' }),
      P(WR, S('<b>Chaim came latest than Avi.</b>'), ['Chaim came later than Avi.', 'Chaim came latest than Avi.', 'Chaim came more late than Avi.'], 0, 'Than: two boys. <b>later</b>.', { from: 'Chaim came latest than Avi.', to: 'Chaim came later than Avi.' }),
      P(WR, S('<b>Eli waited the longer of the three.</b>'), ['Eli waited the longest of the three.', 'Eli waited the longer of the three.', 'Eli waited the long of the three.'], 0, 'Of the three: <b>longest</b>.', { from: 'Eli waited the longer of the three.', to: 'Eli waited the longest of the three.' }),
      P(WR, S('<b>Hop jumped the higher of all.</b>'), ['Hop jumped the highest of all.', 'Hop jumped the higher of all.', 'Hop jumped the high of all.'], 0, 'Of all: <b>highest</b>.', { from: 'Hop jumped the higher of all.', to: 'Hop jumped the highest of all.' })
    ] },
  oops: { who: 'Avi', say: 'Avi compared two runners. What went wrong?', wrote: 'Dov ran <b>fastest</b> than Eli.',
    opts: ['Than means two: use faster.', 'Dov needs a small letter.', 'Than should be then.'], right: 0,
    why: 'Than means two: <b>Dov ran faster than Eli.</b>', pay: 'Faster!',
    fix: B('Avi ran faster than Chaim.', FB, 'Than: <b>faster</b>.', ['fastest'], { show: fixit('Avi ran fastest than Chaim.') }) },
  mixed: [
    P('Which word tells where?', S('The boys ran outside.'), ['boys', 'ran', 'outside'], 2, 'Where did they run? <b>Outside</b>.'),
    P('Which word tells how?', S('Eli sold the plums quickly.'), ['sold', 'plums', 'quickly'], 2, 'How did he sell them? <b>Quickly</b>.'),
    P(WW, S('The bun is ___ than the plum.'), ['big', 'bigger', 'biggest'], 1, 'Than: two things. <b>Bigger</b>.'),
    P('Which one is punctuated right?', '', ['We sold plums, buns, and juice.', 'We sold plums buns and juice.', 'We sold, plums, buns and juice.'], 0, 'Commas between the three things: <b>plums, buns, and juice</b>.')
  ],
  check: [
    T('Eli ran faster than Hop.', ['faster'], TC, 'Than: <b>faster</b>.'),
    P(WW, S('Chaim threw the ball the ___ of all.'), ['high', 'higher', 'highest'], 2, 'Of all: <b>highest</b>.'),
    B('Dov worked harder than Avi.', FB, 'Than: <b>harder</b>.', ['hardest'], { show: fixit('Dov worked hardest than Avi.') }),
    P(HM, S('Avi came later than Dov.'), ['two', 'three or more', 'it compares none'], 0, 'Later than Dov: <b>two</b>.'),
    W(RT, S('Shmuli waited the ___ of the three.'), ['Naftali', 'Longer. Than means two.'], ['Dovid', 'Longest. Of the three means many.'], 1, 'Of the three: <b>longest</b>.', { c: ['Chaim', 'Long. No ending.'] }),
    So('Which ending fits?', BINS, [['Hop and Pita', 0], ['Abba and Zeidy', 0], ['two runners', 0], ['all the boys', 1], ['every runner', 1], ['the four boys', 1]], 'Two: <b>-er</b>. Three or more: <b>-est</b>.'),
    P(WW, S('Shmuli worked very ___.'), ['hard', 'harder', 'hardest'], 0, 'Very: nothing to compare. <b>Hard</b>.'),
    P(HM, S('Dov jumped the highest of all.'), ['two', 'three or more', 'it compares none'], 1, 'The highest of all: <b>three or more</b>.'),
    B('Chaim came the latest of all.', FB, 'Of all: <b>the latest</b>.', ['later'], { show: fixit('Chaim came the later of all.') }),
    P(WW, S('Avi jumped ___ than Eli.'), ['high', 'higher', 'highest'], 1, 'Than: <b>higher</b>.'),
    T('Shmuli waited the longest of all.', ['longest'], TC, 'Of all: <b>longest</b>.'),
    P(HM, S('Abba worked hard.'), ['two', 'three or more', 'it compares none'], 2, 'Worked hard compares nothing: <b>none</b>.')
  ],
  done: { say: 'I can compare actions!', pic: '/pics/g1-snack-p8.webp', alt: 'A crowd of happy boys eat plums and buns at the stand while Hop hugs the one big plum and Abba, Zeidy and Pita laugh',
    made: 'The game note', home: 'At home, say who runs faster than you.' }
});
