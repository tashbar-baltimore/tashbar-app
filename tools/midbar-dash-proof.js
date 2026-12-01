/* Writes the rebbe's two sheets for Midbar Dash straight from the game's content file (web/games/midbar-dash/data.js), so they always match it:
     docs/games/midbar-dash-proof.md       every item: its sound, its hook, its look-alikes and the choices that may sit beside it (PART 8)
     docs/games/midbar-dash-recordings.md  the recording script: number, clip file name, Hebrew with nekudos, how it should sound (PART 5)
   Run: node tools/midbar-dash-proof.js   (tests/lib/midbardash.js fails if a sheet is out of date) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), GAME = path.join(ROOT, 'web', 'games', 'midbar-dash');
function load() { [path.join(GAME, 'data.js'), path.join(GAME, 'learn.js')].forEach(f => { delete require.cache[require.resolve(f)]; }); const D = require(path.join(GAME, 'data.js')); global.MD_DATA = D; return { D, LE: require(path.join(GAME, 'learn.js')) }; }
const he = s => '⁨' + s + '⁩';   /* keep Hebrew in its own direction inside a table cell */
function proof() { const { D, LE } = load(), out = [];
  out.push('# Midbar Dash: the rebbe\'s proof sheet', '', '_Made by `node tools/midbar-dash-proof.js` from `web/games/midbar-dash/data.js`. Do not edit by hand: fix the data file, then run the tool._', '',
    '**REBBE: review after live.** Please check, in one sitting: every sound (Litvish havara), every hook, and that no two choices in a listening gate sound the same. Mark any pair that should never sit together; it goes into `TWINS_REBBE` in the data file.', '',
    'How a gate picks its choices: a listening gate never shows two items with the same sound (the "Sound" column; items that share a sound are sound-twins) or a pair named below. A look-alike gate shows the letter beside its look-alikes. Early gates use clearly different choices; later gates use close ones.', '',
    '## Sound-twins (never together in a listening gate)', '', 'Named by the HoS: ' + D.twinsNamed.map(p => he(D.items[p[0]].he) + ' / ' + he(D.items[p[1]].he)).join(' · ') + '.', '',
    'Kept apart to be safe until the rebbe decides: ' + D.twinsCaution.map(p => D.items[p[0]].name + ' / ' + D.items[p[1]].name).join(' · ') + ' (a Sheva at the start sounds close to Segol).', '', 'Also: every pair of items in the tables below with the same sound. Marked by the rebbe: ' + (D.twinsRebbe.length ? D.twinsRebbe.map(p => p.join('/')).join(', ') : 'none yet') + '.', '',
    '## Look-alikes and the line he hears after a miss', '', '| Look-alikes | Line (12 words or fewer) |', '|---|---|');
  D.looks.forEach(g => out.push('| ' + g.ids.map(i => he(D.items[i].he)).join(' ') + ' | ' + g.tell + ' |'));
  D.worlds.forEach(w => { out.push('', '## ' + w.name + ' (' + w.id + ')', '');
    w.levels.filter(l => !l.review).forEach(lv => { out.push('### ' + lv.id + ' · ' + lv.title + ' (`' + lv.step + '`)', '', '| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |', '|---|---|---|---|---|---|---|');
      lv.items.forEach(id => { const it = D.items[id], P = LE.fresh(), close = new Set();
        if (it.kind === 'phrase') { out.push('| ' + he(it.he) + ' | (phrase) | means: **' + it.mean + '** | ' + it.hook + ' |  |  | ' + it.checked + ' |'); return; }
        if (it.kind === 'order') { out.push('| ' + it.tiles.map(he).join(' → ') + ' | (in order) | ' + it.say + ' | ' + it.hook + ' |  |  | ' + it.checked + ' |'); return; }
        if (it.kind === 'rule') { out.push('| ' + he(it.he) + ' | (rule) | lesson\'s answer: **' + it.bins[it.bin] + '** | ' + it.hook + ' |  | ' + it.bins.filter((b, i) => i !== it.bin).join(' · ') + ' | ' + it.checked + ' |'); return; }
        for (let s = 0; s < 40; s++) { const g = LE.gate(P, lv.id, id, 3, { R: LE.rng(s + 1), kind: 'hear' }); g.choices.forEach(c => { if (!c.right) close.add(c.id); }); }
        const snd = it.kind === 'letter' ? (it.cs || 'quiet') : it.kind === 'nek' ? (it.vow === '’' ? 'quick sound' : it.vow) : it.sound;
        out.push('| ' + he(it.he) + ' | ' + it.name + ' | ' + snd + ' | ' + it.hook + ' | ' + LE.looksOf(id).map(x => he(D.items[x].he)).join(' ') + ' | ' + [...close].map(x => he(D.items[x].he)).join(' ') + ' | ' + it.checked + ' |'); });
      out.push(''); }); });
  out.push('## Not in Worlds 1 and 2', '', 'No beat splits and no word meanings yet: those come with World 3 (Blending Bridge) and later, only from the rebbe-checked data in `src/K1LettersUI.html` and `src/Chumash.js`.', '',
    '## Open questions for the rebbe', '', '- **Cholam:** the HoS decided "oh" (2026-11-30), the same as the lessons in `src/KriyahMore.html`.',
    '- **Ayin and Tzadi:** the line "Tzadi sits on a flat floor. Ayin’s floor slants down." is new wording. Please confirm or give a better one.', '');
  return out.join('\n'); }
