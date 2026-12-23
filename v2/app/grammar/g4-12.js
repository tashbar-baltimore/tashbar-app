/* v2/app/grammar/g4-12.js: Grammar Level 4, Lesson 12: Action verbs (GRAM.L04.11). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - An action verb tells what someone or something does.
   - Some actions you can see (climbed, carried); some happen inside (thought, wondered, remembered, knew).
   - Some words are a thing in one sentence and an action in another (map, tape): decide in the sentence, never alone.
   - A strong verb shows how it was done (raced, not went fast).
   Left out on purpose: is, am, are, was, were (linking verbs, Lesson 16) and helping verbs (Lesson 14): no sentence he
   taps verbs in has one. A word alone on a sort card is always only a verb or only a noun (no map, tape, box, thought).
   Builds on: Level 4, Lesson 2: the predicate tells what the subject does.
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (the newspaper on microfilm, the archive). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var TAPV = 'Tap every action verb.';
var WAV = 'Which word is the action verb?';
var SEE = 'Sort: what kind of word?';
var B3 = ['Action you can see', 'Action inside', 'Not a verb'];
var STRONG = 'Build it with a stronger verb.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-12', shufPicks: true, code: 'GRAM.L04.11',
  skill: 'I can find action verbs, even ones you cannot see.',
  builds: 'Level 4, Lesson 2: subjects and predicates',
  game: { game: 'switch-yard', skill: 'GRAM.L04.11' },
  alt: { 'Yehuda wondered about the star.': ['Yehuda thought about the star.'] },
  photos: [['/pics/core-c45-b4-ch3-microfilm.webp', 'The boys read a 1904 newspaper on microfilm'], ['/pics/core-c45-b4-ch4-archive.webp', 'The archivist opens a water-stained old book for the boys'], ['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives the box back to Yehuda']],
  hook: { label: 'What did they do?', title: 'Words that <em>do</em> things',
    pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'The boys read a 1904 newspaper on microfilm',
    pair: [{ text: 'The boys <b>turned</b> the knob.' }, { text: 'Yehuda <b>wondered</b> about the fire.' }], point: 'Both words tell what they do. Some actions happen inside.',
    lines: ['The boys <b>turned</b> the knob. They <b>read</b> the old news.', 'Yehuda <b>wondered</b> about the fire.', 'Today: find the words that tell what they <b>do</b>.'] },
  hookb: P('What did Yehuda do?', '<b>Yehuda wondered about the fire.</b>', ['Yehuda', 'wondered', 'fire'], 1, 'He did it in his mind: <b>wondered</b>. That is an action too.', { pay: 'Wondered!' }),
  warm: [
    P('Which part tells what he did?', '<b>Yehuda opened the box.</b>', ['Yehuda', 'opened the box', 'the box'], 1, 'The predicate tells what he did: <b>opened the box</b>.'),
    P('Which word fits?', '<b>The ___ notes were neat.</b> (one boy)', ['boys', 'boy\'s', 'boys\''], 1, 'One owner: <b>boy\'s</b>.')
  ],
  teach: [
    { label: 'you can see it', title: 'An <em>action verb</em> tells what someone does.', text: 'Yehuda climbed the stairs and opened the box.',
      steps: [['What did Yehuda do? He <b>climbed</b>.', [1], 'hD'], ['He also <b>opened</b> the box.', [5], 'hD'], ['You can see both actions.', []], ['A strong verb shows how: <b>raced</b> says more than went fast.', []]],
      end: 'An action verb tells what someone does.' },
    { label: 'inside actions', title: 'Some actions happen <em>inside</em>.', text: 'Zeidy remembered his house and smiled.',
      steps: [['<b>Remembered</b> happens in his mind.', [1], 'hD'], ['You cannot see it, but he did it.', [1], 'hA'], ['<b>Smiled</b> is an action you can see.', [5], 'hD']],
      end: 'Thinking words are verbs too: thought, wondered, knew.' },
    { label: 'Thing or action?', title: 'Same word, two jobs? Read the <em>sentence</em>.', text: 'We map the harbor on the old map.',
      steps: [['<b>We map</b>: it is what we do. A verb.', [1], 'hD'], ['<b>The old map</b>: a thing. A noun.', [7], 'hB'], ['Ask: is it doing, or is it a thing?', []]],
      end: 'Ask what the word does in the sentence.' }
  ],
  we: [
    T('Avrumi rolled the map and studied it.', ['rolled', 'studied'], TAPV, 'What did Avrumi do? He <b>rolled</b> and <b>studied</b>.', { hint: 'What did Avrumi do? Two things.' }),
    P(WAV, '<b>Nosson wondered about the newspaper.</b>', ['Nosson', 'wondered', 'newspaper'], 1, 'He did it in his mind: <b>wondered</b>.', { hint: 'What did Nosson do?' }),
    So(SEE, B3, [['climbed', 0], ['remembered', 1], ['attic', 2], ['knew', 1]], 'You can see: <b>climbed</b>. Inside: <b>remembered, knew</b>. A thing: <b>attic</b>.', { hint: 'Can you see it? Is it a thing?' }),
    W('Who is right?', '<b>We tape the key under the box.</b>', ['Binyamin', 'Tape is a verb here.'], ['Tzvi Hirsch', 'Tape is a thing here.'], 0, 'We <b>tape</b> it: it is what we do. A verb.', { c: ['Avrumi', 'Tape is a name here.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: find the action', 'Level 2: what kind of word?', 'Level 3: use a strong verb'],
  L1: [
    T('The boys raced up the stairs and knocked.', ['raced', 'knocked'], TAPV, 'The boys did two things: <b>raced</b> and <b>knocked</b>.'),
    T('Zeidy lifted the lid and smiled.', ['lifted', 'smiled'], TAPV, 'Zeidy did two things: <b>lifted</b> and <b>smiled</b>.'),
    T('Yehuda thought about the photo and sighed.', ['thought', 'sighed'], TAPV, 'Inside: <b>thought</b>. You can see: <b>sighed</b>.'),
    T('Dovid turned the knob and gasped.', ['turned', 'gasped'], TAPV, 'Dovid did two things: <b>turned</b> and <b>gasped</b>.'),
    T('Nosson remembered the date and wrote it down.', ['remembered', 'wrote'], TAPV, 'Inside: <b>remembered</b>. You can see: <b>wrote</b>.'),
    T('The archivist opened the old book and pointed.', ['opened', 'pointed'], TAPV, 'The archivist did two things: <b>opened</b> and <b>pointed</b>.')
  ],
  L2: [
    P(WAV, '<b>Binyamin guessed the answer.</b>', ['Binyamin', 'guessed', 'answer'], 1, 'He did it in his mind: <b>guessed</b>.'),
    So(SEE, B3, [['jumped', 0], ['wondered', 1], ['newspaper', 2], ['carried', 0]], 'You can see: <b>jumped, carried</b>. Inside: <b>wondered</b>. A thing: <b>newspaper</b>.'),
    P('Which sentence uses <b>map</b> as a verb?', '', ['We map the old streets.', 'The map tore at the fold.', 'Avrumi drew a new map.'], 0, '<b>We map</b> the streets: it is what we do.'),
    P('Which sentence uses <b>tape</b> as a verb?', '', ['The tape felt old.', 'We tape the key down.', 'Pass me the tape, please.'], 1, '<b>We tape</b> the key: it is what we do.'),
    So(SEE, B3, [['knew', 1], ['grabbed', 0], ['flashlight', 2], ['remembered', 1]], 'You can see: <b>grabbed</b>. Inside: <b>knew, remembered</b>. A thing: <b>flashlight</b>.'),
    P(WAV, '<b>Binyamin knew the street.</b>', ['knew', 'street', 'Binyamin'], 0, 'He knew it in his mind: <b>knew</b>.')
  ],
  L3: [
    B('Yehuda raced up the stairs.', STRONG, '<b>Raced</b> shows he went fast.', ['went', 'slept'], { show: S('Yehuda went up the stairs fast.') }),
    B('Zeidy whispered the old song.', STRONG, '<b>Whispered</b> shows he said it softly.', ['said', 'ate'], { show: S('Zeidy said the old song very softly.') }),
    B('The boys stared at the photo.', STRONG, '<b>Stared</b> shows they looked for a long time.', ['looked', 'ran'], { show: S('The boys looked at the photo for a long time.') }),
    B('Dovid grabbed the flashlight.', STRONG, '<b>Grabbed</b> shows he took it fast.', ['took', 'dropped'], { show: S('Dovid took the flashlight fast.') }),
    B('The wind slammed the attic door.', STRONG, '<b>Slammed</b> shows it shut hard.', ['shut', 'opened'], { show: S('The wind shut the attic door hard.') }),
    B('Nosson crept down the dark hall.', STRONG, '<b>Crept</b> shows he walked very quietly.', ['walked', 'jumped'], { show: S('Nosson walked down the dark hall very quietly.') })
  ],
  big: { label: 'Make the notes strong', pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained old book for the boys',
    lines: ['<b>Avrumi\'s notes from the archive:</b>', 'We went into a cold room. The archivist took out a wet old book. We looked at every page. Yehuda thought about the star.'],
    steps: [
      T('We went into a cold room. The archivist took out a wet old book. We looked at every page. Yehuda thought about the star.', ['went', 'took', 'looked', 'thought'], 'Tap the 4 action verbs.', 'Actions: <b>went, took, looked, thought</b>. <b>Thought</b> happens inside.', { pay: 'All four!' }),
      B('We hurried into a cold room.', 'Make it stronger. Change went.', '<b>Hurried</b> shows how they went.', ['went', 'slept'], { from: 'We went into a cold room.', to: 'We hurried into a cold room.' }),
      B('The archivist lifted out a wet old book.', 'Make it stronger. Change took.', '<b>Lifted</b> shows he took it with care.', ['took', 'kicked'], { from: 'The archivist took out a wet old book.', to: 'The archivist lifted out a wet old book.' }),
      B('We studied every page.', 'Make it stronger. Use one word for looked at.', '<b>Studied</b> shows they looked with care.', ['looked', 'at'], { from: 'We looked at every page.', to: 'We studied every page.' }),
      B('Yehuda wondered about the star.', 'Add a line with an inside action.', 'An inside action: <b>wondered</b> or <b>thought</b>.', ['thought', 'jumped'], { to: '*', show: S('(An inside action) Yehuda ___ about the star.') })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: 'Dovid wrote: <b>In "Yehuda held the photo," the verb is photo.</b>',
    opts: ['Photo is a thing. The verb is held.', 'Yehuda is the verb.', 'Nothing is wrong with it.'], right: 0,
    why: 'A photo is a thing. What did Yehuda do? He <b>held</b> it.', pay: 'Held!',
    fix: T('Yehuda held the photo and smiled.', ['held', 'smiled'], 'Tap every real action verb.', 'What did Yehuda do? He <b>held</b> it and <b>smiled</b>.') },
  mixed: [
    P('Which word fits?', '<b>Yehuda found two ___.</b>', ['key\'s', 'keys', 'keys\''], 1, 'The keys own nothing: <b>keys</b>.'),
    P('Which verb fits?', '<b>The family ___ at the table.</b>', ['sits', 'sit', 'sitting'], 0, 'A family is one group: <b>sits</b>.', { keep: true }),
    P('Which joining word fits?', '<b>The box was old, ___ the lock still worked.</b>', ['or', 'but', 'so'], 1, 'Old, yet it still worked: a surprise. Use <b>but</b>.')
  ],
  check: [
    T('Avrumi folded the map and smiled.', ['folded', 'smiled'], TAPV, 'Avrumi did two things: <b>folded</b> and <b>smiled</b>.'),
    P(WAV, '<b>Tzvi Hirsch remembered the date.</b>', ['remembered', 'date', 'Tzvi Hirsch'], 0, 'He did it in his mind: <b>remembered</b>.'),
    So(SEE, B3, [['carried', 0], ['wondered', 1], ['attic', 2], ['knew', 1]], 'You can see: <b>carried</b>. Inside: <b>wondered, knew</b>. A thing: <b>attic</b>.'),
    B('Dovid raced down the hall.', STRONG, '<b>Raced</b> shows he went fast.', ['went', 'sat'], { show: S('Dovid went down the hall fast.') }),
    W('Who is right?', '<b>Avrumi drew a map.</b>', ['Yehuda', 'Map is a verb here.'], ['Tzvi Hirsch', 'Map is a thing here.'], 1, '<b>A map</b> is a thing he drew. The verb is <b>drew</b>.', { c: ['Dovid', 'Map is a name here.'] }),
    P('Which sentence uses <b>box</b> as a verb?', '', ['The box felt very heavy.', 'We box them up.', 'Zeidy has a box in the attic.'], 1, '<b>We box</b> them up: it is what we do.'),
    T('The boys wondered and waited.', ['wondered', 'waited'], TAPV, 'Two actions: <b>wondered</b> (inside) and <b>waited</b>.'),
    P(WAV, '<b>Binyamin guessed the street.</b>', ['street', 'Binyamin', 'guessed'], 2, 'He did it in his mind: <b>guessed</b>.'),
    So(SEE, B3, [['jumped', 0], ['remembered', 1], ['newspaper', 2], ['grabbed', 0]], 'You can see: <b>jumped, grabbed</b>. Inside: <b>remembered</b>. A thing: <b>newspaper</b>.'),
    B('Zeidy whispered a story.', STRONG, '<b>Whispered</b> shows he said it softly.', ['said', 'ate'], { show: S('Zeidy said a story very softly.') }),
    W('Who is right?', '<b>We tape the lid shut.</b>', ['Dovid', 'Tape is a verb here.'], ['Binyamin', 'Tape is a thing here.'], 0, '<b>We tape</b> it: it is what we do.', { c: ['Yehuda', 'Tape is a name here.'] }),
    T('Yehuda knew the answer and grinned.', ['knew', 'grinned'], TAPV, 'Inside: <b>knew</b>. You can see: <b>grinned</b>.')
  ],
  done: { say: 'I can find action verbs!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives the box back to Yehuda',
    made: 'Avrumi\'s archive notes, made strong', home: 'Tell Abba three things you did today. Name each verb.' }
});
