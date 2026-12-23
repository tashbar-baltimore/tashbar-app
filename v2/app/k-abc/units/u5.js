/* Kindergarten ABC 2.0 — Unit 5: u r h b f (Kindergarten reading K-R21..K-R25; seat WSK-GAME 2026-12-22).
   Skill: find the letter for each new sound; read short words with them. Each lesson's game half is one hunt (units/hunts.js), never the same play
   as the game before or after it:
     u-hunt  peek-a-boo: tap the letter for the sound of umbrella (letter tiles: only umbrella is a clear u picture; look-alikes he knows)
     r-hunt  dig and decide: keep the pictures that start like rabbit (ring, rock)
     h-hunt  the long arm: from the horse to hammer, house, hat
     b-hunt  the ride: Mendy runs down the path into the ones that start like bee (bell, boat, banana)
     f-hunt  mystery eggs: hear the word; the ones that start like fish (fan, fork, feather) go in the nest and hatch
   slide   the word slide with the new sounds (up, sun, hug, rub, fan, hat) */
import { hunt } from './hunts.js';
import { slide, PIC } from './u2.js';
import { notPics } from './picks.js';

export const ORDER = ['u-hunt', 'r-hunt', 'h-hunt', 'b-hunt', 'f-hunt', 'slide'];
export const TITLES = { 'u-hunt': 'Peek-a-Boo', 'r-hunt': 'Dig and Keep', 'h-hunt': 'The Long Arm', 'b-hunt': 'The Picture Run', 'f-hunt': 'Mystery Eggs', slide: 'The Word Slide' };
Object.assign(PIC, { sun: 'sun', fan: 'fan', hat: 'hat' });
export const GAMES = {
  'u-hunt': hunt('peek', { ch: 'u', key: 'umbrella', mode: 'let', yes: ['u', 'u', 'u'], no: ['n', 'a', 'o', 'm', 'c', 'e'], pal: 'meadow' }),   /* look-alikes he already knows; new ones each round */
  'r-hunt': hunt('dig', { ch: 'r', key: 'rabbit', yes: ['ring', 'rock'], no: notPics('r', ['house', 'fan']), pal: 'garden' }),
  'h-hunt': hunt('arm', { ch: 'h', key: 'horse', yes: ['hammer', 'house', 'hat'], no: notPics('h', ['ring', 'rabbit']), pal: 'pond' }),
  'b-hunt': hunt('ride', { ch: 'b', key: 'bee', yes: ['bell', 'boat', 'banana'], no: notPics('b', ['hammer', 'ring', 'house']), pal: 'morning' }),
  'f-hunt': hunt('eggs', { ch: 'f', key: 'fish', yes: ['fan', 'fork', 'feather'], no: notPics('f', ['horse', 'ring', 'bell']), pal: 'golden' }),
  slide: slide(['up', 'sun', 'hug', 'rub', 'fan', 'hat'], 'New sounds on the word slide!', { sun: 'fan', fan: 'hat', hat: 'sun' })
};
