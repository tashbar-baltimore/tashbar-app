/* v2/app/g2-words/ws18.js: Grade 2 Word Study, Unit 18 (or, ore, oar, ar).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 18: her word list (port north more store oar roar board part start park), review words (first hurt) and heart words (carry, people; "ago" left for the mixed review of later units).
   Builds on: Unit 17: /er/ with er, ir, ur and or. The sort hides the r part of each card (he taps the speaker to hear it).
   The taps name exactly what they want: "store" has the letters o-r and "roar" has a-r, so "Tap every word with or / ar" would mark a right card wrong (MISTAKES 62).
   Engine: ws-unit.js. Code: WS.G2.U18. */
WSU({
"id": "g2-ws18",
"skill": "I can spell the sound in for with or, ore and oar, and the sound in car with ar.",
"builds": "Unit 17: er with er, ir, ur and or (her, bird, fur, work)",
"scene": {"pic": "/pics/ws-u18-port.webp", "alt": "Friends at a harbor dock; one rows a small boat", "places": [{"x": 13, "y": 86, "w": 23, "h": 18}, {"x": 38, "y": 86, "w": 23, "h": 18}, {"x": 63, "y": 86, "w": 23, "h": 18}, {"x": 87, "y": 86, "w": 23, "h": 18}], "at": {"x": 76, "y": 76, "w": 40}, "grows": {"pieces": ["/pics/ws2-g-rowboat.webp"], "size": 8, "n": 10, "at": [[10, 60, 0], [22, 58, 0], [34, 62, 0], [8, 75, 0], [20, 78, 0], [32, 80, 0], [12, 90, 0], [25, 92, 0], [40, 70, 0], [5, 48, 0]]}},
"today": "or, ore, oar, and ar.",
"reteach": {"way": "find the r team", "teach": [{"label": "store", "title": "Say <em>store</em>.", "parts": ["s", "t", "ore"], "notes": ["s.", "t.", "ore at the end."], "end": "<b>store</b>."}, {"label": "park", "title": "Say <em>park</em>.", "parts": ["p", "ar", "k"], "notes": ["p.", "ar, as in car.", "k."], "end": "<b>park</b>."}]},
"tryActs": ["gap:1", "sort", "gap:3", "sent", "fix:1", "clue"],
"groups": [
{
"bin": "or",
"tap": "or",
"blank": "or",
"words": [
"port",
"north"
],
"tapSay": "Tap the or words, not ore or oar."
},
{
"bin": "ore",
"tap": "ore",
"blank": "ore$",
"words": [
"more",
"store"
]
},
{
"bin": "oar",
"tap": "oar",
"blank": "oar",
"words": [
"oar",
"roar",
"board"
]
},
{
"bin": "ar",
"tap": "ar",
"blank": "ar",
"words": [
"part",
"start",
"park"
],
"tapSay": "Tap the words that say ar, like car."
}
],
"SENT": {
"port": "The ship sails into the ___.",
"north": "The wind blows from the ___.",
"more": "Can I have one ___ plum?",
"store": "We got milk at the ___.",
"oar": "Row the boat with an ___.",
"roar": "The big cat can ___.",
"board": "Write it on the ___.",
"part": "Eli has a ___ in the play.",
"start": "The race will ___ at nine.",
"park": "We play in the ___."
},
"CLUE": {
"north": "the way up on a map",
"oar": "a long stick to row a boat",
"roar": "a big, loud sound",
"port": "a spot by the sea for ships",
"board": "a flat slab to write on"
},
"RHY": [
[
"for",
[
"more",
"oar"
],
[
"part",
"start"
]
],
[
"sport",
[
"port",
"short"
],
[
"part",
"north"
]
],
[
"cart",
[
"part",
"start"
],
[
"port",
"board"
]
],
[
"bark",
[
"park",
"dark"
],
[
"port",
"roar"
]
],
[
"core",
[
"store",
"roar"
],
[
"start",
"north"
]
]
],
"warm": [
[
"shirt",
"Avi has a clean white shirt."
],
[
"work",
"We work hard in class."
]
],
"review": [
[
"first",
"Dovid was first in line."
],
[
"hurt",
"I fell and hurt my leg."
]
],
"heart": [
[
"carry",
"Can you carry the bag?"
],
[
"people",
"Lots of people came."
]
],
"sortSay": "Tap 🔊 to hear it. Sort by the r part.",
"cue": {
"oar": "to row a boat"
},
"sortHint": "Is it or, ore, oar or ar?",
"hook": {
"label": "At the store",
"title": "For, more, oar: one sound.",
"pic": "/pics/ws-bg-library.webp",
"alt": "A quiet corner with shelves, a table and two chairs",
"pair": [
{
"text": "We go to the <b>store</b>."
},
{
"text": "Row with an <b>oar</b>."
}
],
"point": "<b>Store</b> has ore. <b>Oar</b> has oar. Both say or."
},
"hookb": {
"kind": "pick",
"say": "Which word has oar?",
"show": "<p class=\"spsent\">or with <b>oar</b>.</p>",
"opts": [
"roar",
"more"
],
"right": 0,
"n": "roar",
"why": "r · <b>oar</b>. The oar says or.",
"pay": "Roar has oar!"
},
"teach": [
{
"label": "or",
"title": "Watch me spell <em>north</em>.",
"parts": [
"n",
"or",
"th"
],
"notes": [
"Write <b>n</b>.",
"Write <b>or</b>.",
"Write <b>th</b>."
],
"end": "The or says or: north."
},
{
"label": "ore",
"title": "Now <em>store</em>.",
"parts": [
"s",
"t",
"ore"
],
"notes": [
"Write <b>s</b>.",
"Write <b>t</b>.",
"or at the end. This time it is <b>ore</b>. The e is silent."
],
"end": "Store ends with ore."
},
{
"label": "oar",
"title": "Now <em>board</em>.",
"parts": [
"b",
"oar",
"d"
],
"notes": [
"Write <b>b</b>.",
"You hear or. This time it is <b>oar</b>.",
"Write <b>d</b>."
],
"end": "The oar says or: board."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"roar\"? Who's right?",
"show": "<p class=\"spsent\">The big cat can ___.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "roar"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "rore"
}
],
"c": "ror",
"right": 0,
"why": "Roar has <b>oar</b>, like the oar of a boat: r · oar.",
"pay": "Chaim wrote oar!",
"hint": "Think of the oar of a boat."
},
"we3": {
"w": "more",
"hint": "It ends in ore, with a silent e."
},
"par": {
"who": "Shmuli",
"pic": "/pics/ws-bg-desk.webp",
"alt": "A wooden desk with an open notebook, a pencil and a lamp",
"text": "Abba took me to the stor. We got mor milk. Then we went down to the poart to see the ships. A man let me row his boat with an ore. A big seal on the dock let out a rore! I will write it all on the bord.",
"fix": [
[
"stor",
"store"
],
[
"mor",
"more"
],
[
"poart",
"port"
],
[
"ore",
"oar"
],
[
"rore",
"roar"
],
[
"bord",
"board"
]
]
},
"oops": {
"say": "Dovid wrote borde. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Write it on the <b>borde</b>.",
"opts": [
"Board has oar, not or.",
"He left out the d.",
"Board needs two r's."
],
"right": 0,
"n": "oar",
"why": "<b>Board</b> has <b>oar</b>: b · oar · d. No e at the end.",
"pay": "Board has oar!",
"w": "board"
},
"done": {
"say": "I can spell or, ore, oar and ar!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "oar|ore|or|ar"
});
