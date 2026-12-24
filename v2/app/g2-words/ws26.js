/* v2/app/g2-words/ws26.js: Grade 2 Word Study, Unit 26 (Closed and open parts).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 26: her word list (pencil magnet publish supper letter lady gravy solo open odor), review words and heart words (door front someone).
   Changes: her review word "lead" was replaced by "head" in Unit 25 (two readings), so the review words are head and touch.
   Builds on: Unit 25 and every one-beat unit before it. New rule: a part that ends with a consonant is closed, so its vowel is short (mag · net); a part that ends with its vowel is open, so the vowel says its name (la · dy).
   The sort is by ear: each card hides the letters between the first two vowels (pe?il, la?y), so the double or single letter does not give it away; he hears whether the first vowel is short or long.
   Engine: ws-unit.js. Code: WS.G2.U26. */
WSU({
"id": "g2-ws26",
"skill": "I can spell words like magnet and lady.",
"builds": "Unit 25: short ea, ou and y (one-beat words)",
"scene": {"pic": "/pics/ws-u26-magnet.webp", "alt": "Avi holds a red horseshoe magnet that pulls paper clips", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 22, "y": 50, "w": 34}, "grows": {"pieces": ["/pics/ws2-g-paperclip.webp"], "size": 3, "n": 10, "path": [[58, 82], [78, 93], 6]}},
"today": "Long words come in parts.",
"reteach": {"way": "clap the parts, then spell each part", "teach": [{"label": "magnet", "title": "Clap <em>mag-net</em>.", "parts": ["mag", "net"], "notes": ["mag: a short a.", "net: a short e."], "end": "<b>magnet</b>."}, {"label": "open", "title": "Clap <em>o-pen</em>.", "parts": ["o", "pen"], "notes": ["o: the o says its name.", "pen."], "end": "<b>open</b>."}]},
"say": {
"pencil": "pen · cil",
"magnet": "mag · net",
"publish": "pub · lish",
"supper": "sup · per",
"letter": "let · ter",
"lady": "la · dy",
"gravy": "gra · vy",
"solo": "so · lo",
"open": "o · pen",
"odor": "o · dor"
},
"tryActs": ["parts", "sort", "parts", "sent", "gap:0", "clue"],
"groups": [
{
"bin": "short, like mag",
"tap": "short",
"tapSay": "Tap the words that start short, like magnet.",
"blank": "(?<=^[^aeiou]*[aeiou])[^aeiouy]+(?=[aeiouy])",
"words": [
"pencil",
"magnet",
"publish",
"supper",
"letter"
]
},
{
"bin": "says its name, like la",
"tap": "says its name",
"tapSay": "Tap the words that start like lady.",
"blank": "(?<=^[^aeiou]*[aeiou])[^aeiouy]+(?=[aeiouy])",
"words": [
"lady",
"gravy",
"solo",
"open",
"odor"
]
}
],
"SENT": {
"pencil": "Write it with a ___.",
"magnet": "The ___ sticks to the fridge.",
"publish": "They will ___ his book.",
"supper": "We eat ___ at six.",
"letter": "I got a ___ from Zeidy.",
"lady": "A ___ sat on the bench.",
"gravy": "Put ___ on the meat.",
"solo": "He sang a ___.",
"open": "Please ___ the door.",
"odor": "The fish has a bad ___."
},
"CLUE": {
"publish": "to print a book for all",
"solo": "a song for one singer",
"odor": "a smell",
"gravy": "a hot sauce for meat",
"magnet": "it sticks to a fridge"
},
"RHY": [
[
"navy",
[
"gravy",
"wavy"
],
[
"supper",
"pencil"
]
],
[
"better",
[
"letter",
"wetter"
],
[
"lady",
"solo"
]
],
[
"token",
[
"broken",
"spoken"
],
[
"odor",
"magnet"
]
]
],
"warm": [
[
"thread",
"Zeidy can mend it with thread."
],
[
"breath",
"Take a deep breath."
]
],
"review": [
[
"head",
"Put a hat on your head."
],
[
"touch",
"Do not touch the hot pan."
]
],
"heart": [
[
"door",
"Shut the door."
],
[
"front",
"Sit in the front."
],
[
"someone",
"Someone is at the door."
]
],
"sortSay": "Tap 🔊 to hear it. Is the first part short?",
"sortHint": "Say the first part. Short, or does it say its name?",
"hook": {
"label": "Supper",
"title": "Supper and gravy.",
"pic": "/pics/ws-bg-kitchen.webp",
"alt": "A home kitchen table with apple slices, milk and a notebook",
"pair": [
{
"text": "Eat your <b>supper</b>."
},
{
"text": "Pass the <b>gravy</b>."
}
],
"point": "<b>Sup</b> ends with p: short u. <b>Gra</b> ends with a: a says its name."
},
"hookb": {
"kind": "pick",
"say": "Which word starts short, like magnet?",
"show": "<p class=\"spsent\">A short part: <b>mag</b> · net.</p>",
"opts": [
"magnet",
"solo"
],
"right": 0,
"n": "magnet",
"why": "<b>mag</b> · net: it ends with g, so a is short.",
"pay": "Magnet starts short!"
},
"teach": [
{
"label": "short",
"title": "Watch me spell <em>magnet</em>.",
"parts": [
"mag",
"net"
],
"notes": [
"You hear mag. It ends with g. Short a.",
"You hear net. Short e. Write <b>net</b>."
],
"end": "mag ends with g, so a is short."
},
{
"label": "says its name",
"title": "Now <em>lady</em>.",
"parts": [
"la",
"dy"
],
"notes": [
"You hear la. It ends with a. A says its name.",
"You hear dy. Here y says long e."
],
"end": "la ends with a, so a says its name."
},
{
"label": "two",
"title": "Now <em>supper</em>.",
"parts": [
"sup",
"per"
],
"notes": [
"You hear sup. It ends with p. Short u.",
"Write <b>per</b>."
],
"end": "Short u: close it with p. So p comes twice: sup · per."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"letter\"? Who's right?",
"show": "<p class=\"spsent\">I got a ___ from Zeidy.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "letter"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "leter"
}
],
"c": "lettr",
"right": 0,
"why": "Short e: close it with t. let · ter.",
"pay": "Dovid wrote tt!",
"hint": "Is the first e short?"
},
"we3": {
"w": "magnet",
"hint": "Two parts: mag · net."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws-bg-kitchen.webp",
"alt": "A home kitchen table with apple slices, milk and a notebook",
"text": "We had suppr at Zeidy's. I sat by the opin door. Zeidy put gravvy on my plate. Then a laddy came in with a leter. It was for me! I got a pensil to write back.",
"fix": [
[
"suppr",
"supper"
],
[
"opin",
"open"
],
[
"gravvy",
"gravy"
],
[
"laddy",
"lady"
],
[
"leter",
"letter"
],
[
"pensil",
"pencil"
]
]
},
"oops": {
"say": "Dovid wrote solow. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "He sang a <b>solow</b>.",
"opts": [
"In solo, each o says its name.",
"He left out the l.",
"Solo needs two l's."
],
"right": 0,
"n": "o",
"why": "<b>So</b> · <b>lo</b>: each part ends with o. Each o says its name.",
"pay": "Solo ends in o!",
"w": "solo"
},
"done": {
"say": "I can spell words like magnet and lady!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "sh|er|or"
});
