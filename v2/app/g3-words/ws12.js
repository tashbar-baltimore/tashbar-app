/* v2/app/g3-words/ws12.js: Level 3 Word Study, Unit 12 (ou, ow, oi, oy).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Units 21-22: ou, ow, oy, oi. Engine: ws-unit.js. Code: WS.G3.U12. */
WSU({
"id": "g3-ws12",
"skill": "I can spell ou, ow, oi and oy.",
"builds": "Level 2, Units 21-22: ou, ow, oy, oi",
"scene": {
"pic": "/pics/ws3-u12-toystore.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-robot.webp",
"/pics/ws-w-marble.webp",
"/pics/ws-w-wagon.webp",
"/pics/ws-w-train.webp",
"/pics/ws-w-bubble.webp",
"/pics/ws-w-robot.webp",
"/pics/ws-w-marble.webp",
"/pics/ws-w-wagon.webp"
],
"size": 6,
"n": 8,
"at": [
[
22,
12
],
[
30,
12
],
[
38,
12
],
[
46,
12
],
[
54,
12
],
[
62,
12
],
[
70,
12
],
[
78,
12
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
"bin": "ou",
"tap": "ou",
"tapSay": "Tap the words with ou.",
"blank": "ou",
"words": [
"mouth",
"couch",
"sprout"
],
"reTry": "ou in the middle, like #."
},
{
"bin": "ow",
"tap": "ow",
"tapSay": "Tap the words with ow.",
"blank": "ow",
"words": [
"towel",
"power"
],
"reTry": "ow, like #."
},
{
"bin": "oi",
"tap": "oi",
"tapSay": "Tap the words with oi.",
"blank": "oi",
"words": [
"spoil",
"boil",
"voice"
],
"reTry": "oi in the middle, like #."
},
{
"bin": "oy",
"tap": "oy",
"tapSay": "Tap the words with oy.",
"blank": "oy",
"words": [
"annoy",
"loyal"
],
"reTry": "oy, like #."
}
],
"SENT": {
"mouth": "Open your ___.",
"couch": "Sit on the ___.",
"sprout": "The seed will ___ and grow.",
"towel": "Dry off with a ___.",
"power": "The ___ went out in the storm.",
"spoil": "Milk can ___.",
"boil": "Let the water ___.",
"voice": "He has a loud ___.",
"annoy": "Do not ___ your brother.",
"loyal": "A good friend is ___."
},
"CLUE": {
"sprout": "to start to grow",
"power": "what makes the lights work",
"loyal": "a friend who sticks with you",
"spoil": "to go bad",
"annoy": "to bother someone"
},
"RHY": [
[
"out",
[
"sprout",
"shout"
],
[
"couch",
"boil"
]
],
[
"foil",
[
"boil",
"spoil"
],
[
"power",
"voice"
]
],
[
"shower",
[
"power",
"tower"
],
[
"mouth",
"boil"
]
]
],
"warm": [
[
"third",
"He came in third."
],
[
"nurse",
"The nurse smiled."
]
],
"review": [
[
"cloud",
"A cloud is in the sky."
],
[
"coin",
"I found a coin."
]
],
"heart": [
[
"brought",
"He brought a gift."
],
[
"know",
"I know the way."
],
[
"own",
"It is my own."
]
],
"sortSay": "Tap 🔊 to hear it. ou, ow, oi or oy?",
"sortHint": "At the end: ow, oy. Before a vowel too.",
"hook": {
"label": "Toys",
"title": "The toys fell off the shelves!",
"pic": "/pics/ws3-u12-toystore.webp",
"alt": "A toy store with empty shelves",
"pair": [
{
"text": "Sit on the <b>couch</b>."
},
{
"text": "A loud <b>voice</b>."
}
],
"point": "ou and ow sound alike. oi and oy sound alike."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Let the water ___.</p>",
"opts": [
"boil",
"boyl"
],
"right": 0,
"n": "boil",
"why": "In the middle, before l: <b>oi</b>.",
"pay": "Boil has oi!"
},
"teach": [
{
"label": "ou",
"title": "<em>couch</em>.",
"parts": [
"c",
"ou",
"ch"
],
"notes": [
"c.",
"ou in the middle.",
"ch."
],
"end": "In the middle: often ou."
},
{
"label": "ow",
"title": "Now <em>towel</em>.",
"parts": [
"tow",
"el"
],
"notes": [
"tow: ow, then a vowel comes next.",
"el."
],
"end": "Before a vowel: often ow."
},
{
"label": "oy",
"title": "Now <em>loyal</em>.",
"parts": [
"loy",
"al"
],
"notes": [
"loy: oy, then a vowel.",
"al."
],
"end": "Before a vowel: often oy."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"voice\"? Who's right?",
"show": "<p class=\"spsent\">He has a loud ___.</p>",
"opts": [
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "voyce"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "voice"
}
],
"c": "vois",
"right": 1,
"why": "In the middle: <b>oi</b>, then ce.",
"pay": "Avi wrote oi!",
"hint": "Is the sound in the middle?"
},
"we3": {
"w": "sprout",
"hint": "spr, ou, t."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws3-u12-toystore.webp",
"alt": "The toy store",
"text": "The powr went out in the store. I sat on the cowch. My mowth was dry. Do not let the milk spoyl. A loial friend helped me. Do not annoi him.",
"fix": [
[
"powr",
"power"
],
[
"cowch",
"couch"
],
[
"mowth",
"mouth"
],
[
"spoyl",
"spoil"
],
[
"loial",
"loyal"
],
[
"annoi",
"annoy"
]
]
},
"oops": {
"say": "Dovid wrote annoi. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Do not <b>annoi</b> your brother.",
"opts": [
"Words end with oy, not oi.",
"It needs one n.",
"It ends with ur."
],
"right": 0,
"n": "oy",
"why": "an · n<b>oy</b>: oy at the end.",
"pay": "Annoy ends with oy!",
"w": "annoy"
},
"done": {
"say": "I can spell ou, ow, oi and oy!",
"pic": "/pics/ws3-u12-toystore.webp",
"alt": "The toy store, shelves full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ou|ow|oi|oy",
"say": {
"towel": "tow · el",
"annoy": "an · noy",
"power": "pow · er",
"loyal": "loy · al"
},
"reteach": {
"way": "the end of the word",
"teach": [
{
"label": "end",
"title": "At the very end: <em>cow</em>, <em>boy</em>.",
"parts": [
"c-ow",
"b-oy"
],
"notes": [
"cow: ow at the end.",
"boy: oy at the end."
],
"end": "Words end with ow and oy, not ou and oi."
},
{
"label": "mid",
"title": "In the middle: <em>out</em>, <em>oil</em>.",
"parts": [
"ou-t",
"oi-l"
],
"notes": [
"out: ou.",
"oil: oi."
],
"end": "In the middle: ou and oi most of the time."
}
]
}
});
