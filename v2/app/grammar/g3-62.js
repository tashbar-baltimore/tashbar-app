/* v2/app/grammar/g3-62.js: Grammar Level 3, Lesson 62: Articles (GRAM.L03.48).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 81). Our own sentences.
   The rules taught: a and an go before one thing. A before a word that starts with a consonant sound, an before a vowel sound
   (a, e, i, o, u). The goes before one thing or many. A, an and the are articles.
   The test: look at the very next word (it can be an adjective: an old donkey, a big rock).
   Break-tested: words whose first letter is not their first sound (hour, honest, unicorn, one, uniform) are never used, so the
   first letter always tells; "the" fits most blanks where a or an fits, so a pick blank before ONE thing offers a, an and two
   (never the), and the is the right answer only before a plural (the ropes, the donkeys), where a and an cannot go.
   Every choice is right at least once in practice and once in the check (MISTAKES 47): two goes before a plural (two snacks, two apples).
   Two-right test: every pick is pinned by the noun after the blank (one or many) and its first letter; every tap sentence's find
   list holds every a, an and the in it; every fix-it has one wrong article.
   Who's right?: Avi (we), Avrumi (L2), Chaim (check).
   Builds on: Level 3, Lesson 61 (adjectives: an article comes before the adjective). Story: Pita the donkey (g1-pita). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WW = 'Which word fits?', TAR = 'Tap every article.', FB = 'Fix it. Build it.', RT = 'Which word fits? Who\'s right?';
var BINS = ['a', 'an'];
GRU({
  id: 'gr-g3-62', code: 'GRAM.L03.48', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.48' },
  alt: { 'Eli held up a fig.': ['Eli held a fig up.'] },
  skill: 'I can use a, an and the.',
  builds: 'Level 3, Lesson 61: adjectives',
  photos: [['/pics/g1-pita-p2.webp', 'Pita the donkey rolls on her back in the mud with a big grin while Hop peeks from a bucket'], ['/pics/g1-pita-p4.webp', 'Shmuli and Eli pull hard on Pita\'s red rope while Pita sits still in the mud'], ['/pics/g1-pita-p5.webp', 'Eli holds up a purple fig while Pita looks up eagerly and Zeidy laughs']],
  hook: { label: 'Pita the donkey', title: '<em>A</em> or <em>an</em>?',
    pic: '/pics/g1-pita-p1.webp', alt: 'Pita the donkey sits in a mud puddle by the red barn, looking pleased, while Hop hides in a flower pot',
    pair: [{ text: '<b>a</b> fig' }, { text: '<b>an</b> apple' }], point: 'An goes before a vowel sound: a, e, i, o, u.',
    lines: ['<b>Pita the donkey sat in the mud.</b>', 'Zeidy had an idea.', 'Today: a, an and the.'] },
  hookb: P(WW, S('Pita sat in ___ mud puddle.'), ['a', 'an', 'two'], 0, 'Mud starts with m: <b>a</b> mud puddle.', { pay: 'A!' }),
  warm: [
    P('Which word is the adjective?', S('Pita has a red rope.'), ['has', 'red', 'rope'], 1, 'What kind of rope? <b>Red</b>.'),
    P(WW, S('The donkey wagged ___ tail.'), ['it\'s', 'its', 'it'], 1, 'Whose tail: <b>its</b>.')
  ],
  teach: [
    { label: 'a', title: '<em>A</em> before a consonant sound.', text: 'Eli has a fig.',
      steps: [['<b>Fig</b> starts with f.', [3], 'hA'], ['F is not a vowel: <b>a</b> fig.', [2, 3], 'hD']],
      end: 'Not a vowel sound? Use a.' },
    { label: 'an', title: '<em>An</em> before a vowel sound.', text: 'Pita saw an apple.',
      steps: [['<b>Apple</b> starts with a.', [3], 'hA'], ['A is a vowel: <b>an</b> apple.', [2, 3], 'hD']],
      end: 'A vowel sound first? Use an.' },
    { label: 'the', title: '<em>The</em>: one or many.', text: 'The boys pulled the rope.',
      steps: [['<b>The boys</b>: more than one.', [0, 1], 'hA'], ['<b>The rope</b>: just one.', [3, 4], 'hD']],
      end: 'A, an and the are articles.' }
  ],
  we: [
    P(WW, S('Shmuli found ___ egg.'), ['a', 'an', 'two'], 1, 'Egg starts with e, a vowel: <b>an</b> egg.', { hint: 'Look at the first letter of egg.' }),
    W(RT, S('Pita ate ___ orange.'), ['Dovid', 'A. Pita ate just one.'], ['Avi', 'An. Orange starts with o.'], 1, 'O is a vowel: <b>an</b> orange.', { c: ['Naftali', 'Two. Pita likes them.'], hint: 'Look at the first letter of orange.', pay: 'Avi got it!' }),
    T('Zeidy gave Pita a fig and an apple.', ['a', 'an'], TAR, 'Articles: <b>a</b> fig, <b>an</b> apple.', { hint: 'Find a, an and the.' }),
    B('Shmuli has an idea.', FB, 'Idea starts with i: <b>Shmuli has an idea.</b>', ['a'], { show: fixit('Shmuli has a idea.'), hint: 'Look at the first letter of idea.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the word', 'Level 3: fix it'],
  L1: [
    T('The donkey ate an apple.', ['The', 'an'], TAR, 'Articles: <b>The</b> donkey, <b>an</b> apple.'),
    So('Sort the words. A or an?', BINS, [['fig', 0], ['rope', 0], ['donkey', 0], ['egg', 1], ['apple', 1], ['owl', 1]], 'A: <b>fig, rope, donkey</b>. An: <b>egg, apple, owl</b>.'),
    T('Eli and Shmuli pulled the rope.', ['the'], TAR, 'Article: <b>the</b> rope.'),
    P('Which word goes with an?', S('an ___'), ['ant', 'bug', 'fly'], 0, 'Ant starts with a: <b>an ant</b>.'),
    T('A hen sat on an egg.', ['A', 'an'], TAR, 'Articles: <b>A</b> hen, <b>an</b> egg.'),
    P('Which word goes with a?', S('a ___'), ['owl', 'egg', 'hat'], 2, 'Hat starts with h: <b>a hat</b>.')
  ],
  L2: [
    P(WW, S('Zeidy picked ___ fig.'), ['a', 'an', 'two'], 0, 'Fig starts with f: <b>a</b> fig.'),
    P(WW, S('Pita is ___ old donkey.'), ['a', 'an', 'two'], 1, 'Look at the next word: old. <b>An</b> old donkey.'),
    W(RT, S('Eli sat on ___ big rock.'), ['Chaim', 'An. It is one rock.'], ['Yehuda', 'Two. There are lots.'], 2, 'Big starts with b: <b>a</b> big rock.', { c: ['Avrumi', 'A. Big starts with b.'], pay: 'Avrumi got it!' }),
    P(WW, S('Shmuli and Eli pulled ___ ropes.'), ['a', 'an', 'the'], 2, 'Ropes is more than one: <b>the</b> ropes.'),
    P(WW, S('Hop hid in ___ empty pot.'), ['a', 'an', 'two'], 1, 'Empty starts with e: <b>an</b> empty pot.'),
    P(WW, S('Pita wants ___ snacks.'), ['an', 'a', 'two'], 2, 'Snacks is more than one: <b>two</b> snacks.')
  ],
  L3: [
    B('Pita ate an apple.', FB, 'Apple starts with a: <b>Pita ate an apple.</b>', ['a'], { show: fixit('Pita ate a apple.') }),
    B('Zeidy has a rope.', FB, 'Rope starts with r: <b>Zeidy has a rope.</b>', ['an'], { show: fixit('Zeidy has an rope.') }),
    B('Eli found an egg.', FB, 'Egg starts with e: <b>Eli found an egg.</b>', ['a'], { show: fixit('Eli found a egg.') }),
    B('The boys laughed.', FB, 'Boys is more than one: <b>The boys laughed.</b>', ['a'], { show: fixit('A boys laughed.') }),
    B('Hop sat on an old pot.', FB, 'Old starts with o: <b>Hop sat on an old pot.</b>', ['a'], { show: fixit('Hop sat on a old pot.') }),
    B('Pita is a happy donkey.', FB, 'Happy starts with h: <b>Pita is a happy donkey.</b>', ['an'], { show: fixit('Pita is an happy donkey.') })
  ],
  big: { label: 'The Pita note', pic: '/pics/g1-pita-p8.webp', alt: 'Pita eats the fig while Shmuli, covered in mud, laughs with Eli and Zeidy and Hop sits on his shoulder',
    lines: ['<b>Eli wrote about Pita.</b>', 'Five articles are wrong. Fix them.'],
    steps: [
      B('Pita sat in a big puddle.', 'Fix the first sentence.', 'Big starts with b: <b>Pita sat in a big puddle.</b>', ['an'], { from: 'Pita sat in an big puddle.', to: 'Pita sat in a big puddle.' }),
      B('Zeidy had an idea.', 'Fix the next one.', 'Idea starts with i: <b>Zeidy had an idea.</b>', ['a'], { from: 'Zeidy had a idea.', to: 'Zeidy had an idea.' }),
      B('Eli held up a fig.', 'Fix the next one.', 'Fig starts with f: <b>Eli held up a fig.</b>', ['an'], { from: 'Eli held up an fig.', to: 'Eli held up a fig.' }),
      B('The boys got mud on them.', 'Fix the next one.', 'Boys is more than one: <b>The boys got mud on them.</b>', ['a'], { from: 'A boys got mud on them.', to: 'The boys got mud on them.' }),
      B('It was an awesome day.', 'Fix the last one.', 'Awesome starts with a: <b>It was an awesome day.</b>', ['a'], { from: 'It was a awesome day.', to: 'It was an awesome day.' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote about Pita. What went wrong?', wrote: 'Pita ate <b>a</b> orange.',
    opts: ['Orange starts with o: use an.', 'Pita needs a capital.', 'Ate should be eat.'], right: 0,
    why: 'O is a vowel: <b>Pita ate an orange.</b>', pay: 'An!',
    fix: B('Pita ate an orange.', FB, 'Orange starts with o: <b>Pita ate an orange.</b>', ['a'], { show: fixit('Pita ate a orange.') }) },
  mixed: [
    P('Which word is the adjective?', S('Pita has soft ears.'), ['has', 'soft', 'ears'], 1, 'What kind of ears? <b>Soft</b>.'),
    P('Which contraction fits?', S('___ go to the farm. (We will)'), ['We\'ll', 'We\'re', 'We\'ve'], 0, 'We will: <b>We\'ll</b>.'),
    P('Which pronoun fits?', S('Zeidy helped ___. (Shmuli and Eli)'), ['they', 'them', 'their'], 1, 'After helped: <b>them</b>.'),
    P('Which word tells how many?', S('Pita ate three figs.'), ['three', 'ate', 'figs'], 0, 'How many figs? <b>Three</b>.')
  ],
  check: [
    T('An owl sat on the barn.', ['An', 'the'], TAR, 'Articles: <b>An</b> owl, <b>the</b> barn.'),
    P(WW, S('Eli has ___ umbrella.'), ['a', 'an', 'two'], 1, 'Umbrella starts with u: <b>an</b> umbrella.'),
    B('Pita ate a fig.', FB, 'Fig starts with f: <b>Pita ate a fig.</b>', ['an'], { show: fixit('Pita ate an fig.') }),
    P(WW, S('The boys fed ___ donkeys.'), ['a', 'an', 'the'], 2, 'Donkeys is more than one: <b>the</b> donkeys.'),
    W(RT, S('Zeidy found ___ egg.'), ['Chaim', 'An. Egg starts with e.'], ['Naftali', 'A. It is one egg.'], 0, 'E is a vowel: <b>an</b> egg.', { c: ['Binyamin', 'Two. Eggs come in a box.'] }),
    So('Sort the words. A or an?', BINS, [['barn', 0], ['pot', 0], ['hen', 0], ['inch', 1], ['ant', 1], ['ox', 1]], 'A: <b>barn, pot, hen</b>. An: <b>inch, ant, ox</b>.'),
    P(WW, S('Hop hid in ___ old boot.'), ['a', 'an', 'two'], 1, 'Old starts with o: <b>an</b> old boot.'),
    T('A donkey and an ox ate hay.', ['A', 'an'], TAR, 'Articles: <b>A</b> donkey, <b>an</b> ox.'),
    B('Shmuli has an itch.', FB, 'Itch starts with i: <b>Shmuli has an itch.</b>', ['a'], { show: fixit('Shmuli has a itch.') }),
    P(WW, S('Pita ate ___ apples.'), ['an', 'a', 'two'], 2, 'Apples is more than one. A and an go with one: <b>two</b> apples.'),
    T('Eli gave the donkey an apple.', ['the', 'an'], TAR, 'Articles: <b>the</b> donkey, <b>an</b> apple.'),
    P('Which word goes with an?', S('an ___'), ['egg', 'fig', 'rope'], 0, 'Egg starts with e: <b>an egg</b>.')
  ],
  done: { say: 'I can use a, an and the!', pic: '/pics/g1-pita-cover.webp', alt: 'Pita the donkey sits happily in a mud puddle while Zeidy, Shmuli and Eli laugh at the fence and Hop peeks from a hay bale',
    made: 'The Pita note', home: 'Name three things at home with a or an.' }
});
