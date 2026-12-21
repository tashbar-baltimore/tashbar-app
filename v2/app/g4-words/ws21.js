/* v2/app/g4-words/ws21.js: Grade 4 Word Study, Unit 21 (Closed syllables). Code WS.G4.U21.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 21: her skill and words (blanket foggy planner summer traffic blossom fossil plastic swallow welcome).
   Added (same pattern, until the full list is in): napkin, basket. Our own sentences.
   New rule: a closed syllable ends with a consonant, so its vowel is most often short. With two consonants in the middle, split between them:
   sum · mer, blan · ket. Hear only one sound in the middle? It is often a double letter (summer). Builds on: Unit 16 (doubling). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws21', skill: 'I can spell words like rabbit, part by part.', builds: 'Unit 16: doubling before ed and ing', teams: 'ow|er|ck',
say: { skipping: 'skip · ping', until: 'un · til', button: 'but · ton', rabbit: 'rab · bit', foggy: 'fog · gy', planner: 'plan · ner', summer: 'sum · mer', traffic: 'traf · fic', blossom: 'blos · som', fossil: 'fos · sil', swallow: 'swal · low',
 blanket: 'blan · ket', plastic: 'plas · tic', welcome: 'wel · come', napkin: 'nap · kin', basket: 'bas · ket' },
groups: [
 { blank: '([b-df-hj-np-tv-z])\\1', bin: 'double letter', tap: 'a double letter', words: ['foggy', 'planner', 'summer', 'traffic', 'blossom', 'fossil', 'swallow'] },
 { blank: '(?<=[aeiou])[^aeiou]{2}(?=[aeiou])', bin: 'two different letters', tap: 'no double letter', words: ['blanket', 'plastic', 'welcome', 'napkin', 'basket'] }
],
SENT: {
 foggy: 'It was too ___ to see the road.', planner: 'I write my homework in my ___.', summer: 'We go to camp in the ___.', traffic: 'The bus was stuck in ___.', blossom: 'The apple trees ___ in spring.', fossil: 'We found a shell ___ in the rock.', swallow: 'Chew your food before you ___.',
 blanket: 'Bubby gave me a warm ___.', plastic: 'Put the cups in a ___ bag.', welcome: 'We ___ guests on Shabbos.', napkin: 'Wipe your hands with a ___.', basket: 'Put the apples in the ___.'
},
CLUE: { fossil: 'a shape of a long-ago animal in stone', traffic: 'many cars on the road', swallow: 'to make food go down your throat', blossom: 'to grow flowers', planner: 'a book to plan your days', welcome: 'to greet someone kindly' },
RHY: [ ['drummer', ['summer', 'plumber'], ['swimmer', 'basket']], ['soggy', ['foggy', 'froggy'], ['saggy', 'napkin']], ['scanner', ['planner', 'manner'], ['sooner', 'fossil']], ['hollow', ['swallow', 'follow'], ['hallway', 'plastic']], ['fantastic', ['plastic', 'elastic'], ['fanatic', 'basket']] ],
warm: [ ['caught', 'Eli caught the ball.'], ['small', 'A mouse is small.'] ],
review: [ ['skipping', 'We went skipping.'], ['enjoy', 'I enjoy learning.'] ],
heart: [ ['busy', 'The shop is busy.'], ['been', 'I have been there.'], ['does', 'He does his work.'] ],
/* THE SCENE (WS4): Dovid\u2019s model railroad (order WS4-1 #21). Words with a double letter in the middle go to one side of the track, two different letters to the other; he writes each word above the train. */
scene: { pic: '/pics/ws4-sc-model-railroad.webp', alt: 'Dovid and Avrumi kneel by a model railroad in the basement: a little train, empty cars, a tunnel',
 places: [ { x: 64, y: 66, w: 26, h: 22 }, { x: 88, y: 72, w: 22, h: 22 } ],
 at: { x: 74, y: 28, w: 46 },
 grows: { pieces: ['/pics/ws-w-fossil.webp', '/pics/ws-w-blanket.webp', '/pics/ws-w-napkin.webp', '/pics/ws-w-basket.webp'], size: 7, n: 8, path: [[60,95],[95,95],0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word by the track.', sortHint: 'Clap it. One sound or two in the middle?',
hook: { label: 'The model railroad', title: 'Split between the two middle letters.', pic: '/pics/ws4-sc-model-railroad.webp', alt: 'Dovid and Avrumi kneel by a model railroad in the basement: a little train, empty cars, a tunnel',
 pair: [ { text: 'The tree will <b>blossom</b>.', pic: '/pics/blossoming-tree-on-hill.webp', alt: 'A tree covered with pale pink flowers on a green hill' },
         { text: 'We filled a <b>basket</b>.', pic: '/pics/ws-w-basket.webp', alt: 'A woven picnic basket' } ],
 point: 'Two letters in the middle, not vowels? Split between them: blos · som, bas · ket.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We go to camp in the ___.</p>', opts: ['sumer', 'summer'], right: 1, n: 'summer',
 why: 'sum · mer: the first part ends with m. <b>Summer</b>.', pay: 'sum · mer!' },
teach: [
 { label: 'split', title: 'Watch me spell <em>blanket</em>.', parts: ['blan', 'ket'], notes: ['Clap the first part: <b>blan</b>. It ends with n, so the a is short.', 'Clap the next part: <b>ket</b>.'], end: 'blan · ket: blanket.', we: { w: 'napkin', hint: 'nap, then kin.' } },
 { label: 'double', title: 'Now <em>traffic</em>.', parts: ['traf', 'fic'], notes: ['First part: <b>traf</b>. Short a. Then f.', 'Next part: <b>fic</b>. It starts with f too!'], end: 'traf · fic: two f’s.', we: { w: 'summer', hint: 'sum, then mer. Two m’s.' } },
 { label: 'double', title: 'Now <em>fossil</em>.', parts: ['fos', 'sil'], notes: ['First part: <b>fos</b>. Short o. Then s.', 'Next part: <b>sil</b>.'], end: 'fos · sil: fossil.', we: { w: 'blossom', hint: 'blos, then som. Two s’s.' } }
],
who: { kind: 'who', say: 'How do you spell "plastic"? Who’s right?', show: '<p class="spsent">Put the cups in a ___ bag.</p>',
 opts: [ { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'plastic' }, { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'plasstic' } ], right: 0, c: 'plastik',
 why: 'plas · tic: two different letters in the middle, s and t.', pay: 'Yehuda split it right!', hint: 'Clap it: plas-tic.' },
we3: { w: 'basket', hint: 'Spell it: bas, then ket.' },
par: { who: 'Dovid', pic: '/pics/blossoming-tree-on-hill.webp', alt: 'A tree with pink flowers on a hill',
 text: 'This sumer we went on a picnic. The morning was fogy. We drove through trafic. I spread a blankit on the grass. I found a fosil by a tree. The trees were in blosom.',
 fix: [['sumer', 'summer'], ['fogy', 'foggy'], ['trafic', 'traffic'], ['blankit', 'blanket'], ['fosil', 'fossil'], ['blosom', 'blossom']] },
oops: { say: 'Tzvi Hirsch spelled welcome as wellcome. Why is it wrong?', pic: '/pics/core-c45-cast-tzvi.webp', alt: 'Tzvi Hirsch',
 wrote: 'We <b>wellcome</b> guests on Shabbos.', opts: ['wel · come: one l.', 'Welcome has two m’s.', 'Welcome ends with um.'], right: 0, n: 'wel',
 why: 'Clap it: wel · come. Only one l: <b>welcome</b>.', pay: 'One l!', w: 'welcome' },
done: { say: 'I can spell words like rabbit!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
