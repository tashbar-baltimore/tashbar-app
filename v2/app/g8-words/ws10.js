/* v2/app/g8-words/ws10.js: Level 8 Word Study, Unit 10 (families: ant gives ance, ent gives ence, and ancy, ency). Code WS.G8.U10.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 9
   and Level 6 Unit 12 (ant, ent). The ending sounds the same; the family word tells which: important gives importance (keep the a),
   confident gives confidence (keep the e), urgent gives urgency. Scene: P5, the debate stage score cards (WS6-2); the scene, its places and the page are in. Engine: ../g2-words/ws-unit.js.
   New rule: Ant words give ance: important, importance. Ent words give ence: confident, confidence. Urgent gives urgency. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 places: [ { x: 36, y: 5, w: 12, h: 12, top: true }, { x: 48, y: 5, w: 12, h: 12, top: true }, { x: 60, y: 5, w: 12, h: 12, top: true } ],
 at: { x: 45, y: 25, w: 34 },
 grows: { pieces: ['/pics/ws6-cut-score.webp'], size: 6, n: 12, path: [[22,60],[78,60],0] } },
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp' } ],
todayPair: true,
id: 'g8-ws10', skill: 'I can spell ance and ence words.', builds: 'Unit 9: ary, ery and ory', teams: 'ance|ence|ancy|ency',
say: { importance: 'import + ance: from important', distance: 'dist + ance: from distant', tolerance: 'toler + ance: from tolerant', elegance: 'eleg + ance: from elegant', abundance: 'abund + ance: from abundant',
 confidence: 'confid + ence: from confident', excellence: 'excell + ence: from excellent', patience: 'pati + ence: from patient', absence: 'abs + ence: from absent', silence: 'sil + ence: from silent',
 vacancy: 'vac + ancy: from vacant', urgency: 'urg + ency: from urgent', frequency: 'frequ + ency: from frequent', emergency: 'emerg + ency',
 library: 'li + brar + y', bravery: 'brave + ery', muscle: 'mus + cle', symbol: 'sym + bol' },
groups: [
 { blank: 'ance$', bin: 'ance (from ant)', tap: 'ance', tapSay: 'Tap the words that end in ance.', words: ['importance', 'distance', 'tolerance', 'elegance', 'abundance'] },
 { blank: 'ence$', bin: 'ence (from ent)', tap: 'ence', tapSay: 'Tap the words that end in ence.', words: ['confidence', 'excellence', 'patience', 'absence', 'silence'] },
 { blank: '[ae]ncy$', bin: 'ancy or ency', tap: 'ancy or ency', tapSay: 'Tap the words ending in ancy or ency.', words: ['vacancy', 'urgency', 'frequency', 'emergency'] }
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
heart: [ ['maintenance', 'The boiler needs maintenance every year.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Does it come from an ant or ent word?',
hook: { label: 'ance and ence', title: 'Look at the word it comes from.', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 pair: [ { text: 'Eli is <b>confident</b>. He speaks with <b>confidence</b>.', pic: '/pics/ws6-cast-eli.webp', alt: 'Eli talks with a smile' },
         { text: 'Benny is <b>patient</b>. He waits with <b>patience</b>.', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny waits calmly with his book' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">There was total ___ in the library.</p>', opts: ['silance', 'silence'], right: 1, n: 'ence',
 why: 'From silent: ent gives ence. <b>silence</b>.', pay: 'silence!' },
teach: [
 { label: 'ance', title: 'Watch me spell <em>importance</em>.', parts: ['import', 'ance'], notes: ['It comes from <b>important</b>.', 'Ant gives <b>ance</b>.'], end: 'important, importance.' },
 { label: 'ence', title: 'Now <em>confidence</em>.', parts: ['confid', 'ence'], notes: ['It comes from <b>confident</b>.', 'Ent gives <b>ence</b>.'], end: 'confident, confidence.' },
 { label: 'cy', title: 'Now <em>urgency</em>.', parts: ['urg', 'ency'], notes: ['It comes from <b>urgent</b>.', 'Ent gives <b>ency</b>.'], end: 'urgent, urgency.' }
],
reteach: { way: 'The pair side by side', teach: [
 { title: '<em>distant</em>, <em>distance</em>.', parts: ['dis', 'tance'], notes: ['Distant has a.', 'So distance has a: <b>ance</b>.'], end: 'Keep the a.' },
 { title: '<em>absent</em>, <em>absence</em>.', parts: ['ab', 'sence'], notes: ['Absent has e.', 'So absence has e: <b>ence</b>.'], end: 'Keep the e.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">The garden gave us an ___ of tomatoes.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'abundence' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'abundance' } ], right: 1, c: 'abondance',
 why: 'From abundant: ant gives ance. <b>abundance</b>.', pay: 'Yoni kept the a!', hint: 'Say abundant.' },
we3: { w: 'frequency', hint: 'Say frequent: fre, quen, cy.' },
par: { who: 'Eli', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 text: 'Our debate team won the tournament. Benny spoke with confidance. The judges praised his excellance. Eli waited with great patiance for his turn. The importence of facts was clear. Nobody missed a round; there was not one absense. At the end there was a moment of silance, and then the cheering began.',
 fix: [['confidance', 'confidence'], ['excellance', 'excellence'], ['patiance', 'patience'], ['importence', 'importance'], ['absense', 'absence'], ['silance', 'silence']] },
oops: { say: 'Akiva spelled distance as distence. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'We saw the lighthouse in the <b>distence</b>.', opts: ['From distant: ant gives ance.', 'From distent: ent gives ence.', 'It ends in ency: distency.'], right: 0, n: 'ance',
 why: 'distant, <b>distance</b>.', pay: 'Keep the a!', w: 'distance' },
done: { say: 'I can spell ance and ence words!', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards', home: 'Say silent, then silence. Spell both.' }
});
