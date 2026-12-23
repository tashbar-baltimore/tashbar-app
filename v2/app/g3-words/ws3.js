/* v2/app/g3-words/ws3.js: Level 3 Word Study, Unit 3 (Long e: ee, ea, y, ey).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 2, Unit 14: long e. Engine: ws-unit.js. Code: WS.G3.U03. */
WSU({
"id": "g3-ws3",
"skill": "I can spell long e with ee, ea, y and ey.",
"builds": "Level 2, Unit 14: long e",
"scene": {
"pic": "/pics/ws3-u03-snack.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-peach.webp",
"/pics/ws-w-lemon.webp",
"/pics/ws-w-honey.webp",
"/pics/ws-w-pretzel.webp",
"/pics/ws-w-milk.webp",
"/pics/ws-w-apple.webp",
"/pics/ws-w-plum.webp",
"/pics/ws-w-basket.webp"
],
"size": 6,
"n": 8,
"at": [
[
14,
33
],
[
22,
33
],
[
30,
33
],
[
38,
33
],
[
46,
33
],
[
54,
33
],
[
62,
33
],
[
70,
33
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
"bin": "ee",
"tap": "ee",
"tapSay": "Tap the words with ee.",
"blank": "ee",
"words": [
"sneeze",
"cheese"
],
"reTry": "ee, like #."
},
{
"bin": "ea",
"tap": "ea",
"tapSay": "Tap the words with ea.",
"blank": "ea",
"words": [
"beach",
"dream",
"peach",
"teacher"
],
"reTry": "ea, like #."
},
{
"bin": "y or ey at the end",
"tap": "y, ey",
"tapSay": "Tap the y and ey words.",
"blank": "e?y$",
"words": [
"sixty",
"puppy",
"monkey",
"chimney"
],
"reTry": "y or ey at the end, like #."
}
],
"cue": { "beach": "sand and waves" },
"SENT": {
"beach": "We dug in the sand at the ___.",
"sneeze": "Dust makes me ___.",
"cheese": "I like ___ on my bread.",
"dream": "I had a good ___ last night.",
"peach": "A ___ is a fuzzy fruit.",
"sixty": "Zaidy is ___ years old.",
"puppy": "The ___ barks at the cat.",
"monkey": "The ___ ate a banana.",
"chimney": "Smoke came out of the ___.",
"teacher": "My ___ reads to us."
},
"CLUE": {
"chimney": "smoke goes up it",
"sixty": "six tens",
"puppy": "a baby dog",
"sneeze": "achoo!",
"beach": "sand by the sea"
},
"RHY": [
[
"reach",
[
"beach",
"peach"
],
[
"dream",
"sixty"
]
],
[
"freeze",
[
"sneeze",
"breeze"
],
[
"dream",
"puppy"
]
],
[
"team",
[
"dream",
"cream"
],
[
"beach",
"monkey"
]
]
],
"warm": [
[
"paint",
"I paint the wall."
],
[
"tray",
"Hold the tray."
]
],
"review": [
[
"leaf",
"A leaf fell down."
],
[
"bee",
"A bee is on the flower."
]
],
"heart": [
[
"people",
"Many people came."
],
[
"friend",
"He is my friend."
],
[
"laugh",
"We laugh a lot."
]
],
"sortSay": "Tap 🔊 to hear it. Which long e?",
"sortHint": "Is long e last in a long word?",
"hook": {
"label": "Snacks",
"title": "The snack baskets are mixed up!",
"pic": "/pics/ws3-u03-snack.webp",
"alt": "A snack stand on a boardwalk with empty baskets",
"pair": [
{
"text": "A sweet <b>peach</b>."
},
{
"text": "Fresh <b>cheese</b>."
}
],
"point": "Long e can be <b>ee</b>, <b>ea</b>, or <b>y</b> at the end."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">The ___ is small.</p>",
"opts": [
"puppy",
"puppee"
],
"right": 0,
"n": "puppy",
"why": "At the end of a long word, long e is often <b>y</b>: pup · py.",
"pay": "Puppy ends with y!"
},
"teach": [
{
"label": "ea",
"title": "<em>beach</em>.",
"parts": [
"b",
"ea",
"ch"
],
"notes": [
"b.",
"Long e: here it is ea.",
"ch."
],
"end": "beach is spelled with ea."
},
{
"label": "y",
"title": "Now <em>sixty</em>.",
"parts": [
"six",
"ty"
],
"notes": [
"six.",
"ty: y says long e at the end."
],
"end": "Long word, long e at the end: y."
},
{
"label": "ey",
"title": "Now <em>monkey</em>.",
"parts": [
"mon",
"key"
],
"notes": [
"mon.",
"key: here the end is ey."
],
"end": "Some words end with ey: monkey, chimney."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"dream\"? Who's right?",
"show": "<p class=\"spsent\">I had a good ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "dreem"
},
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "dream"
}
],
"c": "drem",
"right": 1,
"why": "Dream is spelled with <b>ea</b>, like cream and team.",
"pay": "Naftali wrote ea!",
"hint": "It rhymes with cream."
},
"we3": {
"w": "teacher",
"hint": "Two parts: teach + er."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws3-u03-snack.webp",
"alt": "The snack stand",
"text": "We went to the beech. I ate a peech and some chese. A puppee ran by. Then I had to sneez! My teecher laughed.",
"fix": [
[
"beech",
"beach"
],
[
"peech",
"peach"
],
[
"chese",
"cheese"
],
[
"puppee",
"puppy"
],
[
"sneez",
"sneeze"
],
[
"teecher",
"teacher"
]
]
},
"oops": {
"say": "Avi wrote chimny. Why is it wrong?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "Smoke came out of the <b>chimny</b>.",
"opts": [
"Chimney ends with ey.",
"He left out the h.",
"It needs a double m."
],
"right": 0,
"n": "ey",
"why": "chim · <b>ney</b>: it ends with ey, like monkey.",
"pay": "Chimney ends with ey!",
"w": "chimney"
},
"done": {
"say": "I can spell long e four ways!",
"pic": "/pics/ws3-u03-snack.webp",
"alt": "The snack stand, baskets full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ee|ea|ey",
"say": {
"sixty": "six · ty",
"puppy": "pup · py",
"monkey": "mon · key",
"chimney": "chim · ney",
"teacher": "teach · er"
},
"reteach": {
"way": "word families: words that rhyme often share the team",
"teach": [
{
"label": "family",
"title": "Cream, team, <em>dream</em>.",
"parts": [
"cream",
"team",
"dream"
],
"notes": [
"cream: ea.",
"team: ea.",
"dream: ea too."
],
"end": "Rhyming words often share the team."
},
{
"label": "end",
"title": "The end of a long word.",
"parts": [
"pup",
"py"
],
"notes": [
"pup.",
"py: the last sound is long e, spelled y."
],
"end": "Two beats, long e last: y."
}
]
}
});
