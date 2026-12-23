/* v2/app/reading/t0001.js: Reading Grade 2, Review Room T-0001 (version 8) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0001.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0001.L02', game: { game: 'word-tower', skill: 'RDG.RR0001.L02' } }, {
 "id": "rd-t0001",
 "rr": "T-0001",
 "version": 8,
 "skill": "I can find who, what, where and when in a story, even when it says he or it.",
 "builds": "",
 "grade": "2",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/g2-cup-cover.webp",
   "order": "G2-CUP",
   "alt": "Abba, Eli and Shmuli smile at a plate of pink and green cupcakes. A white bunny peeks up.",
   "title": "The Pink Cupcake",
   "say": "A cupcake is missing. Who took it? A good reader finds who, what, where and when.",
   "button": "Open the case"
  },
  {
   "type": "tip",
   "say": "How a good reader reads",
   "rows": [
    {
     "slot": "who",
     "say": "Who is a person. He points back to a name."
    },
    {
     "slot": "what",
     "say": "What is a thing. It points back to a thing."
    },
    {
     "slot": "where",
     "say": "Where is a place, like in the yard."
    },
    {
     "slot": "when",
     "say": "When is a time, like in the morning."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/magnifying-glass-wooden-handle.webp",
   "alt": "A magnifying glass with a wooden handle."
  },
  {
   "type": "page",
   "title": "Quick review",
   "pic": "/pics/g2-cup-review.webp",
   "order": "G2-CUP",
   "alt": "Eli, a boy with curly hair, smiles in a red cap.",
   "text": "Eli has a red cap. He likes it a lot.",
   "ask": {
    "q": "Who likes the red cap?",
    "answer": "Eli",
    "hint": "He points back to a name.",
    "showWhy": "Eli has a red cap. He likes it. He is Eli.",
    "kind": "review (Grade 1): who + he"
   },
   "picAfter": true
  },
  {
   "type": "watch",
   "pic": "/pics/g2-cup-watch.webp",
   "order": "G2-CUP",
   "alt": "Abba in an apron leans on the kitchen counter and smiles, thinking. A bowl and a muffin pan are by him.",
   "text": "It was Friday. Abba was home. He had a big plan.",
   "say": "Watch me find when, and who he is.",
   "demo": [
    {
     "say": "When? I look for a time word.",
     "mark": "Friday."
    },
    {
     "say": "Who is he? I look back for a name.",
     "mark": "Abba"
    },
    {
     "say": "So: on Friday, Abba had a big plan.",
     "mark": "Friday.|Abba"
    }
   ],
   "fill": {
    "slot": "when",
    "with": "Friday"
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p1.webp",
   "order": "G2-CUP",
   "alt": "Abba sets a plate of six cupcakes, three pink and three green, on a wooden bench.",
   "text": "Abba made six cupcakes. Three were pink. Three were green. He set them on the bench.",
   "ask": {
    "q": "Who put the cupcakes on the bench?",
    "answer": "Abba",
    "hint": "He points back to a name. Read the sentence before he.",
    "showWhy": "Abba made them. He set them on the bench. He is Abba.",
    "kind": "who + he, other words",
    "twin": {
     "text": "Dov had a big kite. He gave it to Ari.",
     "q": "Who gave Ari a gift?",
     "answer": "Dov",
     "hint": "He points back to a name. Read the sentence before he."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p2.webp",
   "order": "G2-CUP",
   "alt": "Eli runs in from the yard and stares at the plate. One spot on it is empty.",
   "text": "At lunch, Eli ran in from the yard. He went to the bench. One pink cupcake was gone!",
   "ask": {
    "q": "When did Eli find out one was missing?",
    "answer": "At lunch",
    "hint": "When is a time. Find the words that tell when Eli ran in.",
    "showWhy": "At lunch is a time. That is when.",
    "slot": "when",
    "fill": "at lunch",
    "kind": "when, other words",
    "twin": {
     "text": "At six, Dov ran to the den. His red cap was gone!",
     "q": "When did Dov find his cap was gone?",
     "answer": "At six",
     "hint": "When is a time. Find the time word."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p3.webp",
   "order": "G2-CUP",
   "alt": "Eli points at a dab of pink frosting on the plate. Pink drops lead out of the room.",
   "text": "Eli looked at the plate. It had a dab of pink frosting. A pink trail went to the den.",
   "ask": {
    "q": "What was on the plate? It is a clue!",
    "answer": "a dab of pink frosting",
    "also": [
     "pink frosting"
    ],
    "hint": "It points back to a thing. What did it have?",
    "showWhy": "It is the plate. It had a dab of pink frosting.",
    "slot": "what",
    "fill": "pink frosting",
    "clue": true,
    "kind": "what + it (clue)",
    "twin": {
     "text": "Ben had a cup. It had a bit of milk in it.",
     "q": "What was in the cup?",
     "answer": "a bit of milk",
     "hint": "It points back to the cup. What did it have?"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p4.webp",
   "order": "G2-CUP",
   "alt": "Shmuli sits on a round rug, reading a book. Eli peeks in at the door.",
   "text": "Eli went into the den. Shmuli sat down. He sat on the rug. He read a book.",
   "ask": {
    "q": "Where did Shmuli sit?",
    "answer": "on the rug",
    "hint": "He points back to a name. Look for the place where he sat.",
    "showWhy": "Shmuli sat down. He sat on the rug. He is Shmuli.",
    "kind": "where + he, two sentences",
    "twin": {
     "text": "Sam had a dog. He sat down. He sat on the deck.",
     "q": "Where did Sam sit?",
     "answer": "on the deck",
     "hint": "He points back to a name. Look for the place where he sat."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p5.webp",
   "order": "G2-CUP",
   "alt": "Shmuli shrugs and talks to Eli on the rug.",
   "text": "“Did you take a cupcake?” asked Eli. “Not me,” said Shmuli. “I only like the green ones.”",
   "ask": {
    "q": "What kind of cupcake does Shmuli like?",
    "answer": "the green ones",
    "also": [
     "green ones"
    ],
    "hint": "Shmuli is the one talking. Find what he says he likes.",
    "showWhy": "Shmuli says, “I only like the green ones.”",
    "kind": "what + I, other words",
    "twin": {
     "text": "“I like the big red ones,” said Tal. He got a plum.",
     "q": "What kind of plum does Tal like?",
     "answer": "the big red ones",
     "hint": "Tal is the one talking. Find what he says he likes."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p6.webp",
   "order": "G2-CUP",
   "alt": "Eli points at a white bunny on the sofa. The bunny has pink on his nose.",
   "text": "Then Eli saw Hop, his pet. Hop sat on the sofa. He had pink on his nose!",
   "ask": {
    "q": "Who had pink on his nose?",
    "answer": "Hop",
    "hint": "He points back to a name. Read the sentence before he.",
    "showWhy": "Hop sat on the sofa. He had pink on his nose. He is Hop.",
    "clue": true,
    "kind": "who + he (clue)",
    "twin": {
     "text": "Mo spotted the cat. It sat on his bed.",
     "q": "Where did the cat sit?",
     "answer": "on his bed",
     "hint": "It points back to the cat. Look for a place word."
    }
   },
   "picAfter": true
  },
  {
   "type": "suspects",
   "title": "Who took the pink cupcake?",
   "say": "Look at your clues. Who do you think it is?",
   "defaultClues": [
    "pink frosting"
   ],
   "extraClues": [
    "one pink cupcake is gone"
   ],
   "choices": [
    {
     "id": "shmuli",
     "pic": "/pics/g2-cup-sus-shmuli.webp",
     "say": "Shmuli",
     "reply": "Shmuli said he only likes the green ones. The one that is gone is pink.",
     "alt": "Shmuli shrugs with both hands up."
    },
    {
     "id": "hop",
     "pic": "/pics/g2-cup-sus-hop.webp",
     "say": "Hop",
     "reply": "Good clue! Hop had pink on his nose. Turn the page.",
     "alt": "A white bunny with one brown ear and pink on his nose."
    },
    {
     "id": "abba",
     "pic": "/pics/core-f-cast-abba.webp",
     "say": "Abba",
     "reply": "Abba made the cupcakes. Why would he take one? Turn the page and see."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p8.webp",
   "order": "G2-CUP",
   "alt": "Eli and a small bunny look up at the tall bench with the cupcakes on top.",
   "text": "“Hop, did you take it?” asked Eli. But Hop is not big. He can not jump up on the bench.",
   "ask": {
    "q": "What can Hop not do?",
    "answer": "jump up on the bench",
    "hint": "He points back to Hop. What can he not do?",
    "showWhy": "Hop is not big. He can not jump up on the bench.",
    "kind": "what + he",
    "twin": {
     "text": "Mitz is a cat. He is fat. He can not fit in the box.",
     "q": "What can Mitz not do?",
     "answer": "fit in the box",
     "hint": "He points back to Mitz. What can he not do?"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p9.webp",
   "order": "G2-CUP",
   "alt": "Abba walks in holding a plate with one pink cupcake. Eli, Shmuli and the bunny watch.",
   "text": "Just then, Abba came in. He had a plate in his hand. On it was the pink cupcake!",
   "ask": {
    "q": "Who had the pink cupcake?",
    "answer": "Abba",
    "hint": "He and it point back. Who came in, and what was on the plate?",
    "showWhy": "Abba came in. He had a plate. On it was the pink cupcake.",
    "slot": "who",
    "fill": "Abba",
    "kind": "who + he + it, two sentences",
    "twin": {
     "text": "Dov sat down. Zeidy came in. He had a mop. It had mud on it.",
     "q": "Who had the mop?",
     "answer": "Zeidy",
     "hint": "He points back to a name. Read the sentence before he."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p10.webp",
   "order": "G2-CUP",
   "alt": "Abba holds the pink cupcake and points down the hall. Eli and Shmuli smile.",
   "text": "“It is for Zeidy,” said Abba. “He is sick in bed. He likes pink best!”",
   "ask": {
    "q": "Who is sick in bed?",
    "answer": "Zeidy",
    "also": [],
    "hint": "He points back to a name. Who is Abba talking about?",
    "showWhy": "Abba says the cupcake is for Zeidy. Then he says, “He is sick.” He is Zeidy.",
    "kind": "who + he, other words",
    "twin": {
     "text": "“This hot dish is for Gad,” said Ima. “He is sick.”",
     "q": "Who is sick?",
     "answer": "Gad",
     "hint": "He points back to a name. Who is Ima talking about?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-cup-p11.webp",
   "order": "G2-CUP",
   "alt": "Earlier: Abba mixes pink frosting. The bunny sits on a chair by him. The clock shows ten.",
   "text": "Hop sat by Abba at ten. Hop got pink frosting on his nose. Then he hopped to the den.",
   "ask": {
    "q": "When did Hop get pink on his nose?",
    "answer": "at ten",
    "hint": "When is a time. Look for a time word.",
    "showWhy": "Hop sat by Abba at ten. That is when he got pink on his nose.",
    "kind": "when + he, two sentences",
    "twin": {
     "text": "Rex sat on the mat at six. Then he got a bath.",
     "q": "When did Rex sit on the mat?",
     "answer": "at six",
     "hint": "When is a time. Look for a time word."
    }
   },
   "picAfter": true
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/g2-cup-p3.webp",
   "alt": "Eli points at a dab of pink frosting on the plate. Pink drops lead out of the room.",
   "q": "Who took the pink cupcake? Say it with proof.",
   "answers": [
    {
     "t": "Abba took the pink cupcake",
     "ok": true
    },
    {
     "t": "Hop took the pink cupcake",
     "why": "Hop is not big. He can not jump up on the bench."
    },
    {
     "t": "Shmuli took the pink cupcake",
     "why": "Shmuli only likes the green ones."
    }
   ],
   "proofs": [
    {
     "t": "Abba came in. He had a plate in his hand. On it was the pink cupcake!",
     "ok": true,
     "why": "The plate was in Abba's hand. The pink cupcake was on it."
    },
    {
     "t": "He had pink on his nose!",
     "why": "That tells about Hop’s nose. It does not say who has the cupcake."
    },
    {
     "t": "“It is for Zeidy,” said Abba.",
     "why": "That tells who it is for. It does not say who has it."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Case solved!",
   "pic": "/pics/g2-cup-p10.webp",
   "alt": "Abba holds the pink cupcake and points down the hall. Eli and Shmuli smile."
  },
  {
   "type": "case",
   "title": "New case: The Lost Hat",
   "pic": "/pics/g2-cup-case.webp",
   "order": "G2-CUP",
   "alt": "A boy finds his blue cap on a bench in the yard.",
   "unseen": true,
   "text": "Zev lost his hat. It was not in his room. He ran to the yard. It was on the bench!",
   "asks": [
    {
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
    },
    {
     "q": "Where was the hat?",
     "answer": "on the bench",
     "hint": "It points back to the hat. Look for a place word.",
     "showWhy": "It was on the bench. It is the hat.",
     "slot": "where",
     "icon": "where",
     "label": "Where?",
     "kind": "where + it",
     "twin": {
      "text": "Dan lost his bag. It was in the van!",
      "q": "Where was the bag?",
      "answer": "in the van",
      "hint": "It points back to the bag. Look for a place word."
     }
    }
   ],
   "picAfter": true,
   "more": [
    {
     "text": "Gad had a new kite. He ran up the hill with it. It got stuck in a tree!",
     "pic": "/pics/striped-kite-with-tail.webp",
     "alt": "A striped kite with a long tail flying in the sky.",
     "asks": [
      {
       "q": "Who ran up the hill?",
       "answer": "Gad",
       "hint": "He points back to a name. Read back to find it.",
       "showWhy": "Gad had a new kite. He ran up the hill. He is Gad.",
       "slot": "who",
       "icon": "who",
       "label": "Who?",
       "kind": "who + he"
      },
      {
       "q": "Where was the kite?",
       "answer": "in a tree",
       "hint": "It points back to the kite. Look for a place word.",
       "showWhy": "It got stuck in a tree. It is the kite.",
       "slot": "where",
       "icon": "where",
       "label": "Where?",
       "kind": "where + it"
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
   "pic": "/pics/striped-kite-with-tail.webp",
   "alt": "A striped kite with a long tail high in the sky.",
   "picAfter": true,
   "unseen": true,
   "text": "It was Sunday. Dov and Zev ran to the pond. Zev had a kite. He let it go up!",
   "asks": [
    {
     "q": "Who let the kite go up?",
     "answer": "Zev",
     "slot": "who",
     "icon": "who",
     "label": "Who?",
     "kind": "who + he"
    },
    {
     "q": "What did Zev let go up?",
     "answer": "a kite",
     "also": [
      "kite"
     ],
     "slot": "what",
     "icon": "what",
     "label": "What?",
     "kind": "what + it"
    },
    {
     "q": "Where did Dov and Zev run?",
     "answer": "to the pond",
     "also": [
      "pond"
     ],
     "slot": "where",
     "icon": "where",
     "label": "Where?",
     "kind": "where, other words"
    },
    {
     "q": "When did Zev fly his kite?",
     "answer": "Sunday",
     "slot": "when",
     "icon": "when",
     "label": "When?",
     "kind": "when, two sentences",
     "also": [
      "It was Sunday"
     ]
    }
   ]
  },
  {
   "type": "done",
   "say": "You found who, what, where and when!",
   "pic": "/pics/g2-cup-cover.webp",
   "alt": "Abba, Eli and Shmuli smile at a plate of pink and green cupcakes. A white bunny peeks up."
  }
 ],
 "next": [
  {
   "text": "Eli made a boat from a box. He set it in the tub. It did not sink!",
   "pic": "/pics/brown-cardboard-box.webp",
   "alt": "A plain brown cardboard box.",
   "asks": [
    {
     "q": "What did Eli float in the tub?",
     "answer": "a boat",
     "also": [
      "boat",
      "a box",
      "box"
     ],
     "slot": "what",
     "icon": "what",
     "label": "What?",
     "kind": "what + it, other words"
    },
    {
     "q": "Where did Eli put the boat?",
     "answer": "in the tub",
     "slot": "where",
     "icon": "where",
     "label": "Where?",
     "kind": "where + it, other words"
    }
   ]
  }
 ],
 "mix": []
}));
