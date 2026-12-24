/* v2/app/g5-words/ws14.js: Grade 5 Word Study, Unit 14 (Consonant + le syllables, and /ul/ spelled al, el). Code WS.G5.U14.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 14: her skill and all 20 words (stable saddle table noble cattle stumble terrible beetle kettle eagle royal cripple (shown as ripple: same pattern; cripple reads as a hurtful word on a card) hospital legal label vocal journal medal several sample); review entertain encounter southern impossible people.
   New rule: a consonant + le is always the last syllable: ta · ble, sad · dle. A long vowel before it stays open (one consonant); a short vowel needs two consonants (dd, tt, mb, mp).
   /ul/ at the end can also be al or el (royal, label): learn those. terrible (three parts) is spelled in the "We do" step, not sorted. Builds on: Unit 11. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws14', skill: 'I can spell words that end in le, al or el.', builds: 'Unit 11: open syllables', teams: 'ea|ee|our|al|el|le',
scene: { pic: '/pics/ws1-scene-barn.webp', alt: 'A red barn with a blank board and three empty stalls; a farmer and two boys at the fence',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each ending pile goes into its own stall; he spells each word on the board above the stalls; a piece is added with each first-try right answer */
 places: [{ x: 43, y: 56, w: 19, h: 26 }, { x: 62, y: 56, w: 19, h: 26 }, { x: 81, y: 56, w: 19, h: 26 }],
 at: { x: 62, y: 29, w: 40 },
 grows: { pieces: ['/pics/ws-w-saddle.webp', '/pics/ws-w-cattle.webp', '/pics/ws-w-hay.webp'], size: 7, n: 8, path: [[44,80],[96,80],0] } },
say: { stable: 'sta · ble (open: long a)', table: 'ta · ble (open: long a)', noble: 'no · ble (open: long o)', beetle: 'bee · tle (ee)', eagle: 'ea · gle (ea)',
 saddle: 'sad · dle (short a: dd)', cattle: 'cat · tle (short a: tt)', stumble: 'stum · ble (short u: mb)', kettle: 'ket · tle (short e: tt)', ripple: 'rip · ple (short i: pp)', sample: 'sam · ple (short a: mp)',
 royal: 'roy · al (ends with al)', hospital: 'hos · pi · tal (ends with al)', legal: 'le · gal (ends with al)', label: 'la · bel (ends with el)', vocal: 'vo · cal (ends with al)', journal: 'jour · nal (our says /er/; ends with al)', medal: 'med · al (ends with al)', several: 'sev · er · al (ends with al)',
 terrible: 'ter · ri · ble', entertain: 'en · ter · tain', encounter: 'en · coun · ter', southern: 'south · ern (ou says short u)', impossible: 'im · pos · si · ble', people: 'peo · ple (eo says long e)', castle: 'cas · tle (silent t)', camel: 'cam · el (ends with el)' },
