/* Kindergarten Numbers, GRADUATION (MAP.md "Graduation": one short round from every unit, in skill order, then mixed; the year's chant to 100; a certificate).
   One calm world for all of it: the bakery with two muffin tins the boys know from Unit 13 (teen13.js). The left tin shows pink cupcakes, the right tin blue.
   Each round is one kind from the year. He answers on two hands (then checks) or by tapping a number card. Every slip: "Let's look." and a true, short help.
   Used as an ES module by grad-*.html: import { start } from './grad.js'; start({ id, title, plan, demo, endSay, hero, kids }). Needs kit.js, frame.js, unit5.js. */
import { mount } from './teen13.js';

const $ = id => document.getElementById(id);
const big = n => '<span class="n">' + String(n).split('').map(d => U5.num(+d)).join('') + '</span>';
const sleep = ms => new Promise(r => setTimeout(r, /[?&]fast=1/.test(location.search) ? Math.min(ms, 60) : ms));
let K, H, R, done, cfg;

/* ---------- what each kind asks, and its answer ---------- */
const HANDS = ['flash', 'count', 'five', 'part', 'add', 'sub', 'teen'];
/* what comes next / one more: on the hands when the answer fits on ten fingers (hands-on), else a number card */
const onHands = r => HANDS.includes(r.kind) || ((r.kind === 'after' || r.kind === 'onemore') && r.n + 1 <= 10);
function answer(r) {
  switch (r.kind) {
    case 'flash': case 'count': return r.n;
    case 'five': return 5 + r.b;
    case 'part': return r.w - r.a;
    case 'add': return r.a + r.b;
    case 'sub': return r.a - r.b;
    case 'teen': return r.n - 10;
    case 'after': case 'onemore': return r.n + 1;
    case 'find': return r.n;
    case 'more': return Math.max(r.a, r.b);
  }
}
function cardsFor(r) {
  const k = answer(r);
  if (r.kind === 'more') return [r.a, r.b];   /* left card is the pink tin, right card the blue tin */
  const near = k % 10 === 0 && k > 10 ? [k - 10, k + 1] : k <= 1 ? [k + 1, k + 2] : [k - 1, k + 1];
  return FR.shuffle([k].concat(near));
}
function fact(html) { $('fact').hidden = !html; $('fact').innerHTML = html || ''; }
const fit = () => requestAnimationFrame(() => K.fit && K.fit());

/* ---------- the tins for each kind, and the question ---------- */
async function setup(F, r) {
  H.set(0); H.lock(true); $('cards').innerHTML = ''; fact(null); K.show(0, 0);
  const hands = onHands(r); $('hh').hidden = $('check').hidden = !hands; $('cards').hidden = hands;
  if (!hands) { $('cards').innerHTML = cardsFor(r).map((x, j) => '<button class="numcard btn3d' + (r.kind === 'more' ? (j ? ' tin-blue' : ' tin-pink') : '') + '" data-n="' + x + '" aria-label="' + x + '">' + big(x) + '</button>').join('');
    $('cards').querySelectorAll('.numcard').forEach(b => b.addEventListener('click', () => pick(+b.dataset.n, b))); }
  fit();
  switch (r.kind) {
    case 'flash': await F.say('Quick look! How many?'); K.show(r.n, 0); await sleep(1800); K.show(0, 0); return 'Show me how many you saw.';
    case 'count': K.show(r.n, 0); await F.say('Count the cupcakes.'); return 'How many? Show me.';
    case 'after': if (r.n === 19) K.show(10, 9); fact(big(r.n) + '<b>,</b><b class="q">?</b>'); await F.say(F.Word(r.n) + '. What comes next?'); return hands ? 'Show me on your hands.' : 'Tap the next number.';
    case 'find': K.show(r.n, 0); await F.say('How many cupcakes?'); return 'Find that number.';
    case 'five': K.show(5, r.b); await F.say('Five pink, and some blue.'); return 'How many in all? Show me.';
    case 'onemore': fact(big(r.n) + '<b class="plus">+</b>' + big(1)); await F.say('One more than ' + F.word(r.n) + '?'); return hands ? 'Show me on your hands.' : 'Tap the number.';
    case 'more': K.show(r.a, r.b); fact(null); await F.say('Pink or blue: which has more?'); return 'Count. Tap the number that is more.';
    case 'part': K.show(r.a, 0); fact(big(r.w) + '<b>=</b>' + big(r.a) + '<b class="plus">+</b><b class="q">?</b>');
      await F.say(r.w === 10 ? F.Word(r.a) + ' cupcakes. How many more make ten?' : F.Word(r.w) + ' is ' + F.word(r.a) + ' and how many?'); return 'Show me on your hands.';
    case 'add': K.show(r.a, r.b); fact(big(r.a) + '<b class="plus">+</b>' + big(r.b) + '<b>=</b><b class="q">?</b>'); await F.say(F.Word(r.a) + ' plus ' + F.word(r.b) + '?'); return 'Show me on your hands.';
    case 'sub': K.show(r.a, 0); fact(big(r.a) + '<b class="minus">−</b>' + big(r.b) + '<b>=</b><b class="q">?</b>'); await F.say(F.Word(r.a) + ' take away ' + F.word(r.b) + '?'); return 'Show me on your hands.';
    case 'teen': K.show(10, r.n - 10); fact(big(r.n) + '<b>=</b>' + big(10) + '<b class="plus">+</b><b class="q">?</b>'); await F.say('This is ' + F.word(r.n) + '.'); return 'Ten and how many? Show me.';
  }
}
const REPEAT = { flash: 'How many did you see?', count: 'Count each one. Show me.', after: 'Count on. What comes next?', find: 'Count them. Tap that number.', five: 'Five and how many more?',
  onemore: 'One more is the next number.', more: 'Count each color. Tap the bigger one.', part: 'How many more? Show me.', add: 'Start at the big number. Count on.', sub: 'How many are left?', teen: 'Count the blue ones.' };

