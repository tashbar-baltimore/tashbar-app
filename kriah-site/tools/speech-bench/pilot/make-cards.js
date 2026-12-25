/* Builds cards.json for the local recorder from the committed RECORDING-SCRIPT.md table (seed 1225), so the screen shows exactly
   the paper script's card and action, in the same order. node make-cards.js  (writes cards.json next to it) */
'use strict';
const fs = require('fs'), path = require('path');
const md = fs.readFileSync(path.join(__dirname, '../../../../docs/kriah/royal/speech-kit/RECORDING-SCRIPT.md'), 'utf8');
const cards = md.split('\n').filter(l => /^\| \d+ \| P\d\d-[AB]\.wav \|/.test(l)).map(l => { const c = l.split('|').map(x => x.trim());
  const show = c[3].replace(/<\/?big>/g, '').trim(), action = c[4];
  return {n: +c[1], id: c[2].replace('.wav', ''), show: show === '(no card)' ? '' : show, action, read: action === 'Read the card.'}; });
if (cards.length !== 100 || new Set(cards.map(c => c.id)).size !== 100) { console.log('REFUSED: the script table does not have 100 distinct cards (' + cards.length + ')'); process.exit(2); }
fs.writeFileSync(path.join(__dirname, 'cards.json'), JSON.stringify({source: 'docs/kriah/royal/speech-kit/RECORDING-SCRIPT.md (seed 1225)', cards}, null, 1) + '\n');
console.log(`cards.json: ${cards.length} cards, ${cards.filter(c => c.read).length} read, ${cards.filter(c => !c.read).length} action`);
