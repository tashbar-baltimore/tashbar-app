/* v2/app/g3-words/ws2.js: Level 3 Word Study, Unit 2 (Long a: a_e, ai, ay).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 11: long a. Engine: ws-unit.js. Code: WS.G3.U02. */
WSU({
"id": "g3-ws2",
"skill": "I can spell long a with a_e, ai and ay.",
"builds": "Level 2, Unit 11: long a",
"scene": {
"pic": "/pics/ws3-u02-paint.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws3-g-paintcan.webp",
"/pics/ws3-g-paintcan.webp",
"/pics/ws3-g-paintcan.webp",
"/pics/ws3-g-paintcan.webp",
"/pics/ws3-g-paintcan.webp",
"/pics/ws3-g-paintcan.webp",
"/pics/ws3-g-paintcan.webp",
"/pics/ws3-g-paintcan.webp"
],
"size": 6,
"n": 8,
"at": [
[
30,
18
],
[
42,
18
],
[
54,
18
],
[
66,
18
],
[
30,
32
],
[
42,
32
],
[
54,
32
],
[
66,
32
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
"bin": "a_e",
"tap": "a_e",
"tapSay": "Tap the words with a, then silent e.",
"blank": "a(?=[^aeiou]e$)|e$",
"words": [
"plane",
"crate",
"mistake"
],
"reTry": "a, a letter, silent e, like #."
},
{
"bin": "ai",
"tap": "ai",
"tapSay": "Tap the words with ai.",
"blank": "ai",
"words": [
"paint",
"stain",
"raisin",
"rainbow"
],
"reTry": "ai in the middle, like #."
},
{
"bin": "ay",
"tap": "ay",
"tapSay": "Tap the words with ay.",
"blank": "ay",
"words": [
"tray",
"sway",
"delay"
],
"reTry": "ay at the end, like #."
}
],
"SENT": {
"paint": "We ___ the fence blue.",
"stain": "There is a ___ on my shirt.",
"tray": "Ima carried the food on a ___.",
"sway": "The trees ___ in the wind.",
"plane": "The ___ flew over us.",
"crate": "The apples came in a wooden ___.",
"delay": "The rain made a ___.",
"raisin": "He ate one ___.",
"rainbow": "A ___ came after the rain.",
"mistake": "I got it wrong. It was a ___."
},
"CLUE": {
"raisin": "a dried grape",
"crate": "a big wooden box",
"sway": "to move from side to side",
"delay": "when something is late",
"stain": "a spot that will not wash out"
},
"RHY": [
[
"play",
[
"tray",
"sway"
],
[
"paint",
"crate"
]
],
[
"plate",
[
"crate",
"late"
],
[
"stain",
"plane"
]
],
[
"rain",
[
"stain",
"train"
],
[
"tray",
"crate"
]
]
],
"warm": [
[
"frost",
"There is frost on the car."
],
[
"trunk",
"The trunk is wide."
]
],
"review": [
[
"train",
"The train is long."
],
[
"hay",
"The horse eats hay."
]
],
"heart": [
[
"could",
"I could see the lake."
],
[
"should",
"You should rest."
],
[
"because",
"I came because you asked."
]
],
"sortSay": "Tap 🔊 to hear it. Where is the long a?",
"sortHint": "At the end: ay. In the middle: ai or a_e.",
"hook": {
"label": "Paint",
"title": "The paint cans lost their names!",
"pic": "/pics/ws3-u02-paint.webp",
"alt": "An empty paint shop with three shelves",
"pair": [
{
"text": "A can of <b>paint</b>."
},
{
"text": "A <b>tray</b> of cans."
}
],
"point": "<b>ai</b> in the middle. <b>ay</b> at the end."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Put the cups on the ___.</p>",
"opts": [
"trai",
"tray"
],
"right": 1,
"n": "tray",
"why": "Long a at the end of a word: <b>ay</b>. A word does not end in ai.",
"pay": "Tray ends with ay!"
},
"teach": [
{
"label": "ai",
"title": "<em>paint</em>.",
"parts": [
"p",
"ai",
"n",
"t"
],
"notes": [
"p.",
"Long a in the middle: ai.",
"n.",
"t."
],
"end": "In the middle: ai."
},
{
"label": "ay",
"title": "Now <em>delay</em>.",
"parts": [
"d",
"e",
"l",
"ay"
],
"notes": [
"d.",
"e.",
"l.",
"Long a at the end: ay."
],
"end": "At the end: ay."
},
{
"label": "a_e",
"title": "Now <em>crate</em>.",
"parts": [
"c",
"r",
"a",
"t",
"e"
],
"notes": [
"c.",
"r.",
"a.",
"t.",
"Silent e makes a say its name."
],
"end": "a, a letter, then silent e."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"stain\"? Who's right?",
"show": "<p class=\"spsent\">There is a ___ on my shirt.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "stain"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "stayn"
}
],
"c": "stane",
"right": 0,
"why": "Stain is spelled with <b>ai</b>, like rain.",
"pay": "Dovid put ai in the middle!",
"hint": "Is the long a at the end?"
},
"we3": {
"w": "rainbow",
"hint": "Two parts: rain + bow."
},
"par": {
"who": "Avi",
"pic": "/pics/ws3-u02-paint.webp",
"alt": "The paint shop",
"text": "I got a can of pant. I set it on a trai. A big plain flew by. Oops! I made a mistak. Now there is a stane. But then I saw a rainbo!",
"fix": [
[
"pant",
"paint"
],
[
"trai",
"tray"
],
[
"plain",
"plane"
],
[
"mistak",
"mistake"
],
[
"stane",
"stain"
],
[
"rainbo",
"rainbow"
]
]
},
"oops": {
"say": "Chaim wrote swai. Why is it wrong?",
"pic": "/pics/ws-pose-chaim-think.webp",
"alt": "Chaim",
"wrote": "The trees <b>swai</b> in the wind.",
"opts": [
"Long a at the end is ay.",
"He left out the w.",
"It needs a silent e."
],
"right": 0,
"n": "ay",
"why": "The long a is at the end: <b>sway</b>.",
"pay": "Sway ends with ay!",
"w": "sway"
},
"done": {
"say": "I can spell long a three ways!",
"pic": "/pics/ws3-u02-paint.webp",
"alt": "The paint shop, shelves full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ai|ay",
"say": {
"rainbow": "rain · bow",
"mistake": "mis · take",
"raisin": "rai · sin",
"delay": "de · lay"
},
"reteach": {
"way": "where the sound sits in the word",
"teach": [
{
"label": "where",
"title": "Where is the long a?",
"parts": [
"tr",
"ay"
],
"notes": [
"Say tray. The long a is the last sound.",
"Last sound: ay."
],
"end": "Last: ay."
},
{
"label": "where2",
"title": "Now <em>stain</em>.",
"parts": [
"st",
"ai",
"n"
],
"notes": [
"st.",
"Long a, then n comes after it: ai.",
"n."
],
"end": "A sound after it: ai or a_e."
}
]
}
});