/* ---------- right and wrong moves (for the tests and the hint) ---------- */
function hooks() {
  const k = answer(R);
  if (onHands(R)) { GAME.right = () => H.moves(k, '#hh').concat([{ tap: '#check' }]); GAME.wrong = () => H.moves(k === 10 ? 9 : k + 1, '#hh').concat([{ tap: '#check' }]); }
  else { GAME.right = () => [{ tap: '#cards .numcard[data-n="' + k + '"]' }]; GAME.wrong = () => [{ tap: '#cards .numcard:not([data-n="' + k + '"])' }]; }
}
function open() { GAME.phase = 'answer'; FR.lock(false); H.lock(false); hooks(); }
function finish() { const d = done; done = null; d(R.misses === 0); }

/* ---------- help ---------- */
async function countList(list, from) { await K.bumpAll(list, i => FR.say(FR.Word(from + i) + (i === list.length - 1 ? '.' : ','), { noRepeat: true })); }
async function help() {
  const r = R;
  switch (r.kind) {
    case 'flash': await FR.say("Let's look again. Count with me."); K.show(r.n, 0); await countList(K.tenCakes(), 1); await sleep(400); K.show(0, 0); break;
    case 'count': case 'find': await FR.say("Let's look. Count with me."); await countList(K.tenCakes(), 1); break;
    case 'five': await FR.say("Let's look. Five pink. Count on."); await K.glowTen(); await countList(K.oneCakes(), 6); break;
    case 'part': await FR.say("Let's look. Count on to " + FR.word(r.w) + '.'); K.show(r.a, r.w - r.a); await countList(K.oneCakes(), r.a + 1); K.show(r.a, 0); break;
    case 'add': if (r.a > 2) { await FR.say("Let's look. Start at " + FR.word(r.a) + '. Count on.'); await countList(K.oneCakes(), r.a + 1); }
      else { await FR.say("Let's look. Count them all."); await countList(K.tenCakes().concat(K.oneCakes()), 1); } break;
    case 'sub': await FR.say("Let's look. Take away " + FR.word(r.b) + '.'); K.show(r.a - r.b, 0); await sleep(500); await FR.say('Count what is left.', { noRepeat: true });
      await countList(K.tenCakes(), 1); K.show(r.a, 0); break;
    case 'teen': await FR.say("Let's look. The full tin is ten."); await K.glowTen(); await FR.say('Count the blue ones.', { noRepeat: true }); await countList(K.oneCakes(), 1); break;
    case 'after': case 'onemore': { const n = r.n;
      if (n <= 9) { await FR.say("Let's look. Count with me."); K.show(n, 0); await countList(K.tenCakes(), 1); await FR.say('One more!', { noRepeat: true }); await K.addOne(); await sleep(300); await FR.say(FR.Word(n + 1) + '.', { noRepeat: true }); K.show(0, 0); break; }
      await FR.say("Let's look. Count on with me.");
      for (const x of [n - 2, n - 1, n]) if (x >= 0) await FR.say(FR.Word(x) + ',', { noRepeat: true });
      if (n % 10 === 9) await FR.say('After nine comes a new ten.', { noRepeat: true });
      if (r.misses >= 2) { const c = $('cards').querySelector('.numcard[data-n="' + (n + 1) + '"]'); if (c) c.classList.add('hint'); }   /* a second slip: the right card glows */
      await FR.say('What comes next? Find it.'); break; }

    case 'more': await FR.say("Let's look. Count the pink."); await countList(K.tenCakes(), 1); await FR.say('Now the blue.', { noRepeat: true }); await countList(K.oneCakes(), 1);
      await FR.say('Which number is bigger? Find it.'); break;
  }
}
/* K1-NUMBER-OVERHAUL: help() counts the answer out loud, so the same question again only checks that he heard it.
   After the help he gets a NEW one of the same kind (new numbers; this item stays a miss). */
