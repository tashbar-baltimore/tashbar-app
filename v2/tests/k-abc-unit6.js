/* 2.0 TEST (v2/tests/, run by tests/run.js): Kindergarten ABC, Unit 6 "l j v w y z, x and qu" (v2/app/k-abc/units/u6.js), the game halves of
   K-R26..K-R32. The same checks as Unit 1 (k-abc-unit1.js); no menu row (these games open from their lessons). */
const { unitTest } = require('./k-abc-unit1.js');
module.exports = unitTest(6, ['l-hunt', 'j-hunt', 'v-hunt', 'w-hunt', 'y-hunt', 'z-hunt', 'slide'], { noMenu: true, name: 'unit 6 (l j v w y z x qu)' });
