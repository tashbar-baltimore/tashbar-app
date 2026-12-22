/* v2/app/g3-words/ws26.js: Level 3 Word Study, Unit 26 (Open syllables: a long vowel at the end of the first part).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 25: split between two consonants. Engine: ws-unit.js. Code: WS.G3.U26. */
WSU({
"id": "g3-ws26",
"skill": "I can split a word after a long vowel.",
"builds": "Level 3, Unit 25: split between two consonants",
"scene": {
"pic": "/pics/ws3-u26-zoo.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-tiger.webp",
"/pics/ws-w-bison.webp",
"/pics/ws-w-pony.webp",
"/pics/ws-w-penguin.webp",
"/pics/ws-w-cub.webp",
"/pics/ws-w-fox.webp",
"/pics/ws-w-eagle.webp",
"/pics/ws-w-tiger.webp"
],
"size": 8,
"n": 8,
"at": [
[
10,
26
],
[
24,
26
],
[
40,
24
],
[
54,
24
],
[
66,
24
],
[
74,
22
],
[
17,
32
],
[
48,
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
"bin": "long a, e",
"tap": "a e",
"tapSay": "Tap the long a and e words.",
"blank": "^[^aeiou]*[aeiou]",
"words": [
"baby",
"paper",
"even",
"bagel",
"zebra",
"hero"
],
"reTry": "First part says its name, like #."
},
{
"bin": "long i, o, u",
"tap": "i o u",
"tapSay": "Tap the long i, o and u words.",
"blank": "^[^aeiou]*[aeiou]",
"words": [
"tiger",
"robot",
"pilot",
"tulip"
],
"reTry": "First part says its name, like #."
}
],
"SENT": {
"baby": "The ___ drinks from a bottle.",
"tiger": "The ___ is a big orange cat.",
"robot": "He built a toy ___.",
"paper": "Write on the ___.",
"pilot": "The ___ flies the plane.",
"even": "2, 4 and 6 are ___.",
"tulip": "A red ___ grew.",
"bagel": "Ima bought a ___.",
"zebra": "A ___ has black and white stripes.",
"hero": "He saved the cat. He is a ___."
},
"CLUE": {
"pilot": "the one who flies a plane",
"tulip": "a flower with a cup shape",
"zebra": "a striped animal like a horse",
"hero": "someone brave who helps",
"even": "2, 4, 6, 8"
},
"RHY": [
[
"maybe",
[
"baby"
],
[
"robot",
"tulip",
"pilot"
]
],
[
"zero",
[
"hero"
],
[
"tiger",
"paper",
"bagel"
]
]
],
"warm": [
[
"rabbit",
"A rabbit hops."
],
[
"napkin",
"Take a napkin."
]
],
"review": [
[
"kitten",
"The kitten naps."
],
[
"basket",
"Fill the basket."
]
],
"heart": [
[
"animal",
"A zoo animal."
],
[
"over",
"Jump over it."
],
[
"music",
"I like music."
]
],
"sortSay": "Tap 🔊 to hear it. Which vowel says its name first?",
"sortHint": "Cut after the first vowel. Say its name.",
"hook": {
"label": "Zoo",
"title": "The zoo yards are empty!",
"pic": "/pics/ws3-u26-zoo.webp",
"alt": "A zoo path with three empty animal yards",
"pair": [
{
"text": "<b>ti</b> | ger"
},
{
"text": "<b>ze</b> | bra"
}
],
"point": "One letter between: cut after the vowel."
},
"hookb": {
"kind": "pick",
"say": "Where do you cut it?",
"show": "<p class=\"spsent\">robot</p>",
"opts": [
"ro | bot",
"rob | ot"
],
"right": 0,
"n": "ro | bot",
"why": "ro | bot: the o is at the end of the part, so it says its name.",
"pay": "ro | bot!"
},
"teach": [
{
"label": "open",
"title": "Cut <em>tiger</em>.",
"parts": [
"ti",
"ger"
],
"notes": [
"ti: the i is at the end. It says its name.",
"ger."
],
"end": "One letter between: try long first."
},
{
"label": "vs",
"title": "<em>tiger</em> or <em>kitten</em>?",
"parts": [
"ti",
"ger",
"kit",
"ten"
],
"notes": [
"ti: the i is last. Long i.",
"ger.",
"kit: t closes it. Short i.",
"ten."
],
"end": "One letter: long. Two letters: short."
},
{
"label": "spell",
"title": "Now spell <em>pilot</em>.",
"parts": [
"pi",
"lot"
],
"notes": [
"pi: long i.",
"lot."
],
"end": "pilot: one l."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"paper\"? Who's right?",
"show": "<p class=\"spsent\">Write on the ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "papper"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "paper"
}
],
"c": "paiper",
"right": 1,
"why": "pa | per: the a says its name, so one p.",
"pay": "Chaim wrote one p!",
"hint": "Is the a long or short?"
},
"we3": {
"w": "tulip",
"hint": "tu | lip."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws3-u26-zoo.webp",
"alt": "The zoo",
"text": "At the zoo we saw a tigger. A zebbra ran by. A babby lion slept. I drew it on papper. A pillot flew over us. I felt like a herro.",
"fix": [
[
"tigger",
"tiger"
],
[
"zebbra",
"zebra"
],
[
"babby",
"baby"
],
[
"papper",
"paper"
],
[
"pillot",
"pilot"
],
[
"herro",
"hero"
]
]
},
"oops": {
"say": "Dovid wrote robbot. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "He built a toy <b>robbot</b>.",
"opts": [
"ro says its name: only one b.",
"It ends with ut.",
"It needs a silent e."
],
"right": 0,
"n": "b",
"why": "ro | bot: long o, one b.",
"pay": "Robot has one b!",
"w": "robot"
},
"done": {
"say": "I can split after a long vowel!",
"pic": "/pics/ws3-u26-zoo.webp",
"alt": "Every zoo yard full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"say": {
"baby": "ba · by",
"tiger": "ti · ger",
"robot": "ro · bot",
"paper": "pa · per",
"pilot": "pi · lot",
"even": "e · ven",
"tulip": "tu · lip",
"bagel": "ba · gel",
"zebra": "ze · bra",
"hero": "he · ro"
},
"reteach": {
"way": "try it both ways and listen",
"teach": [
{
"label": "both",
"title": "Try <em>zebra</em> two ways.",
"parts": [
"zeb",
"ra",
"ze",
"bra"
],
"notes": [
"zeb.",
"zeb-ra? Not a word.",
"ze.",
"ze-bra? Yes!"
],
"end": "Say it both ways. Pick the real word."
},
{
"label": "both2",
"title": "Now <em>bagel</em>.",
"parts": [
"bag",
"el",
"ba",
"gel"
],
"notes": [
"bag.",
"bag-el? No.",
"ba.",
"ba-gel? Yes."
],
"end": "ba | gel: long a, one g."
}
]
}
});
