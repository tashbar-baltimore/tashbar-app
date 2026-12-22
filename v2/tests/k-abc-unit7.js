/* 2.0 TEST (v2/tests/, run by tests/run.js): Kindergarten ABC, Unit 7 "from letters to sentences" (v2/app/k-abc/units/u7.js), the game halves of
   K-R33..K-R46. The same checks as Unit 1 (k-abc-unit1.js); no menu row (these games open from their lessons). The ABC train and Big and Small
   may say letter names: from K-R33 that is the lesson. */
const { unitTest } = require('./k-abc-unit1.js');
module.exports = unitTest(7, ['abc', 'caps', 'mid', 'read', 'boxes', 'heart', 'heart2', 'mix', 'sent', 'things', 'sh', 'story', 'story2', 'story3'],
  { noMenu: true, names: ['abc', 'caps'], name: 'unit 7 (letters to sentences)' });