function recordings() { const { D } = load(), out = [], VS = { aw: 'aw (as in "saw")', ah: 'ah (as in "father")', ay: 'ay (as in "day")', eh: 'eh (as in "bed")', ee: 'ee (as in "see")', oh: 'oh (as in "Torah")', oo: 'oo (as in "moon")', uh: 'a very quick sound' };
  let n = 0; const used = new Set(D.clipsFor('W1').concat(D.clipsFor('W2'))); const row = (file, h, how) => { n++; const st = used.has(file.replace(/\.mp3$/, '')) ? 'Worlds 1–2' : 'later worlds'; out.push('| ' + n + ' | `' + file + '` | ' + he(h) + ' | ' + how + ' | ' + st + ' |'); };
  out.push('# Midbar Dash: the recording script (Worlds 1 and 2)', '', '_Made by `node tools/midbar-dash-proof.js` from `web/games/midbar-dash/data.js`._', '',
    'Rabbi Khaver records every Hebrew sound in the game: no computer voice ever says one (our havara is Litvish). The list was sent to him by email on 2026-11-30 in 4 parts; on 2026-12-01 he got step-by-step recording instructions and all 6 parts as a printable PDF, numbered 1 to N inside each part (the email is the one he answers; this page is the same list, kept with the game).', '',
    '**How:** one recording per part, on a phone, about 2 seconds of quiet between items. The builder runs `node tools/midbar-dash-clips.js` (it cuts each recording at the quiet gaps, checks the count matches the part, trims and evens out each clip), listens to every clip, saves each as a small mono MP3 in `art/sounds/` (the file name below) with a catalog row, and asks again for any clip that is unclear. A world turns on for boys (`CLIPS_READY` in the data file and `TL_DASH_CLIPS` in `src/MidbarDash.html`) only when every clip it needs is in.', '',
    '**If the emailed list differs from this page** (for example a different 13th nekuda name), the emailed list decides the order of the clips in each recording; map them to these file names by what is said.', '');
  const L = D.order.map(i => D.items[i]).filter(i => i.kind === 'letter'), N = D.order.map(i => D.items[i]).filter(i => i.kind === 'nek');
  out.push('## Part 1 · the letter names (' + L.length + ')', '', '| # | File | Letter | Say | Used in |', '|---|---|---|---|---|'); L.forEach(it => row(it.clip + '.mp3', it.he, it.name));
  out.push('', '## Part 2 · the nekuda names and the vowel sounds', '', '| # | File | Nekuda | Say | Used in |', '|---|---|---|---|---|'); N.forEach(it => row(it.clip + '.mp3', it.he, it.name)); row('md-nek-dagesh.mp3', 'בּ', 'Dagesh');
  ['aw', 'ah', 'ay', 'eh', 'ee', 'oh', 'oo'].forEach(v => { const nk = N.filter(x => x.vg === v && ['n.chpatach', 'n.chsegol', 'n.chkometz'].indexOf(x.id) < 0)[0]; row('md-vow-' + v + '.mp3', 'א' + (nk.id === 'n.shuruk' ? 'וּ' : nk.mark), 'the sound alone: ' + VS[v]); });
  const CS = [['b', 'בּ'], ['v', 'ב'], ['g', 'ג'], ['d', 'ד'], ['h', 'ה'], ['z', 'ז'], ['ch', 'ח'], ['t', 'ט'], ['y', 'י'], ['k', 'כּ'], ['l', 'ל'], ['m', 'מ'], ['n', 'נ'], ['s', 'ס'], ['p', 'פּ'], ['f', 'פ'], ['tz', 'צ'], ['r', 'ר'], ['sh', 'שׁ']];
  const V8 = [['aw', 'ָ', 'Kometz'], ['ah', 'ַ', 'Patach'], ['ay', 'ֵ', 'Tzeirei'], ['eh', 'ֶ', 'Segol']], V9 = [['ee', 'ִ', 'Chirik'], ['oh', 'ֹ', 'Cholam'], ['oo', 'ֻ', 'Kubutz'], ['uh', 'ְ', 'Sheva']];
  const part = (title, VV) => { out.push('', '## ' + title + ' (' + CS.length * VV.length + ')', '', '| # | File | Say this | How it should sound | Used in |', '|---|---|---|---|---|');
    VV.forEach(v => CS.forEach(c => { const h = c[1].replace(/(ׁ)?$/, m => v[1] + m).replace(/(ש)(ׁ)/, '$1$2'); row('md-syl-' + c[0] + '-' + v[0] + '.mp3', c[1] + v[1], v[0] === 'uh' ? c[0] + ' with a quick sound (Sheva at the start)' + (c[0] === 'h' || c[0] === 'ch' ? '; a Hei or Ches never starts a word this way: say it the same, for later worlds' : '') : c[0] + v[0] + ' (' + v[2] + ')'); })); };
  part('Part 3 · every sound with Kometz, Patach, Tzeirei, Segol', V8); part('Part 4 · every sound with Chirik, Cholam, Kubutz, Sheva', V9);
  const wOf = id => (D.worlds.find(w => w.levels.some(l => l.items.indexOf(id) >= 0)) || {}).id, WN = { W3: 'Part 5 · World 3 (Blending Bridge)', W4: 'Part 6 · World 4 (Tricky Dunes)' };
  ['W3', 'W4'].forEach(wid => { const WDS = D.order.map(i => D.items[i]).filter(i => i.kind === 'word' && wOf(i.id) === wid); if (!WDS.length) return;
    out.push('', '## ' + WN[wid] + ': the words (' + WDS.length + ')', '', 'Say each whole word clearly, the way its lesson says it.', '', '| # | File | Say this word | How it should sound | Used in |', '|---|---|---|---|---|');
    WDS.forEach(it => { n++; out.push('| ' + n + ' | `' + it.clip + '.mp3` | ' + he(it.he) + ' | ' + it.sound + ' | World ' + wid.slice(1) + ' |'); }); });
  out.push('', 'Total: ' + n + ' clips.', '', '## Later parts (sent the same way when their world is built)', '', '- Part 6: the tefillah phrases (World 5)', '- Part 7: the Chumash words (World 6)', '');
  return out.join('\n'); }
function write() { const a = path.join(ROOT, 'docs', 'games', 'midbar-dash-proof.md'), b = path.join(ROOT, 'docs', 'games', 'midbar-dash-recordings.md'); fs.writeFileSync(a, proof()); fs.writeFileSync(b, recordings()); return [a, b]; }
module.exports = { proof, recordings, write };
if (require.main === module) console.log('wrote ' + write().map(f => path.relative(ROOT, f)).join(', '));
