/* v2/app/g3-words/ws18.js: Level 3 Word Study, Unit 18 (Drop the e: -ing, -ed).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 17: double the last letter. Engine: ws-unit.js. Code: WS.G3.U18. */
WSU({
"id": "g3-ws18",
"skill": "I can drop the e before -ing and -ed.",
"builds": "Level 3, Unit 17: double the last letter",
"scene": {
"pic": "/pics/ws3-u18-bakery.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-bun.webp",
"/pics/ws-w-pretzel.webp",
"/pics/ws-w-toast.webp",
"/pics/challah-on-shabbos-tray.webp",
"/pics/ws-w-bun.webp",
"/pics/ws-w-pretzel.webp",
"/pics/ws-w-toast.webp",
"/pics/ws-w-flour.webp"
],
"size": 6,
"n": 8,
"at": [
[
8,
40
],
[
16,
40
],
[
24,
40
],
[
8,
50
],
[
16,
50
],
[
24,
50
],
[
53,
25
],
[
53,
40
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
"bin": "drop the e",
"tap": "drop e",
"tapSay": "Tap the words that dropped an e.",
"blank": "(?<=[aeiou])[^aeiou]+(?=(ing|ed)$)",
"words": [
"baking",
"hoping",
"riding",
"smiled",
"skating",
"shining"
],
"reTry": "Drop the e, like #."
},
{
"bin": "double it",
"tap": "double",
"tapSay": "Tap the words with a double letter.",
"blank": "(?<=[aeiou])[^aeiou]+(?=(ing|ed)$)",
"words": [
"napping",
"tapping",
"hugged",
"wagged"
],
"reTry": "Double the last letter, like #."
}
],
"SENT": {
"baking": "Ima is ___ challah.",
"hoping": "I am ___ for snow.",
"riding": "He is ___ his bike to school.",
"smiled": "The baby ___ at me.",
"skating": "We went ___.",
"shining": "The sun is ___.",
"napping": "The baby is ___ in his crib.",
"tapping": "Who is ___ on the door?",
"hugged": "He ___ his Zaidy.",
"wagged": "The dog ___ its tail."
},
"CLUE": {
"skating": "gliding on ice",
"smiled": "made a happy face",
"shining": "giving off light",
"hugged": "held someone close",
"napping": "sleeping for a short time"
},
"RHY": [
[
"gliding",
[
"riding",
"hiding"
],
[
"napping",
"smiled"
]
],
[
"clapping",
[
"napping",
"tapping"
],
[
"shining",
"hoping"
]
],
[
"taking",
[
"baking",
"making"
],
[
"wagged",
"hugged"
]
]
],
"warm": [
[
"hopping",
"The frog is hopping."
],
[
"planned",
"We planned it."
]
],
"review": [
[
"stopped",
"The car stopped."
],
[
"running",
"He is running."
]
],
"heart": [
[
"tomorrow",
"See you tomorrow."
],
[
"together",
"We work together."
],
[
"nothing",
"There is nothing left."
]
],
"sortSay": "Tap 🔊 to hear it. Drop the e, or double?",
"sortHint": "Long vowel: drop the e. Short: double.",
"hook": {
"label": "Bakery",
"title": "The bakery case is empty!",
"pic": "/pics/ws3-u18-bakery.webp",
"alt": "A kosher bakery with an empty case",
"pair": [
{
"text": "Bake, <b>baking</b>."
},
{
"text": "Nap, <b>napping</b>."
}
],
"point": "A word with silent e: drop the e, then add the ending."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Ima is ___ challah.</p>",
"opts": [
"bakeing",
"baking"
],
"right": 1,
"n": "baking",
"why": "Drop the e. The a still says its name: <b>baking</b>.",
"pay": "Baking drops the e!"
},
"teach": [
{
"label": "ing",
"title": "<em>ride</em> + ing.",
"parts": [
"rid",
"ing"
],
"notes": [
"ride: drop the silent e. rid.",
"Add ing. The i still says its name."
],
"end": "riding."
},
{
"label": "ed",
"title": "Now <em>smile</em> + ed.",
"parts": [
"smil",
"ed"
],
"notes": [
"smile: drop the e. smil.",
"Add ed."
],
"end": "smiled: one e, not two."
},
{
"label": "vs",
"title": "<em>hoping</em> or <em>hopping</em>?",
"parts": [
"hope",
"hop"
],
"notes": [
"hope has silent e: drop it. hoping.",
"hop is short: double it. hopping."
],
"end": "One p: long o. Two p's: short o."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"skating\"? Who's right?",
"show": "<p class=\"spsent\">We went ___.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "skateing"
},
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "skating"
}
],
"c": "skatting",
"right": 1,
"why": "skate: drop the e, add ing.",
"pay": "Naftali dropped the e!",
"hint": "Does skate end with silent e?"
},
"we3": {
"w": "hugged",
"hint": "hug: short u. Double the g."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws3-u18-bakery.webp",
"alt": "The bakery",
"text": "Ima was bakeing. The sun was shineing. The baby was naping. Dovid smileed. The dog waged its tail. I was hopping for more.",
"fix": [
[
"bakeing",
"baking"
],
[
"shineing",
"shining"
],
[
"naping",
"napping"
],
[
"smileed",
"smiled"
],
[
"waged",
"wagged"
],
[
"hopping",
"hoping"
]
]
},
"oops": {
"say": "Avi wrote rideing. Why is it wrong?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "He is <b>rideing</b> his bike.",
"opts": [
"Drop the silent e before ing.",
"Double the d.",
"It needs ed."
],
"right": 0,
"n": "e",
"why": "ride: drop e, add ing: <b>riding</b>.",
"pay": "Riding drops the e!",
"w": "riding"
},
"done": {
"say": "I can drop the e!",
"pic": "/pics/ws3-u18-bakery.webp",
"alt": "The bakery case full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ing|ed|sk|sh|sm|gr",
"say": {
"baking": "bak · ing",
"hoping": "hop · ing (long o)",
"riding": "rid · ing (long i)",
"skating": "skat · ing",
"shining": "shin · ing (long i)",
"napping": "nap · ping",
"tapping": "tap · ping"
},
"reteach": {
"way": "the e jumps off when the ending jumps on",
"teach": [
{
"label": "jump",
"title": "The ending starts with a vowel: <em>smile</em> + ed.",
"parts": [
"smil",
"ed"
],
"notes": [
"smile ends with e. The e goes.",
"Add ed. smiled."
],
"end": "Ending starts with a vowel: drop the e."
},
{
"label": "jump2",
"title": "No e? Check <em>nap</em>.",
"parts": [
"nap",
"p",
"ing"
],
"notes": [
"nap: short a, one p, no e.",
"Double the p.",
"napping."
],
"end": "No e to drop: use the double rule."
}
]
}
});
