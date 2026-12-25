/* v2/app/g5-words/ws4.js: Grade 5 Word Study, Unit 4 (r-controlled vowels: ar, air, or). Code WS.G5.U04.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 4: her skill and all 20 words (heart swear aboard squares swore chart scorn starch source fare barge thorn marsh force harsh scarce coarse flare course sword); review soothe prove uproar.
   New rule: /är/ (car) is ar, and once ear (heart). /âr/ (care) is are or ear (fare, swear). /ôr/ (for) is or, ore, oar, our (scorn, swore, aboard, source);
   sword has a silent w. Builds on: Grade 4 Unit 9. Engine: ../g2-words/ws-unit.js. */
var GROUPS = [
 { blank: 'ear|ar', bin: '/ar/ as in car', tap: '/ar/, as in car', words: ['heart', 'chart', 'starch', 'barge', 'marsh', 'harsh'] },
 { blank: 'ear|are|ar', bin: '/air/ as in care', tap: '/air/, as in care', words: ['swear', 'squares', 'fare', 'scarce', 'flare'] },
 { blank: 'oar|our|ore|or', bin: '/or/ as in for', tap: '/or/, as in for', words: ['aboard', 'swore', 'scorn', 'source', 'thorn', 'force', 'coarse', 'course', 'sword'] }
];
/* CORE29-FIX-WS4 2026-12-24 (LOOK-WS4B: the three trail signs stayed blank all lesson): each word he spells right outside the
   check stays on its sound's trail sign (ar, air, or), the last three on each sign, so the campout fills with his words. */
