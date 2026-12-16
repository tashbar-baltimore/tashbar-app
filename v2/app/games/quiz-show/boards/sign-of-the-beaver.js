/* A ready-made game: questions and answers written by a Tashbar 5th grader about "The Sign of the Beaver".
   Pictures are from the shared art library (art/pics). Any game made in the Game Maker has this same shape. */
(window.QS_BOARDS = window.QS_BOARDS || []).push({
  id: 'sign-of-the-beaver',
  title: { top: 'SIGN OF THE', main: 'BEAVER', sub: 'SHOWDOWN' },
  tagline: 'The quiz show about the book. Questions written by a Tashbar 5th grader.',
  emoji: '🦫', logo: '/pics/beaver-at-dam.webp', bg: '/pics/crescent-moon-twilight-trees.webp', bonusPic: '/pics/dollar-bills-and-coins.webp',
  bonusName: 'BEAVER BONUS', finalName: 'FINAL TRAIL',
  theme: 'forest', music: 'rock',
  values: [100, 200, 300, 400],
  cats: [
    { name: 'PERSON', emoji: '👤', clues: [
      { q: "Who stole Matt's gun?", a: 'Ben', card: { style: 'wanted', top: 'WANTED', emoji: '🤠', sub: "BEN, for stealing Matt's gun" } },
      { q: 'Who saved Matt from the bees?', a: 'Saknis', note: "Attean's grandfather pulled Matt into the water.", qimg: '/pics/core-c45-p-bees.webp',
        card: { top: 'TO THE RESCUE!', emoji: '🐝💦', sub: 'Saknis pulled Matt into the pond' } },
      { q: "Who didn't like Matt at first, but then liked him?", a: "Attean's grandmother",
        card: { top: 'THE VILLAGE', emoji: '🛖', sub: 'At first she did not want Matt there' } },
      { q: 'Who asked Matt how his day was in school?', a: 'Sarah', note: "Sarah is Matt's sister.",
        card: { top: 'BACK HOME', emoji: '✉️🏠', sub: "Matt's family, far away in Quincy" } }
    ] },
    { name: 'PLACE', emoji: '🏕️', img: '/pics/forest-hiking-path-leaves.webp', clues: [
      { q: "Where is Matt's cabin?", a: 'In Maine', img: '/pics/qs-cabin-snow.webp' },
      { q: 'Where did Attean invite Matt to go?', a: 'The Indian village', img: '/pics/bonfire-by-lake.webp' },
      { q: 'Where did Matt live first?', a: 'Quincy', img: '/pics/qs-quincy-adams-birthplace.webp' },
      { q: "Which direction did Attean's people move to?", a: 'North', img: '/pics/compass-blue-dial.webp' }
    ] },
    { name: 'ANIMAL', emoji: '🐾', img: '/pics/beaver-in-clover-meadow.webp', clues: [
      { q: 'What animal did Attean give Matt?', a: 'A dog', img: '/pics/dog-sitting-on-grass.webp' },
      { q: 'What did Matt throw at the bear?', a: 'A rabbit', qimg: '/pics/brown-bear-catching-fish.webp', img: '/pics/qs-rabbit-cottontail.webp' },
      { q: 'What animal is the sign of the other tribe?', a: 'The turtle', note: "Attean's people are the Beaver.", img: '/pics/qs-turtle-painted.webp' },
      { q: 'Which animal did Attean refuse to save from the trap?', a: 'A fox', img: '/pics/qs-fox-red-snow.webp' }
    ] }
  ],
  final: { cat: 'THE STORY', q: 'Matt used a book to teach Attean how to do this.', a: 'To read', img: '/pics/core-t-cover-m68.webp' }
});
