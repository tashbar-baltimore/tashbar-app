/* v2/app/k1/ladder.js: THE K-1 LADDERS (K1M, docs/v2-all/K1-MOVE.md section 2; HoS 2026-12-18: all K-1 learning and games move into 2.0).
   One ladder per subject and grade, in skill order. Every rung = a lesson (first half, on the lesson engine) + its game level (second half).
   The K-1 castle's garden path (royal/k1.js, k1Packs) reads this file: each rung is one stone, in this order.
   lesson: the lesson page (null = not built yet: the stone stays closed). game: the game half (what games/half.js opens after the lesson).
   Kriyah is Kriyah Kingdom's own ladder (Prompt E): its stones open Kriyah Kingdom; their list comes from there, never from here. */
(function () {
  var r = function (id, name, lesson, game) { return { id: id, name: name, lesson: lesson ? '/' + lesson + '.html' : null, game: game || null }; };
  self.K1_LADDER = {
    0: {
      Math: [
        r('K-M1', 'See how many, 1 to 5', 'g0-math/look5', 'K Numbers: Peek'),
        r('K-M2', 'Count to 10 from any number', 'g0-math/say10', 'K Numbers: Count and jump'),
        r('K-M3', 'Count things to 10', 'g0-math/count10', 'K Numbers: Give me'),
        r('K-M4', 'Numbers 0 to 5', 'g0-math/num05', 'K Numbers: Match the number'),
        r('K-M5', 'Numbers 6 to 10', 'g0-math/num610', 'K Numbers: Bead push'),
        r('K-M6', 'Numbers in order to 10', 'g0-math/order10', 'K Numbers: Path race'),
        r('K-M7', 'More, fewer, the same', 'g0-math/more10', 'K Numbers: More or less'),
        r('K-M8', 'Two parts make 5', 'g0-math/parts5', 'K Numbers: Shake and Spill'),
        r('K-M9', 'Two parts make the whole', 'g0-math/parts', 'K Numbers: Shake and Spill to Ten'),
        r('K-M10', 'What makes 10', 'g0-math/ten', 'The Builders\u2019 Yard: K3'),
        r('K-M11', 'Put together', 'g0-math/join', 'The Builders\u2019 Yard: K4'),
        r('K-M12', 'Take away', 'g0-math/take', 'The Builders\u2019 Yard: K4'),
        r('K-M13', 'Add or take away?', 'g0-math/which', 'K Numbers: Story builder'),
        r('K-M14', '11 to 20: ten and some more', 'g0-math/teen', 'The Builders\u2019 Yard: K2'),
        r('K-M15', 'Count each one once, to 20', 'g0-math/count', 'The Builders\u2019 Yard: K1'),
        r('K-M16', 'After and before, to 20', 'g0-math/next', 'K Numbers: Path race to 20'),
        r('K-M17', 'Missing numbers to 20', 'g0-math/miss', null),
        r('K-M18', 'More and less to 20', 'g0-math/more', null),
        r('K-M19', 'Count to 100', 'g0-math/tens', 'The Builders\u2019 Yard: K5'),
        r('K-M20', 'Longer and shorter', 'g0-math/long', 'Market Street: the ribbon shop'),
        r('K-M21', 'Where is it?', 'g0-math/where', 'Market Street: the fruit shelf'),
        r('K-M22', 'Sort and count', 'g0-math/sort', 'K Shapes: Clean-up boxes'),
        r('K-M23', 'Everything this year', 'g0-math/kreview', 'K Numbers: Graduation')
      ],
      Shapes: [
        r('K-S1', 'Circles', null, 'K Shapes: Find the circles'), r('K-S2', 'Squares', null, 'K Shapes: Find the squares'),
        r('K-S3', 'Triangles', null, 'K Shapes: Find the triangles'), r('K-S4', 'Rectangles', null, 'K Shapes: Find the rectangles'),
        r('K-S5', 'Hexagons', null, 'K Shapes: Find the hexagons'), r('K-S6', 'Sides and corners', null, 'K Shapes: Count the corners'),
        r('K-S7', 'Flat or solid', null, 'K Shapes: Flat or solid?'), r('K-S8', 'Build with shapes', null, 'K Shapes: Build with shapes'),
        r('K-S9', 'Big and small', null, 'K Shapes: Big and small'), r('K-S10', 'Heavy and light', null, 'K Shapes: Heavy and light'),
        r('K-S12', 'Patterns: what comes next', null, 'K Shapes: Pattern train'), r('K-S13', 'Fix the pattern', null, 'K Shapes: Fix the pattern')
      ],
      English: [
        r('K-R1', 'Books go left to right', 'k-read/r1', 'K ABC Unit 1'), r('K-R2', 'Hear rhymes', 'k-read/r2', 'K ABC Unit 1'),
        r('K-R3', 'Clap word parts', 'k-read/r3', 'K ABC Unit 1'), r('K-R4', 'Hear the first sound', 'k-read/r4', 'K ABC Unit 1'),
        r('K-R5', 'The sound s', 'k-read/r5', 'K ABC Unit 2: s'), r('K-R6', 'The sound a', 'k-read/r6', 'K ABC Unit 2: a'),
        r('K-R7', 'The sound t', 'k-read/r7', 'K ABC Unit 2: t'), r('K-R8', 'The sound p', 'k-read/r8', 'K ABC Unit 2: p'),
        r('K-R9', 'Blend s a t p', 'k-read/r9', 'K ABC Unit 2'), r('K-R10', 'The sound i', 'k-read/r10', 'K ABC Unit 3: i'),
        r('K-R11', 'The sound n', 'k-read/r11', 'K ABC Unit 3: n'), r('K-R12', 'The sound m', 'k-read/r12', 'K ABC Unit 3: m'),
        r('K-R13', 'The sound d', 'k-read/r13', 'K ABC Unit 3: d'), r('K-R14', 'Sound boxes', 'k-read/r14', 'K ABC Unit 3'),
        r('K-R15', 'Review A', 'k-read/r15', 'K ABC Review A'),
        r('K-R16', 'The sound g', 'k-read/r16', 'K ABC Unit 4: g'),
        r('K-R17', 'The sound o', 'k-read/r17', 'K ABC Unit 4: o'),
        r('K-R18', 'The sound c', 'k-read/r18', 'K ABC Unit 4: c'),
        r('K-R19', 'The sound k', 'k-read/r19', 'K ABC Unit 4: k'),
        r('K-R20', 'The sound e', 'k-read/r20', 'K ABC Unit 4: e'),
        r('K-R21', 'The sound u', 'k-read/r21', null),
        r('K-R22', 'The sound r', 'k-read/r22', null),
        r('K-R23', 'The sound h', 'k-read/r23', null),
        r('K-R24', 'The sound b', 'k-read/r24', null),
        r('K-R25', 'The sound f', 'k-read/r25', null),
        r('K-R26', 'The sound l', 'k-read/r26', null),
        r('K-R27', 'The sound j', 'k-read/r27', null),
        r('K-R28', 'The sound v', 'k-read/r28', null),
        r('K-R29', 'The sound w', 'k-read/r29', null),
        r('K-R30', 'The sound y', 'k-read/r30', null),
        r('K-R31', 'The sound z', 'k-read/r31', null),
        r('K-R32', 'Review B: x and qu', 'k-read/r32', null),
        r('K-R33', 'Letter names', 'k-read/r33', null),
        r('K-R34', 'Big and small letters', 'k-read/r34', null),
        r('K-R35', 'Middle sounds', 'k-read/r35', null),
        r('K-R36', 'Read a short word', 'k-read/r36', null),
        r('K-R37', 'Every sound', 'k-read/r37', null),
        r('K-R38', 'Heart words 1', 'k-read/r38', null),
        r('K-R39', 'Heart words 2', 'k-read/r39', null),
        r('K-R40', 'Review C', 'k-read/r40', null),
        r('K-R41', 'My first sentence', 'k-read/r41', null),
        r('K-R42', 'Things and doing words', 'k-read/r42', null),
        r('K-R43', 'sh, ch, th', 'k-read/r43', null),
        r('K-R44', 'A little story', 'k-read/r44', null),
        r('K-R45', 'Another story', 'k-read/r45', null),
        r('K-R46', 'I can read!', 'k-read/r46', null)
      ],
      Kriyah: 'kingdom'
    },
    1: {
      Math: [
        ['count20', 'Count to 20'], ['tens1', 'Count by tens'], ['tens2', 'Tens and ones'], ['tens3', 'Fill in the tens and ones'], ['tens4', '47 is 40 and 7'],
        ['addt', 'Add tens and ones'], ['dbl', 'Doubles'], ['pv1', 'What a digit is worth'], ['cback', 'Count back'], ['clock', 'Time to the hour and half hour'],
        ['ten', 'Make a ten'], ['add1', 'Add with counters'], ['addsub', 'Add or take away'], ['miss', 'The missing number'], ['add3n', 'Add three numbers'],
        ['cmp', 'Compare with >, <, ='], ['tenml', '10 more, 10 less'], ['takt', 'Take away tens'], ['eqs', 'The equal sign'], ['story', 'Story problems'],
        ['coins', 'Pennies, nickels, dimes'], ['meas', 'Measure with cubes'], ['shp', 'Shape rules'], ['half', 'Halves and quarters'], ['graph', 'Picture graphs'], ['frev', 'Add and take away review']
      ].map(function (x, i) { return r('G1-M' + (i + 1), x[1], 'g1-math/' + x[0], null); }),
      English: ['ws1', 'ws2', 'ws3', 'ws4', 'ws5', 'ws5b', 'ws6', 'ws7', 'ws8', 'ws8b', 'ws8c', 'ws9', 'ws9b', 'ws10', 'ws11', 'ws12', 'ws13', 'ws14', 'ws15', 'ws16', 'ws16b']
        .map(function (w, i) { return r('G1-R' + (i + 1), 'Word Study ' + w.slice(2), 'g1-words/' + w, 'Snowline'); }).concat([r('G1-R22', 'Two-part words', 'g1-words/parts', null), r('G1-R23', 'Word endings', 'g1-words/ends', null)]),
      Kriyah: 'kingdom'
    }
  };
})();
