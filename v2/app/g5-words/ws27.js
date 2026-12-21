/* v2/app/g5-words/ws27.js: Grade 5 Word Study, Unit 27 (Number prefixes uni-, bi-, tri-, cent-). Code WS.G5.U27.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 27: her skill and all 20 words (tripod triplet unicorn uniform unison biweekly triple bicycle tricycle unicycle triangle bisect trio unify centipede centimeter century binoculars universe university); review cereal terrace atlas bilingual trilogy.
   New rule: a number prefix tells how many: uni = one, bi = two, tri = three, cent = a hundred. Spell the prefix, then the rest.
   The sort hides the prefix (bicycle, tricycle, unicycle all show '?cycle'): he hears the word and picks the number. universe and university stay out of the sort (their 'one' is hard to see). Builds on: Unit 23. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws27', skill: 'I can spell words with number prefixes.', builds: 'Unit 23: prefixes', teams: 'uni|bi|tri|cent|cy|ure',
today: 'Spell words with uni, bi, tri, cent.',
scene: { pic: '/pics/ws5-u27-bikeshop.webp', alt: 'Binyamin and the shop owner by a rack with a unicycle, a bicycle and a tricycle, three blank tags hanging below',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 44, y: 62, w: 15, h: 16 }, { x: 58, y: 62, w: 15, h: 16 }, { x: 72, y: 62, w: 15, h: 16 }, { x: 13, y: 52, w: 15, h: 16 }],
 at: { x: 60, y: 52, w: 40 },
 grows: { pieces: ['/pics/ws5-u27-wheel.webp'], size: 5, n: 8, path: [[30,94], [80,94], 0] } },
say: { unicorn: 'uni + corn', uniform: 'uni + form', unison: 'uni + son', unicycle: 'uni + cycle', unify: 'uni + fy', universe: 'uni + verse', university: 'uni + ver + si + ty',
 biweekly: 'bi + week + ly', bicycle: 'bi + cycle', bisect: 'bi + sect', binoculars: 'bi + noc + u + lars',
 tripod: 'tri + pod', triplet: 'tri + plet', triple: 'tri + ple', tricycle: 'tri + cycle', triangle: 'tri + angle', trio: 'tri + o',
 centipede: 'cent + i + pede', centimeter: 'cent + i + meter (a hundred make a meter)', century: 'cent + ur + y',
 transport: 'trans + port', inspect: 'in + spect', cereal: 'cer + e + al', bilingual: 'bi + lin + gual' },
groups: [
 { blank: '^uni', bin: 'uni: one', tap: 'uni (one)', tapSay: 'Tap words whose first part means one.', words: ['unicorn', 'uniform', 'unison', 'unicycle', 'unify'] },
 { blank: '^bi', bin: 'bi: two', tap: 'bi (two)', tapSay: 'Tap words whose first part means two.', words: ['biweekly', 'bicycle', 'bisect', 'binoculars'] },
 { blank: '^tri', bin: 'tri: three', tap: 'tri (three)', tapSay: 'Tap words whose first part means three.', words: ['tripod', 'triplet', 'triple', 'tricycle', 'triangle', 'trio'] },
 { blank: '^cent', bin: 'cent: a hundred', tap: 'cent (a hundred)', tapSay: 'Tap the words with cent: a hundred.', words: ['centipede', 'centimeter', 'century'] }
],
SENT: {
 unicorn: 'A ___ is a horse with one horn in old stories.', uniform: 'Wear your school ___.', unison: 'We sang the song in ___.', unicycle: 'He rode a ___ with one wheel.', unify: 'A good leader can ___ the class.',
 universe: 'Hashem made the whole ___.', university: 'My uncle learns at a ___.',
 biweekly: 'The ___ paper comes every two weeks.', bicycle: 'I ride my ___ to shul.', bisect: 'A line can ___ a circle.', binoculars: 'Zeidy looked at the birds with ___.',
 tripod: 'The camera stood on a ___.', triplet: 'Each ___ had the same red coat.', triple: 'He hit a ___ in the game.', tricycle: 'My little brother rides a ___.', triangle: 'A ___ has three sides.', trio: 'A ___ of birds sat on the fence.',
 centipede: 'A ___ crawled under the rock.', centimeter: 'The bug is one ___ long.', century: 'The shul is a ___ old.'
},
CLUE: { bisect: 'to cut into two equal parts', unison: 'all together, as one', tripod: 'a stand with three legs', century: 'one hundred years', unify: 'to make into one', biweekly: 'every two weeks' },
RHY: [ ['horn', ['unicorn', 'popcorn'], ['uniform', 'tripod']], ['storm', ['uniform', 'form'], ['unicorn', 'trio']], ['nurse', ['universe', 'verse'], ['unison', 'bisect']] ],
warm: [ ['transport', 'Trucks transport food.'], ['inspect', 'Abba will inspect the sukkah.'] ],
review: [ ['cereal', 'I eat cereal with milk.'], ['bilingual', 'My cousin is bilingual.'] ],
heart: [ ['hundred', 'A hundred boys came to the siyum.'], ['thousand', 'The plane flew a thousand miles.'] ],
sortSay: 'Sort by the number.', sortHint: 'Tap 🔊. One, two, three, or a hundred?',
hook: { label: 'The bicycle', title: 'How many?', pic: '/pics/bicycle-at-rack.webp', alt: 'A bicycle with orange wheels parked at a bike rack',
 pair: [ { text: 'A <b>bicycle</b> has two wheels.' },
         { text: 'A <b>tricycle</b> has three wheels.' } ],
 point: 'Bi means two. Tri means three. The prefix tells you how many.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">I ride my ___ to shul.</p>', opts: ['bycycle', 'bicycle'], right: 1, n: 'bicycle',
 why: 'The prefix bi means two: <b>bicycle</b>.', pay: 'bicycle!' },
teach: [
 { label: 'bi', title: 'Watch me spell <em>bicycle</em>.', parts: ['bi', 'cycle'], notes: ['Prefix: <b>bi</b>, two. Spell it b, i.', 'Then <b>cycle</b>: c, y, c, l, e.'], end: 'bi + cycle: bicycle. Two wheels.' },
 { label: 'tri', title: 'Now <em>triangle</em>.', parts: ['tri', 'angle'], notes: ['Prefix: <b>tri</b>, three.', 'Then <b>angle</b>, a corner.'], end: 'tri + angle: triangle. Three corners.' },
 { label: 'cent', title: 'Now <em>century</em>.', parts: ['cent', 'ury'], notes: ['Prefix: <b>cent</b>, a hundred. Write c, not s!', 'Then <b>ury</b>.'], end: 'cent + ury: century. A hundred years. A hundred centimeters make a meter.' }
],
who: { kind: 'who', say: 'How do you spell "binoculars"? Who’s right?', show: '<p class="spsent">Zeidy looked at the birds with ___.</p>',
 opts: [ { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'binoculars' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'bynoculars' } ], right: 0, c: 'binoculers',
 why: 'The prefix bi means two: two eyes, <b>binoculars</b>.', pay: 'Chaim spelled bi!', hint: 'Two eyepieces: which prefix?' },
we3: { w: 'tricycle', hint: 'It is tri, then cycle.' },
par: { who: 'Yehuda', pic: '/pics/old-binoculars-on-books.webp', alt: 'Old binoculars resting on a stack of books',
 text: 'I looked through Zeidy’s binoculers. A boy rode by on a unicicle. His brother rode a tricycal. A centapede crawled on the path. Three birds sang like a treo. The roof was a triangel.',
 fix: [['binoculers', 'binoculars'], ['unicicle', 'unicycle'], ['tricycal', 'tricycle'], ['centapede', 'centipede'], ['treo', 'trio'], ['triangel', 'triangle']] },
oops: { say: 'Avi spelled century as sentury. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'The shul is a <b>sentury</b> old.', opts: ['The prefix cent means a hundred: c, not s.', 'Century has two n’s.', 'Century ends in ey.'], right: 0, n: 'c',
 why: 'cent + ury: <b>century</b>.', pay: 'Cent starts with c!', w: 'century' },
done: { say: 'I can spell number prefixes!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
