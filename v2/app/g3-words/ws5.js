/* v2/app/g3-words/ws5.js: Level 3 Word Study, Unit 5 (Long o: o_e, oa, ow, oe).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 13: long o. Engine: ws-unit.js. Code: WS.G3.U05. */
WSU({
"id": "g3-ws5",
"skill": "I can spell long o with o_e, oa, ow and oe.",
"builds": "Level 2, Unit 13: long o",
"scene": {
"pic": "/pics/ws3-u05-boatyard.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws3-g-rowboat.webp",
"/pics/ws3-g-rowboat.webp",
"/pics/ws3-g-rowboat.webp",
"/pics/ws3-g-rowboat.webp",
"/pics/ws3-g-rowboat.webp",
"/pics/ws3-g-rowboat.webp",
"/pics/ws3-g-rowboat.webp",
"/pics/ws3-g-rowboat.webp"
],
"size": 8,
"n": 8,
"at": [
[
16,
30
],
[
30,
30
],
[
44,
28
],
[
58,
31
],
[
70,
29
],
[
23,
36
],
[
37,
36
],
[
51,
35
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
"x": 18.5,
"y": 64,
"w": 19.0,
"h": 30
},
{
"x": 39.5,
"y": 64,
"w": 19.0,
"h": 30
},
{
"x": 60.5,
"y": 64,
"w": 19.0,
"h": 30
},
{
"x": 81.5,
"y": 64,
"w": 19.0,
"h": 30
}
]
},
"groups": [
{
"bin": "o_e",
"tap": "o_e",
"tapSay": "Tap the words with o, then silent e.",
"blank": "o(?=[^aeiou]e$)|e$",
"words": [
"stone",
"globe"
],
"reTry": "o, a letter, silent e, like #."
},
{
"bin": "oa",
"tap": "oa",
"tapSay": "Tap the words with oa.",
"blank": "oa",
"words": [
"coast",
"roast",
"soap"
],
"reTry": "oa in the middle, like #."
},
{
"bin": "ow",
"tap": "ow",
"tapSay": "Tap the words with ow.",
"blank": "ow",
"words": [
"snow",
"grown",
"elbow",
"window"
],
"reTry": "ow, like #."
},
{
"bin": "oe",
"tap": "oe",
"tapSay": "Tap the word with oe.",
"blank": "oe",
"words": [
"tiptoe"
],
"reTry": "oe, like toe."
}
],
"cue": { "grown": "got bigger" },
"SENT": {
"stone": "He threw a ___ in the lake.",
"globe": "Find our city on the ___.",
"coast": "We drove along the ___.",
"roast": "Ima made a ___ for Shabbos.",
"soap": "Wash your hands with ___ and water.",
"snow": "The ___ is deep.",
"grown": "The plant has ___ tall.",
"tiptoe": "We ___ past the baby.",
"elbow": "I hurt my ___.",
"window": "Look out the ___."
},
"CLUE": {
"globe": "a round map of the world",
"coast": "land next to the sea",
"elbow": "where your arm bends",
"tiptoe": "to walk on your toes",
"window": "glass in a wall to look out"
},
"RHY": [
[
"boast",
[
"coast",
"roast"
],
[
"soap",
"stone"
]
],
[
"bone",
[
"stone",
"cone"
],
[
"snow",
"globe"
]
],
[
"blow",
[
"snow",
"slow"
],
[
"coast",
"stone"
]
]
],
"warm": [
[
"bright",
"The light is bright."
],
[
"tied",
"He tied a knot."
]
],
"review": [
[
"coat",
"Zip your coat."
],
[
"toe",
"I hurt my toe."
]
],
"heart": [
[
"done",
"I am done."
],
[
"money",
"Put the money away."
],
[
"only",
"I have only one."
]
],
"sortSay": "Tap 🔊 to hear it. Which long o?",
"sortHint": "Long o at the end: ow.",
"hook": {
"label": "Boats",
"title": "The boats drifted away!",
"pic": "/pics/ws3-u05-boatyard.webp",
"alt": "An empty dock on a calm lake",
"pair": [
{
"text": "A boat <b>window</b>."
},
{
"text": "Along the <b>coast</b>."
}
],
"point": "<b>oa</b> in the middle. <b>ow</b> at the end."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">The ___ is deep.</p>",
"opts": [
"snoa",
"snow"
],
"right": 1,
"n": "snow",
"why": "Long o at the end is often <b>ow</b>. Words do not end in oa.",
"pay": "Snow ends with ow!"
},
"teach": [
{
"label": "oa",
"title": "<em>coast</em>.",
"parts": [
"c",
"oa",
"s",
"t"
],
"notes": [
"c.",
"Long o in the middle: oa.",
"s.",
"t."
],
"end": "In the middle: oa."
},
{
"label": "ow",
"title": "Now <em>elbow</em>.",
"parts": [
"el",
"bow"
],
"notes": [
"el.",
"bow: long o at the end, ow."
],
"end": "At the end: ow."
},
{
"label": "o_e",
"title": "Now <em>globe</em>.",
"parts": [
"g",
"l",
"o",
"b",
"e"
],
"notes": [
"g.",
"l.",
"o.",
"b.",
"Silent e makes o say its name."
],
"end": "o, a letter, silent e."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"soap\"? Who's right?",
"show": "<p class=\"spsent\">Wash with ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "sowp"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "soap"
}
],
"c": "sope",
"right": 1,
"why": "Soap is spelled with <b>oa</b>, like boat.",
"pay": "Avi put oa in the middle!",
"hint": "Is the long o at the end?"
},
"we3": {
"w": "window",
"hint": "Two parts: win + dow. Long o at the end."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws3-u05-boatyard.webp",
"alt": "The boatyard",
"text": "We went to the cost. I sat by the windo. I hit my elboe on a ston. Then it began to sno. We went home to a hot roste.",
"fix": [
[
"cost",
"coast"
],
[
"windo",
"window"
],
[
"elboe",
"elbow"
],
[
"ston",
"stone"
],
[
"sno",
"snow"
],
[
"roste",
"roast"
]
]
},
"oops": {
"say": "Chaim wrote grone. Why is it wrong?",
"pic": "/pics/ws-pose-chaim-explain.webp",
"alt": "Chaim",
"wrote": "The plant has <b>grone</b> tall.",
"opts": [
"Grown comes from grow: ow.",
"He left out the r.",
"It needs oa."
],
"right": 0,
"n": "ow",
"why": "grow + n = <b>grown</b>.",
"pay": "Grown has ow, like grow!",
"w": "grown"
},
"done": {
"say": "I can spell long o four ways!",
"pic": "/pics/ws3-u05-boatyard.webp",
"alt": "The dock, full of boats",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "oa|ow|oe",
"say": {
"tiptoe": "tip · toe",
"elbow": "el · bow",
"window": "win · dow"
},
"reteach": {
"way": "a word inside a word",
"teach": [
{
"label": "inside",
"title": "Find <em>grow</em> in grown.",
"parts": [
"grow",
"n"
],
"notes": [
"grow: ow.",
"add n."
],
"end": "Grown keeps the ow of grow."
},
{
"label": "inside2",
"title": "Find <em>toe</em> in tiptoe.",
"parts": [
"tip",
"toe"
],
"notes": [
"tip.",
"toe: oe, like your toe."
],
"end": "Tiptoe keeps the oe of toe."
}
]
}
});