groups: [
 { blank: '[^aeiou]le$', bin: 'long vowel + one consonant + le', tap: 'a long vowel before le', tapSay: 'Tap words with a long vowel before le.', words: ['stable', 'table', 'noble', 'beetle', 'eagle'] },
 { blank: '[^aeiou]{2}le$', bin: 'short vowel + two consonants + le', tap: 'two consonants before le', tapSay: 'Tap words with two consonants before le.', words: ['saddle', 'cattle', 'stumble', 'kettle', 'ripple', 'sample'] },
 { blank: '[^aeiou](?:al|el)$', bin: 'al or el', tap: 'al or el at the end', tapSay: 'Tap words that end in al or el.', words: ['royal', 'hospital', 'legal', 'label', 'vocal', 'journal', 'medal', 'several'] }
],
cue: { 'medal': 'a prize you wear' },
SENT: {
 stable: 'The horse sleeps in the ___.', table: 'Set the ___ for Shabbos.', noble: 'Saving the kitten was a ___ deed.', beetle: 'A shiny black ___ crawled by.', eagle: 'The ___ built a nest high up.',
 saddle: 'Put the ___ on the horse.', cattle: 'The farmer has fifty ___.', stumble: 'Don’t ___ on the stairs.', kettle: 'The ___ whistled on the stove.', ripple: 'A stone made a ___ in the pond.', sample: 'Try a ___ of the new cake.',
 royal: 'The king lived in a ___ palace.', hospital: 'Bubby is getting better in the ___.', legal: 'Is it ___ to fish in this lake?', label: 'Read the ___ on the jar.', vocal: 'The choir does ___ warm-ups.', journal: 'He writes in his ___ about his trip.', medal: 'He won a gold ___.', several: 'I called him ___ times.', terrible: 'The storm was ___.'
},
CLUE: { noble: 'good and honorable', royal: 'of a king or queen', vocal: 'done with the voice', journal: 'a notebook you write in each day', several: 'more than two, but not many', cattle: 'cows and bulls on a farm' },
RHY: [ ['table', ['stable', 'cable'], ['tablet', 'medal']], ['kettle', ['settle', 'metal'], ['kitten', 'eagle']], ['cattle', ['battle', 'rattle'], ['cuddle', 'label']], ['medal', ['pedal', 'meddle'], ['middle', 'noble']], ['stumble', ['humble', 'crumble'], ['stable', 'vocal']] ],
warm: [ ['entertain', 'The clown came to entertain us.'], ['encounter', 'We may encounter a deer.'] ],
review: [ ['southern', 'Florida is a southern state.'], ['impossible', 'Nothing is impossible.'] ],
heart: [ ['people', 'Many people came.'], ['castle', 'The king lived in a castle.'], ['island', 'We sailed to an island.'] ],
sortSay: 'Sort by the end of each word.', sortHint: 'Tap 🔊. Is it le, al or el?',
hook: { label: 'The eagle', title: 'Two ways to end with /ul/.', pic: '/pics/eagle-at-nest-in-tree.webp', alt: 'An eagle at its big nest of sticks, high in a tree',
 pair: [ { text: 'An <b>eagle</b> built a nest.', pic: '/pics/ws-w-eagle.webp', alt: 'An eagle in its nest on a cliff' },
         { text: 'Abba filled the <b>barrel</b>.', pic: '/pics/ws-w-barrel.webp', alt: 'A wooden rain barrel' } ],
 point: 'Eagle ends with a consonant + le. Barrel ends with el. Both say /ul/, so learn each one.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ built a nest high up.</p>', opts: ['eagel', 'eagle'], right: 1, n: 'gle',
 why: 'ea · gle: the last part is <b>gle</b>.', pay: 'eagle!' },
teach: [
 { label: 'open', title: 'Watch me spell <em>table</em>.', parts: ['ta', 'ble'], notes: ['First part: <b>ta</b>. Open, so a says its name.', 'Last part: <b>ble</b>. Consonant + le.'], end: 'ta · ble: table.' },
 { label: 'closed', title: 'Now <em>stumble</em>.', parts: ['stum', 'ble'], notes: ['First part: <b>stum</b>. Short u, closed by m.', 'Last part: <b>ble</b>.'], end: 'stum · ble: stumble.' },
 { label: 'al', title: 'Now <em>journal</em>.', parts: ['jour', 'nal'], notes: ['First part: <b>jour</b>. Here our says /er/.', 'Last part: <b>nal</b>. This one ends with al. Learn it!'], end: 'jour · nal: journal. Label ends with el. Learn each one.' }
],
who: { kind: 'who', say: 'How do you spell "noble"? Who’s right?', show: '<p class="spsent">Saving the kitten was a ___ deed.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'noble' }, { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'nobble' } ], right: 0, c: 'nobul',
 why: 'no · ble: long o, so the first part is open. One b: <b>noble</b>.', pay: 'Dovid kept it open!', hint: 'Is the o long or short?' },
we3: { w: 'terrible', hint: 'Spell it ter, then ri, then ble.' },
par: { who: 'Yehuda', pic: '/pics/eagle-at-nest-in-tree.webp', alt: 'An eagle at its nest',
 text: 'We went to a farm. We saw catle and an egle. A man put a sadle on a horse. I gave him a sampel of cake. Then I wrote in my jurnal. I saw a shiny beatle.',
 fix: [['catle', 'cattle'], ['egle', 'eagle'], ['sadle', 'saddle'], ['sampel', 'sample'], ['jurnal', 'journal'], ['beatle', 'beetle']] },
oops: { say: 'Avi spelled kettle as ketle. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'The <b>ketle</b> whistled on the stove.', opts: ['Short e: double the t before le.', 'Kettle has a long e.', 'Kettle ends with el.'], right: 0, n: 'tt',
 why: 'ket · tle: two t’s. <b>Kettle</b>.', pay: 'Double the t!', w: 'kettle' },
done: { say: 'I can spell le, al and el endings!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
