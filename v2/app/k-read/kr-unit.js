/* v2/app/k-read/kr-unit.js: the Kindergarten reading maker (Word Study K, seat WS1, 2026-12-20). One rung of the K English ladder
   (docs/v2-all/K1-MOVE.md 2.3, K-R1 .. K-R15): the lesson teaches and checks, its K ABC game (k-abc/play.html) is the game half.
   TEACH, PRACTICE, DEEPEN (docs/TEACH-PRACTICE-DEEPEN.md 1b): today, warm-up, watch me then together for each way, a short try of 6, the check.
   A K boy cannot read yet: every line is spoken (hear: true), the pictures carry the words, and no spoken line has a letter on its own
   (the voice would say its name, "ess"; K learns the sound first): the letter is SHOWN, big, beside its key picture.
   The acts, all on the picture cards or the scene:
     start  tap every picture that starts like the key picture (3 of 6)         letter  tap every letter like the big one (3 of 6)
     two    put each picture with the letter it starts with (two piles on the scene)
     rhyme  tap the pictures that rhyme with the word he hears                  claps   put each picture with 1, 2 or 3 claps (three piles)
     order  put the pictures in the order he hears, left to right               build   hear a word, build it with letter tiles on the scene
   KRU(cfg): cfg = { id, rung, skill, builds, game: {game, skill}, kind: 'letter'|'first'|'rhyme'|'claps'|'order'|'blend'|'boxes'|'review',
     L (the letter), known (letters taught before), words (words to build), scene (a world name), done: {say, home} } */
