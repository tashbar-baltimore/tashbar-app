/* v2/app/g6-words/ws14.js: Level 6 Word Study, Unit 14 (endings ment, ity, ship: they make a thing word). Code WS.G6.U14.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 13 (ive, ative and itive).
   New rule: ment and ship add on to a whole word (agree + ment, leader + ship). Ity can change the word: able gives ability,
   curious drops its u: curiosity.
   The sort hides the ending: he hears equip? and picks ment, ity or ship. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 places: [ { x: 36, y: 5, w: 12, h: 12, top: true }, { x: 48, y: 5, w: 12, h: 12, top: true }, { x: 60, y: 5, w: 12, h: 12, top: true } ],
 at: { x: 45, y: 25, w: 34 },
 grows: { pieces: ['/pics/ws6-cut-score.webp'], size: 6, n: 12, path: [[22,60],[78,60],0] } },
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g6-ws14', skill: 'I can spell words with ment, ity and ship.', builds: 'Unit 13: ive, ative and itive', teams: 'ment|ity|ship',
say: { equipment: 'e + quip + ment', agreement: 'a + gree + ment', excitement: 'ex + cite + ment', payment: 'pay + ment', movement: 'move + ment', amusement: 'a + muse + ment',
 ability: 'a + bil + i + ty', activity: 'ac + tiv + i + ty', reality: 're + al + i + ty', electricity: 'e + lec + tric + i + ty', curiosity: 'cur + i + os + i + ty', generosity: 'gen + er + os + i + ty',
 friendship: 'friend + ship', leadership: 'lead + er + ship', hardship: 'hard + ship', ownership: 'own + er + ship', membership: 'mem + ber + ship', citizenship: 'cit + i + zen + ship',
 ancient: 'an + cient', different: 'dif + fer + ent', creative: 'cre + ative', positive: 'pos + itive' },
groups: [
 { blank: 'ment$', bin: 'ment', tap: 'ment', tapSay: 'Tap the words spelled with ment.', words: ['equipment', 'agreement', 'excitement', 'payment', 'movement', 'amusement'] },
 { blank: 'ity$', bin: 'ity', tap: 'ity', tapSay: 'Tap the words spelled with ity.', words: ['ability', 'activity', 'reality', 'electricity', 'curiosity', 'generosity'] },
 { blank: 'ship$', bin: 'ship', tap: 'ship', tapSay: 'Tap the words spelled with ship.', words: ['friendship', 'leadership', 'hardship', 'ownership', 'membership', 'citizenship'] }
],
SENT: {
 equipment: 'We packed our camping ___.', agreement: 'The boys came to an ___ about the game.', excitement: 'The ___ grew as the bus came.', payment: 'Abba made the last ___ on the car.', movement: 'I saw a ___ in the bushes.', amusement: 'The puppet show was for our ___.',
 ability: 'He has the ___ to swim far.', activity: 'Our favorite ___ is baseball.', reality: 'His dream became a ___.', electricity: 'The lamp needs ___ to work.', curiosity: 'His ___ made him ask questions.', generosity: 'We thanked Zeidy for his ___.',
 friendship: 'Their ___ lasted many years.', leadership: 'The captain showed good ___.', hardship: 'The family had a ___ when Abba lost his job.', ownership: 'Write your name to show ___ of the book.', membership: 'He has a ___ in the chess club.', citizenship: 'He got his American ___.'
},
CLUE: { electricity: 'the power that runs lamps and machines', equipment: 'the tools you need for a job', hardship: 'a very hard time', ability: 'being able to do something', payment: 'money you give for something', reality: 'what is real' },
RHY: [ ['pay', ['day', 'play'], ['payment', 'pie']], ['ship', ['chip', 'trip'], ['shop', 'friendship']], ['friend', ['bend', 'send'], ['fried', 'friendship']] ],
warm: [ ['ancient', 'The pyramids are very ancient.'], ['different', 'Each snowflake is different.'] ],
review: [ ['creative', 'He made a creative card for Bubby.'], ['positive', 'Stay positive and try again.'] ],
heart: [ ['science', 'We did an experiment in science.'], ['cough', 'Cover your mouth when you cough.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Is it ment, ity or ship?',
hook: { label: 'Thing words', title: 'Ment, ity or ship?', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 pair: [ { text: 'Five boys work as one. That is <b>friendship</b>.', pic: '/pics/ws6-sc-headline.webp', alt: 'Five boys work together at a headline board' },
         { text: 'The <b>excitement</b> fills the hall.', pic: '/pics/ws6-sc-election.webp', alt: 'Boys walk down a busy hallway on election day' } ],
 point: 'These endings make a thing word. Ment and ship add on. Ity can change the word.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The lamp needs ___ to work.</p>', opts: ['electricety', 'electricity'], right: 1, n: 'electricity',
 why: 'electric + ity: <b>electricity</b>.', pay: 'electricity!' },
teach: [
 { label: 'ment', title: 'Watch me spell <em>agreement</em>.', parts: ['agree', 'ment'], notes: ['Agree is a whole word.', 'Add <b>ment</b>. Agree keeps all its letters.'], end: 'agree + ment: agreement.' },
 { label: 'ity', title: 'Now <em>curiosity</em>.', parts: ['curios', 'ity'], notes: ['Curious drops its u.', 'Then add <b>ity</b>.'], end: 'curios + ity: curiosity.' },
 { label: 'ship', title: 'Now <em>leadership</em>.', parts: ['leader', 'ship'], notes: ['Leader is a whole word.', 'Add <b>ship</b>.'], end: 'leader + ship: leadership.' }
],
who: { kind: 'who', say: 'How do you spell "ability"? Who’s right?', show: '<p class="spsent">He has the ___ to swim far.</p>',
 opts: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'ability' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'ablity' } ], right: 0, c: 'abillity',
 why: 'Able changes to abil: abil + ity. <b>ability</b>.', pay: 'Akiva changed able to abil!', hint: 'Able changes to abil.' },
we3: { w: 'citizenship', hint: 'It is citizen, then ship.' },
par: { who: 'Ari', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 text: 'Our class went on a trip. The excitment was huge! We packed our equipmint. The rides gave us lots of amusment. Our Rebbi showed great leadershipp. It was the best activety of the year. Our frendship grew too.',
 fix: [['excitment', 'excitement'], ['equipmint', 'equipment'], ['amusment', 'amusement'], ['leadershipp', 'leadership'], ['activety', 'activity'], ['frendship', 'friendship']] },
oops: { say: 'Benny spelled generosity as generousity. Why is it wrong?', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny',
 wrote: 'We thanked Zeidy for his <b>generousity</b>.', opts: ['Generous drops its u: generosity.', 'Generosity starts with j.', 'Generosity ends in ment.'], right: 0, n: 'o',
 why: 'generos + ity: <b>generosity</b>.', pay: 'The u drops!', w: 'generosity' },
done: { say: 'I can spell ment, ity and ship words!', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards', home: 'Find some equipment at home. Spell equipment and friendship.' }
});
