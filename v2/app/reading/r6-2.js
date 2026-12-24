/* v2/app/reading/r6-2.js: Reading Level 6, Lesson 2: Character: what he wants and what stands in his way (RDG.L06.02). Seat RD2.
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4). The story "Zeidy's Rook" is our own, written for the
   library's chess picture (core-c45-p-chess: Binyamin and his Zeidy). program.json names her Our Sages stories 6 and 12 for this
   skill; story 6 (the Rambam's challenge) is a play and has no picture in the library yet: it is kept for RDG.L07.03 (read a play).
   Middos: patience, and an honest win (Binyamin turns down a win Zeidy would give him).
   Engine: ../grammar/gr-unit.js as it is.
   Rules taught: find what the main character wants; then what stands in his way ("but" often shows it); it can be outside him
   (Zeidy's fifty years) or inside him (his fast hand); then what he does about it. Word part: im means not (impatient,
   impossible, imperfect); im is just letters when the rest is not a word (important, imagine).
   Two-right test: every pick checked against the text (Zeidy never lets him win; the second game is lost; "he had not won the
   game"); inside/outside items name only one inside thing; the im sort checked word by word against all three bins.
   Who's right?: Avrumi (we; Chaim, Naftali wrong), Yehuda (L2), Avi (check); oops Naftali. Binyamin is the story's boy, so he
   is never a Who's right? person here. Builds on: Level 6, Lesson 1 (get ready to read). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WF = 'Which word fits?', PN = 'Which word has im that means not?';
var BINS = ['im: not', 'pre: before', 'im is just letters'];
var AVI = 'Avi wants to make the team. But he cannot catch well yet. Every day, he practices with Abba.';
var DOV = 'Dovid wants to finish the masechta by Pesach. But he gets a cold and misses a week. So he learns extra after supper.';
var CH = [
  'Every Motzei Shabbos, Binyamin played chess with Zeidy at the kitchen table. Binyamin wanted one thing more than anything: to win just one game. But Zeidy had played for fifty years.',
  'Binyamin moved fast. He grabbed a piece the moment Zeidy let go of his. “Slow down,” Zeidy said. “Your hand is faster than your head.” Binyamin just shrugged.',
  'In three moves, Zeidy took his queen. In five more, the game was over. Binyamin pushed back his chair. “You always win!” he said. His cheeks were hot.',
  '“Do you want me to let you win?” asked Zeidy. Binyamin thought about it. “No,” he said slowly. “Then it would not be real.” Zeidy smiled. “Good. Then let us work.”',
  'That week, Binyamin made a rule for himself. Before every move, he sat on his hands and counted to ten. He asked himself: What will Zeidy do next?',
  'The next Motzei Shabbos, the game took a whole hour. Binyamin did not grab once. He saw a trap in time and stepped around it. Still, in the end, Zeidy won.',
  'But Zeidy was not smiling his usual smile. He looked at the board, surprised. “You made me think hard tonight,” he said. “That has not happened in a long time.”',
  'Binyamin had not won the game. But he had beaten his own fast hand. And he knew that one day soon, he would win a real game against Zeidy.'
];
var NS = { title: 'The Red Cap', pic: '/pics/core-c45-b2-ch2-wide.webp', alt: 'Tzvi Hirsch slides down a steep slope after his red cap while Avrumi stands on the rocky trail above',
  text: 'Tzvi Hirsch and Avrumi were hiking up a narrow mountain trail when a gust of wind tore Tzvi Hirsch’s red cap off his head. It tumbled down the slope and caught on a bush far below. Tzvi Hirsch had to get it back, because it was the last gift his Zeidy gave him before he moved to Eretz Yisroel. But the slope was steep, and the rocks on it were loose. When he looked down, his knees began to shake. Avrumi called from the trail, \u201cLean back and dig in your heels!\u201d Tzvi Hirsch took a deep breath and slid down, digging in his heels the whole way. At last he grabbed the cap and held it up with a grin.' };
RDU({
  pages: CH, pics: ['/pics/core-c45-p-chess.webp','/pics/core-c45-p-chess.webp','/pics/core-c45-p-chess.webp','/pics/core-c45-p-chess.webp','/pics/g4-bridge-c10.webp','/pics/g4-bridge-c10.webp','/pics/g4-bridge-c10.webp','/pics/g4-bridge-c10.webp'],
  id: 'rd-r6-2', code: 'RDG.L06.02', game: { game: 'word-tower', skill: 'RDG.L06.02' }, shufPicks: true, per: 5,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell what a character wants and what stands in his way.',
  builds: 'Level 6, Lesson 1: get ready to read: key words and a word part',
  photos: [['/pics/g4-bridge-c10.webp', 'Zeidy points at the chessboard while Binyamin leans in to think']],
  hook: { label: 'Zeidy\'s Rook', title: 'What does he want?',
    pic: '/pics/core-c45-p-chess.webp', alt: 'A boy and his grandfather play chess in the kitchen',
    lines: ['<b>He wants to win just one game.</b>', 'What stands in his way?', 'Today: find what a character wants, and what stops him.'] },
  hookb: P('What does it mean to be impatient?', 'Eli was impatient. He could not wait one more minute for the bus.', ['not able to wait', 'very happy and calm', 'late for school'], 0, 'He <b>could not wait</b>: impatient.', { pay: 'Not able to wait!' }),
  warm: [
    P('What does prepaid mean?', 'Abba prepaid for the books on Monday.', ['paid before', 'paid again', 'not paid'], 0, 'Pre means before: <b>paid before</b>.'),
    P('What should you do before you read?', '', ['Learn the key words first.', 'Read the last page first.', 'Skip the title.'], 0, 'Get ready: <b>learn the key words first</b>.')
  ],
  teach: [
    { label: 'what he wants', title: 'What he wants', text: 'Binyamin wanted to win just one game.',
      steps: [['Who is the story about? <b>Binyamin</b>.', [0], 'hA'], ['What does he want? <b>To win just one game.</b>', [2, 3, 4, 5, 6], 'hD']],
      end: 'First, find what the main character wants.' },
    { label: 'in his way', title: 'What stands in his way', text: 'But Zeidy had played for fifty years.',
      steps: [['<b>But</b> often shows a problem.', [0], 'hA'], ['Zeidy is very good: <b>fifty years</b>.', [5, 6], 'hD']],
      end: 'Next, find what stands in his way.' },
    { label: 'inside him', title: 'It can be inside him', text: 'Your hand is faster than your head.',
      steps: [['His <b>hand</b> moves too fast.', [1, 2, 3], 'hA'], ['He does not stop to use his <b>head</b>.', [6], 'hD']],
      end: 'What stands in his way can be inside him, like rushing.' }
  ],
  we: [
    P('What does Binyamin want?', CH[0], ['to win just one game against Zeidy', 'to stop playing chess with Zeidy for good', 'to learn a new game'], 0, 'It says: <b>to win just one game</b>.', { hint: 'Read the second sentence.' }),
    T(CH[0], ['fifty', 'years'], 'Tap two words: Zeidy is hard to beat.', 'Zeidy had played for <b>fifty years</b>.', { hint: 'How long has Zeidy played?' }),
    P('What does shrugged show about Binyamin?', CH[1], ['He did not care about the advice yet.', 'He agreed and slowed down right away.', 'He was much too tired to keep on playing.'], 0, 'A shrug says: <b>so what?</b> He did not take the advice yet.', { hint: 'Did he slow down?' }),
    W(RT, CH[1] + ' What stands in his way here?', ['Avrumi', 'His own fast hand. He moves before he thinks.'], ['Chaim', 'The chess board. It is too small.'], 0, 'Avrumi found it inside him: <b>his hand is faster than his head</b>.', { c: ['Naftali', 'Zeidy. He is mean to say slow down.'], hint: 'What does Zeidy say about his hand?', pay: 'Avrumi found it!' })
  ],
  levels: ['Level 1: wants and problems', 'Level 2: Zeidy\'s Rook', 'Level 3: im means not'],
  L1: [
    P('What does Avi want?', AVI, ['to make the team', 'to stay home every day', 'to teach Abba to catch'], 0, 'It says: <b>Avi wants to make the team.</b>'),
    P('What stands in Avi\'s way?', AVI, ['He cannot catch well yet.', 'He practices every day with Abba.', 'He is on the team already.'], 0, 'After <b>But</b>: he cannot catch well yet.'),
    P('What does Avi do about it?', AVI, ['He practices every day.', 'He gives up and goes home.', 'He asks to skip the games.'], 0, 'It says: <b>Every day, he practices with Abba.</b>'),
    P('What does Dovid want?', DOV, ['to finish the masechta by Pesach', 'to get over his cold', 'to eat supper early every night of the week'], 0, 'It says: <b>Dovid wants to finish the masechta by Pesach.</b>'),
    P('What stands in Dovid\'s way?', DOV, ['a cold that makes him miss a week', 'extra learning after supper', 'a masechta that is much too short to learn'], 0, 'After <b>But</b>: he gets a cold and misses a week.'),
    P('Which problem is inside him?', '', ['He gets nervous and forgets his words.', 'It rains hard on the morning of the big trip.', 'The store is closed today.'], 0, 'Nerves are <b>inside him</b>. Rain and a closed store are outside.'),
    P('What drives most stories?', '', ['A want, and something in his way.', 'The many bright pictures on its pages.', 'How many pages it has.'], 0, 'A want, and <b>something in his way</b>.')
  ],
  L2: [
    P('Why did Binyamin lose so fast?', CH[1] + ' ' + CH[2], ['He moved without thinking.', 'Zeidy let him lose on purpose.', 'He did not know how the pieces move.'], 0, 'His hand was faster than his head: <b>he moved without thinking</b>.'),
    P('Why did he turn down a gift win?', CH[3], ['It would not be a real win.', 'He was much too angry to say yes.', 'He wanted to stop playing.'], 0, 'He says: <b>Then it would not be real.</b>'),
    W(RT, CH[4] + ' What did Binyamin do about his problem?', ['Yehuda', 'He made a rule to stop and think. He counted to ten.'], ['Tzvi Hirsch', 'He asked Zeidy to play slower.'], 0, 'Yehuda points to the words: <b>counted to ten</b> before every move.', { c: ['Avi', 'He stopped playing chess with Zeidy.'], pay: 'Yehuda found what he did!' }),
    P('What does impatient mean?', 'Binyamin was impatient. He could not wait even one second to move.', ['not able to wait', 'very kind to others', 'good at chess'], 0, 'He <b>could not wait</b>: impatient.'),
    P('Who won the second game?', CH[5], ['Zeidy', 'Binyamin', 'No one won.'], 0, 'It says: <b>Still, in the end, Zeidy won.</b>'),
    T(CH[6], ['think', 'hard'], 'Tap two words Zeidy says about thinking.', 'Zeidy says: <b>You made me think hard.</b>', { hint: 'What did Zeidy have to do?' }),
    P('What did Binyamin beat in the end?', CH[7], ['his own fast hand', 'Zeidy at chess', 'the clock on the kitchen wall'], 0, 'It says: <b>he had beaten his own fast hand</b>.')
  ],
  L3: [
    So('Sort them.', BINS, [['impatient', 0], ['impossible', 0], ['preheat', 1], ['prepay', 1], ['important', 2], ['imagine', 2]], 'Not: <b>impatient, impossible</b>. Before: <b>preheat, prepay</b>. Just letters: <b>important, imagine</b>.'),
    P('What does impossible mean?', 'A boy cannot lift a car. It is impossible.', ['not possible', 'possible before', 'possible again'], 0, 'Im means not: <b>not possible</b>.'),
    P(PN, '', ['impatient', 'important', 'imagine'], 0, 'Not patient: <b>impatient</b>. Portant and agine are not words.'),
    P(WF, '<b>Binyamin was ___. He could not wait.</b>', ['impatient', 'important', 'imaginary'], 0, 'Not able to wait: <b>impatient</b>.'),
    T('An impatient boy may find it impossible to see an important trap.', ['impatient', 'impossible'], 'Tap every word where im means not.', 'Not patient, not possible: <b>impatient, impossible</b>. Important is just letters.'),
    P('What does imperfect mean?', '<b>imperfect</b>', ['not perfect', 'perfect again', 'perfect before'], 0, 'Im means not: <b>not perfect</b>.')
  ],
  big: { label: 'My character map', pic: '/pics/core-c45-p-chess.webp', alt: 'A boy and his grandfather play chess in the kitchen',
    lines: ['<b>Make a character map for Zeidy\'s Rook.</b>', 'Who, what he wants, what is in his way, what he does.'],
    steps: [
      P('Who is the main character?', '', ['Binyamin', 'Zeidy', 'the queen'], 0, 'The story follows <b>Binyamin</b>.', { to: 'Character: Binyamin.' }),
      P('What does he want?', '', ['to win one real game', 'to win by any trick', 'to stop playing'], 0, 'He wants <b>a real win</b>, not a gift.', { to: 'Wants: to win one real game.' }),
      P('What stands in his way from outside?', '', ['Zeidy has played for fifty years.', 'The board is missing one of its pieces.', 'It is too late at night.'], 0, 'Outside him: <b>Zeidy is very good</b>.', { to: 'Outside: Zeidy is very good.' }),
      P('What stands in his way from inside?', '', ['He moves too fast.', 'He does not like Zeidy.', 'He cannot see the board.'], 0, 'Inside him: <b>he moves too fast</b>.', { to: 'Inside: he moves too fast.' }),
      P('What does he do about it?', '', ['He stops and counts to ten.', 'He asks Zeidy to let him win.', 'He plays with a friend instead.'], 0, 'Before every move, he <b>counts to ten</b>.', { to: 'He does: he stops and thinks.' }),
      So('Sort them.', ['what he wants', 'what is in his way', 'what he does'], [['to win one game', 0], ['a real win, not a gift', 0], ['his fast hand', 1], ['Zeidy\'s fifty years', 1], ['counts to ten', 2], ['asks what Zeidy will do', 2]], 'Wants: <b>a real win</b>. In his way: <b>his fast hand, Zeidy\'s fifty years</b>. Does: <b>counts to ten, thinks ahead</b>.')
    ] },
  oops: { who: 'Naftali', say: 'Naftali has an answer. What went wrong?', wrote: 'Naftali says: <b>Binyamin wanted Zeidy to let him win.</b>',
    opts: ['No. He said no to that. He wanted a real win.', 'Zeidy should start with a small letter.', 'The word win is spelled the wrong way in his answer.'], right: 0,
    why: 'Binyamin said <b>No. Then it would not be real.</b> He wanted a real win.', pay: 'A real win!',
    fix: B('Binyamin wanted a real win.', 'Fix it. Build it.', 'He said no to a gift. He wanted <b>a real win</b>.', ['let'], { show: fixit('Binyamin wanted Zeidy to let him win.') }) },
  mixed: [
    P('What does prepay mean?', 'You can prepay for the trip on Monday.', ['pay before', 'pay again', 'not pay'], 0, 'Pre means before: <b>pay before</b>.'),
    P('What stands in Binyamin\'s way inside him?', '', ['his own fast hand', 'Zeidy\'s fifty years', 'a lost chess piece'], 0, 'Inside him: <b>his own fast hand</b>.'),
    P(WF, '<b>Please ___ the dough well.</b>', ['knead', 'need', 'kneel'], 0, 'Push and fold the dough: <b>knead</b>.'),
    P('What is the message?', CH[7], ['First, beat your own bad habit.', 'Chess is a very hard game to learn well.', 'Zeidy will always win.'], 0, 'He had not won, but <b>he had beaten his own fast hand</b>.')
  ],
  checkStory: NS,
  check: [
    P('What does Tzvi Hirsch want?', NS.text, ['to get his red cap back', 'to reach the top of the trail first', 'to go home'], 0, 'It says: <b>Tzvi Hirsch had to get it back, because it was the last gift his Zeidy gave him before he moved to Eretz Yisroel.</b>'),
    P('Why does the cap matter so much?', NS.text, ['It was a gift from his Zeidy.', 'It was brand new from the store.', 'It kept the sun off.'], 0, 'It was <b>the last gift his Zeidy gave him</b>.'),
    P('What stands in his way outside him?', NS.text, ['The slope is steep and loose.', 'Avrumi will not help him at all.', 'It is getting dark.'], 0, 'It says: <b>But the slope was steep, and the rocks on it were loose.</b>'),
    P('What stands in his way inside him?', NS.text, ['He is afraid he will fall.', 'He does not care about the cap.', 'He is very hungry.'], 0, 'His knees shake: <b>When he looked down, his knees began to shake.</b>'),
    P('How did the problem start?', NS.text, ['The wind blew his cap off.', 'Avrumi took his cap and ran.', 'He left it at home.'], 0, 'It says: <b>Tzvi Hirsch and Avrumi were hiking up a narrow mountain trail when a gust of wind tore Tzvi Hirsch\u2019s red cap off his head.</b>'),
    P('Who helps him? Find it.', NS.text, ['Avrumi', 'his Zeidy', 'a man on the trail'], 0, 'It says: <b>Avrumi called from the trail, \u201cLean back and dig in your heels!\u201d</b>'),
    P('How does he get past his fear?', NS.text, ['He breathes deep and digs in his heels.', 'He runs down as fast as he can.', 'He waits for the wind to stop.'], 0, 'It says: <b>Tzvi Hirsch took a deep breath and slid down, digging in his heels the whole way.</b>', { also: [5] }),
    P('Does he get what he wants? Prove it.', NS.text, ['Yes. He grabs the cap.', 'No. The cap blows away.', 'No. He goes home without it.'], 0, 'It says: <b>At last he grabbed the cap and held it up with a grin.</b>'),
    P('Where did the cap land?', NS.text, ['on a bush far below', 'on top of the mountain', 'in a river'], 0, 'It says: <b>It tumbled down the slope and caught on a bush far below.</b>'),
    W(RT, CH[5] + ' Did Binyamin get closer to his goal?', ['Avi', 'Yes. He did not grab once, and he saw a trap.'], ['Dovid', 'No. Zeidy won, so nothing changed.'], 0, 'Avi uses the clues: <b>he did not grab once</b> and <b>saw a trap in time</b>.', { c: ['Shmuli', 'Yes. Binyamin won the game this time.'] }),
    P('What stood in his way from inside him?', CH[1], ['His hand moved faster than his head.', 'Zeidy had played for fifty years.', 'The kitchen was much too loud for them to think.'], 0, 'Zeidy says: <b>Your hand is faster than your head.</b>'),
    P('What drives a story?', '', ['A want, and something in the way.', 'A long list of names, dates and places.', 'The cover of the book.'], 0, 'A character <b>wants</b> something, and something <b>is in his way</b>.'),
    P('What does impatient mean?', '', ['not able to wait', 'not able to play', 'very patient'], 0, 'Im means not: <b>not patient</b>, not able to wait.')
  ],
  done: { say: 'I can find what a character wants!', pic: '/pics/g4-bridge-c10.webp', alt: 'Zeidy points at the chessboard while Binyamin leans in to think',
    made: 'My character map', home: 'Ask someone at home: What do you want this week? What is in your way?' }
});
