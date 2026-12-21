/* v2/app/g3-words/ws17.js: Level 3 Word Study, Unit 17 (Double the last letter: -ing, -ed).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 16: -ed and -ing. Engine: ws-unit.js. Code: WS.G3.U17. */
WSU({
"id": "g3-ws17",
"skill": "I can double the last letter before -ing and -ed.",
"builds": "Level 3, Unit 16: -ed and -ing",
"scene": {
"pic": "/pics/ws3-u17-pool.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-goggles.webp",
"/pics/ws-w-goggles.webp",
"/pics/ws-w-goggles.webp",
"/pics/ws-w-goggles.webp",
"/pics/ws-w-goggles.webp",
"/pics/ws-w-goggles.webp",
"/pics/ws-w-goggles.webp",
"/pics/ws-w-goggles.webp"
],
"size": 5,
"n": 8,
"at": [
[
64,
37
],
[
70,
37
],
[
76,
37
],
[
25,
33
],
[
30,
46
],
[
40,
46
],
[
50,
46
],
[
60,
46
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
"x": 44,
"y": 84,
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
"bin": "double it",
"tap": "double",
"tapSay": "Tap the words with a double letter.",
"blank": "(?<=[aeiou])[^aeiou]+(?=(ing|ed)$)",
"words": [
"hopping",
"stopped",
"running",
"swimming",
"planned",
"clapped"
],
"reTry": "Double the last letter, like #."
},
{
"bin": "just add",
"tap": "add",
"tapSay": "Tap the words that just add the end.",
"blank": "(?<=[aeiou])[^aeiou]+(?=(ing|ed)$)",
"words": [
"camping",
"dusted",
"hunting",
"kicked"
],
"reTry": "Just add the ending, like #."
}
],
"SENT": {
"hopping": "The frog is ___ from rock to rock.",
"stopped": "The bus ___.",
"running": "He is ___ to catch the bus.",
"swimming": "We went ___ in the pool.",
"planned": "We ___ a trip.",
"clapped": "Everyone ___ their hands.",
"camping": "We went ___ in a tent.",
"dusted": "I ___ the shelf.",
"hunting": "He is ___ for his hat.",
"kicked": "He ___ the ball."
},
"CLUE": {
"planned": "made a plan for",
"clapped": "hit hands together",
"camping": "sleeping in a tent outside",
"dusted": "wiped the dust off",
"hunting": "looking hard for something"
},
"RHY": [
[
"mopped",
[
"stopped",
"hopped"
],
[
"clapped",
"running"
]
],
[
"trapped",
[
"clapped",
"napped"
],
[
"camping",
"planned"
]
],
[
"picked",
[
"kicked",
"ticked"
],
[
"dusted",
"swimming"
]
]
],
"warm": [
[
"jumped",
"He jumped up."
],
[
"rested",
"We rested."
]
],
"review": [
[
"played",
"We played."
],
[
"asking",
"He is asking."
]
],
"heart": [
[
"began",
"It began to rain."
],
[
"until",
"Wait until two."
],
[
"almost",
"I am almost done."
]
],
"sortSay": "Tap 🔊 to hear it. Double or not?",
"sortHint": "Short vowel, one last letter: double it.",
"hook": {
"label": "Pool",
"title": "Who is next on the board?",
"pic": "/pics/ws3-u17-pool.webp",
"alt": "An indoor pool with a diving board",
"pair": [
{
"text": "Swim, <b>swimming</b>."
},
{
"text": "Camp, <b>camping</b>."
}
],
"point": "One short vowel, one last letter: double it."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">He is ___ fast.</p>",
"opts": [
"runing",
"running"
],
"right": 1,
"n": "running",
"why": "run: short u, one n. Double it: <b>running</b>.",
"pay": "Running has nn!"
},
"teach": [
{
"label": "ing",
"title": "<em>hop</em> + ing.",
"parts": [
"hop",
"p",
"ing"
],
"notes": [
"hop: short o, one p at the end.",
"Double the p.",
"Add ing."
],
"end": "hopping. Two p's keep the o short."
},
{
"label": "ed",
"title": "Now <em>plan</em> + ed.",
"parts": [
"plan",
"n",
"ed"
],
"notes": [
"plan: short a, one n.",
"Double the n.",
"Add ed."
],
"end": "planned."
},
{
"label": "no",
"title": "But <em>camp</em> + ing.",
"parts": [
"camp",
"ing"
],
"notes": [
"camp ends with two letters, m and p.",
"No doubling. Just add ing."
],
"end": "Two last letters: do not double."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"kicked\"? Who's right?",
"show": "<p class=\"spsent\">He ___ the ball.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "kicked"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "kickked"
}
],
"c": "kiked",
"right": 0,
"why": "kick ends with ck: two letters. Just add ed.",
"pay": "Dovid just added ed!",
"hint": "Does kick end with one letter?"
},
"we3": {
"w": "swimming",
"hint": "swim + m + ing."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws3-u17-pool.webp",
"alt": "The pool",
"text": "We planed a trip to the pool. We went swiming. Then the rain stoped. We all claped. Next week we go campping. I dustted my bag.",
"fix": [
[
"planed",
"planned"
],
[
"swiming",
"swimming"
],
[
"stoped",
"stopped"
],
[
"claped",
"clapped"
],
[
"campping",
"camping"
],
[
"dustted",
"dusted"
]
]
},
"oops": {
"say": "Naftali wrote huntting. Why is it wrong?",
"pic": "/pics/ws-pose-naftali-write.webp",
"alt": "Naftali",
"wrote": "He is <b>huntting</b> for his hat.",
"opts": [
"hunt ends with two letters: do not double.",
"It needs ed.",
"It starts with wh."
],
"right": 0,
"n": "t",
"why": "hunt + ing = <b>hunting</b>.",
"pay": "Hunting has one t!",
"w": "hunting"
},
"done": {
"say": "I can double the last letter!",
"pic": "/pics/ws3-u17-pool.webp",
"alt": "Everyone in the pool",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ing|ed|ck|sw|st|pl|cl",
"say": {
"hopping": "hop · ping",
"running": "run · ning",
"swimming": "swim · ming",
"camping": "camp · ing",
"dusted": "dust · ed",
"hunting": "hunt · ing"
},
"reteach": {
"way": "the 1-1-1 check",
"teach": [
{
"label": "111",
"title": "Check <em>stop</em>.",
"parts": [
"st",
"o",
"p"
],
"notes": [
"stop: one beat.",
"One vowel: o.",
"One letter after it: p."
],
"end": "Yes, yes, yes: double it. stopped."
},
{
"label": "111b",
"title": "Check <em>dust</em>.",
"parts": [
"d",
"u",
"st"
],
"notes": [
"dust: one beat.",
"One vowel: u.",
"Two letters after it: s, t."
],
"end": "No: do not double. dusted."
}
]
}
});
