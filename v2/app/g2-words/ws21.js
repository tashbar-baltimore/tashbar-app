/* v2/app/g2-words/ws21.js: Grade 2 Word Study, Unit 21 (ou, ow).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 21: her word list (sound mound cloud shout pound clown brown crown howl growl), review words (chair where) and heart words.
   Changes from the book: her heart word "myself" (my + self) follows the rules, so it is left out (MISTAKES 2). Builds on: Level 1: ou, ow, oi and oy.
   The rule is taught with "often" (crowd, noun, foul break it: MISTAKES 1).
   Engine: ws-unit.js. Code: WS.G2.U21. */
WSU({
"id": "g2-ws21",
"skill": "I can spell the sound in cow with ou and ow.",
"builds": "Level 1: ou, ow, oi and oy (out, cow)",
"scene": {"pic": "/pics/ws-u21-cloud.webp", "alt": "Dovid in a paper crown laughs on a grassy mound under one big cloud", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 22, "y": 55, "w": 34}, "grows": {"pieces": ["/pics/ws-w-cloud.webp"], "size": 10, "n": 8, "at": [[10, 8, 0], [30, 6, 0], [78, 8, 0], [92, 18, 0], [6, 22, 0], [60, 4, 0], [96, 6, 0], [22, 20, 0]]}},
"today": "Listen for the sound in cow. ou in cloud, ow in clown.",
"reteach": {"way": "where the sound is", "teach": [{"label": "cloud", "title": "Say <em>cloud</em>. Inside.", "parts": ["c", "l", "ou", "d"], "notes": ["c.", "l.", "ou inside.", "d."], "end": "<b>cloud</b>."}, {"label": "clown", "title": "Say <em>clown</em>. n at the end: ow.", "parts": ["c", "l", "ow", "n"], "notes": ["c.", "l.", "ow, then n at the end.", "n."], "end": "<b>clown</b>."}]},
"tryActs": ["gap:0", "gap:1", "sort", "sent", "fix:0", "clue"],
"groups": [
{
"bin": "ou",
"tap": "ou",
"blank": "ou",
"words": [
"sound",
"mound",
"cloud",
"shout",
"pound"
]
},
{
"bin": "ow",
"tap": "ow",
"blank": "ow",
"words": [
"clown",
"brown",
"crown",
"howl",
"growl"
]
}
],
"SENT": {
"sound": "I like the ___ of rain.",
"mound": "The mole dug a ___ of dirt.",
"cloud": "A dark ___ hid the sun.",
"shout": "Do not ___ in shul.",
"pound": "Abba will ___ the nail in.",
"clown": "On Purim, Eli was a ___ with a red nose.",
"brown": "The bear is big and ___.",
"crown": "The king has a gold ___.",
"howl": "At night, the wolf will lift its nose and ___.",
"growl": "Grr! The bear will ___ at the fox."
},
"CLUE": {
"mound": "a heap of dirt",
"shout": "to yell",
"pound": "to hit hard",
"howl": "a long, sad cry of a wolf",
"crown": "a gold ring a king wears"
},
"RHY": [
[
"round",
[
"sound",
"pound"
],
[
"brown",
"cloud"
]
],
[
"loud",
[
"cloud",
"proud"
],
[
"sound",
"crown"
]
],
[
"out",
[
"shout",
"spout"
],
[
"sound",
"howl"
]
],
[
"town",
[
"clown",
"crown"
],
[
"cloud",
"growl"
]
],
[
"owl",
[
"howl",
"growl"
],
[
"shout",
"clown"
]
]
],
"warm": [
[
"bear",
"A big brown bear ate the fish."
],
[
"pair",
"I got a new pair of socks."
]
],
"review": [
[
"chair",
"Sit on the chair."
],
[
"where",
"I do not know where my hat is."
]
],
"heart": [
[
"been",
"I have been sick."
],
[
"pushed",
"He pushed the cart."
]
],
"sortSay": "Tap 🔊 to hear it. Is it ou or ow?",
"sortHint": "n or l at the end? Often ow.",
"hook": {
"label": "A dark cloud",
"title": "Cloud, clown: one sound.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "A dark <b>cloud</b>."
},
{
"text": "A <b>clown</b> on Purim."
}
],
"point": "<b>Cloud</b> has ou. <b>Clown</b> has ow. Both say ow."
},
"hookb": {
"kind": "pick",
"say": "Which word has ow?",
"show": "<p class=\"spsent\">The sound in cow, spelled <b>ow</b>.</p>",
"opts": [
"growl",
"sound"
],
"right": 0,
"n": "growl",
"why": "gr · <b>ow</b> · l.",
"pay": "Growl has ow!"
},
"teach": [
{
"label": "ou",
"title": "Watch me spell <em>cloud</em>.",
"parts": [
"c",
"l",
"ou",
"d"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Write <b>l</b>.",
"You hear ow. In cloud it is <b>ou</b>.",
"Write <b>d</b>."
],
"end": "Before d, nd or t, write ou: cloud, sound, shout.",
"we": {"w": "sound", "hint": "Like cloud: ou before nd."}
},
{
"label": "ow",
"title": "Now <em>crown</em>.",
"parts": [
"c",
"r",
"ow",
"n"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Write <b>r</b>.",
"You hear ow. In crown it is <b>ow</b>.",
"Write <b>n</b>."
],
"end": "n or l at the end? Write ow: crown, howl."
},
{
"label": "ou",
"title": "Now <em>shout</em>.",
"parts": [
"sh",
"ou",
"t"
],
"notes": [
"Write <b>sh</b>.",
"You hear ow. In shout it is <b>ou</b>.",
"Write <b>t</b>."
],
"end": "In shout, ou says ow.",
"we": {"w": "pound", "hint": "Like sound: ou before nd."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"brown\"? Who's right?",
"show": "<p class=\"spsent\">The bear is big and ___.</p>",
"opts": [
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "brown"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "broun"
}
],
"c": "bron",
"right": 0,
"why": "n at the end? Often <b>ow</b>: br · ow · n.",
"pay": "Chaim wrote ow!",
"hint": "It ends with n. Think of crown."
},
"we3": {
"w": "pound",
"hint": "Before d or nd, it is often ou."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "We had a fun Purim. I was a cloun with a big red nose. Eli had a gold croun. Then a dark clowd came, and we ran in. We got a scare from a loud sownd. It was the wind! It let out a houl. Abba had to showt, \"Hush!\"",
"fix": [
[
"cloun",
"clown"
],
[
"croun",
"crown"
],
[
"clowd",
"cloud"
],
[
"sownd",
"sound"
],
[
"houl",
"howl"
],
[
"showt",
"shout"
]
]
},
"oops": {
"say": "Dovid wrote groul. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "The bear will <b>groul</b> if you poke it.",
"opts": [
"Growl has ow, like owl.",
"He left out the r.",
"Growl has two l's."
],
"right": 0,
"n": "ow",
"why": "<b>Growl</b> has <b>ow</b>, like owl.",
"pay": "Growl has ow!",
"w": "growl"
},
"done": {
"say": "I can spell ou and ow!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "ou|ow"
});
