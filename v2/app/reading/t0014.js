/* v2/app/reading/t0014.js: Reading Grade 7, Review Room T-0014 (version 7) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0014.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0014.L07', game: { game: 'word-tower', skill: 'RDG.RR0014.L07' } }, {
 "id": "rd-t0014",
 "rr": "T-0014",
 "version": 7,
 "skill": "I can track how a theme grows through a whole story, from the start, through the test, to the end, and prove each step.",
 "builds": [
  "Strand 2 'The lesson of the story', Grade 6: T-0013 READ.LIT.L07.01 Plot and Theme"
 ],
 "grade": "7",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/t2c-street-clock-on-bracket.webp",
   "alt": "A round clock on an iron arm hangs from an old building.",
   "title": "The Clock That Stopped at 4:17",
   "say": "For eleven years the clock over Zeidy's shop has said 4:17. On April 1 it comes down. A story's lesson shows a little at the start, gets tested, then is clear at the end. Follow it.",
   "button": "Open the story"
  },
  {
   "type": "tip",
   "say": "How to track a theme",
   "rows": [
    {
     "slot": "when",
     "say": "The start: what does the main character, or the person teaching him, care about?"
    },
    {
     "slot": "what",
     "say": "The test: what tempts him to give that up? What happens when he slips?"
    },
    {
     "slot": "glass",
     "say": "The end: how has he changed? The change points to the theme, a full sentence about life."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/seedling-from-seed-glass.webp",
   "alt": "A small plant growing from a seed in a glass jar."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 6",
   "pic": "/pics/t2c-chess-king-knocked-over.webp",
   "alt": "A chess king lies knocked over on a wooden board.",
   "picAfter": true,
   "text": "Moshe wanted to win the chess contest all by himself. He would not let his brother Dovid practice with him. In the last game, he fell into a trap that Dovid always spots. That night, Moshe asked Dovid to go over the game with him.",
   "ask": {
    "q": "What theme do the events of this story build?",
    "choices": [
     "Working with others can make you stronger",
     "Chess is a hard game, and anyone can lose one",
     "Dovid is better at chess, so he should have played in the contest"
    ],
    "answer": "Working with others can make you stronger",
    "proof": [
     "That night, Moshe asked Dovid to go over the game with him."
    ],
    "pickHint": "A theme is a lesson for anyone. Which choice fits how Moshe changes at the end?",
    "hint": "Compare what Moshe wanted at the start with what he does at the end.",
    "showWhy": "Moshe wanted to do it alone, lost, and then asked his brother for help. Losing one game is an event, not a lesson.",
    "kind": "review: plot events build a theme (Grade 6)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/t2c-wall-of-round-clocks.webp",
   "alt": "A wall covered with many round clocks.",
   "text": "Yehoshua Adler, whom everyone called Shuey, came to the shop every afternoon after yeshiva. He was thirteen, and he liked the shop better than anywhere except the beis medrash. It ticked. Fifty clocks on the walls, all ticking a little differently, like a room full of people learning out loud.\n\nThat Monday a boy of about six came in with his father, holding out a stopped plastic watch with a cartoon on it.\n\nZeidy bent over it with his loupe in his eye. He worked on that watch for forty minutes. He cleaned it, oiled it, and fixed a tiny bent pin. Then he charged two dollars.\n\n\"Zeidy, that watch costs eight dollars new,\" Shuey said after they left.\n\n\"To you it costs eight dollars,\" Zeidy said. \"To him it is his watch.\"",
   "say": "Watch me look at the start. I look for what Zeidy does, not just what he says.",
   "demo": [
    {
     "say": "Zeidy spends forty minutes on a child's plastic watch.",
     "mark": "He worked on that watch for forty minutes."
    },
    {
     "say": "Then he charges two dollars. He did not do it for the money.",
     "mark": "Then he charged two dollars."
    },
    {
     "say": "His reason: the watch matters to the boy. At the start, Zeidy does a job right and with care, not fast and not for the money. That is where the lesson starts.",
     "mark": "To him it is his watch."
    }
   ],
   "fill": {
    "slot": "when",
    "with": "Zeidy: do it right, with care"
   }
  },
  {
   "type": "page",
   "pic": "/pics/round-wall-clock-white.webp",
   "alt": "A round clock with a white face and black hands.",
   "text": "Then Zeidy handed him an envelope. It was from Raymond Tavares, the man who had bought the building. The lease would end on March 31. On the morning of April 1, a crew would come to take down the old clock.\n\nShuey looked up through the window at the frozen hands. \"Zeidy, why did the big clock stop?\"\n\nZeidy took the loupe out of his eye. \"It did not stop by itself,\" he said. \"I stopped it.\"\n\nThat was all he would say. When Shuey asked again, Zeidy said, \"Not yet,\" and his voice made it clear that the conversation was finished.\n\nBut Shuey noticed something he had never noticed before. Every time the clock came up, Zeidy's eyes went to the bottom drawer of his workbench. It was the only drawer in the shop that had a lock.",
   "ask": {
    "q": "What does the writer leave you wondering about?",
    "choices": [
     "Why Zeidy stopped the clock, and what he keeps hidden",
     "Who bought the building and sent Zeidy the envelope",
     "When the lease ends and the crew will come for the old clock"
    ],
    "answer": "Why Zeidy stopped the clock, and what he keeps hidden",
    "proof": [
     "It was the only drawer in the shop that had a lock.",
     "\"I stopped it.\"",
     "That was all he would say.",
     "When Shuey asked again, Zeidy said, \"Not yet,\" and his voice made it clear that the conversation was finished.",
     "Every time the clock came up, Zeidy's eyes went to the bottom drawer of his workbench."
    ],
    "hint": "Which question does the page leave open on purpose?",
    "pickHint": "Which choice is still a mystery at the end of this page?",
    "twin": {
     "text": "Mendy's uncle kept a small wooden box on the top shelf of the shed. Every year he took down the sukkah boards and the lights, but never the box. When Mendy reached for it, his uncle said, \"Not that one. Not yet.\"",
     "q": "What does the writer leave you wondering about?",
     "choices": [
      "What is in the box, and why it must wait",
      "Where the sukkah boards and lights are kept",
      "Who takes the sukkah things down each year"
     ],
     "answer": "What is in the box, and why it must wait",
     "proof": [
      "Every year he took down the sukkah boards and the lights, but never the box.",
      "When Mendy reached for it, his uncle said, \"Not that one. Not yet.\""
     ],
     "hint": "Which question does this page leave open on purpose?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-brass-clockwork-inside.webp",
   "alt": "Brass wheels and rods inside an old clock.",
   "text": "Mr. Tavares came to the shop with a worker from his crew, Kenny. While Mr. Tavares and Zeidy talked, Kenny wandered over to Shuey and looked up at the clock through the window. \"You know what I'd do?\" he said quietly. He reached into his truck by the curb and came back with a small cardboard box. Inside was a black plastic motor, the kind that runs on a battery. \"Pull out the old guts, stick this behind the face, and those hands will move in ten minutes. Keeps perfect time. If the clock works, maybe the boss lets it stay up as decoration.\" He winked. \"The old man never has to know.\"\n\nShuey stared at the box. Eleven years of stopped hands, fixed in ten minutes. Zeidy could keep his clock. Maybe Mr. Tavares would even feel generous about the shop.\n\n\"Keep it,\" Kenny said. \"No charge.\"\n\nWhen Shuey walked home that evening, the box was in his backpack.",
   "ask": {
    "q": "Now comes the test. What tempts Shuey?",
    "choices": [
     "A fast fix, done behind Zeidy's back",
     "Leaving the clock stopped so Zeidy never has to know",
     "Giving the box back to Kenny right away"
    ],
    "answer": "A fast fix, done behind Zeidy's back",
    "proof": [
     [
      "fixed in ten minutes.",
      "\"Pull out the old guts, stick this behind the face, and those hands will move in ten minutes."
     ],
     "The old man never has to know."
    ],
    "hint": "What does Kenny offer, how long would it take, and who would not find out?",
    "pickHint": "Kenny's box would make the hands move. Would it fix the old clock?",
    "slot": "what",
    "fill": "a ten-minute shortcut",
    "proofAll": true,
    "partNote": "That shows how fast it is. Now find the part about hiding it from Zeidy.",
    "twin": {
     "text": "Dov's model bridge had to hold ten books by Friday. His cousin said, \"Just glue a steel ruler under it. It will hold anything, and your teacher will never see it.\" Dov looked at the ruler for a long time.",
     "q": "What tempts Dov?",
     "choices": [
      "A hidden trick in place of real building",
      "Making a bridge that holds ten books by Friday",
      "Asking his cousin to build the whole bridge for him"
     ],
     "answer": "A hidden trick in place of real building",
     "proof": [
      "It will hold anything, and your teacher will never see it."
     ],
     "hint": "What does the cousin offer, and who would not find out?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-w13-tide-today.webp",
   "alt": "A grandfather holds up a shiny brass gear for a boy to see.",
   "text": "Zeidy unlocked the bottom drawer of his workbench. Inside, wrapped in a soft gray cloth, was a brass wheel about the size of a saucer. Its edge was cut into teeth, sharp and even, like a crown. Shuey counted them. Fifty-seven. Then he saw the gap where three teeth were still missing.\n\nUnder the wheel lay an old notebook. Each line had a date and a few words in Zeidy's careful handwriting. \"Tooth 12. Motzei Shabbos.\" \"Tooth 13. Motzei Shabbos.\" The dates went back years.\n\n\"The escapement wheel,\" Zeidy said. \"The heart of the clock. One tooth broke, so I am making a new wheel by hand. One tooth a week. You cannot rush brass.\"\n\n\"But you stopped at fifty-seven,\" Shuey said.\n\nZeidy held out his hands. They were trembling, just slightly. Shuey had seen it before and pretended he hadn't. \"The last teeth are the finest,\" Zeidy said. \"These hands are not steady enough anymore.\"",
   "ask": {
    "q": "What do the wheel and the notebook show about Zeidy?",
    "choices": [
     "He has worked on the real part, slowly, for years",
     "He stopped at fifty-seven teeth because he gave up on the clock",
     "His hands shake, so he never cut any of the teeth himself"
    ],
    "answer": "He has worked on the real part, slowly, for years",
    "proof": [
     "The dates went back years.",
     [
      "You cannot rush brass.",
      "One tooth a week."
     ]
    ],
    "hint": "Look at the dates in the notebook, and at Zeidy's rule. How long has he worked, and how fast?",
    "pickHint": "Count how often Zeidy cuts a tooth.",
    "proofAll": true,
    "partNote": "That shows how long. Now find Zeidy's rule about brass.",
    "twin": {
     "text": "Reb Shlomo is writing a sefer Torah for the shul. His notebook has one line for each morning, going back four years. He never writes a second line on the same day.",
     "q": "What do the notebook and his mornings show about Reb Shlomo?",
     "choices": [
      "He works slowly and steadily, over a long time",
      "He wants to finish the sefer Torah this week",
      "He writes only when the shul asks him to"
     ],
     "answer": "He works slowly and steadily, over a long time",
     "proof": [
      "His notebook has one line for each morning, going back four years.",
      "He never writes a second line on the same day."
     ],
     "hint": "Look at what the notebook lists. How much does he write each time, and for how long?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-hands-filing-metal-vise.webp",
   "alt": "Two hands push a steel file across metal held in a vise.",
   "text": "Shuey looked at the motor. Ten minutes. Then he looked at the notebook. Years.\n\nHe picked up the box and walked out to Kenny's truck, which was parked across the street. He handed it back. \"Thank you,\" he said. \"We're going to fix the real one.\"\n\nWhen he came back inside, Zeidy was holding out a fine steel file.\n\n\"Eighteen days,\" Zeidy said. \"Three teeth. Can you do it?\"\n\n\"I don't know,\" said Shuey.\n\nFor the first four days, Zeidy did not let him touch the wheel at all. He made Shuey practice on scraps of brass clamped in the vise. Stroke, look, stroke, look. Hold the file flat. Let the file do the work. Check with the gauge every few strokes, because a tooth that is too short cannot be made longer.",
   "ask": {
    "q": "How does Shuey's choice move the theme forward?",
    "choices": [
     "He chooses the slow, real repair",
     "He keeps Kenny's motor in his backpack, just in case",
     "He lets Zeidy cut the last three teeth alone"
    ],
    "answer": "He chooses the slow, real repair",
    "proof": [
     "We're going to fix the real one."
    ],
    "hint": "What does Shuey do with Kenny's box, and what does he tell Kenny?",
    "pickHint": "Ten minutes or years: which did Shuey choose?",
    "twin": {
     "text": "Yaakov's cousin offered him last year's answers for the Chumash test. Yaakov thought about the easy mark. Then he gave the paper back and opened his own Chumash to study.",
     "q": "How does Yaakov's choice show the lesson of doing it right?",
     "choices": [
      "He picks real work over an easy trick",
      "He keeps the old answers, just in case",
      "He asks his cousin to study with him"
     ],
     "answer": "He picks real work over an easy trick",
     "proof": [
      "Then he gave the paper back and opened his own Chumash to study."
     ],
     "hint": "What does Yaakov do with the paper, and what does he do next?"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/t2c-brass-clock-wheel-teeth.webp",
   "alt": "A brass clock wheel with fine teeth, close up.",
   "text": "Tooth fifty-nine went more slowly. Yeshiva had a big Gemara test that week, and Shuey learned until late every night. By the time he got to the shop on Monday, there were only six days left.\n\nSix days, two teeth. He did the math in his head, again and again. The numbers would not change.\n\nSo he hurried. Zeidy had stepped out to daven Mincha at the shul on the corner. Shuey thought he could get far ahead before he came back. He filed faster. He checked the gauge less. Stroke, stroke, stroke, look. Stroke, stroke, stroke, stroke.\n\nWhen he finally held the gauge against the tooth, his stomach dropped.\n\nThe tooth was too short. Only by a hair, but a hair was everything. A clock with one short tooth would slip, gain time, and lose its way.\n\nHe had ruined the wheel.",
   "ask": {
    "q": "Shuey slips. How does this scene test the theme?",
    "choices": [
     "Hurrying costs him the work he did",
     "The Gemara test leaves him too little time to finish at all",
     "Speed helps him get far ahead before Zeidy comes back"
    ],
    "answer": "Hurrying costs him the work he did",
    "proof": [
     [
      "He had ruined the wheel.",
      "The tooth was too short."
     ],
     [
      "He checked the gauge less.",
      "So he hurried.",
      "He filed faster."
     ]
    ],
    "hint": "Compare how he worked before with how he works now. Then see what happens to the tooth.",
    "pickHint": "Look at the end of the page. Did hurrying help?",
    "proofAll": true,
    "partNote": "That is the result. Now find what he stopped doing while he hurried.",
    "twin": {
     "text": "Naftali had one hour to paint the sign for the Chanukah sale. He skipped the pencil outline to save time. The letters ran crooked, and he had to paint the whole sign again.",
     "pic": "/pics/lang-mech7-chesed-sale.webp",
     "alt": "Boys set out blankets, scarves, hats and boxes of rugelach while a boy tapes up a hand-drawn sign and their rebbe smiles.",
     "q": "Naftali slips. How does this test the lesson about patience?",
     "choices": [
      "Skipping a step made the job take longer",
      "One hour was plenty, and the sign came out fine",
      "The Chanukah sale needed a bigger sign"
     ],
     "answer": "Skipping a step made the job take longer",
     "proof": [
      "The letters ran crooked, and he had to paint the whole sign again."
     ],
     "hint": "What step did he skip to save time? What did it cost him in the end?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g3-clock-c10b.webp",
   "alt": "An old watchmaker files a worn brass gear in a vise in his workshop.",
   "text": "Zeidy came back, took one look at Shuey's face, and set down his hat. He studied the tooth under the loupe. He did not sigh, and he did not scold. That was almost worse.\n\n\"It is not ruined,\" he said at last. \"It is set back. That is different.\"\n\nThis time Shuey did not hurry. Stroke, look. Stroke, look. When he wanted to go faster, he made himself go slower. Zeidy sat beside him, saying nothing, which Shuey slowly understood was a way of saying a great deal.\n\n\"Fast,\" Zeidy said once, very quietly, \"is usually the slowest way.\"\n\nTooth fifty-nine was finished on Thursday night. Zeidy wrote it in the notebook.",
   "ask": {
    "q": "Which line says the theme almost out loud?",
    "choices": [
     "Going fast often takes longer in the end",
     "Shuey's tooth came out too short",
     "Zeidy says a lot by saying nothing"
    ],
    "answer": "Going fast often takes longer in the end",
    "proof": [
     "is usually the slowest way."
    ],
    "hint": "Find the words Zeidy says very quietly.",
    "pickHint": "Which choice is a lesson for anyone, not just about clocks?",
    "twin": {
     "text": "Rabbi Klein watched Eli rush through his Mishnah review. \"Slow down,\" he said. \"Learning it once with care is quicker than learning it three times in a hurry.\" Eli turned back to the first line.",
     "q": "Which line says the lesson almost out loud?",
     "choices": [
      "Careful work saves time in the end",
      "Eli turns back to the first line",
      "Rabbi Klein wants Eli to stop his review"
     ],
     "answer": "Careful work saves time in the end",
     "proof": [
      "Learning it once with care is quicker than learning it three times in a hurry."
     ],
     "hint": "Find the line that could be a lesson for anyone, not just for Eli."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/shabbos-candles-glass.webp",
   "alt": "Two lit Shabbos candles in glass candlesticks.",
   "text": "On Friday afternoon, Shuey bent over tooth sixty. Then Zeidy put his hand gently on Shuey's arm. \"Candle lighting is in twenty minutes.\"\n\n\"Zeidy, I just need one more hour!\"\n\n\"You need one more hour,\" Zeidy agreed. \"And Shabbos needs you now.\" He wrapped the wheel in its gray cloth and locked it in the drawer.\n\nAt shalosh seudos, Zeidy finally told him why he had stopped the clock.\n\n\"When the tooth broke, the clock did not stop. It kept running, but wrong. Two minutes fast one day, five minutes slow the next.\" He shook his head. \"People on Lombard Street had set their watches by that clock for fifty years. A man missed his bus. A boy came late to his bar mitzvah lesson. So I climbed up and stopped the pendulum myself. A clock that tells no time is better than a clock that tells the wrong time.\"",
   "ask": {
    "q": "Zeidy explains his old decision at last. How does it fit the story's lesson?",
    "choices": [
     "He would rather wait than let it be wrong",
     "He stopped it because the clock was broken for good",
     "He was too old to climb up and fix the pendulum"
    ],
    "answer": "He would rather wait than let it be wrong",
    "proof": [
     "A clock that tells no time is better than a clock that tells the wrong time."
    ],
    "hint": "Zeidy chose a stopped clock. Ask what was worse to him than a stopped clock.",
    "pickHint": "Is Zeidy choosing fast, or right?",
    "twin": {
     "text": "The baker on Park Heights saw that his new oven baked unevenly. He closed the shop for a week to fix it. He would rather sell no challah than sell bad challah.",
     "pic": "/pics/bake-abba-poses-1.webp",
     "alt": "A bearded man in a black kippah and green apron is sliding a tray of challahs out of the oven.",
     "q": "How does the baker's choice fit the lesson of doing it right?",
     "choices": [
      "Waiting is better than baking it wrong",
      "He wanted a week off from baking",
      "His new oven baked faster than the old one"
     ],
     "answer": "Waiting is better than baking it wrong",
     "proof": [
      "He would rather sell no challah than sell bad challah."
     ],
     "hint": "Ask what was worse to the baker than closing for a whole week."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-clock-winding-key.webp",
   "alt": "A small brass clock-winding key.",
   "text": "Mr. Tavares was quiet for a long time. \"My grandfather used to set his watch by this clock,\" he said finally. \"I forgot that.\" He turned to Zeidy. \"Mr. Adler, I can't keep your shop. But a clock like this needs someone to wind it every week. If someone will do that, it stays.\"\n\nZeidy did not answer. He looked at Shuey.\n\n\"Someone will,\" said Shuey.\n\nThe shop closed on March 31, and Zeidy moved his bench into the basement at home. There, little Chaya Leah brings him broken watches from all her friends. But every Friday afternoon, before Shabbos, Shuey climbs the ladder on Lombard Street with a brass key in his pocket. He winds the clock slowly, exactly forty turns. He never hurries.",
   "ask": {
    "q": "The end. Which theme fits the whole story? Then tap the best proof of it on this page.",
    "choices": [
     "Doing it right takes patience, not shortcuts.",
     "Old clocks are better than new ones.",
     "A shop must close when the world moves too fast for it.",
     "Shuey winds the clock every week, so it stays on Lombard Street."
    ],
    "answer": "Doing it right takes patience, not shortcuts.",
    "proof": [
     "He never hurries.",
     "He winds the clock slowly, exactly forty turns."
    ],
    "hint": "Compare Shuey here with the Shuey who took Kenny's box. A theme is a full sentence about life, not one word and not just what happened.",
    "pickHint": "How does Shuey wind the clock now?",
    "slot": "glass",
    "fill": "patience, not shortcuts",
    "proofAll": true,
    "partNote": "Good. Now find how he winds it.",
    "twin": {
     "text": "When Moshe began the violin, he wanted to play songs on the first day. His teacher gave him only scales for a month. Now Moshe plays at every family simcha, and he still starts each morning with slow scales.",
     "q": "Which theme fits the whole story?",
     "choices": [
      "Skill comes from slow, steady practice",
      "Moshe plays at every family simcha now",
      "The violin is hard to learn",
      "Playing songs on the first day helps you learn fastest."
     ],
     "answer": "Skill comes from slow, steady practice",
     "proof": [
      "Now Moshe plays at every family simcha, and he still starts each morning with slow scales."
     ],
     "hint": "Compare Moshe at the start and at the end. A theme is a full sentence about life."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-open-pocket-watches.webp",
   "alt": "Several old pocket watches lie open on a table.",
   "q": "What is the theme of the clock story? Say it with the best proof.",
   "answers": [
    {
     "t": "Doing a job right takes patience",
     "ok": true
    },
    {
     "t": "Old clocks should never be replaced",
     "why": "The clock stays because Shuey will wind it, not because old is better."
    },
    {
     "t": "Speed is what saves the day",
     "why": "Rushing ruined tooth fifty-nine."
    }
   ],
   "proofs": [
    {
     "t": "You cannot rush brass.",
     "ok": true,
     "why": "Zeidy's rule: real work takes time."
    },
    {
     "t": "Keeps perfect time.",
     "why": "Kenny says this about his shortcut, which Shuey gives back."
    },
    {
     "t": "Eleven years of stopped hands, fixed in ten minutes.",
     "why": "That is the temptation, not the lesson."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You followed the lesson from the start to the end!",
   "stamp": "Tracked!",
   "pic": "/pics/t2c-pocket-watch-movement.webp",
   "alt": "The open works of an old pocket watch on a leather pouch."
  },
  {
   "type": "case",
   "title": "New story: Saba's Carving",
   "pic": "/pics/read-comp-saba-aron-kodesh.webp",
   "alt": "An old man carves leaves into a wooden aron kodesh door while a boy watches.",
   "text": "Akiva wanted to carve his name into a wooden sign for his room, and he wanted it done by supper. Saba handed him a practice board instead. \"First the letters, then the sign,\" he said. Akiva rolled his eyes and carved the alef in three hard strokes. The wood split down the middle. He threw the knife onto the bench. Saba picked up the two pieces, fitted them together, and said nothing. The next day Akiva came back and asked for another board. He carved one letter all afternoon, shaving thin curls of wood, checking the line, then shaving again. It took him two weeks to finish the sign. It still hangs over his bed, and he says the alef is the best letter on it.",
   "asks": [
    {
     "q": "What is the test?",
     "choices": [
      "He hurries his first letter and ruins the board",
      "Saba hands him a practice board instead of the sign he wanted",
      "He rolls his eyes at Saba's advice"
     ],
     "answer": "He hurries his first letter and ruins the board",
     "proof": [
      "The wood split down the middle.",
      "carved the alef in three hard strokes"
     ],
     "hint": "Find the moment things go wrong because of how Akiva worked.",
     "pickHint": "The test is where he slips.",
     "slot": "what",
     "twin": {
      "text": "Yitzy wanted to bake challah alone for the first time. He did not wait for the dough to rise. The challah came out flat and hard as a brick. The next week he waited the whole hour.",
      "pic": "/pics/core-math-meas0404-today.webp",
      "alt": "A boy kneads challah dough in a kitchen under a wall clock while his grandfather smiles",
      "q": "What is the test?",
      "choices": [
       "He skips a step, and the bread fails",
       "He bakes challah alone for the first time",
       "He waits the whole hour the next week"
      ],
      "answer": "He skips a step, and the bread fails",
      "proof": [
       "He did not wait for the dough to rise.",
       "The challah came out flat and hard as a brick."
      ],
      "hint": "The test is where he slips. Find the moment things go wrong because of how he worked."
     },
     "proofAll": true
    },
    {
     "q": "Which theme does the whole story build?",
     "choices": [
      "Careful work, step by step, is worth the wait.",
      "Wood is hard to carve.",
      "Akiva is proud of the sign that still hangs over his bed.",
      "A boy should always do exactly what his grandfather says, even when he is angry."
     ],
     "answer": "Careful work, step by step, is worth the wait.",
     "proof": [
      "It took him two weeks to finish the sign.",
      "He carved one letter all afternoon, shaving thin curls of wood, checking the line, then shaving again.",
      "It still hangs over his bed, and he says the alef is the best letter on it."
     ],
     "hint": "Compare Akiva on the first day and at the end.",
     "pickHint": "A theme is a full sentence that fits the start, the test and the end.",
     "slot": "glass",
     "twin": {
      "text": "Shmuli wanted to read a whole Mishnah on his first day. Rebbi had him read one line, slowly, again and again. By Pesach, Shmuli could read a whole perek out loud with no mistakes.",
      "pic": "/pics/core-w13-readaloud-today.webp",
      "alt": "A small boy reads his page out loud, pointing, while his friend listens",
      "q": "Which theme does the whole story build?",
      "choices": [
       "Going slowly at the start builds real skill",
       "Shmuli reads a perek by Pesach",
       "Mishnah is hard to read",
       "You should start by reading a whole Mishnah on the first day."
      ],
      "answer": "Going slowly at the start builds real skill",
      "proof": [
       "Rebbi had him read one line, slowly, again and again.",
       "By Pesach, Shmuli could read a whole perek out loud with no mistakes."
      ],
      "hint": "Compare Shmuli on the first day and by Pesach. A theme is a full sentence about life."
     }
    }
   ],
   "more": [
    {
     "text": "Gedalya wanted to build a birdhouse, and he wanted it done by Sunday. Zeidy handed him sandpaper first. \"First smooth the boards, then the nails,\" he said. Gedalya sighed and rubbed each board once. Then he hammered the roof on in a rush. A nail went in crooked, and the roof split. He dropped the hammer on the bench. Zeidy picked up the two pieces and said nothing. The next morning Gedalya came back and asked for a new board. He sanded it for an hour, marked each nail hole with a pencil, and tapped every nail in slowly. It took him three weeks to finish. Birds nest in it every spring, and he says the roof is the part he is proudest of.",
     "pic": "/pics/red-wooden-birdhouse-on-post.webp",
     "alt": "A small red wooden birdhouse with a white roof, on a wooden post.",
     "asks": [
      {
       "q": "What is the test?",
       "choices": [
        "He rushes the roof and splits it",
        "Zeidy hands him sandpaper instead of nails",
        "He sighs at Zeidy's advice"
       ],
       "answer": "He rushes the roof and splits it",
       "proof": [
        "A nail went in crooked, and the roof split.",
        "Then he hammered the roof on in a rush."
       ],
       "pickHint": "The test is where he slips.",
       "hint": "Find the moment things go wrong because of how Gedalya worked.",
       "slot": "what",
       "proofAll": true
      },
      {
       "q": "Which theme does the whole story build?",
       "choices": [
        "Patient, careful work builds something that lasts.",
        "Wood is hard to nail.",
        "Gedalya is proud of the birdhouse that birds nest in each spring.",
        "A boy should always do exactly what his grandfather says, even when he is upset."
       ],
       "answer": "Patient, careful work builds something that lasts.",
       "proof": [
        "It took him three weeks to finish.",
        "He sanded it for an hour, marked each nail hole with a pencil, and tapped every nail in slowly.",
        "Birds nest in it every spring, and he says the roof is the part he is proudest of."
       ],
       "pickHint": "A theme is a full sentence that fits the start, the test and the end.",
       "hint": "Compare Gedalya on the first day and at the end.",
       "slot": "glass"
      }
     ]
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last story. You do it alone!",
   "unseen": true,
   "pic": "/pics/g7-lit-attic-stairs.webp",
   "alt": "A boy shines a flashlight into a dim attic full of old trunks.",
   "picAfter": true,
   "text": "Ever since he was little, Yehuda had refused to go up to the attic. The stairs creaked, the bulb was broken, and the corners were full of shapes. When Mommy asked him to bring down the box of Pesach dishes, he said his brother Chaim should go. But Chaim was at a friend's house. So Yehuda took a flashlight and climbed one step at a time. At the top, the shapes were only trunks and an old rocking horse. He found the box, and then he found something else: a sefer with his great-grandfather's name inside. He carried both down. After that, Yehuda went up to the attic every week. He told his little brother the stairs only creaked to say hello.",
   "asks": [
    {
     "q": "Which detail shows that Yehuda has changed?",
     "choices": [
      "He now visits the attic gladly and helps his brother",
      "He finds the box of Pesach dishes",
      "He finds a sefer with his great-grandfather's name inside it"
     ],
     "answer": "He now visits the attic gladly and helps his brother",
     "proof": [
      "After that, Yehuda went up to the attic every week.",
      "He told his little brother the stairs only creaked to say hello."
     ],
     "slot": "what",
     "label": "Change?"
    },
    {
     "q": "What theme does the story develop?",
     "choices": [
      "Facing a fear slowly can turn it into something good.",
      "Attics are full of old things.",
      "Some places are too scary to visit alone.",
      "Yehuda brings down the Pesach dishes and a very old sefer."
     ],
     "answer": "Facing a fear slowly can turn it into something good.",
     "proof": [
      "climbed one step at a time.",
      "After that, Yehuda went up to the attic every week."
     ],
     "slot": "glass",
     "label": "Theme?"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can track a theme from the first page to the last!",
   "pic": "/pics/core-w13-g3u4-opener.webp",
   "alt": "Boys watch an old watchmaker open a clock full of brass gears in his workshop."
  }
 ],
 "next": [
  {
   "text": "Every morning Ari passed Mr. Feld at the corner, waiting with his guide dog for the light. Ari always said good morning, quickly, and kept walking. One rainy day the walk signal broke, and its beeping went silent. Mr. Feld stood at the curb, listening, while cars splashed past. Ari stopped. He did not grab his arm. He asked, \"Would you like to cross together?\" Mr. Feld smiled and took his elbow. Halfway across, he said, \"You are the boy who always says good morning. I wondered what your voice looked like.\" Now Ari leaves for school five minutes early. He says the best part of his morning is the walk to the corner.",
   "pic": "/pics/writ-essay-guide-dog.webp",
   "alt": "On a quiet sidewalk, a man in dark glasses waits at the curb with his guide dog while a boy watches.",
   "asks": [
    {
     "q": "How does Ari treat Mr. Feld at the start?",
     "choices": [
      "He walks with him every morning",
      "He says a quick hello and hurries on",
      "He never says anything to him"
     ],
     "answer": "He says a quick hello and hurries on",
     "proof": [
      "Ari always said good morning, quickly, and kept walking."
     ],
     "slot": "when",
     "label": "Start?"
    },
    {
     "q": "Which detail shows that Ari has changed?",
     "choices": [
      "He always says good morning to Mr. Feld and keeps on walking",
      "He now plans his morning around walking with Mr. Feld",
      "The walk signal breaks on a rainy day"
     ],
     "answer": "He now plans his morning around walking with Mr. Feld",
     "proof": [
      "Now Ari leaves for school five minutes early.",
      "He says the best part of his morning is the walk to the corner."
     ],
     "slot": "what",
     "label": "Change?"
    },
    {
     "q": "The test. What tests Ari on the rainy day?",
     "choices": [
      "Cars splash past, so Ari wants to hurry on",
      "The signal goes silent, and Mr. Feld cannot tell when to cross",
      "Ari has to decide whether to grab Mr. Feld's arm"
     ],
     "answer": "The signal goes silent, and Mr. Feld cannot tell when to cross",
     "proof": [
      "its beeping went silent",
      "Mr. Feld stood at the curb, listening"
     ],
     "slot": "what",
     "label": "Test?"
    },
    {
     "q": "What theme does the story develop?",
     "choices": [
      "Saying good morning quickly is enough to be a good neighbor.",
      "A guide dog and a signal are what help a blind man cross.",
      "Stopping to really notice someone can turn a habit into a friendship.",
      "Ari helps Mr. Feld cross the street on a rainy day when the signal breaks."
     ],
     "answer": "Stopping to really notice someone can turn a habit into a friendship.",
     "proof": [
      "Ari always said good morning, quickly, and kept walking.",
      "the best part of his morning is the walk to the corner."
     ],
     "slot": "glass",
     "label": "Theme?",
     "proofAll": true,
     "partNote": "That shows how he started. Now find how things ended."
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0005",
   "text": "The wallet lay on the bottom step of the 27 bus, fat and brown. Ari saw it first. His heart jumped. Last month his own bike had been stolen from outside the library, and nobody had ever brought it back. Here, he thought, was his chance to be the one who did.\n\n“Driver!” he called.\n\n“Someone dropped this!”\n\nThe driver glanced at the mirror and kept his hands on the wheel.\n\n“Leave it on the dashboard,” he said.\n\n“I find three of these a week. Nobody ever comes for them.”\n\nBehind Ari, an old man with a cane leaned forward. He said nothing. But his hand went to the pocket of his coat, and then to the other pocket, and his face went white.",
   "pic": "/pics/g7-lit-bus-wallet.webp",
   "alt": "Inside a city bus: a boy with a backpack looks down at a brown wallet on the steps by the driver; an old man with a cane sits behind him.",
   "ask": {
    "q": "Which of these does the story state directly?",
    "choices": [
     "It was found on the bottom step of the bus",
     "It belongs to the old man",
     "Ari wants to keep it for himself, since his bike was stolen"
    ],
    "answer": "It was found on the bottom step of the bus",
    "proof": [
     "lay on the bottom step of the 27 bus"
    ],
    "hint": "Two choices are guesses. Which one could you point to in a single line?",
    "pickHint": "Which choice can you find word for word?",
    "slot": "said",
    "icon": "what",
    "label": "Said outright",
    "kind": "said outright",
    "twin": {
     "text": "A blue umbrella hung on the coat rack in shul. It was there after Maariv. A tall man looked at it and frowned, then walked out into the rain.",
     "q": "Which of these does the story state directly?",
     "choices": [
      "It was still hanging there after Maariv",
      "The umbrella belongs to the tall man who frowned",
      "The tall man forgot it"
     ],
     "answer": "It was still hanging there after Maariv",
     "proof": [
      "It was there after Maariv."
     ],
     "hint": "Two choices are guesses. Which one could you point to in a single line?"
    }
   }
  },
  {
   "from": "T-0048",
   "text": "At six, the alarm clock screamed. Yoni rolled over and groaned. Outside, Abba’s old car coughed twice and died. Rain slapped against the window. “Today is going to be a long day,” Yoni said, and he pulled the blanket over his head.",
   "pic": "/pics/t2c-green-alarm-clock.webp",
   "alt": "The two bells on top of a green wind-up alarm clock.",
   "ask": {
    "q": "Why does the writer say the clock screamed, not rang?",
    "choices": [
     "It was harsh and unwelcome, and Yoni did not want to get up.",
     "It was the loudest sound, louder than the rain outside.",
     "It rang softly, so Yoni could sleep a little more."
    ],
    "answer": "It was harsh and unwelcome, and Yoni did not want to get up.",
    "proof": [
     "Yoni rolled over and groaned."
    ],
    "pickHint": "Who screams? Someone loud and upset. Read what Yoni did next.",
    "hint": "Tap what Yoni did when the clock went off.",
    "slot": "scream",
    "icon": "what",
    "label": "screamed:",
    "twin": {
     "text": "The kettle shrieked on the stove. Bentzy jumped and covered his ears. He ran to turn it off.",
     "q": "Why does the writer say the kettle shrieked, not whistled?",
     "choices": [
      "It was sharp and loud, and it startled Bentzy.",
      "It was a happy sound that made Bentzy smile.",
      "It whistled softly and sweetly."
     ],
     "answer": "It was sharp and loud, and it startled Bentzy.",
     "proof": [
      "Bentzy jumped and covered his ears."
     ],
     "hint": "Who shrieks? Someone loud and upset. Read what Bentzy did.",
     "pic": "/pics/kettle-with-steam.webp",
     "alt": "A copper kettle on the stove with white steam coming out of its spout"
    }
   }
  },
  {
   "from": "T-0041",
   "text": "Eli answers: a reply by Eli Mizrahi, sports editor.\n\nHe says faster is not better, because quick posting means careless checking. Here I disagree. Speed and care are not enemies. A score is a score. The game ended, the numbers are known, and there is nothing to check twice.\n\nHe says a website costs about six hundred dollars a year. That number surprised me, so I asked my cousin, who builds websites. He said a simple page like ours could cost much less, perhaps one hundred dollars a year. I have asked Mr. Gross to get a second price before we decide.",
   "pic": "/pics/desktop-computer-desk.webp",
   "alt": "A computer desk with a screen, a keyboard, a mouse and speakers.",
   "ask": {
    "q": "Why does Eli say scores can go online fast?",
    "choices": [
     "A final score needs no second check.",
     "Quick posting means careless checking.",
     "His cousin can post the scores for free."
    ],
    "answer": "A final score needs no second check.",
    "proof": [
     "The game ended, the numbers are known, and there is nothing to check twice."
    ],
    "pickHint": "Eli is not talking about long stories. What is different about a score?",
    "hint": "Find the sentence about a game that has ended.",
    "showWhy": "Eli backs his point with a reason: once the game ends, the score is known. Akiva's 'fast means careless' had no example, and Eli answers it.",
    "slot": "speed",
    "label": "Eli on speed:",
    "icon": "what",
    "kind": "reason behind a counterclaim",
    "twin": {
     "text": "Some say the shul's new clock should not ring on the hour, because a bell will bother people who are learning. I disagree. The bell rings only once, softly, at the start of each hour. Most learners stop then anyway to check the time, so it breaks nothing.",
     "q": "Why does the writer say the bell will not bother learners?",
     "choices": [
      "It rings softly, so no one can hear it.",
      "He says the clock will not ring at all.",
      "It rings just when they take a break."
     ],
     "answer": "It rings just when they take a break.",
     "proof": [
      "Most learners stop then anyway to check the time, so it breaks nothing."
     ],
     "hint": "Soft is not silent. What do learners already do when the hour begins?"
    }
   }
  }
 ]
}));
