/* Kindergarten ABC 2.0 — Unit 6: l j v w y z, then x and qu (Kindergarten reading K-R26..K-R32; seat WSK-GAME 2026-12-22).
   Skill: find the letter for each new sound at the start of a word; read words with x and qu. These letters have few pictures every boy names
   the same way (kr-unit.js FEW and BAN), so he finds them at the start of short words he can read; the key picture always shows the sound.
   Never the same play twice in a row (units/hunts.js):
     l-hunt  kites: swipe up the words that start like lock (lip, lid, log, leg)
     j-hunt  dig and decide: keep the words that start like jar (jam, jet, jug)
     v-hunt  peek-a-boo: tap the word that starts like van (van, vet, vat)
     w-hunt  the long arm: from the web to the words that start like it (wet, win, wig)
     y-hunt  mystery eggs: hear the word; the ones that start like yarn (yes, yum, yam) go in the nest and hatch as written words
     z-hunt  the ride: Mendy runs into the words that start like zebra (zip, zap, zag)
   slide   the word slide: box, fox, six, mix, quit, quiz (x and qu) */
import { hunt } from './hunts.js';
import { slide, PIC } from './u2.js';
import { notWords } from './picks.js';

const K = 'satpinmdgockeurhbf';   /* letters taught before K-R26 (k-read mk.js known) */
export const ORDER = ['l-hunt', 'j-hunt', 'v-hunt', 'w-hunt', 'y-hunt', 'z-hunt', 'slide'];
export const TITLES = { 'l-hunt': 'Word Kites', 'j-hunt': 'Dig and Keep', 'v-hunt': 'Peek-a-Boo', 'w-hunt': 'The Long Arm', 'y-hunt': 'Mystery Eggs', 'z-hunt': 'The Word Run', slide: 'The Word Slide' };
Object.assign(PIC, { fox: 'fox' });
export const GAMES = {
  'l-hunt': hunt('kite', { ch: 'l', key: 'lock', mode: 'word', yes: ['lip', 'lid', 'log'], no: notWords('l', K + 'l'), pal: 'meadow' }),
  'j-hunt': hunt('dig', { ch: 'j', key: 'jar', mode: 'word', yes: ['jam', 'jet', 'jug'], no: notWords('j', K + 'lj'), pal: 'hills' }),
  'v-hunt': hunt('peek', { ch: 'v', key: 'van', mode: 'word', yes: ['van', 'vet', 'vat'], no: notWords('v', K + 'ljv'), pal: 'garden' }),
  'w-hunt': hunt('arm', { ch: 'w', key: 'web', mode: 'word', yes: ['wet', 'win', 'wig'], no: notWords('w', K + 'ljvw'), pal: 'pond' }),
  'y-hunt': hunt('eggs', { ch: 'y', key: 'yarn', mode: 'word', yes: ['yes', 'yum', 'yam'], no: notWords('y', K + 'ljvwy'), pal: 'golden' }),
  'z-hunt': hunt('ride', { ch: 'z', key: 'zebra', mode: 'word', yes: ['zip', 'zap', 'zag'], no: notWords('z', K + 'ljvwyz'), pal: 'sunset' }),
  slide: slide(['box', 'fox', 'six', 'mix', 'quit', 'quiz'], 'Two new letters on the word slide!', 'sun')
};
