/* v2/app/g8-words/ws7.js: Level 8 Word Study, Unit 7 (words from Greek: ph says f, ch says k, y says short i). Code WS.G8.U07.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 6.
   Words that came from Greek keep Greek spellings: f is ph (phrase), k is ch (chorus), short i in the middle is y (myth).
   Level 6 Unit 1 met ph in phone and photo; here are harder words. Scene: P11, the museum plaques at the historic courthouse
   (WS6-2); the scene, its places and the page are in. Engine: ../g2-words/ws-unit.js.
   New rule: Words from Greek keep Greek spellings. The f sound can be ph (phrase). The k sound can be ch (chorus). Short i can be y (myth). */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 places: [ { x: 64, y: 5, w: 14, h: 12, top: true }, { x: 78.5, y: 5, w: 14, h: 12, top: true }, { x: 93, y: 5, w: 13, h: 12, top: true } ],
 at: { x: 38, y: 13, w: 22 },
 grows: { pieces: ['/pics/ws6-cut-paper.webp'], size: 6, n: 12, path: [[8,94],[60,94],0] } },
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp' } ],
todayPair: true,
id: 'g8-ws7', skill: 'I can spell words from Greek: ph, ch and y.', builds: 'Unit 6: words from French', teams: 'ph|ch|y',
say: { phrase: 'ph + rase: f is ph', sphere: 'sph + ere: f is ph', pharmacy: 'phar + ma + cy', alphabet: 'al + pha + bet',
 chorus: 'cho + rus: k is ch', character: 'char + ac + ter: k is ch', chemistry: 'chem + is + try', orchestra: 'or + ches + tra', scheme: 'sch + eme: k is ch',
 rhythm: 'rhy + thm: short i is y', myth: 'm + y + th: short i is y', gym: 'g + y + m', system: 'sys + tem', symbol: 'sym + bol', crystal: 'crys + tal',
 unique: 'u + nique', chef: 'chef: sh is ch', astronomy: 'as + tron + o + my', physics: 'phys + ics' },
groups: [
 { blank: 'ph', bin: 'ph = f', tap: 'ph', tapSay: 'Tap the words where ph says f.', words: ['phrase', 'sphere', 'pharmacy', 'alphabet'] },
 { blank: 'ch', bin: 'ch = k', tap: 'ch for k', tapSay: 'Tap the words where ch says k.', words: ['chorus', 'character', 'chemistry', 'orchestra', 'scheme'] },
 { blank: 'y', bin: 'y = short i', tap: 'y for short i', tapSay: 'Tap the words where y says short i.', words: ['rhythm', 'myth', 'gym', 'system', 'symbol', 'crystal'] }
],
SENT: {
 phrase: 'Read the whole ___, not just one word.', sphere: 'A ball has the shape of a ___.', pharmacy: 'Abba picked up the medicine at the ___.', alphabet: 'There are 26 letters in the English ___.',
 chorus: 'The whole ___ sang the last song together.', character: 'The main ___ in the story is a brave boy.', chemistry: 'In ___ class we mixed two liquids.', orchestra: 'The ___ played violins, drums and horns.', scheme: 'The thief made a sneaky plan, a ___, to steal the gold.',
 rhythm: 'The drum keeps the ___ of the song.', myth: 'A ___ is an old made-up story.', gym: 'We play ball in the ___.', system: 'Our school has a new computer ___.', symbol: 'A plus sign is a ___ for add.', crystal: 'The ___ sparkled in the sun.'
},
CLUE: { sphere: 'the shape of a ball', pharmacy: 'a store that sells medicine', scheme: 'a secret plan', myth: 'an old made-up story', symbol: 'a sign that stands for something', chorus: 'a group that sings together' },
RHY: [ ['clear', ['sphere', 'near'], ['spare', 'phrase']], ['him', ['gym', 'swim'], ['germ', 'game']], ['dream', ['scheme', 'team'], ['school', 'chem']] ],
warm: [ ['unique', 'Every snowflake is unique.'], ['chef', 'The chef cooked the food.'] ],
review: [ ['astronomy', 'In astronomy we learn the names of the stars.'], ['physics', 'In physics class we learned why a ball falls.'] ],
heart: [ ['psychology', 'Psychology is the study of the mind.'], ['pneumonia', 'He was sick with pneumonia.'] ],
sortSay: 'Sort by the Greek spelling.', sortHint: 'Tap 🔊. Ph for f, ch for k, or y for short i?',
hook: { label: 'Words from Greek', title: 'Some words came from Greece.', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 pair: [ { text: 'The drum keeps the <b>rhythm</b>. Y says short i.', pic: '/pics/drum-set-drawing.webp', alt: 'A drawing of a set of drums with a big round drum in front and two metal cymbals' },
         { text: 'A blue <b>crystal</b>. Y says short i.', pic: '/pics/game-crystal-flat.webp', alt: 'A blue crystal' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The whole ___ sang together.</p>', opts: ['korus', 'chorus'], right: 1, n: 'ch',
 why: 'A Greek word: k is ch. <b>chorus</b>.', pay: 'chorus!' },
teach: [
 { label: 'ph', title: 'Watch me spell <em>sphere</em>.', parts: ['s', 'ph', 'ere'], notes: ['You hear f.', 'In Greek words, f is <b>ph</b>.'], end: 's + ph + ere: sphere.' },
 { label: 'ch', title: 'Now <em>character</em>.', parts: ['char', 'ac', 'ter'], notes: ['You hear k at the start.', 'In Greek words, k can be <b>ch</b>.'], end: 'char + ac + ter: character.' },
 { label: 'y', title: 'Now <em>myth</em>.', parts: ['m', 'y', 'th'], notes: ['You hear short i.', 'In Greek words, short i can be <b>y</b>.'], end: 'm + y + th: myth.' }
],
reteach: { way: 'Hear it, write the Greek letters', teach: [
 { title: 'f: <em>alphabet</em>.', parts: ['al', 'pha', 'bet'], notes: ['Alpha and beta: the first two Greek letters.', 'The f sound is <b>ph</b>.'], end: 'f in a Greek word: ph.' },
 { title: 'short i: <em>gym</em>.', parts: ['g', 'y', 'm'], notes: ['Say it: jim.', 'The short i is <b>y</b>.'], end: 'short i in a Greek word: y.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">A plus sign is a ___ for add.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'simbol' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'symbol' } ], right: 1, c: 'symbel',
 why: 'A Greek word: short i is y. <b>symbol</b>.', pay: 'Benny wrote y!', hint: 'Short i in a Greek word is y.' },
we3: { w: 'orchestra', hint: 'Or, ches, then tra: k is ch.' },
par: { who: 'Eli', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 text: 'At the old courthouse there is a museum. One room tells about the town band. The orkestra played every Sunday. A plaque shows the town simbol. Another plaque tells a famous mith about the river. The guide said one frase twice. We also saw a glass sfere. Then we heard a koras sing.',
 fix: [['orkestra', 'orchestra'], ['simbol', 'symbol'], ['mith', 'myth'], ['frase', 'phrase'], ['sfere', 'sphere'], ['koras', 'chorus']] },
oops: { say: 'Akiva spelled chemistry as kemistry. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'In <b>kemistry</b> class we mixed two liquids.', opts: ['A Greek word: k is ch.', 'A Greek word: k is k.', 'A Greek word: k is ph.'], right: 0, n: 'ch',
 why: 'chem + is + try: <b>chemistry</b>.', pay: 'k is ch!', w: 'chemistry' },
done: { say: 'I can spell words from Greek!', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques', home: 'Find a symbol at home, like a plus sign. Spell symbol.' }
});
