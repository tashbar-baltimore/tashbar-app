/* v2/app/g2-words/ws12.js: Grade 2 Word Study, Unit 12 (Long i teams).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 12: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names, Ima and Abba. Builds on: Unit 5: long i with a silent e. Engine: ws-unit.js. Code: WS.G2.U12. */
WSU({
"id": "g2-ws12",
"skill": "I can spell long i with i, y, igh and ie.",
"builds": "Unit 5: long i with a silent e (kite)",
"groups": [
{
"bin": "igh (as in night)",
"tap": "igh",
"words": [
"light",
"sight",
"high"
]
},
{
"bin": "y (as in my)",
"tap": "y",
"words": [
"cry",
"dry",
"try"
]
},
{
"bin": "i or ie",
"tap": "i or ie",
"words": [
"mind",
"wild",
"tie",
"lie"
]
}
],
"SENT": {
"light": "Turn on the ___ when it gets dark.",
"tie": "Please ___ your shoe laces.",
"sight": "Hearing, taste and ___ are senses.",
"mind": "You use your ___ to think.",
"try": "Ben will ___ to help Abba fix the car.",
"high": "The bird is ___ in the sky.",
"cry": "The baby began to ___.",
"dry": "Hang the towel to ___.",
"wild": "A lion is a ___ animal.",
"lie": "Never tell a ___."
},
"CLUE": {
"cry": "the opposite of laugh",
"high": "the opposite of low",
"wild": "the opposite of tame",
"dry": "the opposite of wet",
"lie": "the opposite of the truth"
},
"RHY": [
[
"night",
[
"light",
"sight"
],
[
"high",
"mind"
]
],
[
"my",
[
"cry",
"dry"
],
[
"mind",
"wild"
]
],
[
"pie",
[
"tie",
"lie"
],
[
"light",
"wild"
]
],
[
"kind",
[
"mind",
"find"
],
[
"wild",
"sight"
]
],
[
"sky",
[
"high",
"try"
],
[
"mind",
"light"
]
]
],
"warm": [
[
"train",
"A train runs on tracks."
],
[
"weigh",
"How much does it weigh?"
]
],
"review": [
[
"hay",
"The horse eats hay."
],
[
"steak",
"We ate steak for dinner."
]
],
"heart": [
[
"begin",
"Let us begin."
],
[
"those",
"I like those."
],
[
"apart",
"Pull them apart."
]
],
"sortSay": "Sort by how long i is spelled.",
"sortHint": "Look for igh, y, or i and ie.",
"hook": {
"label": "The mountain",
"title": "Let's hike up a <em>high</em> mountain!",
"pic": "/pics/ws-u12-hike.webp",
"alt": "Avi ties his boots while Chaim points at the mountains",
"lines": [
"From the top, what a <b>sight</b>!",
"You may see <b>wild</b> animals.",
"<b>high</b>, <b>sight</b>, <b>wild</b>: long i, three ways."
]
},
"hookb": {
"kind": "pick",
"say": "Which word has long i spelled igh?",
"show": "<p class=\"spsent\">long i: <b>igh</b> as in night</p>",
"opts": [
"high",
"cry"
],
"right": 0,
"n": "high",
"why": "h · <b>igh</b>. Long i spelled <b>igh</b>.",
"pay": "high has igh!"
},
"teach": [
{
"label": "igh",
"title": "Watch me spell <em>light</em>.",
"parts": [
"l",
"igh",
"t"
],
"notes": [
"/l/. Write <b>l</b>.",
"Long i, then t? Often <b>igh</b>.",
"/t/. Write <b>t</b>."
],
"end": "igh says long i: light."
},
{
"label": "y at the end",
"title": "Now <em>dry</em>.",
"parts": [
"d",
"r",
"y"
],
"notes": [
"/d/. Write <b>d</b>.",
"/r/. Write <b>r</b>.",
"Long i at the end? Often <b>y</b>."
],
"end": "y at the end often says long i: dry, my."
},
{
"label": "i alone",
"title": "Now <em>wild</em>.",
"parts": [
"w",
"i",
"l",
"d"
],
"notes": [
"/w/. Write <b>w</b>.",
"Long i before ld or nd? Just <b>i</b>.",
"/l/. Write <b>l</b>.",
"/d/. Write <b>d</b>."
],
"end": "i before ld or nd says long i: wild, mind."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"dry\"? Who's right?",
"show": "<p class=\"spsent\">Hang the towel to ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "dry"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "drigh"
}
],
"right": 0,
"why": "<b>y</b> at the end says long i: <b>dry</b>, <b>my</b>.",
"pay": "Dovid used y at the end!",
"hint": "Which letter says long i at the end?"
},
"we3": {
"w": "sight",
"hint": "Long i, then t: often igh."
},
"par": {
"who": "Avi",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "It is fun to hike up a hie mountain. Make sure to tye your boots tight. Bring a jacket. It will keep you drigh if it rains. You will see many wilde animals. Do not tryie to touch them. From the top, the land below is a beautiful sigt!",
"fix": [
[
"hie",
"high"
],
[
"tye",
"tie"
],
[
"drigh",
"dry"
],
[
"wilde",
"wild"
],
[
"tryie",
"try"
],
[
"sigt",
"sight"
]
]
},
"oops": {
"say": "Avi wrote lite. Why is it wrong?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "Turn on the <b>lite</b>.",
"opts": [
"Light is spelled with igh.",
"He forgot the l.",
"Light needs two t's."
],
"right": 0,
"n": "igh",
"why": "<b>igh</b> says long i: <b>light</b>, <b>night</b>.",
"pay": "light has igh!",
"w": "light"
},
"done": {
"say": "I can spell long i teams!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "ask someone to read you the 10 words. Spell each one."
},
"teams": "igh|ie"
});
