/* v2/app/g3-words/ws21.js: Level 3 Word Study, Unit 21 (Contractions).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 20: compound words. Engine: ws-unit.js. Code: WS.G3.U21. */
WSU({
"id": "g3-ws21",
"skill": "I can put two words together with an apostrophe.",
"builds": "Level 3, Unit 20: compound words",
"scene": {
"pic": "/pics/ws3-u21-bus.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws-w-cap.webp",
"/pics/ws-w-bag.webp",
"/pics/ws-w-cap.webp",
"/pics/ws-w-bag.webp",
"/pics/ws-w-cap.webp",
"/pics/ws-w-bag.webp",
"/pics/ws-w-cap.webp",
"/pics/ws-w-bag.webp"
],
"size": 6,
"n": 8,
"at": [
[
12,
70
],
[
22,
61
],
[
29,
53
],
[
34,
46
],
[
63,
52
],
[
67,
47
],
[
71,
42
],
[
74,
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
"x": 46,
"y": 84,
"w": 36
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
"bin": "not",
"tap": "n't",
"tapSay": "Tap the words made with not.",
"blank": "n't",
"words": [
"can't",
"don't",
"isn't",
"didn't"
],
"reTry": "The apostrophe goes where the o was, like #."
},
{
"bin": "am, is, us",
"tap": "'m 's",
"tapSay": "Tap the words made with am, is, us.",
"blank": "'[ms]",
"words": [
"I'm",
"it's",
"let's"
],
"reTry": "The apostrophe goes where letters left, like #."
},
{
"bin": "will, are",
"tap": "'ll 're",
"tapSay": "Tap the words made with will or are.",
"blank": "'(ll|re)",
"words": [
"we'll",
"you're",
"they're"
],
"reTry": "The apostrophe goes where letters left, like #."
}
],
"SENT": {
"can't": "I ___ reach it. (can not)",
"don't": "___ run in the hall. (Do not)",
"isn't": "He ___ home. (is not)",
"didn't": "I ___ see it. (did not)",
"I'm": "___ ready. (I am)",
"it's": "Look, ___ snowing! (it is)",
"we'll": "___ go after lunch. (We will)",
"you're": "___ my friend. (You are)",
"they're": "___ on the bus. (They are)",
"let's": "___ play. (Let us)"
},
"CLUE": {
"can't": "can not",
"didn't": "did not",
"we'll": "we will",
"they're": "they are",
"let's": "let us"
},
"RHY": [
[
"pant",
[
"can't",
"ant"
],
[
"I'm",
"we'll"
]
],
[
"wheel",
[
"we'll",
"heel"
],
[
"didn't",
"it's"
]
],
[
"time",
[
"I'm",
"lime"
],
[
"don't",
"they're"
]
]
],
"warm": [
[
"backpack",
"Zip the backpack."
],
[
"snowman",
"A big snowman."
]
],
"review": [
[
"sunlight",
"Open the shades for sunlight."
],
[
"homework",
"I did my homework."
]
],
"heart": [
[
"won't",
"I won't be late."
],
[
"there's",
"There's a bird."
],
[
"that's",
"That's mine."
]
],
"sortSay": "Tap 🔊 to hear it. Which word was squeezed in?",
"sortHint": "Say the two words it comes from.",
"hook": {
"label": "Bus",
"title": "The bus is too full!",
"pic": "/pics/ws3-u21-bus.webp",
"alt": "Inside a school bus with rows of seats",
"pair": [
{
"text": "<b>do not</b> = don't"
},
{
"text": "<b>I am</b> = I'm"
}
],
"point": "The <b>'</b> sits where letters left."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">I ___ reach it.</p>",
"opts": [
"can't",
"ca'nt"
],
"right": 0,
"n": "can't",
"why": "can not: the o leaves. The apostrophe goes where the o was: <b>can't</b>.",
"pay": "The apostrophe is where the o was!"
},
"teach": [
{
"label": "not",
"title": "This small sign ' is an apostrophe. Watch: <em>did not</em>.",
"parts": [
"did",
"n",
"'",
"t"
],
"notes": [
"did.",
"n.",
"The o leaves. The apostrophe takes its place.",
"t."
],
"end": "didn't."
},
{
"label": "am",
"title": "Now <em>I am</em>.",
"parts": [
"I",
"'",
"m"
],
"notes": [
"I.",
"The a leaves. The apostrophe takes its place.",
"m."
],
"end": "I'm."
},
{
"label": "will",
"title": "Now <em>we will</em>.",
"parts": [
"we",
"'",
"ll"
],
"notes": [
"we.",
"w and i leave. The apostrophe takes their place.",
"ll."
],
"end": "we'll."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"isn't\"? Who's right?",
"show": "<p class=\"spsent\">He ___ home.</p>",
"opts": [
{
"name": "Naftali",
"pic": "/pics/ws-pose-naftali-write.webp",
"say": "is'nt"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "isn't"
}
],
"c": "isnt",
"right": 1,
"why": "is not: the o leaves, so the apostrophe goes between n and t.",
"pay": "Avi put the apostrophe where the o was!",
"hint": "Which letter left?"
},
"we3": {
"w": "they're",
"hint": "they are: the a leaves."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws3-u21-bus.webp",
"alt": "The bus",
"text": "We cant open the window. I think its raining. I didnt bring a hat. Ima says we dont go out. Abba says youre a good boy. Now theyre on the bus too.",
"fix": [
[
"cant",
"can't"
],
[
"its",
"it's"
],
[
"didnt",
"didn't"
],
[
"dont",
"don't"
],
[
"youre",
"you're"
],
[
"theyre",
"they're"
]
]
},
"oops": {
"say": "Chaim wrote did'nt. Why is it wrong?",
"pic": "/pics/ws-pose-chaim-explain.webp",
"alt": "Chaim",
"wrote": "I <b>did'nt</b> see it.",
"opts": [
"The apostrophe goes where the o left: between n and t.",
"It needs two d's.",
"It has no apostrophe."
],
"right": 0,
"n": "'",
"why": "did no(t): <b>didn't</b>.",
"pay": "didn't!",
"w": "didn't"
},
"done": {
"say": "I can put two words together!",
"pic": "/pics/ws3-u21-bus.webp",
"alt": "Everyone fits on the bus",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "n't|'ll|'re|'m|'s",
"say": {
"can't": "can not",
"don't": "do not",
"isn't": "is not",
"didn't": "did not",
"I'm": "I am",
"it's": "it is",
"we'll": "we will",
"you're": "you are",
"they're": "they are",
"let's": "let us"
},
"reteach": {
"way": "write the two words, then cross out",
"teach": [
{
"label": "cross",
"title": "Write <em>do not</em>. Cross out the o.",
"parts": [
"do n",
"o",
"t"
],
"notes": [
"do n.",
"Cross out the o. Put an apostrophe there.",
"t."
],
"end": "don't."
},
{
"label": "cross2",
"title": "Write <em>you are</em>. Cross out the a.",
"parts": [
"you",
"a",
"re"
],
"notes": [
"you.",
"Cross out the a. Put an apostrophe there.",
"re."
],
"end": "you're."
}
]
}
});
