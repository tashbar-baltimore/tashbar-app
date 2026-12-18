/* v2/app/g6-words/ws9.js: Level 6 Word Study, Unit 9 (prefixes anti, inter, super, semi). Code WS.G6.U09.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 8 (in, im, il, ir).
   New rule: anti = against, inter = between, super = above or more, semi = half. The prefix keeps its spelling, and the word after it does not change.
   The sort hides the prefix: he reads ?circle and picks the prefix by its meaning. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
id: 'g6-ws9', skill: 'I can spell words with anti, inter, super and semi.', builds: 'Unit 8: in, im, il and ir', teams: 'anti|inter|super|semi|tion',
say: { antifreeze: 'anti + freeze', antiseptic: 'anti + septic', antidote: 'anti + dote', antibody: 'anti + body',
 interstate: 'inter + state', international: 'inter + national', interview: 'inter + view', intersection: 'inter + section', interact: 'inter + act',
 supermarket: 'super + market', supervisor: 'super + vis + or', superior: 'super + i + or', supersonic: 'super + sonic',
 semicircle: 'semi + circle', semifinal: 'semi + final', semicolon: 'semi + colon', semisweet: 'semi + sweet',
 impossible: 'im + possible', irregular: 'ir + regular', triangle: 'tri + angle', unicycle: 'uni + cycle' },
groups: [
 { blank: '^anti', bin: 'anti: against', tap: 'anti (against)', tapSay: 'Tap the words with anti: against.', words: ['antifreeze', 'antiseptic', 'antidote', 'antibody'] },
 { blank: '^inter', bin: 'inter: between', tap: 'inter (between)', tapSay: 'Tap the words with inter: between.', words: ['interstate', 'international', 'interview', 'intersection', 'interact'] },
 { blank: '^super', bin: 'super: above', tap: 'super (above)', tapSay: 'Tap the words with super: above.', words: ['supermarket', 'supervisor', 'superior', 'supersonic'] },
 { blank: '^semi', bin: 'semi: half', tap: 'semi (half)', tapSay: 'Tap the words with semi: half.', words: ['semicircle', 'semifinal', 'semicolon', 'semisweet'] }
],
SENT: {
 antifreeze: 'Abba put ___ in the car for the winter.', antiseptic: 'The nurse put ___ on my cut.', antidote: 'The doctor gave an ___ for the snake bite.', antibody: 'Your body makes an ___ to fight a germ.',
 interstate: 'We drove on the ___ from Baltimore to New York.', international: 'The airport has ___ flights to Eretz Yisroel.', interview: 'The reporter will ___ the mayor.', intersection: 'Stop at the ___ and look both ways.', interact: 'The new boys ___ well with the class.',
 supermarket: 'We buy our food at the kosher ___.', supervisor: 'The ___ checks the workers’ jobs.', superior: 'This glue is ___ to the old kind.', supersonic: 'A ___ jet flies faster than sound.',
 semicircle: 'We sat in a ___ around Rebbi.', semifinal: 'Our team won the ___ game.', semicolon: 'A ___ can join two sentences.', semisweet: 'We baked with ___ chocolate chips.'
},
CLUE: { antidote: 'a medicine that stops a poison', semicircle: 'half of a circle', intersection: 'where two roads cross', supersonic: 'faster than sound', antifreeze: 'a liquid that keeps a car’s water from freezing', semicolon: 'a dot over a comma' },
RHY: [ ['few', ['interview', 'review'], ['fur', 'semifinal']], ['state', ['interstate', 'late'], ['stay', 'semicircle']], ['tact', ['interact', 'fact'], ['tack', 'antidote']] ],
warm: [ ['impossible', 'It is impossible to see in the dark.'], ['irregular', 'The rock had an irregular shape.'] ],
review: [ ['triangle', 'A triangle has three sides.'], ['unicycle', 'He rode a unicycle in the park.'] ],
heart: [ ['height', 'We measured the height of the tree.'], ['chocolate', 'We ate chocolate cake.'] ],
sortSay: 'Sort by the first part.', sortHint: 'What does the word mean? Against, between, above or half?',
hook: { label: 'Four prefixes', title: 'Prefixes that tell where.', pic: '/pics/orange-traffic-cone.webp', alt: 'An orange traffic cone on the road',
 pair: [ { text: 'Cones block the <b>intersection</b>.', pic: '/pics/orange-traffic-cone.webp', alt: 'An orange traffic cone on the road' },
         { text: 'We shop at the <b>supermarket</b>.', pic: '/pics/core-math-alg0702-today.webp', alt: 'Two boys in a grocery aisle look at cereal boxes' } ],
 point: 'Anti means against. Inter means between. Super means above. Semi means half. Just add the prefix: the word stays the same.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We sat in a ___ around Rebbi.</p>', opts: ['semmicircle', 'semicircle'], right: 1, n: 'semicircle',
 why: 'semi + circle: <b>semicircle</b>.', pay: 'semicircle!' },
teach: [
 { label: 'inter', title: 'Watch me spell <em>intersection</em>.', parts: ['inter', 'section'], notes: ['Prefix: <b>inter</b>, between.', 'Then the word <b>section</b>. It stays the same.'], end: 'inter + section: intersection. Where roads meet between them.' },
 { label: 'anti', title: 'Now <em>antifreeze</em>.', parts: ['anti', 'freeze'], notes: ['Prefix: <b>anti</b>, against. It ends in i.', 'Then the word <b>freeze</b>.'], end: 'anti + freeze: antifreeze. It works against freezing.' },
 { label: 'semi', title: 'Now <em>semifinal</em>.', parts: ['semi', 'final'], notes: ['Prefix: <b>semi</b>, half. It ends in i too.', 'Then the word <b>final</b>.'], end: 'semi + final: semifinal. The game before the final.' }
],
who: { kind: 'who', say: 'How do you spell "supervisor"? Who’s right?', show: '<p class="spsent">The ___ checks the workers’ jobs.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'supervisser' }, { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'supervisor' } ], right: 1, c: 'suppervisor',
 why: 'super + vis + or: one p, the root vis, and or. <b>Supervisor</b>.', pay: 'Avi kept every part!', hint: 'Super has one p.' },
we3: { w: 'international', hint: 'It is inter, then national.' },
par: { who: 'Ari', pic: '/pics/core-math-alg0702-today.webp', alt: 'Two boys in a grocery aisle look at cereal boxes',
 text: 'On Sunday we drove on the interstat to Bubby. We stopped at a big supermarkit. I bought simisweet chips for baking. Then a man came to enterview Abba for the paper. We crossed the intersecshun to get back to the car. Abba got antifreez for the trip home.',
 fix: [['interstat', 'interstate'], ['supermarkit', 'supermarket'], ['simisweet', 'semisweet'], ['enterview', 'interview'], ['intersecshun', 'intersection'], ['antifreez', 'antifreeze']] },
oops: { say: 'Shmuli spelled antidote as antydote. Why is it wrong?', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli',
 wrote: 'The doctor gave an <b>antydote</b> for the snake bite.', opts: ['Antidote ends in a t.', 'The prefix is anti: it ends in i.', 'Antidote starts with aunt.'], right: 1, n: 'i',
 why: 'anti + dote: <b>antidote</b>.', pay: 'Keep the prefix whole!', w: 'antidote' },
done: { say: 'I can spell anti, inter, super and semi!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Find a semicircle and a supermarket bag at home. Spell both.' }
});
