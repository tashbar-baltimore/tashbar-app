/* v2/app/g2-words/ws1.js: Grade 2 Word Study, Unit 1 (Short a and short i).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 1: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names in sentences. Builds on: Grade 1 Word Study: short a (cat, hat) and short i (pin, sit). Engine: ws-unit.js. */
WSU({
"id": "g2-ws1",
"skill": "I can spell words with short a and short i.",
"builds": "Grade 1 Word Study: short a (cat, hat) and short i (pin, sit)",
"groups": [
{
"bin": "short a (as in apple)",
"tap": "short a",
"words": [
"has",
"wag",
"bad",
"sat",
"had"
]
},
{
"bin": "short i (as in igloo)",
"tap": "short i",
"words": [
"six",
"will",
"fix",
"him",
"if"
]
}
],
"SENT": {
"had": "Max ___ a red hat.",
"sat": "Dan ___ on the mat.",
"if": "Max must rest ___ he is sick.",
"will": "I hope Max ___ get well.",
"him": "I gave ___ a pen.",
"wag": "The dog can ___.",
"has": "Now Dan ___ a red pen.",
"six": "I have ___ sefarim.",
"fix": "Can you ___ the fish tank?",
"bad": "The milk went ___."
},
"CLUE": {
"fix": "to make it better",
"has": "owns it now",
"six": "five and one",
"wag": "to move back and forth",
"bad": "not fine"
},
"RHY": [
[
"mix",
[
"six",
"fix"
],
[
"sat",
"him"
]
],
[
"mad",
[
"bad",
"had"
],
[
"six",
"wag"
]
],
[
"hill",
[
"will",
"fill"
],
[
"wag",
"has"
]
],
[
"bag",
[
"wag",
"rag"
],
[
"bad",
"him"
]
],
[
"hat",
[
"sat",
"cat"
],
[
"six",
"had"
]
]
],
"warm": [
[
"cat",
"The cat sat."
],
[
"pin",
"A pin is sharp."
]
],
"review": [
[
"can",
"I can help."
],
[
"hit",
"He hit the pin."
]
],
"heart": [
[
"help",
"Can you help me?"
],
[
"why",
"Why is it dark?"
],
[
"for",
"This is for you."
]
],
"sortSay": "Sort by the vowel sound.",
"sortHint": "Say each word. Listen to the middle.",
"hook": {
"label": "The fish tank",
"title": "Short a and short i.",
"pic": "/pics/ws-u01-fishtank.webp",
"alt": "Dovid and Avi add a plant to the class fish tank",
"pair": [
{"text": "Avi and I <b>fix</b> the fish tank.", "pic": "/pics/ws-u01-fishtank.webp", "alt": "Dovid and Avi kneel by a class fish tank; Dovid puts in a plant, Avi holds a net"},
{"text": "The <b>cat</b> sat in a box.", "pic": "/pics/ws-w-cat.webp", "alt": "A friendly orange tabby cat sitting"}
],
"point": "<b>Fix</b> has short i. <b>Cat</b> has short a."
},
"hookb": {
"kind": "pick",
"say": "Which word has the sound in apple?",
"show": "<p class=\"spsent\">/a/ as in <b>apple</b></p>",
"opts": [
"fix",
"sat"
],
"right": 1,
"n": "sat",
"why": "s · <b>a</b> · t. The middle sound is /a/, like apple. <b>sat</b>.",
"pay": "Sat has short a!"
},
"teach": [
{
"label": "short a",
"title": "Watch me spell <em>sat</em>.",
"parts": [
"s",
"a",
"t"
],
"notes": [
"First sound: /s/. Write <b>s</b>.",
"Middle sound: /a/, like apple. Write <b>a</b>.",
"Last sound: /t/. Write <b>t</b>."
],
"end": "Three sounds, three boxes: sat."
},
{
"label": "short i",
"title": "Now <em>six</em>. Listen closely.",
"parts": [
"s",
"i",
"x"
],
"notes": [
"First sound: /s/. Write <b>s</b>.",
"Middle sound: /i/, like igloo. Write <b>i</b>.",
"Now /ks/. One letter makes it: <b>x</b>."
],
"end": "The x says /ks/. Six has 3 letters."
},
{
"label": "will",
"title": "A rule for <em>will</em>.",
"parts": [
"w",
"i",
"ll"
],
"notes": [
"First sound: /w/. Write <b>w</b>.",
"Middle sound: short i. Write <b>i</b>.",
"Short vowel, then /l/ at the end? Write <b>ll</b>."
],
"end": "Short vowel, then l at the end: ll. will."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"will\"? Who's right?",
"show": "<p class=\"spsent\">I hope Max ___ get well.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "wil"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "will"
}
],
"right": 1,
"why": "Short i, then l at the end: write <b>ll</b>. <b>will</b>.",
"pay": "Avi used the ll rule!",
"hint": "Short vowel, then l at the end."
},
"we3": {
"w": "fix",
"hint": "Remember: x says /ks/."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "I hadd a lot of fun in class. I got to help fixe the fish tank. Then Avi and I saat on the rug. I gave hime my best pen. I wil get him a cap. He can have it iff he likes.",
"fix": [
[
"hadd",
"had"
],
[
"fixe",
"fix"
],
[
"saat",
"sat"
],
[
"hime",
"him"
],
[
"wil",
"will"
],
[
"iff",
"if"
]
]
},
"oops": {
"say": "Dovid spelled six as sax. Why?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "I have <b>sax</b> sefarim.",
"opts": [
"It has a. Six has i.",
"It has no x.",
"Six has 2 x's."
],
"right": 0,
"n": "short i",
"why": "Six says /i/, like igloo. Not /a/.",
"pay": "Six has short i!",
"w": "six"
},
"done": {
"say": "I can spell short a and short i!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
}
});
