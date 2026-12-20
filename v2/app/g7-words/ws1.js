/* v2/app/g7-words/ws1.js: Level 7 Word Study, Unit 1 (Latin roots spir: breathe; flect, flex: bend; fract, frag: break). Code WS.G7.U01.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Level 6 Unit 7 (vert, vers and pend).
   New roots: spir means breathe (inspire, spirit); flect and flex mean bend (reflect, flexible); fract and frag mean break (fracture, fragile).
   The sort hides the root: he hears re? and picks the root by its meaning. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 places: [ { x: 35, y: 5, w: 18, h: 12, top: true }, { x: 61, y: 5, w: 18, h: 12, top: true }, { x: 84, y: 5, w: 18, h: 12, top: true } ],
 at: { x: 67, y: 84, w: 16 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[4,96],[40,96],0] } },
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g7-ws1', skill: 'I can spell words with spir, flect and fract.', builds: 'Level 6 Unit 7: vert, vers and pend', teams: 'spir|flect|flex|fract|frag|tion',
say: { inspire: 'in + spire', respiration: 're + spir + a + tion', perspire: 'per + spire', spirit: 'spir + it', aspire: 'a + spire',
 reflect: 're + flect', deflect: 'de + flect', flexible: 'flex + i + ble', inflexible: 'in + flex + i + ble',
 fraction: 'fract + ion', fracture: 'fract + ure', fragile: 'frag + ile', fragment: 'frag + ment',
 manageable: 'manage + able', safety: 'safe + ty', beginning: 'be + gin + n + ing', visited: 'vis + it + ed' },
groups: [
 { blank: 'spir(?!it)[a-z]*|spir', bin: 'spir: breathe', tap: 'spir (breathe)', tapSay: 'Tap the words with spir: breathe.', words: ['inspire', 'respiration', 'perspire', 'spirit', 'aspire'] },
 { blank: 'flect[a-z]*|flex', bin: 'flect, flex: bend', tap: 'flect, flex (bend)', tapSay: 'Tap the words with flect or flex.', words: ['reflect', 'deflect', 'flexible', 'inflexible'] },
 { blank: 'fract|frag', bin: 'fract, frag: break', tap: 'fract, frag (break)', tapSay: 'Tap the words with fract or frag.', words: ['fraction', 'fracture', 'fragile', 'fragment'] }
],
SENT: {
 inspire: 'Great stories ___ me to work hard.', respiration: 'Breathing is also called ___.', perspire: 'We ___ when we run in the heat.', spirit: 'The team played with great ___.', aspire: 'I ___ to be a doctor one day.',
 reflect: 'A mirror can ___ light.', deflect: 'The goalie tried to ___ the ball.', flexible: 'A rubber band is ___.', inflexible: 'A metal rod is stiff and ___.',
 fraction: 'One half is a ___.', fracture: 'He fell and got a ___ in his arm.', fragile: 'Eggs are ___, so carry them gently.', fragment: 'We found a ___ of the broken plate.'
},
CLUE: { respiration: 'breathing', fracture: 'a crack in a bone', fragile: 'easy to break', perspire: 'to sweat', flexible: 'easy to bend', fragment: 'a small broken piece' },
RHY: [ ['correct', ['reflect', 'deflect'], ['crack', 'fraction']], ['action', ['fraction', 'traction'], ['fracture', 'active']], ['fire', ['inspire', 'perspire'], ['fear', 'spirit']] ],
warm: [ ['manageable', 'The homework was long but manageable.'], ['safety', 'Wear a helmet for safety.'] ],
review: [ ['beginning', 'This is the beginning of the story.'], ['visited', 'We visited Bubby and Zeidy.'] ],
heart: [ ['bruise', 'I got a bruise on my knee.'], ['receipt', 'Keep the receipt from the store.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Breathe, bend or break?',
hook: { label: 'Roots', title: 'Breathe, bend, break.', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 pair: [ { text: 'The buildings <b>reflect</b> in the water.', pic: '/pics/baltimore-skyline.webp', alt: 'Tall city buildings lit up in the evening, reflected in harbor water' },
         { text: 'An egg is <b>fragile</b>.', pic: '/pics/boiled-egg-cut-in-half-shell.webp', alt: 'Two whole eggs and one boiled egg cut in half' } ],
 point: 'Spir means breathe. Flect and flex mean bend. Fract and frag mean break.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The goalie tried to ___ the ball.</p>', opts: ['deflekt', 'deflect'], right: 1, n: 'deflect',
 why: 'de + flect: flect means bend. <b>deflect</b>.', pay: 'deflect!' },
teach: [
 { label: 'spir', title: 'Watch me spell <em>inspire</em>.', parts: ['in', 'spire'], notes: ['Prefix: <b>in</b>.', 'Root: <b>spir</b>, breathe. Add the e: spire.'], end: 'in + spire: inspire.' },
 { label: 'flex', title: 'Now <em>flexible</em>.', parts: ['flex', 'ible'], notes: ['Root: <b>flex</b>, bend.', 'Then <b>ible</b>: able to.'], end: 'flex + ible: flexible. Able to bend.' },
 { label: 'fract', title: 'Now <em>fracture</em>.', parts: ['fract', 'ure'], notes: ['Root: <b>fract</b>, break.', 'Then <b>ure</b>.'], end: 'fract + ure: fracture. A break.' }
],
who: { kind: 'who', say: 'How do you spell "fragment"? Who’s right?', show: '<p class="spsent">We found a ___ of the broken plate.</p>',
 opts: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'fragmint' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'fragment' } ], right: 1, c: 'fragmant',
 why: 'frag + ment: frag means break. <b>fragment</b>.', pay: 'Yoni used frag!', hint: 'A broken piece: frag + ment.' },
we3: { w: 'respiration', hint: 'It is re, then spir, then a, then tion.' },
par: { who: 'Yaakov', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 text: 'I dropped the eggs on the way home. They were so fragil! One shell broke into a fragmint. I did not get a frakture, but my hand hurt. I sat down to reflekt. Next time I will carry them in a flexable bag. Abba said I kept a good spirrit.',
 fix: [['fragil', 'fragile'], ['fragmint', 'fragment'], ['frakture', 'fracture'], ['reflekt', 'reflect'], ['flexable', 'flexible'], ['spirrit', 'spirit']] },
oops: { say: 'Eli spelled fraction as frakshun. Why is it wrong?', pic: '/pics/ws6-cast-eli.webp', alt: 'Eli',
 wrote: 'One half is a <b>frakshun</b>.', opts: ['The root is fract: fraction.', 'Fraction starts with v.', 'Fraction ends in ice.'], right: 0, n: 'c',
 why: 'fract + ion: <b>fraction</b>.', pay: 'Fract means break!', w: 'fraction' },
done: { say: 'I can spell spir, flect and fract words!', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard', home: 'Find something fragile at home. Spell fragile and flexible.' }
});
