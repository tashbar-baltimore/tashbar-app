/* v2/app/g6-words/ws9.js: Level 6 Word Study, Unit 9 (prefixes anti, inter, super, semi). Code WS.G6.U09.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 8 (in, im, il, ir).
   New rule: anti = against, inter = between, super = above or more, semi = half. The prefix keeps its spelling, and the word after it does not change.
   The sort hides the prefix: he reads ?circle and picks the prefix by its meaning. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-election.webp', alt: 'A school hallway on election day: four blank posters and a ballot box',
 places: [ { x: 50, y: 5, w: 13.5, h: 12, top: true }, { x: 63.5, y: 5, w: 13.5, h: 12, top: true }, { x: 77, y: 5, w: 13.5, h: 12, top: true }, { x: 90.5, y: 5, w: 13.5, h: 12, top: true } ],
 at: { x: 50, y: 84, w: 92 },
 grows: { pieces: ['/pics/ws6-cut-poster.webp'], size: 6, n: 12, path: [[6,93],[60,93],0] } },
cast: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g6-ws9', sortSide: true, skill: 'I can spell words with anti, inter, super and semi.', builds: 'Unit 8: in, im, il and ir', teams: 'anti|inter|super|semi|tion',
say: { antifreeze: 'anti + freeze', antiseptic: 'anti + septic', antidote: 'anti + dote', antibody: 'anti + body',
 interstate: 'inter + state', international: 'inter + national', interview: 'inter + view', intersection: 'inter + section', interact: 'inter + act',
 supermarket: 'super + market', supervisor: 'super + vis + or', superior: 'super + i + or', supersonic: 'super + sonic',
 semicircle: 'semi + circle', semifinal: 'semi + final', semicolon: 'semi + colon', semisweet: 'semi + sweet',
 impossible: 'im + possible', irregular: 'ir + regular', triangle: 'tri + angle', unicycle: 'uni + cycle' },
groups: [
 { blank: '^anti', bin: 'anti', tap: 'anti (against)', tapSay: 'Tap the words with anti. Anti means against.', words: ['antifreeze', 'antiseptic', 'antidote', 'antibody'] },
 { blank: '^inter', bin: 'inter', tap: 'inter (between)', tapSay: 'Tap the words with inter. Inter means between.', words: ['interstate', 'international', 'interview', 'intersection', 'interact'] },
 { blank: '^super', bin: 'super', tap: 'super (above, more)', tapSay: 'Tap the words with super. Super means above or more.', words: ['supermarket', 'supervisor', 'superior', 'supersonic'] },
 { blank: '^semi', bin: 'semi', tap: 'semi (half)', tapSay: 'Tap the words with semi. Semi means half.', words: ['semicircle', 'semifinal', 'semicolon', 'semisweet'] }
],
SENT: {
 antifreeze: 'Abba put ___ in the car for the winter.', antiseptic: 'The nurse put ___ on my cut.', antidote: 'The doctor gave an ___ for the snake poison.', antibody: 'Your body makes an ___ to fight a germ.',
 interstate: 'We drove on the ___ from Baltimore to New York.', international: 'The airport has ___ flights to Eretz Yisroel.', interview: 'The reporter will ___ the mayor.', intersection: 'Stop at the ___ and look both ways.', interact: 'The new boys ___ well with the class.',
 supermarket: 'We buy our food at the kosher ___.', supervisor: 'The ___ checks the workers’ jobs.', superior: 'This glue is ___ to the old kind.', supersonic: 'A ___ jet flies faster than sound.',
 semicircle: 'We sat in a ___ around Rebbi.', semifinal: 'Our team won the ___ game.', semicolon: 'A ___ can join two sentences.', semisweet: 'We baked with ___ chocolate chips.'
},
CLUE: { antidote: 'a medicine that stops a poison', semicircle: 'half of a circle', intersection: 'where two roads cross', supersonic: 'faster than sound', antifreeze: 'a liquid that keeps a car’s water from freezing', semicolon: 'a dot over a comma' },
RHY: [ ['tact', ['interact', 'fact'], ['tack', 'antidote']], ['beat', ['semisweet', 'sweet'], ['bet', 'supermarket']] ],
warm: [ ['impossible', 'It is impossible to see in the dark.'], ['irregular', 'The rock had an irregular shape.'] ],
review: [ ['triangle', 'A triangle has three sides.'], ['unicycle', 'He rode a unicycle in the park.'] ],
heart: [ ['height', 'We measured the height of the tree.'], ['chocolate', 'We ate chocolate cake.'] ],
sortSay: 'Sort by the first part.', sortHint: 'Tap 🔊. Which first part do you hear?',
hook: { label: 'Four prefixes', title: 'Four prefixes, four meanings.', pic: '/pics/ws6-sc-election.webp', alt: 'A school hallway on election day: four blank posters and a ballot box',
 pair: [ { text: 'A light hangs over the <b>intersection</b>.', pic: '/pics/traffic-light-three-lamps.webp', alt: 'A traffic light with three lamps' },
         { text: 'We shop at the <b>supermarket</b>.', pic: '/pics/core-math-alg0702-today.webp', alt: 'Two boys in a grocery aisle look at cereal boxes' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We sat in a ___ around Rebbi.</p>', opts: ['semmicircle', 'semicircle'], right: 1, n: 'semicircle',
 why: 'semi + circle: <b>semicircle</b>.', pay: 'semicircle!' },
teach: [
 { label: 'inter', title: 'Watch me spell <em>intersection</em>.', parts: ['inter', 'section'], notes: ['Prefix: <b>inter</b>, between.', 'Then the word <b>section</b>. It stays the same.', '<b>Super</b>, above, works the same: super + market.'], end: 'inter + section: intersection. Where roads cross.' },
 { label: 'anti', title: 'Now <em>antifreeze</em>.', parts: ['anti', 'freeze'], notes: ['Prefix: <b>anti</b>, against. It ends in i.', 'Then the word <b>freeze</b>.'], end: 'anti + freeze: antifreeze. It works against freezing.' },
 { label: 'semi', title: 'Now <em>semifinal</em>.', parts: ['semi', 'final'], notes: ['Prefix: <b>semi</b>, half. It ends in i too.', 'Then the word <b>final</b>.'], end: 'semi + final: semifinal. The game before the final.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">The ___ checks the workers’ jobs.</p>',
 opts: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'supervisser' }, { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'supervisor' } ], right: 1, c: 'suppervisor',
 why: 'super + vis + or: one p, the root vis, and or. <b>Supervisor</b>.', pay: 'Akiva kept every part!', hint: 'Super has one p. A person who does it ends in or.' },
we3: { w: 'international', hint: 'It is inter, then national.' },
par: { who: 'Ari', pic: '/pics/ws6-sc-election.webp', alt: 'A school hallway on election day: four blank posters and a ballot box',
 text: 'On Sunday we drove on the interstat to Bubby. We stopped at a big supermarkit. I bought simisweet chips for baking. Then a man came to enterview Abba for the paper. We crossed the intersecshun to get back to the car. Abba got antifreez for the trip home.',
 fix: [['interstat', 'interstate'], ['supermarkit', 'supermarket'], ['simisweet', 'semisweet'], ['enterview', 'interview'], ['intersecshun', 'intersection'], ['antifreez', 'antifreeze']] },
oops: { say: 'Yoni spelled antidote as antydote. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'The doctor gave an <b>antydote</b> for the snake poison.', opts: ['The prefix is anti: it ends in i.', 'The prefix is anty, with a y.', 'The prefix is inter: interdote.'], right: 0, n: 'i',
 why: 'anti + dote: <b>antidote</b>.', pay: 'Keep the prefix whole!', w: 'antidote' },
done: { say: 'I can spell anti, inter, super and semi!', pic: '/pics/ws6-sc-election.webp', alt: 'A school hallway on election day: four blank posters and a ballot box', home: 'Find a semicircle and a supermarket bag at home. Spell both.' }
});
