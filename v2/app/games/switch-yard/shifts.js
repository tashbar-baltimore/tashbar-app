/* v2/app/games/switch-yard/shifts.js: THE SWITCH YARD's year (G-SWITCH, 2026-12-24; Meir 2026-12-23 6:40 PM ET, GAMES-2-REBUILD.md
   "Year-long mastery play"). The 16 chapters (platforms) of bank.js go in three SHIFTS. Each shift adds ONE real move that uses the
   grammar he is learning, plus a bigger job in the yard. The lines (bank.js), the judge, the cuts and the pay stay the same.
     first    : the base game. He drives each car and sets the points; the stop board always waits for him.
     junction : + THE COUPLING CHECK. After a cut (or every 4th car on a 3- or 4-track line) two loose wagons wait on the side track.
                He picks the one that may couple: on a sort line the wagon that goes on the same track as the car he just sent
                (a new sentence, the same rule); on a word line the wagon whose sentence is written right; on a find line the wagon
                that lights the right word. It is the lesson's own skill on a fresh example (a transfer check), never a new skill.
     express  : + THE DISPATCHER'S BOARD. The board shows the NEXT car while this one rolls in. He may read ahead and set its points
                early, so a fluent boy keeps the trains flowing; a boy who takes his time loses nothing (the stop board still waits,
                no clock, no pay for speed).
   The game reads only SWSHIFT.of(chapterId) and SWSHIFT.list. Add a chapter to a shift here; nothing else changes. */
window.SWSHIFT = (function () {
  var list = [
    { id: 'first', name: 'First shift', chapters: ['q1', 'q2', 'p1', 'p2', 'p3'], who: 'a new signalman (Grade 2)',
      move: 'Drive each car and set the points.',
      learn: ['Read the car.', 'Pull the lever for its track.', 'Hold Go. Brake before your train.'],
      job: 'Make up the morning trains.', reward: 'The morning trains leave on time.' },
    { id: 'junction', name: 'Junction shift', chapters: ['p4', 'p5', 'q3a', 'q3b', 'q4', 'q4b'], who: 'a growing signalman (Grades 3 and 4)',
      move: 'New: the coupling check.',
      learn: ['Two loose wagons wait on the side track.', 'Only one may join the train.', 'Use the same rule on the new sentence.'],
      job: 'Couple the freight wagons at the Junction.', reward: 'Every freight wagon you couple rides out with the train.' },
    { id: 'express', name: 'Express shift', chapters: ['q5a', 'q5b', 'q6a', 'q6b', 'q6c'], who: 'the dispatcher (Grades 5 and 6)',
      move: "New: the dispatcher's board.",
      learn: ['The board shows the NEXT car.', 'Read ahead. You may set its points early.', 'No rush: the stop board always waits.'],
      job: 'Run the express trains without a stop.', reward: 'Cars you set ahead roll straight through.' }
  ];
  var by = {}; list.forEach(function (s, n) { s.n = n; s.chapters.forEach(function (c) { by[c] = s; }); });
  return { list: list, of: function (ch) { return by[ch] || list[0]; } };
})();
