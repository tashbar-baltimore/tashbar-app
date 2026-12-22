/* v2/app/reading/t0045.js: Reading Grade 3, Review Room T-0045 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0045.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0045.L03', game: { game: 'word-tower', skill: 'RDG.RR0045.L03' } }, {
 "id": "rd-t0045",
 "rr": "T-0045",
 "version": 6,
 "skill": "I can tell words that mean just what they say (literal) from words that paint a picture (nonliteral), and prove what they really mean with the story's words.",
 "builds": [
  "T-0044 READ.VOC.L03.04 Clue Spotter (Grade 2 step of this ladder: clues around a word)",
  "READ.VOC.L04.01 Clue Hunter (context clues in Grade 3)"
 ],
 "grade": "3",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-f-cast-b23.webp",
   "alt": "Four boys in a garage clubhouse with a map and jars of gears, their grandfather in the doorway.",
   "title": "Do the words mean just what they say?",
   "say": "Some words mean just what they say. Some paint a picture. Read The Missing Map and sort them out.",
   "button": "Open the book"
  },
  {
   "type": "tip",
   "say": "Literal or not?",
   "rows": [
    {
     "slot": "what",
     "say": "Read it word for word. Does it make sense in the story? Then they are real words (literal)."
    },
    {
     "slot": "glass",
     "say": "If not, they are picture words (nonliteral). Look for a clue around them."
    },
    {
     "slot": "who",
     "say": "Say what it really means. Check that it fits the story."
    }
   ],
   "button": "Show me",
   "pic": "/pics/t2c-paintbrushes-in-jar.webp",
   "alt": "Many paintbrushes standing in a paint-splashed glass jar."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 2",
   "pic": "/pics/chocolate-chip-cookies.webp",
   "alt": "A white bowl full of chocolate chip cookies.",
   "picAfter": true,
   "text": "Sam was so famished. He ate six cookies and two rolls.",
   "ask": {
    "q": "What does famished mean?",
    "choices": [
     "very hungry",
     "full of cookies",
     "so full he could not eat"
    ],
    "answer": "very hungry",
    "proof": [
     "He ate six cookies and two rolls."
    ],
    "pickHint": "Read the next sentence. Why would he eat so much?",
    "hint": "Find what Sam did. That is the clue.",
    "showWhy": "He ate a lot, so famished means very hungry.",
    "kind": "review: use a clue around a new word (Grade 2)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-p-spell.webp",
   "alt": "A school spelling bee on a stage.",
   "text": "Yosef had a spelling test. He studied all week. “How was it?” asked Abba. “It was a piece of cake!” said Yosef. He got every word right.",
   "say": "Watch me find out if words mean just what they say.",
   "demo": [
    {
     "say": "A piece of cake? Word for word, that is a slice of cake. But a test is not cake. That does not fit.",
     "mark": "It was a piece of cake!"
    },
    {
     "say": "So it is picture words (nonliteral). I look for a clue in the story.",
     "mark": "He got every word right."
    },
    {
     "say": "He got every word right, so the test was easy. A piece of cake means very easy.",
     "mark": "He got every word right."
    },
    {
     "say": "Yosef had a spelling test means just what it says: real words. A piece of cake paints a picture.",
     "mark": "Yosef had a spelling test.|It was a piece of cake!"
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/t2c-wall-of-round-clocks.webp",
   "alt": "A wall covered with round clocks.",
   "text": "It was a rainy Sunday on Shabbos Street. Naftali Rosen sat in his Zeidy’s workshop. The workshop was full of clocks. Big clocks, small clocks, and clocks with no hands at all. Tick, tick, tick, they all said together.\n\n“Zeidy, may I help you fix a clock?” Naftali asked.",
   "ask": {
    "q": "The clocks all said tick, tick, tick. Could clocks really talk?",
    "choices": [
     "No. It means they all ticked at once.",
     "Yes. The clocks said tick, tick, tick as words.",
     "No. It means only one clock ticked alone."
    ],
    "answer": "No. It means they all ticked at once.",
    "proof": [
     "Tick, tick, tick, they all said together."
    ],
    "pickHint": "Read it word for word. Do clocks have mouths? Then listen to the sound they made.",
    "hint": "Tap the line with the clocks’ sound.",
    "twin": {
     "text": "The wind howled all night. Yehuda pulled his blanket up high. Outside, the trees bent and shook.",
     "q": "The wind howled. Could the wind really cry out?",
     "choices": [
      "No. It blew with a loud, wild sound.",
      "Yes. The wind called out to Yehuda.",
      "No. It means the wind was weak and quiet."
     ],
     "answer": "No. It blew with a loud, wild sound.",
     "proof": [
      "The wind howled all night.",
      "Outside, the trees bent and shook."
     ],
     "hint": "Can wind have a voice? Look at what the trees did."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/card-filing-cabinet.webp",
   "alt": "A long wooden cabinet with many small drawers, each drawer with a metal handle and a paper name tag.",
   "text": "“You may dust the old drawer,” said Zeidy. “Nobody has opened it in years.”\n\nNaftali pulled the drawer. It was stuck. He pulled again, harder. The drawer flew open, and dust puffed up like a little cloud. Naftali sneezed.",
   "ask": {
    "q": "Dust puffed up like a little cloud. Was there a real cloud in the workshop?",
    "choices": [
     "No. It was only dust from the drawer.",
     "Yes. A real cloud came out of the drawer.",
     "No. Naftali's sneeze made the cloud."
    ],
    "answer": "No. It was only dust from the drawer.",
    "proof": [
     "dust puffed up like a little cloud."
    ],
    "pickHint": "Like is a clue: it compares. What puffed up out of the old drawer?",
    "hint": "Tap the words that tell what puffed up.",
    "slot": "cloud",
    "fill": "just dust",
    "twin": {
     "text": "Shmuel ran across the field. He was so fast that he moved like the wind. He reached the fence first.",
     "q": "He moved like the wind. Did he turn into wind?",
     "choices": [
      "No. He ran very fast.",
      "Yes. He blew across the field.",
      "No. He walked slowly to the fence."
     ],
     "answer": "No. He ran very fast.",
     "proof": [
      "He was so fast that he moved like the wind.",
      "He reached the fence first."
     ],
     "hint": "Like is a clue: it compares. How is he the same as the wind?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-old-yellow-paper.webp",
   "alt": "A sheet of old yellowed paper with rough, torn edges.",
   "text": "At the bottom of the drawer was a piece of yellow paper. It was folded four times. Naftali opened it slowly."
  },
  {
   "type": "page",
   "pic": "/pics/baltimore-map-with-key.webp",
   "alt": "An old colored map of streets by the water.",
   "text": "It was a map! It had a river with a bridge. It had a big tree with a red X under it. But the paper was torn right down the middle. Half of the map was missing.\n\n“Zeidy, look!” Naftali called. “A map with an X!”",
   "ask": {
    "q": "The paper was torn right down the middle. What do those words really mean?",
    "choices": [
     "It means the map really tore in two.",
     "It means the map was never one piece.",
     "It means the map was not done yet."
    ],
    "answer": "It means the map really tore in two.",
    "proof": [
     "Half of the map was missing."
    ],
    "pickHint": "Can paper really tear? Read the very next line.",
    "hint": "Tap the line that shows the map is really in two pieces.",
    "twin": {
     "text": "Yitzy dropped his glass on the floor. It broke into three pieces. Ima swept them up with a broom.",
     "q": "It broke into three pieces. What do those words really mean?",
     "choices": [
      "It means the glass really broke apart.",
      "It means the glass was never one piece.",
      "It means the glass was only cracked."
     ],
     "answer": "It means the glass really broke apart.",
     "proof": [
      "Ima swept them up with a broom."
     ],
     "hint": "Can a glass really break? Read what Ima did after."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-glasses-on-old-map.webp",
   "alt": "A pair of glasses resting on an open book of old maps.",
   "text": "Zeidy put on his glasses. He looked at the map for a long time. Then he smiled a small smile.\n\n“Where did the other half go?” Naftali asked.\n\n“That,” said Zeidy, “is a very good question.”"
  },
  {
   "type": "page",
   "pic": "/pics/core-f-cast-b23.webp",
   "alt": "Four boys in a garage clubhouse with a map and jars of gears, their grandfather in the doorway.",
   "text": "That afternoon, the Shabbos Street Club met in the Rosens’ garage. Naftali was the builder. Avi Benhamou loved maps and jokes. Chaim Weiss was a bookworm. He read every book in the shul library. Dovid Katz was the youngest. He was always hungry.\n\nNaftali put the map on the table. The boys leaned in close.",
   "ask": {
    "q": "Chaim was a bookworm. What does that mean?",
    "choices": [
     "Books were his favorite thing.",
     "He read very slowly.",
     "He worked in the shul."
    ],
    "answer": "Books were his favorite thing.",
    "proof": [
     "He read every book in the shul library."
    ],
    "pickHint": "Is Chaim really a worm? Read the next sentence. What does he do with books?",
    "hint": "Tap the sentence that tells what Chaim does with books.",
    "twin": {
     "text": "Mendy was a night owl. He stayed up late every night, reading. He went to sleep after midnight.",
     "q": "Mendy was a night owl. What does that mean?",
     "choices": [
      "He is awake when others sleep.",
      "He wakes up very early.",
      "He has feathers and big eyes."
     ],
     "answer": "He is awake when others sleep.",
     "proof": [
      "He went to sleep after midnight.",
      "He stayed up late every night, reading."
     ],
     "hint": "Is Mendy really an owl? Read when he goes to sleep."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-f-cast-avi.webp",
   "alt": "Avi, a curly-haired boy in a green kippah holding a rolled-up map.",
   "text": "“An X means treasure,” said Dovid. “Maybe it is a treasure of cookies.”\n\nAvi laughed. Then he looked closer. “This river is our river,” he said. “And this bridge is the old bridge by the park.”"
  },
  {
   "type": "page",
   "pic": "/pics/core-f-cast-naftali.webp",
   "alt": "Naftali, a red-haired boy in a kippah, smiling with a notebook and pencil.",
   "text": "Chaim tapped the torn edge. “Then the other half shows where the tree is,” he said. “We have to find it.”\n\nThe boys looked at each other. A real map. A real X. A real mystery.\n\n“The Shabbos Street Club,” said Naftali, “has a new case.”"
  },
  {
   "type": "page",
   "pic": "/pics/t2c-red-and-green-apples-bowl.webp",
   "alt": "A bowl of red and green apples.",
   "text": "On Monday after school, the club made a plan. “First, we ask,” said Chaim. “Somebody tore this map. Somebody might have the other half.”\n\nThey walked to the corner grocery. Mr. Benhamou, Avi’s father, was stacking apples.\n\n“Abba, have you ever seen this map?” Avi asked."
  },
  {
   "type": "page",
   "pic": "/pics/chocolate-chip-cookies.webp",
   "alt": "A white bowl full of chocolate chip cookies.",
   "text": "Mr. Benhamou looked at it. He shook his head. “No,” he said. “But this paper is very old. Ask somebody who has lived on Shabbos Street a long time.”\n\nDovid looked at the cookies by the counter. His mouth was watering. He could not look away. Mr. Benhamou smiled and gave each boy one.",
   "ask": {
    "q": "Dovid’s mouth was watering. What does that mean?",
    "choices": [
     "He really wanted a cookie.",
     "He was thirsty for water.",
     "He felt sick."
    ],
    "answer": "He really wanted a cookie.",
    "proof": [
     "He could not look away.",
     "Dovid looked at the cookies by the counter."
    ],
    "pickHint": "Is water really in his mouth? Read the next sentence. What can he not stop doing?",
    "hint": "Tap what Dovid could not stop doing.",
    "twin": {
     "text": "Yossi was dying to see the new puppy. He ran to the door and waited.",
     "q": "Yossi was dying to see the puppy. What does that mean?",
     "choices": [
      "He wanted to see it very much.",
      "He was tired from running to the door.",
      "He was afraid of the puppy."
     ],
     "answer": "He wanted to see it very much.",
     "proof": [
      "He ran to the door and waited."
     ],
     "hint": "Is Yossi really dying? Read what he did."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-math-pv0401-today.webp",
   "alt": "A boy on a step stool looks along a very long shelf of seforim while a smaller boy looks up in wonder.",
   "text": "Next they went to the shul. Rabbi Feld was in the library, putting seforim back on the shelf.\n\n“Rebbi, do you know who drew this map?” Naftali asked."
  },
  {
   "type": "page",
   "pic": "/pics/magnifying-glass-wooden-handle.webp",
   "alt": "A magnifying glass with a wooden handle.",
   "text": "Rabbi Feld held the map up to the window. “Look here,” he said. In the corner, in tiny letters, were two letters: Y. R.\n\n“Y. R.,” said Chaim slowly. “Who has the letters Y. R.?”\n\nNaftali felt his heart jump. He grinned and bounced on his toes. “My Zeidy’s name is Yaakov Rosen!” he said.",
   "ask": {
    "q": "Naftali felt his heart jump. What does that mean?",
    "choices": [
     "He felt a sudden thrill.",
     "He felt worried because the map was torn.",
     "He felt scared about the map."
    ],
    "answer": "He felt a sudden thrill.",
    "proof": [
     "He grinned and bounced on his toes."
    ],
    "pickHint": "A heart can’t really jump. Read what Naftali does next. How does he look?",
    "hint": "Tap what Naftali does with his face and feet.",
    "slot": "heart",
    "fill": "excited!",
    "twin": {
     "text": "When the mail came, Binyomin saw his name on a big box. His face lit up. “My new sefer is here!” he called.",
     "q": "His face lit up. What does that mean?",
     "choices": [
      "He looked very happy.",
      "His face shone like a lamp.",
      "He was scared of the big box."
     ],
     "answer": "He looked very happy.",
     "proof": [
      "“My new sefer is here!” he called."
     ],
     "hint": "A face can’t really light up. Read what he calls out. How does he sound?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-w13-g3u4-opener.webp",
   "alt": "Four boys watch their grandfather open an old clock full of brass gears in his workshop.",
   "text": "The boys ran all the way back to the workshop. Zeidy was fixing a tall clock.\n\n“Zeidy, did you draw this map?” Naftali asked.\n\nZeidy put down his tools. “I did,” he said. “A long time ago, when I was eight years old, just like you. My best friend and I drew it together. Then we each kept half.”"
  },
  {
   "type": "page",
   "pic": "/pics/t2c-rain-on-window.webp",
   "alt": "Raindrops on a window, with a pale sky behind.",
   "text": "“Who was your best friend?” asked Avi.\n\nZeidy looked out the window at the rain. He was lost in thought. “His name was Shmuel,” he said quietly. “His family moved away. I have not seen him in sixty years.”\n\nThe boys were quiet. Then Chaim said, “If Shmuel kept his half, maybe he still has it.”",
   "ask": {
    "q": "Zeidy was lost in thought. What does that mean?",
    "choices": [
     "He was thinking about his old friend.",
     "He could not find his way home.",
     "He was angry at the boys."
    ],
    "answer": "He was thinking about his old friend.",
    "proof": [
     "“His name was Shmuel,” he said quietly.",
     "I have not seen him in sixty years."
    ],
    "pickHint": "Can a person be lost in thought, like on a road? Read what he says next.",
    "hint": "Tap what Zeidy says about Shmuel.",
    "twin": {
     "text": "Mendy sat on the bus. His head was in the clouds. He did not hear Abba call his name.",
     "q": "His head was in the clouds. What does that mean?",
     "choices": [
      "He was not paying attention.",
      "His head was really up high.",
      "He was looking at the clouds."
     ],
     "answer": "He was not paying attention.",
     "proof": [
      "He did not hear Abba call his name."
     ],
     "hint": "Is his head really in the sky? Think about what Mendy is doing, or not doing."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-f-cast-zaidy.webp",
   "alt": "Zeidy, a smiling grandfather with a white beard, a black hat and a work apron.",
   "text": "Zeidy smiled his small smile again. He reached into his pocket and took out a tiny brass key.\n\n“Then you will need this,” he said."
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/card-filing-cabinet.webp",
   "alt": "A long wooden cabinet with many small drawers, each drawer with a metal handle and a paper name tag.",
   "q": "Was there a real cloud in Zeidy’s workshop? Say it with proof.",
   "answers": [
    {
     "t": "No. The cloud was only dust.",
     "ok": true
    },
    {
     "t": "Yes. A rain cloud came inside.",
     "why": "It was rainy outside, but the cloud came out of the old drawer."
    },
    {
     "t": "No. It was only the rain at the window.",
     "why": "There was rain outside, but the dust puffed out of the old drawer."
    }
   ],
   "proofs": [
    {
     "t": "The drawer flew open, and dust puffed up like a little cloud.",
     "ok": true,
     "why": "It tells what puffed up: dust. Like a cloud is a picture."
    },
    {
     "t": "It was a rainy Sunday on Shabbos Street.",
     "why": "That is the weather outside, not in the workshop."
    },
    {
     "t": "Tick, tick, tick, they all said together.",
     "why": "That is about the clocks, not the cloud."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You sorted the real words from the picture words!",
   "stamp": "Case closed!",
   "pic": "/pics/core-f-cast-chaim.webp",
   "alt": "Chaim, a tall boy with glasses and a kippah, hugging a book."
  },
  {
   "type": "case",
   "title": "New story: Zeidy stays home",
   "pic": "/pics/carpenter-tool-chest.webp",
   "alt": "A wooden tool chest with a saw, a wood plane and a hammer on top.",
   "text": "Zeidy was under the weather on Sunday. He stayed in bed with a cold. Naftali wanted to lend a hand. He swept the workshop floor for Zeidy.",
   "asks": [
    {
     "q": "Zeidy was under the weather. What does that mean?",
     "choices": [
      "He felt sick.",
      "He stood outside in the rain.",
      "He hid under an umbrella."
     ],
     "answer": "He felt sick.",
     "proof": [
      "He stayed in bed with a cold."
     ],
     "pickHint": "Is Zeidy really out in the weather? Read on.",
     "hint": "Tap the next sentence. Where is Zeidy, and why?",
     "slot": "weather",
     "icon": "what",
     "label": "under the weather:",
     "twin": {
      "text": "Pinny was feeling blue after his friend moved away. He sat alone at recess. He did not want to play.",
      "q": "Pinny was feeling blue. What does that mean?",
      "choices": [
       "He felt sad.",
       "His face turned blue.",
       "He was cold at recess."
      ],
      "answer": "He felt sad.",
      "proof": [
       "He sat alone at recess.",
       "He did not want to play."
      ],
      "hint": "Is Pinny really blue? Read on. What does he do?"
     }
    },
    {
     "q": "What does lend a hand mean?",
     "choices": [
      "help",
      "give away your hand",
      "wave hello"
     ],
     "answer": "help",
     "proof": [
      "He swept the workshop floor for Zeidy."
     ],
     "pickHint": "Did Naftali really give his hand away? What did he do?",
     "hint": "Tap what Naftali did for Zeidy.",
     "slot": "lend",
     "icon": "glass",
     "label": "lend a hand:",
     "twin": {
      "text": "Abba went to the store. He asked Levi to keep an eye on the baby. Levi stayed next to the crib and watched him.",
      "q": "What does keep an eye on mean?",
      "choices": [
       "take care of",
       "put your eye on it",
       "stay away from"
      ],
      "answer": "take care of",
      "proof": [
       "Levi stayed next to the crib and watched him."
      ],
      "hint": "Did Levi really put his eye on the baby? What did he do?"
     }
    }
   ],
   "more": [
    {
     "text": "Ari was all ears when Zeidy told stories. He sat still and listened to every word. At nine, Zeidy said it was time to hit the hay. Ari went up to bed.",
     "pic": "/pics/read-lit-storyteller-flashlight.webp",
     "alt": "On a stormy night, Zeidy shines a flashlight on a big book while his grandsons listen, wrapped in blankets.",
     "asks": [
      {
       "q": "Ari was all ears. What does that mean?",
       "choices": [
        "He listened closely.",
        "His ears grew very big.",
        "He covered his ears."
       ],
       "answer": "He listened closely.",
       "proof": [
        "He sat still and listened to every word."
       ],
       "pickHint": "Did Ari's ears really grow? Read on.",
       "hint": "Tap the next sentence. What did Ari do?",
       "slot": "weather",
       "icon": "what",
       "label": "all ears:"
      },
      {
       "q": "What does hit the hay mean?",
       "choices": [
        "go to sleep",
        "hit a pile of grass",
        "feed the horses"
       ],
       "answer": "go to sleep",
       "proof": [
        "Ari went up to bed."
       ],
       "pickHint": "Did Ari really hit hay? What did he do?",
       "hint": "Tap what Ari did at nine.",
       "slot": "lend",
       "icon": "glass",
       "label": "hit the hay:"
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
   "pic": "/pics/empty-classroom-desks.webp",
   "alt": "An empty classroom with rows of desks and chairs facing the board.",
   "picAfter": true,
   "text": "Chaim’s little brother was in hot water. He broke Ima’s vase and hid the pieces. Ima put the glue on the top shelf. Chaim had to stand on a chair to reach it. Later, Chaim said, “My math test was a breeze. I finished first, and I got every answer right.”",
   "asks": [
    {
     "q": "His brother was in hot water. What does that mean?",
     "choices": [
      "He was in trouble.",
      "He was washing the vase.",
      "He was hurt by the broken pieces."
     ],
     "answer": "He was in trouble.",
     "proof": [
      "He broke Ima’s vase and hid the pieces."
     ],
     "slot": "hot",
     "icon": "what",
     "label": "in hot water:"
    },
    {
     "q": "Ima put the glue on the top shelf. What do those words tell you?",
     "choices": [
      "The glue was really up high.",
      "Ima was keeping a secret.",
      "The glue was easy to get."
     ],
     "answer": "The glue was really up high.",
     "proof": [
      "Chaim had to stand on a chair to reach it."
     ],
     "slot": "shelf",
     "icon": "what",
     "label": "top shelf:"
    },
    {
     "q": "The math test was a breeze. What does that mean?",
     "choices": [
      "It was easy.",
      "He rushed, so he made mistakes.",
      "It was very hard."
     ],
     "answer": "It was easy.",
     "proof": [
      "I finished first, and I got every answer right."
     ],
     "slot": "breeze",
     "icon": "glass",
     "label": "a breeze:"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can tell words that mean just what they say from words that paint a picture!",
   "pic": "/pics/core-f-g2u1-opener.webp",
   "alt": "The four boys of the club work at a table in the workshop while Zeidy watches and smiles."
  }
 ],
 "next": [
  {
   "text": "Dovid hung on every word when Rabbi Feld told a story in class. He did not miss one word. Shimon said, “That story was over my head. I did not get it.”",
   "pic": "/pics/empty-classroom-desks.webp",
   "alt": "An empty classroom with rows of desks and chairs facing the board.",
   "asks": [
    {
     "q": "Dovid hung on every word. What does that mean?",
     "choices": [
      "He listened closely.",
      "He heard every noise in the room.",
      "He stopped listening to Rabbi Feld."
     ],
     "answer": "He listened closely.",
     "proof": [
      "He did not miss one word."
     ],
     "slot": "ears",
     "icon": "what",
     "label": "hung on every word:"
    },
    {
     "q": "The story was over his head. What does that mean?",
     "choices": [
      "It was too hard to understand.",
      "It was so long that he got bored.",
      "Shimon did not want to listen."
     ],
     "answer": "It was too hard to understand.",
     "proof": [
      "I did not get it."
     ],
     "slot": "head",
     "icon": "glass",
     "label": "over my head:"
    },
    {
     "q": "Rabbi Feld told a story in class. What do those words tell you?",
     "choices": [
      "He really told a story out loud.",
      "Shimon told the story to the class.",
      "The story went over the boys’ heads."
     ],
     "answer": "He really told a story out loud.",
     "proof": [
      "He did not miss one word.",
      "Dovid hung on every word when Rabbi Feld told a story in class."
     ],
     "slot": "told",
     "icon": "who",
     "label": "told a story:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0038",
   "text": "Text 1: The Moon\n\nThe moon goes around the earth about once a month. It has no air and no water. In 1969, astronauts walked on it.\n\nText 2: Why the Moon Shines\n\nThe moon makes no light of its own. Sunlight bounces off it. As it goes around the earth, we see more or less of its sunny side.",
   "pic": "/pics/moon-phases.webp",
   "alt": "Photos of the moon in a row, from a thin crescent to full and back.",
   "ask": {
    "q": "What is Text 1 mostly about?",
    "choices": [
     "Facts about the moon and a visit there",
     "How the moon gets its light",
     "The astronauts who walked on it in 1969"
    ],
    "answer": "Facts about the moon and a visit there",
    "proof": [
     [
      "no air and no water",
      "goes around the earth about once a month"
     ],
     [
      "astronauts walked on it"
     ]
    ],
    "pickHint": "One choice is Text 2's point. One is only one fact.",
    "hint": "You need two pieces: a fact about the moon, and the visit there.",
    "slot": "t1",
    "label": "Text 1",
    "icon": "who",
    "twin": {
     "text": "Ants live in big groups. Some ants dig rooms under the ground. Others go out to find food and carry it home.",
     "q": "What is this text mostly about?",
     "choices": [
      "Ants and the jobs they each do",
      "The rooms ants dig under the ground",
      "What ants like to eat best"
     ],
     "answer": "Ants and the jobs they each do",
     "proof": [
      "Ants live in big groups.",
      "Some ants dig rooms under the ground.",
      "Others go out to find food and carry it home."
     ],
     "hint": "Which choice fits all three sentences, not just one?"
    },
    "proofAll": true,
    "partNote": "Good. Now find the other piece."
   }
  },
  {
   "from": "T-0031",
   "text": "A maple tree cannot walk, so it sends its seeds away on wings. First, the seeds grow in pairs. In late spring, they dry out. Then the wind pulls them off.\n\nEach seed spins like a tiny helicopter. Because it spins, it falls slowly. The wind can carry it far away.",
   "pic": "/pics/maple-seeds-winged.webp",
   "alt": "A bunch of dry maple seeds with thin wings hanging from a twig.",
   "ask": {
    "q": "What problem do the wings solve?",
    "choices": [
     "It can't move, so its seeds have to travel.",
     "Its seeds dry out in late spring.",
     "The wind has to pull the seeds off the branch."
    ],
    "answer": "It can't move, so its seeds have to travel.",
    "proof": [
     "A maple tree cannot walk,"
    ],
    "pickHint": "Find the link word so in the first sentence. What comes before it is the cause.",
    "hint": "The part before so is the cause. What is the tree's problem?",
    "slot": "cause",
    "label": "Cause:",
    "icon": "what",
    "kind": "cause (link word: so)",
    "twin": {
     "text": "A baby bird cannot fly yet, so its father brings it food. He drops worms right into its open beak.",
     "q": "What problem does the father solve?",
     "choices": [
      "The baby can't go out to get food",
      "The worms are too big to eat",
      "The baby's beak is shut too tight to eat"
     ],
     "answer": "The baby can't go out to get food",
     "proof": [
      "A baby bird cannot fly yet,"
     ],
     "hint": "The part before so is the cause. What is the baby's problem?"
    }
   }
  },
  {
   "from": "T-0024",
   "text": "Moishe saw a robin on the fence every morning. “That bird is lazy,” he said. “It just sits there.” But the robin was not resting. It was watching the grass for worms. Each time a worm came up, the robin flew down fast and caught it.",
   "pic": "/pics/american-robin.webp",
   "alt": "A robin with an orange breast sits on a branch with red berries.",
   "ask": {
    "q": "How does Moishe see the robin?",
    "choices": [
     "As a bird that does nothing.",
     "As a quick hunter that catches worms.",
     "As a bird that is afraid of worms."
    ],
    "answer": "As a bird that does nothing.",
    "proof": [
     "It just sits there."
    ],
    "pickHint": "Read Moishe's words. What does he call the bird?",
    "hint": "Find what Moishe says the bird does all day.",
    "slot": "moishe",
    "icon": "who",
    "label": "Moishe thinks:",
    "twin": {
     "text": "Every day, the cat lay in the sun by the window. “That cat is bored,” said Zevi. “It never does a thing.” But its ears were up. It was listening for mice in the wall.",
     "q": "How does Zevi see the cat?",
     "choices": [
      "As a pet with nothing to do",
      "As a cat that hunts for mice",
      "As a cat that is too hot in the sun"
     ],
     "answer": "As a pet with nothing to do",
     "proof": [
      "“That cat is bored,”",
      "“It never does a thing.”"
     ],
     "hint": "Find Zevi's own words. What does he say the cat does?"
    }
   }
  }
 ]
}));
