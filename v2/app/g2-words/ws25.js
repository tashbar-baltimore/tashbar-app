/* v2/app/g2-words/ws25.js: Grade 2 Word Study, Unit 25 (short ea, ou, y).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 25: her word list (dead ahead lead thread bread breath touch trouble gym myth), review words (small chalk) and heart words.
   Changes from the book: "lead" is replaced by "head" (the same short ea; lead can be read two ways, and the voice could say the wrong one in a spelling task: MISTAKES 3b); her heart words instead (in + stead) and words (or after w) follow the rules, so only "whole" is a heart word.
   Builds on: Unit 14: long e with ea. The sort is by ear: each card hides its vowel letters, and he hears whether it says short e, short u or short i.
   Engine: ws-unit.js. Code: WS.G2.U25. */
WSU({
"id": "g2-ws25",
"skill": "I can spell short e with ea, short u with ou, and short i with y.",
"builds": "Unit 14: long e with ea (leaf, mean)",
"scene": {"pic": "/pics/ws-u25-thread.webp", "alt": "Zeidy threads a needle to sew a button on Naftali's jacket", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 17, "y": 20, "w": 30}, "grows": {"pieces": ["/pics/ws2-g-button.webp"], "size": 3, "n": 10, "at": [[50, 72, 0], [54, 78, 0], [58, 84, 0], [62, 72, 0], [66, 78, 0], [70, 84, 0], [48, 86, 0], [56, 90, 0], [64, 90, 0], [72, 90, 0]]}},
"today": "ea can say e. ou can say u. y can say i.",
"reteach": {"way": "it looks long but sounds short", "teach": [{"label": "head", "title": "Say <em>head</em>.", "parts": ["h", "ea", "d"], "notes": ["h.", "ea says e here.", "d."], "end": "<b>head</b>."}, {"label": "touch", "title": "Say <em>touch</em>.", "parts": ["t", "ou", "ch"], "notes": ["t.", "ou says u here.", "ch."], "end": "<b>touch</b>."}]},
"say": {
"trouble": "t · r · ou · b · le"
},
"tryActs": ["fix:1", "sort", "fix:2", "sent", "gap:0", "clue"],
"groups": [
{
"bin": "ea (short e)",
"tap": "ea",
"blank": "ea",
"words": [
"dead",
"ahead",
"head",
"thread",
"bread",
"breath"
]
},
{
"bin": "ou (short u)",
"tap": "ou",
"blank": "ou",
"words": [
"touch",
"trouble"
]
},
{
"bin": "y (short i)",
"tap": "y",
"blank": "y",
"words": [
"gym",
"myth"
]
}
],
"SENT": {
"dead": "The plant is ___. It got no rain.",
"ahead": "Go ___. I will catch up.",
"head": "Put a hat on your ___.",
"thread": "Zeidy can mend the coat with ___.",
"bread": "We eat ___ with jam.",
"breath": "Take a deep ___.",
"touch": "Do not ___ the hot pan.",
"trouble": "We had ___ with the lock.",
"gym": "We play ball in the ___.",
"myth": "That tale is a ___. It is not true."
},
"CLUE": {
"myth": "a made-up tale",
"ahead": "out in front",
"breath": "the air you take in",
"dead": "it does not live",
"trouble": "when something goes wrong"
},
"RHY": [
[
"fed",
[
"dead",
"bread"
],
[
"breath",
"touch"
]
],
[
"red",
[
"head",
"thread"
],
[
"gym",
"myth"
]
],
[
"much",
[
"touch",
"such"
],
[
"trouble",
"dead"
]
],
[
"him",
[
"gym",
"dim"
],
[
"myth",
"bread"
]
],
[
"said",
[
"ahead",
"bread"
],
[
"breath",
"touch"
]
]
],
"warm": [
[
"walk",
"We walk to shul."
],
[
"paw",
"The cat licks its paw."
]
],
"review": [
[
"small",
"The pup is small."
],
[
"chalk",
"Write on the board with chalk."
]
],
"heart": [
[
"whole",
"I ate the whole thing."
]
],
"sortSay": "Tap 🔊 to hear it. Which short sound?",
"sortHint": "Say the word slowly. Listen to the middle sound.",
"hook": {
"label": "Lunch",
"title": "Bread and gym.",
"pic": "/pics/ws-bg-kitchen.webp",
"alt": "A home kitchen table with apple slices, milk and a notebook",
"pair": [
{
"text": "Eat your <b>bread</b>."
},
{
"text": "Run in the <b>gym</b>."
}
],
"point": "<b>Bread</b> has ea for short e. <b>Gym</b> has y for short i."
},
"hookb": {
"kind": "pick",
"say": "Which word has ea for short e?",
"show": "<p class=\"spsent\">Short e with <b>ea</b>, as in bread.</p>",
"opts": [
"thread",
"touch"
],
"right": 0,
"n": "thread",
"why": "thr · <b>ea</b> · d.",
"pay": "Thread has ea!"
},
"teach": [
{
"label": "ea",
"title": "Watch me spell <em>bread</em>.",
"parts": [
"b",
"r",
"ea",
"d"
],
"notes": [
"Write <b>b</b>.",
"Write <b>r</b>.",
"Short e. In bread it is <b>ea</b>.",
"Write <b>d</b>."
],
"end": "In bread, ea says short e."
},
{
"label": "ou",
"title": "Now <em>touch</em>.",
"parts": [
"t",
"ou",
"ch"
],
"notes": [
"Write <b>t</b>.",
"Short u. In touch it is <b>ou</b>.",
"Write <b>ch</b>."
],
"end": "In touch, ou says short u."
},
{
"label": "y",
"title": "Now <em>gym</em>.",
"parts": [
"g",
"y",
"m"
],
"notes": [
"You hear j. Write <b>g</b>. A g before y can say j.",
"Short i. In gym it is <b>y</b>.",
"Write <b>m</b>."
],
"end": "In gym, y says short i."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"breath\"? Who's right?",
"show": "<p class=\"spsent\">Take a deep ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "breath"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "breth"
}
],
"c": "brath",
"right": 0,
"why": "Breath has <b>ea</b> for short e: br · ea · th.",
"pay": "Avi wrote ea!",
"hint": "It looks like bread."
},
"we3": {
"w": "dead",
"hint": "Short e with ea, like bread."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "Zeidy's watchmaker bench with tools and a lamp",
"text": "Zeidy let me help in his shop. He put his lamp by my hed. He went ahed to fix a watch. I had to hold my breth so I did not bump it! Then we had bred and jam. I got milk on the black cloth. Zeidy said, \"Do not tuch it. It will dry.\" Then I ran off to the gim.",
"fix": [
[
"hed",
"head"
],
[
"ahed",
"ahead"
],
[
"breth",
"breath"
],
[
"bred",
"bread"
],
[
"tuch",
"touch"
],
[
"gim",
"gym"
]
]
},
"oops": {
"say": "Dovid wrote mith. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "That tale is a <b>mith</b>.",
"opts": [
"Myth has y for short i.",
"He left out the h.",
"Myth needs an e at the end."
],
"right": 0,
"n": "y",
"why": "<b>Myth</b> has <b>y</b> for short i, like gym.",
"pay": "Myth has y!",
"w": "myth"
},
"done": {
"say": "I can spell short ea, ou and y!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "ea|ou|th|ch"
});
