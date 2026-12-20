/* v2/app/g5-words/ws28.js: Grade 5 Word Study, Unit 28 (Suffixes -ible and -able). Code WS.G5.U28.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 28: her skill and all 20 words (enjoyable breakable favorable likable usable respectable affordable possible unreasonable laughable comfortable convertible invisible honorable capable sensible unbelievable bearable collapsible suitable); review uniform bicycle triangle manageable tangible.
   New rule: able and ible sound the same, so think. A whole base word usually takes able (enjoy + able). A base that ends in e drops it (like: likable).
   When the first part is not a whole word, it is usually ible (possible, visible). convertible, collapsible, capable and sensible (sense, drop e) break the rule: they stay out of the sort, and the teach says so. usable stays out too: its card would show 'us', a whole word (lovable, a book word of the same kind, sorts instead).
   The sort hides the ending: he must ask "is the first part a whole word?". Builds on: Unit 24. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws28', skill: 'I can choose able or ible.', builds: 'Unit 24: less and ness', teams: 'able|ible',
scene: { pic: '/pics/ws5-u28-yardsale.webp', alt: 'Avrumi and Tzvi set out a yeshiva yard sale on the lawn; a lamp, books, a toy truck, glasses and an armchair have blank tags',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 43, y: 66, w: 20, h: 14 }, { x: 66, y: 64, w: 20, h: 14 }, { x: 89, y: 56, w: 20, h: 14 }],
 at: { x: 55, y: 90, w: 58 },
 grows: { pieces: ['/pics/ws5-u28-tag.webp'], size: 5, n: 6, path: [[6,90], [30,90], 0] } },
say: { enjoyable: 'enjoy + able', breakable: 'break + able', favorable: 'favor + able', respectable: 'respect + able', affordable: 'afford + able', laughable: 'laugh + able', comfortable: 'comfort + able', honorable: 'honor + able', suitable: 'suit + able', unreasonable: 'un + reason + able',
 likable: 'like: drop e, + able', lovable: 'love: drop e, + able', usable: 'use: drop e, + able', unbelievable: 'un + believe: drop e, + able', bearable: 'bear + able',
 possible: 'poss + ible', invisible: 'in + vis + ible', sensible: 'sense: drop e, + ible (learn it)', convertible: 'convert + ible (learn it)', collapsible: 'collapse: drop e, + ible (learn it)', capable: 'cap + able (learn it)',
 tripod: 'tri + pod', century: 'cent + ur + y', manageable: 'manage + able (keep the e: soft g)', uniform: 'uni + form' },
cue: { enjoyable: 'fun to enjoy', breakable: 'it can break', respectable: 'worth respect', affordable: 'you can afford it', laughable: 'so silly you laugh', comfortable: 'it gives comfort', suitable: 'it suits you', honorable: 'worth honor', likable: 'easy to like', lovable: 'easy to love', unbelievable: 'hard to believe', possible: 'it can happen', invisible: 'it can’t be seen' },
groups: [
 { blank: 'able$', bin: 'whole word + able', tap: 'a whole word + able', tapSay: 'Tap: a whole word + able.', words: ['enjoyable', 'breakable', 'respectable', 'affordable', 'laughable', 'comfortable', 'suitable', 'honorable'] },
 { blank: 'able$', bin: 'drop the e + able', tap: 'drop the e, add able', tapSay: 'Tap the words that drop an e.', words: ['likable', 'lovable', 'unbelievable'] },
 { blank: 'ible$', bin: 'not a whole word + ible', tap: 'not a whole word + ible', tapSay: 'Tap: not a whole word + ible.', words: ['possible', 'invisible'] }
],
SENT: {
 enjoyable: 'The trip was very ___.', breakable: 'Glass is ___, so be careful.', respectable: 'He wore a ___ suit to the wedding.', affordable: 'The shoes were ___.', laughable: 'His silly excuse was ___.', comfortable: 'This chair is ___.', suitable: 'Is this coat ___ for snow?', honorable: 'Keeping a promise is ___.',
 likable: 'The new boy is very ___.', lovable: 'The puppy is soft and ___.', usable: 'The old pen is still ___.', unbelievable: 'The story sounded ___.',
 possible: 'Is it ___ to finish today?', invisible: 'The air is ___.', sensible: 'Wearing a coat in the cold is ___.',
 favorable: 'The weather is ___ for a picnic.', bearable: 'The heat was ___ in the shade.', unreasonable: 'It is ___ to want everything now.', convertible: 'The sofa is ___ into a bed.', collapsible: 'We took a ___ chair to the park.', capable: 'He is a ___ helper.'
},
CLUE: { affordable: 'not too costly', bearable: 'not too hard to put up with', convertible: 'can be changed into something else', collapsible: 'can fold down flat', sensible: 'smart and careful', honorable: 'good and honest' },
RHY: [ ['shake', ['break', 'lake'], ['back', 'like']], ['bike', ['like', 'hike'], ['bake', 'use']], ['fuse', ['choose', 'news'], ['fuss', 'like']] ],
warm: [ ['tripod', 'The camera stood on a tripod.'], ['century', 'A century is a hundred years.'] ],
review: [ ['uniform', 'Wear your school uniform.'], ['manageable', 'The job is manageable.'] ],
heart: [ ['although', 'I came, although it rained.'], ['tongue', 'The dog stuck out its tongue.'], ['sensible', 'Sense drops its e: sensible.'] ],
sortSay: 'Sort by how the ending was added.', sortHint: 'Is the first part a whole word?',
hook: { label: 'The fishbowl', title: 'Able or ible?', pic: '/pics/ws-w-fishbowl.webp', alt: 'A round fishbowl with a goldfish',
 pair: [ { text: 'A fishbowl is <b>breakable</b>.' },
         { text: 'At night, the stars are <b>visible</b>.' } ],
 point: 'Break is a whole word, and a whole word usually takes able. Vis is not a whole word, so visible takes ible.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">This chair is ___.</p>', opts: ['comfortible', 'comfortable'], right: 1, n: 'comfortable',
 why: 'Comfort is a whole word: add able. <b>Comfortable</b>.', pay: 'comfortable!' },
teach: [
 { label: 'able', title: 'Watch me spell <em>enjoyable</em>.', parts: ['enjoy', 'able'], notes: ['Base word: <b>enjoy</b>. A whole word.', 'A whole word usually takes <b>able</b>.'], end: 'enjoy + able: enjoyable.' },
 { label: 'drop e', title: 'Now <em>likable</em>.', parts: ['lik', 'able'], notes: ['Base word: <b>like</b>. It ends in e.', 'The ending able starts with a vowel. Drop the e.'], end: 'like + able: likable.' },
 { label: 'ible', title: 'Now <em>possible</em>.', parts: ['poss', 'ible'], notes: ['First part: <b>poss</b>. Not a whole word.', 'Not a whole word? Usually <b>ible</b>.'], end: 'poss + ible: possible. Learn these by heart: convertible, collapsible, capable, sensible.' }
],
who: { kind: 'who', say: 'How do you spell "invisible"? Who’s right?', show: '<p class="spsent">The air is ___.</p>',
 opts: [ { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'invisable' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'invisible' } ], right: 1, c: 'envisible',
 why: 'Invis is not a whole word, so use ible: <b>invisible</b>.', pay: 'Naftali thought it through!', hint: 'Is invis a whole word?' },
we3: { w: 'affordable', hint: 'Afford is a whole word. Then able.' },
par: { who: 'Yehuda', pic: '/pics/ws-w-fishbowl.webp', alt: 'A round fishbowl with a goldfish',
 text: 'My new chair is comfortible. The fishbowl next to it is breakible. Is it possable to clean it? The clear glass is almost invisable. Feeding the fish is enjoyible. Ima says that is sensable.',
 fix: [['comfortible', 'comfortable'], ['breakible', 'breakable'], ['possable', 'possible'], ['invisable', 'invisible'], ['enjoyible', 'enjoyable'], ['sensable', 'sensible']] },
oops: { say: 'Avi spelled possible as possable. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Is it <b>possable</b> to finish today?', opts: ['Poss is not a whole word, so use ible.', 'Possible has one s.', 'Possible ends in ul.'], right: 0, n: 'i',
 why: 'poss + ible: <b>possible</b>.', pay: 'Not a whole word: ible!', w: 'possible' },
done: { say: 'I can choose able or ible!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
