/* v2/app/g3-words/ws23.js: Level 3 Word Study, Unit 23 (Suffixes -ful, -less, -ly).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 22: front parts. Engine: ws-unit.js. Code: WS.G3.U23. */
WSU({
"id": "g3-ws23",
"skill": "I can add -ful, -less and -ly to the end of a word.",
"builds": "Level 3, Unit 22: front parts",
"scene": {
"pic": "/pics/ws3-u23-shulgarden.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-shrub.webp",
"/pics/ws-w-fern.webp",
"/pics/ws-w-leaf.webp",
"/pics/ws-w-fountain.webp",
"/pics/ws-w-shrub.webp",
"/pics/ws-w-fern.webp",
"/pics/ws-w-rake.webp",
"/pics/ws-w-shrub.webp"
],
"size": 7,
"n": 8,
"at": [
[
30,
36
],
[
38,
36
],
[
46,
36
],
[
64,
36
],
[
72,
36
],
[
10,
86
],
[
22,
90
],
[
90,
76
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
"bin": "-ful (full of)",
"tap": "ful",
"tapSay": "Tap the words that end with ful.",
"blank": "ful$",
"words": [
"helpful",
"thankful",
"joyful"
],
"reTry": "ful at the end, one l, like #."
},
{
"bin": "-less (without)",
"tap": "less",
"tapSay": "Tap the words that end with less.",
"blank": "less$",
"words": [
"painless",
"endless",
"spotless"
],
"reTry": "less at the end, like #."
},
{
"bin": "-ly (in that way)",
"tap": "ly",
"tapSay": "Tap the words that end with ly.",
"blank": "ly$",
"words": [
"slowly",
"softly",
"quickly",
"kindly"
],
"reTry": "ly at the end, like #."
}
],
"SENT": {
"helpful": "He is a ___ boy who sets tables.",
"thankful": "We are ___ for food.",
"joyful": "Purim is a ___ day.",
"painless": "The shot was ___.",
"endless": "The road looked ___.",
"spotless": "The floor is ___.",
"slowly": "Walk ___. Do not rush.",
"softly": "Speak ___. The baby is asleep.",
"quickly": "Run ___! The bus is here!",
"kindly": "He was nice. He spoke ___."
},
"CLUE": {
"spotless": "with no spots at all",
"endless": "with no end",
"joyful": "full of joy",
"painless": "with no pain",
"softly": "in a soft way"
},
"RHY": [
[
"lowly",
[
"slowly",
"holy"
],
[
"endless",
"joyful"
]
],
[
"stainless",
[
"painless",
"rainless"
],
[
"softly",
"thankful"
]
],
[
"sickly",
[
"quickly",
"thickly"
],
[
"painless",
"helpful"
]
]
],
"warm": [
[
"unpack",
"Unpack it."
],
[
"refill",
"Refill the jug."
]
],
"review": [
[
"cupcake",
"A cupcake for you."
],
[
"bedtime",
"It is bedtime."
]
],
"heart": [
[
"careful",
"Be careful."
],
[
"beautiful",
"The sky is beautiful."
],
[
"really",
"I really like it."
]
],
"sortSay": "Tap 🔊 to hear it. Which end part?",
"sortHint": "Full of? Without? In that way?",
"hook": {
"label": "Garden",
"title": "Clean up the shul garden!",
"pic": "/pics/ws3-u23-shulgarden.webp",
"alt": "The front garden of a shul with leaves on the path",
"pair": [
{
"text": "A <b>help</b><b>ful</b> boy."
},
{
"text": "A <b>spot</b><b>less</b> path."
}
],
"point": "<b>ful</b>: full of. <b>less</b>: without. <b>ly</b>: in that way."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">He is a ___ boy.</p>",
"opts": [
"helpfull",
"helpful"
],
"right": 1,
"n": "helpful",
"why": "The end part <b>ful</b> has one l.",
"pay": "Helpful has one l!"
},
"teach": [
{
"label": "ful",
"title": "thank + <em>ful</em>.",
"parts": [
"thank",
"ful"
],
"notes": [
"thank.",
"ful: one l."
],
"end": "thankful: full of thanks."
},
{
"label": "less",
"title": "Now end + <em>less</em>.",
"parts": [
"end",
"less"
],
"notes": [
"end.",
"less: two s's."
],
"end": "endless: without an end."
},
{
"label": "ly",
"title": "Now quick + <em>ly</em>.",
"parts": [
"quick",
"ly"
],
"notes": [
"quick.",
"ly."
],
"end": "quickly: in a quick way."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"spotless\"? Who's right?",
"show": "<p class=\"spsent\">The floor is ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "spotles"
},
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "spotless"
}
],
"c": "spottless",
"right": 1,
"why": "spot + <b>less</b>: less has two s's.",
"pay": "Naftali wrote less!",
"hint": "How do you spell less?"
},
"we3": {
"w": "kindly",
"hint": "kind + ly."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws3-u23-shulgarden.webp",
"alt": "The shul garden",
"text": "We were helpfull in the garden. We worked slowley. The path was spotles. The work felt endles. We are thankfull. Abba spoke kindley.",
"fix": [
[
"helpfull",
"helpful"
],
[
"slowley",
"slowly"
],
[
"spotles",
"spotless"
],
[
"endles",
"endless"
],
[
"thankfull",
"thankful"
],
[
"kindley",
"kindly"
]
]
},
"oops": {
"say": "Avi wrote joyfull. Why is it wrong?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "Purim is a <b>joyfull</b> day.",
"opts": [
"The end part ful has one l.",
"It needs oi.",
"It ends with ly."
],
"right": 0,
"n": "ful",
"why": "joy + <b>ful</b>.",
"pay": "Joyful has one l!",
"w": "joyful"
},
"done": {
"say": "I can add an end part!",
"pic": "/pics/ws3-u23-shulgarden.webp",
"alt": "The shul garden, clean",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ful|less|ly|nk|oy|ai|qu|ck",
"say": {
"helpful": "help · ful",
"thankful": "thank · ful",
"joyful": "joy · ful",
"painless": "pain · less",
"endless": "end · less",
"spotless": "spot · less",
"slowly": "slow · ly",
"softly": "soft · ly",
"quickly": "quick · ly",
"kindly": "kind · ly"
},
"reteach": {
"way": "the word first, then the end part, like a train car",
"teach": [
{
"label": "car",
"title": "Write <em>soft</em>. Hook on <em>ly</em>.",
"parts": [
"soft",
"ly"
],
"notes": [
"soft: the word.",
"ly: the end car."
],
"end": "softly."
},
{
"label": "car2",
"title": "Write <em>pain</em>. Hook on <em>less</em>.",
"parts": [
"pain",
"less"
],
"notes": [
"pain.",
"less: two s's."
],
"end": "painless."
}
]
}
});
