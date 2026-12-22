/* v2/app/grammar/g5-64.js: Grammar Level 5, Lesson 64: Combine sentences (GRAM.L05.52). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-52 (adjectives) and g5-53 (order): two short sentences about one thing become one, by moving a describing word or a phrase in.
   The rules taught (each checked against words that could break them):
   - The second sentence only tells about a thing in the first. Move its describing word in, before the noun (The box was silver. It was small. -> The small box was silver.).
   - Or move its phrase in, right after the noun (The bell rang. It was in the tower. -> The bell in the tower rang.).
   - Two describing words keep their order: size, then color (small silver).
   Break cases kept out: who, which and that clauses (Level 6); joining with and or but (g5-9).
   Two-right test: every combine build lists the other good order in alt where one exists. tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Tzvi Hirsch in the check.
   Builds on: g5-52: adjectives; g5-53: adjective order. Engine: gr-unit.js.
   Story: Book B1, the lost esrog: Dovid makes the case notes shorter. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var CB = 'Make it one sentence. Build it.', TM = 'Tap the word to move in.', WO = 'Which one sentence is best?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-64', code: 'GRAM.L05.52', shufPicks: true,
  skill: 'I can combine two sentences into one.',
  builds: 'g5-53: adjective order',
  game: { game: 'switch-yard', skill: 'GRAM.L05.52' },
  alt: {
    'The bag on the stairs was tiny.': ['On the stairs the bag was tiny.', 'The tiny bag was on the stairs.', 'The bag was tiny on the stairs.'],
    'The leaves on the stairs were wet.': ['On the stairs the leaves were wet.', 'The wet leaves were on the stairs.', 'The leaves were wet on the stairs.'],
    'The paper behind the radiator was yellow.': ['Behind the radiator the paper was yellow.', 'The yellow paper was behind the radiator.', 'The paper was yellow behind the radiator.'],
    'The box on the desk was empty.': ['On the desk the box was empty.', 'The empty box was on the desk.', 'The box was empty on the desk.'],
    'The notebook under the desk was hidden.': ['The hidden notebook was under the desk.', 'The notebook was hidden under the desk.', 'Under the desk the notebook was hidden.'],
    'The light in the hall was on.': ['The light was on in the hall.', 'In the hall the light was on.'],
    'The tiny bag was plastic.': ['The plastic bag was tiny.'],
    'The plastic bag was tiny.': ['The tiny bag was plastic.'],
    'The silver box was empty.': ['The empty box was silver.'],
    'The tiny leaf was brown.': ['The brown leaf was tiny.']
  },
  photos: [['/pics/core-c45-b1-ch1-empty.webp', 'After recess, the silver box is open and empty'], ['/pics/core-c45-b1-ch2-list.webp', 'Boys whisper over a hidden notebook during reading']],
  hook: { label: 'One, not two', title: 'Which one reads better?',
    pic: '/pics/core-c45-b1-ch1-empty.webp', alt: 'After recess, the silver box is open and empty',
    pair: [{ text: 'The box was empty. It was silver.' }, { text: 'The <b>silver</b> box was empty.' }], point: 'silver moved in. Two sentences became one.',
    lines: ['The box was empty. It was silver.', 'The silver box was empty.'] },
  hookb: P(WO, S('The bag was tiny. It was plastic.'), ['The plastic bag was tiny.', 'The bag was tiny it was plastic.', 'The bag plastic was tiny.'], 0, 'plastic moves in before bag: <b>The plastic bag was tiny.</b>', { pay: 'Yes!' }),
  warm: [
    P('Which order is right?', '', ['a small silver box', 'a silver small box', 'small a silver box'], 0, 'Size, then color: <b>small silver</b>.'),
    P('Which words are the prepositional phrase?', S('The leaf was on the stairs.'), ['on the stairs', 'the leaf was', 'was on'], 0, '<b>on</b> starts it. <b>stairs</b> ends it.')
  ],
  teach: [
    { label: 'a word', title: 'Move a describing word', text: 'The box was empty. It was silver.',
      steps: [['The second one tells about the box: <b>silver</b>.', [7], 'hA'],
        ['Move silver in, before box: The <b>silver</b> box was empty.', [1], 'hB']],
      end: 'A describing word goes before the noun.' },
    { label: 'a phrase', title: 'Move a phrase', text: 'The bell rang. It was in the tower.',
      steps: [['The second one tells where the bell was: <b>in the tower</b>.', [6, 7, 8], 'hA'],
        ['Move it in, after bell: The bell <b>in the tower</b> rang.', [1], 'hB']],
      end: 'A phrase goes right after the noun.' }
  ],
  we: [
    T('The esrog was gone. It was yellow.', ['yellow'], TM, '<b>yellow</b> tells about the esrog: The yellow esrog was gone.', { hint: 'Which word tells about the esrog?' }),
    B('The yellow esrog was gone.', CB, 'yellow moves in before esrog.', ['it', 'was'], { show: S('The esrog was gone. It was yellow.'), hint: 'yellow goes before esrog.' }),
    W('Who is right?', S('The leaves were wet. They were on the stairs.'), ['Yehuda', '<b>The leaves on the stairs were wet.</b><br>The phrase goes after leaves.'], ['Binyamin', '<b>The leaves were wet they were on the stairs.</b><br>Just take out the period.'], 0, 'The phrase moves in after leaves.', { c: ['Tzvi Hirsch', '<b>The wet leaves stairs.</b><br>Keep only the big words.'], hint: 'Where does a phrase go?', pay: 'Yehuda got it!' }),
    B('The leaves on the stairs were wet.', CB, 'The phrase moves in after leaves.', ['they', 'are'], { show: S('The leaves were wet. They were on the stairs.') })
  ],
  levels: ['Level 1: move a word', 'Level 2: move a phrase', 'Level 3: both'],
  L1: [
    B('The tiny bag was plastic.', CB, 'tiny moves in before bag.', ['it', 'is'], { show: S('The bag was plastic. It was tiny.') }),
    T('Rabbi Feldman held the box. It was old.', ['old'], TM, '<b>old</b> tells about the box: Rabbi Feldman held the old box.'),
    P(WO, S('The paper was folded. It was yellow.'), ['The yellow paper was folded.', 'The paper yellow was folded.', 'The paper was folded yellow it was.'], 0, 'yellow moves in before paper.'),
    B('Dovid found a small silver key.', CB, 'Two words move in: size, then color.', ['it', 'was'], { show: S('Dovid found a key. It was small. It was silver.') })
  ],
  L2: [
    B('The bag on the stairs was tiny.', CB, 'The phrase moves in after bag.', ['it', 'were'], { show: S('The bag was tiny. It was on the stairs.') }),
    T('The paper was yellow. It was behind the radiator.', ['behind', 'the', 'radiator'], 'Tap the phrase to move in.', '<b>behind the radiator</b> tells where the paper was.'),
    P(WO, S('The box was empty. It was on the desk.'), ['The box on the desk was empty.', 'The box was empty on it the desk.', 'The desk box was empty on.'], 0, 'The phrase moves in after box.'),
    B('The paper behind the radiator was yellow.', CB, 'The phrase moves in after paper.', ['it', 'is'], { show: S('The paper was yellow. It was behind the radiator.') })
  ],
  L3: [
    So('A word or a phrase moves in?', ['a word', 'a phrase'], [['The box was empty. It was silver.', 0], ['The bell rang. It was in the tower.', 1], ['The bag was tiny. It was plastic.', 0], ['The leaf was wet. It was on the stairs.', 1]], 'One word goes before the noun. A phrase goes after it.'),
    W('Who is right?', S('The boys whispered. They were in the back row.'), ['Yehuda', '<b>The boys in the back row whispered.</b><br>The phrase goes after boys.'], ['Tzvi Hirsch', '<b>In the boys back row whispered.</b><br>The phrase goes first.'], 0, 'The phrase moves in after boys.', { c: ['Binyamin', '<b>The back row boys they whispered.</b><br>Keep they.'] }),
    B('The box on the desk was empty.', CB, 'The phrase moves in after box.', ['it', 'were'], { show: S('The box was empty. It was on the desk.') }),
    P(WO, S('The lamp was bright. It was on the desk.'), ['The lamp on the desk was bright.', 'On the lamp desk was bright.', 'The lamp was bright it was on the desk.'], 0, 'The phrase moves in after lamp.')
  ],
  big: { label: 'Make the notes shorter', pic: '/pics/core-c45-b1-ch2-list.webp', alt: 'Boys whisper over a hidden notebook during reading',
    lines: ['<b>Dovid\'s case notes, first try:</b>', 'The box was empty. It was silver. The leaves were wet. They were on the stairs. The bag was tiny. It was plastic.'],
    steps: [
      B('The silver box was empty.', CB, 'silver moves in before box.', ['it', 'is'], { from: 'The box was empty. It was silver.', to: '*', pay: 'Shorter!' }),
      B('The leaves on the stairs were wet.', CB, 'The phrase moves in after leaves.', ['they', 'was'], { from: 'The leaves were wet. They were on the stairs.', to: '*' }),
      B('The plastic bag was tiny.', CB, 'plastic moves in before bag.', ['it', 'were'], { from: 'The bag was tiny. It was plastic.', to: '*' }),
      W('Who is right?', S('The custodian came. He was from the third floor.'), ['Binyamin', '<b>The custodian from the third floor came.</b><br>The phrase goes after custodian.'], ['Yehuda', '<b>The custodian came he was from the third floor.</b><br>Take out the period.'], 0, 'The phrase moves in after custodian.', { c: ['Tzvi Hirsch', '<b>From the custodian third floor came.</b><br>The phrase goes first.'] })
    ] },
  oops: { who: 'Nosson', say: 'Nosson wrote this. What went wrong?', wrote: 'Nosson wrote: <b>The box was empty it was silver.</b>',
    opts: ['Move silver in: The silver box was empty.', 'It needs a capital on box.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'Taking out a period is not combining. <b>The silver box was empty.</b>', pay: 'You got it!',
    fix: B('The silver box was empty.', CB, 'silver moves in before box.', ['it', 'is'], { show: S('The box was empty. It was silver.') }) },
  mixed: [
    P('Which word fits?', S('We didn\'t see ___. (one no-word only)'), ['anything', 'nothing', 'nobody'], 0, 'didn\'t is the no-word. Then <b>anything</b>.'),
    P('Which short form is right?', S('The box ___ locked. (was not)'), ['wasn\'t', 'was\'nt', 'wasnt'], 0, 'was not: <b>wasn\'t</b>.'),
    P('Which words fit?', S('Dovid looked ___ than Nosson. (carefully)'), ['more carefully', 'carefullier', 'most carefully'], 0, 'Two. -ly: <b>more carefully</b>.'),
    P('Which word is an adjective?', S('Avrumi made a neat drawing.'), ['neat', 'made', 'drawing'], 0, '<b>neat</b> tells what kind of drawing.')
  ],
  check: [
    B('The tiny leaf was brown.', CB, 'tiny moves in before leaf.', ['it', 'is'], { show: S('The leaf was brown. It was tiny.') }),
    T('Mr. Gomez found us. We were on the third floor.', ['on', 'the', 'third', 'floor'], 'Tap the phrase to move in.', '<b>on the third floor</b> tells where we were.'),
    P(WO, S('The esrog was fresh. It was yellow.'), ['The yellow esrog was fresh.', 'The esrog yellow was fresh.', 'The esrog was fresh yellow.'], 0, 'yellow moves in before esrog.'),
    W('Who is right?', S('The notebook was hidden. It was under the desk.'), ['Tzvi Hirsch', '<b>The notebook under the desk was hidden.</b><br>The phrase goes after notebook.'], ['Binyamin', '<b>Under the notebook desk was hidden.</b><br>The phrase goes first.'], 0, 'The phrase moves in after notebook.', { c: ['Yehuda', '<b>The notebook was hidden it was under the desk.</b><br>Take out the period.'] }),
    B('The notebook under the desk was hidden.', CB, 'The phrase moves in after notebook.', ['it', 'were'], { show: S('The notebook was hidden. It was under the desk.') }),
    So('A word or a phrase moves in?', ['a word', 'a phrase'], [['The key was small. It was gold.', 0], ['The note was short. It was from the Rav.', 1], ['The light was on. It was in the hall.', 1], ['The esrog was safe. It was fresh.', 0]], 'One word goes before the noun. A phrase goes after it.'),
    B('Rabbi Feldman held the old box.', CB, 'old moves in before box.', ['it', 'was'], { show: S('Rabbi Feldman held the box. It was old.') }),
    T('The ruler was long. It was taped.', ['taped'], TM, '<b>taped</b> tells about the ruler: The taped ruler was long.'),
    P(WO, S('The note was short. It was from the Rav.'), ['The note from the Rav was short.', 'From the note Rav was short.', 'The note was short it was from the Rav.'], 0, 'The phrase moves in after note.'),
    B('Dovid found a small gold key.', CB, 'Two words move in: size, then color.', ['it', 'was'], { show: S('Dovid found a key. It was small. It was gold.') }),
    B('The light in the hall was on.', CB, 'The phrase moves in after light.', ['it', 'were'], { show: S('The light was on. It was in the hall.') }),
    P(WO, S('The boys were quiet. They were in the office.'), ['The boys in the office were quiet.', 'In the boys office were quiet.', 'The boys were quiet they were in the office.'], 0, 'The phrase moves in after boys.')
  ],
  done: { say: 'I can combine two sentences into one!', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the six boys lean in, delighted',
    made: 'The shorter case notes', home: 'Say two things about your coat. Then say them in one sentence.' }
});
