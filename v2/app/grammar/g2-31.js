/* v2/app/grammar/g2-31.js: Grammar Level 2, Lesson 31: Join two sentences with and, but (GRAM.L02.30).
   SOURCE: skill and order from her grammar books (Grade 2 map row 30). Our own sentences (her rule).
   The rule taught: two whole sentences can be one. Put a comma, then and or but. And adds more. But shows something different.
   Checked against breaking words: the comma before and is often left out in short ones (I ran and he hid), so it is shown in every
   model and never asked about; two names with one action (Eli and Shmuli ran) and one name with two actions (Eli ran and hid) are
   one sentence, not two: they are the decoys in 'Which one joins two sentences?'; or and so join too, but are never a card or a choice.
   Two-right test: almost every but-blank also takes and ('The plum was on it, and now it is gone' is good English), so there is
   NO and/but blank. He shows what but means by picking the ending that fits after it ('The snowman had a hat, but ___': it had no
   nose / it had a hat / it had a hat too), and what and means the same way; builds that need but or and say which one
   ('Join them with but.'), and their decoys can never fit (noses, balls, coat). A comma alone between two sentences is wrong.
   Builds on: Lesson 6, joined subjects and predicates (one sentence); today two whole sentences. Engine: gr-unit.js. Story: the snowman (g1-snow). Eli writes the note. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var JW = 'Tap every word that joins two sentences.';
var END = 'Which ending fits?';
var WR = 'Which one is right?';
var TWO = 'Which one joins two sentences?';
GRU({
  id: 'gr-g2-31', code: 'GRAM.L02.30',
  skill: 'I can join sentences with and or but.',
  builds: 'Lesson 6: joining two names or two actions with and',
  alt: { 'Eli made a ball, and Shmuli made a hat.': ['Shmuli made a hat, and Eli made a ball.'],
    'Shmuli made a ball, and Eli made a hat.': ['Eli made a hat, and Shmuli made a ball.'] },
  photos: [['/pics/g1-snow-p3.webp', 'Shmuli and Eli set a black hat on a snowman'], ['/pics/g1-snow-p5.webp', 'Shmuli presses a plum onto the snowman as a nose'], ['/pics/g1-snow-p8.webp', 'Hop sits on the snowman\'s face like a nose']],
  hook: { label: 'The snowman', title: 'Two sentences, or <em>one</em>?',
    pic: '/pics/g1-snow-p4.webp', alt: 'Shmuli, hand on chin, looks puzzled beside a snowman with eyes but no nose while Eli points at its face',
    pair: [{ text: 'The snowman had eyes. It had no nose.' }, { text: 'The snowman had eyes, <b>but</b> it had no nose.' }], point: '<b>But</b> joins the two into one.',
    lines: ['<b>The snowman had eyes. It had no nose.</b>', '<b>The snowman had eyes, but it had no nose.</b>', 'Today: join two sentences.'] },
  hookb: P('Which word joins them?', S('The snowman had eyes, ___ it had no nose.'), ['had', 'but', 'the'], 1, 'The word that joins them: <b>but</b>.', { pay: 'But joins them!' }),
  warm: [
    P('Join them. Which one is right?', S('Eli jumped. Shmuli jumped.'), ['Eli jumped and Shmuli.', 'Eli and Shmuli jumped.', 'Eli, Shmuli jumped.'], 1, 'Same action: say it once. <b>Eli and Shmuli jumped.</b>'),
    P('Join them. Which one is right?', S('Hop ran. Hop hid.'), ['Hop ran and hid.', 'Hop ran and Hop.', 'Hop and hid ran.'], 0, 'Same name: say it once. <b>Hop ran and hid.</b>')
  ],
  teach: [
    { label: 'two sentences', title: 'Here are <em>two</em> sentences.', text: 'Eli made a ball. Shmuli made a hat.',
      steps: [['One: <b>Eli made a ball.</b>', [0, 1, 2, 3], 'hA'], ['Two: <b>Shmuli made a hat.</b>', [5, 6, 7, 8], 'hB']],
      end: 'Each one is a whole sentence. A piece like <b>And the snow.</b> is not.' },
    { label: 'and', title: 'Join them with a comma and <em>and</em>.', text: 'Eli made a ball, and Shmuli made a hat.',
      steps: [['A comma ends the first part.', [4], 'hD'], ['Then <b>and</b> joins the next part.', [5], 'hA']],
      end: '<b>And</b> adds more.' },
    { label: 'but', title: '<em>But</em> shows something different.', text: 'The snowman had eyes, but it had no nose.',
      steps: [['It had eyes.', [2, 3], 'hA'], ['<b>But</b> it had no nose! That is different.', [5, 6, 7, 8, 9], 'hB']],
      end: 'A comma, then <b>but</b>.' },
    { label: 'one sentence', title: 'Two names, one action: <em>one</em> sentence.', text: 'Eli and Shmuli made a snowman.',
      steps: [['Two names: <b>Eli and Shmuli</b>.', [0, 1, 2], 'hA'], ['One action: <b>made a snowman</b>.', [3, 4, 5], 'hB']],
      end: 'Lesson 6: two names, one sentence. Today: two whole sentences.' }
  ],
  we: [
    T('Eli made a ball, and Shmuli made a hat. Hop hid, but Eli found the bunny.', ['and', 'but'], JW, '<b>And</b> joins the first two. <b>But</b> joins the next two.', { hint: 'Look right after each comma.' }),
    P(END, S('The snowman had a hat, but ___'), ['it had a hat.', 'it had no nose.', 'it had a hat too.'], 1, 'But shows something different: <b>it had no nose.</b>', { hint: 'But: something different.' }),
    B('Eli made a ball, and Shmuli made a hat.', 'Join them with and.', 'A comma, then <b>and</b>.', ['balls'], { show: S('Eli made a ball. Shmuli made a hat.'), hint: 'Put the comma before and.' }),
    W('Who\'s right?', 'Which one joins two sentences?', ['Avi', 'Eli and Shmuli ran. It has and.'], ['Dovid', 'Eli ran, and Shmuli hid. Two whole parts.'], 1, '<b>Eli ran</b> and <b>Shmuli hid</b> are two sentences. The others have one action or one name.', { c: ['Chaim', 'Eli ran and hid. Two actions.'], hint: 'Find two whole sentences.', pay: 'Dovid got it!' })
  ],
  levels: ['Level 1: find the joining word', 'Level 2: pick the right one', 'Level 3: build it'],
  L1: [
    F('Tap every word that can join two sentences.', ['and', 'cold', 'but', 'hat', 'ran', 'nose'], ['and', 'but'], '<b>And, but</b> can join two sentences.'),
    T('Shmuli was cold, but he stayed out. Eli was cold, and he went in.', ['but', 'and'], JW, '<b>But</b> joins the first two. <b>And</b> joins the next two.'),
    P(TWO, '', ['Eli and Shmuli jumped in the snow.', 'Eli jumped, and Shmuli fell.', 'Eli jumped and fell down.'], 1, 'Two whole sentences: <b>Eli jumped</b>, <b>Shmuli fell</b>.'),
    So('Sort.', ['two sentences joined', 'one sentence', 'not a sentence'], [['Eli ran, and Shmuli hid.', 0], ['Eli and Shmuli hid.', 1], ['And the snow.', 2], ['Hop hid, but Eli looked.', 0], ['Eli ran and hid.', 1], ['But no nose.', 2]], 'Two joined: each part is a whole sentence.'),
    P(END, S('Shmuli made a ball, and ___'), ['he did not make a ball.', 'Eli made one too.', 'but Eli did.'], 1, 'And adds more: <b>Eli made one too.</b>'),
    T('The plum was on the snowman, but it was gone at night. Eli looked, and Shmuli looked.', ['but', 'and'], JW, '<b>But</b> joins the first two. <b>And</b> joins the next two.')
  ],
  L2: [
    P(END, S('Hop is little, but ___'), ['Hop is little too.', 'Hop is small.', 'Hop can jump high.'], 2, 'Something different: <b>Hop can jump high.</b>'),
    W('Who\'s right?', 'Which one is right?', ['Chaim', 'Eli looked, the nose was gone. A comma joins them.'], ['Naftali', 'Eli looked but, the nose was gone. The comma goes after but.'], 2, 'A comma, then but: <b>Eli looked, but the nose was gone.</b>', { c: ['Avi', 'Eli looked, but the nose was gone. A comma, then but.'] }),
    P(WR, '', ['The snow was deep, and the boys jumped in.', 'The snow was deep the boys jumped in.', 'The snow was deep, the boys jumped in.'], 0, 'A comma alone cannot join them: <b>, and</b>.'),
    P(TWO, '', ['Abba and Eli went in the house.', 'Abba went in, and Eli came out.', 'Abba went in and sat down.'], 1, 'Two whole sentences: <b>Abba went in</b>, <b>Eli came out</b>.'),
    P(END, S('The boys made a nose, but ___'), ['Hop ate it.', 'it was a nose.', 'they made a nose.'], 0, 'Something different happened: <b>Hop ate it.</b>'),
    T('Eli ran in, and Abba gave him a coat. Shmuli was cold, but he did not go in.', ['and', 'but'], JW, '<b>And</b> joins the first two. <b>But</b> joins the next two.')
  ],
  L3: [
    B('Shmuli made a ball, and Eli made a hat.', 'Join them with and.', 'A comma, then <b>and</b>.', ['balls'], { show: S('Shmuli made a ball. Eli made a hat.') }),
    B('The snowman had eyes, but it had no nose.', 'Join them with but.', 'A comma, then <b>but</b>.', ['noses'], { show: S('The snowman had eyes. It had no nose.') }),
    B('Abba gave us coats, and we went in.', 'Join them with and.', 'A comma, then <b>and</b>.', ['coat'], { show: S('Abba gave us coats. We went in.') }),
    B('Hop is little, but Hop can jump high.', 'Join them with but.', 'A comma, then <b>but</b>.', ['littles'], { show: S('Hop is little. Hop can jump high.') }),
    GR.spell('but', 'Spell the joining word.', 'Hop is little, ___ Hop can jump high.', 'Something different: <b>but</b>.', { tiles: ['b', 'u', 't', 'a', 'o'], boxes: 5 }),
    GR.spell('and', 'Spell the joining word.', 'Eli made a ball, ___ Shmuli made a hat.', 'It adds more: <b>and</b>.', { tiles: ['a', 'n', 'd', 'e', 'u'], boxes: 5 })
  ],
  big: { label: 'Join Eli\'s snow note', pic: '/pics/g1-snow-p7.webp', alt: 'Shmuli and Eli in coats stare in shock at the snowman, whose nose is gone, with paw prints all around',
    lines: ['<b>Eli\'s snow note</b> has short lines.', 'We made a snowman. It had no nose. Shmuli gave it a plum. Hop ate the plum. Abba gave us coats. We went in.', 'Join each two into one.'],
    steps: [
      B('We made a snowman, but it had no nose.', 'Join them with but.', 'A comma, then <b>but</b>.', ['noses'], { from: 'We made a snowman. It had no nose.', to: 'We made a snowman, but it had no nose.', pay: 'Joined!' }),
      B('Shmuli gave it a plum, but Hop ate the plum.', 'Join them with but.', 'A comma, then <b>but</b>.', ['plums'], { from: 'Shmuli gave it a plum. Hop ate the plum.', to: 'Shmuli gave it a plum, but Hop ate the plum.' }),
      B('Abba gave us coats, and we went in.', 'Join them with and.', 'A comma, then <b>and</b>.', ['coat'], { from: 'Abba gave us coats. We went in.', to: 'Abba gave us coats, and we went in.' }),
      P('Add a last line. Which one is right?', '', ['Eli and Shmuli laughed, and Hop sat on the snowman.', 'Eli and Shmuli laughed Hop sat on the snowman.', 'Eli and Shmuli laughed, Hop sat on the snowman.'], 0, 'A comma, then <b>and</b>.', { to: 'Eli and Shmuli laughed, and Hop sat on the snowman.' }),
      P('One more line. Which ending fits?', S('The snowman lost the plum nose, but ___'), ['it lost the plum.', 'Hop sat there like a nose.', 'it had no plum too.'], 1, 'Something different: <b>Hop sat there like a nose.</b>', { to: 'The snowman lost the plum nose, but Hop sat there like a nose.' })
    ] },
  oops: { who: 'Shmuli', say: 'Shmuli wrote this. What went wrong?', wrote: 'Shmuli wrote: <b>The snow was cold, we stayed out.</b>',
    opts: ['Snow needs a capital: Snow.', 'A comma alone cannot join two sentences.', 'Take out the comma. Then it is right.'], right: 1,
    why: 'Add <b>but</b>: The snow was cold, but we stayed out.', pay: 'Yes, add but!',
    fix: P('Fix it. Which one is right?', '', ['The snow was cold but, we stayed out.', 'The snow was cold, but we stayed out.', 'The snow, was cold but we stayed out.'], 1, '<b>The snow was cold, but we stayed out.</b>') },
  mixed: [
    P('Which word fits?', S('Hop sat ___ the snowman. (Hop was on top of it.)'), ['under', 'on', 'by'], 1, 'On top: <b>on</b>.'),
    P('Which word tells how?', S('Eli walked slowly.'), ['Eli', 'walked', 'slowly'], 2, 'How did he walk? <b>Slowly</b>.'),
    P(TWO, '', ['Shmuli ran out, and Eli ran in.', 'Shmuli and Eli ran out to the snow.', 'Shmuli ran out and fell.'], 0, 'Two whole sentences: <b>Shmuli ran out</b>, <b>Eli ran in</b>.'),
    P('Which word fits?', S('The snowman is ___ than Hop.'), ['tall', 'taller', 'tallest'], 1, 'Than: two. <b>Taller</b>.'),
    P('Which one is right?', '', ['Eli ate a plum.', 'Eli ate an plum.', 'Eli ate a plums.'], 0, 'Plum starts with p: <b>a plum</b>.')
  ],
  check: [
    F('Tap every word that can join two sentences.', ['snow', 'but', 'hat', 'and', 'cold', 'ran'], ['but', 'and'], '<b>But, and</b> can join two sentences.'),
    T('Hop hid, and Eli looked. The snow was deep, but Shmuli ran.', ['and', 'but'], JW, '<b>And</b> joins the first two. <b>But</b> joins the next two.'),
    P(END, S('The plum was on the snowman, but ___'), ['it was on the snowman.', 'it was a plum.', 'Hop ate it.'], 2, 'Something different: <b>Hop ate it.</b>'),
    B('Eli made a ball, and Shmuli made a hat.', 'Join them with and.', 'A comma, then <b>and</b>.', ['balls'], { show: S('Eli made a ball. Shmuli made a hat.') }),
    P(TWO, '', ['Eli sat, and Abba stood.', 'Eli and Abba sat by the door.', 'Eli sat and ate.'], 0, 'Two whole sentences: <b>Eli sat</b>, <b>Abba stood</b>.'),
    W('Who\'s right?', 'Which one is right?', ['Naftali', 'It was cold, but we had coats. A comma, then but.'], ['Avi', 'It was cold but, we had coats. The comma goes after but.'], 0, 'A comma, then but: <b>It was cold, but we had coats.</b>', { c: ['Dovid', 'It was cold, we had coats. A comma is enough.'] }),
    So('Sort.', ['two sentences joined', 'one sentence', 'not a sentence'], [['Abba came, and we went in.', 0], ['Abba and Eli came.', 1], ['But the hat.', 2]], 'Two joined: each part is a whole sentence.'),
    P(END, S('Eli made a hat, and ___'), ['Shmuli made a scarf.', 'he did not make a hat.', 'but no scarf.'], 0, 'And adds more: <b>Shmuli made a scarf.</b>'),
    B('The snowman had eyes, but it had no nose.', 'Join them with but.', 'A comma, then <b>but</b>.', ['noses'], { show: S('The snowman had eyes. It had no nose.') }),
    P(WR, '', ['Hop ran, Eli ran.', 'Hop ran, and Eli ran.', 'Hop ran and, Eli ran.'], 1, 'A comma, then and: <b>Hop ran, and Eli ran.</b>'),
    P(END, S('The boys were cold, but ___'), ['they were cold.', 'they were cold too.', 'they stayed out.'], 2, 'Something different: <b>they stayed out.</b>'),
    GR.spell('but', 'Spell the joining word.', 'It was cold, ___ we stayed out.', 'Something different: <b>but</b>.', { tiles: ['b', 'u', 't', 'a', 'e'], boxes: 5 })
  ],
  done: { say: 'I can join sentences with and or but!', pic: '/pics/g1-snow-p8.webp', alt: 'Hop the bunny sits on the snowman\'s face like a nose while Shmuli and Eli laugh and point',
    made: 'Eli\'s snow note you joined', home: 'Say two things about your day. Join them with and or but.' }
});
