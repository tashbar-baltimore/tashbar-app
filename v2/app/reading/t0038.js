/* v2/app/reading/t0038.js: Reading Grade 3, Review Room T-0038 (version 4) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0038.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0038.L03', game: { game: 'word-tower', skill: 'RDG.RR0038.L03' } }, {
 "id": "rd-t0038",
 "rr": "T-0038",
 "version": 4,
 "skill": "I can read two texts on the same topic, tell the most important point of each, and tell what both say and what only one says, and prove it with the words.",
 "builds": [
  "G2 T-0037 Two Rain Stories (same and different)",
  "Grade 3 main idea and key details (READ.COMP.L04)"
 ],
 "grade": "3",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/barn-owl.webp",
   "alt": "A barn owl with a round white face.",
   "title": "Two Texts, One Owl",
   "say": "Two writers wrote about the barn owl. Each tells something the other leaves out. Read both to learn more.",
   "button": "Open Text 1"
  },
  {
   "type": "tip",
   "say": "How to compare two texts on one topic",
   "rows": [
    {
     "slot": "who",
     "say": "Most important point: what is each text mostly about? Not one small fact, the big point."
    },
    {
     "slot": "what",
     "say": "Key details: which facts back up that point? Some are only in one text."
    },
    {
     "slot": "glass",
     "say": "Both tell: find a fact in Text 1, then look for it in Text 2."
    }
   ],
   "button": "Show me",
   "pic": "/pics/t2c-two-puzzle-pieces.webp",
   "alt": "Two white puzzle pieces side by side on a red cloth."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 2",
   "pic": "/pics/diamond-kite-in-sky.webp",
   "alt": "A kite with a long tail high in the sky.",
   "picAfter": true,
   "text": "Story 1: Sam has a red kite. The wind takes it up a tree.\n\nStory 2: Sam has a red kite. The wind takes it into the pond.",
   "ask": {
    "q": "What is not the same in the two stories?",
    "choices": [
     "Where the kite ends up",
     "The color of Sam's kite",
     "Who has the kite"
    ],
    "answer": "Where the kite ends up",
    "proof": [
     [
      "The wind takes it up a tree."
     ],
     [
      "The wind takes it into the pond."
     ]
    ],
    "pickHint": "Check each choice in both stories. Is it the same or not?",
    "hint": "Read both stories. Tap the part that changes in each one.",
    "showWhy": "In Story 1 the kite goes up a tree. In Story 2 it goes into the pond.",
    "kind": "review: same and different in two versions of a story (Grade 2)",
    "proofAll": true,
    "partNote": "Good. Now find the same part in the other story."
   }
  },
  {
   "type": "watch",
   "pic": "/pics/honey-bee-pollen-flower.webp",
   "alt": "A honey bee covered in yellow pollen on a purple flower.",
   "text": "Text 1: Bees fly from flower to flower. They drink the sweet juice and make honey in the hive.\n\nText 2: Bees help apple trees. When a bee visits a flower, it carries pollen, and the flower can grow into an apple.",
   "say": "Watch me compare two little texts about bees.",
   "demo": [
    {
     "say": "Same topic: both are about bees.",
     "mark": "Bees fly from flower to flower.|Bees help apple trees."
    },
    {
     "say": "Text 1's most important point: bees make honey.",
     "mark": "make honey in the hive."
    },
    {
     "say": "Text 2's most important point: bees help apples grow.",
     "mark": "the flower can grow into an apple."
    },
    {
     "say": "Both tell: bees visit flowers. Now you try, with two texts about owls!",
     "mark": "from flower to flower.|visits a flower,"
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/barn-owl.webp",
   "alt": "A barn owl with a round white face.",
   "text": "Text 1: Barn Owls\n\nA barn owl is a bird that hunts at night. It has a white, heart-shaped face and dark eyes. Barn owls often live in old barns, church towers and hollow trees. That is how they got their name.",
   "ask": {
    "q": "Where do barn owls often live?",
    "choices": [
     "In old buildings and holes in trees",
     "Only in barns, as their name says",
     "Out in the open, where they hunt at night"
    ],
    "answer": "In old buildings and holes in trees",
    "proof": [
     "often live in old barns, church towers and hollow trees"
    ],
    "pickHint": "Read the whole list of places, not just the first one.",
    "hint": "Find the sentence that tells where they live.",
    "twin": {
     "text": "The puffin is a small sea bird with a bright orange beak. Puffins often nest in holes on rocky cliffs by the sea. They dig the holes with their feet.",
     "q": "Where do puffins often nest?",
     "choices": [
      "In holes on the rocky cliffs",
      "Out on the sea, where they swim",
      "On top of the cliffs, in the open"
     ],
     "answer": "In holes on the rocky cliffs",
     "proof": [
      "Puffins often nest in holes on rocky cliffs by the sea."
     ],
     "hint": "Find the sentence that tells where they nest. Read all of it."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-p-owls.webp",
   "alt": "A barn owl with wide wings swoops toward a mouse on moonlit snow.",
   "text": "A barn owl eats mice and other small animals. It swallows a mouse whole! Later, it coughs up a little ball of fur and bones. This ball is called a pellet.\n\nA family of barn owls can eat more than a thousand mice in one year. Farmers are glad to have them, because mice eat the farmers' grain.",
   "ask": {
    "q": "What is this part of Text 1 mostly about?",
    "choices": [
     "Barn owls and the food they eat",
     "The pellets owls cough up, balls of fur and bones",
     "Farmers, who are glad the owls eat the mice"
    ],
    "answer": "Barn owls and the food they eat",
    "proof": [
     [
      "A barn owl eats mice and other small animals"
     ],
     [
      "A family of barn owls can eat more than a thousand mice in one year"
     ]
    ],
    "pickHint": "Two choices are just one small fact. Which one covers the whole page?",
    "hint": "Look at what each part of the page tells. Pick the choice that covers all of it.",
    "slot": "t1",
    "fill": "Owls and their food",
    "twin": {
     "text": "Squirrels bury nuts in the fall. In winter, they dig them up to eat. Some nuts they forget. Those nuts can grow into new trees!",
     "q": "What is this text mostly about?",
     "choices": [
      "How squirrels keep food for the cold months",
      "The trees that grow from forgotten nuts",
      "Why squirrels forget where the nuts are"
     ],
     "answer": "How squirrels keep food for the cold months",
     "proof": [
      [
       "Squirrels bury nuts in the fall."
      ],
      [
       "In winter, they dig them up to eat."
      ]
     ],
     "hint": "Which choice fits every sentence, not just one?",
     "proofAll": true,
     "partNote": "Good. Now find the other piece."
    },
    "proofAll": true,
    "partNote": "Good. Now find the other piece."
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-barn-owl-heart-face.webp",
   "alt": "A barn owl's white, heart-shaped face with two dark eyes, up close.",
   "text": "Text 2: How an Owl Hunts in the Dark\n\nA barn owl can catch a mouse in a dark barn, even when it cannot see it. How? It uses its ears.\n\nThe owl's round face works like a dish. It gathers tiny sounds and sends them to the owl's ears.",
   "ask": {
    "q": "Text 2 is about the same bird. What is it mostly about?",
    "choices": [
     "How an owl hunts by sound",
     "Why the owl's face is shaped like a dish",
     "How a barn owl sees well in a dark barn"
    ],
    "answer": "How an owl hunts by sound",
    "proof": [
     "It uses its ears"
    ],
    "pickHint": "Read the title of Text 2 again. Then read the answer to its question, How?",
    "hint": "Find how the owl catches a mouse it cannot see.",
    "slot": "t2",
    "fill": "How owls hunt in the dark",
    "twin": {
     "text": "How a Bat Finds Bugs\n\nA bat flies at night. It makes high squeaks. The squeaks bounce off a bug and come back to the bat's ears. Now the bat knows where the bug is.",
     "q": "What is this text mostly about?",
     "choices": [
      "How a bat finds food by sound",
      "How a bat sees bugs in the dark",
      "Why bats fly only at night"
     ],
     "answer": "How a bat finds food by sound",
     "proof": [
      "The squeaks bounce off a bug and come back to the bat's ears."
     ],
     "hint": "Read the title. Then find how the bat answers it."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-barn-owl-wings-spread.webp",
   "alt": "A barn owl flies low over the grass with its wings spread wide.",
   "text": "An owl's two ears are not at the same height. One is a little higher than the other. A sound reaches each ear at a slightly different time, so the owl can tell exactly where the mouse is.\n\nThe owl's feathers have soft, fuzzy edges. They make its wings quiet, so the mouse never hears it coming.",
   "ask": {
    "q": "Which key detail does only Text 2 give?",
    "choices": [
     "Its ears are not lined up.",
     "Barn owls often live in old barns.",
     "A barn owl has a white, heart-shaped face."
    ],
    "answer": "Its ears are not lined up.",
    "proof": [
     "An owl's two ears are not at the same height.",
     "One is a little higher than the other."
    ],
    "pickHint": "Two of these were in Text 1. Which one is new?",
    "hint": "Find what Text 2 says about the owl's ears. Was that in Text 1?",
    "twin": {
     "text": "Text 1: Frogs lay eggs in ponds. The eggs hatch into tadpoles.\n\nText 2: Tadpoles live in ponds. They grow legs, and their tails shrink. Then they hop out as frogs.",
     "q": "Which key detail does only Text 2 give?",
     "choices": [
      "A tadpole's tail gets smaller.",
      "Frogs lay their eggs in ponds.",
      "Eggs hatch into tadpoles in the pond."
     ],
     "answer": "A tadpole's tail gets smaller.",
     "proof": [
      "They grow legs, and their tails shrink."
     ],
     "hint": "Check each choice. Is it in Text 1 too? Pick the one that is not."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/barn-owl.webp",
   "alt": "A barn owl with a round white face.",
   "text": "Text 1 says: A barn owl is a bird that hunts at night. It has a white, heart-shaped face.\n\nText 2 says: A barn owl can catch a mouse in a dark barn, even when it cannot see it. The owl's round face works like a dish.",
   "ask": {
    "q": "What do BOTH texts tell?",
    "choices": [
     "Barn owls hunt in the dark.",
     "A barn owl's face is shaped like a heart.",
     "A barn owl's face works like a dish."
    ],
    "answer": "Barn owls hunt in the dark.",
    "proof": [
     "hunts at night",
     "catch a mouse in a dark barn"
    ],
    "pickHint": "Check each choice in Text 1, then in Text 2. Which one is in both?",
    "hint": "Tap it in Text 1, then in Text 2.",
    "proofAll": true,
    "partNote": "Yes, Text 1 says it. Now find it in Text 2.",
    "slot": "both",
    "fill": "Owls hunt in the dark",
    "twin": {
     "text": "Text 1: Camels live in hot, dry places. They can walk for days without a drink.\n\nText 2: A camel's hump holds fat, not water. The fat helps a camel go a long time without food or water.",
     "q": "What do BOTH texts tell?",
     "choices": [
      "They do not need much water.",
      "A camel's hump is full of water.",
      "Camels live in hot, dry places."
     ],
     "answer": "They do not need much water.",
     "proof": [
      [
       "They can walk for days without a drink."
      ],
      [
       "The fat helps a camel go a long time without food or water."
      ]
     ],
     "proofAll": true,
     "partNote": "Yes, Text 1 says it. Now find it in Text 2.",
     "hint": "Find it in Text 1. Then look for the same idea in Text 2."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-barn-owl-heart-face.webp",
   "alt": "A barn owl's white, heart-shaped face with two dark eyes, up close.",
   "q": "What does Text 2 add that Text 1 leaves out? Say it with proof.",
   "answers": [
    {
     "t": "How the owl hunts by sound",
     "ok": true
    },
    {
     "t": "Where barn owls live",
     "why": "Text 1 tells that. Text 2 does not."
    },
    {
     "t": "That owls see well in the dark",
     "why": "Text 2 says the owl catches a mouse it cannot see."
    }
   ],
   "proofs": [
    {
     "t": "It uses its ears.",
     "ok": true,
     "why": "Text 2 says the owl finds the mouse with its ears."
    },
    {
     "t": "This ball is called a pellet.",
     "why": "That is from Text 1, about what owls eat."
    },
    {
     "t": "That is how they got their name.",
     "why": "That is from Text 1, about where owls live."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Two owl texts, put together!",
   "stamp": "Compared!",
   "button": "Two new texts ▶",
   "pic": "/pics/barn-owl.webp",
   "alt": "A barn owl with a white, heart-shaped face."
  },
  {
   "type": "case",
   "title": "New: two texts about the moon",
   "pic": "/pics/moon-phases.webp",
   "alt": "Photos of the moon in a row, from a thin crescent to full and back.",
   "text": "Text 1: The Moon\n\nThe moon goes around the earth about once a month. It has no air and no water. In 1969, astronauts walked on it.\n\nText 2: Why the Moon Shines\n\nThe moon makes no light of its own. Sunlight bounces off it. As it goes around the earth, we see more or less of its sunny side.",
   "asks": [
    {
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
    },
    {
     "q": "What is Text 2 mostly about?",
     "choices": [
      "Why the moon shines and seems to change shape",
      "How the moon makes its own bright light",
      "The trip the moon takes around the earth each month"
     ],
     "answer": "Why the moon shines and seems to change shape",
     "proof": [
      "Sunlight bounces off it",
      "As it goes around the earth, we see more or less of its sunny side."
     ],
     "pickHint": "Read the title of Text 2.",
     "hint": "Find where the moon's light comes from.",
     "slot": "t2",
     "label": "Text 2",
     "icon": "what",
     "twin": {
      "text": "Why Leaves Fall\n\nIn the fall, days get short and cold. Trees stop feeding their leaves. The leaves dry up and drop off.",
      "q": "What is this text mostly about?",
      "choices": [
       "Why trees go bare when it gets cold",
       "How short and cold the fall days get",
       "How trees feed their leaves all year"
      ],
      "answer": "Why trees go bare when it gets cold",
      "proof": [
       "Trees stop feeding their leaves.",
       "The leaves dry up and drop off."
      ],
      "hint": "Read the title. Which choice answers its question?"
     }
    },
    {
     "q": "What do BOTH texts tell?",
     "choices": [
      "The moon circles the earth.",
      "Astronauts walked on the moon.",
      "Sunlight bounces off the moon."
     ],
     "answer": "The moon circles the earth.",
     "proof": [
      "goes around the earth"
     ],
     "pickHint": "Look for a fact in Text 1. Is it in Text 2 too?",
     "hint": "Find the words about the moon and the earth in both texts.",
     "slot": "both",
     "label": "Both tell",
     "icon": "glass",
     "twin": {
      "text": "Text 1: Whales are huge animals that live in the sea. They come up to breathe air.\n\nText 2: A whale breathes through a hole on top of its head. It must swim up to the top of the water to get air.",
      "q": "What do BOTH texts tell?",
      "choices": [
       "A whale cannot stay under the water all the time.",
       "Whales are the biggest fish in the sea.",
       "A whale has a hole on top of its head."
      ],
      "answer": "A whale cannot stay under the water all the time.",
      "proof": [
       "They come up to breathe air.",
       "It must swim up to the top of the water to get air."
      ],
      "hint": "Find a fact in Text 1. Then look for it in Text 2."
     }
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Two more texts. You do it alone!",
   "pic": "/pics/beaver-at-dam.webp",
   "alt": "A beaver in the water next to a pile of sticks.",
   "picAfter": true,
   "unseen": true,
   "text": "Text 1: Beavers\n\nA beaver's orange front teeth never stop growing. Beavers chew on wood all day. That keeps their teeth from getting too long.\n\nText 2: More About Beavers\n\nBeavers cut down small trees with their strong teeth. They pile sticks and mud across a stream. This dam makes a pond, where the beaver builds its home, a lodge.",
   "asks": [
    {
     "q": "What is Text 1 mostly about?",
     "choices": [
      "A beaver's teeth and chewing",
      "How beavers build a dam in a stream",
      "How beavers make a pond from a stream"
     ],
     "answer": "A beaver's teeth and chewing",
     "proof": [
      "front teeth never stop growing"
     ],
     "slot": "t1",
     "label": "Text 1",
     "icon": "who"
    },
    {
     "q": "What is Text 2 mostly about?",
     "choices": [
      "How beavers build dams",
      "Why beaver teeth are orange",
      "Why beavers chew wood all day"
     ],
     "answer": "How beavers build dams",
     "proof": [
      "pile sticks and mud across a stream"
     ],
     "slot": "t2",
     "label": "Text 2",
     "icon": "what"
    },
    {
     "q": "What do BOTH texts tell?",
     "choices": [
      "Beavers use their teeth on wood.",
      "A beaver's home is called a lodge.",
      "Beaver teeth never stop growing."
     ],
     "answer": "Beavers use their teeth on wood.",
     "proof": [
      [
       "Beavers chew on wood all day"
      ],
      [
       "Beavers cut down small trees with their strong teeth"
      ]
     ],
     "slot": "both",
     "label": "Both tell",
     "icon": "glass",
     "proofAll": true
    },
    {
     "q": "Which detail does only Text 1 give?",
     "choices": [
      "Chewing keeps beaver teeth from getting too long.",
      "Beavers use their strong teeth on wood.",
      "Beavers pile sticks and mud across a stream."
     ],
     "answer": "Chewing keeps beaver teeth from getting too long.",
     "proof": [
      "That keeps their teeth from getting too long"
     ],
     "slot": "only",
     "label": "Only Text 1",
     "icon": "what"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can compare two texts on one topic!",
   "pic": "/pics/core-c45-p-owls.webp",
   "alt": "A drawing of a barn owl swooping toward a mouse on snowy ground at night."
  }
 ],
 "next": [
  {
   "text": "Text 1: Pine Trees\n\nPine trees stay green all winter. A pine tree has needles, not flat leaves. The needles have a waxy coat that keeps water in.\n\nText 2: More About Pine Trees\n\nA pine tree has needles, and it makes its seeds inside cones. When a cone dries, it opens, and the seeds blow away.",
   "pic": "/pics/pine-cone.webp",
   "alt": "A brown pine cone lying on pine needles.",
   "asks": [
    {
     "q": "What is Text 1 mostly about?",
     "choices": [
      "How pine trees stay green in winter",
      "How pine seeds travel",
      "How cones open when they dry"
     ],
     "answer": "How pine trees stay green in winter",
     "proof": [
      "stay green all winter"
     ],
     "slot": "t1",
     "label": "Text 1",
     "icon": "who"
    },
    {
     "q": "What is Text 2 mostly about?",
     "choices": [
      "How pine cones hold and spread seeds",
      "Why needles are waxy",
      "Why pine trees stay green"
     ],
     "answer": "How pine cones hold and spread seeds",
     "proof": [
      "makes its seeds inside cones"
     ],
     "slot": "t2",
     "label": "Text 2",
     "icon": "what"
    },
    {
     "q": "What do BOTH texts tell?",
     "choices": [
      "Pine trees have needles.",
      "Pine trees stay green all winter.",
      "The seeds blow away."
     ],
     "answer": "Pine trees have needles.",
     "proof": [
      [
       "has needles, not flat leaves"
      ],
      [
       "has needles, and it makes its seeds"
      ]
     ],
     "slot": "both",
     "label": "Both tell",
     "icon": "glass",
     "proofAll": true
    },
    {
     "q": "Which detail does only Text 2 give?",
     "choices": [
      "A cone opens when it dries.",
      "Pine needles have a waxy coat.",
      "Pine trees stay green all winter."
     ],
     "answer": "A cone opens when it dries.",
     "proof": [
      "When a cone dries, it opens"
     ],
     "slot": "only",
     "label": "Only Text 2",
     "icon": "what"
    }
   ]
  }
 ],
 "mix": [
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
  },
  {
   "from": "T-0017",
   "text": "Before the siyum, Shlomo and Boruch set up the tables. Shlomo wanted to push them together fast. Boruch took out a tape measure. “Let’s measure first,” he said. Shlomo rolled his eyes, but he held the tape. The tables were too short for the cloth! They found one more table just in time.",
   "pic": "/pics/core-math-meas0402-today.webp",
   "alt": "In a beis medrash, two boys stretch a measuring tape along a long table while friends watch.",
   "ask": {
    "q": "What is Boruch like?",
    "choices": [
     "Careful",
     "Fast: he pushes the tables",
     "Grumpy: he rolls his eyes"
    ],
    "answer": "Careful",
    "proof": [
     "Let’s measure first,"
    ],
    "pickHint": "What does Boruch want to do before they push the tables?",
    "hint": "Tap what Boruch says.",
    "slot": "boruch",
    "icon": "who",
    "label": "Boruch:",
    "twin": {
     "text": "Mendy and Avi made a model car. Avi wanted to paint it right away. Mendy said, “Let the glue dry first.” They waited, and the car held together.",
     "q": "What is Mendy like?",
     "choices": [
      "Patient",
      "In a rush to paint the car",
      "Sloppy"
     ],
     "answer": "Patient",
     "proof": [
      "Let the glue dry first."
     ],
     "hint": "Find what Mendy wants to do before they paint."
    }
   }
  }
 ]
}));
