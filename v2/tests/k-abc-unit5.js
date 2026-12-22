/* 2.0 TEST (v2/tests/, run by tests/run.js): Kindergarten ABC, Unit 5 "u r h b f" (v2/app/k-abc/units/u5.js), the game halves of K-R21..K-R25.
   The same checks as Unit 1 (k-abc-unit1.js): every game played to the end with a real mouse at Chromebook size (one wrong move each, a gentle fix
   must follow), the first rounds at phone size with everything on the screen, short spoken lines, no letter names, big buttons. No menu row: these
   games open from their lessons. */
const { unitTest } = require('./k-abc-unit1.js');
module.exports = unitTest(5, ['u-hunt', 'r-hunt', 'h-hunt', 'b-hunt', 'f-hunt', 'slide'], { noMenu: true, name: 'unit 5 (u r h b f)' });
