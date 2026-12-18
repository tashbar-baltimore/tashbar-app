/* v2/app/grammar/g5-41.js: Grammar Level 5, Lesson 41: Possessive pronouns (GRAM.L05.34). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lessons 51-52 (joined; the review lesson goes to the game). Our own sentences.
   Story: Book B1, the silver esrog box: the Glen Avenue Crew sorts the lost and found after the hunt.
   The rules taught (each checked against words that could break them):
   - A possessive pronoun tells who owns it, in one word. Before a noun: my, your, his, our, their. Standing alone: mine, yours, ours, theirs.
   - Possessive pronouns never take an apostrophe: ours, yours, theirs.
   Break cases kept out: its and it's (Lesson 44 teaches the words that sound alike); his as a sort card (it is both before a noun and
   alone); her and hers (our people are men and boys); whose; there and they're as choices (Lessons 43-44).
   Two-right test: every "which word fits" blank has one owner word that fits (before a noun or alone); the wrong choices are the
   subject or object pronoun or the other owner form; builds swap a long owner for one word, with the other order put in alt; tworight.js run.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Yehuda in the check (plan grammar-3L4-G5B-PLAN.md).
   Builds on: Level 5, Lesson 35: subject and object pronouns. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?', FIT2 = 'Which owner word fits?', WR = 'Which one is written right?', ONE = 'Say it with one word. Build it.', TP = 'Tap the 2 possessive pronouns.', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var BINS = ['Before a noun', 'Alone'];
GRU({
  id: 'gr-g5-41', code: 'GRAM.L05.34', shufPicks: true,
  skill: 'I can use possessive pronouns.',
  builds: 'Level 5, Lesson 35: subject and object pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.34' },
  alt: {
    'The map is ours.': ['Ours is the map.'],
    'This drawing is mine.': ['Mine is this drawing.'],
    'The notebook is his.': ['His is the notebook.'],
    'The silver box is theirs.': ['Theirs is the silver box.'],
    'The plan is ours.': ['Ours is the plan.'],
    'The flashlight is mine.': ['Mine is the flashlight.'],
    'The ruler is his.': ['His is the ruler.'],
    'The notebook is ours.': ['Ours is the notebook.'],
    'The drawings are theirs.': ['Theirs are the drawings.'],
    'That idea was ours.': ['Ours was that idea.'],
    'The key is mine.': ['Mine is the key.'],
    'The idea is ours.': ['Ours is the idea.']
  },
  photos: [['/pics/core-c45-b1-ch2-list.webp', 'Boys whisper over a hidden notebook during reading'], ['/pics/core-c45-b1-ch6.webp', 'Dovid lies flat on the classroom floor sliding a taped ruler behind an old radiator while the other boys kneel around']],
  hook: { label: 'Whose is it?', title: '<em>Rabbi Feldman\'s box</em> or <em>his</em>?',
    pic: '/pics/core-c45-b1-cover.webp', alt: 'Four boys stare into an empty silver box',
    pair: [{ text: 'That box is <b>Rabbi Feldman\'s</b> box.' }, { text: 'That box is <b>his</b>.' }], point: 'A possessive pronoun tells who owns it, in one short word.',
    lines: ['That box is Rabbi Feldman\'s box.', 'That box is <b>his</b>.'] },
  hookb: P(FIT, S('Rabbi Feldman keeps the esrog in ___ silver box.'), ['his', 'him', 'he'], 0, 'Before the noun box: <b>his</b>.', { pay: 'His box!' }),
  warm: [
    P(WR, '', ['Mr. Gomez has the key.', 'Mr Gomez has the key.', 'mr. Gomez has the key.'], 0, 'A capital and a period: <b>Mr.</b>'),
    P(FIT, S('Rabbi Feldman called Dovid and ___.'), ['me', 'I', 'myself'], 0, 'Take Dovid out: called <b>me</b>.')
  ],
  teach: [
    { label: 'before a noun', title: 'Before a noun', text: 'This is my notebook, and that is our map.',
      steps: [['<b>my</b> comes before a noun: my notebook.', [2, 3], 'hA'], ['<b>our</b> comes before a noun: our map.', [8, 9], 'hB']],
      end: 'Before a noun: my, your, his, our, their.' },
    { label: 'alone', title: 'Standing alone', text: 'The notebook is mine, and the map is ours.',
      steps: [['<b>mine</b> stands alone. No noun comes after it.', [3], 'hA'], ['<b>ours</b> stands alone too.', [9], 'hB']],
      end: 'Alone: mine, yours, ours, theirs. His works both ways.' },
    { label: 'no apostrophe', title: 'No apostrophe', text: 'The box is theirs, not yours.',
      steps: [['<b>theirs</b>: no apostrophe.', [3], 'hA'], ['<b>yours</b>: no apostrophe.', [6], 'hB']],
      end: 'Ours, yours and theirs never take an apostrophe.' }
  ],
  we: [
    So('Before a noun or alone?', BINS, [['my', 0], ['our', 0], ['their', 0], ['mine', 1], ['ours', 1], ['theirs', 1]], 'Before a noun: <b>my, our, their</b>. Alone: <b>mine, ours, theirs</b>.', { hint: 'Can a noun come right after it?' }),
    P(FIT, S('This drawing is ___.'), ['mine', 'my', 'me'], 0, 'No noun after it: <b>mine</b>.', { hint: 'Does a noun come after the blank?' }),
    B('The map is ours.', ONE, 'One word for our map: <b>ours</b>.', ['our'], { show: S('The map is our map.'), hint: 'No noun at the end.' }),
    W('Who is right?', WR, ['Tzvi Hirsch', 'The box is their\'s.<br>An owner needs an apostrophe.'], ['Binyamin', 'The box is theirs.<br>No apostrophe in theirs.'], 1, 'Possessive pronouns have no apostrophe: <b>theirs</b>.', { c: ['Yehuda', 'The box is their.<br>Their is the owner word.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: which word fits?', 'Level 2: no apostrophe', 'Level 3: say it in one word'],
  L1: [
    P(FIT, S('Is this pencil ___?'), ['yours', 'your', 'you'], 0, 'No noun after it: <b>yours</b>.'),
    P(FIT, S('Dovid lost ___ notebook.'), ['his', 'him', 'he'], 0, 'Before the noun notebook: <b>his</b>.'),
    T('The boys found their map in my bag.', ['their', 'my'], TP, '<b>their</b> map, <b>my</b> bag.'),
    P(FIT, S('The Glen Avenue Crew solved ___ case.'), ['their', 'they', 'theirs'], 0, 'Before the noun case: <b>their</b>.'),
    P(FIT, S('I lost ___ pencil in the hall.'), ['my', 'mine', 'me'], 0, 'Before the noun pencil: <b>my</b>.'),
    P(FIT, S('We packed ___ lunches.'), ['our', 'ours', 'us'], 0, 'Before the noun lunches: <b>our</b>.')
  ],
  L2: [
    P(WR, '', ['The idea was ours.', 'The idea was our\'s.', 'The idea was ours\'.'], 0, 'No apostrophe: <b>ours</b>.'),
    P(WR, '', ['Is this yours?', 'Is this your\'s?', 'Is this yours\'?'], 0, 'No apostrophe: <b>yours</b>.'),
    So('Before a noun or alone?', BINS, [['your', 0], ['yours', 1], ['our', 0], ['ours', 1]], 'Before a noun: <b>your, our</b>. Alone: <b>yours, ours</b>.'),
    B('This drawing is mine.', ONE, 'One word for my drawing: <b>mine</b>.', ['my'], { show: S('This drawing is my drawing.') }),
    P(FIT, S('The boys put on ___ coats.'), ['their', 'theirs', 'themselves'], 0, 'Before the noun coats: <b>their</b>.'),
    T('Is the key yours or mine?', ['yours', 'mine'], TP, '<b>yours</b> and <b>mine</b> stand alone.')
  ],
  L3: [
    B('The notebook is his.', ONE, 'One word for Yehuda\'s: <b>his</b>.', ['him'], { show: S('The notebook is Yehuda\'s notebook.') }),
    B('The silver box is theirs.', ONE, 'One word for the boys\' box: <b>theirs</b>.', ['their'], { show: S('The silver box is the boys\' box.') }),
    P(WR, '', ['Those seats are theirs.', 'Those seats are their\'s.', 'Those seats are theirs\'.'], 0, 'No apostrophe: <b>theirs</b>.'),
    B('The plan is ours.', ONE, 'One word for our plan: <b>ours</b>.', ['our\'s'], { show: S('The plan is our plan.') })
  ],
  big: { label: 'Sort the lost and found', pic: '/pics/core-c45-b1-ch6.webp', alt: 'Dovid lies flat on the classroom floor sliding a taped ruler behind an old radiator while the other boys kneel around',
    lines: ['<b>The lost and found table after the hunt:</b>', 'Write a tag for each thing. Use one owner word.'],
    steps: [
      B('The flashlight is mine.', 'Avrumi says: my flashlight. Build the tag.', '<b>mine</b> stands alone.', ['my'], { from: 'The flashlight is my flashlight.', to: 'The flashlight is mine.', pay: 'Tagged!' }),
      B('The ruler is his.', 'It is Dovid\'s ruler. Build the tag.', '<b>his</b>: one word for Dovid\'s.', ['him'], { from: 'The ruler is Dovid\'s ruler.', to: 'The ruler is his.' }),
      B('The notebook is ours.', 'It is our notebook. Build the tag.', '<b>ours</b> stands alone.', ['our'], { from: 'The notebook is our notebook.', to: 'The notebook is ours.' }),
      B('The drawings are theirs.', 'They are the boys\' drawings. Build the tag.', '<b>theirs</b>, with no apostrophe.', ['their\'s'], { from: 'The drawings are the boys\' drawings.', to: 'The drawings are theirs.' }),
      W('Who is right?', 'Which tag is written right?', ['Yehuda', 'The map is your\'s.<br>An owner gets an apostrophe.'], ['Tzvi Hirsch', 'The map is yours.<br>Yours has no apostrophe.'], 1, 'No apostrophe: <b>yours</b>.', { c: ['Avrumi', 'The map is your.<br>Your can stand alone.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>That idea was our\'s.</b>',
    opts: ['Ours has no apostrophe.', 'Idea needs a capital letter.', 'Nothing. It is right.'], right: 0,
    why: 'No apostrophe: <b>That idea was ours.</b>', pay: 'Ours!',
    fix: B('That idea was ours.', FIX, 'No apostrophe: <b>ours</b>.', ['our\'s']) },
  mixed: [
    P(WR, '', ['Rabbi Y. Feldman came at 9 a.m. today.', 'Rabbi Y Feldman came at 9 a.m. today.', 'Rabbi Y. Feldman came at 9 am. today.'], 0, 'Every short form has its period: <b>Y.</b> and <b>a.m.</b>'),
    P('What does it mean?', S('I\'ve found it.'), ['I have found it.', 'I am found.', 'I will find it.'], 0, '<b>I\'ve</b> = I have.'),
    P(FIT, S('Mr. Gomez gave the key to ___.'), ['him', 'his', 'he'], 0, 'After to: <b>him</b>.'),
    P(FIT, S('Dovid and ___ found the note.'), ['he', 'him', 'his'], 0, 'Take Dovid out: <b>he</b> found it.')
  ],
  check: [
    P(FIT2, S('Is this ___ map?'), ['your', 'yours', 'yourself'], 0, 'Before the noun map: <b>your</b>.'),
    T('Our plan worked, and the prize is theirs.', ['Our', 'theirs'], TP, '<b>Our</b> plan; the prize is <b>theirs</b>.'),
    B('The key is mine.', ONE, 'One word for my key: <b>mine</b>.', ['my'], { show: S('The key is my key.') }),
    P(WR, '', ['That seat is yours.', 'That seat is your\'s.', 'That seat is yours\'.'], 0, 'No apostrophe: <b>yours</b>.'),
    So('Before a noun or alone?', BINS, [['their', 0], ['theirs', 1], ['my', 0], ['mine', 1]], 'Before a noun: <b>their, my</b>. Alone: <b>theirs, mine</b>.'),
    W('Who is right?', 'Which word fits? <b>Dovid found ___ hat.</b>', ['Avrumi', 'him<br>Dovid is a boy.'], ['Yehuda', 'his<br>Before the noun hat.'], 1, 'Before the noun hat: <b>his</b>.', { c: ['Binyamin', 'he<br>He did the finding.'] }),
    P(FIT2, S('We cleaned ___ classroom.'), ['our', 'we', 'ourselves'], 0, 'Before the noun classroom: <b>our</b>.'),
    B('The idea is ours.', ONE, 'One word for our idea: <b>ours</b>.', ['our\'s'], { show: S('The idea is our idea.') }),
    P(FIT2, S('The prize was ___ to keep.'), ['theirs', 'their', 'them'], 0, 'No noun after it: <b>theirs</b>.'),
    P(FIT2, S('Avrumi showed us ___ drawing.'), ['his', 'him', 'he'], 0, 'Before the noun drawing: <b>his</b>.')
  ],
  done: { say: 'I can use possessive pronouns!', pic: '/pics/core-c45-b1-ch2-list.webp', alt: 'Boys whisper over a hidden notebook during reading',
    made: 'The lost and found tags', home: 'Point to three things at home. Say mine, yours or ours.' }
});