(function () {
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  /* the K picture cards (seat K ABC, art/pics/kabc-pic-*): one clear thing each, named the same way by every boy. Written out in full, so the 2.0 build copies them. */
  var PIC = {
    alligator: '/pics/kabc-pic-alligator.webp', anchor: '/pics/kabc-pic-anchor.webp', ant: '/pics/kabc-pic-ant.webp', apple: '/pics/kabc-pic-apple.webp',
    banana: '/pics/kabc-pic-banana.webp', bee: '/pics/kabc-pic-bee.webp', bell: '/pics/kabc-pic-bell.webp', boat: '/pics/kabc-pic-boat.webp', bug: '/pics/kabc-pic-bug.webp',
    bun: '/pics/kabc-pic-bun.webp', butterfly: '/pics/kabc-pic-butterfly.webp', cake: '/pics/kabc-pic-cake.webp', candles: '/pics/kabc-pic-candles.webp',
    cap: '/pics/kabc-pic-cap.webp', car: '/pics/kabc-pic-car.webp', carrot: '/pics/kabc-pic-carrot.webp', cat: '/pics/kabc-pic-cat.webp', clock: '/pics/kabc-pic-clock.webp',
    cup: '/pics/kabc-pic-cup.webp', cupcake: '/pics/kabc-pic-cupcake.webp', dish: '/pics/kabc-pic-dish.webp', dog: '/pics/kabc-pic-dog.webp', donut: '/pics/kabc-pic-donut.webp',
    door: '/pics/kabc-pic-door.webp', drum: '/pics/kabc-pic-drum.webp', duck: '/pics/kabc-pic-duck.webp', egg: '/pics/kabc-pic-egg.webp', elephant: '/pics/kabc-pic-elephant.webp',
    envelope: '/pics/kabc-pic-envelope.webp', fish: '/pics/kabc-pic-fish.webp', gate: '/pics/kabc-pic-gate.webp', gift: '/pics/kabc-pic-gift.webp', goat: '/pics/kabc-pic-goat.webp',
    grapes: '/pics/kabc-pic-grapes.webp', hat: '/pics/kabc-pic-hat.webp', igloo: '/pics/kabc-pic-igloo.webp', iguana: '/pics/kabc-pic-iguana.webp', inchworm: '/pics/kabc-pic-inchworm.webp',
    ink: '/pics/kabc-pic-ink.webp', kettle: '/pics/kabc-pic-kettle.webp', key: '/pics/kabc-pic-key.webp', kite: '/pics/kabc-pic-kite.webp', kitten: '/pics/kabc-pic-kitten.webp',
    lock: '/pics/kabc-pic-lock.webp', mailbox: '/pics/kabc-pic-mailbox.webp', map: '/pics/kabc-pic-map.webp', milk: '/pics/kabc-pic-milk.webp', mitten: '/pics/kabc-pic-mitten.webp',
    moon: '/pics/kabc-pic-moon.webp', mop: '/pics/kabc-pic-mop.webp', mouse: '/pics/kabc-pic-mouse.webp', mug: '/pics/kabc-pic-mug.webp', nest: '/pics/kabc-pic-nest.webp',
    net: '/pics/kabc-pic-net.webp', noodles: '/pics/kabc-pic-noodles.webp', nut: '/pics/kabc-pic-nut.webp', octopus: '/pics/kabc-pic-octopus.webp', olive: '/pics/kabc-pic-olive.webp',
    olive: '/pics/kabc-pic-olive.webp', eggplant: '/pics/kabc-pic-eggplant.webp', kippah: '/pics/kabc-pic-kippah.webp',
    otter: '/pics/kabc-pic-otter.webp', ox: '/pics/kabc-pic-ox.webp', pan: '/pics/kabc-pic-pan.webp', pear: '/pics/kabc-pic-pear.webp', penguin: '/pics/kabc-pic-penguin.webp',
    pin: '/pics/kabc-pic-pin.webp', pinwheel: '/pics/kabc-pic-pinwheel.webp', pot: '/pics/kabc-pic-pot.webp', pumpkin: '/pics/kabc-pic-pumpkin.webp', rock: '/pics/kabc-pic-rock.webp',
    shell: '/pics/kabc-pic-shell.webp', snake: '/pics/kabc-pic-snake.webp', sock: '/pics/kabc-pic-sock.webp', soup: '/pics/kabc-pic-soup.webp', spoon: '/pics/kabc-pic-spoon.webp',
    star: '/pics/kabc-pic-star.webp', sun: '/pics/kabc-pic-sun.webp', teapot: '/pics/kabc-pic-teapot.webp', tent: '/pics/kabc-pic-tent.webp', tomato: '/pics/kabc-pic-tomato.webp',
    top: '/pics/kabc-pic-top.webp', tree: '/pics/kabc-pic-tree.webp', truck: '/pics/kabc-pic-truck.webp', turtle: '/pics/kabc-pic-turtle.webp', umbrella: '/pics/kabc-pic-umbrella.webp',
    faucet: '/pics/kabc-pic-faucet.webp',
    /* KR-1 (2026-12-21) */
    gum: '/pics/kabc-pic-gum-cut.webp', guitar: '/pics/kabc-pic-guitar-cut.webp', ring: '/pics/kabc-pic-ring-cut.webp', rabbit: '/pics/kabc-pic-rabbit-cut.webp', rug: '/pics/kabc-pic-rug-oblong.webp', hen: '/pics/kabc-pic-hen-cut.webp',
    horse: '/pics/kabc-pic-horse-cut.webp', hammer: '/pics/kabc-pic-hammer-cut.webp', house: '/pics/kabc-pic-house-cut.webp', fan: '/pics/kabc-pic-fan-cut.webp', fork: '/pics/kabc-pic-fork-cut.webp', feather: '/pics/kabc-pic-feather-cut.webp',
    jar: '/pics/kabc-pic-jar-cut.webp', jeep: '/pics/kabc-pic-jeep-cut.webp', juice: '/pics/kabc-pic-juice-cut.webp', van: '/pics/kabc-pic-van-cut.webp', vase: '/pics/kabc-pic-vase-r2.webp', violin: '/pics/kabc-pic-violin-cut.webp',
    web: '/pics/kabc-pic-web-cut.webp', window: '/pics/kabc-pic-window-cut.webp', watch: '/pics/kabc-pic-watch-cut.webp', yarn: '/pics/kabc-pic-yarn-cut.webp', yoyo: '/pics/kabc-pic-yoyo-cut.webp', zipper: '/pics/kabc-pic-zipper-r2.webp',
    zebra: '/pics/kabc-pic-zebra-cut.webp', zucchini: '/pics/kabc-pic-zucchini-cut.webp', quilt: '/pics/kabc-pic-quilt-cut.webp', jet: '/pics/kabc-pic-jet-cut.webp', yolk: '/pics/kabc-pic-yolk-cut.webp', six: '/pics/kabc-pic-six-cut.webp',
    wig: '/pics/kabc-pic-wig-cut.webp', elbow: '/pics/kabc-pic-elbow-cut.webp', quarter: '/pics/kabc-pic-quarter-cut.webp', zigzag: '/pics/kabc-pic-zigzag-cut.webp', vest: '/pics/kabc-pic-vest-r2.webp', yak: '/pics/kabc-pic-yak-cut.webp',
    quail: '/pics/kabc-pic-quail-cut.webp', up: '/pics/kabc-pic-up-cut.webp', under: '/pics/kabc-pic-under-cut.webp', hut: '/pics/ws-w-hut.webp', bag: '/pics/ws-w-bag.webp', fox: '/pics/ws-w-fox.webp',
    /* KREAD-FIX art, placed 2026-12-22 (docs/art-orders/KREAD-FIX.md): new j, y, z, ch, th pictures; vase, vest, zipper and rug are new drawings, so they are off BAN */
    jacket: '/pics/kabc-pic-jacket.webp', yogurt: '/pics/kabc-pic-yogurt.webp', zero: '/pics/kabc-pic-zero.webp', cherries: '/pics/kabc-pic-cherries.webp', chick: '/pics/kabc-pic-chick.webp', three: '/pics/kabc-pic-three-fingers.webp', thermometer: '/pics/kabc-pic-thermometer.webp',
    /* WS1-2 (2026-12-21): Grade 1 two-part words and endings */
    sunset: '/pics/kabc-pic-sunset-cut.webp', bathtub: '/pics/kabc-pic-bathtub-cut.webp', sandbox: '/pics/kabc-pic-sandbox-cut.webp', laptop: '/pics/kabc-pic-laptop-cut.webp', catfish: '/pics/kabc-pic-catfish-cut.webp', eggshell: '/pics/kabc-pic-eggshell-cut.webp',
    picnic: '/pics/kabc-pic-picnic-cut.webp', napkin: '/pics/kabc-pic-napkin-cut.webp', magnet: '/pics/kabc-pic-magnet-cut.webp', muffin: '/pics/kabc-pic-muffin-cut.webp', basket: '/pics/kabc-pic-basket-cut.webp', button: '/pics/kabc-pic-button-cut.webp',
    cats: '/pics/kabc-pic-cats-cut.webp', cups: '/pics/kabc-pic-cups-cut.webp', ducks: '/pics/kabc-pic-ducks-cut.webp', eggs: '/pics/kabc-pic-eggs-cut.webp', pots: '/pics/kabc-pic-pots-cut.webp', bugs: '/pics/kabc-pic-bugs-cut.webp',
    jumping: '/pics/kabc-pic-jumping-cut.webp', kicking: '/pics/kabc-pic-kicking-cut.webp', fishing: '/pics/kabc-pic-fishing-cut.webp', painting: '/pics/kabc-pic-painting-cut.webp', reading: '/pics/kabc-pic-reading-cut.webp', helping: '/pics/kabc-pic-helping-cut.webp',
    licking: '/pics/kabc-pic-licking-cut.webp', mixing: '/pics/kabc-pic-mixing-cut.webp', singing: '/pics/kabc-pic-singing-cut.webp',
    mat: '/pics/kabc-pic-mat.webp',
    tin: '/pics/kabc-pic-tin.webp',
    ship: '/pics/kabc-pic-ship-cut.webp',
    shoe: '/pics/kabc-pic-shoe-cut.webp',
    chair: '/pics/kabc-pic-chair-cut.webp',
    cheese: '/pics/kabc-pic-cheese-cut.webp',
    thumb: '/pics/kabc-pic-thumb-cut.webp',
    digging: '/pics/kabc-pic-digging-cut.webp',
    /* fresh review kread-r21-46 (2026-12-22): clear library pictures for the letters with too few (l, j, b, w), sh and x */
    lemon: '/pics/ws-w-lemon.webp', ladder: '/pics/ws-w-ladder.webp', leaf: '/pics/ws-w-leaf.webp', jam: '/pics/ws-w-jam.webp', bird: '/pics/ws-w-bird.webp', wagon: '/pics/ws-w-wagon.webp',
    shirt: '/pics/ws-w-shirt.webp', box: '/pics/ws-w-box.webp'
  };
  /* first sounds: pictures whose first sound is plain (no blend), by the sound (c and k are one sound: 'k') */
  var FIRST = {
    s: ['sun', 'sock', 'soup', 'snake'], a: ['apple', 'ant', 'alligator', 'anchor'], t: ['top', 'tent', 'teapot', 'turtle', 'tomato'],
    p: ['pin', 'pot', 'pan', 'pear', 'penguin', 'pumpkin', 'pinwheel'], i: ['igloo', 'ink', 'inchworm', 'iguana'], n: ['nest', 'net', 'nut', 'noodles'],
    m: ['map', 'mop', 'moon', 'milk', 'mitten', 'mouse', 'mailbox'], d: ['dog', 'duck', 'donut', 'door', 'dish'],
    b: ['bee', 'bell', 'boat', 'bug', 'bun', 'banana', 'bird'], c: ['cat', 'cake', 'car', 'carrot'], k: ['kite', 'key', 'kettle', 'kippah'],
    g: ['goat', 'grapes', 'gate'], f: ['fish', 'fan', 'fork', 'feather', 'faucet'], h: ['hen', 'horse', 'hammer', 'house', 'hat'], l: ['lock', 'lemon', 'ladder', 'leaf'], r: ['rabbit', 'ring', 'rug', 'rock'], j: ['jar', 'jacket', 'jeep', 'juice', 'jet', 'jam'], v: ['van', 'vase', 'violin', 'vest'], w: ['web', 'window', 'watch', 'wagon'], y: ['yarn', 'yogurt', 'yoyo', 'yak'], z: ['zebra', 'zero', 'zipper', 'zucchini', 'zigzag'], e: ['egg', 'elephant', 'envelope', 'eggplant'], o: ['octopus', 'olive', 'otter'], u: ['umbrella', 'up', 'under']
  };
  var KEY = { s: 'sun', a: 'apple', t: 'tent', p: 'pot', i: 'igloo', n: 'nest', m: 'moon', d: 'duck', b: 'bee', c: 'cat', k: 'kite', g: 'goat', f: 'fish', e: 'egg', o: 'octopus', u: 'umbrella', r: 'rabbit', h: 'horse', l: 'lock', j: 'jar', v: 'van', w: 'web', y: 'yarn', z: 'zebra' };
  /* what the voice may say for a sound: only the long sounds it can hold (sss, mmm, nnn, fff); the others by their key picture */
  var HOLD = { s: 'sss', m: 'mmm', n: 'nnn', f: 'fff', r: 'rrr', l: 'lll', v: 'vvv', z: 'zzz' };   /* no x: the voice may spell 'ks' as two letters; x is said by the end of box (fresh review r32) */
  /* rhyme families (picture words only); every word rhymes with its family and with no word of another */
  var RIME = [['cat', 'hat'], ['sock', 'lock', 'clock', 'rock'], ['bell', 'shell'], ['boat', 'goat'],
    ['cake', 'snake'], ['moon', 'spoon'], ['car', 'star'], ['bee', 'tree', 'key']];   /* bun, dish, cap: look-alike pictures (review kread-rev1) */
  /* claps (word parts) */
  var CLAP = { 1: ['cat', 'sun', 'dog', 'hat', 'bell', 'fish', 'sock', 'cake', 'moon', 'boat', 'duck', 'cup'],
    2: ['apple', 'pumpkin', 'carrot', 'turtle', 'penguin', 'igloo', 'donut', 'mitten', 'teapot', 'cupcake', 'pinwheel', 'mailbox', 'noodles', 'candles'],
    3: ['banana', 'tomato', 'elephant', 'octopus', 'butterfly', 'envelope', 'umbrella', 'iguana'] };
  /* letters that look alike (the decoys of "tap every letter like this one") */
  var NEAR = { s: 'zcae', a: 'odec', t: 'flik', p: 'qbdg', i: 'ljtr', n: 'mhru', m: 'nwhr', d: 'bpqa', g: 'qpyj', o: 'acde', k: 'hlxt', c: 'oeau', e: 'caos', u: 'nvwy', b: 'dphq', r: 'nmhv', h: 'nbkl', f: 'tlj', l: 'ijt', j: 'igy', v: 'wyu', w: 'vmu', y: 'vgj', z: 'sxn' };
  /* the worlds (the Word Study storybook scenes, order WS1-1): the scene, its growing piece, its three places (left to right) and its board */
  var WORLDS = {
    hop: { pic: '/pics/ws1-scene-hop.webp', piece: '/pics/ws1-piece-hop.webp', alt: 'Shmuli, his brother and Abba by Hop the bunny\'s hutch, three empty garden boxes in front', at: { x: 72, y: 16, w: 30 }, places: [[17, 83, 30, 22], [50, 83, 30, 22], [82, 83, 30, 22]], path: [[30, 62], [58, 62], 0] },
    pita: { pic: '/pics/ws1-scene-pita.webp', piece: '/pics/ws1-piece-pita.webp', alt: 'Abba takes pitas out of the oven; two boys watch; three empty trays on the counter', at: { x: 86, y: 52, w: 22 }, places: [[18, 82, 30, 18], [50, 82, 30, 18], [82, 82, 30, 18]], path: [[4, 64], [40, 64], 0] },
    ship: { pic: '/pics/ws1-scene-ship.webp', piece: '/pics/ws1-piece-ship.webp', alt: 'Two boys on a dock with three toy sailboats and a blank flag', at: { x: 53, y: 27, w: 24 }, places: [[28, 72, 22, 20], [50, 76, 22, 20], [73, 72, 22, 20]], path: [[6, 94], [94, 94], 0] },
    reads: { pic: '/pics/ws1-scene-reads.webp', piece: '/pics/ws1-piece-reads.webp', alt: 'Abba reads to two boys in a big armchair; an empty chalkboard and empty shelves', at: { x: 42, y: 22, w: 40 }, places: [[82, 4, 34, 12, 1], [82, 31, 34, 12, 1], [82, 58, 34, 12, 1]], row: [[23, 6, 16, 22, 1], [40, 6, 16, 22, 1], [57, 6, 16, 22, 1]], path: [[70, 76], [96, 76], 0] },
    snack: { pic: '/pics/ws1-scene-snack.webp', piece: '/pics/ws1-piece-snack.webp', alt: 'Abba brings a snack plate to two boys at the table; three empty plates; a blank note on the fridge', at: { x: 87, y: 18, w: 22 }, places: [[21, 82, 26, 16], [50, 82, 26, 16], [79, 82, 26, 16]], path: [[6, 93], [94, 93], 0] },
    tooth: { pic: '/pics/ws1-scene-tooth.webp', piece: '/pics/ws1-piece-tooth.webp', alt: 'Shmuli brushes his teeth by a big mirror; three cups on a shelf', at: { x: 66, y: 27, w: 40 }, places: [[52, 8, 14, 34, 1], [67, 8, 14, 34, 1], [82, 8, 14, 34, 1]], path: [[40, 90], [96, 90], 0] },
    ding: { pic: '/pics/ws1-scene-ding.webp', piece: '/pics/ws1-piece-ding.webp', alt: 'Abba and two boys on a street of three houses with blank door plates and a blank sign', at: { x: 73, y: 70, w: 36 }, places: [[26, 33, 19, 32], [57, 33, 19, 32], [88, 33, 19, 32]], path: [[10, 11], [96, 11], 0] },
    cake: { pic: '/pics/ws1-scene-cake.webp', piece: '/pics/ws1-piece-cake.webp', alt: 'Abba shows two boys three empty cake stands in the bakery; a blank round board on the wall', at: { x: 51, y: 25, w: 22 }, places: [[22, 63, 26, 16], [50, 63, 26, 16], [79, 63, 26, 16]], path: [[30, 88], [90, 88], 0] },
    sukkah: { pic: '/pics/ws1-scene-sukkah.webp', piece: '/pics/ws1-piece-sukkah.webp', alt: 'Abba and two boys in the sukkah; a blank board at the front and three blank hanging boards', at: { x: 50, y: 19, w: 50 }, places: [[34, 43, 17, 14], [52, 43, 17, 14], [71, 43, 17, 14]], path: [[22, 6], [78, 6], 0] },
    snow: { pic: '/pics/ws1-scene-snow.webp', piece: '/pics/ws1-piece-snow.webp', alt: 'Two boys in a snowy yard with a blank sign and three empty sleds', at: { x: 73, y: 24, w: 40 }, places: [[19, 78, 28, 16], [52, 78, 28, 16], [83, 78, 28, 16]], path: [[4, 62], [44, 62], 0] },
    barn: { pic: '/pics/ws1-scene-barn.webp', piece: '/pics/ws1-piece-barn.webp', alt: 'A farmer and two boys at a red barn with a blank board and three empty stalls', at: { x: 62, y: 29, w: 40 }, places: [[43, 56, 19, 26], [62, 56, 19, 26], [81, 56, 19, 26]], path: [[44, 80], [96, 80], 0] }
  };
  var css = function () { if (document.getElementById('kr-css')) return; var s = document.createElement('style'); s.id = 'kr-css'; s.textContent =
    '.krpc{display:inline-block;line-height:0;position:relative}.krpc img{width:92px;height:92px;object-fit:contain}.sochip .krpc img{width:50px;height:50px}.sochip .krspk{display:none}' +
    '.krspk{position:absolute;top:-8px;right:-8px;width:34px;height:34px;display:grid;place-items:center;font-size:18px;line-height:1;background:#fff;border:2px solid #e3d3b0;border-radius:50%;cursor:pointer}' +
    '.krlt{display:inline-block;font:800 56px/1 Andika,system-ui,sans-serif;color:#2c3e66;min-width:56px;text-align:center}' +
    '.krkey{display:flex;gap:16px;align-items:center;justify-content:center;margin:4px 0 8px}.krkey .krbig{font:800 clamp(64px,11vw,120px)/1 Andika,system-ui,sans-serif;color:#b5321b}' +
    '.krkey img{width:clamp(70px,12vw,130px);height:clamp(70px,12vw,130px);object-fit:contain}' +
    '.krbin{display:inline-flex;gap:6px;align-items:center}.krbin b{font:800 clamp(22px,3.2vw,40px)/1 Andika,system-ui,sans-serif;color:#b5321b}.krbin img{width:clamp(34px,4.4vw,60px);height:clamp(34px,4.4vw,60px);object-fit:contain}' +
    '@media (max-width:600px){.socard:has(.krpc),.facard:has(.krpc){padding:6px 8px;width:auto;min-width:0}.socard:has(.krpc){width:calc(50% - 6px);display:flex;justify-content:center}.socard .krpc img{width:72px;height:72px}.socard .krspk{width:28px;height:28px;font-size:14px;top:2px;right:-34px}.socards{gap:6px;margin:6px 0 8px}.fagrid{gap:8px;margin:8px auto}.krpc img{width:50px;height:50px}.krau{width:56px;height:56px}.krear{font-size:30px}.krkey{margin:0 0 4px}.krkey .krbig{font-size:52px}.krkey img{width:58px;height:58px}.krlt{font-size:44px;min-width:44px}.facard:has(.krlt){padding:4px 6px;min-height:0}.krkey img{max-height:56px}.krkey .krpc img{width:56px;height:56px}}' +
    '.krdone{max-width:min(620px,62vh);margin:0 auto 6px}.krdone .pv-scene{width:100%;margin:0}' +
    '.krau{width:76px;height:76px;display:inline-grid;place-items:center;line-height:1}.krear{font-size:40px}.krwd{font:800 clamp(26px,4vw,46px)/1 Andika,system-ui,sans-serif;color:#2c3e66}.pv-onbin .krg1w{font-size:clamp(15px,2.3vw,30px);white-space:nowrap}' +
    '.krbx{gap:4px}.krbx i{display:inline-grid;place-items:center;width:clamp(22px,3vw,38px);height:clamp(22px,3vw,38px);border:3px solid #2c3e66;border-radius:6px;background:#fff;font:800 clamp(16px,2.4vw,28px)/1 Andika,system-ui,sans-serif;font-style:normal;color:#b5321b}' +
    '.pv-onbin>b .krbin img{max-height:clamp(30px,4.4vw,58px)}.pv-onbin>b .krbig img{max-height:none}' +
    '.krbig img{width:clamp(56px,7vw,100px)!important;height:clamp(56px,7vw,100px)!important;object-fit:contain}' +
    '.krsent{font:800 clamp(24px,3.4vw,40px)/1.2 Andika,system-ui,sans-serif;text-align:center;margin:4px 0}'+
    '.krrow{display:flex;align-items:center;justify-content:center;gap:14px;margin:2px 0}.krw .krst .krrow img{width:clamp(48px,5.2vw,72px);height:clamp(48px,5.2vw,72px)}.krw .krst .krrow b.krsent{display:inline;text-align:left;font-size:clamp(26px,3.2vw,44px)}.krw .krwd{display:block;text-align:center}' +
    '.krclap{font-size:clamp(18px,2.6vw,30px);letter-spacing:2px;color:#b5321b}' +
    '.krw{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:center}.krw .krst{opacity:.15;transition:opacity .3s}.krw .krst.on{opacity:1}' +
    '.krw .krst img{width:clamp(80px,13vw,140px);height:clamp(80px,13vw,140px);object-fit:contain}.krw .krst b{display:block;text-align:center;font:800 clamp(40px,7vw,80px)/1.1 Andika,system-ui,sans-serif;color:#b5321b}';
    s.textContent += '.st-cmd h1{line-height:1.32}';   /* review 10: a highlighted word on line 2 no longer covers the y of Today on line 1 */
    s.textContent += 'img.krwhite{background:#fff;border-radius:16%;box-shadow:0 1px 5px rgba(60,40,20,.3)}';
    /* review 6: some K pictures have a solid white back (no see-through edge); give those a rounded card look so no stray white square sits on the scene */
    document.addEventListener('load', function (e) { var im = e.target; if (!im || im.tagName !== 'IMG' || !/kabc-pic-/.test(im.src) || im.krSeen) return; im.krSeen = 1;
      try { var c = document.createElement('canvas'); c.width = c.height = 1; var x = c.getContext('2d'); x.drawImage(im, 0, 0, 4, 4, 0, 0, 1, 1); var d = x.getImageData(0, 0, 1, 1).data; if (d[3] > 250 && d[0] > 245 && d[1] > 245 && d[2] > 245) im.classList.add('krwhite'); } catch (err) {} }, true);
    document.head.appendChild(s); };
  /* a picture card: the picture and a speaker that says its name (a tap on the card itself picks it) */
  var card = function (w) { return '<span class="krpc"><img src="' + PIC[w] + '" alt=""><span class="krspk" role="button" aria-label="Hear it" data-krsay="' + w + '">🔊</span></span>'; };
  var big = function (L, w) { return '<div class="krkey"><span class="krbig">' + L + '</span>' + (w ? '<img src="' + PIC[w] + '" alt="">' : '') + '</div>'; };
  document.addEventListener('click', function (e) { var s = e.target && e.target.closest && e.target.closest('[data-krsay]'); if (!s) return; e.stopPropagation(); e.preventDefault(); if (window.STAGE) STAGE.speak(s.getAttribute('data-krsay')); }, true);
  var soundOf = function (w) { for (var k in FIRST) if (FIRST[k].indexOf(w) >= 0) return k; return w[0]; };
  var likeLine = function (L) { var k = KEY[L]; return HOLD[L] ? 'It says ' + HOLD[L] + ', like ' + k + '.' : 'It is the first sound in ' + k + '.'; };

  window.KRU = function (C) {
    css();
    var L = C.L, KN = C.known || [], W = WORLDS[C.scene];
    if (C.scene && !W) throw new Error('KRU ' + C.id + ': no world ' + C.scene);
    var SCN = W ? { pic: W.pic, alt: W.alt, at: W.at, places: W.places.map(function (q) { return { x: q[0], y: q[1], w: q[2], h: q[3], top: !!q[4] }; }), row: W.row ? W.row.map(function (q) { return { x: q[0], y: q[1], w: q[2], h: q[3], top: !!q[4] }; }) : null,   /* REV-WSK2: a scene whose places stand in a column gives an order task (Start on the left) a row */ grows: { pieces: [W.piece], size: W.size || 10, n: 10, path: W.path } } : null;
    /* FIX-MISTAKES-KREAD (2026-12-24): a sort's answer is where each card goes, written out from the same cards and piles the game judges
       ("sun: sock, sand. pot: pig, pan."), so every question carries its real answer (MISTAKES M3d read "" for every sort before) */
    var txt = function (h) { var m = /data-krsay="([^"]*)"/.exec(h || ''); if (m) return m[1]; var t = String(h || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); if (t) return t; var im = /src="[^"]*\/([^\/"]+?)\.(webp|png|jpe?g)"/.exec(h || ''); return im ? im[1].replace(/^kabc-pic-/, '') : ''; };
    var sortAns = function (it) { return (it.bins || []).map(function (b, j) { return (txt(b) || 'pile ' + (j + 1)) + ': ' + (it.cards || []).filter(function (c) { return c[1] === j; }).map(function (c) { return txt(c[0]); }).join(', '); }).join('. ') + '.'; };
    var on = function (it) { if (it.kind === 'sort' && !it.ansText) it.ansText = sortAns(it); if (!SCN) return it; var PL = SCN.row && /Start on the left/.test(it.say || '') ? SCN.row : SCN.places; if (it.kind === 'sort') it.places = it.bins.length === PL.length ? PL.slice() :   /* review 6: 2 piles share the whole row, no empty middle place */ (function (n, a, b) {   /* more cards than the world's places (a 4-word sentence, review 6): n places spread across the same band */
        var L0 = a.x - a.w / 2, R0 = b.x + b.w / 2, w = (R0 - L0) / n; return Array.apply(null, Array(n)).map(function (_, i) { return { x: L0 + w * (i + .5), y: a.y, w: w - 1.5, h: a.h, top: a.top }; }); })(it.bins.length, PL[0], PL[PL.length - 1]); if (it.kind === 'spell') { it.at = SCN.at; it.act = true; } return it; };
    /* the other sounds of a sort or a find: the letters taught before, then any (never the same sound) */
    var ok2 = function (x) { return KEY[x] && FIRST[x] && FIRST[x].length >= 2; };   /* a pile needs its key picture and two pictures */
    var same = function (a, b) { return a === b || (a + b === 'ck') || (a + b === 'kc'); };   /* c and k say one sound: never piles or decoys against each other */
    var others = function (s) { var o = KN.filter(function (x) { return !same(x, s) && ok2(x); }); return o.length ? o : ['m', 't', 'b', 'd', 'p', 'n'].filter(function (x) { return x !== s; }); };
    var BAN = ['ship', 'milk', 'envelope', 'iguana', 'inchworm', 'mop', 'soup', 'noodles', 'cap', 'bun', 'dish', 'mitten', 'cup', 'top', 'faucet', 'cupcake', 'alligator', 'dog', 'gift', 'ox', 'ink', 'jet', 'yolk', 'six', 'wig', 'elbow', 'quarter', 'zigzag', 'yak', 'quail', 'up', 'under', 'pin', 'kippah', 'nut', 'hen', 'bug', 'pan', 'pinwheel', 'juice', 'kitten', 'tin', 'jeep', 'zucchini', 'boat'];   /* fresh review kread-r21-46: the rug reads as a target, the tin as a can, the jeep as a car, the zucchini as a cucumber, the boat as a sailboat */   /* review 4: safety pin, cap, walnut, chicken, ladybug, frying pan, flowers, orange juice, a y-shaped zipper */   /* no dog: school rule 2026-11-28, no pet dogs or puppies in K-2 */   /* pictures a boy may name another way (reviews kread-rev1, rev2: cup is a mug, top a dreidel, faucet a tap): never a card */
    Object.keys(FIRST).forEach(function (x) { FIRST[x] = FIRST[x].filter(function (w) { return BAN.indexOf(w) < 0; }); }); Object.keys(CLAP).forEach(function (x) { CLAP[x] = CLAP[x].filter(function (w) { return BAN.indexOf(w) < 0; }); });
    var notStart = function (s, n) { var pool = []; Object.keys(FIRST).forEach(function (x) { if (!same(x, s)) pool = pool.concat(FIRST[x].filter(function (w) { return BAN.indexOf(w) < 0; })); }); return shuffle(pool).slice(0, n); };

    var NOLET = C.kind === 'first';   /* before any letter is taught: pictures only */
    var start = function (s, say) { s = s || L; var yes = shuffle(FIRST[s].filter(function (w) { return w !== KEY[s]; })).slice(0, 3), no = notStart(s, 3);   /* never the key picture itself: he would match it by looks */
      return on({ kind: 'findall', say: say || 'Tap every picture that starts like ' + KEY[s] + '.', show: big(NOLET ? '' : s === 'k' ? 'c' : s, KEY[s]), cards: shuffle(yes.concat(no)).map(card), find: yes.map(card),
        why: '<b>' + yes.join(', ') + '</b> start like ' + KEY[s] + '.', short: 'Starts like ' + KEY[s], ansText: yes.join(', ') }); };
    var two = function (s, t) { s = s || L; t = t || pick(others(s)); var nk = function (x) { return FIRST[x].filter(function (w) { return w !== KEY[x]; }); }, a = shuffle(nk(s)).slice(0, 2), b = shuffle(nk(t)).slice(0, 2), cs = shuffle(a.map(function (w) { return [w, 0]; }).concat(b.map(function (w) { return [w, 1]; })));
      var lab = function (x) { return '<span class="krbin"><b>' + (NOLET ? '' : x) + '</b><img src="' + PIC[KEY[x]] + '" alt=""></span>'; };
      return on({ kind: 'sort', say: KEY[s][0].toUpperCase() + KEY[s].slice(1) + ' or ' + KEY[t] + '? Put each picture with the same first sound.', bins: [lab(s), lab(t)], cards: cs.map(function (c) { return [card(c[0]), c[1]]; }),
        why: 'Like ' + KEY[s] + ': <b>' + a.join(', ') + '</b>. Like ' + KEY[t] + ': <b>' + b.join(', ') + '</b>.', short: 'Sort ' + KEY[s] + ' or ' + KEY[t], ansText: '' }); };
    var letter = function (s) { s = s || L; var nr = (NEAR[s] || 'xzqv').split('').filter(function (c) { return !same(c, s); }), no = shuffle(nr).slice(0, 3), cs = shuffle([s, s, s].concat(no)).map(function (c, i) { return '<span class="krlt" data-k="' + i + '">' + c + '</span>'; });
      return on({ kind: 'findall', say: 'Find this letter. Tap every one.', show: big(s, KEY[s]), cards: cs, find: cs.filter(function (h) { return h.indexOf('>' + s + '<') >= 0; }),
        why: 'Three of them are this letter.', short: 'Find the letter', ansText: s + ' x3' }); };
    /* HEAR the first sound of a picture, tap its letter (sound to letter, not shape): letters he knows, never look-alikes */
    var hearLetter = function (s) { s = s || L; var w = pick(FIRST[s].filter(function (x) { return x !== KEY[s]; })) || KEY[s],
        pool = Object.keys(KEY).filter(function (x) { return !same(x, s) && (NEAR[s] || '').indexOf(x) < 0 && (KN.indexOf(x) >= 0 || 'smatpidn'.indexOf(x) >= 0); }), no = shuffle(pool).slice(0, 2),
        cs = shuffle([s].concat(no)).map(function (c, i) { return '<span class="krlt" data-k="' + i + '">' + c + '</span>'; });
      return on({ kind: 'findall', say: 'Say it. Tap the letter for its first sound.', show: '<div class="krkey">' + card(w) + '</div>', cards: cs, find: cs.filter(function (h) { return h.indexOf('>' + s + '<') >= 0; }),
        why: w === KEY[s] ? '<b>' + w + '</b> starts with this letter: <b>' + s + '</b>.' : '<b>' + w + '</b> starts like ' + KEY[s] + '. Its letter is <b>' + s + '</b>.', short: 'First letter of ' + w, ansText: s }); };

    /* review 3 (kread-rev3): every act is placing cards on the scene, never a tap grid */
    var nkey = function (x) { return FIRST[x].filter(function (w) { return w !== KEY[x]; }); };
    var lt = function (c, i) { return '<span class="krlt" data-k="' + i + '">' + c + '</span>'; };
    /* THREE piles by first sound (pictures only before letters) */
    var three = function (a, b, c) { var xs = [a, b, c], cs = [];
      xs.forEach(function (x, j) { shuffle(nkey(x)).slice(0, 2).forEach(function (w) { cs.push([w, j]); }); }); cs = shuffle(cs);
      var lab = function (x) { return '<span class="krbin"><b>' + (NOLET ? '' : x) + '</b><img src="' + PIC[KEY[x]] + '" alt=""></span>'; };
      return on({ kind: 'sort', say: KEY[a][0].toUpperCase() + KEY[a].slice(1) + ', ' + KEY[b] + ' or ' + KEY[c] + '? Put each picture with the same first sound.', bins: xs.map(lab), cards: cs.map(function (q) { return [card(q[0]), q[1]]; }),
        why: xs.map(function (x, j) { return 'Like ' + KEY[x] + ': <b>' + cs.filter(function (q) { return q[1] === j; }).map(function (q) { return q[0]; }).join(', ') + '</b>.'; }).join(' '), short: 'Sort 3 sounds', ansText: xs.join('/') }); };
    /* LETTER piles: pictures go on the letter for their first sound (letters only, no key picture: he must know the sound of the letter) */
    var hearSort = function (s) { s = s || L; var t = pick(others(s)), a = shuffle(nkey(s)).slice(0, 2), b = shuffle(nkey(t)).slice(0, 2), cs = shuffle(a.map(function (w) { return [w, 0]; }).concat(b.map(function (w) { return [w, 1]; })));
      var lab = function (x) { return '<span class="krbin"><b class="krwd">' + x + '</b>' + (x === L || KN.indexOf(x) >= 0 ? '' : '<img src="' + PIC[KEY[x]] + '" alt="">') + '</span>'; };   /* a letter he has not met yet keeps its picture */
      return on({ kind: 'sort', say: 'Say each one. Put it on its first letter.', bins: [lab(s), lab(t)], cards: cs.map(function (c) { return [card(c[0]), c[1]]; }),
        why: '<b>' + a.join(', ') + '</b> start like ' + KEY[s] + '. <b>' + b.join(', ') + '</b> start like ' + KEY[t] + '.', short: 'Letters for ' + a.concat(b).join(', '), ansText: '' }); };
    /* LETTER to its picture: letter cards go on the key picture that starts with their sound */
    var lastLS = {};   /* fresh review r21: never the same partner letter, nor the same picture, as the letterSort before (the robot stops on two same screens) */
    var letterSort = function (s) { s = s || L; var oo = others(s), t = pick(oo.filter(function (x) { return x !== lastLS.t; }).concat(oo.length > 1 ? [] : oo)), cs = shuffle([[s, 0], [s, 0], [t, 1], [t, 1]]);
      var W = {}; [s, t].forEach(function (x) { var ps = (FIRST[x] || []).filter(function (w) { return PIC[w]; }).concat([KEY[x]]).filter(function (w, i, a) { return a.indexOf(w) === i; }); W[x] = pick(ps.filter(function (w) { return w !== lastLS[x]; }).concat(ps.length > 1 ? [] : ps)); lastLS[x] = W[x]; }); lastLS.t = t;   /* review 6: not always the same key picture */
      var lab = function (x) { return '<span class="krbin krbig"><img src="' + PIC[W[x]] + '" alt=""></span>'; };
      return on({ kind: 'sort', say: 'Find the picture that starts with each letter.', bins: [lab(s), lab(t)], cards: cs.map(function (c, i) { return [lt(c[0], i), c[1]]; }),
        why: 'This letter starts ' + W[s] + '. That one starts ' + W[t] + '.', short: 'Letters to ' + W[s] + ', ' + W[t], ansText: s + ' ' + t }); };
    /* SHAPE: the new letter and a look-alike, each card on its own letter */
    var shapeSort = function (s) { s = s || L; var d = pick((NEAR[s] || 'xzqv').split('').filter(function (c) { return !same(c, s); })), cs = shuffle([[s, 0], [s, 0], [s, 0], [d, 1], [d, 1]]);
      var lab = function (x) { return '<span class="krbin"><b class="krwd">' + x + '</b></span>'; };
      return on({ kind: 'sort', say: 'Look closely. Put each letter on the one like it.', bins: [lab(s), lab(d)], cards: cs.map(function (c, i) { return [lt(c[0], i), c[1]]; }),
        why: 'Look at the shape. Three of them are like the first one.', short: 'Letter shapes', ansText: s + ' x3' }); };

    /* GRADE 1 (G1-R22, G1-R23) on this maker: TWO-PART WORDS and ENDINGS. Each word is its parts; he builds and reads them. */
    var PARTS = { sunset: ['sun', 'set'], bathtub: ['bath', 'tub'], sandbox: ['sand', 'box'], laptop: ['lap', 'top'], catfish: ['cat', 'fish'], eggshell: ['egg', 'shell'],
      picnic: ['pic', 'nic'], napkin: ['nap', 'kin'], magnet: ['mag', 'net'], muffin: ['muf', 'fin'], basket: ['bas', 'ket'], button: ['but', 'ton'], pumpkin: ['pump', 'kin'] };
    var ONE = ['cat', 'egg', 'sun', 'fish', 'bell', 'sock', 'duck', 'bug'];
    var ENDS = { cats: ['cat', 's'], cups: ['cup', 's'], ducks: ['duck', 's'], eggs: ['egg', 's'], pots: ['pot', 's'], bugs: ['bug', 's'],
      jumping: ['jump', 'ing'], kicking: ['kick', 'ing'], fishing: ['fish', 'ing'], painting: ['paint', 'ing'], helping: ['help', 'ing'], licking: ['lick', 'ing'], mixing: ['mix', 'ing'], singing: ['sing', 'ing'] };
    var BASE1 = { cats: 'cat', cups: 'cup', ducks: 'duck', eggs: 'egg', pots: 'pot', bugs: 'bug' };
    var ED = [['jumped', 'jump'], ['kicked', 'kick'], ['helped', 'help'], ['licked', 'lick'], ['mixed', 'mix'], ['fished', 'fish']];
    var wd = function (w) { return '<b class="krwd krg1w">' + w + '</b>'; };   /* krg1w: a long word fits its bin on the scene (fresh review of parts, 2026-12-22) */
    var chunkSpell = function (w, parts, decoys, say, extra) { return on(Object.assign({ kind: 'spell', n: w, say: say, hear: w + '. ' + w + '.', tiles: shuffle(parts.concat(decoys)), chunk: true, boxes: parts.length,
      show: PIC[w] ? '<div class="krkey"><img src="' + PIC[w] + '" alt=""></div>' : '', why: parts.join(' + ') + ' = <b>' + w + '</b>.', short: 'Build ' + w, ansText: parts.join(' + '), pay: w + '!' }, extra || {})); };
    var REALP = ['sunset', 'bathtub', 'sandbox', 'laptop', 'catfish', 'eggshell'];   /* parts that are words; the others (muf + fin) get decoys that are not words either */
    var joinW = function (w) { w = w || pick(Object.keys(PARTS)); var same2 = REALP.indexOf(w) >= 0, other = shuffle(Object.keys(PARTS).filter(function (x) { return x !== w && (REALP.indexOf(x) >= 0) === same2; })).slice(0, 2).map(function (x) { return PARTS[x][pick([0, 1])]; }).filter(function (t) { return PARTS[w].indexOf(t) < 0; });
      return chunkSpell(w, PARTS[w], other, 'Say it. Build it from two parts.'); };
    var readP = function () { var ws = shuffle(Object.keys(PARTS)).slice(0, 3);
      return on({ kind: 'sort', say: 'Read each word. Put its picture on it.', bins: ws.map(wd), cards: shuffle(ws.map(function (w, i) { return [card(w), i]; })),
        why: ws.map(function (w) { return PARTS[w].join(' + ') + ' = <b>' + w + '</b>'; }).join('. ') + '.', short: 'Read ' + ws.join(', '), ansText: ws.join(', ') }); };
    var partsCount = function () { var a = shuffle(ONE).slice(0, 2), b = shuffle(Object.keys(PARTS)).slice(0, 2), cs = shuffle(a.map(function (w) { return [w, 0]; }).concat(b.map(function (w) { return [w, 1]; })));
      var lab = function (n) { return '<span class="krbin"><span class="krclap" style="font-size:clamp(26px,3.4vw,40px)">' + Array(n + 1).join('👏') + '</span></span>'; };
      return on({ kind: 'sort', say: 'Clap each one. One part or two parts?', bins: [lab(1), lab(2)], cards: cs.map(function (c) { return [card(c[0]), c[1]]; }),
        why: 'One part: <b>' + a.join(', ') + '</b>. Two parts: <b>' + b.join(', ') + '</b>.', short: 'One or two parts', ansText: '' }); };
    var buildE = function (w) { w = w || pick(Object.keys(ENDS)); var e = ENDS[w];
      var ob = pick(Object.keys(ENDS).filter(function (x) { return x !== w && ENDS[x][0] !== e[0]; }));   /* never s for a doing picture: he kicks would fit it too */
      var ob2 = pick(Object.keys(ENDS).filter(function (x) { return x !== w && x !== ob && ENDS[x][0] !== e[0] && ENDS[x][0] !== ENDS[ob][0]; }));   /* review L1-2: no ed tile on a doing picture (jumped is a real word too) */
      return chunkSpell(w, e, [BASE1[w] ? 'ing' : ENDS[ob2][0], ENDS[ob][0]], 'Look at the picture. Build the word.'); };
    /* read -ed and -ing: each word goes on the sentence it fits (now, or done) */
    var nowDone = function () { var two = shuffle(ED).slice(0, 2), cs = [];
      two.forEach(function (e) { cs.push([e[1] + 'ing', 0]); cs.push([e[0], 1]); }); cs = shuffle(cs);
      var lab = function (t) { return '<b class="krsent" style="font-size:clamp(16px,2.2vw,26px)">' + t + '</b>'; };
      return on({ kind: 'sort', say: 'Read each word. Put it on its sentence.', bins: [lab('Now I am ___.'), lab('Yesterday I ___.')], cards: cs.map(function (c) { return ['<b class="krwd">' + c[0] + '</b>', c[1]]; }),
        why: 'ing: now. ed: it is done. ' + two.map(function (e) { return '<b>' + e[1] + 'ing</b>, <b>' + e[0] + '</b>'; }).join('. ') + '.', short: 'ing or ed', ansText: cs.map(function (c) { return c[0] + ':' + c[1]; }).join(' ') }); };
    var readE = function () { var pl = pick(Object.keys(BASE1)), ing = pick(Object.keys(ENDS).filter(function (w) { return !BASE1[w]; })), ws = shuffle([BASE1[pl], pl, ing]);
      return on({ kind: 'sort', say: 'Read each word. Put its picture on it.', bins: ws.map(wd), cards: shuffle(ws.map(function (w, i) { return [card(w), i]; })),
        why: '<b>' + BASE1[pl] + '</b> is one. <b>' + pl + '</b>: s means more than one. <b>' + ing + '</b>: he is doing it now.', short: 'Read ' + ws.join(', '), ansText: ws.join(', ') }); };
    var sOrIng = function () { var ks = shuffle(Object.keys(BASE1).filter(function (w) { return w !== 'cats'; })).slice(0, 4), a = ks.slice(0, 2).map(function (w) { return BASE1[w]; }), b = ks.slice(2), cs = shuffle(a.map(function (w) { return [w, 0]; }).concat(b.map(function (w) { return [w, 1]; })));   /* one or more than one (review 4: a doing picture fits s and ing) */
      return on({ kind: 'sort', say: 'One, or more than one? Put each one there.', bins: ['<span class="krbin krbig"><img src="' + PIC.cat + '" alt=""></span>', '<span class="krbin krbig"><img src="' + PIC.cats + '" alt=""></span>'], cards: cs.map(function (c) { return [card(c[0]), c[1]]; }),
        why: 'One: <b>' + a.join(', ') + '</b>. More than one, with s: <b>' + b.join(', ') + '</b>.', short: 'One or more', ansText: '' }); };
    var edSpell = function () { var e = pick(ED);
      return chunkSpell(e[0], [e[1], 'ed'], ['ing', 's'], 'Yesterday I ___. Build the word.', { hear: e[0] + '. Yesterday I ' + e[0] + '. ' + e[0] + '.', show: '<p class="krsent">Yesterday I ___.</p>', why: e[1] + ' + ed = <b>' + e[0] + '</b>. ed: it is done.' }); };

    /* K-R33..K-R46 (U7-U14): letter names, capitals, short vowels, heart words, sentences, stories. Every act places cards on the scene. */
    var AB = 'abcdefghijklmnopqrstuvwxyz';
    /* the ABC in order: three letters in a row go on three places, left to right (the voice says letter NAMES here: names are the lesson) */
    var abcOrder = function (n) { n = n || 3; var i = Math.floor(Math.random() * (27 - n)), ls = AB.substr(i, n).split(''), lab = function (n) { return '<span class="krbin"><b>' + n + '</b>' + (n === 1 ? '<span class="krclap">👉</span>' : '') + '</span>'; };
      return on({ kind: 'sort', say: 'Sing the ABC. Put these ' + (n === 4 ? 'four' : 'three') + ' in order.', bins: ls.map(function (c, j) { return lab(j + 1); }), cards: shuffle(ls.map(function (c, j) { return [lt(c, j), j]; })),
        why: 'In the ABC: <b>' + ls.join(', ') + '</b>.', short: 'ABC order ' + ls.join(''), ansText: ls.join(' ') }); };
    /* hear a letter's NAME, put it on that letter */
    var nameHear = function () { var ls = shuffle(AB.split('')).slice(0, 3);
      return on({ kind: 'sort', say: 'Hear the letter name. Put it on that letter.', bins: ls.map(function (c) { return '<b class="krwd">' + c + '</b>'; }), cards: shuffle(ls.map(function (c, j) { return [ear(c), j]; })),
        why: 'The names: <b>' + ls.join(', ') + '</b>.', short: 'Letter names', ansText: ls.join(', ') }); };
    /* capital to small */
    var capSort = function () { var ls = shuffle('abdefghmnqrt'.split('')).slice(0, 3);
      return on({ kind: 'sort', say: 'Put each big letter on its small letter.', bins: ls.map(function (c) { return '<b class="krwd">' + c + '</b>'; }), cards: shuffle(ls.map(function (c, j) { return ['<span class="krlt">' + c.toUpperCase() + '</span>', j]; })),
        why: ls.map(function (c) { return '<b>' + c.toUpperCase() + '</b> and <b>' + c + '</b>'; }).join(', ') + ': the same letter.', short: 'Big and small', ansText: ls.join(', ') }); };
    /* KREAD-FEEL: the other way round, small letter onto its big letter */
    var smallSort = function () { var ls = shuffle('abdefghmnqrt'.split('')).slice(0, 3);
      return on({ kind: 'sort', say: 'Put each small letter on its big letter.', bins: ls.map(function (c) { return '<b class="krwd">' + c.toUpperCase() + '</b>'; }), cards: shuffle(ls.map(function (c, j) { return ['<span class="krlt">' + c + '</span>', j]; })),
        why: ls.map(function (c) { return '<b>' + c.toUpperCase() + '</b> and <b>' + c + '</b>'; }).join(', ') + ': the same letter.', short: 'Small and big', ansText: ls.join(', ') }); };
    /* the middle sound: CVC pictures go on their short vowel */
    var VOW = { a: ['cat', 'map', 'pan', 'hat', 'van', 'jar'], i: ['pin', 'fish', 'tin'], o: ['pot', 'mop', 'sock', 'rock', 'fox'], u: ['bug', 'sun', 'rug', 'gum', 'nut', 'duck'], e: ['net', 'web', 'hen', 'bell'] };
    Object.keys(VOW).forEach(function (v) { VOW[v] = VOW[v].filter(function (w) { return PIC[w] && w !== 'jar' && BAN.indexOf(w) < 0; }); });
    var vowSort = function () { var vs = shuffle(Object.keys(VOW)).slice(0, 2), cs = [];
      vs.forEach(function (v, j) { shuffle(VOW[v]).slice(0, 2).forEach(function (w) { cs.push([w, j]); }); }); cs = shuffle(cs);
      var lab = function (v) { return '<span class="krbin"><b>' + v + '</b><img src="' + PIC[KEY[v]] + '" alt=""></span>'; };
      return on({ kind: 'sort', say: 'Listen to the middle sound. Put each picture on its middle sound.', bins: vs.map(lab), cards: cs.map(function (q) { return [card(q[0]), q[1]]; }),
        why: vs.map(function (v, j) { return '<b>' + cs.filter(function (q) { return q[1] === j; }).map(function (q) { return q[0]; }).join(', ') + '</b>: the middle sound is like ' + KEY[v]; }).join('. ') + '.', short: 'Middle sound', ansText: vs.join('/') }); };
    /* read a word, put its picture on it (any words that have pictures) */
    var readPic = function (ws0) { var okp = function (w) { return PIC[w] && BAN.indexOf(w) < 0; }, ws = shuffle((ws0 || C.words).filter(okp)).slice(0, 3);
      if (ws.length < 3) ws = ws.concat(shuffle(OLD.filter(function (w) { return okp(w) && ws.indexOf(w) < 0; })).slice(0, 3 - ws.length));   /* fresh review r32: a picture act with only two picture words (box, fox) */   /* never a BAN picture (review 2: the r33 warm-up showed the safety pin) */
      return on({ kind: 'sort', say: 'Read each word. Put its picture on it.', bins: ws.map(wd), cards: shuffle(ws.map(function (w, i) { return [card(w), i]; })),
        why: ws.map(function (w) { return '<b>' + w + '</b>'; }).join(', ') + '.', short: 'Read ' + ws.join(', '), ansText: ws.join(', ') }); };
    /* sentences: word cards go on places 1, 2, 3, 4 (left to right) */
    var SENTS = (C.sents || [['We', 'see', 'ducks'], ['The', 'cat', 'sat'], ['I', 'like', 'fish'], ['We', 'like', 'grapes'], ['I', 'see', 'cats'], ['Abba', 'has', 'a', 'van'], ['We', 'see', 'eggs']])
      .filter(function (t) { return t.every(function (w) { return BAN.indexOf(w.toLowerCase()) < 0; }); });   /* fresh review kread-r21-46: BAN holds for sentences too (no hen, no bug) */
    var bare = function (w) { return /^(I|Eli|Abba|Shmuli)$/.test(w) ? w : w.toLowerCase(); };   /* no big first letter and no dot on the cards: he orders them by reading */   /* 3 words: one for each place on the scene */
    var sentOrder = function () { var t = pick(SENTS), last = t[t.length - 1];
      var lab = function (n) { return '<span class="krbin"><b>' + n + '</b>' + (n === 1 ? '<span class="krclap">👉</span>' : '') + '</span>'; };
      return on({ kind: 'sort', say: 'Make the sentence. Start on the left.', show: PIC[last] ? '<div class="krkey"><img src="' + PIC[last] + '" alt=""></div>' : '',   /* review 6: no read-aloud before he builds it; he reads the words */
        bins: t.map(function (w, j) { return lab(j + 1); }), cards: shuffle(t.map(function (w, j) { return ['<b class="krwd krg1w">' + bare(w) + '</b>', j]; })),
        why: '<b>' + t.join(' ') + '.</b> A sentence starts with a big letter and ends with a dot.', short: t.join(' '), ansText: t.join(' ') }); };
    /* a sentence and its picture: two sentences, he reads them and puts each picture on its sentence */
    var sentPic = function () { var sp = shuffle(SENTS.filter(function (t) { return PIC[t[t.length - 1]]; })), two2 = [sp[0]].concat(sp.filter(function (t) { var a0 = sp[0], la = a0[a0.length - 1], lb = t[t.length - 1]; return lb !== la && a0.map(function (x) { return x.toLowerCase(); }).indexOf(lb) < 0 && t.map(function (x) { return x.toLowerCase(); }).indexOf(la) < 0; }).slice(0, 1));   /* review 10: two pictures that fit one sentence each */
      return on({ kind: 'sort', say: 'Read each sentence. Put its picture on it.', bins: two2.map(function (t) { return '<b class="krsent" style="font-size:clamp(18px,2.4vw,28px)">' + t.join(' ') + '.</b>'; }),
        cards: shuffle(two2.map(function (t, j) { return [card(t[t.length - 1]), j]; })), why: two2.map(function (t) { return '<b>' + t.join(' ') + '.</b>'; }).join(' '), short: 'Read sentences', ansText: '' }); };
    /* naming words and action words */
    var NAMEW = ['cat', 'sun', 'van', 'web', 'pot', 'bed', 'hat', 'cup'], ACTW = ['run', 'jump', 'sit', 'dig', 'hop', 'sing', 'mix'];   /* fresh review r42: no fish or kick (a thing and something you do), no hen or rug */
    var nameAct = function () { var a = shuffle(NAMEW).slice(0, 2), b = shuffle(ACTW).slice(0, 2), cs = shuffle(a.map(function (w) { return [w, 0]; }).concat(b.map(function (w) { return [w, 1]; })));
      var lab = function (j) { return '<span class="krbin krbig"><img src="' + PIC[j ? 'jumping' : 'cat'] + '" alt=""></span>'; };
      return on({ kind: 'sort', say: 'Read it. Is it a thing, or something you do?', bins: [lab(0), lab(1)], cards: cs.map(function (c) { return ['<b class="krwd">' + c[0] + '</b>', c[1]]; }),
        why: 'Things: <b>' + a.join(', ') + '</b>. Things you do: <b>' + b.join(', ') + '</b>.', short: 'Thing or do', ansText: '' }); };
    /* PICTURES of a thing or of something you do (fresh review r42: not only word cards) */
    var THINGP = ['cat', 'hat', 'sun', 'van', 'bell', 'apple', 'kite', 'drum'], DOP = ['jumping', 'kicking', 'digging', 'singing', 'reading', 'painting'], DO1 = { jumping: 'jump', kicking: 'kick', digging: 'dig', singing: 'sing', reading: 'read', painting: 'paint' };
    var nameActPic = function () { var a = shuffle(THINGP.filter(function (w) { return w !== 'cat'; })).slice(0, 2), b = shuffle(DOP.filter(function (w) { return w !== 'jumping'; })).slice(0, 2), cs = shuffle(a.map(function (w) { return [w, 0]; }).concat(b.map(function (w) { return [w, 1]; })));
      var lab = function (j) { return '<span class="krbin krbig"><img src="' + PIC[j ? 'jumping' : 'cat'] + '" alt=""></span>'; };
      return on({ kind: 'sort', say: 'Look. Is it a thing, or something you do?', bins: [lab(0), lab(1)], cards: cs.map(function (c) { return [card(c[0]), c[1]]; }),
        why: 'Things: <b>' + a.join(', ') + '</b>. Things you do: <b>' + b.map(function (w) { return DO1[w]; }).join(', ') + '</b>.', short: 'Thing or do (pictures)', ansText: '' }); };
    /* sh, ch, th at the start */
    var DIG = { sh: ['shoe', 'shell', 'shirt'], ch: ['chair', 'cheese', 'cherries', 'chick'], th: ['thumb', 'three', 'thermometer'] };   /* fresh review r43: more sh pictures; ch and th from KREAD-FIX art */
    var digSort = function () { var ks = ['sh', 'ch'], cs = []; if (Math.random() < .5) ks.push('th'); ks.forEach(function (k, j) { shuffle(DIG[k]).slice(0, ks.length === 3 && k !== 'th' ? (j ? 1 : 2) : 2).forEach(function (w) { cs.push([w, j]); }); }); cs = shuffle(cs);   /* four cards: all fit above the Check button */
      return on({ kind: 'sort', say: 'Listen to the start. Put each picture on its first sound.', bins: ks.map(wd), cards: cs.map(function (q) { return [card(q[0]), q[1]]; }),
        why: ks.map(function (k, j) { return '<b>' + k + '</b>: ' + cs.filter(function (q) { return q[1] === j; }).map(function (q) { return q[0]; }).join(', '); }).join('. ') + '.', short: 'sh, ch, th', ansText: ks.join('/') }); };
    /* little stories: he hears the story, then reads each sentence and puts its picture on it */
    var STORY = C.story ? C.story.filter(function (t) { return !t[1] || BAN.indexOf(t[1]) < 0; }) : null;   /* fresh review kread-r21-46: never a BAN picture in a story */
    var storyPic = function () { var ss = [], fits = function (i, j) { return STORY[i][0].toLowerCase().replace(/[.]/g, '').split(' ').indexOf(STORY[j][1]) >= 0; };   /* review 10: no picture fits two of the sentences shown */
      shuffle(STORY.map(function (t, i) { return i; })).forEach(function (i) { if (ss.length < 3 && STORY[i][1] && ss.every(function (j) { return STORY[j][1] !== STORY[i][1] && !fits(i, j) && !fits(j, i); })) ss.push(i); }); ss.sort();
      return on({ kind: 'sort', say: 'Put each picture on its sentence.', hear: STORY.map(function (t) { return t[0]; }).join(' '),
        bins: ss.map(function (i) { return '<b class="krsent" style="font-size:clamp(16px,2.2vw,26px)">' + STORY[i][0] + '</b>'; }), cards: shuffle(ss.map(function (i, j) { return [card(STORY[i][1]), j]; })),
        why: ss.map(function (i) { return '<b>' + STORY[i][0] + '</b>'; }).join(' '), short: 'The story', ansText: '' });   /* REV-WSK2: Look again showed the numbers 0,1,5; the why line has the sentences */ };
    /* KREAD-FEEL r35: two words that differ only in the middle sound (hat, hut): he must read the middle */
    var vowPair = function () { return readPic(['hat', 'hut', pick(['fox', 'web', 'pot', 'jam', 'box', 'tub'])]); };
    /* KREAD-FEEL r43: build a word from its sh, ch or th and the rest */
    var digBuild = function () { var w = pick(['shop', 'chop', 'chip', 'shed', 'chin', 'thin', 'shut', 'chat']), d = w.slice(0, 2);
      return chunkSpell(w, [d, w.slice(2)], ['sh', 'ch', 'th'].filter(function (x) { return x !== d; }), 'Listen. Build the word.'); };
    /* KREAD-FEEL: he hears three parts of the story and puts their pictures in order */
    var seqK = Math.floor(Math.random() * 3);
    var storySeq = function () { var ix = [], seen = {}; STORY.forEach(function (t, i) { if (t[1] && PIC[t[1]] && !seen[t[1]]) { seen[t[1]] = 1; ix.push(i); } }); var nst = Math.max(1, ix.length - 2), st = seqK++ % nst, ss = ix.slice(st, st + 3);   /* the next one takes another part of the story */
      var lab = function (n) { return '<span class="krbin"><b>' + n + '</b>' + (n === 1 ? '<span class="krclap">👉</span>' : '') + '</span>'; };
      return on({ kind: 'sort', say: 'Listen to the story. Put the pictures in order. Start on the left.', hear: ss.map(function (i) { return STORY[i][0]; }).join(' '), bins: ss.map(function (i, j) { return lab(j + 1); }), cards: shuffle(ss.map(function (i, j) { return [card(STORY[i][1]), j]; })),
        why: ss.map(function (i) { return '<b>' + STORY[i][0] + '</b>'; }).join(' '), short: 'Story order', ansText: ss.map(function (i) { return STORY[i][1]; }).join(' → ') }); };
    var storyOrder = function () { var t = pick(STORY.filter(function (q) { return q[0].split(' ').length <= 3; }).concat(STORY.filter(function (q) { return q[0].split(' ').length === 4; }).slice(0, 1))), ws = t[0].replace(/\.$/, '').split(' '); return sentOrderOf(ws, t[1]); };
    var sentOrderOf = function (t, pic) { var lab = function (n) { return '<span class="krbin"><b>' + n + '</b>' + (n === 1 ? '<span class="krclap">👉</span>' : '') + '</span>'; };
      return on({ kind: 'sort', say: 'Make the sentence. Start on the left.', show: PIC[pic] ? '<div class="krkey"><img src="' + PIC[pic] + '" alt=""></div>' : '',   /* review 6: no read-aloud before he builds it; he reads the words */
        bins: t.map(function (w, j) { return lab(j + 1); }), cards: shuffle(t.map(function (w, j) { return ['<b class="krwd krg1w">' + bare(w) + '</b>', j]; })), why: '<b>' + t.join(' ') + '.</b>', short: t.join(' '), ansText: t.join(' ') }); };

    var lastFam = null;
    var rhyme = function () { var fam = pick(RIME.filter(function (f) { return f !== lastFam; })); lastFam = fam; var t = fam[0], yes = fam.slice(1, 3), no = [];
      var SAFE = CLAP[1].filter(function (w) { return BAN.indexOf(w) < 0; }).concat(['bug', 'lock', 'rock', 'shell', 'goat', 'snake', 'spoon', 'star', 'car', 'tree', 'bee', 'key', 'map', 'pin', 'pot', 'pan', 'net', 'nut', 'nest', 'egg', 'ant', 'ink']).filter(function (w) { return BAN.indexOf(w) < 0; });   /* review 3: the added words were never checked against BAN */
      shuffle(SAFE).forEach(function (w) { if (no.length < 6 - yes.length && no.indexOf(w) < 0 && fam.indexOf(w) < 0 && !fam.some(function (f) { return f.slice(-2) === w.slice(-2) || f.slice(-1) === w.slice(-1); })) no.push(w); });
      return on({ kind: 'findall', say: 'Tap the picture' + (yes.length > 1 ? 's' : '') + ' that rhyme' + (yes.length > 1 ? '' : 's') + ' with ' + t + '.', show: '<div class="krkey"><img src="' + PIC[t] + '" alt=""></div>',
        cards: shuffle(yes.concat(no)).map(card), find: yes.map(card), why: '<b>' + yes.join(', ') + '</b> end' + (yes.length > 1 ? '' : 's') + ' like ' + t + '.', short: 'Rhymes with ' + t, ansText: yes.join(', ') }); };
    var claps = function () { var cs = shuffle([[pick(CLAP[1]), 0], [pick(CLAP[2]), 1], [pick(CLAP[3]), 2]].concat([[pick(CLAP[1].concat(CLAP[2])), -1]])).map(function (c) { if (c[1] < 0) c[1] = CLAP[1].indexOf(c[0]) >= 0 ? 0 : 1; return c; });
      var seen = {}; cs = cs.filter(function (c) { if (seen[c[0]]) return false; seen[c[0]] = 1; return true; });
      var lab = function (n) { return '<span class="krbin"><b>' + n + '</b><span class="krclap">' + Array(n + 1).join('👏') + '</span></span>'; };
      return on({ kind: 'sort', say: 'Clap each word. Put it with 1, 2 or 3 claps.', bins: [lab(1), lab(2), lab(3)], cards: cs.map(function (c) { return [card(c[0]), c[1]]; }),
        why: cs.map(function (c) { return c[0] + ': ' + (c[1] + 1); }).join(', ') + '.', short: 'Clap and sort', ansText: cs.map(function (c) { return c[0] + ' ' + (c[1] + 1); }).join(', ') }); };
    /* WSK1-VERIFY 2026-12-22: the warm-up of K-R1 (builds on listening): he hears a word and taps its picture */
    var hearPic = function () { var ws = shuffle(CLAP[1].filter(function (w) { return BAN.indexOf(w) < 0 && PIC[w]; })).slice(0, 4), w = ws[0];
      return on({ kind: 'findall', say: 'Listen: ' + w + '. Tap the ' + w + '.', hear: w, cards: shuffle(ws).map(card), find: [card(w)], why: 'This is the <b>' + w + '</b>.', short: 'Find ' + w, ansText: w }); };
    /* review kread-r1-20: r1 and r3 had one move 14 times; a second kind of task for each */
    var firstPic = function () { var ws = shuffle(CLAP[1].filter(function (w) { return BAN.indexOf(w) < 0 && PIC[w]; })).slice(0, 3), last = Math.random() < 0.5, w = last ? ws[2] : ws[0];
      return on({ kind: 'findall', say: 'We read from left to right. Tap the picture we read ' + (last ? 'last' : 'first') + '.', show: '<div class="krrow">' + ws.map(function (x) { return '<img src="' + PIC[x] + '" alt="" style="width:clamp(70px,9vw,120px)">'; }).join('') + '</div>',
        cards: shuffle(ws).map(card), find: [card(w)], why: (last ? 'The end is on the right: ' : 'We start on the left: ') + '<b>' + w + '</b>.', short: last ? 'Read last' : 'Read first', ansText: w }); };
    var order = function () { var ws = shuffle(CLAP[1]).slice(0, 3);
      var lab = function (n) { return '<span class="krbin"><b>' + n + '</b>' + (n === 1 ? '<span class="krclap">👉</span>' : '') + '</span>'; };
      return on({ kind: 'sort', say: 'Listen: ' + ws.join(', ') + '. Put them in order. Start on the left.', hear: ws.join('. '), bins: [lab(1), lab(2), lab(3)], cards: shuffle(ws.map(function (w, i) { return [card(w), i]; })),
        why: 'Left to right: <b>' + ws.join(', ') + '</b>.', short: 'Left to right', ansText: ws.join(' → ') }); };
    var lastB = null;
    var build = function (w, say) { var wp = C.kind !== 'heart' ? (C.words || []).filter(function (x) { return PIC[x] && BAN.indexOf(x) < 0 && lastB !== x; }) : []; if (!w && wp.length && (C.kind === 'letter' || Math.random() < 0.7)) w = pick(wp);   /* KREAD-FEEL: a letter lesson builds a word he can see */ w = w || (OLD.length && !C.tiles && Math.random() < 0.34 ? pick(OLD) : pick(C.words.filter(function (x) { return x.length > 1; })));   /* fresh review r38: never build I or a */ lastB = w; var lt = (C.tiles || KN.concat(L ? [L] : [])).filter(function (c, i, a) { return a.indexOf(c) === i; });
      var ex = shuffle(lt.filter(function (c) { return w.indexOf(c) < 0; })).slice(0, 2);
      return on({ kind: 'spell', n: w, say: say || 'Listen. Build the word.', hear: w + '. ' + w + '.', tiles: shuffle(w.split('').concat(ex)), show: PIC[w] && BAN.indexOf(w) < 0 ? '<div class="krkey"><img src="' + PIC[w] + '" alt=""></div>' : '',   /* KREAD-FEEL: he builds the word and sees the thing */
        why: '<b>' + w + '</b>: ' + w.split('').join(' · ') + '.', short: 'Build "' + w + '"', pay: w + '!' }); };

    /* the letter from memory: only the key picture is shown (not the letter he matches by shape) */
    var letterMem = function (s) { var it = letter(s); s = s || L; it.say = 'Tap every letter for the start of ' + KEY[s] + '.'; it.show = '<div class="krkey"><img src="' + PIC[KEY[s]] + '" alt=""></div>'; it.short = 'The letter for ' + KEY[s]; return it; };
    /* rhymes on two piles: each picture goes with the word it rhymes with */
    var rhymeSort = function () { var big2 = RIME.filter(function (f) { return f.length > 2; }), A = pick(big2), B = pick(RIME.filter(function (f) { return f !== A; }));
      var cs = shuffle(A.slice(1).slice(0, 2).map(function (w) { return [w, 0]; }).concat(B.slice(1).slice(0, 2).map(function (w) { return [w, 1]; })));
      var lab = function (f) { return '<span class="krbin"><img src="' + PIC[f[0]] + '" alt=""></span>'; };
      return on({ kind: 'sort', say: 'Does it rhyme with ' + A[0] + ' or with ' + B[0] + '? Put each one there.', bins: [lab(A), lab(B)], cards: cs.map(function (c) { return [card(c[0]), c[1]]; }),
        why: 'With ' + A[0] + ': <b>' + A.slice(1, 3).join(', ') + '</b>. With ' + B[0] + ': <b>' + B.slice(1, 3).join(', ') + '</b>.', short: 'Rhyme sort', ansText: '' }); };
    /* claps: find every picture with 2 claps */
    var clapFind = function () { var n = pick([1, 2]), yes = shuffle(CLAP[n].filter(function (w) { return BAN.indexOf(w) < 0; })).slice(0, 3), no = shuffle(CLAP[n === 1 ? 2 : 1].concat(CLAP[3]).filter(function (w) { return BAN.indexOf(w) < 0; })).slice(0, 3);
      return on({ kind: 'findall', say: 'Clap each one. Tap every picture with ' + n + ' clap' + (n > 1 ? 's' : '') + '.', show: '<div class="krkey"><span class="krclap" style="font-size:48px">' + Array(n + 1).join('👏') + '</span></div>',
        cards: shuffle(yes.concat(no)).map(card), find: yes.map(card), why: '<b>' + yes.join(', ') + '</b>: ' + n + ' clap' + (n > 1 ? 's' : '') + '.', short: n + ' claps', ansText: yes.join(', ') }); };
    /* a word he hears, on a card with no letters: the speaker says it */
    var ear = function (w, n) { return '<span class="krpc krau" data-w="' + w + '">' + (n ? '<b style="position:absolute;left:6px;top:2px;font-size:20px;color:#7a4a12">' + n + '</b>' : '') + '<span class="krear">👂</span><span class="krspk" role="button" aria-label="Hear it" data-krsay="' + w + '">🔊</span></span>'; };
    /* READ (blend): three words written on the scene; he hears each card and puts it on the word it says, so he must sound out each written word */
    /* review 9: more words. Short words he can read with the letters he knows, mixed in as review (no pets: no dog, pup) */
    var BANK = ['cat', 'hat', 'mat', 'sat', 'pat', 'map', 'tap', 'nap', 'pan', 'man', 'can', 'tan', 'pin', 'tin', 'sit', 'pit', 'tip', 'dip', 'dig', 'big', 'wig', 'hot', 'pot', 'top', 'hop', 'got', 'not', 'sun', 'run', 'fun', 'bun', 'cup', 'bug', 'rug', 'hug', 'mug', 'tub', 'bed', 'red', 'hen', 'pen', 'ten', 'net', 'wet', 'jet', 'leg', 'fan', 'van', 'jam', 'fix', 'six', 'mix', 'box', 'web', 'zip', 'yes', 'kid', 'kit'];
    var OLD = BANK.filter(function (w) { return (C.words || []).indexOf(w) < 0 && w.split('').every(function (c) { return KN.indexOf(c) >= 0; }); });
    var read = function (ws0) { var ws = ws0 ? shuffle(ws0).slice(0, 3) : C.words.length >= 3 && OLD.length ? shuffle(C.words).slice(0, 2).concat([pick(OLD)]) : shuffle(C.words).concat(shuffle(OLD)).slice(0, 3); ws = shuffle(ws);   /* ws0: an earlier lesson's words (a warm-up) */
      return on({ kind: 'sort', say: 'Tap a card to hear it. Put it on that word.', bins: ws.map(function (w) { return '<b class="krwd">' + w + '</b>'; }), cards: shuffle(ws.map(function (w, i) { return [ear(w), i]; })),
        why: ws.map(function (w) { return '<b>' + w + '</b>'; }).join(', ') + '.', short: 'Read ' + ws.join(', '), ansText: ws.join(', ') }); };
    /* COUNT the sounds: each word he hears goes on 2 boxes or 3 boxes */
    var TWO = ['at', 'in', 'it', 'an', 'am'];
    var count = function (sm, ws) { var SM = sm || C.small || TWO, n0 = SM[0].length, a = shuffle(SM).slice(0, 2), b = shuffle((ws || C.words).filter(function (w) { return w.length === n0 + 1; })).slice(0, 2), cs = shuffle(a.map(function (w) { return [w, 0]; }).concat(b.map(function (w) { return [w, 1]; })));
      var lab = function (n) { return '<span class="krbin krbx">' + Array(n + 1).join('<i></i>') + '</span>'; };
      return ({ kind: 'sort', say: 'How many sounds? Put each word on ' + n0 + ' or ' + (n0 + 1) + ' boxes.',   /* REV-WSK2: 8 words at most per sentence (the robot's rule); REV-WSK1's 'each word' kept */ bins: [lab(n0), lab(n0 + 1)], cards: cs.map(function (c, i) { return [PIC[c[0]] && BAN.indexOf(c[0]) < 0 ? card(c[0]) : ear(c[0]), c[1]]; }),   /* REV-WSK2: no number on an ear card here (a 2 or 3 reads as the answer to 'how many sounds') */   /* KREAD-FEEL: the picture of the word when there is one */   /* review kread-r1-20 r14: not on the scene, where 2 bins were tiny and cut off at 390 */
        why: n0 + ' sounds: <b>' + a.join(', ') + '</b>. ' + (n0 + 1) + ' sounds: <b>' + b.join(', ') + '</b>.', short: 'Count the sounds', ansText: n0 + ' sounds: ' + a.join(', ') + '. ' + (n0 + 1) + ' sounds: ' + b.join(', ') + '.' }); };

    /* what each kind of rung practices (6 in the short try; the check is 6 more) */
    /* review 7: another act than card-onto-plate: tap every picture that starts like the key word */
    var findStart = function (x) { x = x || L; var yes = shuffle(FIRST[x].concat(x === 'k' && KN.indexOf('c') >= 0 ? FIRST.c : []).filter(function (w) { return w !== KEY[x] && PIC[w] && BAN.indexOf(w) < 0; })).slice(0, 3), no = [];   /* r19: kite and cat start the same, so c pictures count too (review 9) */
      shuffle(others(x)).forEach(function (o) { if (no.length < 3) { var w = shuffle(FIRST[o].filter(function (q) { return q !== KEY[o] && PIC[q]; }))[0]; if (w) no.push(w); } });
      return { kind: 'findall', say: 'Tap every picture that starts like ' + KEY[x] + '.', show: '<div class="krkey"><img src="' + PIC[KEY[x]] + '" alt=""></div>', cards: shuffle(yes.concat(no)).map(card), find: yes.map(card),
        why: '<b>' + yes.join(', ') + '</b> start like ' + KEY[x] + '.', n: KEY[x], short: 'Find the ' + KEY[x] + ' sound', ansText: yes.join(', '), pay: 'You found every one!' }; };
    /* review 8: more acts than card onto place. Tap every word that starts with the letter (words he reads, no pictures) */
    var findWord = function (x) { x = x || L; var yes = shuffle((C.words || []).filter(function (w) { return w[0] === x; })).slice(0, 3); if (yes.length < 2) return hearLetter(x);   /* u: no word starts with it; not a third letterSort (fresh review r21) */
      var no = shuffle(NAMEW.concat(ACTW).filter(function (w) { return w[0] !== x && w.split('').every(function (c) { return KN.indexOf(c) >= 0 || c === L; }); })).slice(0, 6 - yes.length);
      var wd = function (w) { return '<b class="krwd">' + w + '</b>'; };
      return { kind: 'findall', say: 'Tap every word that starts like ' + KEY[x] + '.', show: '<div class="krkey"><span class="krbig">' + x + '</span><img src="' + PIC[KEY[x]] + '" alt=""></div>', cards: shuffle(yes.concat(no)).map(wd), find: yes.map(wd), why: '<b>' + yes.join(', ') + '</b> start like ' + KEY[x] + '.', n: x, short: 'Words like ' + KEY[x],   /* fresh review: the voice said the letter NAME here */ ansText: yes.join(', '), pay: 'You found every one!' }; };
    /* review 8: read three sentences, tap the one that goes with the picture */
    var findSent = function () { var src = (STORY && STORY.length ? STORY.map(function (t) { return [t[0].replace(/\.$/, ''), t[1]]; }) : SENTS.map(function (t) { return [t.join(' '), t[t.length - 1]]; })).filter(function (t) { return PIC[t[1]]; });
      var sh = shuffle(src), right = sh[0], three = [right].concat(sh.filter(function (t) { return t[1] !== right[1] && t[0].toLowerCase().split(' ').indexOf(right[1]) < 0 && right[0].toLowerCase().split(' ').indexOf(t[1]) < 0; }).slice(0, 2)),   /* review 10: no second sentence that fits the picture */ sn = function (t) { return '<b class="krsent" style="font-size:clamp(18px,2.4vw,28px)">' + t[0] + '.</b>'; };
      return { kind: 'findall', say: 'Read. Tap the sentence for this picture.', show: '<div class="krkey"><img src="' + PIC[right[1]] + '" alt=""></div>', cards: shuffle(three).map(sn), find: [sn(right)], why: '<b>' + right[0] + '.</b>', n: right[0], short: 'Read and match', ansText: right[0], pay: 'You read it!' }; };
    var FEW = C.kind === 'letter' && FIRST[L].filter(function (w) { return w !== KEY[L]; }).length < 2;   /* a letter with too few pictures (u, l, y): words he reads instead */
    var RN = parseInt(String(C.id).replace(/\D/g, ''), 10) || 0;
    /* the six acts of a letter lesson: K-R5..K-R20 as before; from K-R21 (fresh review kread-r21-46: r22-r25 and r29 ran the same six acts in the same order)
       eight acts, each lesson starts at a different one, so no two letter lessons in a row run the same order */
    var LPOOL = (function () { var wd3 = C.words && C.words.length >= 3, P = [two, function () { return findStart(); }, letterSort, function () { return wd3 ? build() : two(); }, hearSort, function () { return wd3 ? read() : shapeSort(); }];
      if (RN < 21) return P;
      P = [two, function () { return findStart(); }, letterSort, function () { return hearLetter(); }, hearSort, function () { return wd3 ? build() : shapeSort(); }, function () { return letterMem(); }, function () { return wd3 ? read() : two(); }];
      var o = (RN * 3) % P.length; return P.slice(o).concat(P.slice(0, o)).slice(0, 6); })();
    var MIX = {
      letter: function (k) { var rd = C.words ? read : letterSort, bd = C.words ? build : shapeSort; return (FEW ? [letterSort, rd, shapeSort, bd, function () { return C.words ? findWord() : letterSort(); }, rd] : LPOOL)[k]();   /* review 9: lessons with words also build and read them */ },
      first: function (k) { return [function () { return two('f', 'm'); }, function () { return findStart('s'); }, function () { return three('s', 'm', 'f'); }, function () { return two('h', 'n'); }, function () { return findStart('b'); }, function () { return three('h', 's', 'm'); }][k](); },   /* review 6: more starts than s, m, n; no repeat of the Together sort */
      rhyme: function (k) { return [rhymeSort, rhyme, rhymeSort, rhyme, rhyme, rhymeSort][k](); },
      claps: function (k) { return [claps, clapFind, claps, clapFind, clapFind, claps][k](); },
      order: function (k) { return [order, firstPic, order, firstPic, firstPic, order][k](); },
      names: function (k) { return [abcOrder, nameHear, function () { return abcOrder(4); }, nameHear, function () { return abcOrder(4); }, nameHear][k](); },   /* KREAD-FEEL: four in order as he climbs */
      caps: function (k) { return [capSort, nameHear, smallSort, abcOrder, capSort, smallSort][k](); },   /* KREAD-FEEL: both ways round */
      vowels: function (k) { return [vowSort, vowPair, read, vowSort, build, vowPair][k](); },   /* KREAD-FEEL: hat or hut, read the middle */
      cvc: function (k) { return [readPic, build, read, readPic, build, read][k](); },
      heart: function (k) { return [read, sentPic, build, findSent, read, sentPic][k](); },   /* fresh review r38-r39: the heart words read in sentences with pictures, not word cards only */
      sent: function (k) { return [sentOrder, sentPic, findSent, read, sentOrder, findSent][k](); },
      nameact: function (k) { return [nameAct, nameActPic, sentOrder, nameActPic, readPic, nameAct][k](); },   /* fresh review r42: pictures too, not the same word bins 10 times */
      digraph: function (k) { return [digSort, readPic, digBuild, readPic, digSort, digBuild][k](); },   /* KREAD-FEEL: he builds sh, ch, th words too */
      story: function (k) { return [storyPic, storyOrder, findSent, storySeq, storyOrder, storySeq][k](); },   /* KREAD-FEEL: the story in order, not word cards */
      parts: function (k) { return [function () { return joinW(pick(REALP)); }, readP, partsCount, joinW, readP, joinW][k](); },
      ends: function (k) { return [buildE, readE, sOrIng, edSpell, nowDone, buildE][k](); },
      blend: function (k) { var rp = (C.words || []).filter(function (w) { return PIC[w] && BAN.indexOf(w) < 0; }).length >= 2 ? readPic : read; return [read, build, rp, build, read, rp][k](); },   /* fresh review r32: a picture act when the words have pictures */
      boxes: function (k) { return [count, build, count, read, count, build][k](); },
      review: function (k) { var ks = C.known.filter(ok2); return [read(), build(), hearSort(pick(ks)), read(), letterSort(pick(ks)), build()][k]; }
    };
    var gen = MIX[C.kind];
    var TRY = [{ name: 'Try it', n: 6, gen: function (k) { return gen(k); } }];
    var LEVELS = [{ name: 'Level 1', n: 6, gen: function (k) { return gen(k); } }, { name: 'Level 2', n: 6, gen: function (k) { return gen((k + 2) % 6); } }, { name: 'Level 3', n: 6, gen: function (k) { return hearOnly(gen((k + 4) % 6)); } }];   /* review 6: the full 18-item ladder when no game follows */
    /* Level 3 twist (review 4): picture cards become listen-only cards; he hears the word and places it with no picture to look at */
    var hearOnly = function (it) { if (it.kind !== 'sort' || ['letter', 'first', 'vowels', 'digraph', 'rhyme', 'claps'].indexOf(C.kind) < 0) return it;
      var n = 0; it.cards = it.cards.map(function (c) { var m = /data-krsay="([^"]+)"/.exec(c[0]); if (!m || c[0].indexOf('krau') >= 0) return c; n++; return [ear(m[1]), c[1]]; });
      if (n) it.say = 'No pictures now. Listen. ' + it.say; return it; };
    var checkSet = function () { return [0, 1, 2, 3, 4, 5].map(function (k) { return gen(C.kind === 'letter' || C.kind === 'first' ? (k + 3) % 6 : k); }); };
    var SHORT = function () { if (!SCN) return false; var nh = window.__noHalf; window.__noHalf = false;   /* WSK1-VERIFY 2026-12-22: decide as a student's page does, so the robot play (which sets __noHalf to stay in the lesson) and the reviews of its screens see the short try a student gets, not the 3 levels */
      try { var h = PV.half && PV.half(); return !!(h && h.ready); } finally { window.__noHalf = nh; } };

    /* "Watch me": steps shown one at a time, each said (no letter alone in a spoken line) */
    var watch = function (sc, title, steps) { var k = 0;
      PV.show(sc, STAGE.say(title) + '<div class="krw">' + steps.map(function (s) { return '<div class="krst">' + s.html + '</div>'; }).join('') + '</div>');
      var more = function () { var st = PV.$$('.krst')[k]; if (st) st.classList.add('on'); STAGE.speak(steps[k].line); k++; if (k < steps.length) PV.next('Show me', more); else PV.next(); };
      PV.next('Show me', more); };
    var pc = function (w) { return '<img src="' + PIC[w] + '" alt="">'; };
    var TEACH = C.teach || ({
      letter: [{ title: 'Watch me. Meet a new letter.', steps: [{ html: '<b>' + L + '</b>', line: 'This is a new letter.' }, { html: pc(KEY[L]), line: likeLine(L) },
        ].concat((FIRST[L] || []).filter(function (w) { return w !== KEY[L] && PIC[w]; }).slice(0, 1).map(function (w) { return { html: pc(w), line: w[0].toUpperCase() + w.slice(1) + ' starts the same way.' }; })).concat(L === 'u' ? [{ html: '<div class="krrow">' + pc('sun') + pc('duck') + '</div>', line: 'Sun. Duck. The middle sound is like umbrella.' }] : []).concat(L === 'k' && KN.indexOf('c') >= 0 ? [{ html: '<div class="krrow">' + pc('kite') + '<b class="krsent">k</b>' + pc('cat') + '<b class="krsent">c</b></div>', line: 'Kite. Cat. They start with the same sound. Two letters can make it: k and c.' }] : []) }],   /* review 7: k and c sound the same */
      first: [{ title: 'Watch me. Listen to the start.', steps: [{ html: pc('sun'), line: 'Sun. sss... un. Sun starts with sss.' }, { html: pc('sock'), line: 'Sock. sss... ock. Sock starts with sss too.' }, { html: pc('moon'), line: 'Moon. mmm... oon. Moon starts with mmm. Not the same!' }] }],
      rhyme: [{ title: 'Watch me. Rhymes end the same.', steps: [{ html: pc('cat'), line: 'Cat.' }, { html: pc('hat'), line: 'Hat. Cat, hat: they end the same. They rhyme!' }, { html: pc('sun'), line: 'Sun. Cat, sun: they do not end the same.' }] }],
      claps: [{ title: 'Watch me. Clap each part.', steps: [{ html: pc('cat'), line: 'Cat. One clap.' }, { html: pc('apple'), line: 'Ap, ple. Two claps.' }, { html: pc('banana'), line: 'Ba, na, na. Three claps.' }] }],
      order: [{ title: 'Watch me. We read from left to right.', steps: [{ html: pc('sun'), line: 'I start on the left.' }, { html: pc('cat'), line: 'Then I go this way.' }, { html: pc('hat'), line: 'Then I go on, to the end. Sun, cat, hat.' }] },
        { title: 'Watch me. First and last.', steps: [{ html: '<div class="krrow">' + pc('sun') + pc('cat') + pc('hat') + '</div>', line: 'Sun, cat, hat.' }, { html: pc('sun'), line: 'Sun is on the left. We read it first.' }, { html: pc('hat'), line: 'Hat is on the right. We read it last.' }] }],   /* review kread-r1-20: model first and last (r1) */
      blend: [{ title: 'Watch me. Put the sounds together.', steps: ((C.words || [])[1] || 'sat').split('').map(function (c) { return c === 'x' ? { html: '<b>x</b>' + pc('box'), line: 'The last sound in box.' } : { html: '<b>' + c + '</b>' + (KEY[c] ? pc(KEY[c]) : ''), line: HOLD[c] ? HOLD[c] + '.' : 'The first sound in ' + KEY[c] + '.' }; }).concat([{ html: '<b>' + ((C.words || [])[1] || 'sat') + '</b>' + (PIC[(C.words || [])[1]] ? pc(C.words[1]) : ''), line: 'Now I say them fast: ' + ((C.words || [])[1] || 'sat') + '!' }]) }]
        .concat((C.words || []).indexOf('quit') >= 0 ? [{ title: 'Watch me. Two letters that stay together.', steps: [{ html: '<b>qu</b>' + pc('quilt'), line: 'These two letters stay together. They say the first sound in quilt.' },   /* fresh review r32: qu is taught, not only tested */
          { html: '<b>i</b>' + pc('igloo'), line: 'The first sound in igloo.' }, { html: '<b>t</b>' + pc('tent'), line: 'The first sound in tent.' }, { html: '<b>quit</b>', line: 'Now I say them fast: quit!' }] }] : []),
      boxes: [{ title: 'Watch me. One box for each sound.', steps: ((C.words || [])[0] || 'mat').split('').map(function (c, i, a) { return { html: '<span class="krbin krbx"><i>' + c + '</i></span>', line: (HOLD[c] ? HOLD[c] + '. One sound, one box.' : 'The first sound in ' + KEY[c] + ' goes in one box.') }; }).concat([{ html: '<b>' + ((C.words || [])[0] || 'mat') + '</b>', line: ((C.words || [])[0] || 'mat') + ' has 3 sounds: 3 boxes.' }]) }],
      names: [{ title: 'Watch me. Every letter has a name.', steps: [{ html: '<b>a</b>', line: 'This letter is named A.' }, { html: '<b>b</b>', line: 'Next is b.' }, { html: '<b>c</b>', line: 'Then c. A, b, c. That is ABC order.' }] }],
      caps: [{ title: 'Watch me. Big letters and small letters.', steps: [{ html: '<b>B b</b>', line: 'Big B and small b. The same letter.' }, { html: '<b>M m</b>', line: 'Big M, small m.' }, { html: '<b>Eli</b>', line: 'A name starts with a big letter.' }] }],
      vowels: [{ title: 'Watch me. Listen to the middle.', steps: [{ html: pc('cat'), line: 'Cat. The middle sound is like the start of apple.' }, { html: pc('pot'), line: 'Pot. The middle sound is like the start of octopus.' }, { html: pc('sun'), line: 'Sun. The middle sound is like the start of umbrella.' }] }],   /* fresh review r35: no letter names, no BAN ladybug */
      cvc: [{ title: 'Watch me read a word.', steps: (function (w) { return [{ html: wd(w), line: 'I say each sound.' }].concat(w.split('').map(function (c) { return { html: '<b>' + c + '</b>' + pc(KEY[c]), line: HOLD[c] ? HOLD[c][0].toUpperCase() + HOLD[c].slice(1) + '.' : 'The first sound in ' + KEY[c] + '.' }; }))
        .concat([{ html: wd(w) + pc(w), line: 'Now I say them fast: ' + w + '!' }]).concat((C.words || []).indexOf('the') >= 0 ? [{ html: wd('the') + '<span class="krclap">❤️</span>', line: 'The. I know it by heart: the.' }] : []); })((C.words || []).indexOf('the') >= 0 ? 'fan' : 'sun') }],   /* fresh review r36: each sound said, then the word; r40 another word and a heart word */
      heart: [0, 3].map(function (i) { return { title: i ? 'Watch me. More words we know by heart.' : 'Watch me. Some words we know by heart.', steps: (C.words || []).slice(i, i + 3).map(function (w) { return { html: wd(w) + '<span class="krclap">❤️</span>', line: w + '. I know it by heart: ' + w + '.' }; }) }; }),   /* fresh review r38-r39: all six words shown */
      sent: [{ title: 'Watch me read a sentence.', steps: [{ html: wd('I see cats.'), line: 'I see cats.' }, { html: pc('cats'), line: 'It starts with a big letter. It ends with a dot.' }] }],
      nameact: [{ title: 'Watch me. Things, and things you do.', steps: [{ html: pc('cat') + wd('cat'), line: 'Cat. A cat is a thing.' }, { html: pc('jumping') + wd('jump'), line: 'Jump. Jump is something you do.' }] }],
      digraph: [{ title: 'Watch me. Two letters, one sound.', steps: [{ html: wd('sh') + pc('shell'), line: 'Shell. s and h say shh.' }, { html: wd('ch') + pc('chair'), line: 'Chair. c and h say ch.' }, { html: wd('th') + pc('thumb'), line: 'Thumb. t and h say th.' }] }],
      story: [{ title: 'Watch me. Listen, then read.', steps: (STORY || []).slice(0, 3).map(function (t) { return { html: '<div class="krrow">' + pc(t[1]) + '<b class="krsent">' + t[0] + '</b></div>', line: t[0] }; }) }],   /* review 6: picture beside its sentence, so all three fit at 1366x768 */
      parts: [{ title: 'Watch me. A long word has parts.', steps: [{ html: pc('sunset'), line: 'Sunset.' }, { html: wd('sun'), line: 'Sun.' }, { html: wd('set'), line: 'Set.' }, { html: wd('sunset'), line: 'Sun, set. Sunset!' }] },
        { title: 'Watch me read one.', steps: [{ html: wd('nap'), line: 'Nap.' }, { html: wd('kin'), line: 'Kin.' }, { html: wd('napkin') + pc('napkin'), line: 'Nap, kin. Napkin!' }] }],
      ends: [{ title: 'Watch me. An end changes the word.', steps: [{ html: pc('cat') + wd('cat'), line: 'Cat. One cat.' }, { html: pc('cats') + wd('cats'), line: 'Cats. Add s: more than one.' }] },
        { title: 'Watch me. ing and ed.', steps: [{ html: wd('jump'), line: 'Jump.' }, { html: pc('jumping') + wd('jumping'), line: 'Jumping. Add ing: he is doing it now.' }, { html: wd('jumped'), line: 'Jumped. Add ed: it is done.' }] }],
      review: [{ title: 'Watch me. All our letters.', steps: C.known.filter(function (x) { return KEY[x]; }).slice(0, 4).map(function (x) { return { html: '<b>' + x + '</b>' + pc(KEY[x]), line: KEY[x] + '.' }; }) }]
    })[C.kind];
    var LW = C.kind === 'letter' && !C.teach ? (C.words || []).filter(function (w) { return w.indexOf(L) >= 0; })[0] : null;   /* review kread-r1-20 (r10): show the new letter inside a word */
    if (LW) TEACH = TEACH.concat([{ title: 'Watch me read a word with this letter.',   /* fresh review: the voice said the letter NAME */
       steps: LW.split('').map(function (c) { return { html: '<b>' + c + '</b>' + (KEY[c] ? pc(KEY[c]) : ''), line: HOLD[c] ? HOLD[c] + '.' : 'The first sound in ' + KEY[c] + '.' }; })
      .concat([{ html: wd(LW) + (PIC[LW] ? pc(LW) : ''), line: 'Now fast: ' + LW + '!' }]) }]);
    /* KREAD-FIX 2026-12-22 (audit: 1 teaching screen, aim 2): a second Watch me that shows the very thing he does next */
    if (!C.teach && TEACH.length < 2) { var ok1 = function (w) { return PIC[w] && BAN.indexOf(w) < 0; }, cap = function (w) { return w[0].toUpperCase() + w.slice(1); };
      var other = C.kind === 'letter' ? (C.known || []).filter(function (x) { return x !== L && !same(x, L) && KEY[x] && ok1(KEY[x]) && KEY[x][0] !== (KEY[L] || ' ')[0]; }).slice(-1)[0] : null;
      var yes = C.kind === 'letter' ? (FIRST[L] || []).filter(function (w) { return w !== KEY[L] && ok1(w); })[0] || KEY[L] : null;
      var T2 = ({
        letter: other && yes ? [{ title: 'Watch me sort the pictures.', steps: [{ html: pc(KEY[L]), line: cap(KEY[L]) + '. This is our new sound.' },
          { html: pc(yes), line: cap(yes) + '. It starts like ' + KEY[L] + '.' }, { html: pc(KEY[other]), line: cap(KEY[other]) + '. It does not start like ' + KEY[L] + '.' }] }] : [],
        names: [{ title: 'Watch me find a letter by its name.', steps: [{ html: '<div class="krrow"><b>d</b><b>b</b><b>p</b></div>', line: 'I hear the name. B.' }, { html: '<b>b</b>', line: 'I find the letter named B. Here it is.' }] }],
        caps: [{ title: 'Watch me match big and small.', steps: [{ html: '<b>T</b>', line: 'A big letter.' }, { html: '<b>T t</b>', line: 'I find its small letter. The same letter.' }, { html: '<b>S s</b>', line: 'Big S, small s. They go together.' }] }],
        vowels: [{ title: 'Watch me sort by the middle sound.', steps: [{ html: pc('map'), line: 'Map. The middle sound is like the start of apple. It goes on the apple.' }, { html: pc('fox'), line: 'Fox. The middle sound is like the start of octopus. It goes on the octopus.' }] }],
        cvc: [{ title: 'Watch me read one more.', steps: (function (w) { return w.split('').map(function (c) { return { html: '<b>' + c + '</b>' + (KEY[c] ? pc(KEY[c]) : ''), line: HOLD[c] ? HOLD[c][0].toUpperCase() + HOLD[c].slice(1) + '.' : 'The first sound in ' + KEY[c] + '.' }; }).concat([{ html: wd(w) + (ok1(w) ? pc(w) : ''), line: 'Now I say them fast: ' + w + '!' }]); })((function (l) { return (C.words || []).indexOf('the') >= 0 ? l[l.length - 1] : l[0]; })((C.words || []).filter(function (w) { return /^[a-z]{3}$/.test(w) && w.split('').every(function (c) { return HOLD[c] || KEY[c]; }) && w !== 'the' && w !== 'fan' && w !== 'sun' && w !== 'see' && w !== 'and'; })) || 'map') }],   /* r36 cat, r40 fox: not the same screen twice */
        boxes: [{ title: 'Watch me count the sounds.', steps: (function (w) { return w.split('').map(function (c) { return { html: '<span class="krbin krbx"><i>' + c + '</i></span>', line: HOLD[c] ? HOLD[c] + '. One sound, one box.' : 'The first sound in ' + KEY[c] + '. One box.' }; }).concat([{ html: wd(w), line: cap(w) + ' has ' + ['', 'one', 'two', 'three', 'four', 'five'][w.length] + ' sounds: ' + ['', 'one', 'two', 'three', 'four', 'five'][w.length] + ' boxes.' }]); })(((C.words || [])[1] || 'sun')) }],
        sent: [{ title: 'Watch me find the picture.', steps: [{ html: wd('The cat sat.'), line: 'I read it: The cat sat.' }, { html: pc('cat'), line: 'It is about a cat. I put the picture of the cat on the sentence.' }] }],
        nameact: [{ title: 'Watch me sort the words.', steps: [{ html: pc('hat') + wd('hat'), line: 'Hat. I can touch it. It is a thing.' }, { html: pc('reading') + wd('read'), line: 'Read. I can do it. It is something you do.' }] }],
        digraph: [{ title: 'Watch me hear the start.', steps: [{ html: pc('shoe'), line: 'Shoe. It starts like shell.' }, { html: pc('cheese'), line: 'Cheese. It starts like chair.' }] }],
        story: (STORY || []).length > 3 ? [{ title: 'Watch me match a sentence and a picture.', steps: (STORY || []).slice(3, 4).map(function (t) { return { html: '<b class="krsent">' + t[0] + '</b>', line: 'I read it: ' + t[0] }; }).concat((STORY || []).slice(3, 4).filter(function (t) { return ok1(t[1]); }).map(function (t) { return { html: pc(t[1]), line: 'This picture shows it.' }; })) }] : []
      })[C.kind] || []; TEACH = TEACH.concat(T2); }
    var WE = C.we || ({ letter: FEW ? [function () { return letterSort(); }, function () { return C.words ? read() : shapeSort(); }, function () { return C.words ? findWord() : shapeSort(); }] : [function () { return two(); }, function () { return hearSort(); }],   /* fresh review r21: each Watch me its own Together */ first: [function () { return two('s', 'm'); }, function () { return three('s', 'm', 'n'); }],
      rhyme: [rhymeSort, rhyme], claps: [claps, clapFind], order: [order, firstPic], blend: [read, build], boxes: [count, build], review: [read, build], parts: [joinW, readP], ends: [buildE, readE], names: [abcOrder, nameHear], caps: [capSort, capSort], vowels: [vowSort, vowSort], cvc: [readPic, build], heart: [read, sentPic, build], sent: [sentOrder, sentPic], nameact: [nameAct, nameActPic], digraph: [digSort, readPic], story: [storyPic, storyOrder] })[C.kind];
    var HINT = { names: 'Sing the ABC song.', caps: 'Look at the shape. Say its name.', vowels: 'Say it slowly. Listen to the middle.', cvc: 'Say each sound. Then say it fast.', heart: 'You know this word by heart.', sent: 'Read it from left to right.', nameact: 'Can you touch it? Or do it?', digraph: 'Two letters, one sound.', story: 'Read each sentence slowly.', parts: 'Say it slowly. Clap the two parts.', ends: 'Look at the end of the word.', letter: 'Say each one. Listen to the start.', first: 'Say it slowly. Listen to the start.', rhyme: 'Say them. Do they end the same?', claps: 'Clap it with your hands.', order: 'The first one goes on the left.', blend: 'Say each sound. Then say it fast.', boxes: 'One letter for each sound.', review: 'Say it slowly.' }[C.kind];

    var S = [], stars = 1;
    S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) { PV.show(sc, STAGE.say(C.today) + (C.todayPic ? big(C.todayPic[0], BAN.indexOf(C.todayPic[1]) < 0 ? C.todayPic[1] : null) : '')); PV.next('Let\'s start'); } });
    if (C.warm) S.push({ id: 'review', sec: 'warm', label: 'Warm-up', run: function (sc) { var it = C.warm(); it.say = 'Warm-up! ' + it.say; PV.ask(sc, it, 'learn', PV.go); } });
    TEACH.forEach(function (t, i) { S.push({ id: 'teach' + (i + 1), sec: 'learn', label: 'Watch me', run: function (sc) { watch(sc, t.title, t.steps); } });
      S.push({ id: 'we' + (i + 1), sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = [HINT, false]; PV.ask(sc, WE[i % WE.length](), 'learn', PV.go); } }); });   /* fresh review r21: each Watch me gets its own Together (two same screens in a row stop the robot) */
    S.push({ id: 'we9', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = [HINT, true]; PV.ask(sc, WE[TEACH.length % WE.length](), 'learn', PV.go); } });
    S.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) { PV.ladder(sc, SHORT() ? TRY : LEVELS, PV.go); } });
    S.push({ id: 'check', sec: 'check', label: 'Show me', run: function (sc) {
      PV.show(sc, STAGE.say('Your turn. <em>6 questions</em>.')); PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); }); } });
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      PV.show(sc, STAGE.say(C.done.say) + (W && PV.L && PV.L.scene ? '<div class="krdone">' + PV.sceneHtml() + '</div>' + STAGE.finish(stars) : '<div class="donepic"><img src="' + PIC.sun + '" alt=""><div>' + STAGE.finish(stars) + '</div></div>')   /* KREAD-FEEL: Done shows the scene he grew, full size */ + '<div class="home"><b>At home:</b> ' + C.done.home + '</div>');
      window.__pv.done = true; } });
    /* TEACH IT AGAIN, ANOTHER WAY (F3): three pictures big, said slowly, then he does one more */
    var reteach = function (sc, back) { var k = 0, ws = ['vowels', 'cvc', 'heart', 'sent', 'nameact', 'story', 'names', 'caps'].indexOf(C.kind) >= 0 ? ['cat', 'sun', 'pot'] : C.kind === 'digraph' ? ['shoe', 'chair', 'thumb'] : C.kind === 'parts' ? ['sunset', 'catfish', 'napkin'] : C.kind === 'ends' ? ['cat', 'cats', 'jumping'] : C.kind === 'letter' ? FIRST[L].slice(0, 3) : C.kind === 'rhyme' ? ['cat', 'hat', 'moon', 'spoon'] : C.kind === 'claps' ? ['sun', 'apple', 'banana'] : C.kind === 'order' ? ['sun', 'cat', 'hat'] : ['sun', 'sock', 'soup'];
      var one = function () { if (k >= ws.length) { PV.next('Now you', function () { PV.nextHint = [HINT, true]; PV.ask(sc, WE[0](), 'learn', back); }); return; }
        var w = ws[k++]; PV.show(sc, STAGE.say('Look and listen.') + '<div class="krkey">' + (C.kind === 'letter' ? '<span class="krbig">' + L + '</span>' : '') + '<img src="' + PIC[w] + '" alt=""></div>');
        setTimeout(function () { STAGE.speak(C.kind === 'claps' ? w + '. Clap it slowly.' : C.kind === 'letter' && HOLD[L] ? w + '. ' + HOLD[L] + '... ' + w + '.' : w + '. Say it slowly. ' + w + '.'); }, 300);
        PV.next('Next', one); };
      PV.show(sc, STAGE.say('Let\'s <em>look at it again</em>.')); PV.next('Show me', one); };
    /* warm-ups of r33-r44 (WSK-GAME 2026-12-22): each reviews the lesson before; count(sm, ws) counts the sounds of an earlier lesson's words */
    window.__KR = { read: read, readPic: readPic, count: count, nameHear: nameHear, capSort: capSort, sentOrder: sentOrder, nameAct: nameAct, digSort: digSort, hearPic: hearPic, rhymeSort: rhymeSort, hearSort: hearSort, letterSort: letterSort, three: three, start: start, two: two, letter: letter, rhyme: rhyme, claps: claps, joinW: joinW, order: order, build: build, gen: gen, checkSet: checkSet, FIRST: FIRST, PIC: PIC, RIME: RIME, CLAP: CLAP, cfg: C };
    window.addEventListener('DOMContentLoaded', function () { PV.run({ id: C.id, skill: C.skill, builds: C.builds, game: C.game, hear: true, grower: { label: 'Stars', slots: 24 }, screens: S, scene: SCN || undefined, reteach: reteach, photos: W ? [[W.pic, W.alt]] : [] }); });
  };
})();
