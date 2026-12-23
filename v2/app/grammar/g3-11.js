/* v2/app/grammar/g3-11.js: Grammar Level 3, Lesson 11: Compound predicates.
   SOURCE: skill and order from her Grade 3 grammar book (lessons 13-14, Compound Predicates; the second, a review, goes to the game). Our own sentences.
   The rules taught: a compound predicate is two (or more) predicates with the same subject, joined with and.
   Two sentences with the same subject can become one: Eli yawned. Eli fell asleep. -> Eli yawned and fell asleep.
   Kept out (MISTAKES): no comma before and here (two predicates take none; the comma comes with compound sentences, Lesson 13);
   join decoys are as long as the right join (a comma splice, a repeated subject), so length never gives it; taps find words that are each once in the sentence.
   Builds on: Level 3, Lesson 10: predicates. Engine: gr-unit.js. Story: the backyard campout (g2-camp pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var TP = 'Tap every word of the whole predicate.', JN = 'Join them into one sentence. Build it.', WJ = 'Which joins them right?';
var OM = ['just one predicate', 'two predicates', 'no predicate at all'];
GRU({
  id: 'gr-g3-11', code: 'GRAM.L03.09', game: { game: 'switch-yard', skill: 'GRAM.L03.09' },
  notRight: {"Shmuli zipped his bag and packed a flashlight.": "the two sentences he joins come in this order: packed a flashlight first", "Shmuli rubbed his eyes and sat up.": "the two sentences he joins come in this order: sat up first", "Shmuli looked out and woke up.": "the two sentences he joins come in this order: woke up first", "Eli rubbed his eyes and sat up.": "the two sentences he joins come in this order: sat up first"},   /* CHECK2 2026-12-23: orders tworight.js flags that the ask rules out */
  alt: { 'We cheered and ate cupcakes.': ['We clapped and ate cupcakes.', 'We sang and ate cupcakes.'] },
  skill: 'I can join two predicates with and.',
  builds: 'Level 3, Lesson 10: predicates',
  photos: [['/pics/g2-camp-c1p3.webp', 'Shmuli kneels by a blue backpack and packs a flashlight and a sleeping bag while Eli hugs his blanket'], ['/pics/g2-camp-c2p1.webp', 'Eli giggles under a flopped tent while Dov and Shmuli hold up the poles'], ['/pics/g2-camp-c2p3.webp', 'Dov, Eli and Shmuli laugh and eat cupcakes in the glowing tent']],
  hook: { label: 'Too many Elis', title: 'Say it <em>once</em>',
    pic: '/pics/g2-camp-cover.webp', alt: 'Shmuli, Eli and Dov lie in a glowing orange tent at dusk holding cupcakes, with a lantern hanging above',
    pair: [{ text: '<b>Eli yawned. Eli fell asleep.</b>' }, { text: '<b>Eli yawned and fell asleep.</b>' }], point: 'Same subject? Say it once. Join the two predicates with and.',
    lines: ['<b>Eli yawned. Eli rubbed his eyes. Eli fell asleep.</b>', 'Eli, Eli, Eli!', 'Can we say Eli only once?'] },
  hookb: P('Which says Eli only once?', sh('Eli yawned. Eli fell asleep.'), ['Eli yawned and fell asleep.', 'Eli yawned, Eli fell asleep.', 'Eli yawned. Eli fell asleep.'], 0, 'One Eli, two things he did: <b>Eli yawned and fell asleep.</b>', { pay: 'Much better!' }),
  warm: [
    T('The happy boys ate cupcakes.', ['ate', 'cupcakes'], 'Tap every word of the predicate.', 'What did they do? <b>ate cupcakes</b>.'),
    P('Where does the predicate start?', sh('Dov will bring a lantern.'), ['at bring', 'at will', 'at lantern'], 1, 'Will helps bring. The predicate is <b>will bring a lantern</b>.')
  ],
  teach: [
    { label: 'two predicates', title: 'One subject can do <em>two</em> things.', text: 'Shmuli packed a bag and rolled his mat.',
      steps: [['The subject: Shmuli.', [0], 'hA'], ['He packed a bag.', [1, 2, 3], 'hB'], ['He rolled his mat, too.', [5, 6, 7], 'hB'], ['And joins the two predicates.', [4], 'hA']],
      end: 'Two predicates joined with and make a compound predicate.' },
    { label: 'join them', title: 'Same subject? <em>Join</em> them.', text: 'Eli yawned. Eli fell asleep.',
      steps: [['Both sentences are about Eli.', [0, 3], 'hA'], ['Keep the first Eli. Take away the second one.', [3], 'hA'], ['Put and between the predicates: Eli yawned and fell asleep.', [1, 4, 5], 'hB']],
      end: 'Same subject: say it once, then join the predicates with and.' },
    { label: 'whole predicate', title: 'The whole predicate has <em>both</em>.', text: 'Dov held the pole and laughed.',
      steps: [['The subject: Dov.', [0], 'hA'], ['What did Dov do? Held the pole and laughed.', [1, 2, 3, 4, 5], 'hB'], ['No comma before and here. It joins two predicates.', [4], 'hB']],
      end: 'The whole predicate is every word after the subject, both parts.' }
  ],
  we: [
    T('Eli hugged his blanket and smiled.', ['hugged', 'his', 'blanket', 'and', 'smiled'], TP, 'What did Eli do? <b>hugged his blanket and smiled</b>.', { hint: 'Find the subject. Take every word after it.' }),
    W('Which joins them right? Who\'s right?', sh('Dov grabbed a pole. Dov held it up.'), ['Naftali', 'Dov grabbed a pole and held it up.'], ['Avi', 'Dov grabbed a pole, Dov held it up.'], 0, 'Same subject: say Dov once and join with and. <b>Dov grabbed a pole and held it up.</b>', { hint: 'Say Dov only once.', pay: 'Naftali is right!' }),
    P('How many predicates?', sh('The tent flopped and fell down.'), OM, 1, 'The tent did two things: <b>flopped</b> and <b>fell down</b>.', { hint: 'How many things did the tent do?' }),
    B('Shmuli packed a flashlight and zipped his bag.', JN, 'One Shmuli, two predicates: <b>Shmuli packed a flashlight and zipped his bag.</b>', ['Shmuli'], { show: sh('Shmuli packed a flashlight. Shmuli zipped his bag.'), hint: 'Say Shmuli once. Use and.' })
  ],
  levels: ['Level 1: one or two predicates?', 'Level 2: tap the whole predicate', 'Level 3: join them'],
  L1: [
    P('How many predicates?', sh('Hop jumped and ran away.'), OM, 1, 'Hop did two things: <b>jumped</b> and <b>ran away</b>.'),
    P('How many predicates?', sh('Shmuli and Dov held the poles.'), OM, 0, 'Two people, one thing they did: <b>held the poles</b>. And joins the subjects here.'),
    P('How many predicates?', sh('Abba smiled and gave us cupcakes.'), OM, 1, 'Abba did two things: <b>smiled</b> and <b>gave us cupcakes</b>.'),
    W('How many predicates? Who\'s right?', sh('Eli and Hop slept.'), ['Naftali', 'One. Eli and Hop did one thing.'], ['Chaim', 'Two. It has the word and in it.'], 0, 'And joins two subjects here. They did one thing: <b>slept</b>.', { c: ['Avi', 'None. It is a fragment.'] }),
    P('How many predicates?', sh('The boys sat in the tent.'), OM, 0, 'The boys did one thing: <b>sat in the tent</b>.'),
    P('How many predicates?', sh('The soft blue blanket.'), OM, 2, 'It names a blanket. It does not say what it did. No predicate.')
  ],
  L2: [
    T('Dov waved and called to Shmuli.', ['waved', 'and', 'called', 'to', 'Shmuli'], TP, 'What did Dov do? <b>waved and called to Shmuli</b>.'),
    T('The boys laughed and ate cupcakes.', ['laughed', 'and', 'ate', 'cupcakes'], TP, 'What did they do? <b>laughed and ate cupcakes</b>.'),
    T('Hop sniffed the crumbs and nibbled them.', ['sniffed', 'the', 'crumbs', 'and', 'nibbled', 'them'], TP, 'What did Hop do? <b>sniffed the crumbs and nibbled them</b>.'),
    T('Eli giggled and crawled out.', ['giggled', 'and', 'crawled', 'out'], TP, 'What did Eli do? <b>giggled and crawled out</b>.'),
    T('Abba hurried over and fixed the tent.', ['hurried', 'over', 'and', 'fixed', 'the', 'tent'], TP, 'What did Abba do? <b>hurried over and fixed the tent</b>.'),
    T('My big brother will come and help.', ['will', 'come', 'and', 'help'], TP, 'Will helps both: <b>will come and help</b>.')
  ],
  L3: [
    B('Eli yawned and closed his eyes.', JN, 'One Eli: <b>Eli yawned and closed his eyes.</b>', ['Eli'], { show: sh('Eli yawned. Eli closed his eyes.') }),
    P(WJ, sh('Dov found a stick. Dov drew in the dirt.'), ['Dov found a stick, Dov drew in the dirt.', 'Dov found a stick and drew in the dirt.', 'Dov found and a stick drew in the dirt.'], 1, 'One Dov, joined with and: <b>Dov found a stick and drew in the dirt.</b>'),
    B('Hop hid and peeked out.', JN, 'One Hop: <b>Hop hid and peeked out.</b>', ['Hop'], { show: sh('Hop hid. Hop peeked out.') }),
    P(WJ, sh('The tent glowed. The tent looked cozy.'), ['The tent glowed and looked cozy.', 'The tent glowed, the tent looked cozy.', 'The tent glowed and the looked cozy.'], 0, 'One tent, joined with and: <b>The tent glowed and looked cozy.</b>'),
    B('Shmuli sat up and rubbed his eyes.', JN, 'One Shmuli: <b>Shmuli sat up and rubbed his eyes.</b>', ['Shmuli'], { show: sh('Shmuli sat up. Shmuli rubbed his eyes.') }),
    P(WJ, sh('Abba knocked. Abba came in.'), ['Abba knocked, Abba came in.', 'Abba knocked. And came in.', 'Abba knocked and came in.'], 2, 'One Abba, joined with and: <b>Abba knocked and came in.</b>')
  ],
  big: { label: 'Shmuli\'s campout note', pic: '/pics/g2-camp-c2p1.webp', alt: 'Eli is stuck giggling under a flopped tent while Dov and Shmuli hold up the poles in the backyard',
    lines: ['<b>Shmuli\'s note</b> says each name two times.', 'Join each pair. Say the name once.'],
    steps: [
      P('Which pair has the same subject?', sh('Dov held a pole. Shmuli held a pole.<br>Eli giggled. Eli crawled out.'), ['the Dov and Shmuli pair', 'the Eli pair', 'neither pair'], 1, 'Both Eli sentences have the same subject, Eli. Join their predicates.', { pay: 'Right!' }),
      B('Eli giggled and crawled out.', JN, 'One Eli: <b>Eli giggled and crawled out.</b>', ['Eli'], { from: 'Eli giggled. Eli crawled out.', to: 'Eli giggled and crawled out.', show: sh('Eli giggled. Eli crawled out.') }),
      B('The tent shook and flopped down.', JN, 'One tent: <b>The tent shook and flopped down.</b>', ['tent'], { from: 'The tent shook. The tent flopped down.', to: 'The tent shook and flopped down.', show: sh('The tent shook. The tent flopped down.') }),
      B('Abba came over and fixed it.', JN, 'One Abba: <b>Abba came over and fixed it.</b>', ['Abba'], { from: 'Abba came over. Abba fixed it.', to: 'Abba came over and fixed it.', show: sh('Abba came over. Abba fixed it.') }),
      B('We cheered and ate cupcakes.', 'Pick two things we did. Build it.', 'Any two work: <b>We cheered and ate cupcakes.</b>', ['clapped', 'sang'], { to: '*', show: sh('We ___ and ___ cupcakes.') })
    ] },
  oops: { who: 'Chaim', say: 'Chaim joined two sentences. What went wrong?', wrote: 'Chaim had: <b>Dov laughed. Dov fell over.</b><br>He wrote: <b>Dov laughed and Dov fell over.</b>',
    opts: ['He said Dov twice. Say it once.', 'He needs a question mark.', 'Laughed and fell over cannot be joined.'], right: 0,
    why: 'Same subject: say Dov once. <b>Dov laughed and fell over.</b>', pay: 'Nice and short!',
    fix: B('Dov laughed and fell over.', 'Fix it. Build it.', 'One Dov: <b>Dov laughed and fell over.</b>', ['Dov']) },
  mixed: [
    P('Which is the main word of the subject?', sh('The big orange tent glowed.'), ['orange', 'tent', 'big'], 1, 'The thing itself is the <b>tent</b>.'),
    P('Which fixes it?', sh('Shmuli waited. By the tent.'), ['Shmuli waited by the tent.', 'Shmuli. Waited by the tent.', 'Shmuli waited. By, the tent.'], 0, 'Join them: <b>Shmuli waited by the tent.</b>'),
    P('Which end mark fits?', '<p class="spsent">Dov shouts fast:<br><b>Catch the pole___</b></p>', ['.', '?', '!'], 2, 'He shouts it fast. A strong command: an exclamation mark.')
  ],
  check: [
    P('How many predicates?', sh('Eli smiled and waved.'), OM, 1, 'Eli did two things: <b>smiled</b> and <b>waved</b>.'),
    P('How many predicates?', sh('Dov and Eli waved.'), OM, 0, 'Two people, one thing: <b>waved</b>.'),
    T('Hop climbed up and sat down.', ['climbed', 'up', 'and', 'sat', 'down'], TP, 'What did Hop do? <b>climbed up and sat down</b>.'),
    B('Shmuli woke up and looked out.', JN, 'One Shmuli: <b>Shmuli woke up and looked out.</b>', ['Shmuli'], { show: sh('Shmuli woke up. Shmuli looked out.') }),
    P(WJ, sh('Dov stood up. Dov stretched.'), ['Dov stood up, Dov stretched.', 'Dov stood up and stretched.', 'Dov stood. Up and stretched.'], 1, 'One Dov: <b>Dov stood up and stretched.</b>'),
    W('How many predicates? Who\'s right?', sh('Abba opened the box and smiled.'), ['Dovid', 'One. Abba is the only subject here.'], ['Avi', 'Two. Abba opened it and smiled.'], 1, 'One subject, two things he did: two predicates.', { c: ['Chaim', 'None. Smiled is not a sentence by itself.'] }),
    T('The boys packed up and went inside.', ['packed', 'up', 'and', 'went', 'inside'], TP, 'What did they do? <b>packed up and went inside</b>.'),
    B('Eli sat up and rubbed his eyes.', JN, 'One Eli: <b>Eli sat up and rubbed his eyes.</b>', ['Eli'], { show: sh('Eli sat up. Eli rubbed his eyes.') }),
    P('How many predicates?', sh('The lantern by the tent.'), OM, 2, 'It names a lantern. It does not say what it did. No predicate.'),
    P(WJ, sh('Hop ate a crumb. Hop fell asleep.'), ['Hop ate a crumb, Hop fell asleep.', 'Hop ate and a crumb fell asleep.', 'Hop ate a crumb and fell asleep.'], 2, 'One Hop: <b>Hop ate a crumb and fell asleep.</b>'),
    T('Dov will wake up and call me.', ['will', 'wake', 'up', 'and', 'call', 'me'], TP, 'Will helps both: <b>will wake up and call me</b>.'),
    B('The sun came up and shone.', JN, 'One sun: <b>The sun came up and shone.</b>', ['sun'], { show: sh('The sun came up. The sun shone.') })
  ],
  done: { say: 'I can join two predicates!', pic: '/pics/g2-camp-c2p3.webp', alt: 'Dov, Eli and Shmuli sit in the glowing tent laughing and eating cupcakes by flashlight',
    made: 'Shmuli\'s campout note, joined', home: 'Tell two things you did this morning in one sentence. Use and.' }
});
