/* v2/app/grammar/g6-24.js: Grammar Level 6, Lesson 24: Prepositions and prepositional phrases (GRAM.L06.24). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order; her Gr 3-4 packet ends with prepositional phrases). Our own
   sentences (her rule); her Canva note: the sentences carry the season and the parsha (Mikeitz, Vayigash: the cup in Binyamin's
   sack, the brothers go down to Egypt). Story: The Winter Newsletter (the parsha corner).
   The rules taught, each checked against words that could break it:
   - A preposition links its object (a noun or pronoun) to another word: in, on, into, to, from, with, for, of, at, by, under,
     over, behind, across, during, through, until, near, before.
   - A prepositional phrase runs from the preposition to its object (into the deep pit).
   - No object, no phrase: up, down, out with nothing after them are adverbs (Yosef looked up); before/after with a subject and a
     verb after them join two ideas (after the famine began).
   - Breakers: to + a verb (to buy food): never in a tap or a count sentence; 'down to Egypt' (down is an adverb, to Egypt the
     phrase): taught in a count item; a phrase whose 'the' appears twice in its sentence: never (the tap could not tell which).
   TWO-RIGHT TEST: every count and pick checked; every join build checked for another order ('Akiva walked with Abba to shul' in
   alt); no two names that could swap. Who's right?: Avrumi right in Together, Binyamin in the check.
   Builds on: Level 6, Lesson 23 (double negatives). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var WP = 'Which word is the preposition?', OBJ = 'What is the object of the preposition?', HOW = 'How many prepositional phrases?';
var TP = 'Tap the preposition.', TPH = 'Tap the prepositional phrase.', TPS = 'Tap every preposition.';
var JOIN = 'Join them with a phrase. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-24', code: 'GRAM.L06.24', per: 5, shufPicks: true,
  skill: 'I can find prepositions and prepositional phrases.',
  builds: 'Level 6, Lesson 23: double negatives',
  game: { game: 'switch-yard', skill: 'GRAM.L06.24' },
  alt: { 'Akiva walked to shul with Abba.': ['Akiva walked with Abba to shul.'] },
  photos: [['/pics/lang-mech-writing-back.webp', 'A boy with a fountain pen thinks at a table in the shul library'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy writes at the newsletter desk']],
  hook: { label: 'Into what', title: 'Into <em>what</em>?',
    pic: '/pics/lang-mech-writing-back.webp', alt: 'A boy with a fountain pen thinks at a table in the shul library',
    pair: [{ text: 'Yosef went <b>into</b>.' }, { text: 'Yosef went <b>into the house</b>.' }],
    point: 'Into what? A preposition needs an object: into <b>the house</b>.',
    lines: ['Yosef went into.', 'Yosef went into the house.'] },
  hookb: P(WP, S('Yosef sat on the throne.'), ['on', 'sat', 'throne'], 0, '<b>On</b> links sat to the throne.', { pay: 'On!' }),
  warm: [
    T('Nobody saw nothing.', ['Nobody', 'nothing'], 'Tap the two negatives.', 'Two no-words: <b>Nobody</b> and <b>nothing</b>.'),
    P('Which word fits?', '<b>The brothers didn\'t have ___ food.</b>', ['any', 'no', 'none'], 0, 'Didn\'t is the no: <b>any</b>.')
  ],
  teach: [
    { label: 'prepositions', title: 'Linking <em>words</em>', text: 'Yosef went into the house.',
      steps: [['<b>Into</b> links went to the house.', [2], 'hA'], ['<b>House</b> is its object.', [4], 'hB']],
      end: 'Prepositions: in, on, into, to, from, with, for, of, at, by, under, behind, across, during.' },
    { label: 'the phrase', title: 'The whole <em>phrase</em>', text: 'The brothers threw Yosef into the deep pit.',
      steps: [['Start at the preposition: <b>into</b>.', [4], 'hA'], ['End at its object: <b>into the deep pit</b>.', [4, 5, 6, 7], 'hB']],
      end: 'A prepositional phrase runs from the preposition to its object.' },
    { label: 'no object', title: 'No object, no <em>phrase</em>', text: 'Yosef looked up.',
      steps: [['Nothing comes after <b>up</b>.', [2], 'hA'], ['No object: here up is an adverb.', [2], 'hB']],
      end: 'Up, down and out are prepositions only with an object after them: down the stairs.' }
  ],
  we: [
    P(OBJ, S('The cup was in the sack.'), ['sack', 'cup', 'in'], 0, 'In what? The <b>sack</b>.', { hint: 'Ask: in what?' }),
    F(TPS, ['into', 'pit', 'across', 'jumped'], ['into', 'across'], '<b>Into</b> and <b>across</b> link a word to an object.', { hint: 'Which words need an object?' }),
    T('The silver cup was in Binyamin\'s sack.', ['in', 'Binyamin\'s', 'sack'], TPH, 'From the preposition to its object: <b>in Binyamin\'s sack</b>.', { hint: 'Start at the preposition.' }),
    W('Who is right?', '<b>Yosef looked up.</b> Is up a preposition here?', ['Avrumi', 'No. Up has no object after it.'], ['Yehuda', 'Yes. Up is on the list.'], 0, 'No object follows <b>up</b>: here it is an adverb.', { c: ['Binyamin', 'Yes. It tells where he looked.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: find the preposition', 'Level 2: find the phrase', 'Level 3: join with a phrase'],
  L1: [
    P(WP, S('Yosef ran from the room.'), ['from', 'ran', 'room'], 0, '<b>From</b> links ran to the room.'),
    F(TPS, ['under', 'over', 'sack', 'silver'], ['under', 'over'], '<b>Under</b> and <b>over</b> are prepositions.'),
    P(OBJ, S('The brothers bowed before Yosef.'), ['Yosef', 'brothers', 'bowed'], 0, 'Before whom? <b>Yosef</b>.'),
    T('Yaakov sent food with his sons.', ['with'], TP, '<b>With</b> links sent to his sons.'),
    P(WP, S('The wagons rolled across the desert.'), ['across', 'rolled', 'wagons'], 0, '<b>Across</b> links rolled to the desert.'),
    F('Tap every sentence where down is a preposition.', ['Yosef went down the stairs.', 'Yosef sat down.', 'The cart rolled down the hill.', 'Please calm down.'], ['Yosef went down the stairs.', 'The cart rolled down the hill.'], 'Down the stairs, down the hill: each has an object.'),
    T('Yosef spoke to his brothers.', ['to'], TP, '<b>To</b> links spoke to his brothers.')
  ],
  L2: [
    T('Yosef lived in Egypt.', ['in', 'Egypt'], TPH, '<b>In Egypt</b>: the preposition and its object.'),
    T('The brothers came from Canaan.', ['from', 'Canaan'], TPH, '<b>From Canaan</b>.'),
    T('Yosef\'s man hid the cup in a sack.', ['in', 'a', 'sack'], TPH, '<b>In a sack</b>.'),
    T('Yaakov waited at home.', ['at', 'home'], TPH, '<b>At home</b>.'),
    P(HOW, S('The boys sat by the window after lunch.'), ['two', 'one', 'three'], 0, '<b>By the window</b> and <b>after lunch</b>: two.'),
    P(HOW, S('The brothers went down to Egypt.'), ['one', 'two', 'three'], 0, 'Down has no object here. <b>To Egypt</b>: one.'),
    T('The brothers walked with heavy hearts.', ['with', 'heavy', 'hearts'], TPH, '<b>With heavy hearts</b>.')
  ],
  L3: [
    B('Yosef lived in Egypt.', JOIN, 'One sentence: <b>Yosef lived in Egypt.</b>', ['he'], { show: S('Yosef lived. He lived in Egypt.') }),
    B('The cup was hidden in the sack.', JOIN, 'One sentence: <b>The cup was hidden in the sack.</b>', ['him'], { show: S('The cup was hidden. It was in the sack.') }),
    B('The brothers came from Canaan.', JOIN, 'One sentence: <b>The brothers came from Canaan.</b>', ['them'], { show: S('The brothers came. They came from Canaan.') }),
    B('Yaakov sent food with his sons.', JOIN, 'One sentence: <b>Yaakov sent food with his sons.</b>', ['he'], { show: S('Yaakov sent food. He sent it with his sons.') }),
    B('Yosef wept in his room.', JOIN, 'One sentence: <b>Yosef wept in his room.</b>', ['he'], { show: S('Yosef wept. He was in his room.') }),
    B('Akiva walked to shul with Abba.', JOIN, 'One sentence: <b>Akiva walked to shul with Abba.</b>', ['he'], { show: S('Akiva walked to shul. Abba was with him.') })
  ],
  big: { label: 'Join the parsha notes', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy writes at the newsletter desk',
    lines: ['<b>Ezra\'s parsha notes:</b>', 'The brothers went. They went to Egypt. They bowed. They bowed before Yosef. The cup was found. It was in Binyamin\'s sack. Yehuda spoke. He spoke for Binyamin.'],
    steps: [
      B('The brothers went to Egypt.', JOIN, 'One sentence: <b>The brothers went to Egypt.</b>', ['them'], { from: 'The brothers went. They went to Egypt.', to: 'The brothers went to Egypt.' }),
      B('They bowed before Yosef.', JOIN, 'One sentence: <b>They bowed before Yosef.</b>', ['him'], { from: 'They bowed. They bowed before Yosef.', to: 'They bowed before Yosef.' }),
      B('The cup was found in Binyamin\'s sack.', JOIN, 'One sentence: <b>The cup was found in Binyamin\'s sack.</b>', ['him'], { from: 'The cup was found. It was in Binyamin\'s sack.', to: 'The cup was found in Binyamin\'s sack.' }),
      B('Yehuda spoke for Binyamin.', JOIN, 'One sentence: <b>Yehuda spoke for Binyamin.</b>', ['he'], { from: 'Yehuda spoke. He spoke for Binyamin.', to: 'Yehuda spoke for Binyamin.' }),
      P('Which word in the notes is a preposition?', '', ['before', 'went', 'found'], 0, '<b>Before</b> links bowed to Yosef.')
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Yehuda stood next to.</b>',
    opts: ['To needs an object after it.', 'Stood needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Next to whom? <b>Yehuda stood next to his brother.</b>', pay: 'An object!',
    fix: B('Yehuda stood next to his brother.', 'Fix it. Build it.', 'To needs an object: <b>his brother</b>.', ['into']) },
  mixed: [
    T('Nobody knew nothing.', ['Nobody', 'nothing'], 'Tap the two negatives.', 'Two no-words: <b>Nobody</b> and <b>nothing</b>.'),
    P('Which word fits?', '<b>Yosef answered Pharaoh ___.</b>', ['well', 'good', 'bad'], 0, 'Answered is an action: <b>well</b>.'),
    T('Yaakov cried bitterly.', ['bitterly'], 'Tap the adverb.', '<b>Bitterly</b> tells how he cried.'),
    P(WP, S('Binyamin stood behind Yehuda.'), ['behind', 'stood', 'Yehuda'], 0, '<b>Behind</b> links stood to Yehuda.')
  ],
  check: [
    P(WP, S('Yosef walked through the courtyard.'), ['through', 'walked', 'courtyard'], 0, '<b>Through</b> links walked to the courtyard.'),
    T('Yosef ruled over Egypt.', ['over', 'Egypt'], TPH, '<b>Over Egypt</b>.'),
    F(TPS, ['during', 'wagon', 'behind', 'gave'], ['during', 'behind'], '<b>During</b> and <b>behind</b> are prepositions.'),
    B('Yaakov rode in a wagon.', JOIN, 'One sentence: <b>Yaakov rode in a wagon.</b>', ['he'], { show: S('Yaakov rode. He rode in a wagon.') }),
    P(OBJ, S('Yosef gave the presents to Binyamin.'), ['Binyamin', 'presents', 'Yosef'], 0, 'To whom? <b>Binyamin</b>.'),
    P(HOW, S('In the morning, the boys walked to shul with Abba.'), ['three', 'two', 'seven'], 0, '<b>In the morning</b>, <b>to shul</b>, <b>with Abba</b>: three.'),
    T('The brothers stood near the door.', ['near', 'the', 'door'], TPH, '<b>Near the door</b>.'),
    W('Who is right?', '<b>After the famine began, the brothers came.</b> Is after a preposition here?', ['Avrumi', 'Yes. After is on the list.'], ['Binyamin', 'No. A subject and a verb come after it.'], 1, '<b>The famine began</b> has a subject and a verb: after joins two ideas here.', { c: ['Yehuda', 'Yes. The famine is its object.'] }),
    F('Tap every sentence where up is a preposition.', ['Ezra climbed up the ladder.', 'Ezra looked up.', 'Dov ran up the steps.', 'Please speak up.'], ['Ezra climbed up the ladder.', 'Dov ran up the steps.'], 'Up the ladder, up the steps: each has an object.'),
    P(WP, S('The boys learned until night.'), ['until', 'learned', 'night'], 0, '<b>Until</b> links learned to night.'),
    B('Yosef sat on the throne.', JOIN, 'One sentence: <b>Yosef sat on the throne.</b>', ['he'], { show: S('Yosef sat. He sat on the throne.') }),
    P(HOW, S('The boys learned in the shul.'), ['one', 'two', 'three'], 0, '<b>In the shul</b>: one.')
  ],
  done: { say: 'I can find prepositions and prepositional phrases!', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy writes at the newsletter desk',
    made: 'Ezra\'s parsha notes, joined', home: 'Write where you sat at the Chanukah party, with a phrase.' }
});
