/* v2/app/grammar/g6-2.js: Grammar Level 6, Lesson 2: Fragments and run-ons (GRAM.L06.02). Seat 3L4.
   GR6-FIX (2026-12-22, S1): 'What is it?' rows are sorts (three lines into sentence, fragment, run-on); the fixes in Level 2 are
   builds (he places the period, or the comma and but, himself).
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the book sale in the rain).
   The rules taught, each checked against words that could break it:
   - A fragment is missing a subject or a predicate, so it is not a whole thought. Breakers: a command ('Carry the chairs
     inside.') has the hidden you: taught as a whole sentence (a trap on purpose); 'Yes.' / 'Thanks.' and verbless
     exclamations ('What a busy night!') are kept out, since books call them both ways.
   - A part such as 'because it rained' needs more; alone it is a fragment. Breaker: 'When does it open?' is a question:
     so the rule names the part, not the word when.
   - A run-on joins two sentences with no mark, or with only a comma. Breakers: a long sentence is not a run-on (taught
     on purpose: 'The boys with wet jackets set up forty chairs in rows.'); 'I ran and he walked.' (and with no comma:
     books differ) is never shown.
   - Fix a run-on two ways: two sentences, or a comma and a joining word (and, but, so). Semicolons wait for MECH.L06.03.
   TWO-RIGHT TEST: every 'Which fix is right?' has one right line (the others: comma only, comma after the joining word,
   no mark); every build was tried in other orders: right swaps are in alt (the two halves of a but / and line; a
   fragment moved to the front with its comma); 'so' is never a decoy where it also makes sense.
   Builds on: Level 6, Lesson 1 (subject and predicate) and Level 4, Lesson 6 (run-ons). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find, So = GR.sort;
var SORT = 'Sort each one: sentence, fragment or run-on?', SFR = ['Sentence', 'Fragment', 'Run-on'];
var WHAT = 'What is it?';
var S3 = ['a sentence', 'a fragment', 'a run-on'];
var FIX = 'Which fix is right?';
var TF = 'Tap every word of the fragment.';
var SUBJ = 'Add a subject. Make it a sentence.';
var JOIN = 'Join the fragment to the sentence.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-2', code: 'GRAM.L06.02', per: 5,
  skill: 'I can find and fix fragments and run-ons.',
  builds: 'Level 6, Lesson 1: subject and predicate',
  game: { game: 'switch-yard', skill: 'GRAM.L06.02' },
  alt: {   /* other right orders (MISTAKES 65) */
    'We sold many sefarim, but we sold few cookies.': ['We sold few cookies, but we sold many sefarim.'],
    'We stayed inside because the roof was leaking.': ['Because the roof was leaking, we stayed inside.'],
    'We waited inside until the rain stopped.': ['Until the rain stopped, we waited inside.'],
    'The doors opened. Everyone came in.': ['Everyone came in. The doors opened.'],
    'Akiva sold ten books, and Ezra sold six.': ['Ezra sold six, and Akiva sold ten books.', 'Ezra sold six books, and Akiva sold ten.', 'Akiva sold ten, and Ezra sold six books.'],
    'The book sale moved inside because of the rain.': ['Because of the rain the book sale moved inside.', 'Because of the rain, the book sale moved inside.'],
    'The rain poured down, but the boys kept the books dry.': ['The boys kept the books dry, but the rain poured down.'],
    'We set up the chairs, and the sale began.': ['The sale began, and we set up the chairs.'],
    'The boys stayed until the rain stopped.': ['Until the rain stopped, the boys stayed.'] },
  photos: [['/pics/lang-use7-rain-hall.webp', 'Boys carry chairs in from the rain at the book sale'], ['/pics/lang-use7-red-pen-cut.webp', 'A boy draws red lines on a draft while a friend points'], ['/pics/lang-mech7-chesed-sale.webp', 'Boys set out blankets, scarves and rugelach at the chesed sale']],
  hook: { label: 'Fragments and run-ons', title: 'Rain at the <em>book sale</em>',
    pic: '/pics/lang-use7-rain-hall.webp', alt: 'Boys carry chairs in from the rain at the book sale',
    pair: [{ text: 'The rain came. The boys ran inside.' }, { text: 'The rain came the boys ran inside.' }],
    point: 'Number 2 runs two sentences together with no mark. It is a <b>run-on</b>.',
    lines: ['The rain came. The boys ran inside.', 'The rain came the boys ran inside.'] },
  hookb: P(WHAT, '<b>The doors opened the boys came in.</b>', S3, 2, 'Two sentences with no mark between them: a <b>run-on</b>.', { pay: 'A run-on!' }),
  warm: [
    P('Which word is the simple predicate?', '<b>The boys in the hall stacked the chairs.</b>', ['boys', 'hall', 'stacked'], 2, 'The verb is <b>stacked</b>.'),
    P('Which one is a statement?', '', ['Akiva asked when the sale ends.', 'When does the sale end?', 'Tell me when the sale ends.'], 0, 'It tells what he asked: <b>Akiva asked when the sale ends.</b>')
  ],
  teach: [
    { label: 'no subject', title: 'A fragment: who <em>did</em> it?', text: 'Carried the chairs in from the rain.',
      steps: [['<b>Carried</b> is a verb.', [0], 'hA'], ['But who carried them? The sentence never says.', []], ['No subject, so it is a <b>fragment</b>.', []]],
      end: 'A fragment is not a whole thought. It may be missing a subject or a predicate.' },
    { label: 'a part that needs more', title: 'A part that <em>needs more</em>', text: 'Because the roof was leaking.',
      steps: [['<b>Because</b> makes you wait for more.', [0], 'hA'], ['What happened because the roof was leaking? It does not say.', [1, 2, 3, 4], 'hB'], ['Alone, it is a <b>fragment</b>.', []]],
      end: 'A part such as <b>because the roof was leaking</b> needs more. Alone, it is a fragment.' },
    { label: 'run-ons', title: 'Two sentences <em>run</em> together', text: 'The rain came the boys ran inside.',
      steps: [['<b>The rain came</b> is a sentence.', [0, 1, 2], 'hA'], ['<b>The boys ran inside</b> is a sentence too.', [3, 4, 5, 6], 'hB'], ['Nothing is between them: a <b>run-on</b>.', []]],
      end: 'A run-on joins two sentences with no mark, or with only a comma.' },
    { label: 'fixing a run-on', title: 'Fix it with a comma and <em>so</em>', text: 'The rain came, so the boys ran inside.',
      steps: [['A comma and the word <b>so</b> join the two sentences.', [3, 4], 'hD'], ['Or make two sentences. The rain came. The boys ran inside.', []]],
      end: 'Fix a run-on two ways. Make two sentences, or add a comma and a joining word (and, but, so).' }
  ],
  we: [
    P(WHAT, '<b>Carried the books in from the rain.</b>', S3, 1, 'Who carried them? It never says: a <b>fragment</b>.', { hint: 'Who carried them?' }),
    P(WHAT, '<b>The doors opened, the boys came in.</b>', S3, 2, 'Two sentences with only a comma: a <b>run-on</b>.', { hint: 'Count the sentences. What joins them?' }),
    P(FIX, '<b>The hall was cold we kept our coats on.</b>', ['The hall was cold, so we kept our coats on.', 'The hall was cold, we kept our coats on.', 'The hall was cold so, we kept our coats on.'], 0, 'A comma and <b>so</b>: <b>The hall was cold, so we kept our coats on.</b>', { hint: 'A comma alone is not enough.' }),
    W('Who is right?', '<b>Carry the chairs inside.</b> What is it?', ['Avrumi', 'A fragment. It has no subject.'], ['Binyamin', 'A sentence. You is the hidden subject.'], 1, 'It is a command. The subject is the hidden <b>you</b>, so it is a whole <b>sentence</b>.', { c: ['Yehuda', 'A run-on. It has two parts.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: sentence, fragment or run-on', 'Level 2: find and fix', 'Level 3: build it'],
  L1: [
    So(SORT, SFR, [['Carry the chairs inside.', 0], ['Carried the chairs inside.', 1], ['The rain fell hard, the boys ran in.', 2]], '<b>Carry the chairs inside</b> is a command: a sentence. <b>Carried the chairs inside</b> never says who: a fragment. Two sentences with only a comma: a run-on.'),
    So(SORT, SFR, [['The rain fell hard, so the boys ran in.', 0], ['Because the roof was leaking.', 1], ['We sold many sefarim we sold few cookies.', 2]], 'A comma and <b>so</b> join two sentences: a sentence. <b>Because the roof was leaking</b> needs more: a fragment. Two sentences with no mark: a run-on.'),
    So(SORT, SFR, [['Akiva smiled.', 0], ['The tables by the tall windows.', 1], ['The doors opened the boys came in.', 2]], '<b>Akiva smiled</b> has a subject and a predicate: a sentence. The tables have no predicate: a fragment. Two sentences with no mark: a run-on.'),
    So(SORT, SFR, [['The boys with wet jackets set up forty chairs in rows.', 0], ['After the sale ended.', 1], ['It was late we stayed to help.', 2]], 'Long, but one subject and one predicate: a sentence. <b>After the sale ended</b> needs more: a fragment. Two sentences with no mark: a run-on.'),
    P(WHAT, '<b>Carried the chairs inside.</b>', S3, 1, 'Who carried them? It never says: a <b>fragment</b>.'),
    P(WHAT, '<b>Akiva smiled.</b>', S3, 0, 'A subject and a predicate: a <b>sentence</b>. Short is fine.')
  ],
  L2: [
    B('The bell rang. Everyone sat down.', 'Fix the run-on. Make two sentences.', 'Two sentences, each with its own period: <b>The bell rang. Everyone sat down.</b>', [','], { show: S('The bell rang everyone sat down.') }),
    B('It was late, but we stayed to help.', 'Fix it with a comma and but.', 'A comma and <b>but</b> join the two sentences: <b>It was late, but we stayed to help.</b>', [], { alt: ['We stayed to help, but it was late.'], show: S('It was late we stayed to help.') }),
    T('We set up tables. After the rain stopped. The sale began.', ['After', 'the', 'rain', 'stopped'], TF, '<b>After the rain stopped</b> needs more. Alone, it is a fragment.'),
    P(WHAT, '<b>We sold many sefarim we sold few cookies.</b>', S3, 2, 'Two sentences with no mark: a <b>run-on</b>.'),
    F('Tap every run-on.', ['It rained, we stayed.', 'It rained, so we stayed.', 'It rained we stayed.', 'It rained. We stayed.'], ['It rained, we stayed.', 'It rained we stayed.'], 'Run-ons: <b>It rained, we stayed.</b> (only a comma) and <b>It rained we stayed.</b> (no mark).'),
    P(WHAT, '<b>The boys with wet jackets set up forty chairs in rows.</b>', S3, 0, 'Long, but one subject and one predicate: a <b>sentence</b>.'),
    T('The books stayed dry. Wet and cold from the rain. Akiva smiled.', ['Wet', 'and', 'cold', 'from', 'the', 'rain'], TF, '<b>Wet and cold from the rain</b> has no subject and no verb.')
  ],
  L3: [
    B('The rain came, so the boys ran inside.', 'Fix it with a comma and so.', 'A comma and <b>so</b> join the two sentences.', [], { show: S('The rain came the boys ran inside.') }),
    B('We sold many sefarim, but we sold few cookies.', 'Fix it with a comma and but.', 'A comma and <b>but</b> join the two sentences.', [], { show: S('We sold many sefarim we sold few cookies.') }),
    B('The boys carried the chairs inside.', SUBJ, 'Now it says who: <b>The boys</b>.', ['because'], { show: S('___ carried the chairs inside.') }),
    B('We stayed inside because the roof was leaking.', JOIN, 'Now it is one whole thought.', [','], { show: S('We stayed inside. Because the roof was leaking.') }),
    B('The doors opened. Everyone came in.', 'Make two sentences.', 'Two sentences, each with its own period.', [','], { show: S('The doors opened everyone came in.') }),
    B('Akiva sold ten books, and Ezra sold six.', 'Fix it with a comma and and.', 'A comma and <b>and</b> join the two sentences.', [], { show: S('Akiva sold ten books, Ezra sold six.') })
  ],
  big: { label: 'Fix the book sale report', pic: '/pics/lang-use7-red-pen-cut.webp', alt: 'A boy draws red lines on a draft while a friend points',
    lines: ['<b>Akiva\'s report for the newsletter:</b>', 'The book sale moved inside. Because of the rain. The rain poured down, the boys kept the books dry. Sold forty sefarim. The boys smiled.'],
    steps: [
      F('Tap every fragment.', ['The book sale moved inside.', 'Because of the rain.', 'The rain poured down, the boys kept the books dry.', 'Sold forty sefarim.', 'The boys smiled.'], ['Because of the rain.', 'Sold forty sefarim.'], 'Fragments: <b>Because of the rain.</b> and <b>Sold forty sefarim.</b>', { pay: 'Both fragments!' }),
      B('The book sale moved inside because of the rain.', JOIN, 'Now it is one whole thought.', [], { from: 'The book sale moved inside. Because of the rain.', to: 'The book sale moved inside because of the rain.' }),
      B('The rain poured down, but the boys kept the books dry.', 'Fix the run-on. Use a comma and but.', 'A comma and <b>but</b> join the two sentences.', ['because'], { from: 'The rain poured down, the boys kept the books dry.', to: 'The rain poured down, but the boys kept the books dry.' }),
      B('We sold forty sefarim.', SUBJ, 'Now it says who: <b>We</b>.', ['because'], { from: 'Sold forty sefarim.', to: 'We sold forty sefarim.', show: S('The note says: <b>Sold forty sefarim.</b>') }),
      B('The boys stayed until the rain stopped.', 'Add a line. Pick rain or sale.', 'One whole sentence: a subject and a predicate.', ['sale', 'ended'], { to: '*', alt: ['The boys stayed until the sale ended.', 'The boys stayed until the sale stopped.', 'The boys stayed until the rain ended.'], show: S('The boys stayed until the ___ ___. (Pick rain or sale.)') })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>We set up the chairs, the sale began.</b>',
    opts: ['Two sentences with only a comma: a run-on.', 'It is a fragment. It has no verb.', 'Nothing is wrong with it.'], right: 0,
    why: 'A comma alone cannot join two sentences: <b>We set up the chairs, and the sale began.</b>', pay: 'A run-on!',
    fix: B('We set up the chairs, and the sale began.', 'Fix it. Add and after the comma.', 'A comma and <b>and</b> join the two sentences.', []) },
  mixed: [
    P('Which one is a question?', '', ['Ezra asked when it ends.', 'When does it end?', 'Ask Ezra when it ends.'], 1, 'It asks: <b>When does it end?</b>'),
    P('Which word is the simple subject?', '<b>A stack of wet coats lay on the bench.</b>', ['stack', 'coats', 'bench'], 0, 'What lay there? The <b>stack</b>.'),
    P('Which one is a command?', '', ['Akiva asked us to sit.', 'Sit by the window.', 'The boys sat by the window.'], 1, 'It tells you to do something: <b>Sit by the window.</b>')
  ],
  check: [
    P(WHAT, '<b>Carried the books in from the rain.</b>', S3, 1, 'Who carried them? It never says: a <b>fragment</b>.'),
    So(SORT, SFR, [['Set the books on the long table.', 0], ['When the doors opened.', 1], ['The rain poured, the boys ran inside.', 2]], '<b>Set the books on the long table</b> is a command: a sentence. <b>When the doors opened</b> needs more: a fragment. Two sentences with only a comma: a run-on.'),
    So(SORT, SFR, [['The boys with wet jackets set up forty chairs beside the tables.', 0], ['Under the long table.', 1], ['The sale ended we went home.', 2]], 'Long, but one subject and one predicate: a sentence. <b>Under the long table</b> has no subject and no verb: a fragment. Two sentences with no mark: a run-on.'),
    P(WHAT, '<b>We sold many sefarim we sold few cookies.</b>', S3, 2, 'Two sentences with no mark: a <b>run-on</b>.'),
    P(FIX, '<b>The rain came the boys ran in.</b>', ['The rain came, the boys ran in.', 'The rain came, so the boys ran in.', 'The rain came so, the boys ran in.'], 1, 'A comma and <b>so</b>: <b>The rain came, so the boys ran in.</b>'),
    B('Two boys stacked the books.', SUBJ, 'Now it says who: <b>Two boys</b>.', ['because'], { show: S('___ stacked the books.') }),
    B('We waited inside until the rain stopped.', JOIN, 'Now it is one whole thought.', [','], { show: S('We waited inside. Until the rain stopped.') }),
    F('Tap every fragment.', ['Because the roof leaked.', 'Sit down.', 'Wet from the rain.', 'Akiva smiled.', 'The tables by the door.'], ['Because the roof leaked.', 'Wet from the rain.', 'The tables by the door.'], 'Fragments: <b>Because the roof leaked. Wet from the rain. The tables by the door.</b> <b>Sit down.</b> is a command.'),
    W('Who is right?', '<b>Hang up your wet coat.</b> What is it?', ['Binyamin', 'A fragment. It has no subject.'], ['Yehuda', 'A run-on. It has two verbs.'], 2, 'It is a command. The subject is the hidden <b>you</b>: a <b>sentence</b>.', { c: ['Avrumi', 'A sentence. You is the hidden subject.'] }),
    P(FIX, '<b>Akiva sold ten books, Ezra sold six.</b>', ['Akiva sold ten books. Ezra sold six.', 'Akiva sold ten books, Ezra, sold six.', 'Akiva sold ten books Ezra sold six.'], 0, 'Two sentences: <b>Akiva sold ten books. Ezra sold six.</b>')
  ],
  done: { say: 'I can find and fix fragments and run-ons!', pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets, scarves and rugelach at the chesed sale',
    made: 'Akiva\'s book sale report, fixed', home: 'Find a long sentence in a book. Is it a run-on?' }
});
