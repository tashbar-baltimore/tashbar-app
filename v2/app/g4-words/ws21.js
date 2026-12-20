/* v2/app/g4-words/ws21.js: Grade 4 Word Study, Unit 21 (Closed syllables). Code WS.G4.U21.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 21: her skill and words (blanket foggy planner summer traffic blossom fossil plastic swallow welcome).
   Added (same pattern, until the full list is in): napkin, basket. Our own sentences.
   New rule: a closed syllable ends with a consonant, so its vowel is most often short. With two consonants in the middle, split between them:
   sum · mer, blan · ket. Hear only one sound in the middle? It is often a double letter (summer). Builds on: Unit 16 (doubling). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws21', skill: 'I can spell words with closed syllables.', builds: 'Unit 16: doubling before ed and ing', teams: 'ow|er|ck',
say: { skipping: 'skip · ping', until: 'un · til', button: 'but · ton', rabbit: 'rab · bit', foggy: 'fog · gy', planner: 'plan · ner', summer: 'sum · mer', traffic: 'traf · fic', blossom: 'blos · som', fossil: 'fos · sil', swallow: 'swal · low',
 blanket: 'blan · ket', plastic: 'plas · tic', welcome: 'wel · come', napkin: 'nap · kin', basket: 'bas · ket' },
groups: [
 { blank: '([b-df-hj-np-tv-z])\\1', bin: 'double letter', tap: 'a double letter', words: ['foggy', 'planner', 'summer', 'traffic', 'blossom', 'fossil', 'swallow'] },
 { blank: '(?<=[aeiou])[^aeiou]{2}(?=[aeiou])', bin: 'two different', tap: 'no double letter', words: ['blanket', 'plastic', 'welcome', 'napkin', 'basket'] }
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
sortSay: 'Sort by the middle letters.', sortHint: 'Clap it. One sound or two in the middle?',
hook: { label: 'Spring', title: 'Split between the two middle letters.', pic: '/pics/blossoming-tree-on-hill.webp', alt: 'A tree covered with pale pink flowers on a green hill',
 pair: [ { text: 'The tree will <b>blossom</b>.', pic: '/pics/blossoming-tree-on-hill.webp', alt: 'A tree covered with pale pink flowers on a green hill' },
         { text: 'We filled a <b>basket</b>.', pic: '/pics/ws-w-basket.webp', alt: 'A woven picnic basket' } ],
 point: 'Two letters in the middle, not vowels? Split between them: blos · som, bas · ket.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We go to camp in the ___.</p>', opts: ['sumer', 'summer'], right: 1, n: 'summer',
 why: 'sum · mer: the first part ends with m. <b>Summer</b>.', pay: 'sum · mer!' },
teach: [
 { label: 'split', title: 'Watch me spell <em>blanket</em>.', parts: ['blan', 'ket'], notes: ['Clap the first part: <b>blan</b>. It ends with n, so the a is short.', 'Clap the next part: <b>ket</b>.'], end: 'blan · ket: blanket.' },
 { label: 'double', title: 'Now <em>traffic</em>.', parts: ['traf', 'fic'], notes: ['First part: <b>traf</b>. Short a, closed by f.', 'Next part: <b>fic</b>. It starts with f too!'], end: 'traf · fic: two f’s.' },
 { label: 'double', title: 'Now <em>fossil</em>.', parts: ['fos', 'sil'], notes: ['First part: <b>fos</b>. Short o, closed by s.', 'Next part: <b>sil</b>.'], end: 'fos · sil: fossil.' }
],
who: { kind: 'who', say: 'How do you spell "plastic"? Who’s right?', show: '<p class="spsent">Put the cups in a ___ bag.</p>',
 opts: [ { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'plastic' }, { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'plasstic' } ], right: 0, c: 'plastik',
 why: 'plas · tic: two different letters in the middle, s and t.', pay: 'Shmuli split it right!', hint: 'Clap it: plas-tic.' },
we3: { w: 'basket', hint: 'Spell it: bas, then ket.' },
par: { who: 'Yossi', pic: '/pics/blossoming-tree-on-hill.webp', alt: 'A tree with pink flowers on a hill',
 text: 'This sumer we went on a picnic. The morning was fogy. We drove through trafic. I spread a blankit on the grass. I found a fosil by a tree. The trees were in blosom.',
 fix: [['sumer', 'summer'], ['fogy', 'foggy'], ['trafic', 'traffic'], ['blankit', 'blanket'], ['fosil', 'fossil'], ['blosom', 'blossom']] },
oops: { say: 'Avi spelled welcome as wellcome. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'We <b>wellcome</b> guests on Shabbos.', opts: ['wel · come: one l.', 'Welcome has two m’s.', 'Welcome ends with um.'], right: 0, n: 'wel',
 why: 'Clap it: wel · come. Only one l: <b>welcome</b>.', pay: 'One l!', w: 'welcome' },
done: { say: 'I can spell closed syllables!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
