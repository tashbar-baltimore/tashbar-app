/* v2/app/g2-words/ws23.js: Grade 2 Word Study, Unit 23 (moon and book).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 23 (variant vowels): her word list (room flu June new glue fruit crook could full push), review words (point coin) and heart words.
   Changes from the book: her heart word "strong" follows the rules and is left out (MISTAKES 2). Builds on: Unit 15: long u with ew and ue.
   The sort is by ear (the sound in moon or the sound in book), so no letters are hidden: oo and u are in both piles, and the letters do not give the pile away.
   "room" is said two ways (with the sound in moon or in book), so it is spelled (sentence, teach, the note) but kept out of every sort, tap and rhyme by ear (review WS-G2-C, MISTAKES 72).
   Engine: ws-unit.js. Code: WS.G2.U23. */
WSU({
"id": "g2-ws23",
"skill": "I can spell the sound in moon and the sound in book.",
"builds": "Unit 15: long u with ew and ue (few, cues)",
"scene": {"pic": "/pics/ws-u23-glue.webp", "alt": "Chaim glues paper fruit shapes onto a card at his desk", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 22, "y": 22, "w": 34}, "grows": {"pieces": ["/pics/ws-w-peach.webp", "/pics/ws-w-apple.webp", "/pics/ws-w-plum.webp", "/pics/ws-w-lemon.webp"], "size": 4, "n": 10, "at": [[50, 70, 0], [56, 74, 0], [62, 70, 0], [68, 74, 0], [74, 70, 0], [53, 78, 0], [59, 80, 0], [65, 78, 0], [71, 80, 0], [77, 76, 0]]}},
"today": "Two sounds: moon and book.",
"reteach": {"way": "two pictures, moon and book", "teach": [{"label": "glue", "title": "Say <em>moon</em>. Now <em>glue</em>.", "parts": ["g", "l", "ue"], "notes": ["g.", "l.", "ue: the sound in moon."], "end": "<b>glue</b>."}, {"label": "push", "title": "Say <em>book</em>. Now <em>push</em>.", "parts": ["p", "u", "sh"], "notes": ["p.", "u: the sound in book.", "sh."], "end": "<b>push</b>."}]},
"tryActs": ["sort", "sortBig", "hear", "sent", "clue", "sort"],
"groups": [
{
"bin": "the sound in moon",
"tap": "the sound in moon",
"words": [
"flu",
"June",
"new",
"glue",
"fruit"
],
"tapSay": "Tap the words with the sound in moon."
},
{
"bin": "the sound in book",
"tap": "the sound in book",
"words": [
"crook",
"could",
"full",
"push"
],
"tapSay": "Tap the words with the sound in book."
}
],
"SENT": {
"room": "Clean your ___.",
"flu": "Eli is sick with the ___.",
"June": "School ends in ___.",
"new": "I got a ___ hat.",
"glue": "Use ___ to stick it.",
"fruit": "A plum is a ___.",
"crook": "The ___ ran off with the cash.",
"could": "I ___ not see in the dark.",
"full": "The cup is ___.",
"push": "Help me ___ the cart."
},
"CLUE": {
"crook": "a man who robs",
"flu": "a bad cold",
"fruit": "a plum or a peach",
"glue": "it makes things stick",
"full": "no room left"
},
"RHY": [
[
"zoo",
[
"flu",
"glue"
],
[
"full",
"push"
]
],
[
"tune",
[
"June",
"moon"
],
[
"room",
"could"
]
],
[
"book",
[
"crook",
"look"
],
[
"fruit",
"flu"
]
],
[
"would",
[
"could",
"should"
],
[
"full",
"glue"
]
],
[
"pull",
[
"full"
],
[
"push",
"flu",
"room"
]
]
],
"warm": [
[
"toy",
"Dovid got a new toy truck."
],
[
"oil",
"Fry the eggs in oil."
]
],
"review": [
[
"point",
"Do not point at people."
],
[
"coin",
"I found a coin on the rug."
]
],
"heart": [
[
"along",
"Come along with me."
],
[
"ever",
"Have you ever been on a ship?"
]
],
"sortSay": "Read it. Sort by the sound: moon or book?",
"sortHint": "Say moon. Say book. Which sound is it?",
"hook": {
"label": "My room",
"title": "Moon, book: two sounds.",
"pic": "/pics/ws-bg-desk.webp",
"alt": "A wooden desk with an open notebook, a pencil and a lamp",
"pair": [
{
"text": "Clean your <b>room</b>."
},
{
"text": "The <b>crook</b> ran off."
}
],
"point": "<b>Room</b> and <b>crook</b> both have oo. But oo says two sounds: the sound in moon and the sound in book."
},
"hookb": {
"kind": "pick",
"say": "Which word has the sound in moon?",
"show": "<p class=\"spsent\">The sound in moon.</p>",
"opts": [
"glue",
"full"
],
"right": 0,
"n": "glue",
"why": "Glue has the sound in moon.",
"pay": "Glue says it!"
},
"teach": [
{
"label": "oo",
"title": "Watch me spell <em>room</em>.",
"parts": [
"r",
"oo",
"m"
],
"notes": [
"Write <b>r</b>.",
"The sound in moon. In room it is <b>oo</b>.",
"Write <b>m</b>."
],
"end": "Room has oo.",
"we": { "w": "flu", "hint": "The sound in moon, at the end. In flu it is just u." }
},
{
"label": "ue",
"title": "Now <em>glue</em>.",
"parts": [
"g",
"l",
"ue"
],
"notes": [
"Write <b>g</b>.",
"Write <b>l</b>.",
"The sound in moon, at the end. In glue it is <b>ue</b>."
],
"end": "Glue ends with ue.",
"we": { "w": "fruit", "hint": "The sound in moon. In fruit it is ui." }
},
{
"label": "ould",
"title": "Now <em>could</em>.",
"parts": [
"c",
"ould"
],
"notes": [
"You hear k. Write <b>c</b>.",
"The sound in book, then d. In could it is <b>ould</b>. The l is silent."
],
"end": "Could has ould. The l is silent.",
"we": { "w": "push", "hint": "The sound in book. In push it is just u." }
}
],
"who": {
"kind": "who",
"say": "How do you spell \"fruit\"? Who's right?",
"show": "<p class=\"spsent\">A plum is a ___.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "froot"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "fruit"
}
],
"c": "frute",
"right": 1,
"why": "Fruit has <b>ui</b>: fr · ui · t.",
"pay": "Dovid wrote ui!",
"hint": "It has u and i."
},
"we3": {
"w": "new",
"hint": "It ends with ew."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws-bg-desk.webp",
"alt": "A wooden desk with an open notebook, a pencil and a lamp",
"text": "I was sick with the floo, so I sat in my rume. Abba gave me a cup ful of fruit. I made a card with glew and red dots. Then I cud not stop! I made a noo card for Zeidy. By the end of the week, I will be well.",
"fix": [
[
"floo",
"flu"
],
[
"rume",
"room"
],
[
"ful",
"full"
],
[
"glew",
"glue"
],
[
"cud",
"could"
],
[
"noo",
"new"
]
]
},
"oops": {
"say": "Dovid wrote poosh. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Help me <b>poosh</b> the cart.",
"opts": [
"Push has the sound in book, with just u.",
"He left out the h.",
"Push needs an e at the end."
],
"right": 0,
"n": "u",
"why": "<b>Push</b> has just <b>u</b>, like full.",
"pay": "Push has u!",
"w": "push"
},
"done": {
"say": "I can spell moon and book sounds!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "ould|oo|ew|ue|ui"
});
