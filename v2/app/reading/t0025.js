/* v2/app/reading/t0025.js: Reading Grade 4, Review Room T-0025 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0025.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0025.L04', game: { game: 'word-tower', skill: 'RDG.RR0025.L04' } }, {
 "id": "rd-t0025",
 "rr": "T-0025",
 "version": 6,
 "skill": "I can tell if a story is told in first person or third person, and explain what that teller can and cannot let me know.",
 "builds": [
  "T-0024 (Grade 3, new): my point of view and the narrator's",
  "READ.LIT.L05.02 Who's Telling? (1.0): first and third person by the clue words"
 ],
 "grade": "4",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-c45-b2-cover.webp",
   "alt": "Two boys stand on a mountain rock at dawn beside an orange poncho and a big arrow of white stones.",
   "title": "Lost on the Ridge Trail: two tellings",
   "say": "Tzvi Hirsch and Avrumi were lost all night on a mountain. Now they are found. Read the rescue told twice: by Tzvi Hirsch, and from outside. Which teller knows more?",
   "button": "Open the case"
  },
  {
   "type": "tip",
   "say": "Who is telling, and what can he know?",
   "rows": [
    {
     "slot": "who",
     "say": "First person: the teller is IN the story. He says I, me, my, we."
    },
    {
     "slot": "what",
     "say": "A first-person teller knows only what he saw, heard and felt himself."
    },
    {
     "slot": "where",
     "say": "Third person: the teller is outside. He says he, they and names, and he can go to other places and into other people's heads."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-hand-writes-in-notebook.webp",
   "alt": "A hand writes with a pen in an open notebook."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 3",
   "pic": "/pics/diamond-kite-in-sky.webp",
   "alt": "A kite flies high in a blue sky.",
   "picAfter": true,
   "text": "“My kite is no good,” said Yehuda. “It will never fly.” He dropped it on the grass. Then the wind came. Noam picked up the kite and let out the string. Up it went, high over the trees.",
   "ask": {
    "q": "Yehuda thinks his kite is no good. What do the clues show?",
    "choices": [
     "The kite flies fine in the wind",
     "Yehuda is right: it can never fly",
     "Noam drops it on the grass too"
    ],
    "answer": "The kite flies fine in the wind",
    "proof": [
     "Up it went, high over the trees."
    ],
    "pickHint": "Yehuda has his view. Now look at what happens when the wind comes.",
    "hint": "Skip Yehuda's words. Find what the kite does after Noam picks it up.",
    "showWhy": "Yehuda thought it would never fly. The clues show it flew high.",
    "kind": "review: a character's view and what the narrator shows (Grade 3)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-cast-tzvi.webp",
   "alt": "Tzvi Hirsch Gold, a boy in a kippah and a green apron, smiling with his hands on his hips.",
   "text": "Tuesday night, Camp Pine Lake. Written in my camp notebook, by Tzvi Hirsch Gold, Bunk Daled.\n\nReb Akiva says that when something big happens to you, you should write it down while you still remember it. So I am writing it down. My hand is still a little shaky, so if this is messy, that is why.\n\nThis is my side of the story. I can only tell what I saw and heard and felt. There is a lot I do not know yet. I will get to that.",
   "say": "Watch me find the teller.",
   "demo": [
    {
     "say": "Who is telling? He writes his own name at the top. It is Tzvi Hirsch's notebook.",
     "mark": "Written in my camp notebook"
    },
    {
     "say": "Clue words: I, my, me. The teller is inside the story. That is first person.",
     "mark": "So I am writing it down|My hand is still a little shaky"
    },
    {
     "say": "He even tells us his limit: only what he saw, heard and felt.",
     "mark": "I can only tell what I saw and heard and felt"
    },
    {
     "say": "So as I read, I'll ask: how does he know that? And what is he missing?",
     "mark": "There is a lot I do not know yet"
    }
   ],
   "fill": {
    "slot": "teller",
    "with": "Tzvi Hirsch: I"
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch8.webp",
   "alt": "A big brown search dog licks a laughing boy lying on a rock. Another boy kneels nearby, and a ranger in a green hat runs out of the trees.",
   "text": "The first thing I remember is the dog. She came flying out of the bushes like a brown rocket and ran straight across our stone arrow. She knocked me right over. I was lying flat on my back on the rock, and she was standing on my chest, licking my whole face, my nose, my ears, everything. I was laughing and crying at the same time, and I did not even care that Avrumi could see me crying.",
   "ask": {
    "q": "Who is telling this part, and how can you tell?",
    "choices": [
     "Tzvi Hirsch, inside the story: first person",
     "Someone outside the story, watching: third person",
     "Avrumi, who saw the dog knock his friend over: first person"
    ],
    "answer": "Tzvi Hirsch, inside the story: first person",
    "proof": [
     "She knocked me right over",
     "I was laughing and crying at the same time",
     "The first thing I remember is the dog.",
     "I was lying flat on my back on the rock",
     "ran straight across our stone arrow"
    ],
    "pickHint": "Who is the dog licking? Who says \"me\"?",
    "hint": "Tap a place where the teller says I or me.",
    "kind": "first person: clue words",
    "twin": {
     "text": "The bus stopped short, and my lunch bag flew off the seat. I grabbed for it and missed. Eli laughed so hard he fell into the aisle. I laughed too, even with my sandwich on the floor.",
     "q": "Who is telling this part, and how can you tell?",
     "choices": [
      "A boy on the bus, in first person",
      "Someone outside the bus, in third person",
      "Eli, who laughed the hardest, in first person"
     ],
     "answer": "A boy on the bus, in first person",
     "proof": [
      "The bus stopped short, and my lunch bag flew off the seat.",
      "I grabbed for it and missed.",
      "I laughed too, even with my sandwich on the floor."
     ],
     "hint": "Look at the words the teller uses for himself. Is he in the story, or watching from outside?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch8-wide.webp",
   "alt": "A ranger in a green hat with a radio on his shoulder comes out of the trees toward two boys and a dog on a rock.",
   "text": "Then a man came out of the trees. He was tall, with a gray beard and a green ranger hat, and a radio on his shoulder. He was breathing hard, like he had been running uphill for a long time. He probably had been.\n\n\"Scout, sit,\" he said. The dog sat, right on my stomach. That is when I found out her name was Scout.",
   "ask": {
    "q": "Why does Tzvi Hirsch only say the ranger \"probably\" ran uphill?",
    "choices": [
     "He did not see the climb, so he is guessing",
     "The ranger told him all about the long climb up",
     "He watched the ranger run up the whole mountain"
    ],
    "answer": "He did not see the climb, so he is guessing",
    "proof": [
     "He was breathing hard",
     "He probably had been"
    ],
    "pickHint": "Was Tzvi Hirsch on the trail behind the ranger? Then how could he know?",
    "hint": "Tap both: what he could see of the ranger, and the word that shows he is guessing.",
    "kind": "first person: guessing from what he sees",
    "twin": {
     "text": "A man ran onto the platform just as the train doors closed. His face was red, and he held his hat in his hand. He had probably run all the way from the parking lot. I felt bad for him.",
     "q": "Why does the teller only say the man \"probably\" ran from the parking lot?",
     "choices": [
      "He did not see him run, so he is guessing",
      "The man told him that he ran from the parking lot",
      "He watched the man run the whole way from the lot"
     ],
     "answer": "He did not see him run, so he is guessing",
     "proof": [
      "His face was red, and he held his hat in his hand.",
      "He had probably run all the way from the parking lot."
     ],
     "hint": "Where is the teller standing? Find what he could see with his own eyes, right in front of him.",
     "proofAll": true
    },
    "proofAll": true
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch8.webp",
   "alt": "A big brown search dog licks a laughing boy lying on a rock. Another boy kneels nearby, and a ranger in a green hat runs out of the trees.",
   "text": "Then he pressed the button on his radio, and I will never forget what he said, because I heard it with my own ears.\n\n\"Found. Both boys. Both okay.\"\n\nFrom the radio came a crackle and then a lot of voices at once, all cheering. I think one of them was Reb Akiva. It sounded like his voice, only higher.",
   "ask": {
    "q": "How sure is Tzvi Hirsch that Reb Akiva was cheering on the radio? Why?",
    "choices": [
     "He only hears a sound, so he is guessing.",
     "He can see Reb Akiva holding the radio.",
     "The ranger tells him Reb Akiva is on the radio."
    ],
    "answer": "He only hears a sound, so he is guessing.",
    "proof": [
     "I think one of them was Reb Akiva",
     "It sounded like his voice"
    ],
    "pickHint": "Can you see someone through a radio? Read what he says about the voice.",
    "hint": "Find the words that show he is guessing: I think, sounded like.",
    "kind": "first person: heard, not seen",
    "twin": {
     "text": "Through the wall, I heard someone playing the violin. I think it was my neighbor, Mr. Feld. It sounded like his slow, sad tune.",
     "q": "How sure is the teller that Mr. Feld is playing? Why?",
     "choices": [
      "He only hears it, so he is guessing.",
      "He can see Mr. Feld playing the violin.",
      "Mr. Feld told him that he would play his tune."
     ],
     "answer": "He only hears it, so he is guessing.",
     "proof": [
      "I think it was my neighbor, Mr. Feld.",
      "It sounded like his slow, sad tune."
     ],
     "hint": "Can he see through a wall? Find the words that show he is not sure."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-cast-avrumi.webp",
   "alt": "Avrumi Katz, a boy in a kippah and a green jacket, standing with his hands at his sides.",
   "text": "\"And you stayed put. Most people, when they get lost, they keep walking and walking and get more lost. You two did exactly the right thing.\"\n\nI wanted to tell him that it was not me. I wanted to tell him that I was the one who ran after a cap. But my throat felt tight, so I just looked at Avrumi. Avrumi was looking at his sneakers, and his ears were red. That is what Avrumi's ears do when somebody says something nice about him.",
   "ask": {
    "q": "How does Tzvi Hirsch know what Avrumi feels?",
    "choices": [
     "He sees a sign on his friend that he knows well",
     "His own throat feels tight, so Avrumi's must too",
     "Avrumi tells him he is glad the ranger praised them"
    ],
    "answer": "He sees a sign on his friend that he knows well",
    "proof": [
     "his ears were red",
     "That is what Avrumi's ears do when somebody says something nice about him"
    ],
    "pickHint": "Tzvi Hirsch can feel his own throat. For Avrumi, he only has his eyes.",
    "hint": "\"My throat felt tight\" is Tzvi Hirsch's own feeling. Find what he SEES on Avrumi.",
    "kind": "first person: inside only himself (trap: his own feeling)",
    "twin": {
     "text": "My stomach was full of butterflies before the spelling bee. I looked over at Heshy. He was biting his nails, the way he always does before a test.",
     "q": "How does the teller know what Heshy feels?",
     "choices": [
      "He spots a habit Heshy has when he is nervous",
      "His own stomach is jumpy, so Heshy's must be too",
      "Heshy tells him he is scared of the spelling bee"
     ],
     "answer": "He spots a habit Heshy has when he is nervous",
     "proof": [
      "He was biting his nails, the way he always does before a test."
     ],
     "hint": "The butterflies are the teller's own feeling. Find what he sees his friend doing."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch8-wide.webp",
   "alt": "A ranger in a green hat with a radio on his shoulder comes out of the trees toward two boys and a dog on a rock.",
   "text": "There is one thing I still do not get, though. When the ranger found us, he came from the west side of the ridge. He went straight to our rock, like he already knew where to look. But nobody saw us leave the trail. Nobody saw which way we went.\n\nSo how did they know to look on the west side of the ridge?",
   "ask": {
    "q": "What can't Tzvi Hirsch know, at the end of his chapter?",
    "choices": [
     "How the searchers knew where to look",
     "Who it was that found him and Avrumi on the rock",
     "Which side of the ridge the ranger came from"
    ],
    "answer": "How the searchers knew where to look",
    "proof": [
     "So how did they know to look on the west side of the ridge?",
     "There is one thing I still do not get"
    ],
    "pickHint": "He knows who found them and which way the ranger came. What does he ask?",
    "hint": "Find the question he cannot answer.",
    "slot": "cant",
    "fill": "How they knew",
    "kind": "first person: the limit",
    "twin": {
     "text": "When I got home, a box sat on my bed. It had my name on it in big letters. There was no note. I still do not know who left it there.",
     "q": "What can't the teller know?",
     "choices": [
      "Who put the box on his bed",
      "Whose name is on the box",
      "Where the box was when he came home"
     ],
     "answer": "Who put the box on his bed",
     "proof": [
      "I still do not know who left it there."
     ],
     "hint": "He knows what he saw. What is still a puzzle to him?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch1.webp",
   "alt": "A counselor and boys on a rocky mountain trail; one boy points at a tall storm cloud.",
   "text": "Go back to Monday afternoon, to the moment the rain began. This time, follow someone else: Reb Akiva.\n\nWhen the rain came down like a wall on Ridge Trail, Reb Akiva did what he always did. He counted. He had left camp with ten boys. He counted again. Eight.\n\nFor a second, Reb Akiva felt as if the ground had dropped out from under him. Then he did what counselors are trained to do. He made himself breathe slowly.",
   "ask": {
    "q": "Chapter 9 starts. Who is telling it now?",
    "choices": [
     "A teller outside the story: third person",
     "Reb Akiva, telling about himself: first person",
     "Tzvi Hirsch, in his notebook: first person"
    ],
    "answer": "A teller outside the story: third person",
    "proof": [
     "He counted",
     "Reb Akiva felt as if the ground had dropped out from under him",
     "Reb Akiva did what he always did.",
     "He had left camp with ten boys.",
     "Then he did what counselors are trained to do.",
     "He made himself breathe slowly."
    ],
    "pickHint": "Does the teller say \"I counted\" or \"he counted\"?",
    "hint": "Find words that talk ABOUT Reb Akiva from outside: he, or his name.",
    "kind": "third person: clue words",
    "twin": {
     "text": "Meanwhile, in the camp kitchen, the cook looked at the clock. Mr. Adler was worried. He had a hundred boys to feed, and the bread was not done.",
     "q": "Who is telling it now?",
     "choices": [
      "A teller outside the story: third person",
      "Mr. Adler, telling about himself: first person",
      "A hungry boy in the dining room: first person"
     ],
     "answer": "A teller outside the story: third person",
     "proof": [
      "Meanwhile, in the camp kitchen, the cook looked at the clock.",
      "Mr. Adler was worried.",
      "He had a hundred boys to feed, and the bread was not done."
     ],
     "hint": "Does the teller say I and my? Or does he say he, and use a name?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch1.webp",
   "alt": "A counselor and boys on a rocky mountain trail; one boy points at a tall storm cloud.",
   "text": "It was Nosson Abergel. He was standing at the back of the line, soaked, with his hood pulled tight.\n\n\"Before the rain,\" Nosson said, \"I saw Tzvi Hirsch's red cap fly off. The wind took it. It went over the edge, on the left side of the trail. Down the steep part.\" He pointed. \"That way. West. I did not see the boys go after it. But I saw the cap.\"",
   "ask": {
    "q": "Now you know something Tzvi Hirsch didn't. How did the searchers know to look west?",
    "choices": [
     "Nosson saw the red cap blow over the west side",
     "Nosson watched both boys go over the edge after the cap",
     "Nosson followed the boys down the steep part of the trail"
    ],
    "answer": "Nosson saw the red cap blow over the west side",
    "proof": [
     "I saw Tzvi Hirsch's red cap fly off",
     "That way. West."
    ],
    "pickHint": "Who saw something before the rain? What did he see?",
    "hint": "Tap both: what Nosson saw, and which way he pointed.",
    "slot": "outside",
    "fill": "Nosson saw the cap",
    "kind": "third person: shows what the I-teller missed",
    "twin": {
     "text": "Pesach wondered all day who fixed his flat tire. That morning, while Pesach slept, his father had taken the bike to the garage. He patched the tire and pumped it up.",
     "q": "Now you know something Pesach didn't. How did his tire get fixed?",
     "choices": [
      "A parent did the job before he woke",
      "Pesach took it to the garage himself",
      "A worker at the garage did it later"
     ],
     "answer": "A parent did the job before he woke",
     "proof": [
      "That morning, while Pesach slept, his father had taken the bike to the garage.",
      "He patched the tire and pumped it up."
     ],
     "hint": "Pesach did not see it happen. Find who did the work, and when."
    },
    "proofAll": true
   }
  },
  {
   "type": "page",
   "pic": "/pics/raindrops-on-window-glass.webp",
   "alt": "Raindrops run down a window on a rainy day.",
   "text": "Back at camp, nobody felt like eating supper. Rabbi Weiss gathered the whole camp in the dining room, more than two hundred boys, and they said Tehillim together. Dovid kept looking at the window, where the rain was running down in streams.\n\nUp on the mountain, the searchers spread out across the west slope. It was getting dark. They carried strong flashlights. Every few minutes, the lead searcher flashed his light three times, then three times again.",
   "ask": {
    "q": "What can this outside teller do that Tzvi Hirsch could not?",
    "choices": [
     "Tell what happened in two places at the same time",
     "Tell only what Dovid at the window saw and felt",
     "Tell the whole story with I and me, from Dovid's eyes"
    ],
    "answer": "Tell what happened in two places at the same time",
    "proof": [
     [
      "Back at camp, nobody felt like eating supper.",
      "Rabbi Weiss gathered the whole camp in the dining room"
     ],
     "Up on the mountain, the searchers spread out across the west slope."
    ],
    "proofAll": true,
    "partNote": "That's one place. Now find the other place, at the same time.",
    "pickHint": "Where is this teller taking you? Count the places.",
    "hint": "Find the words that name each place.",
    "kind": "third person: many places",
    "twin": {
     "text": "In the shul, the men waited for the chazzan. At that same moment, the chazzan was stuck in traffic on the bridge. He tapped the wheel and looked at his watch.",
     "q": "What can this outside teller do that a man in the shul could not?",
     "choices": [
      "Show two places at the same time",
      "Tell only what the men in shul saw",
      "Tell the story with I and me"
     ],
     "answer": "Show two places at the same time",
     "proof": [
      "In the shul, the men waited for the chazzan.",
      "At that same moment, the chazzan was stuck in traffic on the bridge."
     ],
     "proofAll": true,
     "partNote": "That's one place. Now find the other place, at the same time.",
     "hint": "Count the places this teller takes you. Find the words that name each one."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/core-c45-b2-ch8-wide.webp",
   "alt": "A ranger in a green hat with a radio on his shoulder comes out of the trees toward two boys and a dog on a rock.",
   "q": "Could Tzvi Hirsch tell you how the searchers knew to look west? Say it with proof.",
   "answers": [
    {
     "t": "No. He never heard what Nosson saw",
     "ok": true
    },
    {
     "t": "Yes. He knew it all along",
     "why": "He ends his part asking how they knew."
    },
    {
     "t": "Yes. The ranger told him on the rock",
     "why": "The ranger only praised them. Tzvi Hirsch still asks how."
    }
   ],
   "proofs": [
    {
     "t": "So how did they know to look on the west side of the ridge?",
     "ok": true,
     "why": "He ends with a question he cannot answer."
    },
    {
     "t": "He went straight to our rock, like he already knew where to look.",
     "why": "That shows the ranger knew. It does not show how."
    },
    {
     "t": "I think one of them was Reb Akiva.",
     "why": "That is about a voice on the radio."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Two tellers, one rescue. Now you know who can know what.",
   "stamp": "Solved!",
   "button": "A new case ▶",
   "pic": "/pics/core-c45-b2-ch7.webp",
   "alt": "A drone flies over a big arrow of white stones on a mountain rock while two boys jump and wave."
  },
  {
   "type": "case",
   "title": "New case: the drone screen, told by Dovid",
   "pic": "/pics/core-c45-cast-dovid.webp",
   "alt": "Dovid Lerner, a boy in a kippah, standing and smiling.",
   "text": "I had not slept all night. The ranger let me stand behind her and watch the screen. At first it was all gray. Then the fog thinned, and I saw it: a long white line with two short lines at one end. An arrow! Two tiny people jumped up and down next to it. I wondered if they were cold. I wondered if they were scared. I could not tell from up there. But I knew one thing for sure: those were my friends.",
   "asks": [
    {
     "q": "Who is telling this?",
     "choices": [
      "Dovid: first person",
      "An outside teller: third person",
      "The ranger: third person"
     ],
     "answer": "Dovid: first person",
     "proof": [
      "I had not slept all night",
      "those were my friends",
      "The ranger let me stand behind her",
      "I saw it",
      "I wondered if they were cold.",
      "I wondered if they were scared.",
      "I could not tell from up there.",
      "But I knew one thing for sure"
     ],
     "pickHint": "Who stands behind the ranger? Who says I?",
     "hint": "Find a line where the teller says I or my.",
     "slot": "teller",
     "label": "Teller?",
     "icon": "who",
     "kind": "first person",
     "twin": {
      "text": "I held the flashlight while Zeidy fixed the sink. My arm got tired, but I did not drop it. Zeidy winked at me when the drip stopped.",
      "q": "Who is telling this?",
      "choices": [
       "The boy with the flashlight: first person",
       "An outside teller: third person",
       "Zeidy, who fixed the sink: first person"
      ],
      "answer": "The boy with the flashlight: first person",
      "proof": [
       "I held the flashlight while Zeidy fixed the sink.",
       "My arm got tired, but I did not drop it.",
       "Zeidy winked at me when the drip stopped."
      ],
      "hint": "Find the words the teller uses about himself. Then ask who is holding the light."
     }
    },
    {
     "q": "What can't Dovid know from where he is?",
     "choices": [
      "How the two boys on the rock feel",
      "What the screen shows once the fog thins",
      "That he is tired from staying up all night"
     ],
     "answer": "How the two boys on the rock feel",
     "proof": [
      "I could not tell from up there",
      "I wondered if they were scared",
      "I wondered if they were cold."
     ],
     "pickHint": "He can see the screen. Can he see inside the boys?",
     "hint": "Find where he says he could not tell.",
     "slot": "cant",
     "label": "Can't know",
     "icon": "what",
     "kind": "first person: the limit",
     "twin": {
      "text": "I sat at the top of the bleachers and watched my brother at bat. I saw him swing and miss. Was he upset? From way up here, I could not tell.",
      "q": "What can't the teller know from where he sits?",
      "choices": [
       "How his brother feels inside",
       "If his brother swung and missed",
       "Where his brother is standing"
      ],
      "answer": "How his brother feels inside",
      "proof": [
       "From way up here, I could not tell.",
       "Was he upset?"
      ],
      "hint": "He can see the swing from his seat. Find the line where he says what he cannot tell."
     }
    }
   ],
   "more": [
    {
     "text": "I stood on the porch and watched the camp bus pull away. My brother Shua sat by the back window. It was his first summer at camp. He pressed his hand on the glass. Was he excited? Was he scared? I could not tell from the porch. But I knew one thing for sure: I would miss him all summer.",
     "pic": "/pics/m2-cut-trip-bus.webp",
     "alt": "A yellow school bus with boys boarding and sitting by the windows.",
     "asks": [
      {
       "q": "Who is telling this?",
       "choices": [
        "Shua's brother on the porch: first person",
        "An outside teller: third person",
        "Shua on the bus: first person"
       ],
       "answer": "Shua's brother on the porch: first person",
       "proof": [
        "I stood on the porch and watched the camp bus pull away.",
        "My brother Shua sat by the back window.",
        "I could not tell from the porch.",
        "But I knew one thing for sure",
        "I would miss him all summer."
       ],
       "pickHint": "Who stands on the porch? Who says I?",
       "hint": "Find a line where the teller says I or my.",
       "slot": "teller",
       "icon": "who",
       "label": "Teller?",
       "kind": "first person"
      },
      {
       "q": "What can't the teller know from where he is?",
       "choices": [
        "How Shua feels inside",
        "That the bus pulls away",
        "Where Shua sits on the bus"
       ],
       "answer": "How Shua feels inside",
       "proof": [
        "I could not tell from the porch.",
        "Was he excited?",
        "Was he scared?"
       ],
       "pickHint": "He can see the bus. Can he see inside Shua?",
       "hint": "Find where he says he could not tell.",
       "slot": "cant",
       "icon": "what",
       "label": "Can't know",
       "kind": "first person: the limit"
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
   "pic": "/pics/core-c45-b2-ch6.webp",
   "alt": "Two boys build a giant arrow of white stones on a bare rock at dawn; an orange poncho lies on a big rock.",
   "picAfter": true,
   "unseen": true,
   "text": "Avrumi wrote it this way: I set the last stone at the tip of the arrow. My arms ached. I looked at Tzvi Hirsch and hoped he would not run off again. I could not know what he was thinking.\n\nAn outside teller tells it this way: Avrumi set the last stone at the tip of the arrow. Tzvi Hirsch watched him and made a promise to himself. He would not take one step off this rock until somebody came.",
   "asks": [
    {
     "q": "Which telling is in first person?",
     "choices": [
      "The one Avrumi wrote",
      "The one the outside teller tells",
      "Both, because both tell about Tzvi Hirsch"
     ],
     "answer": "The one Avrumi wrote",
     "proof": [
      "My arms ached",
      "I set the last stone",
      "I looked at Tzvi Hirsch and hoped he would not run off again.",
      "I could not know what he was thinking."
     ],
     "slot": "first",
     "label": "First person?",
     "icon": "who",
     "kind": "first person"
    },
    {
     "q": "Why does Avrumi only \"hope\" Tzvi Hirsch will stay?",
     "choices": [
      "He can't see inside Tzvi Hirsch",
      "Tzvi Hirsch had already run off once before",
      "He did not care if Tzvi Hirsch ran off"
     ],
     "answer": "He can't see inside Tzvi Hirsch",
     "proof": [
      "I could not know what he was thinking."
     ],
     "slot": "hope",
     "label": "Only hopes?",
     "icon": "what",
     "kind": "first person: the limit"
    },
    {
     "q": "What does the outside teller let you know that Avrumi's telling can't?",
     "choices": [
      "Tzvi Hirsch's secret promise",
      "Where the last stone went",
      "That Avrumi's arms ached"
     ],
     "answer": "Tzvi Hirsch's secret promise",
     "proof": [
      "made a promise to himself",
      "He would not take one step off this rock"
     ],
     "slot": "outside",
     "label": "Outside shows",
     "icon": "where",
     "kind": "third person: inside another head"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can tell who is telling, and what he can know!",
   "pic": "/pics/core-c45-b2-ch10.webp",
   "alt": "Boys sit around a campfire at night. One boy stands and tells a story; a ranger holds up a red cap."
  }
 ],
 "next": [
  {
   "text": "Shmuly Rosen chewed his pencil. He had slept through the whole night, and now he had to write the camp news by lunch. He wished he had been awake for it. Across the dining room, Nosson sat quietly with his cereal. Nobody had asked him anything yet, and he did not mind at all. He knew what he had seen.",
   "pic": "/pics/core-c45-b2-ch7.webp",
   "alt": "Two boys jump and wave on a rock beside a stone arrow as a drone flies overhead in the morning fog.",
   "asks": [
    {
     "q": "Who is telling this?",
     "choices": [
      "Outside teller: third person",
      "Shmuly: first person",
      "Nosson: first person"
     ],
     "answer": "Outside teller: third person",
     "proof": [
      "Shmuly Rosen chewed his pencil",
      "He had slept through the whole night",
      "He wished he had been awake for it.",
      "Nosson sat quietly with his cereal.",
      "Nobody had asked him anything yet",
      "He knew what he had seen."
     ],
     "slot": "teller",
     "label": "Teller?",
     "icon": "who"
    },
    {
     "q": "Whose thoughts does this teller let you know?",
     "choices": [
      "Shmuly's and Nosson's",
      "Only Shmuly's thoughts",
      "Only Nosson's"
     ],
     "answer": "Shmuly's and Nosson's",
     "proof": [
      "He wished he had been awake for it",
      "he did not mind at all",
      "He knew what he had seen"
     ],
     "slot": "heads",
     "label": "Whose heads?",
     "icon": "where"
    },
    {
     "q": "Could Nosson, if he told this with I, say what Shmuly wished?",
     "choices": [
      "Yes. He sat in the same room, so he would know.",
      "No. He could only tell his own thoughts.",
      "No. He was not in the same room as Shmuly."
     ],
     "answer": "No. He could only tell his own thoughts.",
     "proof": [
      "Across the dining room, Nosson sat quietly with his cereal.",
      "He wished he had been awake for it."
     ],
     "proofAll": true,
     "slot": "limit",
     "label": "I can't know:",
     "icon": "what"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0018",
   "text": "Rabbi Feldman gave each table fifty paper cups. \"The tallest tower wins,\" he said.\n\nShmuel's tower fell at ten cups. He started again from the bottom. It fell at twenty. Most boys gave up and went to get a drink. Shmuel started again from the bottom, slower this time.\n\nAt the last cup, his hand shook. The whole class held its breath. The tower stood.\n\nShmuel looked around. Moshe's table had only a pile of cups. \"Come,\" said Shmuel. \"I'll show you how I do the bottom.\"",
   "pic": "/pics/read-comp-cup-tower.webp",
   "alt": "In a classroom a boy carefully adds the top paper cup to a tall tower of cups; his classmates watch, amazed.",
   "ask": {
    "q": "What does Shmuel do each time his tower falls?",
    "choices": [
     "He builds it up once more",
     "He gives up and gets a drink like most boys",
     "He stops at twenty cups"
    ],
    "answer": "He builds it up once more",
    "proof": [
     "He started again from the bottom.",
     "Shmuel started again from the bottom, slower this time."
    ],
    "pickHint": "Read what Shmuel does after it falls. What do most boys do?",
    "hint": "Find what Shmuel does after the tower falls.",
    "slot": "does",
    "label": "Does",
    "icon": "what",
    "twin": {
     "text": "Avi's kite crashed in the wind. He fixed the stick and ran again. It crashed again. He tied the string tighter and tried once more.",
     "q": "What does Avi do each time his kite crashes?",
     "choices": [
      "He mends it and keeps going",
      "He gives up and goes home",
      "He asks for a new kite"
     ],
     "answer": "He mends it and keeps going",
     "proof": [
      "He fixed the stick and ran again.",
      "He tied the string tighter and tried once more."
     ],
     "hint": "Find what Avi does right after each crash."
    }
   }
  },
  {
   "from": "T-0011",
   "text": "Ezra wanted to build the sukkah lantern all by himself. “Do you want me to hold the sides?” asked his big brother Pinchas. “No, thank you,” said Ezra. “I can do it alone.”\n\nEvery time he taped one corner, another corner fell down. After an hour, the lantern was still flat.\n\nFinally, Ezra went outside. “Pinchas, can you hold the corners while I tape them?”\n\nWith four hands instead of two, the lantern stood up in five minutes. “Next year,” said Ezra, “let's build two.”",
   "pic": "/pics/core-c45-p-sukkah.webp",
   "alt": "At night, a boy holds up a white sukkah wall while a man fixes the frame on a ladder. A lantern stands on the table.",
   "ask": {
    "q": "What goes wrong for Ezra?",
    "choices": [
     "Pinchas will not let him help with the lantern",
     "On his own, it keeps falling apart",
     "He has no paper or tape"
    ],
    "answer": "On his own, it keeps falling apart",
    "proof": [
     "another corner fell down",
     "the lantern was still flat"
    ],
    "pickHint": "Read what happens every time he tapes a corner.",
    "hint": "Find what happens to the corners, or how the lantern looks after an hour.",
    "slot": "prob",
    "label": "Problem",
    "icon": "what",
    "twin": {
     "text": "Shimon tried to carry the long table by himself. One end bumped the wall. The other end scraped the floor. After ten minutes, the table was still in the hall.",
     "q": "What goes wrong for Shimon?",
     "choices": [
      "By himself, he cannot get it moved",
      "Someone took his table away",
      "The table is too short for the room"
     ],
     "answer": "By himself, he cannot get it moved",
     "proof": [
      "One end bumped the wall.",
      "The other end scraped the floor.",
      "After ten minutes, the table was still in the hall."
     ],
     "hint": "Read what happens to each end of the table, and where it is at the end."
    }
   }
  },
  {
   "from": "T-0006",
   "text": "The snow had stopped by morning. Every rowhouse on the block was buried up to its windows. Shimon watched from the window as Abba shoveled the front steps, his breath puffing like a kettle. Then Shimon pulled on two pairs of socks and ran out to help. Next door, old Mr. Bloom stood in his doorway with his cane, looking at his steps. Shimon looked at Abba. Abba nodded. Shimon carried his shovel next door and started on the first step.",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A father in a black hat shovels snowy front steps. A boy watches from the window.",
   "ask": {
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
   }
  }
 ]
}));
