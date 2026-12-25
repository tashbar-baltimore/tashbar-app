/* v2/app/games/flight/help.js: The Valley Flight's words: the ask on the card, what the voice says, and "How to do it" for each level
   (the lesson's own steps, in plain words). Every miss line is at most 10 words (GKIT.miss); they live in bank.js. */
(function () {
  'use strict';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* a point stays on one line: (3, 5) */
  function nums(t) { return esc(t).replace(/\((\d+), (\d+)\)/g, '<span class="fl-pt">($1,&nbsp;$2)</span>'); }
  var STEPS = {
    G1: ['Start where the two roads meet. That is 0.', 'Count the posts across to the flare. That is the first number.', 'Then count the posts up. That is the second number.', 'Across first, then up: (3, 5) is 3 across, 5 up.'],
    G2: ['Find the first number on the across road.', 'Go up from there. Count the second number.', 'Tap that crossing. Then tap Drop.', 'How far on one road? Take away the smaller number.'],
    G3: ['A rectangle has 4 square corners.', 'The 4th corner is across from one lantern and up from the other.', 'To fly a path, go across first. Then go up.'],
    G4: ['Across first, then up.', 'Count jumps, not posts.', 'The 4th corner lines up with the others.'],
    F1: ['Read the side boards.', 'All 3 sides the same: equilateral.', 'Just 2 sides the same: isosceles.', 'No two sides the same: scalene.', 'Parallel sides never meet, like train tracks.', 'Perpendicular roads cross at a square corner.'],
    F2: ['Find the biggest corner.', 'One square corner: a right triangle.', 'Wider than a square corner: obtuse. All smaller: acute.', 'Rectangle: 4 square corners. Rhombus: 4 equal sides.', 'Parallelogram: 2 pairs of parallel sides. Trapezoid: just 1 pair.', 'Kite: two short sides meet, two long sides meet.'],
    F3: ['A line of symmetry folds the field into two halves that match.', 'Try each fold: up and down, side to side, corner to corner.', 'A rectangle folds 2 ways. Not on the slant.', 'A square folds 4 ways.'],
    F4: ['Read the sides and the corners first.', 'Count the pairs of parallel sides.', 'Fold it in your mind. Do the halves match?'],
    R1: ['Start where the two roads meet. That is 0.', 'Count the posts across. That is the first number.', 'Then count the posts up. That is the second number.', 'From the flare: go across first, then up.'],
    R2: ['Start at a sandbag.', 'Count the jumps across for the side across.', 'Count the jumps up for the side up.', 'A square: all 4 sides the same.', 'A rectangle: 4 square corners. Each corner lines up with two others.'],
    R3: ['The boat goes along the lines only.', 'It turns once, at a corner on both lines.', 'A tree blocks one corner. Turn at the other one.', 'How far? Count the jumps across. Count the jumps up. Add them.', 'The rope: both roofs are on one road. Take away the smaller number.'],
    R4: ['Hour goes across. The water goes up.', 'How much does it go up each hour? Look at two hours in a row.', 'Add that once: the next hour. Drop the lantern there.', 'The wall: add it once more, one hour later.'],
    E1: ['Put your finger on one side. Count it.', 'Go around. Count each side once.', '3 sides: triangle. 4 sides: quadrilateral.', '5 sides: pentagon. 6 sides: hexagon.'],
    E2: ['A square corner is a right angle.', 'Hold the carpenter square in each corner.', 'It fits just right? That is a square corner.', 'Count only the corners that fit.', 'Rectangle: 4 square corners. Rhombus: 4 equal sides, no square corners.'],
    E3: ['Count the sides first. Then name the shape.', 'Check each corner with the square.', 'Count only the corners that fit.']
  };
  var TAG = { gauge: 'The river', rope: 'The rope', roof: 'Drop the raft', roofwalk: 'Fly to the roof', wall: 'Close the wall', island: 'Build the island', route: 'Find the open way', routefar: 'How far?', boatfar: 'How far?', gate: 'Name the point', what: 'Which house?', drop: 'Drop the crate', far: 'How far?', corner: 'The 4th lantern', walk: 'Fly the path', land: 'Land', count: 'Count', roads: 'Two roads' };
  window.FLIGHTHELP = {
    esc: esc, nums: nums,
    prompt: function (it) { return { html: nums(it.t), say: it.say, tag: TAG[it.kind] || '' }; },
    steps: function (lv) { return STEPS[lv] || []; },
    spoken: function (t) { return String(t || '').replace(/\((\d+), (\d+)\)/g, '$1, $2').replace(/→|↑/g, '').replace(/\s+/g, ' ').trim(); }
  };
})();
