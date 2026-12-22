/* v2/app/grammar/g3-20.js: Grammar Level 3, Lesson 20: Punctuating the four kinds of sentences.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 24, Punctuating the four kinds of sentences). Our own sentences.
   The rules taught: one whole thought gets one end mark, and the next sentence starts with a capital. What the sentence does picks
   the mark: it asks (?), it tells calmly (.), it tells someone to do something (. when calm, ! when strong), it shows strong feeling (!).
   Read to the end before you pick: "How big the bear is!" starts with How but does not ask.
   New past Lessons 5-6 (the four kinds; calm and strong commands): the end marks fall off a run of words, and he finds where each
   sentence ends, then marks each one by what it does.
   Break-tested (MISTAKES 4, 50, 61): a statement said with strong feeling can take ! ("It is a bear!"), and any command can take . or !,
   so every item whose mark depends on feeling says how it is said. A question takes ? however it is said (whispered, calm, scared), so
   question items may say "whispers" or "asks softly" on purpose. Kept out: polite requests that look like questions ("Can you pass
   the salt?" is a question in form but a command in meaning), questions told inside a sentence ("Eli asked who it was."), quotation
   marks and commas (Lesson 9 of Level 4). Where-does-it-end items: every wrong place leaves a part that is not a whole thought
   ("Abba turned" is a whole thought, so "after turned" is never a choice; "after on" is).
   Hidden-mark "What kind is it?" items use only lines whose words fix the kind (MISTAKES 50).
   Builds on: Level 3, Lesson 6 (punctuating commands and exclamations). Engine: gr-unit.js. Story: Bear on the Stairs (g2-bear pages). Seat 3L2. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var EM3 = ['.', '?', '!'];
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, ctx = function (w, s) { return '<p class="spsent">' + w + '<br><b>' + s + '</b></p>'; },
  ctxg = function (w, s) { return '<p class="spsent">' + w + '<br><b>' + s + '___</b></p>'; };   /* GR-FIX 2026-12-22: he puts the end mark on the sentence (the gap act, check S1) */
