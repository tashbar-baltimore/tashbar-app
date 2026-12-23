/* v2/app/g2-words/ws9.js: Grade 2 Word Study, Unit 9 (Digraphs).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 9: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences; the sandwich is cheese, to match the picture. Builds on: Unit 3: two-letter blends. Engine: ws-unit.js. */
WSU({
"id": "g2-ws9",
"skill": "I can spell words with ch, tch, sh, th, ph, ng and wh.",
"builds": "Unit 3: blends, two sounds side by side",
"scene": {"pic": "/pics/ws-u09-sandwich.webp", "alt": "Dovid chops a tomato while Abba lays cheese on bread", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 30, "y": 84, "w": 30}, "grows": {"pieces": ["/pics/ws2-g-bread.webp", "/pics/ws2-g-cheese.webp", "/pics/ws2-g-tomato.webp"], "size": 10, "n": 9, "at": [[72, 84, 0], [72, 82, 0], [72, 80, 0], [72, 78, 0], [72, 76, 0], [72, 74, 0], [72, 72, 0], [72, 70, 0], [72, 68, 0]]}},
"today": "Two letters, one sound: sh, ch, th.",
"reteach": {"way": "two letters, one sound, in one box", "teach": [{"label": "shape", "title": "Say <em>shape</em>. Three sounds, four boxes.", "parts": ["sh", "a", "p", "e"], "notes": ["sh: two letters, one sound.", "a says its name.", "p.", "e: no sound."], "end": "<b>shape</b>."}, {"label": "catch", "title": "Say <em>catch</em>.", "parts": ["c", "a", "tch"], "notes": ["c.", "a, like apple.", "ch after a short a: tch."], "end": "<b>catch</b>."}]},
"tryActs": ["hear", "gap:0", "sortBig", "gap:1", "sent", "fix:2"],
"groups": [
{
"blank": "tch|sh|ch",
"bin": "sh, ch, tch",
"tap": "sh, ch or tch",
"words": [
"chop",
"catch",
"shape",
"trash"
]
},
{
"blank": "th|wh",
"bin": "th, wh",
"tap": "th or wh",
"words": [
"that",
"thin",
"while"
]
},
{
"blank": "ph|ng",
"bin": "ph, ng",
"tap": "ph or ng",
"words": [
"phone",
"sting",
"bring"
]
}
],
"SENT": {
"shape": "A dime has a round ___.",
"phone": "Ring me on your ___.",
"trash": "Who will pick up the ___?",
"thin": "Is it thick or ___?",
"chop": "Abba will ___ the log with an ax.",
"bring": "Dovid will ___ cake to the class.",
"catch": "Did you ___ the dish that fell?",
"that": "Is ___ your hat?",
"while": "Ima likes to hum ___ she works.",
"sting": "Can a bee ___ you?"
},
"CLUE": {
"chop": "cut into pieces",
"catch": "grab it as it zips by",
"thin": "not thick",
"sting": "what a bee can do",
"phone": "you ring a pal on it"
},
"RHY": [
[
"top",
[
"chop",
"shop"
],
[
"catch",
"thin"
]
],
[
"match",
[
"catch",
"patch"
],
[
"chop",
"that"
]
],
[
"king",
[
"sting",
"bring"
],
[
"thin",
"shape"
]
],
[
"cash",
[
"trash",
"dash"
],
[
"catch",
"phone"
]
],
[
"grin",
[
"thin",
"chin"
],
[
"sting",
"that"
]
]
],
"warm": [
[
"ice",
"The pond froze into ice."
],
[
"cage",
"The bird is in its cage."
]
],
"review": [
[
"place",
"Avi won first place."
],
[
"badge",
"He has a badge."
]
],
"heart": [
[
"seven",
"I am seven."
],
[
"isn't",
"It isn't hot."
],
[
"early",
"We came early."
]
],
"sortSay": "Which two letters make the sound?",
"sortHint": "Say it slowly. Is it sh, th or ph?",
"hook": {
"label": "Lunch",
"title": "One sound from two.",
"pic": "/pics/ws-u09-sandwich.webp",
"alt": "Dovid and Abba make a cheese and tomato sandwich",
"pair": [
{"text": "I like <b>chips</b>.", "pic": "/pics/px-chips-bowl.webp", "alt": "Ridged potato chips in a white bowl, on a white background"},
{"text": "The <b>phone</b> rang.", "pic": "/pics/ws-w-phone.webp", "alt": "An old-style home telephone"}
],
"point": "In <b>chips</b>, c and h make one sound. In <b>phone</b>, p and h make the sound f."
},
"hookb": {
"kind": "pick",
"say": "Which word has a letter team?",
"show": "<p class=\"spsent\"><b>sh</b> in ship: two letters, one sound</p>",
"opts": [
"shape",
"stop"
],
"right": 0,
"n": "shape",
"why": "In <b>sh</b>, s and h make one sound: <b>sh</b>ape.",
"pay": "The sh is a team!"
},
"teach": [
{
"label": "sh, th",
"title": "Watch me spell <em>thin</em>.",
"we": {"w": "that", "hint": "th, like thin."},
"parts": [
"th",
"i",
"n"
],
"notes": [
"You hear th. Two letters, one sound. Write <b>th</b>.",
"Short i. Write <b>i</b>.",
"Write <b>n</b>."
],
"end": "th: two letters, one sound. <b>thin</b>."
},
{
"label": "tch",
"title": "A rule for <em>catch</em>.",
"parts": [
"c",
"a",
"tch"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Short a. Write <b>a</b>.",
"Short a, e, i, o or u, then ch at the end? Often <b>tch</b>."
],
"end": "After short a, e, i, o or u, ch is often tch: catch. (much, rich: ch.)",
"we": {"w": "match", "hint": "Like catch: tch at the end."}
},
{
"label": "ph, ng",
"title": "Now <em>phone</em>.",
"parts": [
"ph",
"o",
"n",
"e"
],
"notes": [
"You hear f. Here, <b>ph</b> says f.",
"Long o. Write <b>o</b>.",
"Write <b>n</b>.",
"Add a silent <b>e</b>. It makes o say its name."
],
"end": "ph says f: <b>phone</b>. ng: two letters, one sound: si<b>ng</b>.",
 "we": {"w": "bring", "hint": "ng: two letters, one sound. Like sing."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"catch\"? Who's right?",
"show": "<p class=\"spsent\">Did you ___ the dish?</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "catch"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "cach"
}
],
"c": "kach",
"right": 0,
"why": "After short a, ch at the end is <b>tch</b>. <b>catch</b>.",
"pay": "Chaim used the tch rule!",
"hint": "Short a, e, i, o or u, then ch: often tch."
},
"we3": {
"w": "bring",
"hint": "In ng, two letters make one sound."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "Lunch has steps. The bun must not be too htin. Abba can cut it in a fun schape! Then he can tchop a plum wile you wipe the desk. Bringe your plate to Abba. You will think thaat it is the best lunch!",
"fix": [
[
"htin",
"thin"
],
[
"schape",
"shape"
],
[
"tchop",
"chop"
],
[
"wile",
"while"
],
[
"Bringe",
"bring"
],
[
"thaat",
"that"
]
]
},
"oops": {
"say": "Avi spelled phone as fone. Why?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "Ring me on your <b>fone</b>.",
"opts": [
"In phone, ph says f.",
"He left out the e at the end.",
"Phone needs two n's."
],
"right": 0,
"n": "ph",
"why": "In <b>phone</b>, the f sound is spelled <b>ph</b>.",
"pay": "Phone has ph!",
"w": "phone"
},
"done": {
"say": "I can spell words like chop and phone!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
}
});
