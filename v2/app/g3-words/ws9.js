/* v2/app/g3-words/ws9.js: Level 3 Word Study, Unit 9 (Silent letters: kn, wr, gn, mb).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 16: silent letters. Engine: ws-unit.js. Code: WS.G3.U09. */
WSU({
"id": "g3-ws9",
"skill": "I can spell words with a quiet letter.",
"builds": "Level 2, Unit 16: silent letters",
"scene": {
"pic": "/pics/ws3-u09-doors.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws3-g-door-open.webp",
"/pics/ws3-g-door-open.webp",
"/pics/ws3-g-door-open.webp",
"/pics/ws3-g-door-open.webp",
"/pics/ws3-g-door-open.webp",
"/pics/ws3-g-door-open.webp",
"/pics/ws3-g-door-open.webp",
"/pics/ws3-g-door-open.webp"
],
"size": 9,
"n": 5,
"at": [
[
11,
26
],
[
29,
26
],
[
46,
26
],
[
64,
26
],
[
81,
26
]
],
"path": [
[
6,
12
],
[
94,
12
],
0
]
},
"at": {
"x": 50,
"y": 46,
"w": 44
},
"places": [
{
"x": 22.0,
"y": 64,
"w": 26.0,
"h": 30
},
{
"x": 50.0,
"y": 64,
"w": 26.0,
"h": 30
},
{
"x": 78.0,
"y": 64,
"w": 26.0,
"h": 30
}
]
},
"groups": [
{
"bin": "kn",
"tap": "kn",
"tapSay": "Tap the words that start with kn.",
"blank": "^kn",
"words": [
"knot",
"knock",
"knit",
"knob"
],
"reTry": "A quiet k: kn, like #."
},
{
"bin": "wr",
"tap": "wr",
"tapSay": "Tap the words that start with wr.",
"blank": "^wr",
"words": [
"wrap",
"wreck",
"wrong"
],
"reTry": "A quiet w: wr, like #."
},
{
"bin": "gn, mb",
"tap": "gn, mb",
"tapSay": "Tap the words with gn or mb.",
"blank": "^gn|mb$",
"words": [
"gnaw",
"lamb",
"limb"
],
"reTry": "A quiet letter: gn or mb, like #."
}
],
"SENT": {
"knot": "Tie a ___.",
"knock": "___ on the door.",
"knit": "Bubby can ___ a hat.",
"knob": "Turn the ___.",
"wrap": "___ the gift.",
"wreck": "The old car is a ___.",
"wrong": "That answer is ___.",
"gnaw": "The dog will ___ the bone.",
"lamb": "The ___ is soft.",
"limb": "A ___ fell off the tree."
},
"CLUE": {
"knob": "you turn it to open a door",
"gnaw": "to chew and chew",
"limb": "a big branch",
"wreck": "something broken and smashed",
"knit": "to make a hat from yarn"
},
"RHY": [
[
"clock",
[
"knock",
"block"
],
[
"wrap",
"limb"
]
],
[
"song",
[
"wrong",
"long"
],
[
"knit",
"gnaw"
]
],
[
"hot",
[
"knot",
"pot"
],
[
"lamb",
"wreck"
]
]
],
"warm": [
[
"scrub",
"Scrub your hands."
],
[
"throw",
"Throw it high."
]
],
"review": [
[
"knee",
"I hurt my knee."
],
[
"write",
"Write your name."
]
],
"heart": [
[
"two",
"I have two hands."
],
[
"often",
"We go often."
],
[
"listen",
"Listen to me."
]
],
"sortSay": "Tap 🔊 to hear it. Which letter is quiet?",
"sortHint": "You do not hear it. It is there.",
"hook": {
"label": "Doors",
"title": "The doors are stuck shut!",
"pic": "/pics/ws3-u09-doors.webp",
"alt": "A row of closed front doors on Shabbos Street",
"pair": [
{
"text": "<b>Knock</b> on the door."
},
{
"text": "Turn the <b>knob</b>."
}
],
"point": "Some letters are quiet: <b>k</b>nock, <b>w</b>rap, lam<b>b</b>."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">___ on the door.</p>",
"opts": [
"nock",
"knock"
],
"right": 1,
"n": "knock",
"why": "Knock starts with a quiet <b>k</b>: kn.",
"pay": "Knock has a quiet k!"
},
"teach": [
{
"label": "kn",
"title": "<em>knot</em>.",
"parts": [
"kn",
"o",
"t"
],
"notes": [
"We hear n. We write kn: the k is quiet.",
"Short o.",
"t."
],
"end": "kn at the start: k is quiet."
},
{
"label": "wr",
"title": "Now <em>wreck</em>.",
"parts": [
"wr",
"e",
"ck"
],
"notes": [
"We hear r. We write wr: the w is quiet.",
"Short e.",
"ck."
],
"end": "wr at the start: w is quiet."
},
{
"label": "mb",
"title": "Now <em>limb</em>.",
"we": {"w": "lamb", "hint": "mb at the end, like limb."},
"parts": [
"l",
"i",
"mb"
],
"notes": [
"l.",
"Short i.",
"We hear m. We write mb: the b is quiet."
],
"end": "mb at the end: b is quiet."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"wrap\"? Who's right?",
"show": "<p class=\"spsent\">___ the gift.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "rap"
},
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "wrap"
}
],
"c": "wrapp",
"right": 1,
"why": "Wrap starts with a quiet <b>w</b>: wr.",
"pay": "Naftali wrote the quiet w!",
"hint": "Is there a quiet letter?"
},
"we3": {
"w": "gnaw",
"hint": "Quiet g, then n, then aw."
},
"par": {
"who": "Avi",
"pic": "/pics/ws3-u09-doors.webp",
"alt": "The doors on Shabbos Street",
"text": "I went to nock on the door. I turned the nob. A lam was inside! Bubby likes to nit. I tied a not. Oops, I put it on rong.",
"fix": [
[
"nock",
"knock"
],
[
"nob",
"knob"
],
[
"lam",
"lamb"
],
[
"nit",
"knit"
],
[
"not",
"knot"
],
[
"rong",
"wrong"
]
]
},
"oops": {
"say": "Chaim wrote naw. Why is it wrong?",
"pic": "/pics/ws-pose-chaim-think.webp",
"alt": "Chaim",
"wrote": "The dog will <b>naw</b> the bone.",
"opts": [
"Gnaw starts with a quiet g.",
"It ends with ow.",
"It needs a silent e."
],
"right": 0,
"n": "g",
"why": "<b>g</b>naw: the g is quiet.",
"pay": "Gnaw has a quiet g!",
"w": "gnaw"
},
"done": {
"say": "I can spell words with quiet letters!",
"pic": "/pics/ws3-u09-doors.webp",
"alt": "Every door open",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "kn|wr|gn|mb|ck|ng|aw",
"reteach": {
"way": "say it the funny way to remember the quiet letter",
"teach": [
{
"label": "funny",
"title": "Say it the spelling way: <em>k-nock</em>.",
"parts": [
"k",
"nock"
],
"notes": [
"Say the k just to remember it.",
"Then say nock."
],
"end": "Say k-nock in your head. Write knock."
},
{
"label": "funny2",
"title": "Now <em>lam-b</em>.",
"parts": [
"lam",
"b"
],
"notes": [
"lam.",
"Say the b in your head."
],
"end": "Write lamb."
}
]
}
});
