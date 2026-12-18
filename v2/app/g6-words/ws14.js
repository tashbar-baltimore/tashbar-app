/* v2/app/g6-words/ws14.js: Level 6 Word Study, Unit 14 (endings ment, ity, ship: they make a thing word). Code WS.G6.U14.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 13 (ive, ative and itive).
   New rule: ment and ship add on to a whole word (agree + ment, leader + ship). Ity can change the word: able gives ability,
   curious drops its u: curiosity.
   The sort hides the ending: he hears equip? and picks ment, ity or ship. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
id: 'g6-ws14', skill: 'I can spell words with ment, ity and ship.', builds: 'Unit 13: ive, ative and itive', teams: 'ment|ity|ship',
say: { equipment: 'e + quip + ment', agreement: 'a + gree + ment', excitement: 'ex + cite + ment', payment: 'pay + ment', movement: 'move + ment', argument: 'ar + gu + ment',
 ability: 'a + bil + i + ty', activity: 'ac + tiv + i + ty', reality: 're + al + i + ty', electricity: 'e + lec + tric + i + ty', curiosity: 'cur + i + os + i + ty', generosity: 'gen + er + os + i + ty',
 friendship: 'friend + ship', leadership: 'lead + er + ship', hardship: 'hard + ship', ownership: 'own + er + ship', membership: 'mem + ber + ship', citizenship: 'cit + i + zen + ship',
 ancient: 'an + cient', different: 'dif + fer + ent', talkative: 'talk + ative', positive: 'pos + itive' },
groups: [
 { blank: 'ment$', bin: 'ment', tap: 'ment', tapSay: 'Tap the words spelled with ment.', words: ['equipment', 'agreement', 'excitement', 'payment', 'movement', 'argument'] },
 { blank: 'ity$', bin: 'ity', tap: 'ity', tapSay: 'Tap the words spelled with ity.', words: ['ability', 'activity', 'reality', 'electricity', 'curiosity', 'generosity'] },
 { blank: 'ship$', bin: 'ship', tap: 'ship', tapSay: 'Tap the words spelled with ship.', words: ['friendship', 'leadership', 'hardship', 'ownership', 'membership', 'citizenship'] }
],
SENT: {
 equipment: 'We packed our camping ___.', agreement: 'The boys came to an ___ about the game.', excitement: 'The ___ grew as the bus came.', payment: 'Abba made the last ___ on the car.', movement: 'I saw a ___ in the bushes.', argument: 'The two brothers ended the ___ with a handshake.',
 ability: 'He has the ___ to swim far.', activity: 'Our favorite ___ is baseball.', reality: 'His dream became a ___.', electricity: 'The lamp needs ___ to work.', curiosity: 'His ___ made him ask questions.', generosity: 'We thanked Zeidy for his ___.',
 friendship: 'Their ___ lasted many years.', leadership: 'The captain showed good ___.', hardship: 'The family had a ___ when the store burned.', ownership: 'Write your name to show ___ of the book.', membership: 'He has a ___ in the chess club.', citizenship: 'He got his American ___.'
},
CLUE: { electricity: 'the power that runs lamps and machines', equipment: 'the tools you need for a job', hardship: 'a very hard time', ability: 'being able to do something', payment: 'money you give for something', reality: 'what is real' },
RHY: [ ['electricity', ['simplicity', 'publicity'], ['electric', 'simple']], ['curiosity', ['generosity', 'ferocity'], ['curious', 'cross']], ['ability', ['agility', 'stability'], ['able', 'agile']] ],
warm: [ ['ancient', 'The pyramids are very ancient.'], ['different', 'Each snowflake is different.'] ],
review: [ ['talkative', 'The talkative boy never stops talking.'], ['positive', 'Stay positive and try again.'] ],
heart: [ ['science', 'We did an experiment in science.'], ['cough', 'Cover your mouth when you cough.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Is it ment, ity or ship?',
hook: { label: 'Thing words', title: 'Ment, ity or ship?', pic: '/pics/core-math-ops0409-today.webp', alt: 'Friends share juice boxes on a bench',
 pair: [ { text: 'Good friends share. That is <b>friendship</b>.', pic: '/pics/core-math-ops0409-today.webp', alt: 'Friends share juice boxes on a bench' },
         { text: 'The <b>excitement</b> fills the stadium.', pic: '/pics/core-math-pv0502-today.webp', alt: 'Two boys look out at a huge crowd filling a stadium' } ],
 point: 'These endings make a thing word. Ment and ship add on. Ity can change the word.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The lamp needs ___ to work.</p>', opts: ['electricety', 'electricity'], right: 1, n: 'electricity',
 why: 'electric + ity: <b>electricity</b>.', pay: 'electricity!' },
teach: [
 { label: 'ment', title: 'Watch me spell <em>agreement</em>.', parts: ['agree', 'ment'], notes: ['Agree is a whole word.', 'Add <b>ment</b>. Agree keeps all its letters.'], end: 'agree + ment: agreement.' },
 { label: 'ity', title: 'Now <em>curiosity</em>.', parts: ['curios', 'ity'], notes: ['Curious drops its u.', 'Then add <b>ity</b>.'], end: 'curios + ity: curiosity.' },
 { label: 'ship', title: 'Now <em>leadership</em>.', parts: ['leader', 'ship'], notes: ['Leader is a whole word.', 'Add <b>ship</b>.'], end: 'leader + ship: leadership.' }
],
who: { kind: 'who', say: 'How do you spell "ability"? Who’s right?', show: '<p class="spsent">He has the ___ to swim far.</p>',
 opts: [ { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'ability' }, { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'ablity' } ], right: 0, c: 'abillity',
 why: 'Able changes to abil: abil + ity. <b>ability</b>.', pay: 'Avi changed able to abil!', hint: 'Able changes to abil.' },
we3: { w: 'citizenship', hint: 'It is citizen, then ship.' },
par: { who: 'Ari', pic: '/pics/core-math-ops0409-today.webp', alt: 'Friends share juice boxes on a bench',
 text: 'Our class went on a trip. The excitment was huge! We packed our equipmint. Each boy had a job, so there was no arguement. Our rebbe showed great leadershipp. It was the best activety of the year. Our frendship grew too.',
 fix: [['excitment', 'excitement'], ['equipmint', 'equipment'], ['arguement', 'argument'], ['leadershipp', 'leadership'], ['activety', 'activity'], ['frendship', 'friendship']] },
oops: { say: 'Dovid spelled generosity as generousity. Why is it wrong?', pic: '/pics/core-f-cast-dovid.webp', alt: 'Dovid',
 wrote: 'We thanked Zeidy for his <b>generousity</b>.', opts: ['Generous drops its u: generosity.', 'Generosity starts with j.', 'Generosity ends in ment.'], right: 0, n: 'o',
 why: 'generos + ity: <b>generosity</b>.', pay: 'The u drops!', w: 'generosity' },
done: { say: 'I can spell ment, ity and ship words!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Find some equipment at home. Spell equipment and friendship.' }
});
