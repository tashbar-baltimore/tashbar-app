/* v2/app/grammar/g3-7.js: Grammar Level 3, Lesson 7: Subjects.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 9, Subjects). Our own sentences.
   The rules taught: the subject tells who or what the sentence is about. Most of the time, the subject does the action.
   Find it: ask "Who or what ___?" with the action. The subject can be one word or a few words (the next lesson goes deeper).
   In a question, the subject often comes after is (Is the goat hungry? The subject is the goat.)
   Kept out (MISTAKES): no "there is/are", no passives, no possessive subjects; every tap finds 2+ words that are each once in the sentence;
   picks never give the subject away by a capital letter (the choices are words from inside the sentence, shown as the sentence shows them).
   Builds on: Level 2, Lesson 1 and Level 3, Lesson 1 (who or what + what happened). Engine: gr-unit.js. Story: Zeidy's barn party (g1-barn pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var MS = ['Who or what (the subject)', 'What happened (predicate)'];
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var WS = 'Which is the subject?', TS = 'Tap every word of the subject.';
GRU({
  id: 'gr-g3-7', code: 'GRAM.L03.05', game: { game: 'switch-yard', skill: 'GRAM.L03.05' },
  alt: { 'The donkey brayed loudly.': ['Loudly the donkey brayed.'], 'The baby goat drank warm milk.': ['The little goat drank warm milk.'], 'The baby goat was asleep.': ['The donkey was asleep.', 'The goat was asleep.', 'The mother goat was asleep.', 'The baby donkey was asleep.', 'The mother donkey was asleep.', 'The mother was asleep.'] },
  skill: 'I can find the subject of a sentence.',
  builds: 'Level 3, Lesson 1: sentences and fragments',
  photos: [['/pics/g1-barn-p1.webp', 'Zeidy ties a string of lights to a tree while a donkey in a party hat looks on'], ['/pics/g1-barn-p5.webp', 'Eli holds on to Shmuli in the dark barn as Zeidy lifts a lantern'], ['/pics/g1-barn-p2.webp', 'Abba, Shmuli and Eli run happily down a dirt path toward the farm']],
  hook: { label: 'Who is it about?', title: 'Who is it <em>about</em>?',
    pic: '/pics/g1-barn-p1.webp', alt: 'Zeidy ties a string of lights to a tree beside a picnic table while a donkey in a party hat looks on',
    pair: [{ text: '<b>Zeidy</b> tied the lights.' }, { text: '<b>The donkey</b> wore a hat.' }], point: 'The subject tells who or what the sentence is about.',
    lines: ['<b>Zeidy tied the lights to the tree.</b>', 'Who is this sentence about?', 'That part has a name: the subject.'] },
  hookb: P('Who is the sentence about?', sh('Zeidy tied the lights to the tree.'), ['the lights', 'the tree', 'Zeidy'], 2, 'Who tied the lights? Zeidy. The sentence is about him.', { pay: 'You found it!' }),
  warm: [
    P('What is it?', sh('Ran down the path.'), ['a whole sentence', 'a fragment', 'a question'], 1, 'Who ran? It does not say. A fragment.'),
    So('Sort the parts.', MS, [['the donkey', 0], ['wore a hat', 1], ['Abba', 0], ['ran to the farm', 1]], 'Who or what: <b>the donkey, Abba</b>. What happened: <b>wore a hat, ran to the farm</b>.')
  ],
  teach: [
    { label: 'the subject', title: 'The <em>subject</em> tells who or what.', text: 'The donkey wore a party hat.',
      steps: [['What is this sentence about? The donkey.', [0, 1], 'hA'], ['That part is the subject.', [0, 1], 'hA'], ['Most of the time, the subject does the action. The donkey wore the hat.', [2], 'hB']],
      end: 'The subject tells who or what the sentence is about.' },
    { label: 'ask who or what', title: 'Ask <em>who or what</em> did it.', text: 'Abba and Shmuli ran to the barn.',
      steps: [['Find the action: ran.', [3], 'hB'], ['Ask: who ran?', []], ['Abba and Shmuli ran. That is the subject.', [0, 1, 2], 'hA']],
      end: 'Find the action. Ask who or what did it.' },
    { label: 'in a question', title: 'In a question, it can <em>move</em>.', text: 'Is the baby goat hungry?',
      steps: [['What is this question about? The baby goat.', [1, 2, 3], 'hA'], ['The subject comes after is.', [0], 'hB'], ['Tell it: The baby goat is hungry.', [1, 2, 3], 'hA']],
      end: 'In a question, the subject often comes after is.' }
  ],
  we: [
    T('The little goats slept in the hay.', ['The', 'little', 'goats'], TS, 'Who slept? <b>The little goats</b>.', { hint: 'Find the action: slept. Who slept?' }),
    W('Which is the subject? Who\'s right?', sh('Zeidy lifted the lantern.'), ['Dovid', 'The subject is the lantern.'], ['Chaim', 'The subject is Zeidy.'], 1, 'Who lifted it? Zeidy. He does the action. The lantern is what he lifted.', { hint: 'Who did the lifting?', pay: 'Chaim is right!' }),
    T('Is the barn dark?', ['the', 'barn'], TS, 'Tell it: The barn is dark. The subject is <b>the barn</b>.', { hint: 'Tell it: The barn is ___.' }),
    B('The baby goat drank warm milk.', 'Who drank? Build the sentence.', 'Who drank warm milk? <b>The baby goat</b>.', ['jam'], { show: sh('___ drank warm milk.'), hint: 'Start with who drank.' })
  ],
  levels: ['Level 1: find the subject', 'Level 2: tap the whole subject', 'Level 3: give it a subject'],
  L1: [
    P(WS, sh('The corn was sweet.'), ['was sweet', 'the corn', 'sweet'], 1, 'What was sweet? <b>The corn</b>.'),
    P(WS, sh('Eli clapped for Shmuli.'), ['Shmuli', 'clapped', 'Eli'], 2, 'Who clapped? <b>Eli</b>. Shmuli is who he clapped for.'),
    P(WS, sh('The lantern glowed in the barn.'), ['glowed in the barn', 'the lantern', 'the barn'], 1, 'What glowed? <b>The lantern</b>. The barn is where.'),
    P(WS, sh('Is the donkey happy?'), ['happy', 'is the donkey', 'the donkey'], 2, 'Tell it: The donkey is happy. The subject is <b>the donkey</b>.'),
    W('Which is the subject? Who\'s right?', sh('Hop ate the corn.'), ['Naftali', 'Hop. He did the eating.'], ['Chaim', 'The corn. It is in the sentence.'], 0, 'Who ate? <b>Hop</b>. The corn is what he ate.', { c: ['Avi', 'Ate. It tells what happened.'] }),
    P(WS, sh('The jam jars sat on the table.'), ['the table', 'the jam jars', 'sat on the table'], 1, 'What sat? <b>The jam jars</b>. The table is where.')
  ],
  L2: [
    T('The mother goat licked her baby.', ['The', 'mother', 'goat'], TS, 'Who licked? <b>The mother goat</b>.'),
    T('My big brother held the rope.', ['My', 'big', 'brother'], TS, 'Who held it? <b>My big brother</b>.'),
    T('The string lights shone on the trees.', ['The', 'string', 'lights'], TS, 'What shone? <b>The string lights</b>.'),
    T('Shmuli and Eli peeked into the barn.', ['Shmuli', 'and', 'Eli'], TS, 'Who peeked? <b>Shmuli and Eli</b>.'),
    T('Is the soft hay warm?', ['the', 'soft', 'hay'], TS, 'Tell it: The soft hay is warm. The subject is <b>the soft hay</b>.', { hint: 'The subject comes after is.' }),
    So('Sort the parts.', MS, [['the old barn', 0], ['creaked in the wind', 1], ['Zeidy', 0], ['smiled at us', 1]], 'Who or what: <b>the old barn, Zeidy</b>.')
  ],
  L3: [
    B('The donkey brayed loudly.', 'Who brayed? Build it.', 'What brayed? <b>The donkey</b>.', ['table'], { show: sh('___ brayed loudly.') }),
    B('Abba sliced the challah.', 'Who sliced it? Build it.', 'Who sliced? <b>Abba</b>.', ['barn'], { show: sh('___ sliced the challah.') }),
    P('Which subject makes sense?', sh('___ grew tall in the field.'), ['The lantern', 'The corn', 'The jam jar'], 1, '<b>The corn</b> grew tall. Corn can grow.'),
    P('Which subject makes sense?', sh('___ wagged his tail.'), ['The goat', 'The hay', 'The barn'], 0, '<b>The goat</b> wagged his tail. Only the goat has a tail.'),
    B('The little goat jumped on the hay.', 'Build it. Start with the subject.', 'What jumped? <b>The little goat</b>.', ['lantern'], { show: sh('___ jumped on the hay.') }),
    P('Which subject makes sense?', sh('___ ate a big piece of challah.'), ['The table', 'The rope', 'Shmuli'], 2, '<b>Shmuli</b> ate it. A table and a rope cannot eat.')
  ],
  big: { label: 'Who did it?', pic: '/pics/g1-barn-p5.webp', alt: 'Eli holds on to Shmuli\'s arm in the dark barn as Zeidy lifts a lantern',
    lines: ['<b>Eli\'s barn story</b> is missing who did it!', 'Give each sentence a subject.'],
    steps: [
      So('First, sort the parts of Eli\'s story.', MS, [['Zeidy', 0], ['lifted the lantern', 1], ['the barn', 0], ['was very dark', 1]], 'Who or what: <b>Zeidy, the barn</b>.', { pay: 'All four!' }),
      B('The barn was very dark.', 'What was dark? Build it.', 'What was dark? <b>The barn</b>.', ['lantern'], { from: '___ was very dark.', to: 'The barn was very dark.', show: sh('___ was very dark.') }),
      B('Eli held on to Shmuli.', 'Who held on? Build it.', 'Who held on? <b>Eli</b>.', ['hay'], { from: '___ held on to Shmuli.', to: 'Eli held on to Shmuli.', show: sh('___ held on to Shmuli.') }),
      B('Zeidy lifted the lantern.', 'Who lifted it? Build it.', 'Who lifted it? <b>Zeidy</b>.', ['corn'], { from: '___ lifted the lantern.', to: 'Zeidy lifted the lantern.', show: sh('___ lifted the lantern.') }),
      B('The baby goat was asleep.', 'Pick who was asleep. Build it.', 'Any of them works: <b>The baby goat was asleep.</b>', ['donkey', 'mother'], { to: '*', show: sh('___ was asleep.') })
    ] },
  oops: { who: 'Chaim', say: 'Chaim tapped the subject. What went wrong?', wrote: '<b>The baby goat drank milk.</b><br>Chaim tapped: <b>milk</b>',
    opts: ['Milk is what it drank. The subject is the baby goat.', 'He should have tapped the end mark.', 'This sentence has no subject.'], right: 0,
    why: 'Who drank? The baby goat. Milk is what the goat drank.', pay: 'Good eyes!',
    fix: T('The baby goat drank milk.', ['The', 'baby', 'goat'], 'Fix it. Tap every word of the subject.', 'Who drank? <b>The baby goat</b>.') },
  mixed: [
    P('Which end mark fits?', '<p class="spsent">Eli shouts in fear:<br><b>Watch out for the donkey___</b></p>', ['.', '?', '!'], 2, 'He shouts in fear. A strong command: an exclamation mark.'),
    P('What is it?', sh('How warm is the hay?'), ['a command', 'an exclamation', 'a question'], 2, 'The word <b>is</b> comes before <b>the hay</b>, and it ends with a question mark: a question.'),
    P('Which question matches?', sh('The goats are hungry.'), ['Are the goats hungry?', 'The goats are hungry?', 'Hungry are the goats?'], 0, 'Move <b>are</b> to the front: <b>Are the goats hungry?</b>')
  ],
  check: [
    P(WS, sh('The red barn stood on a hill.'), ['a hill', 'stood on a hill', 'the red barn'], 2, 'What stood? <b>The red barn</b>.'),
    P(WS, sh('Abba carried the basket to Zeidy.'), ['Abba', 'Zeidy', 'the basket'], 0, 'Who carried it? <b>Abba</b>. Zeidy is who got it.'),
    T('The tired donkey lay down.', ['The', 'tired', 'donkey'], TS, 'Who lay down? <b>The tired donkey</b>.'),
    W('Which is the subject? Who\'s right?', sh('Eli fed the goat.'), ['Dovid', 'The goat. Eli gave it food.'], ['Avi', 'Eli. He did the feeding.'], 1, 'Who fed? <b>Eli</b>. The goat is what he fed.', { c: ['Chaim', 'Fed. It is the action.'] }),
    T('Is the corn ready?', ['the', 'corn'], TS, 'Tell it: The corn is ready. The subject is <b>the corn</b>.'),
    B('The mother goat smiled.', 'Who smiled? Build it.', 'Who smiled? <b>The mother goat</b>.', ['table'], { show: sh('___ smiled.') }),
    P(WS, sh('The big moon rose over the farm.'), ['the farm', 'the big moon', 'rose over the farm'], 1, 'What rose? <b>The big moon</b>.'),
    T('Zeidy and Abba sang a song.', ['Zeidy', 'and', 'Abba'], TS, 'Who sang? <b>Zeidy and Abba</b>.'),
    P('Which subject makes sense?', sh('___ gave off a warm light.'), ['The dog', 'The jam', 'The lantern'], 2, '<b>The lantern</b> gave light. A dog and jam cannot glow.'),
    W('Which is the subject? Who\'s right?', sh('The lights hung on the tree.'), ['Naftali', 'The tree. The lights are on it.'], ['Chaim', 'The lights. They hung there.'], 1, 'What hung? <b>The lights</b>. The tree is where.', { c: ['Avi', 'Hung. It tells what they did.'] }),
    P(WS, sh('Shmuli showed the baby goat to Eli.'), ['the baby goat', 'Eli', 'Shmuli'], 2, 'Who showed it? <b>Shmuli</b>. Eli is who saw it.'),
    T('Is the little goat sleepy?', ['the', 'little', 'goat'], TS, 'Tell it: The little goat is sleepy. The subject is <b>the little goat</b>.')
  ],
  done: { say: 'I can find the subject!', pic: '/pics/g1-barn-p2.webp', alt: 'Abba, Shmuli and Eli run happily down a dirt path toward the farm',
    made: 'Eli\'s barn story, with every who', home: 'Say three sentences about your family. Who or what is each one about?' }
});
