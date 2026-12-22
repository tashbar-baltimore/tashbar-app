/* v2/app/g3-words/ws14.js: Level 3 Word Study, Unit 14 (Plurals: -s and -es).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 1, Lesson R23: words that end in s, ing and ed. Engine: ws-unit.js. Code: WS.G3.U14. */
WSU({
"id": "g3-ws14",
"skill": "I can add -s or -es to make more than one.",
"builds": "Level 1, Lesson R23: words that end in s, ing and ed",
"scene": {
"pic": "/pics/ws3-u14-grocery.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-box.webp",
"/pics/ws-w-milk.webp",
"/pics/ws-w-bag.webp",
"/pics/ws-w-jam.webp",
"/pics/ws-w-tuna.webp",
"/pics/ws-w-pickle.webp",
"/pics/ws-w-box.webp",
"/pics/ws-w-jam.webp"
],
"size": 6,
"n": 8,
"at": [
[
10,
25
],
[
22,
25
],
[
10,
39
],
[
22,
39
],
[
31,
22
],
[
31,
36
],
[
50,
30
],
[
57,
30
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
"bin": "add s",
"tap": "s",
"tapSay": "Tap the words that just add s.",
"blank": "s$",
"words": [
"cups",
"hats"
],
"reTry": "Just add s, like #."
},
{
"bin": "add es",
"tap": "es",
"tapSay": "Tap the words that add es.",
"blank": "es$",
"words": [
"boxes",
"foxes",
"dishes",
"wishes",
"benches",
"lunches",
"glasses",
"classes"
],
"reTry": "Add es, like #."
}
],
"SENT": {
"cups": "I drank two ___ of hot tea.",
"hats": "We wear black ___ on our heads.",
"boxes": "The shoes came in ___.",
"foxes": "Two ___ ran by.",
"dishes": "We wash the ___ after supper.",
"wishes": "He blew the candles and made ___.",
"benches": "Sit on the ___.",
"lunches": "Ima packed our ___ for school.",
"glasses": "Zaidy wears ___ to read.",
"classes": "Our ___ went on a trip."
},
"CLUE": {
"benches": "long seats in the park",
"lunches": "more than one midday meal",
"glasses": "what you wear to see better",
"foxes": "more than one fox",
"classes": "more than one group of boys in school"
},
"RHY": [
[
"fishes",
[
"dishes",
"wishes"
],
[
"cups",
"boxes"
]
],
[
"bats",
[
"hats",
"cats"
],
[
"glasses",
"benches"
]
],
[
"munches",
[
"lunches",
"bunches"
],
[
"foxes",
"classes"
]
]
],
"warm": [
[
"salt",
"Add salt."
],
[
"lawn",
"The lawn is green."
]
],
"review": [
[
"stamp",
"Put on a stamp."
],
[
"trunk",
"The trunk is thick."
]
],
"heart": [
[
"many",
"I have many."
],
[
"some",
"I want some."
],
[
"every",
"Every boy came."
]
],
"sortSay": "Tap 🔊 to hear it. Did it add s or es?",
"sortHint": "Ends with s, x, sh, ch? Then es.",
"hook": {
"label": "Store",
"title": "Only one of each on the shelf!",
"pic": "/pics/ws3-u14-grocery.webp",
"alt": "A grocery aisle with almost empty shelves",
"pair": [
{
"text": "One cup, two <b>cups</b>."
},
{
"text": "One box, two <b>boxes</b>."
}
],
"point": "After s, x, sh, ch and ss: add <b>es</b>."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">Stack the ___.</p>",
"opts": [
"boxs",
"boxes"
],
"right": 1,
"n": "boxes",
"why": "Box ends with x. Say boxes: you hear an extra part, es.",
"pay": "Boxes has es!"
},
"teach": [
{
"label": "s",
"title": "Make <em>cups</em>.",
"parts": [
"cup",
"s"
],
"notes": [
"cup.",
"Add s."
],
"end": "Most words: just add s."
},
{
"label": "es",
"title": "Now <em>dishes</em>.",
"parts": [
"dish",
"es"
],
"notes": [
"dish ends with sh.",
"Add es. You hear the extra part."
],
"end": "After sh: es."
},
{
"label": "es2",
"title": "Now <em>benches</em>.",
"parts": [
"bench",
"es"
],
"notes": [
"bench ends with ch.",
"Add es."
],
"end": "After ch: es."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"glasses\"? Who's right?",
"show": "<p class=\"spsent\">Fill the ___ with water.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "glasses"
},
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "glasss"
}
],
"c": "glases",
"right": 0,
"why": "glass ends with ss. Add es: <b>glasses</b>.",
"pay": "Avi added es!",
"hint": "Say it. Do you hear an extra part?"
},
"we3": {
"w": "lunches",
"hint": "lunch + es."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws3-u14-grocery.webp",
"alt": "The grocery store",
"text": "We got two boxs of rice. I put the cupes on the shelf. Then we washed the dishs. We packed our lunchs. We set the glasss on the benchs.",
"fix": [
[
"boxs",
"boxes"
],
[
"cupes",
"cups"
],
[
"dishs",
"dishes"
],
[
"lunchs",
"lunches"
],
[
"glasss",
"glasses"
],
[
"benchs",
"benches"
]
]
},
"oops": {
"say": "Dovid wrote hates. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "We have black <b>hates</b>.",
"opts": [
"Hat ends with t: just add s.",
"It needs two t's.",
"It needs es."
],
"right": 0,
"n": "s",
"why": "hat + s = <b>hats</b>. No extra part.",
"pay": "Hats just adds s!",
"w": "hats"
},
"done": {
"say": "I can make more than one!",
"pic": "/pics/ws3-u14-grocery.webp",
"alt": "The shelves full, two of each",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "es|sh|ch|ss",
"say": {
"boxes": "box · es",
"foxes": "fox · es",
"dishes": "dish · es",
"wishes": "wish · es",
"benches": "bench · es",
"lunches": "lunch · es",
"glasses": "glass · es",
"classes": "class · es"
},
"reteach": {
"way": "clap the beats",
"teach": [
{
"label": "clap",
"title": "Clap <em>cups</em>.",
"parts": [
"cups"
],
"notes": [
"One clap. Just add s."
],
"end": "Same claps as cup: s."
},
{
"label": "clap2",
"title": "Clap <em>dishes</em>.",
"parts": [
"dish",
"es"
],
"notes": [
"dish.",
"es: a new clap."
],
"end": "A new clap: es."
}
]
}
});
