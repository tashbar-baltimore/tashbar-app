/* v2/app/reading/t0028.js: Reading Grade 7, Review Room T-0028 (version 7) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0028.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0028.L07', game: { game: 'word-tower', skill: 'RDG.RR0028.L07' } }, {
 "id": "rd-t0028",
 "rr": "T-0028",
 "version": 7,
 "skill": "I can tell how an author builds and contrasts the points of view of different characters, prove each view with their words, thoughts and actions, and tell what the reader knows that a character does not.",
 "builds": [
  "Strand 4 'Point of view and the author', Grade 6: T-0027 How the Author Builds a Narrator",
  "Strand 3 'Characters, setting and plot', Grade 7: T-0021"
 ],
 "grade": "7",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/neighborhood-rowhouses.webp",
   "alt": "A row of brick houses joined together along a Baltimore street.",
   "title": "Zeidy's House",
   "say": "Zeidy is selling his house. Two brothers see the same sign and feel two different things. The author takes turns inside each brother's head. Prove each view, and find what only you, the reader, know.",
   "button": "Open the story"
  },
  {
   "type": "tip",
   "say": "How to read two points of view",
   "rows": [
    {
     "slot": "v1",
     "say": "Find whose head you are in. Here each part starts with a name. Prove his view with his thoughts, words and actions."
    },
    {
     "slot": "v2",
     "say": "Put the other view beside it: the same event, a different way of seeing it. The author contrasts them on purpose."
    },
    {
     "slot": "gap",
     "say": "Ask: what do I know that this character does not? The author often lets the reader see more than anyone in the story."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-two-doors-one-stoop.webp",
   "alt": "Two front doors side by side, one red and one white, above the same stone steps."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 6",
   "pic": "/pics/empty-classroom-desks.webp",
   "picAfter": true,
   "alt": "An empty classroom with rows of desks.",
   "text": "I was sure the new boy, Hillel, was a show off. He raised his hand for every single question. Then at recess I saw him kneel down and tie a first grader's shoes. Maybe I had judged him too fast.",
   "ask": {
    "q": "How does the narrator's view of Hillel change?",
    "choices": [
     "He starts to see Hillel as kind, not a show off.",
     "He still thinks Hillel raises his hand far too much.",
     "He thinks Hillel should not help the first grader."
    ],
    "answer": "He starts to see Hillel as kind, not a show off.",
    "proof": [
     "Maybe I had judged him too fast."
    ],
    "pickHint": "A narrator's view can change. Compare his first line with his last.",
    "hint": "Find the moment he sees Hillel do something new. What does he think after that?",
    "showWhy": "At first he calls Hillel a show off. After he sees Hillel help, he says he judged too fast.",
    "kind": "review: how an author builds a narrator's view (Grade 6)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/t2c-rowhouses-with-porches.webp",
   "alt": "A row of painted rowhouses with porches and small front yards.",
   "text": "NACHUM\n\nThe sign went up on Zeidy's lawn on a Sunday: FOR SALE, in red letters, tilted a little to the left. Nachum saw it from the car window and felt something drop inside him, like a stone into the harbor. He had learned to ride a bike on this street. He had learned Havdalah in that dining room, standing on a chair so he could reach the candle. Now strangers would walk through it with their shoes on and talk about the kitchen.\n\n\"It's only a house,\" his mother said. Nachum thought that people always said \"only\" about things that were not only anything.",
   "say": "Watch me read a point of view. This part is told from inside Nachum's head.",
   "demo": [
    {
     "say": "The name at the top tells us whose head we are in. Then the author gives us a feeling we can only know from inside him.",
     "mark": "felt something drop inside him, like a stone into the harbor."
    },
    {
     "say": "Why does he feel that? The author gives his memories. To Nachum, the house is the place he grew up.",
     "mark": "He had learned to ride a bike on this street.|He had learned Havdalah in that dining room,"
    },
    {
     "say": "Last, his own thought about his mother's words. That is his view in one line: the house is not 'only a house.'",
     "mark": "Nachum thought that people always said \"only\" about things that were not only anything."
    }
   ],
   "fill": {
    "slot": "v1",
    "with": "Nachum: a loss"
   }
  },
  {
   "type": "page",
   "pic": "/pics/lang-sent-walk-to-bubby.webp",
   "alt": "A grandfather waits on the steps of a brick rowhouse as a boy walks toward him.",
   "text": "SHUEY\n\nShuey saw the sign too, and he thought it looked official and important, like something in a newspaper. Zeidy was moving to an apartment two blocks from them. Two blocks! That meant Zeidy for Shabbos lunch every week, Zeidy at every siyum, Zeidy walking him to shul on the dark winter mornings. Shuey ran up the porch steps two at a time.\n\n\"Zeidy, can I help pack? I'm a professional. I packed for camp myself.\"\n\nZeidy laughed. \"A professional. Good. There is an attic full of work for a professional.\"\n\nBehind him, Shuey heard Nachum close the car door very slowly, as if it weighed a ton.",
   "ask": {
    "q": "How does Shuey see Zeidy's sale, compared with Nachum?",
    "choices": [
     "As good news, because Zeidy will live close by.",
     "As a sad loss of the house, the same way Nachum sees it.",
     "As a chance to show off his packing skills"
    ],
    "answer": "As good news, because Zeidy will live close by.",
    "proof": [
     "That meant Zeidy for Shabbos lunch every week,",
     "Zeidy was moving to an apartment two blocks from them.",
     "Two blocks!"
    ],
    "hint": "Find what Shuey thinks the move will mean for him, week after week.",
    "pickHint": "Shuey runs up the steps two at a time. Is he sad?",
    "twin": {
     "text": "The family next door was moving to Lakewood. Gedalya sat on the steps and watched his best friend carry boxes to the truck. Now he had no one to walk to cheder with. His little brother Yanky ran over with a grin. \"Now they will give us their old basketball hoop!\"",
     "q": "How does Yanky see the move, compared with Gedalya?",
     "choices": [
      "As good news, since he will get something from it",
      "As a sad loss, the same way Gedalya sees it",
      "As a reason to stay friends with the boy next door"
     ],
     "answer": "As good news, since he will get something from it",
     "proof": [
      "His little brother Yanky ran over with a grin.",
      "Now they will give us their old basketball hoop!"
     ],
     "hint": "Look at Yanky's face and his words. What does he think the move will mean for him?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g7-lit-attic-stairs.webp",
   "alt": "A boy at the top of dark attic stairs shines a flashlight on old trunks and books.",
   "text": "NACHUM\n\nThe attic smelled of dust and old cedar. Shuey was already ripping tape off a roll with a horrible screech, writing KEEP and GIVE AWAY on boxes in giant marker letters. To Nachum, every object up there was a door into another year. The sukkah boards with the paint worn off. The wooden bench Zeidy had built for the Pesach dishes. A broken lamp that had once stood by Bubby's chair.\n\nShuey held up the lamp. \"Give away?\"\n\n\"Put it down,\" Nachum said, too sharply.\n\nShuey's face fell. He put it down.",
   "ask": {
    "q": "Why does Nachum snap at his brother over the lamp?",
    "choices": [
     "To him it is a piece of Bubby, not junk.",
     "Shuey's tape is making a horrible screech in the attic.",
     "Shuey is writing KEEP and GIVE AWAY in giant letters."
    ],
    "answer": "To him it is a piece of Bubby, not junk.",
    "proof": [
     "every object up there was a door into another year.",
     "A broken lamp that had once stood by Bubby's chair."
    ],
    "hint": "We are inside Nachum's head again. What does each old thing in the attic mean to him?",
    "pickHint": "Shuey sees a broken lamp. What does Nachum see?",
    "twin": {
     "text": "Aunt Rivka was clearing out her old kitchen. Shmuli found a chipped blue cup and dropped it into the trash bag. His cousin Tzvi pulled it right back out. To Tzvi, that cup was every Shabbos morning of cocoa at Aunt Rivka's table.",
     "q": "Why does Tzvi pull the cup out of the trash?",
     "choices": [
      "It holds years of happy times for him",
      "He wants a cup for cocoa right now",
      "It is the nicest cup in Aunt Rivka's kitchen"
     ],
     "answer": "It holds years of happy times for him",
     "proof": [
      "To Tzvi, that cup was every Shabbos morning of cocoa at Aunt Rivka's table."
     ],
     "hint": "Find what the cup means to Tzvi, not what it looks like."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/brown-cardboard-box.webp",
   "alt": "A stack of cardboard boxes with lids.",
   "text": "SHUEY\n\nShuey did not understand his brother. It was a broken lamp. It didn't even have a plug. He went down the attic stairs and sat on the bottom step with his chin on his knees. He had wanted to help. Helping was the whole point.\n\nZeidy found Shuey there. Zeidy sat down beside him, slowly, because of his knee. \"Your brother is not angry at you,\" he said.\n\n\"He's angry at something,\" Shuey said.\n\n\"Yes,\" said Zeidy. \"At the calendar. Nobody can win against the calendar. Not even a professional.\"",
   "ask": {
    "q": "In this part, why is Shuey hurt?",
    "choices": [
     "He was trying to help, and Nachum snapped at him.",
     "He is upset that Zeidy is selling the house.",
     "Zeidy is angry at him for picking up Bubby's old lamp."
    ],
    "answer": "He was trying to help, and Nachum snapped at him.",
    "proof": [
     "Helping was the whole point.",
     "He had wanted to help."
    ],
    "hint": "We are inside Shuey's head now. What did Shuey want to do in the attic?",
    "pickHint": "The same moment, seen by Shuey. What did he want?",
    "twin": {
     "text": "Moshe spent all morning baking a cake for his father's birthday. When his father came home, he frowned at the flour on the floor. \"Who made this mess in my kitchen?\" he asked. Moshe went to his room and shut the door. He had only wanted to make Abba happy.",
     "q": "Why is Moshe hurt?",
     "choices": [
      "His kind surprise was met with a frown",
      "He is tired from baking all morning",
      "He is sad that he made a mess on the floor"
     ],
     "answer": "His kind surprise was met with a frown",
     "proof": [
      "He had only wanted to make Abba happy."
     ],
     "hint": "We are inside Moshe's head. What did he hope would happen?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g7-lit-attic-stairs.webp",
   "alt": "A dark attic with old trunks and books, lit by a flashlight.",
   "order": "g7-zeidy-attic-bench",
   "text": "ZEIDY\n\nThat night, after the boys went home, Zeidy climbed back up to the attic alone. He found the lamp where Shuey had put it down, very carefully, on top of the Pesach bench. He sat on the bench for a long time.\n\nHe had not told the boys why he was really selling. The stairs had become hard for him, yes. But there was a second reason. A young couple from shul, with a baby and very little money, needed a house near the shul. Zeidy had set the price low enough that they could afford it. He had not told anyone. A chesed that is announced, he believed, is already half spent.",
   "ask": {
    "q": "What does the reader learn here that neither brother knows?",
    "choices": [
     "Zeidy is quietly helping a poor young couple buy a home.",
     "Zeidy put Bubby's lamp on the Pesach bench to give it away.",
     "Zeidy is moving to an apartment far from the boys."
    ],
    "answer": "Zeidy is quietly helping a poor young couple buy a home.",
    "proof": [
     "Zeidy had set the price low enough that they could afford it.",
     "He had not told the boys why he was really selling.",
     "A young couple from shul, with a baby and very little money, needed a house near the shul.",
     "He had not told anyone."
    ],
    "hint": "This part is inside Zeidy's head. Find the second reason he has told no one.",
    "pickHint": "Zeidy keeps a secret. Is it about the lamp, or about who will live in the house?",
    "twin": {
     "text": "Levi and Dov thought the bakery closed early on Fridays because Mr. Stern was lazy. After they left, Mr. Stern packed the last loaves into a box. He drove them to the hospital kitchen, as he did every Friday. He never told anyone.",
     "q": "What does the reader learn that the boys do not know?",
     "choices": [
      "The baker closes early to bring bread to the hospital",
      "The baker closes early because he is lazy",
      "The bakery is closing for good very soon"
     ],
     "answer": "The baker closes early to bring bread to the hospital",
     "proof": [
      "He drove them to the hospital kitchen, as he did every Friday."
     ],
     "hint": "Read what happens after the boys are gone. What do they never see?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/neighborhood-rowhouses.webp",
   "alt": "A row of brick houses joined together along a Baltimore street.",
   "order": "g7-zeidy-lamp-window",
   "text": "NACHUM AND SHUEY\n\nOn moving day, the young couple came to see the house. The husband held the baby. His wife stood in the dining room and cried a little, and said it was exactly the house she had always hoped for.\n\nNachum watched her. Something in his chest let go. A house that held memories, he thought, could hold some more.\n\nHe went up to the attic and brought down Bubby's lamp. \"It needs a plug,\" he told Shuey. \"Think a professional could fix it?\"\n\nShuey grinned. They fixed it together. It stands in Zeidy's new apartment now, by the window, two blocks away.",
   "ask": {
    "q": "By the end, how has Nachum's view of the sale changed?",
    "choices": [
     "He sees that another family can be happy there too.",
     "He is still upset with Shuey over Bubby's broken lamp.",
     "He wishes the young couple had picked another house."
    ],
    "answer": "He sees that another family can be happy there too.",
    "proof": [
     "A house that held memories, he thought, could hold some more."
    ],
    "hint": "Find Nachum's thought as he watches the young family in the dining room.",
    "pickHint": "Does Nachum stop loving the house, or see something new about it?",
    "twin": {
     "text": "Eli did not like his new school at first. The halls were too big, and he knew nobody. Then a boy named Shaya saved him a seat at lunch. By Chanukah, Eli thought a big school just meant more room for friends.",
     "q": "By the end, how has Eli's view of the school changed?",
     "choices": [
      "He now sees its size as a good thing",
      "He still thinks it is too big and lonely",
      "He wants to go back to his old school"
     ],
     "answer": "He now sees its size as a good thing",
     "proof": [
      "By Chanukah, Eli thought a big school just meant more room for friends."
     ],
     "hint": "Find Eli's thought at the end. Compare it with how he felt at the start."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/g7-lit-attic-stairs.webp",
   "alt": "A boy at the top of dark attic stairs shines a flashlight on old trunks and books.",
   "q": "How does Nachum see Zeidy's sale? Say it with proof.",
   "answers": [
    {
     "t": "As losing a place that holds years of his memories",
     "ok": true
    },
    {
     "t": "As good news, since Zeidy will live close by",
     "why": "That is Shuey's view. Nachum feels something drop inside him."
    },
    {
     "t": "As a chance to help Zeidy pack the attic",
     "why": "That is what Shuey wants. Nachum snaps when Shuey wants to give the lamp away."
    }
   ],
   "proofs": [
    {
     "t": "To Nachum, every object up there was a door into another year.",
     "ok": true,
     "why": "Each old thing takes him back to a year he lived there."
    },
    {
     "t": "That meant Zeidy for Shabbos lunch every week,",
     "why": "That is Shuey's thought about the move, not Nachum's."
    },
    {
     "t": "The attic smelled of dust and old cedar.",
     "why": "That tells how the attic smells, not how Nachum feels."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You set the two views side by side!",
   "stamp": "Both views!",
   "button": "A new story ▶",
   "pic": "/pics/t2c-old-floor-lamp-orange.webp",
   "alt": "An old floor lamp with an orange shade by a worn wall."
  },
  {
   "type": "case",
   "title": "New story: The Late Bus",
   "pic": "/pics/row-of-yellow-buses.webp",
   "alt": "A row of yellow buses parked in a lot.",
   "text": "The bus to the Chesed Day was forty minutes late. Yehuda sat on the curb and checked his watch every thirty seconds. They would miss the opening. They would miss the breakfast. Probably the buses were always late on purpose.\n\nNext to him, Pinchas pulled his small Gemara out of his coat and opened it on his knees. \"Forty extra minutes,\" he said happily. \"Do you know how much you can learn in forty minutes?\"\n\nYehuda did not want to know. He wanted the bus. When it finally came around the corner, Pinchas looked almost disappointed. He closed his Gemara at the end of the sugya, not one line sooner.",
   "asks": [
    {
     "q": "How does Yehuda see the wait?",
     "choices": [
      "As wasted time that will make them miss things.",
      "As a chance to learn some Gemara, the same as Pinchas.",
      "As a fun break, the same as Pinchas"
     ],
     "answer": "As wasted time that will make them miss things.",
     "proof": [
      "They would miss the opening.",
      "They would miss the breakfast.",
      "Yehuda sat on the curb and checked his watch every thirty seconds."
     ],
     "hint": "We are with Yehuda first. What does he keep thinking about?",
     "pickHint": "How often does he look at the time? Happy or upset?",
     "slot": "v1",
     "twin": {
      "text": "The rain started just as the boys reached the park. Shimon stamped his foot. \"Now the whole game is ruined!\" His brother Akiva pulled on his boots and ran for the biggest puddle.",
      "q": "How does Shimon see the rain?",
      "choices": [
       "As something that spoils their plans",
       "As a chance to splash in puddles",
       "As good weather for playing a ball game"
      ],
      "answer": "As something that spoils their plans",
      "proof": [
       "Shimon stamped his foot.",
       "Now the whole game is ruined!"
      ],
      "hint": "Look at what Shimon does and says when the rain starts."
     }
    },
    {
     "q": "Which detail shows that Pinchas truly sees the wait as a gift?",
     "choices": [
      "He seems a little sorry when the bus finally comes.",
      "He checks his watch every thirty seconds on the curb.",
      "He says the bus was late on purpose."
     ],
     "answer": "He seems a little sorry when the bus finally comes.",
     "proof": [
      "Pinchas looked almost disappointed."
     ],
     "hint": "Look at the very end. How does Pinchas look when the bus arrives?",
     "pickHint": "Someone who loves the extra time feels how when it ends?",
     "slot": "v2",
     "twin": {
      "text": "Dovid's flight home was three hours late. Most people grumbled at the desk. Dovid opened the sefer he had brought and read. When they finally called his flight, he asked his father, \"Can't we wait just one more page?\"",
      "q": "Which detail shows that Dovid truly enjoys the wait?",
      "choices": [
       "He wishes the wait could last a bit longer",
       "His flight home is three hours late",
       "Other people grumble at the desk"
      ],
      "answer": "He wishes the wait could last a bit longer",
      "proof": [
       "Can't we wait just one more page?"
      ],
      "hint": "Look at the end. What does he say when the wait is over?"
     }
    }
   ],
   "more": [
    {
     "text": "The power went out on a winter night, just as the boys sat down to play a board game. Mordechai groaned and kept flipping the light switch. Now the whole night was ruined. They could not even see the board.\n\nAcross the table, his brother Zalman lit two candles and opened his Tehillim. \"Listen how quiet it is,\" he said happily. \"No buzzing fridge, no phones.\"\n\nMordechai did not want quiet. He wanted the lights. When they blinked back on an hour later, Zalman looked almost sorry. He finished the perek by the candles anyway.",
     "pic": "/pics/kabc-pic-candles.webp",
     "alt": "Two white candles in silver candlesticks with small flames.",
     "asks": [
      {
       "q": "How does Mordechai see the dark?",
       "choices": [
        "As a problem that ruins their night.",
        "As a chance to say Tehillim, the same as Zalman.",
        "As a quiet rest, the same as Zalman"
       ],
       "answer": "As a problem that ruins their night.",
       "proof": [
        "Mordechai groaned and kept flipping the light switch.",
        "Now the whole night was ruined.",
        "They could not even see the board."
       ],
       "pickHint": "Does he groan or smile? Happy or upset?",
       "hint": "We are with Mordechai first. What does he keep doing and thinking?",
       "slot": "v1"
      },
      {
       "q": "Which detail shows that Zalman truly enjoys the dark?",
       "choices": [
        "He seems a little sorry when the lights come back.",
        "He keeps flipping the light switch on and off.",
        "He says the whole night is ruined."
       ],
       "answer": "He seems a little sorry when the lights come back.",
       "proof": [
        "When they blinked back on an hour later, Zalman looked almost sorry."
       ],
       "pickHint": "Someone who loves the quiet feels how when it ends?",
       "hint": "Look at the very end. How does Zalman look when the lights come on?",
       "slot": "v2"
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
   "pic": "/pics/shabbos-candles-glass.webp",
   "alt": "Shabbos candles burning in glass holders.",
   "picAfter": true,
   "text": "Mendy and his father were both up before dawn on Erev Shabbos, and both were thinking about the cholent. Mendy thought it was the best smell in the world, the smell that meant Shabbos was coming. He crept into the kitchen to sneak a spoonful.\n\nHis father, upstairs, was thinking about the same pot with a frown. Last night he had noticed the flame under it was too high. He had turned it down, but now he wondered whether it was still burning.\n\nMendy lifted the lid. The beans on top were perfect. He did not know that his father was already hurrying down the stairs, ready to rescue a cholent that did not need rescuing.",
   "asks": [
    {
     "q": "How does Mendy feel about the cholent?",
     "choices": [
      "Happy, because he loves the smell.",
      "Worried, because it may be burned.",
      "Annoyed, because he is up so early."
     ],
     "answer": "Happy, because he loves the smell.",
     "proof": [
      "Mendy thought it was the best smell in the world,"
     ],
     "slot": "v1",
     "label": "Mendy sees?"
    },
    {
     "q": "What is his father's view of the same pot?",
     "choices": [
      "He is afraid it is burning.",
      "He thinks it smells wonderful.",
      "He forgot about it."
     ],
     "answer": "He is afraid it is burning.",
     "proof": [
      "now he wondered whether it was still burning."
     ],
     "slot": "v2",
     "label": "Father sees?"
    },
    {
     "q": "What does the reader know that the father does not?",
     "choices": [
      "The pot is fine, so his hurry is for nothing.",
      "The father knows Mendy took a spoonful.",
      "The pot is burning on the bottom."
     ],
     "answer": "The pot is fine, so his hurry is for nothing.",
     "proof": [
      "The beans on top were perfect.",
      "He did not know that his father was already hurrying down the stairs, ready to rescue a cholent that did not need rescuing."
     ],
     "slot": "gap",
     "label": "We know?"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can set two characters' views side by side, prove each one, and see what the reader knows that they do not!",
   "pic": "/pics/g7-gram-park-drinks.webp",
   "alt": "On a park bench, a grandfather with a white beard and kippah hands cold drinks to three boys after a ball game."
  }
 ],
 "next": [
  {
   "text": "When the snow started on Thursday night, Ari pressed his nose to the window and davened for a snow day. His older brother Meir, at the kitchen table, groaned. Meir's bechina on Bava Metzia was set for Friday, and he had studied for two weeks. If yeshiva closed, the bechina would move to after Pesach. He would have to keep all of it in his head for another month. In the morning the phone rang. Ari cheered. Meir put his head down on his notebook. In the hall, their father hung up the phone and smiled. He had a plan for both boys: Meir would study until noon, and then they would all go sledding.",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A quiet snowy street of rowhouses; a father shovels.",
   "asks": [
    {
     "q": "How does Ari see the snow?",
     "choices": [
      "As a hoped-for day off.",
      "As a problem for his bechina.",
      "As a long wait until Pesach."
     ],
     "answer": "As a hoped-for day off.",
     "proof": [
      "davened for a snow day."
     ],
     "slot": "v1",
     "label": "Ari sees?"
    },
    {
     "q": "Why does Meir see the same snow differently?",
     "choices": [
      "A snow day would delay his bechina.",
      "He wants school to stay open so Ari cannot rest.",
      "He is cross that Ari davened for snow."
     ],
     "answer": "A snow day would delay his bechina.",
     "proof": [
      "If yeshiva closed, the bechina would move to after Pesach."
     ],
     "slot": "v2",
     "label": "Meir sees?"
    },
    {
     "q": "What does the reader know that neither brother knows yet?",
     "choices": [
      "Their father is about to give each son a good day.",
      "Their father is as upset about the snow as Meir is.",
      "Their father thinks Ari should go to yeshiva anyway."
     ],
     "answer": "Their father is about to give each son a good day.",
     "proof": [
      "He had a plan for both boys: Meir would study until noon, and then they would all go sledding."
     ],
     "slot": "gap",
     "label": "We know?"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0021",
   "text": "The summer storm knocked out the power on Friday afternoon, two hours before Shabbos. The fridge went quiet. The oven, with the chicken half cooked, went cold. Out on the avenue the traffic lights were dark, and the cars crept through the rain.\n\nMendy's father looked at the clock, then at the sky, then at the chicken. \"We can't finish it here,\" he said. \"But the Golds have a gas stove.\" So Mendy carried the pan three blocks on foot, with a dish towel over it, while the rain came down.\n\nThat Shabbos, both families ate together by candlelight, because it was easier to keep one lit house than two dark ones. Mendy said it was the best Shabbos of the summer.",
   "pic": "/pics/core-math-frac0405-today.webp",
   "alt": "Two boys at a Shabbos table with candles and challah, each holding a piece of kugel.",
   "ask": {
    "q": "Which part of the setting creates the problem?",
    "choices": [
     "The power goes out before Shabbos.",
     "The Golds' stove is three blocks away.",
     "Mendy's family has no chicken to cook."
    ],
    "answer": "The power goes out before Shabbos.",
    "proof": [
     "The summer storm knocked out the power on Friday afternoon,"
    ],
    "hint": "Find the first thing that goes wrong, and when it happens.",
    "pickHint": "What happened to the house two hours before Shabbos?",
    "slot": "where",
    "label": "Setting?",
    "twin": {
     "text": "The heat wave hit on the first day of camp. By noon, the water fountain by the ball field had run dry. Two hundred thirsty boys lined up at the kitchen door.",
     "q": "Which part of the setting creates the problem?",
     "choices": [
      "Very hot weather that empties the fountain",
      "Two hundred boys waiting in line at the kitchen door",
      "The ball field far from the kitchen"
     ],
     "answer": "Very hot weather that empties the fountain",
     "proof": [
      "The heat wave hit on the first day of camp.",
      "By noon, the water fountain by the ball field had run dry."
     ],
     "hint": "Find the first thing that goes wrong, and what caused it."
    }
   }
  },
  {
   "from": "T-0014",
   "text": "Akiva wanted to carve his name into a wooden sign for his room, and he wanted it done by supper. Saba handed him a practice board instead. \"First the letters, then the sign,\" he said. Akiva rolled his eyes and carved the alef in three hard strokes. The wood split down the middle. He threw the knife onto the bench. Saba picked up the two pieces, fitted them together, and said nothing. The next day Akiva came back and asked for another board. He carved one letter all afternoon, shaving thin curls of wood, checking the line, then shaving again. It took him two weeks to finish the sign. It still hangs over his bed, and he says the alef is the best letter on it.",
   "pic": "/pics/read-comp-saba-aron-kodesh.webp",
   "alt": "An old man carves leaves into a wooden aron kodesh door while a boy watches.",
   "ask": {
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
   }
  },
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
      "It was still hanging there late that evening",
      "The umbrella belongs to the tall man who frowned",
      "The tall man forgot it"
     ],
     "answer": "It was still hanging there late that evening",
     "proof": [
      "It was there after Maariv."
     ],
     "hint": "Two choices are guesses. Which one could you point to in a single line?"
    }
   }
  }
 ]
}));
