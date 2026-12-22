/* v2/app/g3-words/ws27.js: Level 3 Word Study, Unit 27 (Vowel team and r-controlled syllables).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 26: split after a long vowel. Engine: ws-unit.js. Code: WS.G3.U27. */
WSU({
"id": "g3-ws27",
"skill": "I can split a word and keep the vowel team: pea · nut.",
"builds": "Level 3, Unit 26: split after a long vowel",
"scene": {
"pic": "/pics/ws3-u27-seashore.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-surf.webp",
"/pics/ws-w-dock.webp",
"/pics/ws-w-surf.webp",
"/pics/ws-w-dock.webp",
"/pics/ws-w-surf.webp",
"/pics/ws-w-dock.webp",
"/pics/ws-w-surf.webp",
"/pics/ws-w-dock.webp"
],
"size": 8,
"n": 8,
"at": [
[
8,
32
],
[
18,
36
],
[
28,
34
],
[
40,
38
],
[
50,
40
],
[
62,
35
],
[
70,
30
],
[
34,
44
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
"x": 29.0,
"y": 64,
"w": 40.0,
"h": 30
},
{
"x": 71.0,
"y": 64,
"w": 40.0,
"h": 30
}
]
},
"groups": [
{
"bin": "two vowels together",
"tap": "ea, ai, oa, oo",
"tapSay": "Tap the words with two vowels together.",
"blank": "(?<k>ea|ee|ai|oa|oo)",
"words": [
"peanut",
"seaweed",
"sailboat",
"raincoat",
"mushroom",
"teapot"
],
"reTry": "Keep the two vowels together, like #."
},
{
"bin": "a vowel and r",
"tap": "ar, or, er",
"tapSay": "Tap the words with ar, or, er.",
"blank": "[aeiou]r",
"words": [
"corner",
"perfect",
"farmer",
"harbor"
],
"reTry": "Keep the vowel and r together, like #."
}
],
"SENT": {
"peanut": "He cracked the shell of a ___.",
"seaweed": "The ___ is green.",
"sailboat": "The ___ is fast.",
"raincoat": "Wear a ___ in the rain.",
"mushroom": "A ___ grew under the tree.",
"corner": "Wait at the ___ of the street.",
"perfect": "Your page is ___.",
"teapot": "Pour from the ___.",
"farmer": "The ___ grows corn.",
"harbor": "Boats rest in the ___."
},
"CLUE": {
"seaweed": "a green plant in the sea",
"harbor": "safe water where boats stay",
"perfect": "with no mistakes",
"teapot": "a pot for hot tea",
"corner": "where two walls meet"
},
"RHY": [
[
"coat",
[
"raincoat",
"sailboat"
],
[
"corner",
"farmer"
]
],
[
"room",
[
"mushroom",
"bedroom"
],
[
"peanut",
"teapot"
]
]
],
"warm": [
[
"tiger",
"A tiger runs."
],
[
"paper",
"Get paper."
]
],
"review": [
[
"rowboat",
"Row the rowboat."
],
[
"teacher",
"The teacher reads."
]
],
"heart": [
[
"ocean",
"The ocean is big."
],
[
"island",
"An island in the sea."
],
[
"sure",
"I am sure."
]
],
"sortSay": "Tap 🔊 to hear it. Two vowels, or r?",
"sortHint": "Find the team. It stays together.",
"hook": {
"label": "Shore",
"title": "The tide washed the shore clean!",
"pic": "/pics/ws3-u27-seashore.webp",
"alt": "A seashore with a pier and seaweed on the rocks",
"pair": [
{
"text": "<b>pea</b> | nut"
},
{
"text": "<b>cor</b> | ner"
}
],
"point": "A team never splits. Cut around it."
},
"hookb": {
"kind": "pick",
"say": "Where do you cut it?",
"show": "<p class=\"spsent\">seaweed</p>",
"opts": [
"sea | weed",
"se | aweed"
],
"right": 0,
"n": "sea | weed",
"why": "ea is a team: keep it together. sea | weed.",
"pay": "sea | weed!"
},
"teach": [
{
"label": "team",
"title": "Cut <em>raincoat</em>.",
"parts": [
"rain",
"coat"
],
"notes": [
"rain: ai stays together.",
"coat: oa stays together."
],
"end": "Both teams stay whole."
},
{
"label": "r",
"title": "Now <em>harbor</em>.",
"parts": [
"har",
"bor"
],
"notes": [
"har: ar stays together.",
"bor: or stays together."
],
"end": "har | bor."
},
{
"label": "spell",
"title": "Now spell <em>teapot</em>.",
"parts": [
"tea",
"pot"
],
"notes": [
"tea: ea.",
"pot."
],
"end": "teapot."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"farmer\"? Who's right?",
"show": "<p class=\"spsent\">The ___ grows corn.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "farmer"
},
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "formar"
}
],
"c": "farmur",
"right": 0,
"why": "farm + er: <b>farmer</b>.",
"pay": "Dovid kept farm whole!",
"hint": "Spell farm, then er."
},
"we3": {
"w": "mushroom",
"hint": "mush | room."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws3-u27-seashore.webp",
"alt": "The seashore",
"text": "We walked to the harber. A salebote went by. I found seeweed on a rock. I ate a peenut. It was a perfict day. We sat in the cornor.",
"fix": [
[
"harber",
"harbor"
],
[
"salebote",
"sailboat"
],
[
"seeweed",
"seaweed"
],
[
"peenut",
"peanut"
],
[
"perfict",
"perfect"
],
[
"cornor",
"corner"
]
]
},
"oops": {
"say": "Avi wrote rancoat. Why is it wrong?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "Wear a <b>rancoat</b> in the rain.",
"opts": [
"Rain has the ai team: rain | coat.",
"It needs two c's.",
"It ends with ot."
],
"right": 0,
"n": "ai",
"why": "<b>rain</b> | coat.",
"pay": "Raincoat has ai!",
"w": "raincoat"
},
"done": {
"say": "I can keep the teams together!",
"pic": "/pics/ws3-u27-seashore.webp",
"alt": "The shore with boats in the harbor",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"say": {
"peanut": "pea · nut",
"seaweed": "sea · weed",
"sailboat": "sail · boat",
"raincoat": "rain · coat",
"mushroom": "mush · room",
"corner": "cor · ner",
"perfect": "per · fect",
"teapot": "tea · pot",
"farmer": "farm · er",
"harbor": "har · bor"
},
"reteach": {
"way": "circle the team first",
"teach": [
{
"label": "circle",
"title": "Circle the team in <em>peanut</em>.",
"parts": [
"p",
"ea",
"nut"
],
"notes": [
"p.",
"ea: circle it.",
"nut."
],
"end": "Cut after the circle: pea | nut."
},
{
"label": "circle2",
"title": "Circle the team in <em>corner</em>.",
"parts": [
"c",
"or",
"ner"
],
"notes": [
"c.",
"or: circle it.",
"ner."
],
"end": "cor | ner."
}
]
}
});
