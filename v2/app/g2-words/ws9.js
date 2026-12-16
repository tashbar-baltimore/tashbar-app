/* v2/app/g2-words/ws9.js: Grade 2 Word Study, Unit 9 (Digraphs).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 9: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names; Ima/Abba in sentences; the sandwich is cheese, to match the picture. Builds on: Unit 3: two-letter blends. Engine: ws-unit.js. */
WSU({
"id": "g2-ws9",
"skill": "I can spell words with ch, tch, sh, th, ph, ng and wh.",
"builds": "Unit 3: two letters side by side (blends)",
"groups": [
{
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
"bin": "th, wh",
"tap": "th or wh",
"words": [
"that",
"thin",
"while"
]
},
{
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
"shape": "Sam can draw a round ___.",
"phone": "Will you call me on your ___?",
"trash": "Who will pick up the ___?",
"thin": "Is paper thick or ___?",
"chop": "Abba uses a knife to ___ fruit.",
"bring": "Dovid will ___ cake to the party.",
"catch": "Did you ___ the dish that fell?",
"that": "Is ___ a good book to read?",
"while": "Ima likes to hum ___ she works.",
"sting": "Do wasps ___?"
},
"CLUE": {
"chop": "cut into pieces",
"catch": "grab something in the air",
"thin": "not thick",
"sting": "what a bee can do",
"phone": "you call on it"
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
"School is a busy place."
],
[
"badge",
"He wore a badge."
]
],
"heart": [
[
"seven",
"I am seven."
],
[
"isn't",
"It isn't cold."
],
[
"early",
"We came early."
]
],
"sortSay": "Sort by the letter team.",
"sortHint": "Two letters, one sound. Find the team.",
"hook": {
"label": "The sandwich",
"title": "Let's make a <em>sandwich</em>!",
"pic": "/pics/ws-u09-sandwich.webp",
"alt": "Dovid and Abba make a cheese and tomato sandwich",
"lines": [
"First, <b>chop</b> the tomato.",
"Then <b>bring</b> it to the table.",
"<b>ch</b>, <b>ng</b>: two letters, one sound."
]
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
"why": "<b>sh</b>: s and h make one sound. <b>sh</b>ape.",
"pay": "sh is a team!"
},
"teach": [
{
"label": "sh, th",
"title": "Watch me spell <em>thin</em>.",
"parts": [
"th",
"i",
"n"
],
"notes": [
"/th/. Two letters, one sound. Write <b>th</b>.",
"Short i. Write <b>i</b>.",
"/n/. Write <b>n</b>."
],
"end": "th is a team: thin."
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
"/k/. Write <b>c</b>.",
"Short a. Write <b>a</b>.",
"Short vowel, then /ch/ at the end? Write <b>tch</b>."
],
"end": "Short vowel, then /ch/: tch. catch."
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
"/f/. Here, <b>ph</b> says /f/.",
"Long o. Write <b>o</b>.",
"/n/. Write <b>n</b>.",
"Add a silent <b>e</b>. It makes o say its name."
],
"end": "ph says /f/: phone."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"catch\"? Who's right?",
"show": "<p class=\"spsent\">Did you ___ the dish?</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "cach"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "catch"
}
],
"right": 1,
"why": "Short a, then /ch/ at the end: write <b>tch</b>. <b>catch</b>.",
"pay": "Avi used the tch rule!",
"hint": "Short vowel, then /ch/ at the end."
},
"we3": {
"w": "bring",
"hint": "ng: two letters, one sound."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "A sandwich has steps. The bread should not be too htin. Abba can cut it into a fun schape! Then he can tchop some tomatoes wile you clean up. Bringe your plate to the table. You will think thaat it is the best food to eat!",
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
"wrote": "Call me on your <b>fone</b>.",
"opts": [
"In phone, /f/ is spelled ph.",
"He forgot the silent e.",
"Phone needs two n's."
],
"right": 0,
"n": "ph",
"why": "In <b>phone</b>, the /f/ sound is spelled <b>ph</b>.",
"pay": "phone has ph!",
"w": "phone"
},
"done": {
"say": "I can spell letter teams!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "ask someone to read you the 10 words. Spell each one."
}
});
