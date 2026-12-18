/* Kindergarten Numbers: the units and their stops, in skill order (v2/curriculum/k-numbers/MAP.md).
   Each stop: [id, page, picture, spoken name]. A stop opens when the one before it is passed (2+ stars). */
window.NK_UNITS = [
  { n: 1, name: 'How many? Look and say', say: 'Unit one. Look and say how many!', stops: [
    ['u1-opener', 'opener1.html', 'book', 'Learn it'], ['meet123', 'meet123.html', 'hand', 'Meet one, two, three'], ['meet45', 'meet45.html', 'hand', 'Meet four and five'],
    ['match', 'match.html', 'cards', 'Match it'], ['fingers', 'fingers.html', 'hand', 'Finger flash'], ['peek', 'peek.html', 'towel', 'Peek'],
    ['mistake', 'mistake.html', 'glass', 'Find the mistake'], ['u1-check', 'check1.html', 'trophy', 'Show me'] ] },
  { n: 2, name: 'Counting out loud to 10', say: 'Unit two. Counting out loud.', stops: [
    ['u2-opener', 'opener2.html', 'book', 'Learn it'], ['u2-jump', 'jump.html', 'hand', 'Count and jump'], ['u2-next', 'next.html', 'cards', 'What comes next'],
    ['u2-down', 'down.html', 'towel', 'Countdown'], ['u2-mistake', 'skip.html', 'glass', 'Find the mistake'], ['u2-check', 'check2.html', 'trophy', 'Count with me'] ] },
  { n: 3, name: 'Counting things', say: 'Unit three. Counting things.', stops: [
    ['u3-opener', 'opener3.html', 'book', 'Learn it'], ['u3-touch', 'count3.html', 'hand', 'Touch and count'], ['u3-give', 'giveme.html', 'cards', 'Give me'],
    ['u3-mix', 'mixup.html', 'towel', 'Mix it up'], ['u3-twice', 'twice.html', 'glass', 'Find the mistake'], ['u3-check', 'check3.html', 'trophy', 'Show me'],
    ['u3-review', 'review3.html', 'cards', 'Review'] ] },
  { n: 4, name: 'Numbers 0 to 5', say: 'Unit four. Numbers zero to five.', stops: [
    ['u4-opener', 'opener4.html', 'book', 'Learn it'], ['u4-trace', 'trace4.html', 'hand', 'Trace it'], ['u4-zero', 'zero4.html', 'towel', 'Empty plate'],
    ['u4-frame', 'frame5.html', 'cards', 'Fill the frame'], ['u4-match', 'match4.html', 'cards', 'Match the number'], ['u4-mistake', 'mistake4.html', 'glass', 'Fix the frame'],
    ['u4-check', 'check4.html', 'trophy', 'Show me'], ['u4-review', 'review4.html', 'towel', 'Review time'] ] },
  { n: 5, name: 'Numbers 6 to 10', say: 'Unit five. Numbers six to ten.', stops: [
    ['u5-opener', 'opener5.html', 'book', 'Learn it'], ['u5-frame', 'tenframe.html', 'cards', 'Fill the frame'], ['u5-beads', 'beads.html', 'cards', 'Bead push'],
    ['u5-hands', 'hands5.html', 'hand', 'Two hands'], ['u5-trace', 'trace.html', 'book', 'Trace it'], ['u5-mistake', 'mistake5.html', 'glass', 'Find the mistake'],
    ['u5-review', 'review5.html', 'towel', 'Review time'], ['u5-check', 'check5.html', 'trophy', 'Show me'] ] },
  { n: 6, name: 'The path game', say: 'Unit six. The path game.', stops: [
    ['u6-opener', 'opener6.html', 'book', 'Learn it'], ['u6-race', 'race6.html', 'cards', 'Path race'], ['u6-where', 'where6.html', 'cards', 'Where does it go?'],
    ['u6-steps', 'steps6.html', 'hand', 'Big steps'], ['u6-mistake', 'mistake6.html', 'glass', 'Find the mistake'],
    ['u6-review', 'review6.html', 'towel', 'Review time'], ['u6-check', 'check6.html', 'trophy', 'Show me'] ] },
  { n: 7, name: 'More, less, the same', say: 'Unit seven. More and less.', stops: [
    ['u7-opener', 'opener7.html', 'book', 'Learn it'], ['u7-pairs', 'pairs7.html', 'cards', 'Line them up'], ['u7-more', 'more7.html', 'cards', 'Which is more?'],
    ['u7-build', 'build7.html', 'hand', 'One more, one less'], ['u7-seesaw', 'seesaw7.html', 'hand', 'The see-saw'], ['u7-mistake', 'mistake7.html', 'glass', 'Find the mistake'],
    ['u7-review', 'review7.html', 'towel', 'Review time'], ['u7-check', 'check7.html', 'trophy', 'Show me'] ] },
  { n: 8, name: 'Parts of 5', say: 'Unit eight. Parts of five.', stops: [
    ['u8-opener', 'opener8.html', 'book', 'Learn it'], ['u8-hide', 'hide8.html', 'towel', 'How many hiding?'], ['u8-shake', 'shake8.html', 'hand', 'Shake and spill'],
    ['u8-bond', 'bond8.html', 'cards', 'Bond builder'], ['u8-mistake', 'mistake8.html', 'glass', 'Find the mistake'],
    ['u8-review', 'review8.html', 'towel', 'Review time'], ['u8-check', 'check8.html', 'trophy', 'Show me'] ] },
  { n: 9, name: 'Parts of 10', say: 'Unit nine. Parts of ten.', stops: [
    ['u9-opener', 'opener9.html', 'book', 'Learn it'], ['u9-hide', 'hide9.html', 'towel', 'Under the basket'], ['u9-shake', 'shake9.html', 'hand', 'Shake and spill'],
    ['u9-split', 'split9.html', 'cards', 'Split it'], ['u9-mistake', 'mistake9.html', 'glass', 'Find the mistake'],
    ['u9-review', 'review9.html', 'towel', 'Review time'], ['u9-check', 'check9.html', 'trophy', 'Show me'] ] },
  { n: 10, name: 'Making 10', say: 'Unit ten. Making ten.', stops: [
    ['u10-opener', 'opener10.html', 'book', 'Learn it'], ['u10-fill', 'fill10.html', 'hand', 'Fill the tin'], ['u10-pairs', 'pairs10.html', 'cards', 'Ten friends'],
    ['u10-cherry', 'cherry10.html', 'hand', 'Make a ten'], ['u10-mistake', 'mistake10.html', 'glass', 'Find the mistake'],
    ['u10-review', 'review10.html', 'towel', 'Review time'], ['u10-check', 'check10.html', 'trophy', 'Show me'] ] },
  { n: 11, name: 'Adding and taking away to 5', say: 'Unit eleven. Adding and taking away.', stops: [
    ['u11-opener', 'opener11.html', 'book', 'Learn it'], ['u11-join', 'join11.html', 'hand', 'Come in!'], ['u11-take', 'takeaway11.html', 'hand', 'Take away'],
    ['u11-signs', 'signs11.html', 'cards', 'Story to signs'], ['u11-facts', 'facts11.html', 'cards', 'Quick facts'], ['u11-mistake', 'mistake11.html', 'glass', 'Find the mistake'],
    ['u11-review', 'review11.html', 'towel', 'Review time'], ['u11-check', 'check11.html', 'trophy', 'Show me'] ] },
  { n: 12, name: 'Adding and taking away to 10', say: 'Unit twelve. Adding to ten.', stops: [
    ['u12-opener', 'opener12.html', 'book', 'Learn it'], ['u12-story', 'story12.html', 'cards', 'Story builder'], ['u12-hop', 'hop12.html', 'hand', 'Hop on!'],
    ['u12-tenadd', 'tenadd12.html', 'hand', 'Ten-frame add'], ['u12-mistake', 'mistake12.html', 'glass', 'Find the mistake'],
    ['u12-review', 'review12.html', 'towel', 'Review time'], ['u12-check', 'check12.html', 'trophy', 'Show me'] ] },
  { n: 13, name: 'Teen numbers', say: 'Unit thirteen. Ten and some more.', stops: [
    ['u13-opener', 'opener13.html', 'book', 'Learn it'], ['u13-build', 'build13.html', 'hand', 'Ten and some more'], ['u13-bundle', 'bundle13.html', 'hand', 'Bundle it'],
    ['u13-race', 'race13.html', 'cards', 'Path race to 20'], ['u13-trace', 'trace13.html', 'book', 'Trace it'], ['u13-mistake', 'mistake13.html', 'glass', 'Find the mistake'],
    ['u13-review', 'review13.html', 'towel', 'Review time'], ['u13-check', 'check13.html', 'trophy', 'Show me'] ] },
  { n: 14, name: 'Counting to 100', say: 'Unit fourteen. Counting to one hundred.', stops: [
    ['u14-opener', 'opener14.html', 'book', 'Learn it'], ['u14-tens', 'tens14.html', 'hand', 'Tens train'], ['u14-chart', 'chart14.html', 'cards', 'Hundred chart'],
    ['u14-hop', 'hop14.html', 'hand', 'Count on from here'], ['u14-mistake', 'mistake14.html', 'glass', 'Find the mistake'],
    ['u14-review', 'review14.html', 'towel', 'Review time'], ['u14-check', 'check14.html', 'trophy', 'Show me'] ] },
  { n: 15, name: 'Graduation', say: 'Graduation!', stops: [
    ['u15-chant', 'grad-chant.html', 'book', 'The year\u2019s chant'], ['u15-parade1', 'grad-parade1.html', 'cards', 'Year parade 1'],
    ['u15-parade2', 'grad-parade2.html', 'cards', 'Year parade 2'], ['u15-mixed', 'grad-mixed.html', 'trophy', 'Graduation'] ] }
];
