/* v2/app/g2-words/ws1.js: Grade 2 Word Study, Unit 1 (Short a and short i).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 1: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names in sentences. Builds on: Grade 1 Word Study: short a (cat, hat) and short i (pin, sit). Engine: ws-unit.js. */
WSU({
"id": "g2-ws1",
"skill": "I can spell words with short a and short i.",
"builds": "Grade 1 Word Study: short a (cat, hat) and short i (pin, sit)",
"scene": { "pic": "/pics/ws-u01-fishtank.webp", "alt": "Dovid and Avi kneel by the class fish tank; Dovid puts in a plant, Avi holds a net",
 "places": [ { "x": 22, "y": 82, "w": 36, "h": 24 }, { "x": 62, "y": 82, "w": 36, "h": 24 } ],
 "at": { "x": 66, "y": 83, "w": 38 },
 "grows": { "pieces": ["/pics/ws2-g-fish.webp"], "size": 4, "n": 10, "path": [[56, 50], [79, 60], 0],
  "at": [[56, 53, 0], [70, 58, 0], [77, 51, 0], [61, 61, 0], [74, 63, 0], [65, 52, 0], [55, 59, 0], [68, 63, 0], [79, 57, 0], [60, 56, 0]] } },
"today": "Listen to the middle: a or i?",
"reteach": { "way": "hear the middle sound with a picture: apple for short a, igloo for short i",
 "teach": [
  { "label": "apple", "title": "Say <em>apple</em>. Hear a? Now say <em>had</em>.", "parts": ["h", "a", "d"], "notes": ["Write <b>h</b>.", "The middle: a, like apple. <b>a</b>.", "Write <b>d</b>."], "end": "h-a-d: <b>had</b>. The middle is a." },
  { "label": "igloo", "title": "Say <em>igloo</em>. Hear i? Now say <em>fix</em>.", "parts": ["f", "i", "x"], "notes": ["Write <b>f</b>.", "The middle: i, like igloo. <b>i</b>.", "The end: k and s together. <b>x</b>."], "end": "f-i-x: <b>fix</b>. The middle is i." } ] },
"tryActs": ["gap:0", "gap:1", "sort", "sent", "fix:0", "gap:1"],
"groups": [
{
"bin": "short a (as in apple)",
"blank": "a",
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
"blank": "i",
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
"wag": "The fish can ___ its fin.",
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
"bad": "not right"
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
"why",
"Why is it dark?"
]
],
"sortSay": "Sort by the middle sound.",
"sortHint": "Say each word. Listen to the middle.",
"hook": {
"label": "The fish tank",
"title": "Short a and short i.",
"pic": "/pics/ws-u01-fishtank.webp",
"alt": "Dovid and Avi add a plant to the class fish tank",
"pair": [
{
"text": "Avi and I <b>fix</b> the fish tank.",
"pic": "/pics/ws-u01-fishtank.webp",
"alt": "Dovid and Avi kneel by a class fish tank; Dovid puts in a plant, Avi holds a net"
},
{
"text": "The <b>cat</b> sat in a box.",
"pic": "/pics/ws-w-cat.webp",
"alt": "A friendly orange tabby cat sitting"
}
],
"point": "<b>Fix</b> has short i. <b>Cat</b> has short a."
},
"hookb": {
"kind": "pick",
"say": "Which word has the sound in apple?",
"show": "<p class=\"spsent\">a as in <b>apple</b></p>",
"opts": [
"fix",
"sat"
],
"right": 1,
"n": "sat",
"why": "s · <b>a</b> · t. The middle sound is a, like apple. <b>sat</b>.",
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
"First sound: s. Write <b>s</b>.",
"Middle sound: a, like apple. Write <b>a</b>.",
"Last sound: t. Write <b>t</b>."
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
"First sound: s. Write <b>s</b>.",
"Middle sound: i, like igloo. Write <b>i</b>.",
"Now the end: k and s together. One letter makes it: <b>x</b>."
],
"end": "The x says k and s together. Six has 3 letters."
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
"First sound: w. Write <b>w</b>.",
"Middle sound: short i. Write <b>i</b>.",
"Short a or i, then l at the end? Most often, write <b>ll</b>."
],
"end": "Short i, then l at the end: ll. will.",
"we": {"w": "hill", "hint": "Like will: short i, then ll."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"will\"? Who's right?",
"show": "<p class=\"spsent\">I hope Max ___ get well.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "will"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "wil"
}
],
"c": "wel",
"right": 0,
"why": "Short i, then l at the end: write <b>ll</b>. <b>will</b>.",
"pay": "Avi used the ll rule!",
"hint": "Short a or i, then l at the end: most often ll."
},
"we3": {
"w": "fix",
"hint": "Remember: x says k and s together."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws-u01-fishtank.webp",
"alt": "Dovid and Avi by the class fish tank",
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
"say": "Dovid wrote sax. What is wrong?",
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
"why": "Six says i, like igloo. Not a.",
"pay": "Six has short i!",
"w": "six"
},
"done": {
"say": "I can spell short a and short i!",
"pic": "/pics/ws-u01-fishtank.webp",
"alt": "The class fish tank, full of fish",
"home": "Ask someone to read you the 10 words. Spell each one."
}
});
