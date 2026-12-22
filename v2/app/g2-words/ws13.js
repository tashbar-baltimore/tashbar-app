/* v2/app/g2-words/ws13.js: Grade 2 Word Study, Unit 13 (Long o teams).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 13: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names, Ima and Abba; "Grandpa" is Zeidy. Builds on: Unit 6: long o with a silent e. Engine: ws-unit.js. Code: WS.G2.U13. */
WSU({
"id": "g2-ws13",
"skill": "I can spell long o with o, oa, ow and oe.",
"builds": "Unit 6: long o with a silent e (home)",
"scene": {"pic": "/pics/ws-u13-float.webp", "alt": "Zaidy, waist-deep in a lake, helps Dovid float", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 22, "y": 78, "w": 36}, "grows": {"pieces": ["/pics/ws2-g-duck.webp"], "size": 6, "n": 10, "at": [[62, 33, 0], [70, 36, 0], [78, 32, 0], [86, 35, 0], [94, 31, 0], [68, 84, 0], [76, 88, 0], [84, 84, 0], [92, 88, 0], [96, 80, 0]]}},
"today": "Long o: oa inside, ow at the end.",
"reteach": {"way": "where the sound is", "teach": [{"label": "coat", "title": "Say <em>coat</em>. Long o inside.", "parts": ["c", "oa", "t"], "notes": ["c.", "oa: long o inside.", "t."], "end": "<b>coat</b>."}, {"label": "grow", "title": "Say <em>grow</em>. Long o at the end.", "parts": ["g", "r", "ow"], "notes": ["g.", "r.", "ow: long o at the end."], "end": "<b>grow</b>."}]},
"tryActs": ["gap:0", "sort", "gap:1", "clue", "fix:2", "sent"],
"groups": [
{
"blank": "oa",
"bin": "oa (as in boat)",
"tap": "oa",
"words": [
"float",
"coat",
"toast"
]
},
{
"blank": "ow",
"bin": "ow (as in snow)",
"tap": "ow",
"words": [
"grow",
"mow",
"show"
]
},
{
"blank": "oe|o",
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
"most": "Dovid has the ___ apples of all.",
"mow": "Kalman will ___ the grass so it is short.",
"toast": "Abba made eggs and ___.",
"toe": "I hit my big ___ on the step.",
"float": "The toy boat can ___ in the tub.",
"Joe": "My friend ___ swims well.",
"coat": "Put on a ___ if it is cold.",
"show": "Rex will ___ you the way.",
"grow": "We will ___ beans in class."
},
"CLUE": {
"coat": "you zip it up when it is cold",
"float": "to stay on top of a pond",
"toast": "hot, crisp slices with jam",
"grow": "to get big"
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
"cue": {
"toe": "on your foot"
},
"sortHint": "Look for oa, ow, or o and oe.",
"hook": {
"label": "Swim time",
"title": "Long o, many ways.",
"pic": "/pics/ws-u13-float.webp",
"alt": "Zeidy helps Dovid float in a lake",
"pair": [
{
"text": "Zeidy helps me <b>float</b>.",
"pic": "/pics/ws-u13-float.webp",
"alt": "Zeidy, waist-deep in a lake, helps Dovid float; both in modest swim shirts"
},
{
"text": "Look at the <b>snow</b>!",
"pic": "/pics/ws-w-snowstorm.webp",
"alt": "A house in a snowstorm"
}
],
"point": "<b>Float</b> has oa. <b>Snow</b> has ow. Both say long o."
},
"hookb": {
"kind": "pick",
"say": "Which word has long o spelled oa?",
"show": "<p class=\"spsent\">long o: <b>oa</b> as in boat</p>",
"opts": [
"coat",
"grow"
],
"c": "sho",
"right": 0,
"n": "coat",
"why": "Spell it c · <b>oa</b> · t. Long o spelled <b>oa</b>.",
"pay": "Coat has oa!"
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
"You hear k. Write <b>c</b>.",
"Long o in the middle? Often <b>oa</b>.",
"Write <b>t</b>."
],
"end": "The oa is often in the middle: coat.",
"we": {"w": "float", "hint": "Like coat: oa."}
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
"Write <b>g</b>.",
"Write <b>r</b>.",
"Long o at the end? Often <b>ow</b>."
],
"end": "The ow is often at the end: grow.",
"we": {"w": "show", "hint": "Like grow: ow."}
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
"Write <b>m</b>.",
"Here long o is just <b>o</b>.",
"Write <b>s</b>.",
"Write <b>t</b>."
],
"end": "In most, long o is just o. Told and cold too. Toe and Joe have oe.",
"we": {"w": "told", "hint": "Like most: just o."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"show\"? Who's right?",
"show": "<p class=\"spsent\">Rex will ___ you the way.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "show"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "shoa"
}
],
"right": 0,
"why": "Long o at the end is often <b>ow</b>. <b>show</b>.",
"pay": "Avi used ow at the end!",
"hint": "Say show. Which letters end it?",
"c": "sho"
},
"we3": {
"w": "toast",
"hint": "Long o in the middle: oa."
},
"par": {
"who": "Dovid",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "My Zeidy will help me swim. He can do moast things in a lake. First he got me to flote. He said, \"Lie back. Do not let one toa hit the sand.\" Zeidy toeld me how he swam in a lake as a boy. Next time he will sho me how to swim laps. My pal Jow will come too!",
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
"sho",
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
"wrote": "Put on a <b>cote</b> if it is cold.",
"opts": [
"Coat has oa.",
"He left out the t.",
"Coat needs two o's."
],
"right": 0,
"n": "oa",
"why": "Coat has long o spelled <b>oa</b>. <b>coat</b>.",
"pay": "Coat has oa!",
"w": "coat"
},
"done": {
"say": "I can spell long o words!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
},
"teams": "oa|ow|oe"
});
