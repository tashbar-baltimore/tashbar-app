/* v2/app/g6-words/ws8.js: Level 6 Word Study, Unit 8 (prefixes in, im, il, ir: not). Code WS.G6.U08.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Level 5 Unit 23 (pre, dis, mis, in).
   New rule: in means not, and it changes to match the next letter: im before m, b or p; il before l; ir before r. So illegal, immature and irregular have a double letter.
   The sort hides the prefix: he sees ?legal and must choose il by the rule. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board',
 places: [ { x: 50, y: 5, w: 12, h: 12, top: true }, { x: 63, y: 5, w: 12, h: 12, top: true }, { x: 76, y: 5, w: 12, h: 12, top: true }, { x: 89, y: 5, w: 12, h: 12, top: true } ],
 at: { x: 64, y: 20, w: 28 },
 grows: { pieces: ['/pics/ws6-cut-paper.webp'], size: 6, n: 12, path: [[8,93],[55,93],0] } },
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g6-ws8', skill: 'I can spell words with in, im, il and ir, which mean not.', builds: 'Level 5, Unit 23: pre, dis, mis and in', teams: 'in|im|il|ir|ible|able',
say: { invisible: 'in + visible', inactive: 'in + active', incomplete: 'in + complete', informal: 'in + formal', incapable: 'in + capable',
 impossible: 'im + possible', impatient: 'im + patient', imperfect: 'im + perfect', immature: 'im + mature (two m’s)', impolite: 'im + polite',
 illegal: 'il + legal (two l’s)', illogical: 'il + logical', illegible: 'il + legible',
 irregular: 'ir + regular (two r’s)', irresponsible: 'ir + responsible', irrelevant: 'ir + relevant',
 reverse: 're + verse', depend: 'de + pend', dishonest: 'dis + honest', misjudge: 'mis + judge' },
groups: [
 { blank: '^in', bin: 'in: not', tap: 'in (not)', tapSay: 'Tap the words that start with in.', words: ['invisible', 'inactive', 'incomplete', 'informal', 'incapable'] },
 { blank: '^im', bin: 'im: not', tap: 'im (not)', tapSay: 'Tap the words that start with im.', words: ['impossible', 'impatient', 'imperfect', 'immature', 'impolite'] },
 { blank: '^il', bin: 'il: not', tap: 'il (not)', tapSay: 'Tap the words that start with il.', words: ['illegal', 'illogical', 'illegible'] },
 { blank: '^ir', bin: 'ir: not', tap: 'ir (not)', tapSay: 'Tap the words that start with ir.', words: ['irregular', 'irresponsible', 'irrelevant'] }
],
SENT: {
 invisible: 'The thin glass was almost ___.', inactive: 'The old volcano is ___ now.', incomplete: 'My homework is ___: I have one page left.', informal: 'Our family picnic was ___, so we wore play clothes.', incapable: 'A baby is ___ of walking.',
 impossible: 'It is ___ to see in the dark.', impatient: 'The ___ boy kept asking, “Are we there yet?”', imperfect: 'The vase was ___: it had a small crack.', immature: 'The baby bird was still ___ and could not fly yet.', impolite: 'It is ___, or rude, to talk with your mouth full.',
 illegal: 'It is ___, against the law, to drive through a red light.', illogical: 'His idea was ___: it made no sense.', illegible: 'His messy writing was ___.',
 irregular: 'The rock had an ___ shape.', irresponsible: 'It was ___ to leave the gate open.', irrelevant: 'That fact is ___ to our question.'
},
CLUE: { illegible: 'too messy to read', irregular: 'not even in shape', impatient: 'not able to wait calmly', illogical: 'not making sense', inactive: 'not moving or working now', immature: 'not grown up yet' },
RHY: [ ['eagle', ['illegal', 'legal'], ['leg', 'irregular']], ['night', ['impolite', 'polite'], ['note', 'inactive']] ],
warm: [ ['reverse', 'Abba put the car in reverse.'], ['depend', 'You can depend on me.'] ],
review: [ ['dishonest', 'It is wrong to be dishonest.'], ['misjudge', 'Do not misjudge a new friend.'] ],
heart: [ ['although', 'I came, although it was raining.'], ['ache', 'My tooth has an ache.'] ],
sortSay: 'Sort by the first part.', sortHint: 'Look at the next letter. Then pick in, im, il or ir.',
hook: { label: 'Not', title: 'One prefix, four spellings.', pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board',
 pair: [ { text: 'This writing is <b>illegible</b>.', pic: '/pics/g5-writ-res-note-card.webp', alt: 'A note card with messy lines of writing' },
         { text: 'It is <b>illegal</b> to drive on red.', pic: '/pics/traffic-light-three-lamps.webp', alt: 'A traffic light with red, yellow and green lamps' } ],
 point: 'In means not. Before l, write il. Before r, write ir. Before m, b or p, write im.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">It is ___ to see in the dark.</p>', opts: ['inpossible', 'impossible'], right: 1, n: 'impossible',
 why: 'im + possible: im before p. <b>impossible</b>.', pay: 'impossible!' },
teach: [
 { label: 'im', title: 'Watch me spell <em>impolite</em>.', parts: ['im', 'polite'], notes: ['The word is <b>polite</b>. It starts with p.', 'Before p, not is <b>im</b>.'], end: 'im + polite: impolite. Not polite.' },
 { label: 'il', title: 'Now <em>illegal</em>.', parts: ['il', 'legal'], notes: ['The word is <b>legal</b>. It starts with l.', 'Before l, not is <b>il</b>. Keep both l’s.'], end: 'il + legal: illegal. Not legal.' },
 { label: 'ir', title: 'Now <em>irregular</em>.', parts: ['ir', 'regular'], notes: ['The word is <b>regular</b>. It starts with r.', 'Before r, not is <b>ir</b>. Keep both r’s.'], end: 'ir + regular: irregular. Not regular.' }
],
who: { kind: 'who', say: 'How do you spell "immature"? Who’s right?', show: '<p class="spsent">It is ___ to cry when you lose a game.</p>',
 opts: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'immature' }, { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'inmature' } ], right: 0, c: 'imature',
 why: 'Mature starts with m, so not is im: im + mature. <b>Immature</b>, two m’s.', pay: 'Eli used the rule!', hint: 'Look at the first letter of mature.' },
we3: { w: 'irresponsible', hint: 'It is ir, then responsible.' },
par: { who: 'Yaakov', pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board',
 text: 'I checked my brother’s page. His writing was ilegible. Some lines were incompleet. One answer was imposible. He was very inpashent with me. He said my notes were irelevant. Still, it was not polite to be so inmature!',
 fix: [['ilegible', 'illegible'], ['incompleet', 'incomplete'], ['imposible', 'impossible'], ['inpashent', 'impatient'], ['irelevant', 'irrelevant'], ['inmature', 'immature']] },
oops: { say: 'Benny spelled irregular as iregular. Why is it wrong?', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny',
 wrote: 'The rock had an <b>iregular</b> shape.', opts: ['Irregular starts with ear.', 'Irregular ends in er.', 'Ir + regular: keep both r’s.'], right: 2, n: 'r',
 why: 'ir + regular: <b>irregular</b>.', pay: 'Both r’s stay!', w: 'irregular' },
done: { say: 'I can spell in, im, il and ir!', pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board', home: 'Make the not word: legal, polite, regular. Spell each one.' }
});