var ON_SIGN = [[], [], []];
WSU({
id: 'g5-ws4', skill: 'I can spell ar, air and or sounds.', builds: 'Level 4 Unit 9: ar and or', teams: 'ear|are|oar|our|ore|ar|or|ch|sh|rc|ce|ge',
scene: { pic: '/pics/ws4-sc-campout.webp', alt: 'A campout at dusk: two boys roast marshmallows at a campfire, tents, a lookout tower and four blank signboards',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each pile goes on its own trail sign; he spells each word on the upper right sign, over the sky; a piece is added with each first-try right answer */
 places: [{ x: 15, y: 22, w: 26, h: 20 }, { x: 13, y: 53, w: 24, h: 20 }, { x: 87, y: 55, w: 22, h: 20 }],
 at: { x: 74, y: 21, w: 48 },   /* LOOK-WEPICK2 2026-12-23: was x 85, w 22 (only the sign): at 390 the 8 boxes were about 8px wide and he could not read his own spelling; 48% like ws1/ws3 */
 grows: { pieces: ['/pics/ws-w-thorn.webp', '/pics/ws-w-barge.webp'], size: 7, n: 8, path: [[26,91],[74,91],0] },
 draw: function (grew) { var it = window.__ai, w = it && typeof it.n === 'string' ? it.n.toLowerCase() : '';
   if (grew && w && !PV.inCheck) GROUPS.forEach(function (g, j) { if (g.words.indexOf(w) >= 0 && ON_SIGN[j].indexOf(w) < 0) { ON_SIGN[j].push(w); if (ON_SIGN[j].length > 3) ON_SIGN[j].shift(); } });
   if (PV.inCheck) return '';   /* REV LOOK-21-A MUST: the spelling test draws from these same words; the signs show nothing while it asks */
   var P = this.places; return ON_SIGN.map(function (ws, j) { if (!ws.length) return ''; var pl = P[j];
     return '<div style="position:absolute;left:' + pl.x + '%;top:' + pl.y + '%;width:' + (pl.w * .86) + '%;transform:translate(-50%,-50%);text-align:center;font-weight:800;color:#3a2414;line-height:1.15;font-size:clamp(11px,1.45vw,18px);text-shadow:0 0 3px #fff8e8,0 0 6px #fff8e8">' + ws.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div>'; }).join(''); } },
say: { fare: 'f · are (are says /air/)', flare: 'f · l · are (are says /air/)', swore: 's · w · ore (ore says /or/)', bruise: 'b · r · ui · s · e (ui says /oo/)', view: 'v · iew (says /yoo/)', bear: 'b · ear (ear says /air/)', wear: 'w · ear (ear says /air/)', four: 'f · our (our says /or/)', heart: 'h · ear · t (ear says /ar/ here)', swear: 's · w · ear (ear says /air/ here)', sword: 's · or · d (w is silent)', source: 's · our · ce (our says /or/, c says /s/)', course: 'c · our · se (our says /or/)',
 coarse: 'c · oar · se (oar says /or/)', aboard: 'a · board (oar says /or/)', scarce: 's · c · ar · ce (ar says /air/ here; ce says /s/)', squares: 's · qu · are · s', force: 'f · or · ce (c says /s/)', barge: 'b · ar · ge (g says /j/)',
 soothe: 's · oo · th · e', prove: 'p · r · o · v · e (o says /oo/)', uproar: 'up · roar' },
groups: GROUPS,
SENT: {
 heart: 'Learn the poem by ___.', chart: 'Mark your reading on the ___.', starch: 'Potatoes have a lot of ___.', barge: 'A long ___ carried coal down the river.', marsh: 'Frogs live in the wet ___.', harsh: 'The desert sun was ___ and hot.',
 swear: 'Don’t ___ or use bad words.', squares: 'A chessboard has 64 ___.', fare: 'Pay the bus ___ when you get on.', scarce: 'Water was ___ in the desert.', flare: 'The sailors lit a ___ for help.',
 aboard: 'All ___! The train is leaving.', swore: 'He ___ he would never tell a lie again.', scorn: 'Don’t ___ a friend who makes a mistake.', source: 'The ___ of the river is a spring.', thorn: 'A rose has a sharp ___.', force: 'Don’t ___ the door open.', coarse: 'Sandpaper feels ___.', course: 'Of ___ I will help!', sword: 'The knight held a ___.'
},
CLUE: { barge: 'a flat boat for heavy loads', marsh: 'soft, wet land', scarce: 'hard to find', flare: 'a bright light used as a signal', scorn: 'to look down on', coarse: 'rough to touch', source: 'where something comes from', fare: 'the price of a ride' },
RHY: [ ['part', ['heart', 'chart'], ['port', 'fare']], ['bear', ['swear', 'fare'], ['beer', 'thorn']], ['horse', ['force', 'course'], ['harsh', 'scarce']], ['born', ['thorn', 'scorn'], ['barn', 'flare']], ['dare', ['flare', 'square'], ['door', 'marsh']] ],
warm: [ ['view', 'What a view!'], ['bruise', 'I have a bruise.'] ],
review: [ ['prove', 'Can you prove it?'], ['uproar', 'The news caused an uproar.'] ],
heart: [ ['heart', 'Learn it by heart.'], ['sure', 'Are you sure?'], ['sugar', 'Tea with sugar, please.'] ],
sortSay: 'Sort by the vowel sound.', sortHint: 'Say it. Car, care or for?',
hook: { label: 'The harbor', title: 'Vowels with r.', pic: '/pics/ws-w-barge.webp', alt: 'A long flat river barge loaded with coal',
 pair: [ { text: 'A long <b>barge</b> came by.', pic: '/pics/ws-w-barge.webp', alt: 'A long flat river barge loaded with coal' },
         { text: 'Abba sat in a <b>chair</b>.', pic: '/pics/ws-w-chair.webp', alt: 'A wooden kitchen chair' } ],
 point: 'Barge says /ar/, as in car. Chair says /air/, as in care.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">A rose has a sharp ___.</p>', opts: ['thorn', 'thoarn'], right: 0, n: 'thorn',
 why: 'Most /or/ words use just <b>or</b>: <b>thorn</b>, like born.', pay: 'It is or, like born!' },
teach: [
 { label: 'ear = ar', title: 'Watch me spell <em>heart</em>.', parts: ['h', 'ear', 't'], notes: ['/h/. Write <b>h</b>.', '/ar/. Here it is <b>ear</b>. Hear is inside heart!', '/t/. Write <b>t</b>.'], end: 'h + ear + t: heart.', we: { w: 'hearth', hint: 'ear says ar, like heart.' } },
 { label: 'are', title: 'Now <em>flare</em>.', we: { w: 'fare', hint: 'are, like flare.' }, parts: ['f', 'l', 'are'], notes: ['/f/. Write <b>f</b>.', '/l/. Write <b>l</b>.', '/air/ at the end. Write <b>are</b>, like care.'], end: 'Flare, like care.' },
 { label: 'our', title: 'Now <em>source</em>.', we: { w: 'course', hint: 'our, like source.' }, parts: ['s', 'our', 'ce'], notes: ['/s/. Write <b>s</b>.', '/or/. Here it is <b>our</b>, like four.', '/s/ at the end. Write <b>ce</b>.'], end: 'Source, like course.' }
],
who: { kind: 'who', say: 'How do you spell "sword"? Who’s right?', show: '<p class="spsent">The knight held a ___.</p>',
 opts: [ { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'sword' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'sord' } ], right: 0, c: 'sorde',
 why: '<b>Sword</b> has a silent w after s.', pay: 'Shmuli kept the silent w!', hint: 'One letter is silent.' },
we3: { w: 'marsh', hint: 'Spell it: m, ar, sh.' },
par: { who: 'Yehuda', pic: '/pics/g1-harbor-bg.webp', alt: 'A painted harbor with a dock',
 text: 'We went abord a boat at the harbor. I paid the fair. We passed a long barj. Then we sailed by a wet mursh. The wind was harsh. Of corse, I held on tight. That trip was the sorce of many stories.',
 fix: [['abord', 'aboard'], ['fair', 'fare'], ['barj', 'barge'], ['mursh', 'marsh'], ['corse', 'course'], ['sorce', 'source']] },
oops: { say: 'Avi spelled force as forse. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Don’t <b>forse</b> the door open.', opts: ['/s/ at the end is ce here, like source.', 'Force has oar.', 'Force ends with z.'], right: 0, n: 'ce',
 why: 'f · or · ce: <b>force</b>.', pay: 'It is ce at the end!', w: 'force' },
done: { say: 'I can spell ar, air and or!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
