/* v2/app/reading/t0006.js: Reading Grade 4, Review Room T-0006 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0006.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0006.L04', game: { game: 'word-tower', skill: 'RDG.RR0006.L04' } }, {
 "id": "rd-t0006",
 "rr": "T-0006",
 "version": 6,
 "skill": "I can prove my answer with details and examples from the text, both when the story says it outright and when I have to figure it out from clues.",
 "builds": [
  "Grade 2: READ.COMP.L03.05 Who, What, Where, When (T-0001)",
  "Grade 3: READ.COMP.L04.02 Prove It: Clock Tower (T-0003)",
  "READ.COMP.L05.05 Where Does the Answer Live?"
 ],
 "grade": "4",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-c45-b2-cover.webp",
   "alt": "Two camp boys stand on a high rock at dawn beside an orange poncho and an arrow of white stones.",
   "title": "Lost on the Ridge Trail",
   "say": "Bunk Daled is going on the big hike. A real reader proves what happened. Read chapters 1 and 2. Prove what happened with the story's words.",
   "button": "Open the story"
  },
  {
   "type": "tip",
   "say": "How to prove it",
   "rows": [
    {
     "slot": "what",
     "say": "Say your answer. Then find the sentence that makes it TRUE, not one that only sounds the same."
    },
    {
     "slot": "glass",
     "say": "Some answers the story says right out. Others it shows: a clue, plus what you know."
    },
    {
     "slot": "who",
     "say": "Then say it: my answer, because the text says..."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-compass-rope-old-map.webp",
   "alt": "A brass compass and a coil of rope on an old map."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 3",
   "pic": "/pics/aquarium-with-plants.webp",
   "text": "“Maybe the cat ate a fish,” said Leib. Abba counted the fish in the tank. Four fish, the same as this morning. All four were swimming.",
   "ask": {
    "q": "Was Leib right?",
    "choices": [
     "No. Nothing happened to the fish.",
     "Yes. The cat ate one fish.",
     "We can't tell. Nobody looked."
    ],
    "answer": "No. Nothing happened to the fish.",
    "proof": [
     "Four fish, the same as this morning."
    ],
    "pickHint": "Maybe means a guess. Did Abba count the fish?",
    "hint": "A guess is not proof. Find the sentence that tells how many fish there were before and now.",
    "showWhy": "Four fish, the same as this morning. So no fish was gone. Leib only guessed.",
    "kind": "review: know or guess"
   },
   "alt": "A fish tank with green water plants and small fish.",
   "picAfter": true
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-cast-tzvi.webp",
   "alt": "Tzvi Hirsch Gold, a boy in a kippah and a green apron, smiling with his hands on his hips.",
   "text": "The bugle at Camp Pine Lake blew at seven o'clock, the way it did every morning. But on Monday, Tzvi Hirsch Gold was already awake. He was already dressed. He had already laced his sneakers twice. \"Get up, Avrumi,\" he said, shaking the top bunk. \"Today is the hike!\"",
   "say": "Watch me prove it. My answer: Tzvi Hirsch can't wait for the hike.",
   "demo": [
    {
     "say": "Is this proof? The bugle blew at seven. It is true, but it does not show how he feels. Not proof.",
     "mark": "The bugle at Camp Pine Lake blew at seven o'clock,",
     "no": true
    },
    {
     "say": "He was awake and dressed before the bugle even blew. That shows something!",
     "mark": "already awake.|already dressed."
    },
    {
     "say": "And he laced his sneakers twice. Nobody does that unless he is ready to go.",
     "mark": "laced his sneakers twice."
    },
    {
     "say": "So: Tzvi Hirsch can't wait, because the text says he was dressed and laced his sneakers twice before the bugle.",
     "mark": "already dressed.|laced his sneakers twice."
    }
   ],
   "fill": {
    "slot": "tzvi",
    "with": "can't wait"
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-cast-avrumi.webp",
   "alt": "Avrumi Katz, a boy in a kippah and glasses, holding a green notebook.",
   "text": "Avrumi sighed and reached under his pillow for his notebook. Tzvi Hirsch ran everywhere. He ran to the lake, he ran to the dining room, and once he had run straight into the flagpole. Avrumi did not run. Avrumi looked.",
   "ask": {
    "q": "What kind of boy is Avrumi?",
    "choices": [
     "He takes his time and notices things.",
     "He is always in a hurry.",
     "He is lazy and slow to get going."
    ],
    "answer": "He takes his time and notices things.",
    "proof": [
     "Avrumi did not run.",
     "Avrumi looked."
    ],
    "pickHint": "The story puts the two boys side by side. Tzvi Hirsch runs. What does Avrumi do?",
    "hint": "The story compares the boys. Find what Avrumi does instead of what Tzvi Hirsch does.",
    "slot": "avrumi",
    "fill": "looks carefully",
    "kind": "inference + proof (trap: he sighed, so 'lazy')",
    "showWhy": "Avrumi did not run. He looked. So he takes his time and notices things.",
    "twin": {
     "text": "At recess, Dov ran to the ball. Moshe ran to the swings. Ezra knelt by the fence and watched a line of ants for a long time.",
     "q": "What kind of boy is Ezra?",
     "choices": [
      "He takes his time and notices small things.",
      "He is always in a hurry.",
      "He is tired and wants to sit by the fence to rest."
     ],
     "answer": "He takes his time and notices small things.",
     "proof": [
      "Ezra knelt by the fence and watched a line of ants for a long time."
     ],
     "hint": "Compare the boys. Find what Ezra does that the others do not."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-log-cabin-in-forest.webp",
   "alt": "A small log cabin among tall trees in a green forest.",
   "text": "Through the screen window, he looked at the sky. It was pale blue, with a few small puffy clouds over the lake, like cotton balls. He drew three little clouds in the corner of the page and wrote: Monday, 7:05. Small clouds.",
   "ask": {
    "q": "What was the weather when the day began?",
    "choices": [
     "Mostly blue sky, with just a few puffs",
     "Cloudy over the whole sky",
     "Bright blue with no clouds at all"
    ],
    "answer": "Mostly blue sky, with just a few puffs",
    "proof": [
     "It was pale blue, with a few small puffy clouds over the lake, like cotton balls."
    ],
    "pickHint": "Weather words are about the sky. What did Avrumi see when he looked up?",
    "hint": "Find the words that tell what the sky looked like in the morning.",
    "kind": "right there, other words",
    "showWhy": "A pale blue sky with a few small puffy clouds is a clear morning with a few clouds.",
    "twin": {
     "text": "Shmuel woke up early on the day of the trip. He looked out the window. The sky was bright blue from end to end. Not one leaf moved on the big oak tree.",
     "q": "What was the weather when the day began?",
     "choices": [
      "Clear and still",
      "Clear, but windy",
      "Cloudy, but still"
     ],
     "answer": "Clear and still",
     "proof": [
      [
       "The sky was bright blue from end to end."
      ],
      [
       "Not one leaf moved on the big oak tree."
      ]
     ],
     "hint": "Find the words about the sky. Then find the words about the leaves.",
     "proofAll": true
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-cover.webp",
   "alt": "Two boys stand on a big mountain rock at sunrise.",
   "text": "He held up a second finger.\n\n\"Two. Follow the blue marks. Every trail here has its own color, painted on the trees. Ridge Trail is blue. As long as you can see a blue mark, you are not lost.\"\n\nHe held up a third finger.\n\n\"Three. If you are ever in trouble, blow your whistle three times. Three blasts means: I need help.\"",
   "ask": {
    "q": "How can a hiker tell he is still on the right path?",
    "choices": [
     "He can still spot the trail's paint.",
     "Reb Akiva holds up three fingers for him.",
     "He hears three whistle blasts."
    ],
    "answer": "He can still spot the trail's paint.",
    "proof": [
     "As long as you can see a blue mark, you are not lost."
    ],
    "pickHint": "Reb Akiva gives rules with numbers. Which rule is about not getting lost?",
    "hint": "Find the rule about getting lost. What must you be able to see?",
    "showWhy": "Rule two: as long as you can see a blue mark, you are not lost.",
    "kind": "right there, other words",
    "twin": {
     "text": "Before the swim, the lifeguard gave one rule. “Stay inside the ropes,” he said. “If you can touch a rope, you are in the safe part of the lake.”",
     "q": "How can a swimmer tell he is still safe?",
     "choices": [
      "He is close enough to grab a line.",
      "He can see the lifeguard from the water.",
      "He stays near the other swimmers."
     ],
     "answer": "He is close enough to grab a line.",
     "proof": [
      "“If you can touch a rope, you are in the safe part of the lake.”"
     ],
     "hint": "Find the rule. What must a swimmer be able to touch?"
    }
   },
   "title": "Reb Akiva gives the trail rules."
  },
  {
   "type": "page",
   "pic": "/pics/w48-notebook-clues.webp",
   "alt": "A spiral notebook with pencil sketches of footprints, a key and a little map.",
   "text": "He drew the trail as a wiggly line in his notebook, with a little star at every split. Nosson Abergel walked next to him. \"Why do you draw every turn?\" he asked. \"So I know how to get back,\" said Avrumi. \"But Reb Akiva knows how to get back.\" Avrumi shrugged. \"It's good to know anyway.\"",
   "ask": {
    "q": "What does Avrumi's map show about him?",
    "choices": [
     "He plans ahead, in case something goes wrong.",
     "He is lost and needs the map now.",
     "He doesn't trust Reb Akiva."
    ],
    "answer": "He plans ahead, in case something goes wrong.",
    "proof": [
     "“So I know how to get back,” said Avrumi.",
     "“It's good to know anyway.”"
    ],
    "pickHint": "Nosson says Reb Akiva knows the way. Does Avrumi stop drawing? What does he say?",
    "hint": "Avrumi's own words tell why he draws. Find what he says.",
    "kind": "inference + proof (trap: doesn't trust)",
    "showWhy": "He draws so he knows the way back, even though Reb Akiva knows it. That is planning ahead.",
    "twin": {
     "text": "Before the long drive, Pinny packed two extra snacks and a bottle of water. “We will stop for lunch,” said his brother. “I know,” said Pinny. “But what if we get stuck in traffic?”",
     "q": "What do the snacks show about Pinny?",
     "choices": [
      "He gets ready for what might go wrong.",
      "He is very hungry right now.",
      "He does not like the lunch stop."
     ],
     "answer": "He gets ready for what might go wrong.",
     "proof": [
      "“But what if we get stuck in traffic?”"
     ],
     "hint": "Pinny's own words tell why he packs. Find what he asks."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch1.webp",
   "alt": "A counselor and a line of camp boys stand by a creek. One boy points at a huge cloud with a flat top.",
   "text": "In the morning, the clouds had been small and round. Now they had grown. One big cloud in the west had been puffing up all through lunch. Its bottom was dark gray. The top of the giant cloud was no longer round. It had spread out flat and wide, like a table. Avrumi remembered what his Abba had told him last fall. A cloud with a flat top means trouble is coming.",
   "ask": {
    "q": "What warned Avrumi that a storm was on its way?",
    "choices": [
     "The big cloud changed shape.",
     "The clouds were small and round.",
     "The bottom of the cloud was dark gray."
    ],
    "answer": "The big cloud changed shape.",
    "proof": [
     "The top of the giant cloud was no longer round.",
     "It had spread out flat and wide, like a table.",
     "A cloud with a flat top means trouble is coming."
    ],
    "pickHint": "Compare the clouds in the morning with the cloud now. What changed?",
    "hint": "Compare the morning clouds with the cloud now. Then find what Abba taught him.",
    "slot": "sign",
    "fill": "a flat-topped cloud",
    "kind": "right there + inference (trouble = storm)",
    "showWhy": "The cloud's top went flat, and Abba said a flat top means trouble.",
    "twin": {
     "text": "The pond was hard and white in the morning. By noon the sun was warm. Gedalya saw dark cracks spread across the ice. Water pooled on top. Rebbe had said, “Dark cracks mean the ice is melting.”",
     "q": "What warned Gedalya that the ice was not safe?",
     "choices": [
      "The ice was starting to melt.",
      "The pond was white in the morning.",
      "The water was very cold."
     ],
     "answer": "The ice was starting to melt.",
     "proof": [
      "Gedalya saw dark cracks spread across the ice.",
      "Rebbe had said, “Dark cracks mean the ice is melting.”"
     ],
     "hint": "Compare the ice in the morning with the ice at noon. Then find what Rebbe said."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch1.webp",
   "alt": "A counselor and a line of camp boys stand by a creek. One boy points at a huge cloud with a flat top.",
   "text": "Then a breeze came across the creek. It was a cool breeze, much cooler than the air had been all day. Reb Akiva's face changed. He stopped smiling. He put his whistle in his mouth and blew one short blast, the signal for \"line up\". \"Packs on,\" he said. \"We are not going to Eagle Rock today.\"",
   "ask": {
    "q": "How did Reb Akiva feel when the cool breeze came?",
    "choices": [
     "Worried about his boys",
     "Angry at the boys",
     "Cold from the cool breeze"
    ],
    "answer": "Worried about his boys",
    "proof": [
     [
      "Reb Akiva's face changed.",
      "He stopped smiling."
     ],
     [
      "“Packs on,” he said.",
      "“We are not going to Eagle Rock today.”"
     ]
    ],
    "pickHint": "Look at his face. Then look at what he tells the boys to do.",
    "hint": "One clue is his face. The other is what he decides. Tap one of each.",
    "kind": "inference + proof",
    "showWhy": "He stopped smiling and turned the boys back. He was worried about them.",
    "twin": {
     "text": "Abba read the letter. He stopped smiling. He sat down slowly and held his head in his hands.",
     "q": "How did Abba feel about the letter?",
     "choices": [
      "Upset by the news",
      "Tired, so he sat down to rest",
      "Puzzled, so he read it again"
     ],
     "answer": "Upset by the news",
     "proof": [
      [
       "He stopped smiling."
      ],
      [
       "He sat down slowly and held his head in his hands."
      ]
     ],
     "hint": "Feelings show in faces and in what people do. Tap one of each.",
     "proofAll": true
    },
    "proofAll": true
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch1.webp",
   "alt": "A counselor and a line of camp boys stand by a creek. One boy points at a huge cloud with a flat top.",
   "text": "Then they heard it. Far away, low and long, like a heavy table being dragged across a floor upstairs. Thunder. Reb Akiva stopped. \"Boys,\" he said, \"when we hear thunder, there is a bracha. Say it with me.\" Tzvi Hirsch said it loudly. Saying it loudly made him feel a little less nervous.",
   "ask": {
    "q": "Why did Tzvi Hirsch say the bracha so loudly?",
    "choices": [
     "It helped him feel braver.",
     "Reb Akiva told him to say it loudly.",
     "The thunder was very loud."
    ],
    "answer": "It helped him feel braver.",
    "proof": [
     "Saying it loudly made him feel a little less nervous."
    ],
    "pickHint": "The story tells why right out. Find the sentence about how he felt.",
    "hint": "Find what saying it loudly did for him.",
    "kind": "right there (said outright)",
    "showWhy": "Saying it loudly made him less nervous: braver.",
    "twin": {
     "text": "The classroom was dark during the fire drill. Meir hummed a niggun softly. Humming made the dark feel less scary to him.",
     "q": "Why did Meir hum in the dark?",
     "choices": [
      "It calmed his fear.",
      "The teacher asked him to hum.",
      "He was practicing for a concert."
     ],
     "answer": "It calmed his fear.",
     "proof": [
      "Humming made the dark feel less scary to him."
     ],
     "hint": "Find what humming did for him."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-cast-tzvi.webp",
   "alt": "Tzvi Hirsch Gold, a boy in a kippah and a green apron, smiling with his hands on his hips.",
   "text": "It was not just any cap. It was red, with a gold letter G on the front, for Gold's Bakery. His father had given it to him on the last day of school. His father had worn it himself when he was a boy. Tzvi Hirsch wore it every single day of camp, even on Shabbos afternoon, when everybody teased him about it.",
   "ask": {
    "q": "Why might the cap matter so much to Tzvi Hirsch?",
    "choices": [
     "It ties him to his family.",
     "Everybody teased him about it.",
     "It was a prize from the bakery."
    ],
    "answer": "It ties him to his family.",
    "proof": [
     "His father had given it to him on the last day of school.",
     "His father had worn it himself when he was a boy."
    ],
    "pickHint": "Where did the cap come from? Who wore it before him?",
    "hint": "Find who gave him the cap, and who wore it first.",
    "kind": "inference + proof",
    "showWhy": "His father gave it to him and wore it as a boy. It is from the family bakery.",
    "twin": {
     "text": "Leib kept the old wooden spoon in a drawer by itself. It was his Zeidy's. Zeidy had stirred the cholent with it every Friday.",
     "q": "Why does the spoon matter to Leib?",
     "choices": [
      "It reminds him of someone he loves.",
      "It is kept in a drawer by itself.",
      "It makes the best cholent."
     ],
     "answer": "It reminds him of someone he loves.",
     "proof": [
      "It was his Zeidy's.",
      "Zeidy had stirred the cholent with it every Friday."
     ],
     "hint": "Find where the spoon came from, and who used it."
    }
   },
   "title": "Tzvi Hirsch's cap"
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch2.webp",
   "alt": "A boy in a green apron slides down a steep, rainy slope after a red cap.",
   "text": "A gust came roaring up the slope. It snatched the cap right off his head. The cap tumbled once in the air, landed on the slope, and rolled away down the hill like a red wheel, bouncing between the bushes. \"My cap!\" yelled Tzvi Hirsch. And without one more word, he ran after it.",
   "ask": {
    "q": "What does this show again about Tzvi Hirsch?",
    "choices": [
     "He rushes before he stops to think.",
     "He stops and looks before he moves.",
     "He does not care much about his things."
    ],
    "answer": "He rushes before he stops to think.",
    "proof": [
     "And without one more word, he ran after it."
    ],
    "pickHint": "Remember the start: Tzvi Hirsch ran everywhere. Is this the same boy?",
    "hint": "Look at what he does the second the cap flies. Does he stop, or go?",
    "kind": "inference across chapters",
    "showWhy": "He ran after it without a word, just like he runs everywhere.",
    "twin": {
     "text": "Yehuda always counts his change twice. At the store, the man gave him two coins. Yehuda stopped. He counted them once, then once again, before he left.",
     "q": "What does this show again about Yehuda?",
     "choices": [
      "He checks things with care.",
      "He counts his change only once.",
      "He never looks at his money."
     ],
     "answer": "He checks things with care.",
     "proof": [
      "Yehuda always counts his change twice.",
      "He counted them once, then once again, before he left."
     ],
     "hint": "What does he always do? Does he do it here?"
    }
   },
   "picAfter": true
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/core-c45-b2-ch2.webp",
   "alt": "A boy in a green apron slides down a steep, rainy slope after a red cap.",
   "q": "What kind of boy is Tzvi Hirsch? Say it with proof.",
   "answers": [
    {
     "t": "Tzvi Hirsch rushes in without stopping to think",
     "ok": true
    },
    {
     "t": "Tzvi Hirsch takes his time and looks",
     "why": "That is Avrumi, not Tzvi Hirsch."
    },
    {
     "t": "Tzvi Hirsch does not care about his cap",
     "why": "He ran after it, so he cares a lot."
    }
   ],
   "proofs": [
    {
     "t": "And without one more word, he ran after it.",
     "ok": true,
     "why": "He ran before he thought."
    },
    {
     "t": "His father had given it to him on the last day of school.",
     "why": "True, but it shows why the cap matters, not how he acts."
    },
    {
     "t": "Avrumi did not run. Avrumi looked.",
     "why": "That is about Avrumi."
    }
   ]
  },
  {
   "type": "solved",
   "say": "File complete!",
   "pic": "/pics/core-c45-b2-ch3.webp",
   "alt": "Two boys in rain ponchos crouch on their packs in the rain. Lightning flashes far off."
  },
  {
   "type": "case",
   "title": "New case: The Snow Day",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A father in a black hat shovels snowy front steps. A boy watches from the window.",
   "unseen": true,
   "text": "The snow had stopped by morning. Every rowhouse on the block was buried up to its windows. Shimon watched from the window as Abba shoveled the front steps, his breath puffing like a kettle. Then Shimon pulled on two pairs of socks and ran out to help. Next door, old Mr. Bloom stood in his doorway with his cane, looking at his steps. Shimon looked at Abba. Abba nodded. Shimon carried his shovel next door and started on the first step.",
   "asks": [
    {
     "q": "How did Shimon feel about the work outside?",
     "choices": [
      "He was eager to help.",
      "He was cold and wanted to stay in.",
      "He was watching Abba, not helping."
     ],
     "answer": "He was eager to help.",
     "proof": [
      "Then Shimon pulled on two pairs of socks and ran out to help."
     ],
     "pickHint": "What did Shimon do once he saw Abba working? Slowly or fast?",
     "hint": "Actions show feelings. What did Shimon do, and how fast?",
     "slot": "feel",
     "label": "Shimon felt:",
     "icon": "who",
     "kind": "inference + proof",
     "showWhy": "He got ready and ran out to help. He was eager.",
     "twin": {
      "text": "Mendy saw Zeidy raking the big yard. He dropped his book on the couch. He grabbed his coat and raced outside to get a rake.",
      "q": "How did Mendy feel about helping Zeidy?",
      "choices": [
       "He was eager to help.",
       "He wanted to keep reading.",
       "He was too tired to rake."
      ],
      "answer": "He was eager to help.",
      "proof": [
       "He grabbed his coat and raced outside to get a rake."
      ],
      "hint": "Actions show feelings. What did Mendy do, and how fast?"
     }
    },
    {
     "q": "What made Shimon carry his shovel to the neighbor's house?",
     "choices": [
      "He saw a neighbor who needed help.",
      "Mr. Bloom called him over to help.",
      "His own steps were already finished."
     ],
     "answer": "He saw a neighbor who needed help.",
     "proof": [
      "Next door, old Mr. Bloom stood in his doorway with his cane, looking at his steps."
     ],
     "pickHint": "Did Mr. Bloom say anything? Look at what he holds and what he looks at.",
     "hint": "Clue plus what you know: what can an old man with a cane do on snowy steps?",
     "slot": "why",
     "label": "Why he went:",
     "icon": "glass",
     "kind": "inference (clue + what I know); trap: called him over",
     "showWhy": "An old man with a cane cannot shovel snow. Shimon saw that and went to help.",
     "twin": {
      "text": "Down the block, an old man stood by his car. His hand was in a big cast. A big box of food sat on the curb next to him. Ari walked over and picked up the box.",
      "q": "What made Ari pick up the box?",
      "choices": [
       "He saw a man who could not lift it.",
       "The man asked Ari to carry it.",
       "Ari wanted to see what kind of food was in it."
      ],
      "answer": "He saw a man who could not lift it.",
      "proof": [
       "His hand was in a big cast.",
       "A big box of food sat on the curb next to him."
      ],
      "hint": "Did the man ask for help? Look at what is wrong with his hand."
     }
    }
   ],
   "more": [
    {
     "text": "The wind had blown all night. By morning, wet leaves covered every yard on the block. Yitzy watched from the window as Abba raked the front path. Then Yitzy put down his game, grabbed his gloves and ran out to help. Next door, old Mr. Gold stood on his porch with a cane, looking at the leaves on his steps. Yitzy looked at Abba. Abba nodded. Yitzy carried his rake next door and started on the top step.",
     "pic": "/pics/ws-w-rake.webp",
     "alt": "A garden rake with a wooden handle.",
     "asks": [
      {
       "q": "How did Yitzy feel about the work outside?",
       "choices": [
        "He was eager to help.",
        "He wanted to stay in and play.",
        "He was watching Abba, not helping."
       ],
       "answer": "He was eager to help.",
       "proof": [
        "Then Yitzy put down his game, grabbed his gloves and ran out to help."
       ],
       "pickHint": "What did Yitzy do once he saw Abba working? Slowly or fast?",
       "hint": "Actions show feelings. What did Yitzy do, and how fast?",
       "slot": "feel",
       "icon": "who",
       "label": "Shimon felt:",
       "kind": "inference + proof"
      },
      {
       "q": "What made Yitzy carry his rake to the neighbor's house?",
       "choices": [
        "He saw a neighbor who needed help.",
        "Mr. Gold called him over to help.",
        "His own path was already clean."
       ],
       "answer": "He saw a neighbor who needed help.",
       "proof": [
        "Next door, old Mr. Gold stood on his porch with a cane, looking at the leaves on his steps."
       ],
       "pickHint": "Did Mr. Gold say anything? Look at what he holds and what he looks at.",
       "hint": "Clue plus what you know: what can an old man with a cane do on wet, leafy steps?",
       "slot": "why",
       "icon": "glass",
       "label": "Why he went:",
       "kind": "inference (clue + what I know); trap: called him over"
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
   "title": "Last case. You do it alone!",
   "pic": "/pics/core-c45-p-spell.webp",
   "alt": "Two boys stand at microphones on a school stage. Rebbeim sit at a judges' table. Boys watch from the seats.",
   "picAfter": true,
   "unseen": true,
   "text": "Only two boys were left on the stage. Yossi held the microphone with both hands. Last night he had practiced until his Ima turned off the light. Then he had whispered the hard words in bed in the dark. The judge read his word: \"neighbor.\"\n\nYossi closed his eyes for a second. Then he spelled it slowly, one letter at a time. The judge smiled and nodded. In the third row, Yossi's little brother jumped up and clapped so hard that his kippah fell off.",
   "asks": [
    {
     "q": "Did Yossi get ready for the contest?",
     "choices": [
      "Yes, he worked hard to prepare.",
      "No, he went to sleep when Ima turned off the light.",
      "Yes, but Ima made him practice."
     ],
     "answer": "Yes, he worked hard to prepare.",
     "proof": [
      "Last night he had practiced until his Ima turned off the light.",
      "Then he had whispered the hard words in bed in the dark."
     ],
     "slot": "prep",
     "label": "Ready?",
     "icon": "what",
     "kind": "inference + proof"
    },
    {
     "q": "Was the word an easy one for Yossi?",
     "choices": [
      "No, he had to slow down and think.",
      "No, he did not know the word at all.",
      "Yes, he said it fast without thinking."
     ],
     "answer": "No, he had to slow down and think.",
     "proof": [
      "Yossi closed his eyes for a second.",
      "Then he spelled it slowly, one letter at a time."
     ],
     "slot": "think",
     "label": "Easy word?",
     "icon": "glass",
     "kind": "inference + proof (trap: did not know it)"
    },
    {
     "q": "How did Yossi's little brother feel when the judge nodded?",
     "choices": [
      "He was thrilled for Yossi.",
      "He was embarrassed that his kippah fell off.",
      "He was jumping up to see the judge better."
     ],
     "answer": "He was thrilled for Yossi.",
     "proof": [
      "In the third row, Yossi's little brother jumped up and clapped so hard that his kippah fell off."
     ],
     "slot": "fam",
     "label": "His brother:",
     "icon": "who",
     "kind": "inference (brother = family) + proof"
    },
    {
     "q": "The story never says Yossi spelled it right. How do you figure it out?",
     "choices": [
      "The person checking looked pleased, so he was right.",
      "He closed his eyes, so he knew he was right.",
      "His brother clapped, so the word was easy."
     ],
     "answer": "The person checking looked pleased, so he was right.",
     "proof": [
      "The judge smiled and nodded."
     ],
     "slot": "right",
     "label": "Said or figured out?",
     "icon": "glass",
     "kind": "outright vs inferred + proof"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can prove it from the text!",
   "pic": "/pics/core-c45-b2-ch10.webp",
   "alt": "A boy tells a story at a night campfire while a man holds up a red cap. A brown dog rests nearby."
  }
 ],
 "next": [
  {
   "text": "It was after nine at night, but the sukkah was still only two walls. Abba stood on the ladder with the drill. Meir held the long white panel steady, even though his arms were shaking.\n\n\"You can rest,\" said Abba.\n\n\"I'm fine,\" said Meir, and he held on. When the last screw went in, Meir let go and shook out his arms. Then he grinned up at the stars through the bare roof.",
   "pic": "/pics/core-c45-p-sukkah.webp",
   "alt": "At night, a father on a ladder drills a sukkah panel while a boy holds the panel. A lantern glows on a table.",
   "asks": [
    {
     "q": "Was the job hard work for Meir?",
     "choices": [
      "Yes, but he kept going.",
      "No, he said he was fine.",
      "Yes, so he stopped to rest."
     ],
     "answer": "Yes, but he kept going.",
     "proof": [
      "Meir held the long white panel steady, even though his arms were shaking.",
      "\"I'm fine,\" said Meir, and he held on."
     ],
     "slot": "hard",
     "label": "Hard work?",
     "icon": "what"
    },
    {
     "q": "How did Meir feel when the last screw went in?",
     "choices": [
      "Happy that the job was done",
      "Tired, because his arms were shaking",
      "Annoyed that it took so long"
     ],
     "answer": "Happy that the job was done",
     "proof": [
      "Then he grinned up at the stars through the bare roof."
     ],
     "slot": "feel",
     "label": "Meir felt:",
     "icon": "who"
    },
    {
     "q": "Which one does the story say right out, with no figuring?",
     "choices": [
      "The work was going on very late.",
      "Meir did not want to let his father down.",
      "Meir was too stubborn to ask for a rest."
     ],
     "answer": "The work was going on very late.",
     "proof": [
      "It was after nine at night, but the sukkah was still only two walls."
     ],
     "slot": "out",
     "label": "Said out loud:",
     "icon": "glass"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0045",
   "text": "Zeidy was under the weather on Sunday. He stayed in bed with a cold. Naftali wanted to lend a hand. He swept the workshop floor for Zeidy.",
   "pic": "/pics/carpenter-tool-chest.webp",
   "alt": "A wooden tool chest with a saw, a wood plane and a hammer on top.",
   "ask": {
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
   }
  },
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
  }
 ]
}));