var WM = 'Which end mark fits?', LW = 'Tap the last word of each sentence.', WE = 'Where does the first sentence end?', KH = 'What kind is it? The end mark is hidden.';
GRU({
  id: 'gr-g3-20', shufPicks: true, code: 'MECH.L03.05', game: { game: 'case', skill: 'MECH.L03.05' },
  alt: {},
  skill: 'I can end every kind of sentence with the right mark.',
  builds: 'Level 3, Lesson 6: commands and exclamations',
  photos: [['/pics/g2-bear-c1p4.webp', 'Shmuli and Eli peek out of the bedroom door as a big brown furry shape comes up the stairs'], ['/pics/g2-bear-c3p1.webp', 'Abba stands in the hall light in his robe and kippah, holding a giant teddy bear'], ['/pics/g2-bear-c3p4.webp', 'Shmuli puts the pear in the teddy bear\'s paws as Eli hugs the bear and Abba smiles']],
  hook: { label: 'Bear on the stairs', title: 'Which end <em>mark</em>?',
    pic: '/pics/g2-bear-cover.webp', alt: 'At night Shmuli and Eli peek around their bedroom door while a big brown furry shape comes up the dim stairs',
    pair: [{ text: '<b>Is it a bear?</b> (Eli asks)' }, { text: '<b>It is a bear!</b> (Shmuli shouts)' }], point: 'What the sentence does picks its end mark.',
    lines: ['Eli asks: <b>Is it a bear?</b>', 'Shmuli shouts: <b>It is a bear!</b>', 'Today: the right end mark for every kind of sentence.'] },
  hookb: P('Why does Eli end with a question mark?', sh('Is it a bear?'), ['He tells Shmuli to hide.', 'He wants to know.', 'He shouts in fear.'], 1, 'Eli asks something. A sentence that asks ends with a question mark.', { pay: 'He asks!' }),
  warm: [
    P(WM, ctxg('Abba shouts fast:', 'Catch the ball'), EM3, 2, 'Abba shouts it fast. A strong command: an exclamation mark.'),
    P('Which line is written right?', '', ['Shmuli has a pear.', 'shmuli has a pear.', 'Shmuli has a Pear.'], 0, 'A capital at the start and for the name only: <b>Shmuli has a pear.</b>')
  ],
  teach: [
    { label: 'where it ends', title: 'Where does it <em>end</em>?', text: 'Eli woke up. Something was on the stairs.',
      steps: [['Eli woke up. That is one whole thought.', [0, 1, 2], 'hA'], ['It tells something, so a period ends it.', [3], 'hB'], ['The next sentence starts with a capital.', [4], 'hD']],
      end: 'One whole thought gets one end mark.' },
    { label: 'does it ask?', title: 'Does it <em>ask</em>?', text: 'Can we look on the stairs?',
      steps: [['Can is at the front. It asks.', [0], 'hA'], ['A sentence that asks ends with a question mark.', [6], 'hB']],
      end: 'It asks? A question mark.' },
    { label: 'read to the end', title: 'Read to the <em>end</em>.', text: 'How big the bear is!',
      steps: [['It starts with How.', [0], 'hA'], ['But it does not ask. It shows surprise.', [1, 2, 3, 4], 'hB'], ['Strong feeling ends with an exclamation mark.', [5], 'hD']],
      end: 'Read the whole sentence. Then pick the mark.' }
  ],
  we: [
    P(WM, ctxg('Eli whispers:', 'Is that a bear'), EM3, 1, 'Eli asks something. A question gets a question mark, even in a whisper.', { hint: 'Does it ask?' }),
    W('Where does the first sentence end? Who\'s right?', sh('the stairs creaked something was coming'), ['Chaim', 'After creaked. That is one whole thought.'], ['Avi', 'After something. That is where it stops.'], 0, '<b>The stairs creaked.</b> is one whole thought. <b>Something was coming.</b> is the next.', { c: ['Dovid', 'After coming. It is all one sentence.'], hint: 'Say it. Where does one thought stop?', pay: 'Chaim is right!' }),
    T('the hall was dark a big shape came up the stairs', ['dark', 'stairs'], LW, 'Two whole thoughts: <b>The hall was dark. A big shape came up the stairs.</b>', { hint: 'Where does the first thought stop?' }),
    B('Is the shape coming up?', 'Eli asks. Build it.', 'It asks: <b>Is the shape coming up?</b>', ['.', '!'], { show: ctx('Eli asks softly:', 'is the shape coming up'), hint: 'Does it ask?' })
  ],
  levels: ['Level 1: which end mark?', 'Level 2: the end and the kind', 'Level 3: build it right'],
  L1: [
    P(WM, ctxg('Shmuli whispers:', 'Who is on the stairs'), EM3, 1, 'It asks who. A question mark, even in a whisper.'),
    P(WM, ctxg('Eli says in fear:', 'Hide behind the chair'), EM3, 2, 'Eli says it in fear. A strong command: an exclamation mark.'),
    P(WM, ctxg('Abba says calmly:', 'It is only a teddy bear'), EM3, 0, 'Abba says it calmly. It tells: a period.'),
    P(WM, ctxg('Eli laughs with joy:', 'What a funny hat Hop has'), EM3, 2, 'Eli laughs with joy. Strong feeling: an exclamation mark.'),
    P(WM, ctxg('Shmuli asks calmly:', 'Can we go back to bed'), EM3, 1, 'It asks. Calm or not, a question gets a question mark.'),
    W('Which end mark? Who\'s right?', ctx('Abba says softly:', 'Go back to bed'), ['Naftali', 'An exclamation mark. Every command gets one.'], ['Chaim', 'A period. Abba says it softly.'], 1, 'Abba says it softly. A calm command ends with a period.', { c: ['Avi', 'A question mark. Abba wants to know.'] })
  ],
  L2: [
    T('it was Abba he held a giant teddy bear', ['Abba', 'bear'], LW, 'Two whole thoughts: <b>It was Abba. He held a giant teddy bear.</b>'),
    P(KH, sh('how big that bear is'), ['a question', 'a command', 'an exclamation'], 2, 'It does not ask, and it tells no one to do anything. It shows surprise: an exclamation.'),
    P(WE, sh('Shmuli held up the pear his hand was shaking'), ['after hand', 'after pear', 'after Shmuli'], 1, '<b>Shmuli held up the pear.</b> is a whole thought. <b>His hand was shaking.</b> is the next.'),
    P(KH, sh('put the pear on the table'), ['a command', 'a question', 'a statement'], 0, 'It tells someone what to do: a command.'),
    P(KH, ctx('Abba says it calmly:', 'the bear is a gift for Eli'), ['a question', 'a statement', 'an exclamation'], 1, 'Abba says it calmly, and it tells something: a statement.'),
    P(KH, sh('who left the bear on the stairs'), ['a statement', 'a command', 'a question'], 2, 'It asks who did it: a question.')
  ],
  L3: [
    B('Who is on the stairs?', 'Eli whispers. Build it.', 'It asks: <b>Who is on the stairs?</b>', ['.', '!'], { show: ctx('Eli whispers:', 'who is on the stairs') }),
    B('Run back to bed!', 'Shmuli shouts in fear. Build it.', 'Shouted in fear: a strong command, <b>Run back to bed!</b>', ['.', '?'], { show: ctx('Shmuli shouts in fear:', 'run back to bed') }),
    B('It is only a teddy bear.', 'Abba says it calmly. Build it.', 'Said calmly, it tells: <b>It is only a teddy bear.</b>', ['!', '?'], { show: ctx('Abba says it calmly:', 'it is only a teddy bear') }),
    B('What a huge bear it is!', 'Eli gasps with joy. Build it.', 'Strong feeling: <b>What a huge bear it is!</b>', ['.', '?'], { show: ctx('Eli gasps with joy:', 'what a huge bear it is') }),
    B('Can I hug the bear?', 'Eli asks. Build it.', 'It asks: <b>Can I hug the bear?</b>', ['.', '!'], { show: ctx('Eli asks:', 'can I hug the bear') }),
    B('Put the pear in its paws.', 'Abba says it softly. Build it.', 'Said softly: a calm command, <b>Put the pear in its paws.</b>', ['!', '?'], { show: ctx('Abba says it softly:', 'put the pear in its paws') })
  ],
  big: { label: 'Eli\'s note about the night', pic: '/pics/g2-bear-c2p1.webp', alt: 'On the dim stairs a big furry brown shape climbs up by the star night-light while Shmuli and Eli stare from the doorway',
    lines: ['<b>Eli wrote about the night.</b> The end marks fell off!', 'Find where each sentence ends. Then fix each one.'],
    steps: [
      T('is something on the stairs hide behind me it is Abba with a teddy bear what a funny night it was', ['stairs', 'me', 'bear', 'was'], 'Tap the last word of each sentence.', 'Four whole thoughts end at <b>stairs, me, bear</b> and <b>was</b>.', { pay: 'All four!' }),
      B('Is something on the stairs?', 'Eli asks it. Build it.', 'It asks: <b>Is something on the stairs?</b>', ['.', '!'], { from: 'is something on the stairs', to: 'Is something on the stairs?', show: ctx('Eli whispers:', 'is something on the stairs') }),
      B('Hide behind me!', 'Shmuli says it in fear. Build it.', 'Said in fear: a strong command, <b>Hide behind me!</b>', ['.', '?'], { from: 'hide behind me', to: 'Hide behind me!', show: ctx('Shmuli says it fast, in fear:', 'hide behind me') }),
      B('It is Abba with a teddy bear.', 'Shmuli says it calmly. Build it.', 'Said calmly, it tells: <b>It is Abba with a teddy bear.</b>', ['!', '?'], { from: 'it is Abba with a teddy bear', to: 'It is Abba with a teddy bear.', show: ctx('Shmuli says it calmly:', 'it is Abba with a teddy bear') }),
      B('What a funny night it was!', 'Eli laughs. Build it.', 'Strong feeling: <b>What a funny night it was!</b>', ['.', '?'], { from: 'what a funny night it was', to: 'What a funny night it was!', show: ctx('Eli laughs with joy:', 'what a funny night it was') })
    ] },
  oops: { who: 'Chaim', say: 'Eli asked this. What went wrong?', wrote: 'Chaim wrote what Eli asked:<br><b>Is that a bear.</b>',
    opts: ['It asks, so it needs a question mark.', 'It needs an exclamation mark, because Eli is scared.', 'A sentence that asks ends with a period.'], right: 0,
    why: 'It asks something. A sentence that asks ends with a question mark: <b>Is that a bear?</b>', pay: 'Sharp eyes!',
    fix: B('Is that a bear?', 'Fix it. Build it.', 'It asks: <b>Is that a bear?</b>', ['.', '!']) },
  mixed: [
    P('Which is the plural of party?', '', ['partys', 'parties', 'partyes'], 1, 'T before y: change y to i, add es. <b>Parties</b>.'),
    P('Which noun is abstract?', sh('Shmuli felt fear on the stairs.'), ['Shmuli', 'stairs', 'fear'], 2, 'You cannot touch <b>fear</b>. It is a feeling.'),
    P('Which line is written right?', '', ['Eli and Shmuli live on oak street.', 'Eli and Shmuli live on Oak Street.', 'eli and Shmuli live on Oak Street.'], 1, 'Names and both words of a street\'s name: <b>Eli and Shmuli live on Oak Street.</b>'),
    P('What is the subject?', sh('The big brown bear climbed the stairs.'), ['climbed the stairs', 'the big brown bear', 'the stairs'], 1, 'The sentence is about <b>the big brown bear</b>.')
  ],
  check: [
    P(WM, ctxg('Shmuli asks softly:', 'Where is my pear'), EM3, 1, 'It asks where. A question mark.'),
    P(WM, ctxg('Eli says in fear:', 'Close the door'), EM3, 2, 'Said in fear: a strong command, an exclamation mark.'),
    P(WM, ctxg('Abba says calmly:', 'The bear is a gift'), EM3, 0, 'Abba says it calmly. It tells: a period.'),
    T('Abba laughed Hop sat on the bear', ['laughed', 'bear'], LW, 'Two whole thoughts: <b>Abba laughed. Hop sat on the bear.</b>'),
    P(KH, sh('what a soft bear this is'), ['a question', 'an exclamation', 'a command'], 1, 'It does not ask, and it tells no one to do anything. It shows strong feeling: an exclamation.'),
    B('Are you awake?', 'Eli whispers. Build it.', 'It asks: <b>Are you awake?</b>', ['.', '!'], { show: ctx('Eli whispers:', 'are you awake') }),
    W('Which end mark? Who\'s right?', ctx('Shmuli shouts in fear:', 'Get Abba'), ['Dovid', 'A period. It is a command.'], ['Avi', 'A question mark. He needs help.'], 2, 'Shmuli shouts it in fear. A strong command ends with an exclamation mark: <b>Get Abba!</b>', { c: ['Chaim', 'An exclamation mark. He shouts it in fear.'] }),
    P(WE, sh('Abba turned on the light Eli started to laugh'), ['after Eli', 'after the', 'after light'], 2, '<b>Abba turned on the light.</b> is a whole thought. <b>Eli started to laugh.</b> is the next.'),
    B('How big the bear is!', 'Shmuli is amazed. Build it.', 'Strong feeling: <b>How big the bear is!</b>', ['.', '?'], { show: ctx('Shmuli is amazed:', 'how big the bear is') }),
    P(KH, sh('give the bear a hug'), ['an exclamation', 'a command', 'a question'], 1, 'It tells someone what to do: a command.'),
    B('Go back to sleep.', 'Abba says it softly. Build it.', 'Said softly: a calm command, <b>Go back to sleep.</b>', ['!', '?'], { show: ctx('Abba says it softly:', 'go back to sleep') }),
    P(KH, sh('is the bear for me'), ['a command', 'a question', 'an exclamation'], 1, 'The word <b>is</b> comes first. It asks: a question.')
  ],
  done: { say: 'I can end every kind of sentence!', pic: '/pics/g2-bear-c3p4.webp', alt: 'Shmuli puts the pear in the giant teddy bear\'s paws, Eli hugs the bear, Abba smiles, and Hop snuggles on top',
    made: 'Eli\'s note about the night', home: 'Write one sentence of each kind. Put the right mark on each.' }
});
