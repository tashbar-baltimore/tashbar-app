/* v2/app/grammar/g6-1.js: Grammar Level 6, Lesson 1: The four kinds of sentences; subject and predicate (GRAM.L06.01). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule).
   STORY (Level 6): The Winter Newsletter. The boys write the yeshiva newsletter about the chesed sale, the coat rack,
   the Chanukah concert and the book sale in the rain (pictures lang-mech7-*, lang-use7-*, from the library).
   The rules taught, each checked against words that could break it:
   - The kind comes from the job, not the mark: a command tells someone to do something and can end with a period
     (Hang the coats. / Please sit.). Breakers tried: 'Watch out!' (a command with !: never asked as command or exclamation),
     'Can you hang the coats?' (a request shaped as a question: kept out), 'You fold, I pack' (you shown: kept out).
   - A sentence that tells about a question is a statement (Ezra asked who made the sign.). Breakers: 'He asked, "Who?"'
     (a quoted question: kept out), 'I wonder who made it?' (people do write the ?, but it is wrong: kept out).
   - The complete subject is every word that names who or what; its main word is the simple subject. Breaker: a phrase
     after the main word ('A box of hats': box, not hats); that is taught on purpose in Level 2.
   - The complete predicate tells what the subject does or is; its verb is the simple predicate. Breakers: helpers
     (will fold) and verbs with up (held up): no simple-predicate item has either.
   TWO-RIGHT TEST (PROMPT-V6 4.2): every kind item was read with each other kind; no item is a strong command with !, no
     item hides its end mark (MISTAKES 50), and every 'asked ... ' line keeps the past so no tense decoy is also right
     ('where the tape is' is right English, so 'is' is never a tile); build decoys are wrong English ('?', 'should'); 'did' is never a tile ('Ezra did ask who made it.' is right English).
   END MARKS SHOWN (MISTAKES 32 against 50): hiding the mark would make every statement an exclamation too (MISTAKES 50), so
     the marks stay; the thinking is in the lines that end with a period (statement, command or a told-about question),
     and every kind is the answer in practice and the check.
   Builds on: Level 4, Lessons 1 and 2 (four kinds of sentences; subjects and predicates). Engine: gr-unit.js (C.per 5: 15 in practice). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var KIND = 'What kind of sentence is it?';
var K4 = ['a statement', 'a question', 'a command', 'an exclamation'];
var KB = ['Statement', 'Question', 'Command', 'Exclamation'];
var CS = 'Tap every word of the complete subject.';
var CP = 'Tap every word of the complete predicate.';
var SS = 'Which word is the simple subject?';
var SP = 'Which word is the simple predicate?';
var MC = 'Make it a command.';
var TQ = 'Tell what he asked. End with a period.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-1', code: 'GRAM.L06.01', per: 5,
  skill: 'I can name sentence kinds, subjects and predicates.',
  builds: 'Level 4, Lessons 1 and 2: kinds of sentences, subjects and predicates',
  game: { game: 'switch-yard', skill: 'GRAM.L06.01' },
  alt: {   /* other right orders a careful grown-up accepts (MISTAKES 65) */
    'Come to our chesed sale on Sunday.': ['On Sunday come to our chesed sale.', 'Come on Sunday to our chesed sale.'],
    'Put the hats on the top shelf.': ['On the top shelf put the hats.'],
    'Hang the scarves on the rack.': ['On the rack hang the scarves.'] },
  photos: [['/pics/lang-mech7-chesed-sale.webp', 'Boys set out blankets, scarves and rugelach at the chesed sale'], ['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the rack'], ['/pics/lang-mech7-red-pen-proof.webp', 'A boy circles a word on the sale notice with a red pen']],
  hook: { label: 'Kinds of sentences', title: 'Two lines for the <em>newsletter</em>',
    pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets, scarves and rugelach at the chesed sale',
    pair: [{ text: 'The sale starts at noon.' }, { text: '<b>Come</b> to the sale at noon.' }],
    point: 'Both end with a period. Number 1 tells. Number 2 tells you to do something, so it is a <b>command</b>.',
    lines: ['The sale starts at noon.', 'Come to the sale at noon.'] },
  hookb: P(KIND, '<b>Bring a warm coat for the sale.</b>', K4, 2, 'It tells you to do something: a <b>command</b>.', { pay: 'A command!' }),
  warm: [
    P('Which one is a complete sentence?', '', ['The boys at the sale.', 'Sold warm hats at the sale.', 'The boys sold warm hats.'], 2, 'It has a subject and a predicate: <b>The boys sold warm hats.</b>'),
    P(SS, '<b>The rebbe smiled at the boys.</b>', ['rebbe', 'smiled', 'boys'], 0, 'The sentence is about <b>the rebbe</b>.')
  ],
  teach: [
    { label: 'commands', title: 'Commands: the hidden <em>you</em>', text: 'Hang the coats on the rack.',
      steps: [['It starts with a verb: <b>Hang</b>.', [0], 'hA'], ['It tells <b>you</b> to do something. The word you is hidden.', []], ['It ends with a period. It is still a <b>command</b>.', [6], 'hB']],
      end: 'A command tells someone to do something. It can end with a period.' },
    { label: 'telling about a question', title: 'Telling about a <em>question</em>', text: 'Ezra asked who made the sign.',
      steps: [['<b>Asked</b> tells us there was a question.', [1], 'hA'], ['But this sentence does not ask. It tells what Ezra asked.', [2, 3, 4, 5], 'hB'], ['So it is a <b>statement</b>. It ends with a period.', [6], 'hD']],
      end: 'A sentence that tells about a question is a statement.' },
    { label: 'the subject', title: 'The <em>subject</em>: complete and simple', text: 'Six boys from our class folded blankets.',
      steps: [['Who is it about? <b>Six boys from our class</b>. That is the complete subject.', [0, 1, 2, 3, 4], 'hA'], ['Its main word is <b>boys</b>. That is the simple subject.', [1], 'hB']],
      end: 'The complete subject is every word that names who or what. Its main word is the simple subject.' },
    { label: 'the predicate', title: 'The <em>predicate</em>: complete and simple', text: 'The boy in the navy sweater showed a warm coat.',
      steps: [['<b>Showed a warm coat</b> tells what he did. That is the complete predicate.', [6, 7, 8, 9], 'hA'], ['Its verb is <b>showed</b>. That is the simple predicate.', [6], 'hB']],
      end: 'The complete predicate tells what the subject does or is. Its verb is the simple predicate.' }
  ],
  we: [
    P(KIND, '<b>Please fold each blanket in half.</b>', K4, 2, 'It tells someone to do something: a <b>command</b>.', { hint: 'Does it tell someone to do something?' }),
    P(KIND, '<b>Tzvi Hirsch asked if the sale was over.</b>', K4, 0, 'It tells what he asked: a <b>statement</b>.', { hint: 'Does it ask? Or does it tell what he asked?' }),
    T('The tall boy with glasses taped up the sign.', ['The', 'tall', 'boy', 'with', 'glasses'], CS, 'Who taped it? <b>The tall boy with glasses</b>.', { hint: 'Ask: who taped up the sign?' }),
    W('Who is right?', '<b>Ezra asked where the tape was.</b> What kind is it?', ['Avrumi', 'A question. It asks where.'], ['Yehuda', 'A statement. It tells what he asked.'], 1, 'It tells what Ezra asked, so it is a <b>statement</b>.', { c: ['Binyamin', 'A command. It tells him to look.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: the four kinds', 'Level 2: subject and predicate', 'Level 3: build it'],
  L1: [
    P(KIND, '<b>Bring a scarf for the sale.</b>', K4, 2, 'It tells you to do something: a <b>command</b>.'),
    P(KIND, '<b>The rebbe told us to fold the blankets.</b>', K4, 0, 'It tells what the rebbe said: a <b>statement</b>.'),
    P(KIND, '<b>What a long line we have!</b>', K4, 3, 'It shows strong feeling: an <b>exclamation</b>.'),
    P(KIND, '<b>Did the boys sell every hat?</b>', K4, 1, 'It asks: a <b>question</b>.'),
    P(KIND, '<b>Yehuda wondered how much the coats cost.</b>', K4, 0, 'It tells what he wondered: a <b>statement</b>.'),
    So('Sort by kind.', KB, [['Akiva asked who won.', 0], ['Who won?', 1], ['Tell me who won.', 2], ['What a win!', 3]], 'Tells: <b>Akiva asked who won.</b> Asks: <b>Who won?</b> Command: <b>Tell me who won.</b> Strong feeling: <b>What a win!</b>'),
    F('Tap every command.', ['Hang up your coat.', 'Ezra hung up his coat.', 'Please sit here.', 'The boys sat down.', 'Fold the scarf.'], ['Hang up your coat.', 'Please sit here.', 'Fold the scarf.'], 'Commands tell someone to do something: <b>Hang up your coat. Please sit here. Fold the scarf.</b>')
  ],
  L2: [
    T('The boys at the long table sold blankets.', ['The', 'boys', 'at', 'the', 'long', 'table'], CS, 'Who sold them? <b>The boys at the long table</b>.'),
    P(SS, '<b>The tall boy with glasses taped up the sign.</b>', ['tall', 'boy', 'glasses'], 1, 'The main word is <b>boy</b>.'),
    P(SP, '<b>Our whole class folded forty blankets.</b>', ['class', 'folded', 'blankets'], 1, 'The verb is <b>folded</b>.'),
    T('Rabbi Rosen smiled at the long line.', ['smiled', 'at', 'the', 'long', 'line'], CP, 'What did he do? <b>smiled at the long line</b>.'),
    P(SS, '<b>A box of warm hats sat by the door.</b>', ['box', 'hats', 'door'], 0, 'What sat by the door? The <b>box</b>. <b>Of warm hats</b> tells about it.'),
    T('Two boys from our shul carried the tables.', ['Two', 'boys', 'from', 'our', 'shul'], CS, 'Who carried them? <b>Two boys from our shul</b>.'),
    P(SP, '<b>The coats on the rack looked warm.</b>', ['coats', 'rack', 'looked'], 2, 'The verb is <b>looked</b>.')
  ],
  L3: [
    B('Fold the blankets.', MC, 'A command starts with the verb: <b>Fold the blankets.</b>', ['should', 'folded'], { show: S('You should fold the blankets.') }),
    B('Ezra asked who made the sign.', TQ, 'It tells what he asked: <b>Ezra asked who made the sign.</b>', ['?'], { show: S('Ezra asked: Who made the sign?') }),
    B('Put the hats on the top shelf.', MC, 'A command starts with the verb: <b>Put the hats on the top shelf.</b>', ['should', 'puts'], { show: S('You should put the hats on the top shelf.') }),
    B('Menachem asked if the sale was over.', TQ, 'It tells what he asked: <b>Menachem asked if the sale was over.</b>', ['?'], { show: S('Menachem asked: Is the sale over?') }),
    B('The rebbe asked us to fold the blankets.', 'Tell what the rebbe said. Use a period.', 'It tells what he said: <b>The rebbe asked us to fold the blankets.</b>', ['?', 'folds'], { show: S('The rebbe said: Fold the blankets.') }),
    B('Yehuda asked how much the scarves cost.', TQ, 'It tells what he asked: <b>Yehuda asked how much the scarves cost.</b>', ['?', 'do'], { show: S('Yehuda asked: How much do the scarves cost?') })
  ],
  big: { label: 'Fix the sale notice', pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy circles a word on the sale notice with a red pen',
    lines: ['<b>Akiva\'s notice for the newsletter:</b>', 'You should come to our chesed sale on Sunday. The boys in our class will set up the tables. Ezra asked who will bake rugelach? You should bring a coat you have outgrown. What a great way to help!'],
    steps: [
      B('Come to our chesed sale on Sunday.', 'Make it a command. Start with the verb.', 'A command starts with the verb: <b>Come</b>.', ['should'], { from: 'You should come to our chesed sale on Sunday.', to: 'Come to our chesed sale on Sunday.' }),
      T('The boys in our class will set up the tables.', ['The', 'boys', 'in', 'our', 'class'], CS, 'Who will set them up? <b>The boys in our class</b>.'),
      B('Ezra asked who will bake rugelach.', 'Fix the line. It tells about a question.', 'It tells what Ezra asked, so it ends with a period.', ['?'], { from: 'Ezra asked who will bake rugelach?', to: 'Ezra asked who will bake rugelach.' }),
      B('Bring a coat you have outgrown.', 'Make it a command. Start with the verb.', 'A command starts with the verb: <b>Bring</b>.', ['should'], { from: 'You should bring a coat you have outgrown.', to: 'Bring a coat you have outgrown.' }),
      B('Bring a warm hat to the sale.', 'Add a command. Pick hat or scarf.', 'It tells them what to do: a <b>command</b>.', ['scarf', 'brings'], { to: '*', alt: ['Bring a warm scarf to the sale.'], show: S('___ a warm ___ to the sale. (Tell them what to do.)') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Avrumi asked where the scarves were?</b>',
    opts: ['It tells about a question. It needs a period.', 'It asks a question. The ? is right.', 'It is a command. It needs a !.'], right: 0,
    why: 'It tells what Avrumi asked: <b>Avrumi asked where the scarves were.</b>', pay: 'A statement!',
    fix: B('Avrumi asked where the scarves were.', 'Fix it. Build it.', 'It tells what he asked, so it ends with a period.', ['?']) },
  mixed: [
    P('Which word is a proper noun?', '<b>We held the sale on Sunday.</b>', ['sale', 'Sunday', 'held'], 1, '<b>Sunday</b> names one day. It has a capital.'),
    P('Which word fits?', '<b>Ezra and Yisroel ___ the sign last night.</b>', ['makes', 'is making', 'made'], 2, 'Last night is past: <b>made</b>.'),
    P('Which word is the verb?', '<b>The choir sang three songs.</b>', ['choir', 'sang', 'songs'], 1, '<b>Sang</b> is what the choir did.')
  ],
  check: [
    P(KIND, '<b>Fold the scarves before you pack them.</b>', K4, 2, 'It tells you to do something: a <b>command</b>.'),
    P(KIND, '<b>Yisroel asked when the concert starts.</b>', K4, 0, 'It tells what he asked: a <b>statement</b>.'),
    P(KIND, '<b>How soft this blanket is!</b>', K4, 3, 'It shows strong feeling: an <b>exclamation</b>.'),
    P(KIND, '<b>Who taped up the sign?</b>', K4, 1, 'It asks: a <b>question</b>.'),
    T('The boy with the red scarf sold six hats.', ['The', 'boy', 'with', 'the', 'red', 'scarf'], CS, 'Who sold them? <b>The boy with the red scarf</b>.'),
    P(SS, '<b>A bag of warm scarves sat on the table.</b>', ['bag', 'scarves', 'table'], 0, 'What sat there? The <b>bag</b>.'),
    P(SP, '<b>The boys in the lobby counted the money.</b>', ['money', 'lobby', 'counted'], 2, 'The verb is <b>counted</b>.'),
    T('Rabbi Rosen thanked every boy at the sale.', ['thanked', 'every', 'boy', 'at', 'the', 'sale'], CP, 'What did he do? <b>thanked every boy at the sale</b>.'),
    B('Hang the scarves on the rack.', MC, 'A command starts with the verb: <b>Hang the scarves on the rack.</b>', ['should', 'hangs'], { show: S('You should hang the scarves on the rack.') }),
    B('Menachem asked if the coats were warm.', TQ, 'It tells what he asked: <b>Menachem asked if the coats were warm.</b>', ['?'], { show: S('Menachem asked: Are the coats warm?') }),
    W('Who is right?', '<b>The rebbe told us to hang the coats.</b> What kind is it?', ['Yehuda', 'A command. It says hang.'], ['Avrumi', 'A statement. It tells what he said.'], 1, 'It tells what the rebbe said: a <b>statement</b>.', { c: ['Binyamin', 'A question. It asks for help.'] }),
    So('Sort by kind.', KB, [['Ezra asked who baked it.', 0], ['Who baked it?', 1], ['Bake it tonight.', 2], ['What a cake!', 3]], 'Tells: <b>Ezra asked who baked it.</b> Asks: <b>Who baked it?</b> Command: <b>Bake it tonight.</b> Strong feeling: <b>What a cake!</b>')
  ],
  done: { say: 'I can name sentence kinds, subjects and predicates!', pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the rack',
    made: 'Akiva\'s sale notice, fixed', home: 'Say one command and one statement at supper.' }
});
