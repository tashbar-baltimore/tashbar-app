/* v2/app/g2-words/ws14.js: Grade 2 Word Study, Unit 14 (Long e teams).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 14: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names, Ima and Abba; the encyclopedia is "a book". Builds on: Units 11-13: long a, i and o teams. Engine: ws-unit.js. Code: WS.G2.U14. */
WSU({
"id": "g2-ws14",
"skill": "I can spell long e with e, ee, ea, ie, y and ey.",
"builds": "Units 11-13: long a, long i, long o (ai, igh, oa)",
"scene": {"pic": "/pics/ws-u14-book.webp", "alt": "Chaim reads a nature book in a cozy library chair", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 20, "y": 30, "w": 34}, "grows": {"pieces": ["/pics/ws2-g-book.webp"], "size": 7, "n": 8, "at": [[6, 92, 0], [12, 95, 0], [18, 92, 0], [24, 95, 0], [30, 92, 0], [9, 87, 0], [21, 87, 0], [33, 96, 0]]}},
"today": "Long e: ee, ea and more.",
"reteach": {"way": "the same sound, two spellings, with pictures", "teach": [{"label": "bee", "title": "Say <em>bee</em>.", "parts": ["b", "ee"], "notes": ["b.", "ee: long e."], "end": "<b>bee</b>."}, {"label": "leaf", "title": "Say <em>leaf</em>. The same long e.", "parts": ["l", "ea", "f"], "notes": ["l.", "ea: long e too.", "f."], "end": "<b>leaf</b>. Learn which one each word uses."}]},
"tryActs": ["hear", "gap:0", "gap:1", "sent", "sortBig", "fix:2"],
"groups": [
{
"blank": "ee",
"bin": "ee (as in see)",
"tap": "ee",
"words": [
"bee",
"need",
"queen"
]
},
{
"blank": "ea",
"bin": "ea (as in eat)",
"tap": "ea",
"words": [
"mean",
"leaf"
]
},
{
"blank": "ie|ey|y$|e$",
"bin": "ie, y, ey, e",
"tap": "ie, y, ey, e",
"words": [
"thief",
"chief",
"pony",
"keys",
"we"
]
}
],
"SENT": {
"keys": "Abba has the ___ to the van.",
"chief": "The fire ___ is in charge.",
"mean": "A red sign can ___ stop.",
"we": "___ can win as a team!",
"queen": "Esther was the ___, the wife of the king.",
"bee": "A ___ can sting.",
"need": "I ___ a pen.",
"leaf": "A ___ fell from the tree.",
"thief": "The ___ ran off with the bag.",
"pony": "I rode a ___."
},
"CLUE": {
"pony": "a horse that is not big",
"leaf": "part of a plant",
"bee": "it can buzz and sting",
"thief": "one who steals",
"need": "must have"
},
"RHY": [
[
"see",
[
"bee",
"we"
],
[
"need",
"leaf"
]
],
[
"feed",
[
"need",
"seed"
],
[
"mean",
"keys"
]
],
[
"peas",
[
"keys",
"bees"
],
[
"leaf",
"need"
]
],
[
"lean",
[
"mean",
"queen"
],
[
"bee",
"leaf"
]
],
[
"brief",
[
"thief",
"chief"
],
[
"keys",
"need"
]
]
],
"warm": [
[
"toast",
"I ate toast."
],
[
"show",
"Show me the way."
]
],
"review": [
[
"grow",
"We will grow beans."
],
[
"toe",
"I have a big toe."
]
],
"heart": [
[
"every",
"I see him every week."
],
[
"special",
"Shabbos is special."
]
],
"sortSay": "Sort by how long e is spelled.",
"cue": {
"bee": "it can sting",
"we": "you and I"
},
"sortHint": "ee or ea? If not: ie, y, ey or e.",
"hook": {
"label": "Find out",
"title": "Long e, many ways.",
"pic": "/pics/ws-u14-book.webp",
"alt": "Chaim reads a book about a pony and a bee",
"pair": [
{
"text": "Feed the <b>pony</b>.",
"pic": "/pics/ws-w-pony.webp",
"alt": "A small brown pony"
},
{
"text": "A <b>bee</b> can sting.",
"pic": "/pics/ws-w-bee.webp",
"alt": "A honeybee on a flower"
}
],
"point": "<b>Pony</b> ends with y. <b>Bee</b> has ee. Both say long e."
},
"hookb": {
"kind": "pick",
"say": "Which word has long e spelled ee?",
"show": "<p class=\"spsent\">long e: <b>ee</b> as in see</p>",
"opts": [
"bee",
"leaf"
],
"right": 0,
"n": "bee",
"why": "b · <b>ee</b>. Long e spelled <b>ee</b>.",
"pay": "Bee has ee!"
},
"teach": [
{
"label": "ee",
"title": "Watch me spell <em>need</em>.",
"parts": [
"n",
"ee",
"d"
],
"notes": [
"Write <b>n</b>.",
"Long e. Here it is <b>ee</b>.",
"Write <b>d</b>."
],
"end": "The ee says long e: need. In we, it is just e.",
"we": {"w": "bee", "hint": "Like need: ee."}
},
{
"label": "ea",
"title": "Now <em>leaf</em>.",
"parts": [
"l",
"ea",
"f"
],
"notes": [
"Write <b>l</b>.",
"Long e. Here it is <b>ea</b>.",
"Write <b>f</b>."
],
"end": "The ea often says long e: leaf.",
"we": {"w": "mean", "hint": "Like leaf: ea."}
},
{
"label": "y at the end",
"title": "Now <em>pony</em>.",
"parts": [
"p",
"o",
"n",
"y"
],
"notes": [
"Write <b>p</b>.",
"Long o. Write <b>o</b>.",
"Write <b>n</b>.",
"Long e at the end. Write <b>y</b>."
],
"end": "At the end of pony, y says long e. In key, it is ey.",
"we": {"w": "keys", "hint": "Like key: ey says long e. Then s."}
},
{
"label": "ie",
"title": "Now <em>chief</em>.",
"parts": [
"ch",
"ie",
"f"
],
"notes": [
"Write <b>ch</b>.",
"Long e. Here it is <b>ie</b>: i, then e.",
"Write <b>f</b>."
],
"end": "In chief, long e is ie.",
"we": {"w": "thief", "hint": "Like chief: ie."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"pony\"? Who's right?",
"show": "<p class=\"spsent\">I rode a ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "pony"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "ponee"
}
],
"c": "ponie",
"right": 0,
"why": "Long e at the end of pony is <b>y</b>. <b>pony</b>.",
"pay": "Dovid used y at the end!",
"hint": "Say po · ny. Which letter ends it?"
},
"we3": {
"w": "queen",
"hint": "Long e here is ee."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "Chaim has a fact sheet. It has what he will ned. It tells how to feed a pone. It tells why a bie sting hurts. It tells what a qeen bee eats. Do white clouds meen it will be fine? Wea can find out!",
"fix": [
[
"ned",
"need"
],
[
"pone",
"pony"
],
[
"bie",
"bee"
],
[
"qeen",
"queen"
],
[
"meen",
"mean"
],
[
"Wea",
"we"
]
]
},
"oops": {
"say": "Avi wrote theef. Why is it wrong?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "The <b>theef</b> ran off with the bag.",
"opts": [
"Thief has ie.",
"He left out the h.",
"Thief needs an e at the end."
],
"right": 0,
"n": "ie",
"why": "In <b>thief</b> and <b>chief</b>, long e is spelled <b>ie</b>.",
"pay": "Thief has ie!",
"w": "thief"
},
"done": {
"say": "I can spell long e words!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "ee|ea|ie|ey"
});
