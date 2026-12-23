/* v2/app/reading/t0009.js: Reading Grade 2, Review Room T-0009 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0009.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0009.L02', game: { game: 'word-tower', skill: 'RDG.RR0009.L02' } }, {
 "id": "rd-t0009",
 "rr": "T-0009",
 "version": 6,
 "skill": "I can retell a whole story in order, the beginning, the middle and the end, skip the small details, and say the lesson it teaches.",
 "builds": [
  "T-0001 READ.COMP.L03.05 Who, What, Where, When",
  "READ.LIT.L03.02 Book: Shaul Can Draw (he read this book earlier in Grade 2)"
 ],
 "grade": "2",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/g2-draw-cover.webp",
   "alt": "Shmuli and Dov sit by a tall brick wall with a ball. A boy looks over the wall from the other side.",
   "title": "Tell it to the class!",
   "say": "Rebbe says: tell the story again. Tell how it starts, the middle, the end, and the lesson.",
   "button": "Open the book"
  },
  {
   "type": "tip",
   "say": "How to retell a story",
   "rows": [
    {
     "slot": "when",
     "say": "First: who is in it, and what goes wrong."
    },
    {
     "slot": "what",
     "say": "Then: what happens in the middle."
    },
    {
     "slot": "glass",
     "say": "At the end: how the trouble is fixed."
    },
    {
     "slot": "who",
     "say": "The lesson: a good thing we learn to do."
    },
    {
     "slot": "where",
     "say": "A detail is a small part, like the color of a cap. Skip it."
    }
   ],
   "button": "Show me",
   "pic": "/pics/t2c-stepping-stones-across-water.webp",
   "alt": "A path of flat stepping stones across shallow water."
  },
  {
   "type": "page",
   "pic": "/pics/g1-pita-p7.webp",
   "alt": "Shmuli sits in a mud puddle, covered in mud and smiling, while Pita the donkey eats a fig.",
   "text": "Pita sat in the mud. Shmuli held out a fig. Pita got up. Then Shmuli fell in the mud!",
   "ask": {
    "q": "What happened first?",
    "choices": [
     "Pita was sitting in the mud.",
     "Shmuli fell down in the mud.",
     "Pita got up out of the mud."
    ],
    "answer": "Pita was sitting in the mud.",
    "proof": [
     "Pita sat in the mud."
    ],
    "pickHint": "First is what happens before all the rest. Look at the start.",
    "hint": "Find the very first thing that happens.",
    "showWhy": "Pita was in the mud first. Then came the fig. Shmuli fell last.",
    "kind": "review (Grade 1): what happened first"
   },
   "title": "Quick review from Grade 1",
   "picAfter": true
  },
  {
   "type": "watch",
   "pic": "/pics/bean-sprout-pushing-up-from-soil.webp",
   "alt": "A young bean sprout pushing up out of dark soil.",
   "text": "Moishy planted a bean. He forgot to water it. It bent over! He watered it every day. It grew big!",
   "say": "Watch me retell a little story, on my fingers.",
   "demo": [
    {
     "say": "First: Moishy planted a bean. That is how it starts.",
     "mark": "Moishy planted a bean."
    },
    {
     "say": "Then: he forgot to water it, and it bent over. That is the trouble in the middle.",
     "mark": "He forgot to water it.|It bent over!"
    },
    {
     "say": "At the end: he watered it every day, and it grew. The trouble is fixed.",
     "mark": "He watered it every day.|It grew big!"
    },
    {
     "say": "The lesson: take care of your things every day. Now you try!",
     "mark": "He watered it every day."
    }
   ],
   "fill": {
    "slot": "demo",
    "with": "Moishy's plant"
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c1p1.webp",
   "alt": "Shmuli and Dov play ball on a sunny lawn by a tall brick wall. Hop sits on the grass.",
   "text": "Shmuli and Dov played ball. Hop sat in the grass. Dov gave the ball a big kick. Up it went!"
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c1p2.webp",
   "alt": "The ball sails over the tall brick wall. Shmuli holds his head.",
   "text": "The ball went over the tall wall. Thump! “Oh no,” said Shmuli. “That was my best ball.”",
   "ask": {
    "q": "What goes wrong at the start of the story?",
    "choices": [
     "The ball is lost on the other side.",
     "The ball hits the tall wall and drops back.",
     "Shmuli says it was his best ball."
    ],
    "answer": "The ball is lost on the other side.",
    "proof": [
     "The ball went over the tall wall."
    ],
    "pickHint": "Thump is just a sound. Read on: where did the ball go?",
    "hint": "What goes wrong is the trouble. Find where the ball ended up.",
    "showWhy": "The ball went over the wall. It did not drop back. “My best ball” is a feeling, not the trouble.",
    "slot": "first",
    "fill": "Ball over the wall",
    "twin": {
     "text": "Zev and Tuvia flew a kite. They ran and ran. Then the kite got stuck in a tree!",
     "q": "What goes wrong at the start of the story?",
     "choices": [
      "They can't get the kite down.",
      "Zev and Tuvia run and run.",
      "The kite will not go up at all."
     ],
     "answer": "They can't get the kite down.",
     "proof": [
      "Then the kite got stuck in a tree!"
     ],
     "hint": "What goes wrong is the trouble. Running is not trouble. What happens to the kite?"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c1p3.webp",
   "alt": "The two boys stand by the tall brick wall. Shmuli thinks. Dov yawns.",
   "text": "“Who lives there?” asked Dov. “I do not know,” said Shmuli. “A boy, I think.”"
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c1p3.webp",
   "alt": "The two boys stand by the tall brick wall. Shmuli thinks. Dov yawns.",
   "text": "The boys stood by the wall. It was too tall to get over.",
   "ask": {
    "q": "Can the boys get the ball back by themselves?",
    "choices": [
     "No. The wall is too high.",
     "No. The wall is too far away.",
     "Yes. They just go over the wall."
    ],
    "answer": "No. The wall is too high.",
    "proof": [
     "It was too tall to get over."
    ],
    "pickHint": "Look at what the page says about the wall.",
    "hint": "Find the words that show the boys are stuck.",
    "showWhy": "The wall was too tall to get over. They stood by it, not on it.",
    "twin": {
     "text": "Gavi's cat ran up a big tree. Gavi stood under it. The tree was too tall to climb.",
     "q": "Can Gavi get his cat down by himself?",
     "choices": [
      "No. The tree is too high.",
      "No. The cat ran away from him.",
      "Yes. He can run up the tree."
     ],
     "answer": "No. The tree is too high.",
     "proof": [
      "The tree was too tall to climb."
     ],
     "hint": "Look at what the text says about the tree. Who ran up it?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c1p4.webp",
   "alt": "The boys press their ears to the tall wall, listening.",
   "text": "Then a sound came from the wall. Scrape, scrape, scrape. “What is that?” said Dov."
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c2p1.webp",
   "alt": "Shmuli peeks through a crack in the wall. On the other side a boy draws with chalk.",
   "text": "Shmuli found a crack in the wall. He looked in. He saw a boy with chalk."
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c2p2.webp",
   "alt": "A boy kneels on a stone path, drawing a big chalk bird with wide wings. Hop looks on.",
   "text": "He drew a big bird on the path. It had long wings and a sharp beak. It looked so real!",
   "ask": {
    "q": "Which part of this page is a small part you can skip?",
    "choices": [
     "What the bird he drew looks like",
     "That the boy next door can draw well",
     "That he drew a bird on the path"
    ],
    "answer": "What the bird he drew looks like",
    "proof": [
     "It had long wings and a sharp beak."
    ],
    "pickHint": "A big part changes what happens next. Which part does not change the story?",
    "hint": "A small detail does not change what happens. Which words could you skip?",
    "showWhy": "Wings and a beak are fun to see. But they do not change what happens. You can skip them.",
    "twin": {
     "text": "Yossi lost his cap. It was blue with a white star. Ari found it on a bench.",
     "q": "Which part of this story is a small part you can skip?",
     "choices": [
      "What the cap looks like",
      "That Yossi lost his cap",
      "That Ari found the cap"
     ],
     "answer": "What the cap looks like",
     "proof": [
      "It was blue with a white star."
     ],
     "hint": "A small detail does not change what happens. Which part could you skip?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c2p3b.webp",
   "alt": "Shmuli calls through a narrow crack in the wall. On the other side, a boy jumps in surprise.",
   "text": "“Hello!” called Shmuli. The boy jumped. “I am Shaul,” he said. “We just got here.”"
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c2p4.webp",
   "alt": "Shaul passes the soccer ball back through a gap at the bottom of the wall.",
   "text": "Shaul gave the ball back. “Thank you!” said Shmuli. “You can draw so well!” Shaul's face turned pink.",
   "ask": {
    "q": "What happens in the middle of the story?",
    "choices": [
     "Shaul gives the ball back. Shmuli likes his art.",
     "Shaul keeps the ball, so Shmuli is very sad.",
     "Shmuli's face turns pink as he draws."
    ],
    "answer": "Shaul gives the ball back. Shmuli likes his art.",
    "proof": [
     "Shaul gave the ball back.",
     "You can draw so well!"
    ],
    "proofAll": true,
    "partNote": "Good. Now find what Shmuli says about Shaul.",
    "pickHint": "Who has the ball now? What does Shmuli say to him?",
    "hint": "The middle has two parts: what Shaul did, and what Shmuli said.",
    "showWhy": "Shaul gave the ball back. Shmuli said he can draw so well.",
    "slot": "then",
    "fill": "Shaul gives it back",
    "twin": {
     "text": "Ezra's hat fell in the pond. Sruli got it out. “Thank you!” said Ezra. “You are kind!”",
     "q": "What happens in the middle of the story?",
     "choices": [
      "Sruli saves it, and Ezra is glad.",
      "Sruli thanks Ezra for the hat.",
      "Sruli drops his own hat in the pond."
     ],
     "answer": "Sruli saves it, and Ezra is glad.",
     "proof": [
      "Sruli got it out.",
      "Thank you!"
     ],
     "proofAll": true,
     "partNote": "Good. Now find what Ezra says.",
     "hint": "The middle has two parts: what Sruli did, and what Ezra said."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c3p1.webp",
   "alt": "Shmuli talks through the crack in the wall. Shaul looks down on the other side.",
   "text": "“Come play with us,” said Shmuli. Shaul looked down. “I can draw,” he said. “But I can't kick at all.”",
   "ask": {
    "q": "What is hard for Shaul?",
    "choices": [
     "Kicking a ball",
     "Drawing a bird",
     "Telling Shmuli his name"
    ],
    "answer": "Kicking a ball",
    "proof": [
     "But I can't kick at all."
    ],
    "pickHint": "Shaul tells what he can do, and what he can't. Read his words.",
    "hint": "Find what Shaul says he can't do.",
    "showWhy": "Shaul can draw. But he says he can't kick at all.",
    "twin": {
     "text": "“Let's sing!” said Moshe. Yehuda shook his head. “I can clap,” he said. “But I can't sing well.”",
     "q": "What is hard for Yehuda?",
     "choices": [
      "Singing a song",
      "Clapping along with Moshe",
      "Asking boys to sing"
     ],
     "answer": "Singing a song",
     "proof": [
      "But I can't sing well."
     ],
     "hint": "Yehuda tells what he can do, and what he can't. Find the can't."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c3p2.webp",
   "alt": "Dov bends and points at the soccer ball to show Shaul how to kick.",
   "text": "“We will help you,” said Dov. “Look at the ball. Then kick it hard!” Shaul came to the lawn.",
   "ask": {
    "q": "How do Shmuli and Dov help him?",
    "choices": [
     "They show him how to kick.",
     "They kick the ball for him.",
     "They tell him he can not play."
    ],
    "answer": "They show him how to kick.",
    "proof": [
     "Look at the ball.",
     "Then kick it hard!"
    ],
    "pickHint": "Listen to Dov. Does he kick, or does he tell Shaul what to do?",
    "hint": "Find what Dov tells Shaul to do.",
    "showWhy": "Dov tells him to look at the ball, then kick. That shows him how.",
    "twin": {
     "text": "“I can't ride a bike,” said Leib. “We will help,” said Avi. “Hold on. Then push hard!”",
     "q": "How does Avi help Leib?",
     "choices": [
      "He shows him how to ride.",
      "He pushes the bike for him.",
      "He runs off to get help."
     ],
     "answer": "He shows him how to ride.",
     "proof": [
      "Hold on.",
      "Then push hard!"
     ],
     "hint": "Find what Avi tells Leib to do."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c3p3.webp",
   "alt": "Shaul gives the ball a big kick. It flies up high. Shmuli and Dov watch.",
   "text": "Shaul gave the ball a big kick. Up, up, up it went! Dov ran and got it.",
   "ask": {
    "q": "What happens at the end of the story?",
    "choices": [
     "He does it right, and the ball flies high.",
     "His try is too soft, and the ball stops.",
     "Dov does it for him, and the ball goes up."
    ],
    "answer": "He does it right, and the ball flies high.",
    "proof": [
     "Shaul gave the ball a big kick.",
     "Up, up, up it went!"
    ],
    "pickHint": "Who kicked this time? Did the ball stop, or go up?",
    "hint": "The end has two parts: how Shaul kicked, and where the ball went.",
    "showWhy": "It was a big kick. The ball went up, up, up. Shaul can kick now!",
    "slot": "end",
    "fill": "He kicks it up!",
    "twin": {
     "text": "Chezky got on his bike. He held on. Then he pushed hard. Zoom! Off he went!",
     "q": "How does the story end?",
     "choices": [
      "Chezky rides off on his bike!",
      "Chezky falls off the bike.",
      "Chezky just holds on and sits."
     ],
     "answer": "Chezky rides off on his bike!",
     "proof": [
      "Off he went!"
     ],
     "hint": "Read the last part. Does off mean he fell, or he went?"
    },
    "proofAll": true,
    "partNote": "Good. Now find where the ball went."
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-draw-c3p4.webp",
   "alt": "Shmuli and Dov lie laughing on the lawn while Shaul grins.",
   "text": "“You helped me kick!” said Shaul. They all smiled. Now Shaul plays with them.",
   "ask": {
    "q": "What lesson do Shmuli and Dov teach us?",
    "choices": [
     "Help a new boy join in.",
     "Never kick a ball too hard.",
     "Throw a ball over a wall."
    ],
    "answer": "Help a new boy join in.",
    "proof": [
     "“You helped me kick!”",
     "Now Shaul plays with them."
    ],
    "pickHint": "Think about the whole book. What did Shmuli and Dov do for Shaul?",
    "hint": "A happy end shows the good choice worked. Find what Shaul says, and what he does now.",
    "showWhy": "They helped Shaul play. At the end all three play together. So help a new boy join in.",
    "slot": "lesson",
    "fill": "Help a new friend",
    "twin": {
     "text": "Gedalya was new. He sat by himself. Chaim said, “Come sit with us!” Now they are friends.",
     "q": "What lesson does Chaim teach us?",
     "choices": [
      "Ask a new boy to join you.",
      "It is best to sit by yourself.",
      "A new boy must find friends himself."
     ],
     "answer": "Ask a new boy to join you.",
     "proof": [
      "Come sit with us!",
      "Now they are friends."
     ],
     "hint": "What did Chaim do for the new boy? How did it end?",
     "proofAll": true,
     "partNote": "Good. Now find how it ended."
    },
    "proofAll": true,
    "partNote": "Good. Now find what Shaul does now."
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/g2-draw-c2p2.webp",
   "alt": "A boy kneels on a stone path, drawing a big chalk bird with wide wings. Hop looks on.",
   "q": "What is the lesson of Shaul Can Draw? Say it with proof.",
   "answers": [
    {
     "t": "Help a new boy join in",
     "ok": true
    },
    {
     "t": "Never kick a ball too hard",
     "why": "Nothing in the story says a big kick is bad."
    },
    {
     "t": "Drawing is better than ball",
     "why": "Shaul can draw, but the story is about helping him play."
    }
   ],
   "proofs": [
    {
     "t": "“We will help you,” said Dov.",
     "ok": true,
     "why": "Dov and Shmuli help the new boy play."
    },
    {
     "t": "It had long wings and a sharp beak.",
     "why": "That is a small detail about the bird he drew."
    },
    {
     "t": "The ball went over the tall wall.",
     "why": "That is the trouble at the start, not the lesson."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Your retell card is done!",
   "stamp": "Retold!",
   "pic": "/pics/t2c-sidewalk-chalk-sticks.webp",
   "alt": "Thick sticks of colored chalk lying on a gray sidewalk."
  },
  {
   "type": "case",
   "title": "New story: Dovid Reads",
   "pic": "/pics/core-w13-readaloud-today.webp",
   "alt": "Boys sit on a couch. A small boy reads his page out loud, pointing, while his friend listens.",
   "text": "Dovid read too fast. He mixed up the words. “Go slow,” said Naftali. Dovid did. Every word was right!",
   "asks": [
    {
     "q": "What goes wrong at the start?",
     "choices": [
      "He goes so fast, he gets it wrong.",
      "Naftali reads too fast and mixes up words.",
      "Dovid reads too slow."
     ],
     "answer": "He goes so fast, he gets it wrong.",
     "proof": [
      "Dovid read too fast.",
      "He mixed up the words."
     ],
     "pickHint": "What did Dovid do the first time he read?",
     "hint": "Find the words that tell how he read the first time.",
     "slot": "first",
     "icon": "when",
     "label": "First:",
     "showWhy": "Dovid read too fast, so he mixed up the words. That is the trouble.",
     "twin": {
      "text": "Ari ran to the bus. He ran too fast. He fell down!",
      "q": "What goes wrong at the start?",
      "choices": [
       "He rushes, so he trips.",
       "The bus goes too fast.",
       "Ari runs too slow."
      ],
      "answer": "He rushes, so he trips.",
      "proof": [
       "He ran too fast.",
       "He fell down!"
      ],
      "hint": "Find how Ari ran, and what happened.",
      "proofAll": true,
      "partNote": "Good. Now find what happened."
     },
     "proofAll": true,
     "partNote": "Good. Now find what went wrong when he read fast."
    },
    {
     "q": "What is the lesson of this story?",
     "choices": [
      "Slow down and try again.",
      "Always read as fast as you can.",
      "Let a friend read it for you."
     ],
     "answer": "Slow down and try again.",
     "proof": [
      "“Go slow,” said Naftali.",
      "Every word was right!"
     ],
     "pickHint": "What did Dovid do the second time? How did it end?",
     "hint": "Find the words that show how it ended.",
     "slot": "lesson",
     "icon": "who",
     "label": "Lesson:",
     "showWhy": "Dovid went slow and read again. Every word was right. So slow down and try again.",
     "twin": {
      "text": "Moshe made a tower. It fell. “Make the bottom big,” said Zeidy. Moshe did. Now it stands!",
      "q": "What is the lesson of this story?",
      "choices": [
       "Listen to good help, and try again.",
       "Never make a tall tower.",
       "Let Zeidy make it for you."
      ],
      "answer": "Listen to good help, and try again.",
      "proof": [
       "“Make the bottom big,” said Zeidy.",
       "Now it stands!"
      ],
      "hint": "What did Moshe do after Zeidy spoke? How did it end?",
      "proofAll": true,
      "partNote": "Good. Now find how it ended."
     },
     "proofAll": true,
     "partNote": "Good. Now find how it ended."
    }
   ],
   "more": [
    {
     "text": "Eli ate too fast. He spilled his soup. “Go slow,” said Zeidy. Eli did. His shirt stayed clean!",
     "pic": "/pics/kabc-pic-soup.webp",
     "alt": "A bowl of chicken soup with carrots and parsley.",
     "asks": [
      {
       "q": "What goes wrong at the start?",
       "choices": [
        "He eats so fast, he spills.",
        "Zeidy eats too fast and spills.",
        "Eli eats too slow."
       ],
       "answer": "He eats so fast, he spills.",
       "proof": [
        "Eli ate too fast.",
        "He spilled his soup."
       ],
       "pickHint": "What did Eli do at the start?",
       "hint": "Find the words that tell how he ate at the start.",
       "partNote": "Good. Now find what went wrong when he ate fast.",
       "slot": "first",
       "icon": "when",
       "label": "First:",
       "proofAll": true
      },
      {
       "q": "What is the lesson of this story?",
       "choices": [
        "Slow down and try again.",
        "Always eat as fast as you can.",
        "Let Zeidy eat it for you."
       ],
       "answer": "Slow down and try again.",
       "proof": [
        "“Go slow,” said Zeidy.",
        "His shirt stayed clean!"
       ],
       "pickHint": "What did Eli do the second time? How did it end?",
       "hint": "Find the words that show how it ended.",
       "partNote": "Good. Now find how it ended.",
       "slot": "lesson",
       "icon": "who",
       "label": "Lesson:",
       "proofAll": true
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
   "pic": "/pics/core-f-l0301-today.webp",
   "alt": "A boy cuts a blank paper in half while a pet rabbit watches from a basket.",
   "picAfter": true,
   "text": "Dov had no paper. Shmuli had a red paper. He cut it in half. “Now we both have one!”",
   "asks": [
    {
     "q": "What is the trouble in this story?",
     "choices": [
      "Dov has no paper to use.",
      "Shmuli cuts Dov's paper in half.",
      "Shmuli has no paper to use."
     ],
     "answer": "Dov has no paper to use.",
     "proof": [
      "Dov had no paper."
     ],
     "slot": "first",
     "icon": "when",
     "label": "Trouble:"
    },
    {
     "q": "How does the story end?",
     "choices": [
      "Both boys have paper to use.",
      "Dov gets all of the red paper.",
      "Shmuli keeps all of the paper."
     ],
     "answer": "Both boys have paper to use.",
     "proof": [
      "“Now we both have one!”"
     ],
     "slot": "end",
     "icon": "what",
     "label": "End:"
    },
    {
     "q": "Which part is a small part you can skip?",
     "choices": [
      "That the paper was red",
      "That Dov had no paper",
      "That Shmuli cut it in half"
     ],
     "answer": "That the paper was red",
     "proof": [
      "Shmuli had a red paper."
     ],
     "slot": "detail",
     "icon": "glass",
     "label": "Skip:"
    },
    {
     "q": "What does this story teach us?",
     "choices": [
      "Share with a friend.",
      "Cut every paper in half.",
      "Always keep your red paper."
     ],
     "answer": "Share with a friend.",
     "proof": [
      "He cut it in half.",
      "“Now we both have one!”"
     ],
     "proofAll": true,
     "slot": "lesson",
     "icon": "who",
     "label": "Lesson:"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can retell a whole story, with the lesson!",
   "pic": "/pics/g2-badge-c1p3.webp",
   "alt": "Shmuli, Dov and Shaul, with backpacks, walk together over an old stone bridge, smiling."
  }
 ],
 "next": [
  {
   "text": "Chaim wanted to know a bird's name. He looked in three books. Nothing! He looked in one more. There it was!",
   "pic": "/pics/core-w13-findit-today.webp",
   "alt": "Two boys find a picture of a red bird in a library book.",
   "asks": [
    {
     "q": "What goes wrong in the middle?",
     "choices": [
      "He can't find the bird's name.",
      "He finds it in the first book.",
      "He stops after three books."
     ],
     "answer": "He can't find the bird's name.",
     "proof": [
      "He looked in three books.",
      "Nothing!"
     ],
     "proofAll": true,
     "slot": "then",
     "icon": "what",
     "label": "Then:"
    },
    {
     "q": "How does the story end?",
     "choices": [
      "He finds the bird in the last book.",
      "He finds nothing and stops looking.",
      "He finds the bird in the first book."
     ],
     "answer": "He finds the bird in the last book.",
     "proof": [
      "He looked in one more.",
      "There it was!"
     ],
     "proofAll": true,
     "slot": "end",
     "icon": "when",
     "label": "End:"
    },
    {
     "q": "What is the lesson?",
     "choices": [
      "Don't give up. Try one more time.",
      "Stop when you can't find it.",
      "Only look in one book."
     ],
     "answer": "Don't give up. Try one more time.",
     "proof": [
      "He looked in three books.",
      "He looked in one more."
     ],
     "proofAll": true,
     "slot": "lesson",
     "icon": "who",
     "label": "Lesson:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0001",
   "text": "Zev lost his hat. It was not in his room. He ran to the yard. It was on the bench!",
   "pic": "/pics/g2-cup-case.webp",
   "alt": "A boy finds his blue cap on a bench in the yard.",
   "ask": {
    "q": "Who ran to the yard?",
    "answer": "Zev",
    "hint": "He points back to a name. Read back to find it.",
    "showWhy": "Zev lost his hat. He ran to the yard. He is Zev.",
    "slot": "who",
    "icon": "who",
    "label": "Who?",
    "kind": "who + he",
    "twin": {
     "text": "Mendel had a pet frog. He ran to the pond with it.",
     "q": "Who ran to the pond?",
     "answer": "Mendel",
     "hint": "He points back to a name. Read back to find it."
    }
   }
  }
 ]
}));
