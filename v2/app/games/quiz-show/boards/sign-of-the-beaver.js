/* A ready-made game: questions and answers written by a Tashbar 5th grader about "The Sign of the Beaver".
   Pictures named here are in media/pics. Any game made in the Game Maker has this same shape. */
(window.QS_BOARDS = window.QS_BOARDS || []).push({
  id: 'sign-of-the-beaver',
  title: { top: 'SIGN OF THE', main: 'BEAVER', sub: 'SHOWDOWN' },
  tagline: 'The quiz show about the book. Questions written by a Tashbar 5th grader.',
  emoji: '🦫', logo: 'host-beaver.jpg', bg: 'background.jpg', bonusPic: 'bonus.jpg',
  bonusName: 'BEAVER BONUS', finalName: 'FINAL TRAIL',
  theme: 'forest', music: 'rock',
  values: [100, 200, 300, 400],
  cats: [
    { name: 'PERSON', emoji: '👤', clues: [
      { q: "Who stole Matt's gun?", a: 'Ben', card: { style: 'wanted', top: 'WANTED', emoji: '🤠', sub: "BEN, for stealing Matt's gun" } },
      { q: 'Who saved Matt from the bees?', a: 'Saknis', note: "Attean's grandfather pulled Matt into the water.", qimg: 'ans-person-200.jpg',
        card: { top: 'TO THE RESCUE!', emoji: '🐝💦', sub: 'Saknis pulled Matt into the pond' } },
      { q: "Who didn't like Matt at first, but then liked him?", a: "Attean's grandmother",
        card: { top: 'THE VILLAGE', emoji: '🛖', sub: 'At first she did not want Matt there' } },
      { q: 'Who asked Matt how his day was in school?', a: 'Sarah', note: "Sarah is Matt's sister.",
        card: { top: 'BACK HOME', emoji: '✉️🏠', sub: "Matt's family, far away in Quincy" } }
    ] },
    { name: 'PLACE', emoji: '🏕️', img: 'cat-place.jpg', clues: [
      { q: "Where is Matt's cabin?", a: 'In Maine', img: 'ans-place-100.jpg' },
      { q: 'Where did Attean invite Matt to go?', a: 'The Indian village', img: 'ans-place-200.jpg' },
      { q: 'Where did Matt live first?', a: 'Quincy', img: 'ans-place-300.jpg' },
      { q: "Which direction did Attean's people move to?", a: 'North', img: 'ans-place-400.jpg' }
    ] },
    { name: 'ANIMAL', emoji: '🐾', img: 'cat-animal.jpg', clues: [
      { q: 'What animal did Attean give Matt?', a: 'A dog', img: 'ans-animal-100.jpg' },
      { q: 'What did Matt throw at the bear?', a: 'A rabbit', qimg: 'bear.jpg', img: 'ans-animal-200.jpg' },
      { q: 'What animal is the sign of the other tribe?', a: 'The turtle', note: "Attean's people are the Beaver.", img: 'ans-animal-300.jpg' },
      { q: 'Which animal did Attean refuse to save from the trap?', a: 'A fox', img: 'ans-animal-400.jpg' }
    ] }
  ],
  final: { cat: 'THE STORY', q: 'Matt used a book to teach Attean how to do this.', a: 'To read', img: 'ans-final.jpg' }
});
