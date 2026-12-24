/* v2/app/g3-words/ws22.js: Level 3 Word Study, Unit 22 (Prefixes un-, re-, pre-, dis-).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 16: -ed and -ing (a part added to a word). Engine: ws-unit.js. Code: WS.G3.U22. */
WSU({
"id": "g3-ws22",
"skill": "I can add un-, re-, pre- and dis- to the front of a word.",
"builds": "Level 3, Unit 16: -ed and -ing (a part added to a word)",
"scene": {
"pic": "/pics/ws3-u22-kitchen.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-kettle.webp",
"/pics/ws-w-pot.webp",
"/pics/ws-w-tray.webp",
"/pics/ws-w-saucer.webp",
"/pics/ws-w-pitcher.webp",
"/pics/ws-w-kettle.webp",
"/pics/ws-w-pot.webp",
"/pics/ws-w-tray.webp"
],
"size": 6,
"n": 8,
"at": [
[
22,
38
],
[
30,
38
],
[
38,
38
],
[
46,
38
],
[
54,
38
],
[
62,
38
],
[
70,
38
],
[
78,
38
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
"y": 62,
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
"bin": "un- (the other way)",
"tap": "un",
"tapSay": "Tap the words that start with un.",
"blank": "^un",
"words": [
"undo",
"unpack",
"unsafe"
],
"reTry": "un at the front, like #."
},
{
"bin": "re- (again)",
"tap": "re",
"tapSay": "Tap the words that start with re.",
"blank": "^re",
"words": [
"redo",
"reread",
"refill"
],
"reTry": "re at the front, like #."
},
{
"bin": "pre- (before)",
"tap": "pre",
"tapSay": "Tap the words that start with pre.",
"blank": "^pre",
"words": [
"preheat",
"pretest"
],
"reTry": "pre at the front, like #."
},
{
"bin": "dis- (not)",
"tap": "dis",
"tapSay": "Tap the words that start with dis.",
"blank": "^dis",
"words": [
"dislike",
"disagree"
],
"reTry": "dis at the front, like #."
}
],
"SENT": {
"undo": "This knot is tight. Please ___ it.",
"unpack": "___ the bags.",
"unsafe": "The ice is ___.",
"redo": "I will ___ my page.",
"reread": "Let us ___ the story.",
"refill": "___ my cup, please.",
"preheat": "___ the oven first.",
"pretest": "We took a ___ first.",
"dislike": "I ___ cold soup.",
"disagree": "We ___ on the game."
},
"CLUE": {
"unsafe": "not safe",
"refill": "fill again",
"preheat": "heat before",
"disagree": "not agree",
"reread": "read again"
},
"RHY": [
[
"shoe",
[
"undo",
"too"
],
[
"refill",
"unsafe"
]
],
[
"need",
[
"reread",
"seed"
],
[
"pretest",
"dislike"
]
],
[
"knee",
[
"disagree",
"free"
],
[
"unpack",
"redo"
]
]
],
"warm": [
[
"can't",
"I can't reach."
],
[
"we'll",
"We'll go."
]
],
"review": [
[
"jumping",
"He is jumping."
],
[
"helped",
"I helped Ima."
]
],
"heart": [
[
"before",
"Wash before you eat."
],
[
"again",
"Try again."
],
[
"agree",
"I agree."
]
],
"sortSay": "Tap 🔊 to hear it. Which front part?",
"sortHint": "Say the front part. Not, again, or before?",
"hook": {
"label": "Kitchen",
"title": "Help get ready for Shabbos!",
"pic": "/pics/ws3-u22-kitchen.webp",
"alt": "A family kitchen on Friday",
"pair": [
{
"text": "<b>Un</b>pack the bags."
},
{
"text": "<b>Pre</b>heat the oven."
}
],
"point": "A front part changes what a word means."
},
"hookb": {
"kind": "pick",
"say": "Fill it again. Which word?",
"show": "<p class=\"spsent\">___ my cup, please.</p>",
"opts": [
"unfill",
"refill"
],
"right": 1,
"n": "refill",
"why": "<b>re</b> means again: refill = fill again.",
"pay": "Re means again!"
},
"teach": [
{
"label": "un",
"title": "<em>un</em> + pack.",
"parts": [
"un",
"pack"
],
"notes": [
"un means not, or the other way.",
"pack."
],
"end": "unpack: take things out."
},
{
"label": "re",
"title": "Now <em>re</em> + read.",
"parts": [
"re",
"read"
],
"notes": [
"re means again.",
"read."
],
"end": "reread: read again. Keep every letter of read."
},
{
"label": "pre",
"title": "Now <em>pre</em> + heat.",
"parts": [
"pre",
"heat"
],
"notes": [
"pre means before.",
"heat."
],
"end": "preheat: heat before."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"dislike\"? Who's right?",
"show": "<p class=\"spsent\">I ___ cold soup.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "dislike"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "dislik"
}
],
"c": "dislicke",
"right": 0,
"why": "dis + like. Like keeps its silent e.",
"pay": "Chaim kept like whole!",
"hint": "Spell dis, then like."
},
"we3": {
"w": "unsafe",
"hint": "un + safe."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws3-u22-kitchen.webp",
"alt": "The kitchen",
"text": "We had to unpak the bags. Ima said to preheet the oven. I had to refil the cups. The step was unsaif. I had to reedo my job. We never disagre.",
"fix": [
[
"unpak",
"unpack"
],
[
"preheet",
"preheat"
],
[
"refil",
"refill"
],
[
"unsaif",
"unsafe"
],
[
"reedo",
"redo"
],
[
"disagre",
"disagree"
]
]
},
"oops": {
"say": "Dovid wrote unread for \"read again\". Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Let us <b>unread</b> the story.",
"opts": [
"Again is re: reread.",
"It needs two d's.",
"It should be preread."
],
"right": 0,
"n": "re",
"why": "<b>re</b> + read = read again.",
"pay": "Reread!",
"w": "reread"
},
"done": {
"say": "I can add a front part!",
"pic": "/pics/ws3-u22-kitchen.webp",
"alt": "The kitchen, ready for Shabbos",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "un|re|pre|dis|ea|ee|ck|ll",
"say": {
"undo": "un · do",
"unpack": "un · pack",
"unsafe": "un · safe",
"redo": "re · do",
"reread": "re · read",
"refill": "re · fill",
"preheat": "pre · heat",
"pretest": "pre · test",
"dislike": "dis · like",
"disagree": "dis · a · gree"
},
"reteach": {
"way": "peel off the front part",
"teach": [
{
"label": "peel",
"title": "Peel <em>re</em> off <em>refill</em>.",
"parts": [
"re",
"fill"
],
"notes": [
"re: again.",
"fill: the word you know."
],
"end": "Spell the front part, then the word."
},
{
"label": "peel2",
"title": "Peel <em>dis</em> off <em>disagree</em>.",
"parts": [
"dis",
"agree"
],
"notes": [
"dis: not.",
"agree."
],
"end": "disagree: not agree."
}
]
}
});
