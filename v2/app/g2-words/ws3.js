/* v2/app/g2-words/ws3.js: Grade 2 Word Study, Unit 3 (Two-letter blends).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 3: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names in sentences. Builds on: Units 1 and 2: the five short vowels. Engine: ws-unit.js. */
WSU({
"id": "g2-ws3",
"skill": "I can spell words with two-letter blends.",
"builds": "Units 1 and 2: the five short vowels",
"groups": [
{
"bin": "r-blend (gr, cr, tr)",
"tap": "an r-blend",
"words": [
"grass",
"trips",
"crack"
]
},
{
"bin": "s-blend (st, sk)",
"tap": "an s-blend",
"words": [
"still",
"west",
"mask"
]
},
{
"bin": "l-blend (cl, pl, lk, lt)",
"tap": "an l-blend",
"words": [
"clap",
"plans",
"milk",
"belt"
]
}
],
"SENT": {
"grass": "Cows like to eat ___.",
"milk": "Cows give us ___ to drink.",
"mask": "I wore a ___ on Purim.",
"plans": "Our class ___ to go on a trip.",
"still": "I ___ have my old picture.",
"west": "Does the sun set in the east or in the ___?",
"clap": "We ___ when the song ends.",
"crack": "There is a ___ in the cup.",
"trips": "He ___ over the rock.",
"belt": "A ___ holds up his pants."
},
"CLUE": {
"clap": "hit your hands together",
"crack": "a thin break",
"trips": "falls over something",
"belt": "holds up pants"
},
"RHY": [
[
"jack",
[
"crack",
"back"
],
[
"clap",
"milk"
]
],
[
"map",
[
"clap",
"tap"
],
[
"west",
"belt"
]
],
[
"best",
[
"west",
"nest"
],
[
"mask",
"still"
]
],
[
"hill",
[
"still",
"fill"
],
[
"grass",
"plans"
]
],
[
"task",
[
"mask",
"ask"
],
[
"milk",
"west"
]
]
],
"warm": [
[
"pet",
"I have a pet."
],
[
"hut",
"The hut is small."
]
],
"review": [
[
"fog",
"The fog is thick."
],
[
"tub",
"Eli had a bath in the tub."
]
],
"heart": [
[
"by",
"Sit by me."
],
[
"he",
"He is my friend."
],
[
"she",
"She is my sister."
]
],
"sortSay": "Sort by the blend.",
"sortHint": "Find the two letters you hear together.",
"hook": {
"label": "The Purim party",
"title": "Naftali <em>plans</em> his Purim costume!",
"pic": "/pics/ws-u03-purim.webp",
"alt": "Naftali tries on his Purim mask and belt",
"lines": [
"He has a black <b>mask</b> and a <b>belt</b>.",
"Say <b>plans</b> slowly.",
"Do you hear p and l, side by side?"
]
},
"hookb": {
"kind": "pick",
"say": "Which word starts with two sounds?",
"show": "<p class=\"spsent\">Two sounds, side by side: a <b>blend</b></p>",
"opts": [
"grass",
"hut"
],
"right": 0,
"n": "grass",
"why": "g + r: you hear both. <b>gr</b>ass.",
"pay": "gr is a blend!"
},
"teach": [
{
"label": "blend at the start",
"title": "Watch me spell <em>grass</em>.",
"parts": [
"g",
"r",
"a",
"ss"
],
"notes": [
"/g/. Write <b>g</b>.",
"/r/ right after it. Write <b>r</b>. You hear both: a blend.",
"Short a. Write <b>a</b>.",
"Short vowel, then /s/ at the end? Write <b>ss</b>."
],
"end": "gr is a blend. Short vowel, then s: ss."
},
{
"label": "blend at the end",
"title": "Now <em>mask</em>.",
"parts": [
"m",
"a",
"s",
"k"
],
"notes": [
"/m/. Write <b>m</b>.",
"Short a. Write <b>a</b>.",
"/s/. Write <b>s</b>.",
"/k/ right after it. Write <b>k</b>. A blend at the end!"
],
"end": "sk is a blend at the end: mask."
},
{
"label": "ck",
"title": "A rule for <em>crack</em>.",
"parts": [
"c",
"r",
"a",
"ck"
],
"notes": [
"/k/ /r/: a blend. Write <b>c</b>.",
"Write <b>r</b>.",
"Short a. Write <b>a</b>.",
"Short vowel, then /k/ at the end? Write <b>ck</b>."
],
"end": "Short vowel, then /k/ at the end: ck. crack."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"milk\"? Who's right?",
"show": "<p class=\"spsent\">Cows give us ___ to drink.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "mlk"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "milk"
}
],
"right": 1,
"why": "Say it slowly: m · <b>i</b> · l · k. Every word needs a vowel. <b>milk</b>.",
"pay": "Avi kept the vowel!",
"hint": "Every word needs a vowel."
},
"we3": {
"w": "crack",
"hint": "Short vowel, then /k/ at the end: ck."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "Naftali plns to go to a Purim party. Mommy makes him drink his mlk. He wears a black blt. He wears a dog maks. On the way, Naftali trps over a rock. He falls on the garass.",
"fix": [
[
"plns",
"plans"
],
[
"mlk",
"milk"
],
[
"blt",
"belt"
],
[
"maks",
"mask"
],
[
"trps",
"trips"
],
[
"garass",
"grass"
]
]
},
"oops": {
"say": "Dovid spelled grass as gras. Why?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Cows like to eat <b>gras</b>.",
"opts": [
"Short vowel, then s at the end: write ss.",
"He forgot the r.",
"Grass needs an e at the end."
],
"right": 0,
"n": "ss",
"why": "Short a, then /s/ at the end: <b>ss</b>.",
"pay": "grass has ss!",
"w": "grass"
},
"done": {
"say": "I can spell words with blends!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "ask someone to read you the 10 words. Spell each one."
}
});