function rnd(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
function variant(r) {
  const k0 = answer(r);
  for (let t = 0; t < 60; t++) {
    const v = Object.assign({}, r);
    switch (r.kind) {
      case 'flash': v.n = rnd(2, 5); break;
      case 'count': case 'find': v.n = rnd(4, 10); break;
      case 'five': v.b = rnd(1, 4); break;
      case 'onemore': v.n = rnd(2, 9); break;
      case 'after': v.n = r.n < 10 ? rnd(2, 9) : r.n < 20 ? rnd(11, 18) : rnd(2, 9) * 10 + rnd(0, 9); break;
      case 'part': v.a = rnd(1, r.w - 1); break;
      case 'add': v.a = rnd(3, 7); v.b = rnd(1, Math.min(3, 10 - v.a)); break;
      case 'sub': v.a = rnd(5, 10); v.b = rnd(1, 3); break;
      case 'teen': v.n = rnd(11, 19); break;
      case 'more': v.a = rnd(1, 10); v.b = rnd(1, 10); if (Math.abs(v.a - v.b) < 2) continue; break;
      default: return r;
    }
    if (answer(v) !== k0 && onHands(v) === onHands(r)) return v;
  }
  return r;
}
async function again() {
  const m = R.misses; R = Object.assign(variant(R), { misses: m });
  await FR.say('Here is a new one.', { noRepeat: true });
  const ask = await setup(FR, R); open(); await FR.say(ask, { repeat: REPEAT[R.kind] });
}
async function check() {
  NK.unlock(); if (GAME.phase !== 'answer' || !onHands(R)) return; GAME.phase = 'busy'; FR.lock(true); H.lock(true);
  const k = answer(R);
  if (H.count() === k) { await FR.yes($('check'), yesLine(R, k)); return finish(); }
  FR.oops($('check')); R.misses++; await help(); H.set(0); return again();
}
async function pick(x, el) {
  NK.unlock(); if (GAME.phase !== 'answer' || onHands(R)) return; GAME.phase = 'busy'; FR.lock(true);
  const k = answer(R);
  if (x === k) { el.classList.add('done'); await FR.yes(el, yesLine(R, k)); return finish(); }
  FR.oops(el); R.misses++; await help(); return again();
}
function yesLine(r, k) {
  switch (r.kind) {
    case 'teen': return 'Yes! ' + FR.Word(r.n) + ' is ten and ' + FR.word(k) + '.';
    case 'part': return r.w === 10 ? 'Yes! ' + FR.Word(r.a) + ' and ' + FR.word(k) + ' make ten.' : 'Yes! ' + FR.Word(r.a) + ' and ' + FR.word(k) + ' make ' + FR.word(r.w) + '.';
    case 'add': return 'Yes! ' + FR.Word(r.a) + ' plus ' + FR.word(r.b) + ' is ' + FR.word(k) + '.';
    case 'sub': return 'Yes! ' + FR.Word(k) + ' are left.';
    case 'five': return 'Yes! Five and ' + FR.word(r.b) + ' is ' + FR.word(k) + '.';
    case 'more': return 'Yes! ' + FR.Word(k) + ' is more.';
    case 'after': return 'Yes! After ' + FR.word(r.n) + ' comes ' + FR.word(k) + '.';
    case 'onemore': return 'Yes! One more than ' + FR.word(r.n) + ' is ' + FR.word(k) + '.';
    default: return FR.pick(['Yes! ', 'Right! ']) + FR.Word(k) + '!';
  }
}

/* ---------- slides (the chant page) and the certificate ---------- */
function goOn() { $('hh').hidden = $('check').hidden = $('cards').hidden = true; fact(null); $('go').hidden = false; $('go').classList.add('on'); GAME.right = () => [{ tap: '#go' }]; GAME.wrong = null; GAME.phase = 'answer'; FR.lock(false); fit(); }
function readName() { try { return (localStorage.getItem('tl2.gradName') || '').slice(0, 24); } catch (e) { return ''; } }
function saveName(v) { try { localStorage.setItem('tl2.gradName', v.slice(0, 24)); } catch (e) { /* this device only; nothing is sent */ } }
async function certificate(F) {
  const c = $('cert'); c.hidden = false; const nm = readName();
  $('certname').textContent = nm; $('namebox').hidden = !!nm; $('name').value = ''; if ($('namechange')) $('namechange').hidden = !nm;
  await F.say('Mazel tov! You finished Kindergarten Numbers!'); await F.say('You count all the way to one hundred!', { noRepeat: true });
}

/* ---------- the game ---------- */
export function start(c) {
  cfg = c;
  FR.game({
    id: c.id, title: c.title, rounds: c.plan.length, stars: c.stars, hero: c.hero, practice: c.practice, coach: c.coach,
    reset: c.fresh ? () => { c.plan.splice(0, c.plan.length, ...c.fresh()); } : undefined,   /* the mixed page: new rounds each time he plays */
    init() {
      K = mount($('world'), { kids: c.kids || ['mendy', 'avi'], band: () => [innerWidth < 760 ? 80 : 92, $('panel').getBoundingClientRect().top - 8] });
      H = U5.hands(0, true); $('hh').appendChild(H.el); $('check').addEventListener('click', check);
      if (K.narrow && K.narrow()) K.showKids(false);   /* on a phone the hands panel is tall: the boys would be cut off */
      $('go').addEventListener('click', () => { if (GAME.phase !== 'answer' || !R || R.kind !== 'slide') return; NK.sound.pop(); $('go').classList.remove('on'); $('go').hidden = true; GAME.phase = 'busy'; finish(); });
      const nb = $('namesave'); if (nb) nb.addEventListener('click', () => { const v = $('name').value.trim(); if (!v) return; saveName(v); $('certname').textContent = v; $('namebox').hidden = true; $('namechange').hidden = false; NK.sound.pop(); });
      if (nb) $('name').addEventListener('keydown', e => { if (e.key === 'Enter') nb.click(); });
      const nc = $('namechange'); if (nc) nc.addEventListener('click', () => { $('name').value = ''; $('namebox').hidden = false; nc.hidden = true; $('name').focus(); });   /* a shared Chromebook: the grown-up types the next boy's name */
    },
    demo: c.demo ? F => c.demo(F, { K, H, big, fact, fit }) : undefined,
    round: (F, i) => new Promise(async res => {
      const r = Object.assign({ misses: 0 }, c.plan[i]); R = r; done = res; GAME.phase = 'busy'; F.lock(true); $('go').hidden = true; if ($('cert')) $('cert').hidden = true;
      if (r.kind === 'slide') { $('hh').hidden = $('check').hidden = $('cards').hidden = true; fact(null); await r.run(F, { K, H, big, fact, fit }); goOn(); return; }
      if (r.kind === 'cert') { $('hh').hidden = $('check').hidden = $('cards').hidden = true; fact(null); K.show(10, 10); await certificate(F); R.kind = 'slide'; goOn(); return; }
      if (r.unit && c.sayUnit) await F.say('Unit ' + F.word(r.unit) + '!', { noRepeat: true });
      const ask = await setup(F, r); open(); await F.say(ask, { repeat: REPEAT[r.kind] });
    }),
    endSay: c.endSay
  });
}
