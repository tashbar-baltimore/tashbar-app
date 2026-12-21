/* v2/app/g3-words/ws6.js: Level 3 Word Study, Unit 6 (The oo in moon: u_e, ew, ue, oo).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 23: oo, ew, ue, ui. Engine: ws-unit.js. Code: WS.G3.U06. */
WSU({
"id": "g3-ws6",
"skill": "I can spell oo four ways.",
"builds": "Level 2, Unit 23: oo, ew, ue, ui",
"scene": {
"pic": "/pics/ws3-u06-music.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws3-g-violin.webp",
"/pics/ws-w-piano.webp",
"/pics/ws-w-radio.webp",
"/pics/ws-w-bell.webp",
"/pics/ws3-g-violin.webp",
"/pics/ws-w-piano.webp",
"/pics/ws-w-bell.webp",
"/pics/ws-w-radio.webp"
],
"size": 6,
"n": 8,
"at": [
[
48,
17
],
[
56,
17
],
[
64,
17
],
[
72,
17
],
[
46,
31
],
[
53,
31
],
[
60,
31
],
[
67,
31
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
"bin": "u_e",
"tap": "u_e",
"tapSay": "Tap the words with u, then silent e.",
"blank": "u(?=[^aeiou]e$)|e$",
"words": [
"flute",
"prune",
"tune"
],
"reTry": "u, a letter, silent e, like #."
},
{
"bin": "ew",
"tap": "ew",
"tapSay": "Tap the words with ew.",
"blank": "ew",
"words": [
"chew",
"crew"
],
"reTry": "ew, like #."
},
{
"bin": "ue",
"tap": "ue",
"tapSay": "Tap the words with ue.",
"blank": "ue",
"words": [
"true",
"clue"
],
"reTry": "ue, like #."
},
{
"bin": "oo",
"tap": "oo",
"tapSay": "Tap the words with oo.",
"blank": "oo",
"words": [
"spoon",
"broom",
"scoop"
],
"reTry": "oo, like #."
}
],
"SENT": {
"flute": "He plays the ___.",
"prune": "A ___ is a dried plum.",
"tune": "Hum a ___.",
"chew": "___ your food well.",
"crew": "The ___ fixed the road.",
"true": "Is that ___?",
"clue": "The ___ helped us find it.",
"spoon": "Eat soup with a ___.",
"broom": "Sweep with a ___.",
"scoop": "He took a ___ of rice."
},
"CLUE": {
"prune": "a dried plum",
"crew": "a team of workers",
"clue": "a hint that helps you find out",
"flute": "a long thin pipe you play",
"scoop": "a big spoonful"
},
"RHY": [
[
"moon",
[
"spoon",
"soon"
],
[
"flute",
"chew"
]
],
[
"blue",
[
"true",
"clue"
],
[
"broom",
"tune"
]
],
[
"new",
[
"chew",
"crew"
],
[
"scoop",
"prune"
]
]
],
"warm": [
[
"coast",
"The coast is rocky."
],
[
"elbow",
"Bend your elbow."
]
],
"review": [
[
"glue",
"Use the glue."
],
[
"suit",
"Abba wears a suit."
]
],
"heart": [
[
"through",
"Walk through the door."
],
[
"who",
"Who is there?"
],
[
"shoe",
"Tie your shoe."
]
],
"sortSay": "Tap 🔊 to hear it. How is the oo spelled?",
"sortHint": "At the end: ew or ue. In the middle: oo or u_e.",
"hook": {
"label": "Music",
"title": "The music room is empty!",
"pic": "/pics/ws3-u06-music.webp",
"alt": "A music room at night with empty stands",
"pair": [
{
"text": "Play a <b>tune</b>."
},
{
"text": "On the <b>flute</b>."
}
],
"point": "One sound, four ways: <b>oo</b>, <b>u_e</b>, <b>ew</b>, <b>ue</b>."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Eat soup with a ___.</p>",
"opts": [
"spoon",
"spune"
],
"right": 0,
"n": "spoon",
"why": "Spoon has <b>oo</b>, like moon and soon.",
"pay": "Spoon has oo!"
},
"teach": [
{
"label": "oo",
"title": "<em>broom</em>.",
"parts": [
"b",
"r",
"oo",
"m"
],
"notes": [
"b.",
"r.",
"oo, like moon.",
"m."
],
"end": "In the middle: oo or u_e."
},
{
"label": "ew",
"title": "Now <em>crew</em>.",
"parts": [
"c",
"r",
"ew"
],
"notes": [
"c.",
"r.",
"The oo sound at the end: ew."
],
"end": "At the end: ew or ue."
},
{
"label": "u_e",
"title": "Now <em>flute</em>.",
"parts": [
"f",
"l",
"u",
"t",
"e"
],
"notes": [
"f.",
"l.",
"u.",
"t.",
"Silent e."
],
"end": "u, a letter, silent e."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"clue\"? Who's right?",
"show": "<p class=\"spsent\">We found a ___.</p>",
"opts": [
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "cloo"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "clue"
}
],
"c": "clew",
"right": 1,
"why": "Clue ends with <b>ue</b>, like blue and glue.",
"pay": "Chaim wrote ue!",
"hint": "It rhymes with blue."
},
"we3": {
"w": "scoop",
"hint": "sc, then oo, then p."
},
"par": {
"who": "Avi",
"pic": "/pics/ws3-u06-music.webp",
"alt": "The music room",
"text": "The crue came to play. One boy had a flewt. He played a toon. I swept with a brume. Is it tru? We found a clew!",
"fix": [
[
"crue",
"crew"
],
[
"flewt",
"flute"
],
[
"toon",
"tune"
],
[
"brume",
"broom"
],
[
"tru",
"true"
],
[
"clew",
"clue"
]
]
},
"oops": {
"say": "Dovid wrote chue. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "<b>Chue</b> your food well.",
"opts": [
"Chew is spelled with ew, like new.",
"It needs oo.",
"He left out the h."
],
"right": 0,
"n": "ew",
"why": "Chew, new, few: <b>ew</b>.",
"pay": "Chew has ew!",
"w": "chew"
},
"done": {
"say": "I can spell oo four ways!",
"pic": "/pics/ws3-u06-music.webp",
"alt": "The music room, full of instruments",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "oo|ew|ue",
"reteach": {
"way": "rhyme families: one word you know for each jar",
"teach": [
{
"label": "jars",
"title": "One word for each jar.",
"parts": [
"moon",
"new",
"blue",
"June"
],
"notes": [
"moon: oo.",
"new: ew.",
"blue: ue.",
"June: u_e."
],
"end": "Learn one key word for each jar."
},
{
"label": "rhyme",
"title": "<em>Spoon</em> rhymes with moon.",
"parts": [
"sp",
"oo",
"n"
],
"notes": [
"sp.",
"oo, like moon.",
"n."
],
"end": "Spoon goes in the oo jar."
}
]
}
});
