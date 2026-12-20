/* v2/app/g8-words/ws10.js: Level 8 Word Study, Unit 10 (families: ant gives ance, ent gives ence, and ancy, ency). Code WS.G8.U10.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 9
   and Level 6 Unit 12 (ant, ent). The ending sounds the same; the family word tells which: important gives importance (keep the a),
   confident gives confidence (keep the e), urgent gives urgency. Scene: P5, the debate stage score cards (WS6-2); the scene, its places and the page are in. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 places: [ { x: 36, y: 5, w: 12, h: 12, top: true }, { x: 48, y: 5, w: 12, h: 12, top: true }, { x: 60, y: 5, w: 12, h: 12, top: true } ],
 at: { x: 45, y: 25, w: 34 },
 grows: { pieces: ['/pics/ws6-cut-score.webp'], size: 6, n: 12, path: [[22,60],[78,60],0] } },
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp' } ],
id: 'g8-ws10', skill: 'I can spell ance and ence by the family word.', builds: 'Unit 9: ary, ery and ory', teams: 'ance|ence|ancy|ency',
say: { importance: 'im + por + tance: from important', distance: 'dis + tance: from distant', tolerance: 'tol + er + ance: from tolerant', elegance: 'el + e + gance: from elegant', abundance: 'a + bun + dance: from abundant',
 confidence: 'con + fi + dence: from confident', excellence: 'ex + cel + lence: from excellent', patience: 'pa + tience: from patient', absence: 'ab + sence: from absent', silence: 'si + lence: from silent',
 vacancy: 'va + can + cy: from vacant', urgency: 'ur + gen + cy: from urgent', frequency: 'fre + quen + cy: from frequent', emergency: 'e + mer + gen + cy: from emergent',
 library: 'li + brar + y', bravery: 'brave + ery', muscle: 'mus + cle', symbol: 'sym + bol' },
groups: [
 { blank: 'ance$', bin: 'ance (from ant)', tap: 'ance', tapSay: 'Tap the words that end in ance.', words: ['importance', 'distance', 'tolerance', 'elegance', 'abundance'] },
 { blank: 'ence$', bin: 'ence (from ent)', tap: 'ence', tapSay: 'Tap the words that end in ence.', words: ['confidence', 'excellence', 'patience', 'absence', 'silence'] },
 { blank: '[ae]ncy$', bin: 'ancy or ency', tap: 'ancy or ency', tapSay: 'Tap the words that end in ancy or ency.', words: ['vacancy', 'urgency', 'frequency', 'emergency'] }
],
SENT: {
 importance: 'Rebbi spoke about the ___ of telling the truth.', distance: 'We could see the lighthouse far in the ___.', tolerance: 'A cactus has a high ___ for heat.', elegance: 'Zeidy dressed with ___ for the wedding.', abundance: 'The garden gave us an ___ of tomatoes.',
 confidence: 'He spoke with ___ because he knew the answer.', excellence: 'The school gave him a prize for ___ in math.', patience: 'Waiting in a long line takes ___.', absence: 'After his ___ from school, he caught up on the work.', silence: 'There was total ___ in the library.',
 vacancy: 'The hotel had no ___: every room was full.', urgency: 'The doctor spoke with ___: come right away.', frequency: 'The buses come with great ___: one every five minutes.', emergency: 'Call for help in an ___.'
},
CLUE: { tolerance: 'being able to stand something', abundance: 'a lot, more than enough', excellence: 'being very, very good', vacancy: 'an empty room or job', urgency: 'needing to be done right now', frequency: 'how often something happens' },
RHY: [ ['chance', ['dance', 'glance'], ['chase', 'distance']], ['fence', ['sense', 'tense'], ['fans', 'absence']] ],
warm: [ ['library', 'We borrow books from the library.'], ['bravery', 'He got a medal for his bravery.'] ],
review: [ ['muscle', 'Lifting boxes makes a muscle strong.'], ['symbol', 'A plus sign is a symbol for add.'] ],
heart: [ ['independence', 'The country won its independence.'], ['maintenance', 'The boiler needs maintenance every year.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Say the family word: ant or ent?',
hook: { label: 'ance and ence', title: 'The family word tells.', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 pair: [ { text: 'Eli is <b>confident</b>. He speaks with <b>confidence</b>.', pic: '/pics/ws6-cast-eli.webp', alt: 'Eli talks with a smile' },
         { text: 'Benny is <b>patient</b>. He waits with <b>patience</b>.', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny waits calmly with his book' } ],
 point: 'Ant gives ance. Ent gives ence. Keep the letter of the family word.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">There was total ___ in the library.</p>', opts: ['silance', 'silence'], right: 1, n: 'ence',
 why: 'From silent: ent gives ence. <b>silence</b>.', pay: 'silence!' },
teach: [
 { label: 'ance', title: 'Watch me spell <em>importance</em>.', parts: ['im', 'por', 'tance'], notes: ['The family word is <b>important</b>.', 'Ant gives <b>ance</b>.'], end: 'important, importance.' },
 { label: 'ence', title: 'Now <em>confidence</em>.', parts: ['con', 'fi', 'dence'], notes: ['The family word is <b>confident</b>.', 'Ent gives <b>ence</b>.'], end: 'confident, confidence.' },
 { label: 'cy', title: 'Now <em>emergency</em>.', parts: ['e', 'mer', 'gen', 'cy'], notes: ['The family word is <b>emergent</b>.', 'Ent gives <b>ency</b>.'], end: 'emergent, emergency.' }
],
reteach: { way: 'The pair side by side', teach: [
 { title: '<em>distant</em>, <em>distance</em>.', parts: ['dis', 'tance'], notes: ['Distant has a.', 'So distance has a: <b>ance</b>.'], end: 'Keep the a.' },
 { title: '<em>absent</em>, <em>absence</em>.', parts: ['ab', 'sence'], notes: ['Absent has e.', 'So absence has e: <b>ence</b>.'], end: 'Keep the e.' } ] },
who: { kind: 'who', say: 'How do you spell "abundance"? Who\u2019s right?', show: '<p class="spsent">The garden gave us an ___ of tomatoes.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'abundence' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'abundance' } ], right: 1, c: 'abondance',
 why: 'From abundant: ant gives ance. <b>abundance</b>.', pay: 'Yoni kept the a!', hint: 'Say abundant.' },
we3: { w: 'frequency', hint: 'Say frequent: fre, quen, cy.' },
par: { who: 'Eli', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 text: 'Our debate team won the tournament. Benny spoke with confidance. The judges praised his excellance. Eli waited with great patiance for his turn. The importence of facts was clear. Nobody missed a round; there was not one absense. At the end there was a moment of silance, and then the cheering began.',
 fix: [['confidance', 'confidence'], ['excellance', 'excellence'], ['patiance', 'patience'], ['importence', 'importance'], ['absense', 'absence'], ['silance', 'silence']] },
oops: { say: 'Akiva spelled distance as distence. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'We saw the lighthouse in the <b>distence</b>.', opts: ['From distant: ant gives ance.', 'Distance ends in ency.', 'Distance has a double s.'], right: 0, n: 'ance',
 why: 'distant, <b>distance</b>.', pay: 'Keep the a!', w: 'distance' },
done: { say: 'I can spell ance and ence by the family word!', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards', home: 'Say silent, then silence. Spell both.' }
});
