/* v2/app/g3-words/ws4.js: Level 3 Word Study, Unit 4 (Long i: i_e, igh, y, ie).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 12: long i. Engine: ws-unit.js. Code: WS.G3.U04. */
WSU({
"id": "g3-ws4",
"skill": "I can spell long i with i_e, igh, y and ie.",
"builds": "Level 2, Unit 12: long i",
"scene": {
"pic": "/pics/ws3-u04-lamps.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws3-g-lamp-lit.webp",
"/pics/ws3-g-lamp-lit.webp",
"/pics/ws3-g-lamp-lit.webp",
"/pics/ws3-g-lamp-lit.webp",
"/pics/ws3-g-lamp-lit.webp",
"/pics/ws3-g-lamp-lit.webp",
"/pics/ws3-g-lamp-lit.webp",
"/pics/ws3-g-lamp-lit.webp"
],
"size": 8,
"n": 6,
"at": [
[
28.5,
10
],
[
56,
16
],
[
71,
23
],
[
78.5,
26
],
[
42,
14
],
[
64,
20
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
"bin": "igh",
"tap": "igh",
"tapSay": "Tap the words with igh.",
"blank": "igh",
"words": [
"bright",
"flight",
"sigh"
],
"reTry": "igh, like #."
},
{
"bin": "i_e",
"tap": "i_e",
"tapSay": "Tap the words with i, then silent e.",
"blank": "i(?=[^aeiou]e$)|e$",
"words": [
"slide",
"prize"
],
"reTry": "i, a letter, silent e, like #."
},
{
"bin": "y or ie",
"tap": "y, ie",
"tapSay": "Tap the words with y or ie.",
"blank": "ie|y$",
"words": [
"shy",
"spy",
"tied",
"pie"
],
"reTry": "y or ie at the end, like #."
},
{
"bin": "i",
"tap": "i",
"tapSay": "Tap the word with i alone.",
"blank": "(?<=^beh)i",
"words": [
"behind"
],
"reTry": "Just i, like #."
}
],
"SENT": {
"bright": "The sun is ___.",
"flight": "The bird took ___.",
"slide": "He went down the ___.",
"prize": "He won first ___ in the race.",
"shy": "The new boy is ___.",
"spy": "I ___ a bird in the tree.",
"tied": "He ___ his shoes.",
"pie": "Ima made a ___.",
"sigh": "He let out a big ___.",
"behind": "The cat hid ___ the box."
},
"CLUE": {
"pie": "a baked treat with fruit inside",
"shy": "quiet with new people",
"flight": "a trip in the air",
"spy": "to see something far away",
"prize": "what you win"
},
"RHY": [
[
"night",
[
"bright",
"flight"
],
[
"slide",
"shy"
]
],
[
"cry",
[
"shy",
"spy"
],
[
"slide",
"prize"
]
],
[
"ride",
[
"slide",
"tide"
],
[
"pie",
"bright"
]
]
],
"warm": [
[
"beach",
"Sand is on the beach."
],
[
"puppy",
"The puppy naps."
]
],
"review": [
[
"light",
"Turn on the light."
],
[
"fly",
"Birds fly."
]
],
"heart": [
[
"eye",
"Shut one eye."
],
[
"buy",
"We buy bread."
],
[
"great",
"That is great!"
]
],
"sortSay": "Tap 🔊 to hear it. Which long i?",
"sortHint": "At the end: y or ie. igh before t.",
"hook": {
"label": "Lamps",
"title": "The lamps are dark!",
"pic": "/pics/ws3-u04-lamps.webp",
"alt": "A street at dusk with dark street lamps",
"pair": [
{
"text": "A <b>bright</b> lamp."
},
{
"text": "Do not be <b>shy</b>."
}
],
"point": "Long i can be <b>igh</b>, <b>i_e</b>, or <b>y</b> at the end."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">The sun is ___.</p>",
"opts": [
"brite",
"bright"
],
"right": 1,
"n": "bright",
"why": "Long i before t is often <b>igh</b>: night, light, bright.",
"pay": "Bright has igh!"
},
"teach": [
{
"label": "igh",
"title": "<em>flight</em>.",
"parts": [
"f",
"l",
"igh",
"t"
],
"notes": [
"f.",
"l.",
"Long i: igh. The g and h are quiet.",
"t."
],
"end": "igh, then t."
},
{
"label": "y",
"title": "Now <em>spy</em>.",
"we": {"w": "shy", "hint": "y at the end, like spy."},
"parts": [
"s",
"p",
"y"
],
"notes": [
"s.",
"p.",
"Long i at the end of a short word: y."
],
"end": "Short word, long i last: y."
},
{
"label": "ie",
"title": "Now <em>tied</em>.",
"we": {"w": "pie", "hint": "ie, like tied."},
"parts": [
"t",
"ie",
"d"
],
"notes": [
"t.",
"Long i: ie, from tie.",
"d: tie + d."
],
"end": "Tie, tied."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"prize\"? Who's right?",
"show": "<p class=\"spsent\">He won a ___.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "prize"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "pryz"
}
],
"c": "prise",
"right": 0,
"why": "i, z, then silent e: <b>prize</b>.",
"pay": "Chaim used silent e!",
"hint": "Which sound is last? z."
},
"we3": {
"w": "behind",
"hint": "Two parts: be + hind."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws3-u04-lamps.webp",
"alt": "The street at dusk",
"text": "The lamps were not brite. I was shi in the dark. I went down the slyde. Then I ate some pye. I tyd my shoes. The lamps came on. I let out a sygh.",
"fix": [
[
"brite",
"bright"
],
[
"shi",
"shy"
],
[
"slyde",
"slide"
],
[
"pye",
"pie"
],
[
"sygh",
"sigh"
],
[
"tyd",
"tied"
]
]
},
"oops": {
"say": "Naftali wrote flite. Why is it wrong?",
"pic": "/pics/ws-pose-naftali-write.webp",
"alt": "Naftali",
"wrote": "The bird took <b>flite</b>.",
"opts": [
"Long i before t is igh here.",
"He left out the l.",
"Flight ends with e."
],
"right": 0,
"n": "igh",
"why": "Like night and light: <b>flight</b>.",
"pay": "Flight has igh!",
"w": "flight"
},
"done": {
"say": "I can spell long i four ways!",
"pic": "/pics/ws3-u04-lamps.webp",
"alt": "The street with every lamp lit",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "igh|ie",
"say": {
"behind": "be · hind"
},
"reteach": {
"way": "the night family: one word you know helps spell the others",
"teach": [
{
"label": "night",
"title": "You know <em>night</em>.",
"parts": [
"n",
"igh",
"t"
],
"notes": [
"n.",
"igh.",
"t."
],
"end": "Bright, flight, light: all like night."
},
{
"label": "end",
"title": "Long i at the very end.",
"parts": [
"sh",
"y"
],
"notes": [
"sh.",
"In a one-beat word, y at the end says long i."
],
"end": "shy, spy, fly, cry."
}
]
}
});
