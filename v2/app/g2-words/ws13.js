/* v2/app/g2-words/ws13.js: Grade 2 Word Study, Unit 13 (Long o teams).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 13: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names, Ima and Abba; "Grandpa" is Zaidy. Builds on: Unit 6: long o with a silent e. Engine: ws-unit.js. Code: WS.G2.U13. */
WSU({
"id": "g2-ws13",
"skill": "I can spell long o with o, oa, ow and oe.",
"builds": "Unit 6: long o with a silent e (home)",
"groups": [
{
"bin": "oa (as in boat)",
"tap": "oa",
"words": [
"float",
"coat",
"toast"
]
},
{
"bin": "ow (as in snow)",
"tap": "ow",
"words": [
"grow",
"mow",
"show"
]
},
{
"bin": "o or oe",
"tap": "o or oe",
"words": [
"told",
"most",
"Joe",
"toe"
]
}
],
"SENT": {
"told": "I ___ my friend to wait for me.",
"most": "Do ___ dogs bark?",
"mow": "Kalman will ___ the grass today.",
"toast": "Abba made eggs and ___.",
"toe": "I have a big ___ on each foot.",
"float": "The toy boat can ___ on the water.",
"Joe": "My friend ___ swims well.",
"coat": "Wear a ___ if it is cold.",
"show": "Rex will ___ you where the room is.",
"grow": "We will ___ beans in class."
},
"CLUE": {
"coat": "you wear it when it is cold",
"float": "to stay on top of the water",
"toast": "bread made brown and crisp",
"grow": "to get bigger"
},
"RHY": [
[
"boat",
[
"float",
"coat"
],
[
"toast",
"grow"
]
],
[
"snow",
[
"grow",
"show"
],
[
"told",
"coat"
]
],
[
"go",
[
"mow",
"toe"
],
[
"coat",
"most"
]
],
[
"cold",
[
"told",
"gold"
],
[
"toast",
"float"
]
],
[
"post",
[
"most",
"toast"
],
[
"show",
"coat"
]
]
],
"warm": [
[
"high",
"The bird is high."
],
[
"wild",
"A lion is wild."
]
],
"review": [
[
"light",
"Turn on the light."
],
[
"mind",
"You use your mind to think."
]
],
"heart": [
[
"only",
"I have only one."
],
[
"our",
"This is our class."
],
[
"who",
"Who is it?"
]
],
"sortSay": "Sort by how long o is spelled.",
"sortHint": "Look for oa, ow, or o and oe.",
"hook": {
"label": "Learning to swim",
"title": "Zaidy taught me to <em>float</em>!",
"pic": "/pics/ws-u13-float.webp",
"alt": "Zaidy helps Dovid float in a lake",
"lines": [
"Zaidy <b>told</b> me to lie back.",
"Soon I could <b>float</b>!",
"<b>told</b>, <b>float</b>, <b>show</b>: long o, three ways."
]
},
"hookb": {
"kind": "pick",
"say": "Which word has long o spelled oa?",
"show": "<p class=\"spsent\">long o: <b>oa</b> as in boat</p>",
"opts": [
"coat",
"grow"
],
"right": 0,
"n": "coat",
"why": "c · <b>oa</b> · t. Long o spelled <b>oa</b>.",
"pay": "coat has oa!"
},
"teach": [
{
"label": "oa",
"title": "Watch me spell <em>coat</em>.",
"parts": [
"c",
"oa",
"t"
],
"notes": [
"/k/. Write <b>c</b>.",
"Long o in the middle? Often <b>oa</b>.",
"/t/. Write <b>t</b>."
],
"end": "oa in the middle: coat."
},
{
"label": "ow",
"title": "Now <em>grow</em>.",
"parts": [
"g",
"r",
"ow"
],
"notes": [
"/g/. Write <b>g</b>.",
"/r/. Write <b>r</b>.",
"Long o at the end? Often <b>ow</b>."
],
"end": "ow at the end: grow."
},
{
"label": "o alone",
"title": "Now <em>most</em>.",
"parts": [
"m",
"o",
"s",
"t"
],
"notes": [
"/m/. Write <b>m</b>.",
"Here long o is just <b>o</b>. Learn <b>most</b> by heart.",
"/s/. Write <b>s</b>.",
"/t/. Write <b>t</b>."
],
"end": "o before ld says long o: told, cold. And most: learn it."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"show\"? Who's right?",
"show": "<p class=\"spsent\">Rex will ___ you the room.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "shoa"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "show"
}
],
"right": 1,
"why": "Long o at the end: <b>ow</b>. <b>show</b>.",
"pay": "Avi used ow at the end!",
"hint": "Long o at the end of a word."
},
"we3": {
"w": "toast",
"hint": "Long o in the middle: oa."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "My Zaidy is teaching me to swim. He knows moast things about swimming. First he helped me flote. He said, \"Lie back. Don't let one toa touch the floor.\" Zaidy toeld me how he swam in a lake as a boy. Next time he will shoew me how to swim laps. My friend Jow will come too!",
"fix": [
[
"moast",
"most"
],
[
"flote",
"float"
],
[
"toa",
"toe"
],
[
"toeld",
"told"
],
[
"shoew",
"show"
],
[
"Jow",
"Joe"
]
]
},
"oops": {
"say": "Dovid wrote cote. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Wear a <b>cote</b> if it is cold.",
"opts": [
"Coat is spelled with oa.",
"He forgot the t.",
"Coat needs two o's."
],
"right": 0,
"n": "oa",
"why": "Coat has long o spelled <b>oa</b>. <b>coat</b>.",
"pay": "coat has oa!",
"w": "coat"
},
"done": {
"say": "I can spell long o teams!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "ask someone to read you the 10 words. Spell each one."
},
"teams": "oa|ow|oe"
});
