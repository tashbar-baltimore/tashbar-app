/* Kindergarten ABC 2.0, Units 5-7: which cards may be used (seat WSK-GAME). Only pictures every boy names the same way
   (kr-unit.js BAN: two-name pictures never; no pet dogs or puppies in K-2), only words he can read with the letters he knows. */
import { WORDS } from '../game.js';
/* clear pictures for "no" cards; c and k say the same sound */
const CLEAR = ['cat', 'bee', 'fish', 'hat', 'bell', 'car', 'sun', 'sock', 'pear', 'moon', 'duck', 'kite', 'egg', 'apple', 'nest', 'tent', 'octopus', 'boat', 'snake', 'cake', 'lock', 'rock', 'star', 'tree', 'drum', 'key', 'grapes', 'pot', 'map'];
export const snd1 = w => { const s = (WORDS[w] ? WORDS[w].say : w).toLowerCase(); return /^(sh|ch|th)/.test(s) ? s.slice(0, 2) : 'ck'.includes(s[0]) ? 'k' : s[0]; };
const same = (a, b) => (a === 'c' || a === 'k' ? 'k' : a) === (b === 'c' || b === 'k' ? 'k' : b);
export const notPics = (ch, extra = []) => CLEAR.concat(extra).filter(w => !same(snd1(w), ch));
/* short words he can read (CVC, letters taught by K-R31) */
const READ = ['sat', 'pin', 'tap', 'man', 'dip', 'sad', 'map', 'tin', 'got', 'pen', 'net', 'cut', 'sun', 'hug', 'fig', 'bed', 'hen', 'web', 'jam', 'van', 'yes', 'zip', 'lid', 'mud', 'rub', 'hop', 'fan', 'bus', 'dot', 'kit'];
export const notWords = (ch, known) => READ.filter(w => !same(w[0], ch) && (!known || w.split('').every(c => known.includes(c))));   /* only letters taught by then */
/* look-alike letters (kr-unit.js NEAR) */
export const NEAR = { u: 'nvwyao', r: 'nmhv', h: 'nbkl', b: 'dphq', f: 'tlj', l: 'ijt', j: 'igy', v: 'wyu', w: 'vmu', y: 'vgj', z: 'sxn' };
