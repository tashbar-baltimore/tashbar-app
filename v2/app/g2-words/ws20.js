/* v2/app/g2-words/ws20.js: Grade 2 Word Study, Unit 20 (are, air, ear, ere).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 20: her word list (dare stare fare hair pair chair bear pear where there), review words (dear cheers) and heart words.
   Changes from the book: her heart word "knew" follows the rules (kn, ew: Units 15-16), so it is left out (MISTAKES 2).
   Builds on: Unit 19: eer, ear and ere. Many of these words sound like another word (pair, pear; fare, fair; there, their), so every such card carries a short cue (MISTAKES 3b), and the spoken sentence names the word.
   Engine: ws-unit.js. Code: WS.G2.U20. */
WSU({
"id": "g2-ws20",
"skill": "I can spell the sound in air with are, air, ear and ere.",
"builds": "Unit 19: eer, ear and ere (deer, near, here)",
"scene": {"pic": "/pics/ws-u20-chair.webp", "alt": "Zaidy sleeps smiling in an armchair by the fireplace as Naftali shows a picture book", "places": [{"x": 13, "y": 86, "w": 23, "h": 18}, {"x": 38, "y": 86, "w": 23, "h": 18}, {"x": 63, "y": 86, "w": 23, "h": 18}, {"x": 87, "y": 86, "w": 23, "h": 18}], "at": {"x": 20, "y": 22, "w": 32}, "grows": {"pieces": ["/pics/ws-w-peach.webp"], "size": 4, "n": 8, "at": [[40, 14, 0], [45, 14, 0], [50, 14, 0], [55, 14, 0], [60, 14, 0], [65, 14, 0], [70, 14, 0], [75, 14, 0]]}},
"today": "The sound in air: are, air, ear, ere.",
"reteach": {"way": "spell it by what it means", "teach": [{"label": "pear", "title": "The fruit: <em>pear</em>.", "parts": ["p", "ear"], "notes": ["p.", "ear."], "end": "The fruit: <b>pear</b>."}, {"label": "pair", "title": "Two socks: a <em>pair</em>.", "parts": ["p", "air"], "notes": ["p.", "air."], "end": "Two of a kind: <b>pair</b>."}]},
"tryActs": ["sent", "sort", "sent", "clue", "sortBig", "hear"],
"groups": [
{
"bin": "are",
"tap": "are",
"blank": "are$",
"words": [
"dare",
"stare",
"fare"
]
},
{
"bin": "air",
"tap": "air",
"blank": "air",
"words": [
"hair",
"pair",
"chair"
]
},
{
"bin": "ear",
"tap": "ear",
"blank": "ear",
"words": [
"bear",
"pear"
]
},
{
"bin": "ere",
"tap": "ere",
"blank": "ere$",
"words": [
"where",
"there"
]
}
],
"cue": {
"pair": "two of a kind",
"pear": "to eat",
"fare": "for the bus",
"bear": "big and brown",
"there": "not here",
"where": "Where is it?",
"stare": "look and look",
"hair": "on your head"
},
"SENT": {
"dare": "Do you ___ to go first?",
"stare": "It is not nice to ___ at people.",
"fare": "Abba paid the bus ___.",
"hair": "Zeidy has white ___.",
"pair": "I got a new ___ of socks.",
"chair": "Sit on the ___.",
"bear": "A big brown ___ ate the fish.",
"pear": "I ate a ripe ___ from the tree.",
"where": "I do not know ___ my hat is.",
"there": "Put the box ___, not here."
},
"CLUE": {
"fare": "what you pay to ride a bus",
"stare": "to look and look",
"pair": "two of a kind",
"dare": "to be brave and try",
"bear": "a big, brown, wild beast"
},
"RHY": [
[
"care",
[
"dare",
"hair"
],
[
"dear",
"north"
]
],
[
"air",
[
"pair",
"bear"
],
[
"here",
"clear"
]
],
[
"fair",
[
"chair",
"there"
],
[
"near",
"store"
]
],
[
"share",
[
"stare",
"pear"
],
[
"steer",
"more"
]
],
[
"rare",
[
"fare",
"where"
],
[
"cheers",
"roar"
]
]
],
"warm": [
[
"steer",
"Abba will steer the van."
],
[
"clear",
"The glass is clear."
]
],
"review": [
[
"dear",
"Zeidy is very dear to me."
],
[
"cheers",
"The class cheers when we win."
]
],
"heart": [
[
"never",
"I never get up late."
],
[
"talk",
"We talk at lunch."
]
],
"sortSay": "Tap 🔊 to hear it. Sort by the air part.",
"sortHint": "Read the small words. They tell you which one.",
"hook": {
"label": "Same sound",
"title": "Pair and pear.",
"pic": "/pics/ws-bg-kitchen.webp",
"alt": "A home kitchen table with apple slices, milk and a notebook",
"pair": [
{
"text": "A <b>pair</b> of socks."
},
{
"text": "A ripe <b>pear</b>."
}
],
"point": "<b>Pair</b> has air. <b>Pear</b> has ear. They sound the same."
},
"hookb": {
"kind": "pick",
"say": "Which word has air?",
"show": "<p class=\"spsent\">The sound in air, with <b>air</b>: chair.</p>",
"opts": [
"chair",
"stare"
],
"right": 0,
"n": "chair",
"why": "ch · <b>air</b>.",
"pay": "Chair has air!"
},
"teach": [
{
"label": "air",
"title": "Watch me spell <em>chair</em>.",
"parts": [
"ch",
"air"
],
"notes": [
"Write <b>ch</b>.",
"The sound in air. In chair it is <b>air</b>."
],
"end": "Chair: ch · air."
},
{
"label": "are",
"title": "Now <em>stare</em>.",
"parts": [
"s",
"t",
"are"
],
"notes": [
"Write <b>s</b>.",
"Write <b>t</b>.",
"The sound in air, at the end. In stare it is <b>are</b>. The e is silent."
],
"end": "Stare ends with are."
},
{
"label": "ear",
"title": "Now <em>bear</em>.",
"parts": [
"b",
"ear"
],
"notes": [
"Write <b>b</b>.",
"The sound in air. In bear it is <b>ear</b>."
],
"end": "Bear has ear, like pear.", "we": {"w": "where", "hint": "The sound in air. In where it is ere."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"there\"? Who's right?",
"show": "<p class=\"spsent\">Put the box ___, not here.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "thair"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "there"
}
],
"c": "thare",
"right": 1,
"why": "<b>There</b> ends with <b>ere</b>, like where. Look: there has here in it!",
"pay": "Dovid wrote ere!",
"hint": "There and here go together."
},
"we3": {
"w": "where",
"hint": "The sound in air, at the end: ere."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws-bg-kitchen.webp",
"alt": "A home kitchen table with apple slices, milk and a notebook",
"text": "Zeidy sat in his chare by the fire. He ate a ripe pare. His white hare shone in the light. I sat thare on the rug and told him a tale. It was a tale of a big brown bair. Zeidy did not stair at me. He shut his eyes!",
"fix": [
[
"chare",
"chair"
],
[
"pare",
"pear"
],
[
"hare",
"hair"
],
[
"thare",
"there"
],
[
"bair",
"bear"
],
[
"stair",
"stare"
]
]
},
"oops": {
"say": "Dovid wrote fair. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Abba paid the bus <b>fair</b>.",
"opts": [
"The bus fare has are.",
"He left out the r.",
"Fare has two a's."
],
"right": 0,
"n": "are",
"why": "The bus <b>fare</b> has <b>are</b>. A <b>fair</b> is a fun day out.",
"pay": "Fare has are!",
"w": "fare"
},
"done": {
"say": "I can spell are, air, ear and ere!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "are|air|ear|ere"
});
