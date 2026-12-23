/* v2/app/reading/t0013.js: Reading Grade 6, Review Room T-0013 (version 8) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0013.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0013.L06', game: { game: 'word-tower', skill: 'RDG.RR0013.L06' } }, {
 "id": "rd-t0013",
 "rr": "T-0013",
 "version": 8,
 "skill": "I can tell how a story's details, its problem and its turning point show its theme, and I can sum up the story without adding my own opinion.",
 "builds": [
  "Strand 2 'The lesson of the story', Grade 5: T-0012 READ.LIT.L06.05 Summary with a Theme",
  "Strand 1 'Prove it with the text', Grade 6: T-0007 READ.COMP.L07.01 Show Me the Proof"
 ],
 "grade": "6",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/t2c-empty-chair-hat-on-seat.webp",
   "alt": "An empty wooden chair by a plain wall, a hat resting on its seat.",
   "title": "The Empty Chair",
   "say": "For years, old Mr. Weiss sat in the same chair at Shalosh Seudos. Then one winter, the chair was empty. The writer hides the lesson in the details. Follow the problem and the turning point to find it.",
   "button": "Open the story"
  },
  {
   "type": "page",
   "title": "Quick review from Grade 5",
   "pic": "/pics/model-volcano-pink-foam.webp",
   "alt": "A model volcano covered in bubbly pink foam.",
   "picAfter": true,
   "text": "Avi wanted to build his science fair volcano all alone. Every time he tried, it only fizzed a little. His friend Gershon noticed that the baking soda was very old. With a fresh box, the volcano bubbled over, and Avi thanked Gershon in his speech.",
   "ask": {
    "q": "Which is the best summary of this story?",
    "choices": [
     "Avi's volcano kept failing until a friend found the problem, and Avi thanked him.",
     "Avi is the smartest boy in the class, and his volcano was the best one at the whole fair.",
     "The volcano bubbled over."
    ],
    "answer": "Avi's volcano kept failing until a friend found the problem, and Avi thanked him.",
    "proof": [
     "His friend Gershon noticed that the baking soda was very old.",
     "Every time he tried, it only fizzed a little.",
     "With a fresh box, the volcano bubbled over, and Avi thanked Gershon in his speech."
    ],
    "pickHint": "A summary tells the big events in order, with no opinions. Which one has the problem, the fix and the end?",
    "hint": "Find who solved the problem, and how.",
    "showWhy": "The volcano failed, Gershon found the old baking soda, and it worked. One choice is an opinion, and one is only the end.",
    "kind": "review: summary (Grade 5, T-0012)"
   }
  },
  {
   "type": "tip",
   "say": "How to find the lesson of a story",
   "rows": [
    {
     "slot": "who",
     "say": "Watch what the main character does and says. Small details show what he is like."
    },
    {
     "slot": "what",
     "say": "Find the problem. Then find the turning point: the moment he chooses what to do."
    },
    {
     "slot": "glass",
     "say": "The lesson (the theme) is a full sentence about life. It fits the whole story, not just one part. A topic, like 'kindness', is only one word."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/jigsaw-puzzle-pieces-pile.webp",
   "alt": "Many jigsaw puzzle pieces spread out on a table."
  },
  {
   "type": "watch",
   "pic": "/pics/read-comp-lost-siddur.webp",
   "alt": "In a shul lobby, an older man with a white beard smiles at a boy.",
   "text": "For as long as Natan Abergel could remember, Mr. Pinchas Weiss had sat in the same seat at Shalosh Seudos: the third chair from the window, under the clock, next to the big plate of herring that nobody else liked. He sang every zemer a little too slowly and a little too loud, and when the boys hurried ahead, he did not hurry with them. He was the oldest man in the shul. He had a small white beard and a gray hat with a brim that had gone soft from forty years of Shabbos.\n\nSo when Mr. Weiss stopped coming to Shalosh Seudos in the middle of the winter, Natan noticed.",
   "say": "Watch me read details. The writer never says what Mr. Weiss is like. He shows it.",
   "demo": [
    {
     "say": "First detail: always the same seat, for as long as Natan can remember.",
     "mark": "in the same seat at Shalosh Seudos"
    },
    {
     "say": "Next: he does not hurry, even when the boys do. And his hat is soft from forty years of Shabbos.",
     "mark": "he did not hurry with them.|forty years of Shabbos."
    },
    {
     "say": "Put them together: Mr. Weiss is a man of steady habits. So when a habit like that changes, something real has happened. That is why Natan noticed.",
     "mark": "Natan noticed."
    },
    {
     "say": "That change is the problem: Mr. Weiss stopped coming. As I read on, I will look for the turning point: the moment Natan chooses what to do."
    }
   ],
   "fill": {
    "slot": "who",
    "with": "steady, same seat for years"
   }
  },
  {
   "type": "page",
   "pic": "/pics/crescent-moon-twilight-trees.webp",
   "alt": "A thin moon and the first stars over dark trees at dusk.",
   "text": "The first week, his chair was empty. Natan thought he might be sick. The second week, Natan saw him at Minchah, standing near the back, in his soft gray hat, davening with his eyes closed. He looked fine. But when Minchah ended and the men moved into the small room for Shalosh Seudos, Mr. Weiss buttoned his coat and went straight out the side door. Outside, it was already beginning to get dark.\n\n\"Maybe he doesn't like herring anymore,\" said Natan's younger brother, Avi.\n\n\"Nobody likes herring,\" said Natan. \"That never stopped him before.\"",
   "ask": {
    "q": "Why doesn't Natan believe Mr. Weiss is simply sick?",
    "choices": [
     "He seems well, yet he leaves just before the meal.",
     "He stopped coming to shul altogether, even for Minchah.",
     "Avi thinks he no longer likes herring."
    ],
    "answer": "He seems well, yet he leaves just before the meal.",
    "proof": [
     "He looked fine.",
     "went straight out the side door."
    ],
    "hint": "Find the second week. Where was Mr. Weiss, and how did he look? Then what did he do when Minchah ended?",
    "pickHint": "A sick man stays home. Where was Mr. Weiss in the second week?",
    "proofAll": true,
    "partNote": "That shows he was well. Now find what he did right after Minchah.",
    "twin": {
     "text": "On Sunday, Yisroel did not come to the ball game. Shloimy thought he had a cold. On Monday, Yisroel ran laps in gym, laughing with everyone. But when the bell rang for the game after school, he picked up his bag and walked straight home.",
     "q": "Why doesn't Shloimy believe Yisroel just has a cold?",
     "choices": [
      "He seems healthy, yet he still skips the game.",
      "He missed school all week long.",
      "His mother called to say that he was sick in bed."
     ],
     "answer": "He seems healthy, yet he still skips the game.",
     "proof": [
      "On Monday, Yisroel ran laps in gym, laughing with everyone.",
      "he picked up his bag and walked straight home."
     ],
     "proofAll": true,
     "partNote": "That shows he is well. Now find what he does when the game starts.",
     "hint": "Find how he seems in gym. Then find what he does after school."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-handrail-concrete-steps.webp",
   "alt": "A metal handrail curves along a few concrete steps.",
   "text": "The third week, Natan watched more carefully. He did not want to be a spy. He just wanted to understand.\n\nHe noticed that Mr. Weiss did not sit in his own seat during Minchah. He stood by the side door, the one closest to the street. He noticed that when the gabbai called out the page number, Mr. Weiss leaned close to the man next to him and asked him to repeat it. He noticed that the siddur Mr. Weiss held had very big letters, much bigger than the ones in Natan's siddur. And he noticed that, as Mr. Weiss went out the side door, he stopped on the top step and looked down for a long moment, holding the cold metal rail with both hands, before he took the first step.",
   "ask": {
    "q": "Which detail hints that Mr. Weiss's eyes are getting weak?",
    "choices": [
     "His siddur is printed extra large.",
     "He stands near the side door, close to the street.",
     "He davens with his eyes closed."
    ],
    "answer": "His siddur is printed extra large.",
    "proof": [
     "had very big letters, much bigger than the ones in Natan's siddur."
    ],
    "hint": "Read the list of things Natan noticed. Which one is about reading?",
    "pickHint": "Which thing would help a man who cannot see small print?",
    "twin": {
     "text": "Zeidy Avraham still davens every morning by the window. He holds his sefer far from his face. Last week he left his hat on the bench, and he laughed about it.",
     "q": "Which detail hints that Zeidy's eyes are getting weak?",
     "choices": [
      "How far away he keeps his sefer",
      "Where he left his hat",
      "How he laughs when he leaves his hat on the bench"
     ],
     "answer": "How far away he keeps his sefer",
     "proof": [
      "He holds his sefer far from his face."
     ],
     "hint": "Which detail is about reading? What would a man do if small print looked blurry up close?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-wall-lantern-street-dusk.webp",
   "alt": "A lit lantern on a house wall, and a quiet street of houses at dusk.",
   "text": "Then Mr. Weiss walked home, very slowly, close to the houses, while the sky turned from blue to gray to black.\n\nThat night, after Havdalah, Natan asked his father what time it got dark in January.\n\n\"Early,\" said his father. \"By the end of Shalosh Seudos, it's night. Why?\"\n\nNatan did not answer right away. He was thinking about the big letters in the siddur, and the page number Mr. Weiss had asked for twice, and the long look down the dark steps.",
   "ask": {
    "q": "Natan asks his father about January evenings. What is he working out?",
    "choices": [
     "That Mr. Weiss leaves so he can be home before night falls.",
     "When Havdalah will be, so he knows when Shabbos ends next week.",
     "Why the sky turns gray so quickly in winter."
    ],
    "answer": "That Mr. Weiss leaves so he can be home before night falls.",
    "proof": [
     "By the end of Shalosh Seudos, it's night.",
     "Then Mr. Weiss walked home, very slowly, close to the houses, while the sky turned from blue to gray to black.",
     "He was thinking about the big letters in the siddur, and the page number Mr. Weiss had asked for twice, and the long look down the dark steps."
    ],
    "hint": "Look at how Mr. Weiss walks home and what the sky is doing. Why would the time it gets dark matter?",
    "pickHint": "Natan is putting clues together about Mr. Weiss, not about himself.",
    "twin": {
     "text": "Gedalya noticed that old Reb Klein never came to the Tuesday shiur anymore. This year the shiur had moved up to the third floor. Gedalya asked the gabbai whether the building had an elevator.",
     "q": "Gedalya asks about an elevator. What is he working out?",
     "choices": [
      "That the stairs may keep Reb Klein away",
      "Where the shiur will be next year",
      "Whether he himself can skip the stairs to the shiur"
     ],
     "answer": "That the stairs may keep Reb Klein away",
     "proof": [
      "This year the shiur had moved up to the third floor."
     ],
     "hint": "Put the clues together. What changed this year, and why would that matter to an old man?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-comp-tatty-old-siddur.webp",
   "alt": "At night, a father sits close to his son and rests a hand on his hand.",
   "text": "\"Abba,\" he said, \"I think Mr. Weiss can't see very well anymore. Not in the dark, anyway. I think he leaves before Shalosh Seudos so he can get home while there is still a little light.\"\n\nHis father put down the Havdalah candle and looked at him for a while. \"What makes you think so?\"\n\nSo Natan told him: the seat by the side door, the page number, the siddur with the big letters, the rail, the walk close to the houses. His father listened to every piece.",
   "ask": {
    "q": "How does Natan support his idea when his father asks?",
    "choices": [
     "He lists each thing he saw, one by one.",
     "He repeats what Avi said about the herring.",
     "He says Mr. Weiss was sick the first week."
    ],
    "answer": "He lists each thing he saw, one by one.",
    "proof": [
     "the seat by the side door, the page number, the siddur with the big letters, the rail, the walk close to the houses."
    ],
    "hint": "Read what Natan told his father after the colon.",
    "pickHint": "Does Natan use other people's words, or things he saw?",
    "twin": {
     "text": "“I think the bakery opens late on Sundays,” said Ephraim. “How do you know?” asked Abba. Ephraim counted on his fingers: the lights were off at eight, the sign said closed, and the bread truck came at ten.",
     "q": "How does Ephraim support his idea when Abba asks?",
     "choices": [
      "He lists the things he saw, one by one.",
      "He says that all of his friends think so too.",
      "He says the baker told him."
     ],
     "answer": "He lists the things he saw, one by one.",
     "proof": [
      "Ephraim counted on his fingers: the lights were off at eight, the sign said closed, and the bread truck came at ten."
     ],
     "hint": "Does Ephraim use other people's words, or what he saw himself? Read what he counts."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-comp-tatty-old-siddur.webp",
   "alt": "A father and son talk quietly at a table at night.",
   "text": "\"You might be right,\" his father said finally. \"You might be wrong, too. It could be something else. Maybe his wife isn't well, and he wants to get home to her.\" He was quiet for a moment. \"There is only one way to know, and it isn't guessing. But you have to ask in a way that doesn't embarrass him.\"\n\nNatan thought about that all week. How do you ask an old man if he is afraid of the dark without making him feel old?",
   "ask": {
    "q": "Now Natan has a harder problem. What is it?",
    "choices": [
     "How to help Mr. Weiss without shaming him.",
     "How to prove to Abba that he is right about Mr. Weiss's eyes.",
     "How to find out if Mr. Weiss's wife is unwell."
    ],
    "answer": "How to help Mr. Weiss without shaming him.",
    "proof": [
     "you have to ask in a way that doesn't embarrass him.",
     "without making him feel old?"
    ],
    "hint": "Read Abba's last words and Natan's question at the end. What does Natan worry about?",
    "pickHint": "Abba already said Natan might be right. What does Natan think about all week?",
    "slot": "what",
    "fill": "help without shaming him",
    "proofAll": true,
    "partNote": "Good. Now find the question Natan asks himself all week.",
    "twin": {
     "text": "Yoni figured out that his friend Baruch could not pay for the class trip. Rebbi said, “You can help, but never let Baruch feel ashamed.” All week Yoni wondered: how do you pay for a friend without his knowing?",
     "q": "Now Yoni has a harder problem. What is it?",
     "choices": [
      "How to give support that does not embarrass his friend.",
      "How to prove that Baruch has no money.",
      "How to get out of going on the trip."
     ],
     "answer": "How to give support that does not embarrass his friend.",
     "proof": [
      "You can help, but never let Baruch feel ashamed.",
      "how do you pay for a friend without his knowing?"
     ],
     "proofAll": true,
     "partNote": "Good. Now find the question Yoni asks himself all week.",
     "hint": "Read Rebbi's warning, and the question Yoni keeps asking. What does he worry about?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-bundt-cake-white-plate.webp",
   "alt": "A round ring-shaped cake on a white plate.",
   "text": "The next Shabbos, after Minchah, Natan was waiting by the side door before Mr. Weiss got there. He had his coat on already.\n\n\"Good Shabbos, Mr. Weiss,\" he said. \"My mother baked a cake for the Benarochs, on your street. Can I walk with you? I would like the company.\"\n\nAll of it was true. Natan had asked his mother that morning if there was anything to bring to that street, and she had laughed and given him the cake. He had not said one word about eyes, or the dark, or steps. He did not need to.",
   "ask": {
    "q": "This is the turning point. What makes Natan's choice so wise?",
    "choices": [
     "He offers his company and never hints at the real reason.",
     "He tells Mr. Weiss kindly that the steps are dangerous in the dark.",
     "He asks the gabbai to find Mr. Weiss a seat by the door."
    ],
    "answer": "He offers his company and never hints at the real reason.",
    "proof": [
     "He had not said one word about eyes, or the dark, or steps.",
     "I would like the company."
    ],
    "hint": "Read what Natan said to Mr. Weiss, and what he did NOT say.",
    "pickHint": "Think of Natan's problem: help without shaming. Which choice does that?",
    "twin": {
     "text": "Baruch's trip money was due Friday. Yoni asked Rebbi to give a free trip to whoever sold the most raffle tickets. He made sure Baruch got the best corner, by the bakery. He never said one word about money.",
     "q": "This is the turning point. What makes Yoni's choice so wise?",
     "choices": [
      "He gives Baruch a chance to earn it, with no word about money.",
      "He pays for the whole trip himself, and then he tells Baruch about it.",
      "He asks Rebbi to cancel the trip."
     ],
     "answer": "He gives Baruch a chance to earn it, with no word about money.",
     "proof": [
      "He made sure Baruch got the best corner, by the bakery.",
      "He never said one word about money."
     ],
     "hint": "Think of the problem: help without shaming. What does Yoni set up, and what does he leave out?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g7-essay-matzah-walk.webp",
   "alt": "An old man at his front door looks down at a boy holding a wrapped package at dusk.",
   "text": "Mr. Weiss looked at him for a long moment, the same way he had looked down the dark steps. Then something in his face relaxed.\n\n\"The company,\" he said, \"I would like too. Yes, of course, walk with me. You will hold the cake, and I will hold your arm. That way neither of us falls.\"\n\nThey walked slowly. Mr. Weiss told him about the shul fifty years ago, when it was in a basement with a leaky roof. At his door, he squeezed Natan's arm.",
   "ask": {
    "q": "How does Mr. Weiss's answer show the plan worked?",
    "choices": [
     "He makes it a fair trade, so he can take help without feeling ashamed.",
     "He tells Natan politely that he does not need anyone's help at all.",
     "He takes the cake to show he can carry it himself."
    ],
    "answer": "He makes it a fair trade, so he can take help without feeling ashamed.",
    "proof": [
     "You will hold the cake, and I will hold your arm."
    ],
    "hint": "Look at who holds what. Is anyone just being helped?",
    "pickHint": "Read Mr. Weiss's words about the cake and the arm.",
    "twin": {
     "text": "Reb Shraga could no longer carry his own groceries. Dovid said, “If you carry the list, I'll carry the bags.” Reb Shraga smiled. “And I will pay you in stories about the old days,” he said.",
     "q": "How does Reb Shraga's answer show the plan worked?",
     "choices": [
      "He turns it into a fair trade, so he can accept help proudly.",
      "He tells Dovid that he can still carry all the heavy bags by himself.",
      "He asks Dovid to do all of his shopping."
     ],
     "answer": "He turns it into a fair trade, so he can accept help proudly.",
     "proof": [
      "I will pay you in stories about the old days"
     ],
     "hint": "Look at what Reb Shraga gives back. Is anyone just being helped?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-herring-onions-black-plate.webp",
   "alt": "Herring fillets with onion rings on a black plate.",
   "text": "\"Next week,\" he said, \"I think I will stay for Shalosh Seudos. If someone could walk me home after, I would sing better. Even the herring would taste better.\"\n\n\"I'll be there,\" said Natan. And he was, every week, all winter long.",
   "ask": {
    "q": "Which sentence is the theme: what the whole story teaches about life?",
    "choices": [
     "Real kindness helps a person without making him feel ashamed.",
     "Old men should not walk home in the dark.",
     "Natan walks Mr. Weiss home every week.",
     "Helping works best when you tell a person plainly what is wrong with him."
    ],
    "answer": "Real kindness helps a person without making him feel ashamed.",
    "proof": [
     [
      "Even the herring would taste better.",
      "I think I will stay for Shalosh Seudos",
      "If someone could walk me home after, I would sing better."
     ],
     "every week, all winter long."
    ],
    "hint": "A theme is a full sentence about life, not what happened and not one word. Which choice fits the problem AND the ending?",
    "pickHint": "One choice is only what happened. One is only a topic. Which one is a lesson for anyone?",
    "slot": "glass",
    "fill": "kindness that does not shame",
    "proofAll": true,
    "partNote": "That shows Mr. Weiss is happy again. Now find how long Natan kept it up.",
    "twin": {
     "text": "Reb Zalman could no longer climb to the shul's attic, where the old seforim he loved were kept. Each week, the boys of Grade 6 brought one down and asked him to teach them from it. He never once felt like a man who needed help. By spring, he was the busiest rebbi in the shul.",
     "q": "Which sentence is the theme: what the whole story teaches about life?",
     "choices": [
      "The best help lets a person keep his pride.",
      "Old seforim are kept in attics.",
      "The boys bring Reb Zalman a sefer every week.",
      "To help an old man, always do his work for him."
     ],
     "answer": "The best help lets a person keep his pride.",
     "proof": [
      "He never once felt like a man who needed help."
     ],
     "hint": "A theme is a full sentence about life. Which choice fits the problem and the ending?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/g7-essay-matzah-walk.webp",
   "alt": "An old man at his front door looks down at a boy holding a wrapped package at dusk.",
   "q": "Why did Natan's plan work? Say it with proof.",
   "answers": [
    {
     "t": "Mr. Weiss could take help without feeling ashamed",
     "ok": true
    },
    {
     "t": "Mr. Weiss was glad someone finally asked about his eyes",
     "why": "Natan never said one word about eyes."
    },
    {
     "t": "Mr. Weiss wanted the cake for himself",
     "why": "The cake was for the Benarochs. Mr. Weiss held Natan's arm, not the cake."
    }
   ],
   "proofs": [
    {
     "t": "You will hold the cake, and I will hold your arm.",
     "ok": true,
     "why": "Each one helps the other, so nobody is only being helped."
    },
    {
     "t": "Mr. Weiss told him about the shul fifty years ago, when it was in a basement with a leaky roof.",
     "why": "That is a story he told on the walk, not why the plan worked."
    },
    {
     "t": "Outside, it was already beginning to get dark.",
     "why": "That shows the problem, not why the plan worked."
    }
   ]
  },
  {
   "type": "solved",
   "say": "The lesson is found!",
   "stamp": "Found!",
   "pic": "/pics/t2c-old-street-lamp-dusk.webp",
   "alt": "An old street lamp glowing against the evening sky."
  },
  {
   "type": "case",
   "title": "New story: The Window Seat",
   "pic": "/pics/g7-lit-new-boy-seat.webp",
   "alt": "A classroom: a new boy with a backpack stands beside a desk while other boys look up from their seforim.",
   "text": "Every morning Shimmy raced up the stairs to grab the seat by the window. He piled his books on the next chair too, so he would have room to spread out. On the first day after Sukkos, a new boy named Dovi stood at the door, holding his backpack with both hands. Every chair in the room was taken except the one under Shimmy's books. Shimmy looked at the books. Then he looked at Dovi's hands, gripping the straps. He picked up the books and pushed the chair out with his foot. \"The window is good,\" he said. \"You can see the whole street.\" By the end of the week, Shimmy did not race up the stairs anymore. He waited at the door for Dovi.",
   "asks": [
    {
     "q": "What is Shimmy's turning point?",
     "choices": [
      "He clears the chair he was saving for himself.",
      "He gets to class before everyone.",
      "He tells Dovi that he can see the whole street."
     ],
     "answer": "He clears the chair he was saving for himself.",
     "proof": [
      "He picked up the books and pushed the chair out with his foot."
     ],
     "hint": "Find the moment Shimmy decides what to do with the chair.",
     "pickHint": "Which choice is a decision, not just something that happens every day?",
     "slot": "what",
     "twin": {
      "text": "Each recess, Pinny kept the swing for himself, all period long. One day, a small boy from Grade 2 stood watching, hands in his pockets. Pinny dragged his feet to stop. He hopped off and held the chains steady for the boy.",
      "q": "What is Pinny's turning point?",
      "choices": [
       "He gives up the spot he kept for himself.",
       "He swings every recess.",
       "He watches the boy from Grade 2."
      ],
      "answer": "He gives up the spot he kept for himself.",
      "proof": [
       "He hopped off and held the chains steady for the boy."
      ],
      "hint": "Find the moment Pinny decides what to do with the swing."
     }
    },
    {
     "q": "Which is the theme of this story?",
     "choices": [
      "Making room for someone new can matter more than our own comfort.",
      "Window seats are the best seats.",
      "Shimmy is fast on the stairs.",
      "Being first to a good seat is worth protecting every morning."
     ],
     "answer": "Making room for someone new can matter more than our own comfort.",
     "proof": [
      "He waited at the door for Dovi.",
      "By the end of the week, Shimmy did not race up the stairs anymore."
     ],
     "hint": "Compare Shimmy at the start and at the end. What changed in him?",
     "pickHint": "A theme is a full sentence that fits the whole story.",
     "slot": "glass",
     "twin": {
      "text": "Ari always ate lunch with the same three friends. When a quiet new boy sat alone, Ari carried his tray across the room. Soon the new boy was laughing at Ari's jokes. By Chanukah, five boys sat at that table.",
      "q": "Which is the theme of this story?",
      "choices": [
       "Reaching out to someone alone can grow a whole friendship.",
       "Lunch is the best part of the day.",
       "Ari moves his tray.",
       "Sitting with the same friends every day is the safest way to eat lunch."
      ],
      "answer": "Reaching out to someone alone can grow a whole friendship.",
      "proof": [
       "By Chanukah, five boys sat at that table.",
       "Soon the new boy was laughing at Ari's jokes."
      ],
      "hint": "Compare the start and the end. Who sits where, and what changed?"
     }
    }
   ],
   "more": [
    {
     "text": "Every Shabbos, Baruch sat in the corner seat next to Abba in shul, and he never let his brothers have it. One week, Zeidy came to visit and walked in slowly with his cane. Every seat near the front was taken except Baruch's. Baruch looked at his seat. Then he looked at Zeidy's hand, shaking on the cane. He stood up and moved to the back bench. \"Zeidy, sit here,\" he said. \"You can see the Aron Kodesh best.\" After that week, Baruch let his little brothers take turns in the corner seat.",
     "pic": "/pics/kkriyah-shul.webp",
     "alt": "An empty shul with the aron kodesh, arched windows, shelves of seforim and benches.",
     "asks": [
      {
       "q": "What is Baruch's turning point?",
       "choices": [
        "He gives up the seat he always kept for himself.",
        "He sits next to Abba every Shabbos.",
        "He tells Zeidy he can see the Aron Kodesh best."
       ],
       "answer": "He gives up the seat he always kept for himself.",
       "proof": [
        "He stood up and moved to the back bench."
       ],
       "pickHint": "Which choice is a decision, not just something that happens every week?",
       "hint": "Find the moment Baruch decides what to do with his seat.",
       "slot": "what"
      },
      {
       "q": "Which is the theme of this story?",
       "choices": [
        "Giving our place to someone who needs it can matter more than our own comfort.",
        "The corner seat is the best seat in shul.",
        "Baruch sits next to Abba.",
        "Keeping a good seat is worth doing every single week."
       ],
       "answer": "Giving our place to someone who needs it can matter more than our own comfort.",
       "proof": [
        "After that week, Baruch let his little brothers take turns in the corner seat."
       ],
       "pickHint": "A theme is a full sentence that fits the whole story.",
       "hint": "Compare Baruch at the start and at the end. What changed in him?",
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
   "pic": "/pics/read-lit-sharing-bike.webp",
   "alt": "On a city sidewalk in the fall, a big boy runs beside a laughing little boy on a bike.",
   "picAfter": true,
   "text": "Elchonon had been waiting all week for Sunday's ball game in the park. On his way out, he saw his little neighbor Yossi on the sidewalk, trying to ride his new bike. Yossi pushed off, wobbled and fell. He got up and fell again, and his knees were red. Elchonon checked his watch. The game was starting. He put his glove on the steps and held the back of the seat. For an hour he ran beside the bike, up and down the block, until his legs ached. Then, without telling Yossi, he let go. Yossi rode all the way to the corner by himself and turned around, shouting. Elchonon never made it to the game. He did not mind. He kept grinning all through supper.",
   "asks": [
    {
     "q": "What does this story teach about life?",
     "choices": [
      "Giving up something you want to help another person can bring real joy.",
      "Sports are less important than bikes.",
      "Little boys fall a lot.",
      "Elchonon misses a ball game."
     ],
     "answer": "Giving up something you want to help another person can bring real joy.",
     "proof": [
      "He kept grinning all through supper."
     ],
     "slot": "glass",
     "label": "Lesson?"
    },
    {
     "q": "Pick the fair summary, with no opinions in it.",
     "choices": [
      "Elchonon skips a ball game to teach his neighbor to ride a bike, and Yossi learns to ride alone.",
      "Elchonon is the kindest boy on the block, and every boy should give up his games the way he did.",
      "A boy has a bike.",
      "Yossi falls, gets up, falls again, has red knees, rides to the corner and turns around."
     ],
     "answer": "Elchonon skips a ball game to teach his neighbor to ride a bike, and Yossi learns to ride alone.",
     "proof": [
      "Yossi rode all the way to the corner by himself",
      "He put his glove on the steps and held the back of the seat.",
      "For an hour he ran beside the bike, up and down the block, until his legs ached.",
      "Elchonon never made it to the game."
     ],
     "slot": "what",
     "label": "Summary?"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can find how a story's details teach its lesson!",
   "pic": "/pics/read-comp-lost-siddur.webp",
   "alt": "In a shul lobby, an older man with a white beard smiles at a boy."
  }
 ],
 "next": [
  {
   "text": "Moshe was alone in the kitchen when he knocked Bubby's blue dish off the counter. It broke into three pieces. Nobody had seen. He could sweep it up, hide the pieces in the trash, and nobody would ever know. Instead he wrote a note, in his neatest handwriting, and set it on the table beside the pieces. It said what happened, and that he would pay for a new one from his own savings. When Tatty came home, he read the note twice. Then he did something Moshe did not expect. He handed him the car keys to hold, the way he only did with the big boys, and said, \"Come. We are going to buy Bubby a dish.\"",
   "pic": "/pics/g7-lit-kitchen-note.webp",
   "alt": "In a warm kitchen at night, a father and his son look at a folded note on the table.",
   "asks": [
    {
     "q": "What does this story teach?",
     "choices": [
      "Owning up to a mistake earns people's trust.",
      "Dishes break easily.",
      "Only the big boys get to hold the keys.",
      "Hiding a mistake is the safest way to keep people happy."
     ],
     "answer": "Owning up to a mistake earns people's trust.",
     "proof": [
      [
       "Instead he wrote a note, in his neatest handwriting,",
       "It said what happened, and that he would pay for a new one from his own savings."
      ],
      "He handed him the car keys to hold, the way he only did with the big boys"
     ],
     "slot": "glass",
     "label": "Lesson?",
     "proofAll": true,
     "partNote": "That shows what Moshe chose. Now find how Tatty answered."
    },
    {
     "q": "What was Moshe's choice?",
     "choices": [
      "To tell the truth when he could have hidden it.",
      "To buy Bubby a new dish before anyone found out.",
      "To sweep up the pieces and say nothing."
     ],
     "answer": "To tell the truth when he could have hidden it.",
     "proof": [
      "Instead he wrote a note,",
      "It said what happened, and that he would pay for a new one from his own savings."
     ],
     "slot": "what",
     "label": "Choice?"
    },
    {
     "q": "Pick the fair summary, with no opinions in it.",
     "choices": [
      "Moshe breaks Bubby's dish, writes a note owning up, and Tatty takes him to buy a new one.",
      "Moshe is the most honest boy ever, and every boy should write a note like his.",
      "Moshe is alone in the kitchen, and a blue dish breaks into three pieces."
     ],
     "answer": "Moshe breaks Bubby's dish, writes a note owning up, and Tatty takes him to buy a new one.",
     "proof": [
      [
       "It broke into three pieces.",
       "Moshe was alone in the kitchen when he knocked Bubby's blue dish off the counter."
      ],
      "Instead he wrote a note",
      "We are going to buy Bubby a dish."
     ],
     "proofAll": true,
     "slot": "what",
     "label": "Summary?"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0007",
   "text": "Every Friday, Yehuda checked the lost-and-found box in the shul lobby. This week, under three gloves and a single sock, he found a dark blue siddur. Its corners were soft and rounded, and the pages for Minchah were gray at the edges. A thin ribbon marked the page for Tefillas HaDerech, the prayer for people going on a trip. Inside the cover, in faded pencil, someone had written two letters: M.K. Yehuda carried it to Reb Moshe, the gabbai. Reb Moshe turned it over slowly and smiled.\n\n\"Whoever owns this,\" he said, \"is going to be very glad on Sunday.\"",
   "pic": "/pics/read-comp-lost-siddur.webp",
   "alt": "In a shul lobby an older man with a white beard lifts a dark blue siddur out of a lost-and-found box for a happy boy.",
   "ask": {
    "q": "What does the siddur show about its owner?",
    "choices": [
     "He bought it only a week ago",
     "He has used it for years",
     "He hardly ever opened it at all"
    ],
    "answer": "He has used it for years",
    "proof": [
     "Its corners were soft and rounded",
     "the pages for Minchah were gray at the edges"
    ],
    "pickHint": "Look at how worn the siddur is. New books do not look like this.",
    "hint": "Find the words about the corners or the pages. That is your clue.",
    "slot": "used",
    "label": "How he used it",
    "icon": "what",
    "kind": "inferred: object clue",
    "twin": {
     "text": "Under a bench in shul, Ari found an old tefillin bag. Its velvet was thin and faded. The zipper pull was worn smooth from many hands.",
     "q": "What does the bag show about its owner?",
     "choices": [
      "He has used it for many years",
      "He bought it last week",
      "He hardly ever takes it out to use it"
     ],
     "answer": "He has used it for many years",
     "proof": [
      "Its velvet was thin and faded.",
      "The zipper pull was worn smooth from many hands."
     ],
     "hint": "Look at how worn the bag is. New bags do not look like this."
    }
   }
  },
  {
   "from": "T-0047",
   "text": "Shmuel was new in the class. On his first morning, he stood at the door and looked at the floor. Yehuda waved him over and told a funny story to break the ice. Soon Shmuel was laughing, and the two boys talked until the bell.",
   "pic": "/pics/read-lit-new-boy-seat.webp",
   "alt": "A boy keeps the chair next to him free while a new boy with a backpack stands in the classroom door.",
   "ask": {
    "q": "Yehuda told a story to break the ice. What does that mean?",
    "choices": [
     "He got the new boy to start talking.",
     "He cracked real ice on a lake.",
     "He told the new boy to stay at the door."
    ],
    "answer": "He got the new boy to start talking.",
    "proof": [
     "the two boys talked until the bell."
    ],
    "pickHint": "Was there real ice in the classroom? Read what happened after the story.",
    "hint": "Tap what the two boys did after the funny story.",
    "slot": "ice",
    "icon": "what",
    "label": "break the ice:",
    "twin": {
     "text": "The test was on Thursday. On Wednesday night, Nosson hit the books. He studied every page until bedtime.",
     "q": "Nosson hit the books. What does that mean?",
     "choices": [
      "He worked hard at learning.",
      "He banged his books on the desk.",
      "He put his books away for the night."
     ],
     "answer": "He worked hard at learning.",
     "proof": [
      "He studied every page until bedtime."
     ],
     "hint": "Did he really hit anything? Read what Nosson did that night."
    }
   }
  },
  {
   "from": "T-0040",
   "text": "Account A, a man's memory, written in 1964: I was ten when Baltimore burned. Our family lived above Tatty's bakery. On Monday the fire stopped at the Jones Falls, and our bakery was saved. That Friday, Tatty baked challah for every family on our street.\n\nAccount B, a history book: The fire burned for about thirty hours. Strong winds carried the flames from block to block. On Monday, it was finally stopped at the Jones Falls.",
   "pic": "/pics/bakery-bread-shelves.webp",
   "alt": "Wooden bakery shelves full of fresh loaves and rolls.",
   "ask": {
    "q": "What does the man's memory care about most?",
    "choices": [
     "His own home and street",
     "Why the fire spread so fast",
     "How long the fire burned"
    ],
    "answer": "His own home and street",
    "proof": [
     "Our family lived above Tatty's bakery.",
     "On Monday the fire stopped at the Jones Falls, and our bakery was saved.",
     "That Friday, Tatty baked challah for every family on our street."
    ],
    "pickHint": "Read Account A again, one sentence at a time. What do most of them tell about?",
    "hint": "Find a sentence that is about his family.",
    "showWhy": "He tells about his family's bakery and their street. That is his point of view: a boy who lived there.",
    "slot": "memory",
    "label": "Memory cares about:",
    "icon": "who",
    "kind": "focus from point of view",
    "twin": {
     "text": "Account A, a boy's diary: The flood came up to our porch. Abba carried my baby brother out on his shoulders. We slept at Zeidy's house that night.\n\nAccount B, a town report: The river rose six feet in two hours. About 200 homes were flooded. The water went down by Thursday.",
     "q": "What does the boy's diary care about most?",
     "choices": [
      "How fast the river rose that day",
      "What happened to his own family",
      "How many homes in town got wet"
     ],
     "answer": "What happened to his own family",
     "proof": [
      "Abba carried my baby brother out on his shoulders.",
      "We slept at Zeidy's house that night.",
      "The flood came up to our porch."
     ],
     "hint": "Numbers are in the town report. What does the boy keep telling about?"
    }
   }
  }
 ]
}));
