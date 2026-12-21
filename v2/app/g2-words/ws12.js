/* v2/app/g2-words/ws12.js: Grade 2 Word Study, Unit 12 (Long i teams).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 12: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names, Ima and Abba. Builds on: Unit 5: long i with a silent e. Engine: ws-unit.js. Code: WS.G2.U12. */
WSU({
"id": "g2-ws12",
"skill": "I can spell long i with i, y, igh and ie.",
"builds": "Unit 5: long i with a silent e (kite)",
"scene": {"pic": "/pics/ws-u12-hike.webp", "alt": "Avi ties his boots on a mountain trail; Chaim points at snowy peaks", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 24, "y": 13, "w": 36}, "grows": {"pieces": ["/pics/ws2-g-cairn.webp"], "size": 5, "n": 10, "at": [[8, 90, 0], [16, 86, 0], [24, 82, 0], [32, 78, 0], [40, 74, 0], [12, 96, 0], [22, 93, 0], [32, 90, 0], [44, 86, 0], [4, 82, 0]]}},
"today": "Long i: igh, y and ie.",
"reteach": {"way": "where the sound is", "teach": [{"label": "cry", "title": "Say <em>cry</em>. Long i at the end of a short word.", "parts": ["c", "r", "y"], "notes": ["c.", "r.", "y says long i."], "end": "<b>cry</b>."}, {"label": "light", "title": "Say <em>light</em>. Long i inside.", "parts": ["l", "igh", "t"], "notes": ["l.", "igh: three letters, long i.", "t."], "end": "<b>light</b>."}]},
"tryActs": ["gap:1", "gap:2", "sort", "fix:1", "sent", "clue"],
"groups": [
{
"blank": "igh",
"bin": "igh (as in night)",
"tap": "igh",
"words": [
"light",
"sight",
"high"
]
},
{
"blank": "y$",
"bin": "y (as in my)",
"tap": "y",
"words": [
"cry",
"dry",
"try"
]
},
{
"blank": "ie|i",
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
"tie": "___ the bag shut.",
"sight": "From the top, what a ___!",
"mind": "You use your ___ to think.",
"try": "Ben will ___ to help Abba fix the car.",
"high": "The kite is up ___.",
"cry": "Sam got hurt. Will he ___?",
"dry": "Hang the wet mat to ___.",
"wild": "A lion is ___, not tame.",
"lie": "Do not tell a ___."
},
"CLUE": {
"cry": "what you do when sad",
"high": "not low",
"wild": "not tame",
"dry": "not wet",
"lie": "not the truth"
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
"why",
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
"We ate steak and rice."
]
],
"heart": [],
"sortSay": "Sort by how long i is spelled.",
"sortHint": "Look for igh, y, or i and ie.",
"hook": {
"label": "The hike",
"title": "Long i, many ways.",
"pic": "/pics/ws-u12-hike.webp",
"alt": "Avi ties his boots while Chaim points at the mountains",
"pair": [
{
"text": "The <b>light</b> is on.",
"pic": "/pics/ws-w-light.webp",
"alt": "A glowing table lamp"
},
{
"text": "You may see a <b>wild</b> fox.",
"pic": "/pics/ws-w-fox.webp",
"alt": "A red fox standing"
}
],
"point": "<b>Light</b> has igh. <b>Wild</b> has just i. Both say long i."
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
"pay": "High has igh!"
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
"Write <b>l</b>.",
"Long i, then t? Often <b>igh</b>.",
"Write <b>t</b>."
],
"end": "The igh says long i: light.",
"we": {"w": "sight", "hint": "Like light: igh."}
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
"Write <b>d</b>.",
"Write <b>r</b>.",
"Long i at the end? Often <b>y</b>."
],
"end": "The y at the end often says long i: dry, my.",
"we": {"w": "cry", "hint": "Like dry: y at the end."}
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
"Write <b>w</b>.",
"Long i before ld or nd? Just <b>i</b>.",
"Write <b>l</b>.",
"Write <b>d</b>."
],
"end": "Before ld or nd, i often says long i: wild, mind. Tie and lie have ie.",
"we": {"w": "mind", "hint": "Like wild: just i."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"dry\"? Who's right?",
"show": "<p class=\"spsent\">Hang the wet mat to ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "drigh"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "dry"
}
],
"c": "drie",
"right": 1,
"why": "At the end of a short word, <b>y</b> often says long i: <b>dry</b>, <b>my</b>.",
"pay": "Chaim used y at the end!",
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
"text": "It is fun to hike up a hie hill. Make sure to tye your laces tight. Bring a coat. It will keep you drigh if it rains. You will see a wilde fox. Do not tryie to pet it. From the top, the land is a fine sigt!",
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
"Light has igh.",
"He left out the l.",
"Light needs two t's."
],
"right": 0,
"n": "igh",
"why": "The team <b>igh</b> says long i: <b>light</b>, <b>night</b>.",
"pay": "Light has igh!",
"w": "light"
},
"done": {
"say": "I can spell long i words!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
},
"teams": "igh|ie"
});
