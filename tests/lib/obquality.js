/* QUALITY GATE for One Bite lessons (HoS 2026-11-22: "We need to have safeguards. We need to have guardrails ... make sure this doesn't
   keep on happening"). It checks every hand-written lesson that has hands-on activities (ONE_BITE[id].do / .your) against the parts of the
   HoS quality standard a script can check. It FAILS THE BUILD (so nothing goes live) when:
     - a lesson that is not on the list in tests/quality-baseline.json breaks any rule (every NEW lesson must pass every rule), or
     - a lesson on the list breaks a rule it did not break before (no lesson may get worse), or
     - the list grows past FROZEN (nobody may add lessons to the list to get past the gate).
   When a listed lesson is fixed, its entry should be removed (QUALITY_UPDATE=1 node tests/run.js rewrites the list from this run, and can only
   shrink it). The rules (codes in the list):
     count    "Do it with me" has exactly 2 activities and "Your turn" exactly 5
     kinds    at least 3 different activity kinds
     repeat   never the same kind twice in a row (the order the player really plays)
     mistake  one activity is built on the boy's likely mistake (sort right/mistake, find the mistake, look-alike pairs ...; mark it mis:true), in do 1-2 or your 1-3,
              because "Your turn" ends after 3 right in a row and a strong boy never sees your 4-5
     typing   no tiles that only type the digits of an answer (tiles are for order that matters: steps, sounds, story events, sentence parts)
     say      every activity has a spoken line of 12 words or fewer and a "How to do it" line
     song     Little Learners (K1) and Builders (B23): a chant or movement in Watch Me
     why      Explorers (E45): "tap the reason" on 2 or more activities
     teach    Masters (M68): a teach-it-back / chavrusa step in Watch Me
     bite     the word "bite" where a boy sees it (HoS: boys never see that word)
   NEW LESSONS (HoS 2026-11-27, docs/lesson-redesign/DESIGN.md: "fewer, deeper activities instead of the fixed 2 + 5", the six steps change,
   text that pops, hooks that are never the same three things). A lesson with hook + learn + play is checked by these rules instead of count:
     hook       a kind from OB.HOOKS, a question, 2-4 guesses (or none), a pay-off line, every sentence 12 words or fewer
     learn      2-5 cards; at least half hands-on (act or who); exactly one "Who's right?" card; every card has a *key word*;
                every sentence 10 words or fewer; every act is a well-formed kit activity with a say and a how
     count      "Try it" has 3 to 5 activities
     hookrepeat the same hook kind as the lesson before it in its set (same subject and level, in lesson order)
     hookmix    one hook kind is more than a third of a set's hooks (sets of 4 or more)
   and kinds, repeat, mistake (in Try it 1-3), typing, say, song (a chant or move card), why, teach (a learn card) and bite as above.
   ROUND 2 (HoS 2026-11-29: "no repetition, no routine, not so much judging; boys learning and producing; constant variety; every screen should
   look different"; docs/lesson-redesign/DESIGN.md, "Round 2"). A new-shape lesson that names its lesson style (style: one of R2_STYLES) is a
   Round 2 lesson. It is checked by the rules above EXCEPT that "Who's right?" becomes optional (at most one) and the mistake activity is no
   longer required, and ALSO by:
     style      a lesson style from R2_STYLES
     judge      judging screens (a "Who's right?" card plus mistake activities, mis:true) at most 1
     kinds2     no activity kind twice in Try it
     sortmatch  sort and match together at most 1 screen (learn and Try it)
     make       at least 2 screens where he makes something (R2_MAKE kinds, learn or Try it)
     visual     at least one learn card with a picture model (m) or a model he works with (R2_VISUAL kinds)
   and, across its set (Round 2 lessons of the same subject and level, in lesson order):
     stylerepeat  the same style as the lesson before;  stylemix  a set of 4+ uses fewer than 4 styles
     firstrepeat  Try it starts with the same kind as the lesson before;  orderrepeat  the same Try it order as an earlier lesson
     whorepeat    "Who's right?" two lessons in a row, or in more than half the set;  mismix  mistake activities in more than half the set
     phrase       "Mistake Detective" in more than one lesson of the set, or a Try it line starting "Challenge" two lessons in a row
   ROUND 2, STRICTER (HoS 2026-11-29, master prompt version 4: "are we falling back again ... everything has a song ... the same hopping ...
   is the text right for his age?"). Round 2 lessons are ALSO checked by:
     realmake     at least 2 screens of REAL making (R2_REAL: he builds, places, draws, labels, cuts, shades or writes); hop, tiles, order and
                  count still pass "make" but do not count here
     capped       a capped kind more than once in a lesson (learn and Try it): hop (the number-line frog), order (the order strip), tiles
     gimmick      a wrapper word (code, secret, mission, detective, expert) more than twice in what a boy reads (not in COMP lessons)
     words        K-3 (bands K1, B23): Greek or Latin word-parts taught as words (tri, quad, penta, hexa, octa, gon, ...) or school words
                  (identify, determine, categorize, classify, analyze, evaluate, interpret, demonstrate)
   and, across its set:
     hoprepeat    a number-line hop in two lessons in a row;  ordermix  order strips in more than a third of a set of 3+
     guessrepeat  a hook with guess buttons two lessons in a row;  chantrepeat  a chant card two lessons in a row (a move card is fine)
   VERSION 4.3 (HoS 2026-11-30: "why are we repeating things if that was clearly in the prompt? ... fix the check"). Round 2 lessons are ALSO checked by:
     writemake    outside writing and language units (WRIT., LANG.), "write" does not count as real making: 2 other real making screens are needed
   and, across its set:
     realpic      the opening (hook) shows a real picture from the art library (an m with a file, or a TL_PIC_MAP entry for the lesson), or
                  the lesson is named in a docs/art-orders/*.md order file (the picture is ordered); an emoji alone is not a picture
     wordy        a text block a boy reads (the hook, a learn card, a Try it reading panel) longer than his grade allows: K-1 12 words,
                  Grades 2-3 20, 4-5 30, 6-8 40 (HoS 2026-11-30: "exceedingly simple for kids to understand and beautiful to look at")
     short        a sentence in those blocks longer than K-1 6 words, Grades 2-3 8 words (4-8 keep the 10-word limit)
     wrongmix     a "What's wrong?" hook in more than one lesson of the set
     orgmix       the reading organizer (organizer kind) in more than half of a set of 2+
     writelast    "write" as the last Try it in more than a quarter of the set (one lesson of any set may)
     songrepeat   a song or move card two lessons in a row (Round 2 lessons no longer NEED one: song applies to Round 1 lessons only;
                  a move card goes only where the move acts out the skill, master prompt A8)
   VERSION 4.4 (HoS 2026-11-30: "very educational, very cutting edge, very rich, very deep, very stimulating. No repetition, no click,
   click, click"). Round 2 lessons are ALSO checked by:
     bigmoment    at least one Try it is a BIG kind (R2_BIG): a real model, picture or tool he works with (blocks, map, timeline, label,
                  graph, fbar, barmodel, scene3d, area, coins, clock, balance, numberline, ruler, polygon, partition, lines, voice, edit, ...)
     slotcap      at most 2 "put a card in a slot" screens (R2_SLOT: organizer, storymap, sort, match, tiles, order, cloze, evidence,
                  findall, parts) in the whole lesson (learn and Try it)
     panel        every Try it reading panel holds real content: a story or question of 8+ words, or a picture model (m)
     picmax       (HoS 2026-12-03: "What are we accomplishing? ... Are we falling into repetitive patterns again?") at most ONE label activity
                  in the whole lesson (learn and Try it); master prompt 5.3, section 4: a picture task must make him think
     realpic      (tightened) the real picture must be on the OPENING: the hook's m with a file, or TL_PIC_MAP 'ID|*', or an order in docs/art-orders/*.md
   VERSION 4.7 (HoS 2026-12-01: "the old repetition, fall into the same easy habit ... must be fixed"). Round 2 lessons are ALSO checked by:
     shortedit    an edit with 1-2 fixes is not a big moment: a lesson whose only big Try it is such a short edit fails
     flow         (KIT-WISHLIST 31) a lesson's flow (the order of its steps, master prompt A4c) is a recipe name or a list of steps that starts
                  with hook, ends with check, and plays every learn card and every Try it once, each in order (OB.flowErr in src/OneBite.html)
     flowmix      the old order (no flow, or flow 'classic') in more than 1 lesson in 4 of a unit (one lesson of any unit may)
     flowrepeat   the same flow shape as the lesson before it in its unit (runs folded: L L L = L, so other card counts do not make it new) (HoS 2026-12-01: "most styles should break that order")
     overused     the whole program, not one unit (the HoS: guess openings and "Who's right?" spread between builders): a lesson may not use
                  an activity kind that is already in more than a third of all Round 2 lessons (write is free in WRIT. and LANG. units,
                  where writing is the skill), a guess-button opening while more than a third of all openings have buttons, or a
                  "Who's right?" card while more than a quarter of all lessons have one. The shares are counted every run, so a kind comes
                  back once it is used less. Lessons already live are excused (they are counted, never blamed): a lesson whose kinds, opening
                  buttons and Who's right? are the same as on main is never blamed for it, even when main's shares moved while the test ran.
   These rules began on 2026-11-30. Round 2 lessons already live then that broke them are listed once in tests/quality-v43-before.json:
   a lesson there is excused only from the rules listed for it; that list may only shrink (fix a lesson, take it off). Never add to it.
   Lessons keep going live while a test runs, so the gate ALSO loads main (liveV43; on GitHub, the main this pull request was merged onto when
   its test began, so the two sides differ only by this pull request) and excuses a lesson from a 4.3
   rule it already breaks there: a pull request is blamed only for what it adds or changes. The list is the fallback when main cannot be read.
   SCREEN LAYOUT (HoS 2026-11-29: "every time I look at a page, I'm not going to wonder, what do they want from me here?"; DESIGN.md,
   "Screen layout"). Round 2 lessons are ALSO checked by:
     nowline      every activity's say (the orange NOW strip on the work) starts with an action word (NOW_VERB) and is not a question
   MASTER PROMPT 5 (HoS 2026-12-01: "very clear skill building, one on top of the next. What skill is being worked on right now? How
   does this lesson help a kid learn the skill? Not this busy work"; "let's do this"). The rules that forced variety for its own sake are
   retired (hookrepeat, hookmix, stylerepeat, stylemix, firstrepeat, orderrepeat, guessrepeat, flowmix, flowrepeat, overused): they forbade
   the proven teaching order in most lessons. From V5_FROM, a new or changed Round 2 lesson is ALSO checked by:
     skill        its today line (the opening's title and the DONE line) is the skill as he says it: it starts with "I can"
     bridge       bridge names the lesson it builds on (another lesson that exists); a boy who misses the review can be sent there
     review       one Try it is the review of that earlier skill (review:true); in the proven order it is Try it 1
     picmin       at least 3 real pictures in the lesson (pictures from the art library on the opening, learn cards or Try its, or TL_PIC_MAP
                  entries), HoS 2026-12-01: "pictures keep kids immersed"
     explicit     Grades K-5 (bands K1, B23, E45): the proven order, flow 'explicit' or the same shape (hook, review Try it, every learn
                  card, then the other Try its, then check): review, I do, we do, you do, check
   and, across its unit:
     explicitmix  Grades 6-8 (band M68) may open with a puzzle he tries first (any other flow) in at most half the lessons of a unit
                  (HoS 2026-12-01: "keep it a little bit fun, different, spontaneous for 6 to 8")
   Lessons live on main are excused from these (they are upgraded over time); only new or changed lessons are held to them.
   It cannot judge everything (is it really a game? is it warm? does it build from easy to hard?): that still needs a person or an independent
   reviewer looking at the pictures (CLAUDE.md, "Quality guardrails"). */
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '..', 'quality-baseline.json');
/* master prompt 5: its new rules start here, so batches already under way when the HoS said yes can finish first */
const V5_FROM = Date.parse('2026-12-02T12:00:00Z');

/* version 4.3: the rules of SCAN, run on what is live right now (origin/main), so a lesson that went live before this test is never blamed
   for a version 4.3 rule; only new or changed lessons are. Needs git and network (both there on GitHub); returns null if main cannot be read. */
async function liveV43(scan, v5) {
  if (process.env.QUALITY_NO_MAIN) return null;
  const cp = require('child_process'), os = require('os'), R = path.join(__dirname, '..', '..'), wt = path.join(os.tmpdir(), 'tl-live-main-' + process.pid);
  let br = null;
  try {
    const shallow = String(cp.execSync('git rev-parse --is-shallow-repository', { cwd: R })).trim() === 'true';   /* never make a full clone shallow */
    /* on GitHub a pull request is tested as a merge commit whose first parent is main as it was when the test began: compare with THAT main,
       not with main a half hour later (lessons that went live meanwhile were blamed for rules this pull request never touched) */
    let base = 'main';
    try { const ps = [...String(cp.execSync('git cat-file -p HEAD', { cwd: R })).matchAll(/^parent ([0-9a-f]{40})$/mg)].map(m => m[1]); if (process.env.GITHUB_ACTIONS && ps.length === 2) base = ps[0]; } catch (e) {}
    try { cp.execSync('git fetch -q ' + (shallow ? '--depth=1 ' : '') + 'origin ' + base, { cwd: R, stdio: 'ignore', timeout: 120000 }); }
    catch (e) { cp.execSync('git fetch -q ' + (shallow ? '--depth=1 ' : '') + 'origin main', { cwd: R, stdio: 'ignore', timeout: 120000 }); }
    cp.execSync('git worktree add -q --detach ' + JSON.stringify(wt) + ' FETCH_HEAD', { cwd: R, stdio: 'ignore' });
    try { fs.symlinkSync(path.join(R, 'node_modules'), path.join(wt, 'node_modules')); } catch (e) {}
    const { chromium } = require('playwright'), B = require(path.join(wt, 'tests/lib/build.js')), FAKE = require(path.join(wt, 'tools/audit/fake.js'));
    const K = B.kid(); br = await chromium.launch(); const ctx = await br.newContext({ viewport: { width: 1366, height: 768 } });
    await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts }); const p = await ctx.newPage();
    await p.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
    await p.goto('http://app.test/');
    await p.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 });
    await p.waitForTimeout(8000);
    const res = (await p.evaluate(scan, v5)).res; res.__sig = await p.evaluate(() => { const o = {}; Object.keys(window.ONE_BITE || {}).forEach(id => { try { const b = ONE_BITE[id], ty = x => x && x.type; o[id] = JSON.stringify([[...new Set((b.learn || []).filter(c => c && c.act).map(c => c.act.type).concat((b.play || []).map(ty)).filter(Boolean))].sort(), !!(b.hook && Array.isArray(b.hook.o) && b.hook.o.length), (b.learn || []).some(c => c && c.who)]); } catch (e) {} }); return o; });   /* what 'overused' counts for each lesson on main (its kinds, a guess-button opening, a Who's right? card), so a lesson that adds none is never blamed */
    return res;
  } catch (e) { return null; }
  finally { try { if (br) await br.close(); } catch (e) {} try { cp.execSync('git worktree remove --force ' + JSON.stringify(wt), { cwd: R, stdio: 'ignore' }); } catch (e) {} }
}

module.exports = async function (pg) {
  const out = { fails: [], oks: [], counts: {} };
  const SCAN = (V5) => {
    const S = x => String(x == null ? '' : x), words = s => S(s).trim().split(/\s+/).filter(Boolean).length;
    const MIS = /mistake|wrong|flipped|forgot|dropped|oops|mixed up|look-?alike|sneaky|tricky|trap|not right|is it right|which (one )?is right|right or|fix it|find the error|silly|❌|✗|✘/i;
    const res = {}, sent = t => S(t).replace(/\*/g, '').split(/(?<=[.!?]["”']?)\s+/).filter(x => x.trim()), maxW = t => Math.max(0, ...sent(t).map(words));
    const KINDS = (window.OB && OB.HOOKS) || {}, nfSets = {}, r2Sets = {}, r2Info = {};
    const R2_REAL = ['blocks', 'tenframe', 'trace', 'combine', 'dictation', 'map', 'parts', 'storymap', 'timeline', 'label', 'organizer', 'graph', 'fbar', 'barmodel', 'scene3d', 'write', 'balance', 'lines', 'numberline', 'longdiv', 'scoop'];
    const R2_CAPPED = ['hop', 'order', 'tiles'], GIMMICK = /\b(codes?|secrets?|missions?|detectives?|experts?)\b/gi;
    const KIDWORDS = /\b(tri|quad|quadri|penta|hexa|hepta|octa|gon|gons|identify|determine|categori[sz]e|classify|analy[sz]e|evaluate|interpret|demonstrate)\b/i;
    const seenText = o => JSON.stringify(o, (k, v) => /^(type|kind|style|band|id|src|img|pic|art|a|ans|key|land)$/.test(k) ? undefined : v);
    /* screen layout (HoS 2026-11-29, DESIGN.md "Screen layout"): an activity's say is the orange NOW strip on the work: one thing to do, starting with
   an action word, never a question ("Tap one step or two steps.", not "Does the story need one step or two?") */
const NOW_VERB = /^(tap|put|drag|move|build|make|write|type|draw|shade|cut|color|colour|label|fill|find|pick|choose|match|sort|count|read|say|hop|trade|add|take|show|circle|place|line|look|listen|hear|split|share|fold|mark|use|work|solve|check|order|tell|name|give|plan|fix|edit|record|measure|cover|turn|open|follow|compare|group|start|set|clap|stand|jump|hold|point|press|spin|break|join|slide|swap|zoom|lift|cross|underline|highlight|copy|finish|try|think|decide|guess|sound|blend|spell|say)\b/i;
    const R2_STYLES = ['build', 'case', 'story', 'workshop', 'discover', 'levels', 'teachback', 'mission', 'immersive'];
    const R2_MAKE = ['blocks', 'count', 'hop', 'tenframe', 'tiles', 'trace', 'combine', 'dictation', 'map', 'order', 'parts', 'storymap', 'timeline', 'label', 'organizer', 'graph', 'fbar', 'barmodel', 'write', 'scene3d', 'area', 'sequence', 'coins', 'clock', 'balance', 'lines', 'polygon', 'numberline', 'ruler', 'partition', 'protractor', 'longdiv', 'share'];
    const R2_FIND3D = ['box', 'cube', 'pyramid', 'cylinder', 'cone', 'sphere',
      'earth', 'seed'];   /* scene3d models whose tasks find and count (KIT-WISHLIST 4, 4b) */
    const R2_VISUAL = ['blocks', 'count', 'hop', 'tenframe', 'trace', 'map', 'timeline', 'storymap', 'parts', 'label', 'organizer', 'graph', 'fbar', 'barmodel', 'scene3d', 'area', 'sequence', 'coins', 'clock', 'balance', 'lines', 'polygon', 'numberline', 'ruler', 'partition', 'protractor', 'longdiv', 'share'];
    Object.keys(window.ONE_BITE || {}).forEach(id => { const b = ONE_BITE[id]; if (!b || !(window.OB && OB.isNF && OB.isNF(b))) return;
      const v = [], h = b.hook, L = b.learn, Y = b.play, r2 = b.style != null;
      if (!KINDS[h.kind] || !h.q || !h.pay || (h.o && (!Array.isArray(h.o) || h.o.length < 2 || h.o.length > 4)) || maxW(h.t) > 12 || maxW(h.q) > 12) v.push('hook');
      const hands = L.filter(c => c && (c.act || c.who)).length, whos = L.filter(c => c && c.who).length;
      if (L.length < 2 || L.length > 5 || hands * 2 < L.length || (r2 ? whos > 1 : whos !== 1) ||
        L.some(c => !c || !/\*[^*]+\*/.test(JSON.stringify(c.who ? [c.who.q, c.who.why, c.who.o] : [c.t, c.act && c.act.say, c.act && c.act.how])) || maxW(c.t) > 10 ||
          (c.who && (!Array.isArray(c.who.o) || c.who.o.length < 2 || !c.who.o[+c.who.a] || !c.who.why || maxW(c.who.why) > 10)) ||
          (c.act && (!c.act.say || !c.act.how || words(c.act.say) > 12 || (window.OBK && OBK.err(c.act, b.band)))) || (!c.act && !c.who && !c.m))) v.push('learn');
      if (Y.length < 3 || Y.length > 5) v.push('count');
      if (new Set(Y.map(a => a && a.type)).size < 3) v.push('kinds');
      let ord = Y; try { ord = OB.kitOrder(id); } catch (e) {}
      if (ord.length < Y.length) v.push('count');
      for (let k = 1; k < ord.length; k++) if (ord[k] && ord[k - 1] && ord[k].type === ord[k - 1].type) { v.push('repeat'); break; }
      if (!r2 && !Y.slice(0, 3).some(a => a && (a.mis === true || MIS.test(JSON.stringify([a.bins, a.say, a.how, a.q, a.pairs, a.findSay, a.hear, a.cap]))))) v.push('mistake');
      if (Y.some(a => a && a.type === 'tiles' && Array.isArray(a.w) && a.w.length >= 2 && a.w.every(t => /^\d$/.test(S(t))))) v.push('typing');
      if (Y.some(a => !a || !a.say || words(S(a.say).replace(/\*/g, '')) > 12 || !a.how)) v.push('say');
      if (!r2 && (b.band === 'K1' || b.band === 'B23') && !/"type":"(chant|move)"/.test(JSON.stringify(L))) v.push('song');   /* Round 2: no longer required (version 4.3) */
      if (b.band === 'E45' && Y.filter(a => a && a.why).length < 2) v.push('why');
      if (b.band === 'M68' && !L.some(c => /chavrusa|teach it back|teach-it-back|tell (it to )?a (friend|partner)/i.test(JSON.stringify(c)))) v.push('teach');
      if (/\bbites?\b/i.test(JSON.stringify([b.today, b.done, h, L, Y.map(a => a && [a.say, a.how, a.q, a.bins, a.cards, a.pairs, a.o, a.grid, a.w, a.steps])]))) v.push('bite');
      if (r2) { const acts = L.filter(c => c && c.act).map(c => c.act), all = acts.concat(Y.filter(Boolean)), ty = a => a && a.type;
        if (R2_STYLES.indexOf(b.style) < 0) v.push('style');
        if (b.flow != null && (!(window.OB && OB.flowErr) || OB.flowErr(b))) v.push('flow');   /* KIT-WISHLIST 31: lesson flows */
        if (whos + Y.filter(a => a && a.mis === true).length > 1) v.push('judge');
        if (new Set(Y.map(ty)).size < Y.length) v.push('kinds2');
        if (all.filter(a => ty(a) === 'sort' || ty(a) === 'match').length > 1) v.push('sortmatch');
        if (all.filter(a => R2_MAKE.indexOf(ty(a)) >= 0 && !(ty(a) === 'scene3d' && R2_FIND3D.indexOf(a.model) >= 0)).length < 2) v.push('make');   /* the 3D box and solids tasks are finding, not making */
        if (!L.some(c => c && (c.m || (c.act && R2_VISUAL.indexOf(c.act.type) >= 0)))) v.push('visual');
        if (all.filter(a => R2_REAL.indexOf(ty(a)) >= 0).length < 2) v.push('realmake');
        const capW = { K1: 12, B23: 20, E45: 30, M68: 40 }[b.band] || 40, capS = { K1: 6, B23: 8 }[b.band] || 10;
        const blocks = [S(h.t) + ' ' + S(h.q)].concat(L.map(c => S(c && c.t)), Y.map(a => S(a && a.q) + ' ' + S(a && a.t))).map(x => x.replace(/\*/g, '').trim()).filter(Boolean);
        if (blocks.some(x => words(x) > capW)) v.push('wordy');   /* version 4.3: exceedingly simple (HoS 2026-11-30) */
        if (blocks.some(x => maxW(x) > capS)) v.push('short');
        const pm = (typeof TL_PIC_MAP !== 'undefined' && TL_PIC_MAP) || window.TL_PIC_MAP || {}, hasFile = o => /"file":"[^"]+\.(webp|png|jpe?g|svg)"/.test(JSON.stringify(o));
        if (!hasFile(h) && !pm[id + '|*']) v.push('realpic');   /* version 4.4: on the opening itself (a picture on another screen does not count) */
        const R2_BIG = ['blocks', 'tenframe', 'map', 'timeline', 'label', 'graph', 'fbar', 'barmodel', 'scene3d', 'area', 'sequence', 'coins', 'clock', 'balance', 'lines', 'polygon', 'partition', 'ruler', 'numberline', 'protractor', 'voice', 'edit', 'trace', 'combine', 'scoop'];
        const R2_SLOT = ['organizer', 'storymap', 'sort', 'match', 'tiles', 'order', 'cloze', 'evidence', 'findall', 'parts'];
        if (!Y.some(a => a && R2_BIG.indexOf(a.type) >= 0)) v.push('bigmoment');
        { const bigs = Y.filter(a => a && R2_BIG.indexOf(a.type) >= 0); if (bigs.length && bigs.every(a => a.type === 'edit' && (a.fix || []).length < 3)) v.push('shortedit'); }   /* version 4.7 */
        const shp = (window.OB && OB.flowShape) ? OB.flowShape(b) : 'classic', expl = /^H T( L)+( T(\+\d+)?)+ C$/.test(shp);
        r2Info[id] = { expl, band: b.band };
        if (V5) {   /* master prompt 5 (HoS 2026-12-01): the skill, what it builds on, a review, the proven order */
          const known = x => !!x && x !== id && !!((window.ONE_BITE && ONE_BITE[x]) || (typeof BANK_ALL !== 'undefined' && BANK_ALL[x]) || (typeof GEN !== 'undefined' && GEN[x]));
          if (!/^I can\b/i.test(S(b.today).replace(/\*/g, '').trim())) v.push('skill');
          if (!known(b.bridge)) v.push('bridge');
          if (!Y.some(a => a && a.review === true) || (expl && !(Y[0] && Y[0].review === true))) v.push('review');
          if (b.band !== 'M68' && !expl) v.push('explicit');
          const nPics = (JSON.stringify([h, L, Y]).match(/"file":"[^"]+\.(webp|png|jpe?g|svg)"/g) || []).length + Object.keys(pm).filter(k => k.indexOf(id + '|') === 0).length;
          if (nPics < 3) v.push('picmin'); }   /* HoS 2026-12-01: "I wouldn't mind the steady stream of pictures just flooding the app" */
        if (all.filter(a => R2_SLOT.indexOf(ty(a)) >= 0).length > 2) v.push('slotcap');
        if (all.filter(a => ty(a) === 'label').length > 1) v.push('picmax');   /* HoS 2026-12-03: one picture task per lesson, and it makes him think */
        if (Y.some(a => { if (!a || a.m) return false; const sv = a.story || (a.q && words(a.q) >= 4 ? a.q : ''); return words(S(sv).replace(/\*/g, '')) < 8; })) v.push('panel');   /* version 4.3: a real opening picture, or one ordered (QUEUE.md, checked below) */
        if (!/^(WRIT|LANG)\./.test(id) && all.filter(a => ty(a) !== 'write' && R2_REAL.indexOf(ty(a)) >= 0).length < 2) v.push('writemake');   /* version 4.3: write is real making only where writing is the skill */
        if (R2_CAPPED.some(k => all.filter(a => (ty(a) === 'sequence' ? 'order' : ty(a)) === k).length > 1)) v.push('capped');   /* pictures in order (sequence) count with the order strip: at most 1 of the two (A5) */
        const shown = seenText([h, L, Y]);
        if (!/^COMP\./.test(id) && (shown.match(GIMMICK) || []).length > 2) v.push('gimmick');
        if ((b.band === 'K1' || b.band === 'B23') && KIDWORDS.test(shown.replace(/"[a-z]+:[a-z0-9#._-]+"/gi, '""'))   /* picture names ("shape:tri") are not words he reads */) v.push('words');
        if (all.some(a => { const w = S(a && a.say).replace(/\*/g, '').trim(); return !NOW_VERB.test(w) || /\?\s*$/.test(w); })) v.push('nowline');
        const set2 = id.replace(/\.\d+$/, ''); (r2Sets[set2] = r2Sets[set2] || []).push(id); }
      const set = id.replace(/\.\d+$/, ''); (nfSets[set] = nfSets[set] || []).push(id);
      if (v.length) res[id] = [...new Set(v)]; });
    Object.keys(r2Sets).forEach(set => { const ids = r2Sets[set].sort((a, b) => a.localeCompare(b, 'en', { numeric: true })), n = ids.length;
      const B = ids.map(id => ONE_BITE[id]), st = B.map(b => b.style), first = B.map(b => (b.play[0] || {}).type), seq = B.map(b => b.play.map(a => a && a.type).join(' '));
      const who = B.map(b => b.learn.some(c => c && c.who)), mis = B.map(b => b.play.some(a => a && a.mis === true)), txt = B.map(b => JSON.stringify(b.play) + JSON.stringify(b.learn));
      const hop = B.map(b => b.learn.concat(b.play).some(x => x && ((x.act && x.act.type === 'hop') || x.type === 'hop')));
      const ordr = B.map(b => b.learn.concat(b.play).some(x => x && ((x.act && x.act.type === 'order') || x.type === 'order')));
      const guess = B.map(b => !!(b.hook && Array.isArray(b.hook.o) && b.hook.o.length)), chant = B.map(b => /"type":"chant"/.test(JSON.stringify(b.learn)));
      const chal = B.map(b => b.play.some(a => a && /^\s*challenge/i.test(String(a.say || '')))), md = txt.map(t => /mistake detective/i.test(t));
      const org = B.map(b => b.learn.concat(b.play).some(x => x && ((x.act && x.act.type === 'organizer') || x.type === 'organizer')));
      const wl = ids.map((id, i) => { let o = B[i].play; try { o = OB.kitOrder(id); } catch (e) {} const z = o[o.length - 1]; return !!(z && z.type === 'write'); });
      const song = B.map(b => /"type":"(chant|move)"/.test(JSON.stringify(b.learn)));
      const nOrg = org.filter(Boolean).length, nWl = wl.filter(Boolean).length;
      ids.forEach((id, i) => { const add = c => { res[id] = (res[id] || []).concat(c).filter((x, j, a) => a.indexOf(x) === j); };
        if (who[i] && ((i && who[i - 1]) || (n >= 2 && who.filter(Boolean).length * 2 > n))) add('whorepeat');
        if (mis[i] && n >= 2 && mis.filter(Boolean).length * 2 > n) add('mismix');
        if ((md[i] && md.filter(Boolean).length > 1) || (chal[i] && i && chal[i - 1])) add('phrase');
        if (i && hop[i] && hop[i - 1]) add('hoprepeat');
        if (ordr[i] && n >= 3 && ordr.filter(Boolean).length * 3 > n) add('ordermix');
        if (i && chant[i] && chant[i - 1]) add('chantrepeat');
        if (org[i] && n >= 2 && nOrg * 2 > n) add('orgmix');
        if (wl[i] && nWl > Math.max(1, Math.floor(n / 4))) add('writelast');
        if (i && song[i] && song[i - 1]) add('songrepeat');
        if (B[i].hook.kind === 'whatswrong' && B.slice(0, i).some(b => b.hook.kind === 'whatswrong')) add('wrongmix');
        if (V5 && B[i].band === 'M68' && !r2Info[id].expl && ids.filter(x => !r2Info[x].expl).length * 2 > n) add('explicitmix'); }); });
    Object.keys(window.ONE_BITE || {}).forEach(id => { const b = ONE_BITE[id]; if (!b || !(b.do || b.your) || (window.OB && OB.isNF && OB.isNF(b))) return;
      const D = b.do || [], Y = b.your || [], all = D.concat(Y), v = [];
      if (D.length !== 2 || Y.length !== 5) v.push('count');
      if (new Set(all.map(a => a && a.type)).size < 3) v.push('kinds');
      let ord = all; try { if (window.OB && OB.kitOrder) ord = OB.kitOrder(id); } catch (e) {}
      for (let k = 1; k < ord.length; k++) if (ord[k] && ord[k - 1] && ord[k].type === ord[k - 1].type) { v.push('repeat'); break; }
      const early = D.concat(Y.slice(0, 3));
      if (!early.some(a => a && (a.mis === true || MIS.test(JSON.stringify([a.bins, a.say, a.how, a.q, a.pairs, a.findSay, a.hear, a.cap]))))) v.push('mistake');
      if (all.some(a => a && a.type === 'tiles' && Array.isArray(a.w) && a.w.length >= 2 && a.w.every(t => /^\d$/.test(S(t))))) v.push('typing');
      if (all.some(a => !a || !a.say || words(a.say) > 12 || !a.how)) v.push('say');
      const steps = (b.watch && b.watch.steps) || [];
      if ((b.band === 'K1' || b.band === 'B23') && !steps.some(s => s && s.m && /chant|move/.test(s.m.type))) v.push('song');
      if (b.band === 'E45' && all.filter(a => a && a.why).length < 2) v.push('why');
      if (b.band === 'M68' && !steps.some(s => /chavrusa|teach it back|teach-it-back|tell (it to )?a (friend|partner)/i.test(typeof s === 'object' ? JSON.stringify(s) : S(s)))) v.push('teach');
      const seen = JSON.stringify([b.today, b.why, b.done, b.watch, b.oops, all.map(a => a && [a.say, a.how, a.q, a.bins, a.cards, a.pairs, a.o, a.grid, a.w])]);
      if (/\bbites?\b/i.test(seen)) v.push('bite');
      if (v.length) res[id] = v; });
    const nf = Object.keys(ONE_BITE || {}).filter(id => window.OB && OB.isNF && OB.isNF(ONE_BITE[id])).length;
    const r2 = Object.keys(ONE_BITE || {}).filter(id => ONE_BITE[id] && ONE_BITE[id].style != null && window.OB && OB.isNF && OB.isNF(ONE_BITE[id])).length;
    return { res, nf, r2, total: Object.keys(ONE_BITE || {}).filter(id => ONE_BITE[id] && (ONE_BITE[id].do || ONE_BITE[id].your || (window.OB && OB.isNF && OB.isNF(ONE_BITE[id])))).length };
  };
  const V5 = Date.now() >= V5_FROM || !!process.env.QUALITY_V5;   /* QUALITY_V5=1 tries the prompt-5 rules before they start */
  const found = await pg.evaluate(SCAN, V5);
  let base = { frozen: 0, lessons: {} };
  try { base = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) {}
  const listed = base.lessons || {}, frozen = Number(base.frozen) || 0, listSize = Object.keys(listed).length;
  const now = found.res, bad = [];
  /* version 4.3 rules (HoS 2026-11-30): live lessons that broke them on the day they began are excused from those rules only */
  const V47 = ['shortedit', 'skill', 'bridge', 'review', 'explicit', 'explicitmix', 'picmin'], V43 = V47.concat(['writemake', 'orgmix', 'writelast', 'songrepeat', 'realpic', 'wrongmix', 'wordy', 'short', 'bigmoment', 'slotcap', 'panel', 'picmax']), F43 = path.join(__dirname, '..', 'quality-v43-before.json');
  let b43 = null; try { b43 = JSON.parse(fs.readFileSync(F43, 'utf8')); } catch (e) {}
  if (!b43 && process.env.QUALITY_V43_WRITE) {
    const first = {}; Object.keys(now).forEach(id => { const c = now[id].filter(x => V43.indexOf(x) >= 0); if (c.length) first[id] = c; });
    b43 = { note: 'Round 2 lessons already live on 2026-11-30 that broke the version 4.3 and 4.4 rules (tests/lib/obquality.js). Each is excused only from the rules listed for it. This list may only shrink: fix a lesson, take it off. Never add to it.', frozen: Object.keys(first).length, lessons: first };
    fs.writeFileSync(F43, JSON.stringify(b43, null, 1) + '\n'); out.oks.push('version 4.3 list written (' + b43.frozen + ' lessons)'); }
  const ex43 = (b43 && b43.lessons) || {};
  /* picture orders: every docs/art-orders/*.md (one file per unit, so picture pull requests never clash; QUEUE.md keeps the older lines) */
  let queue = ''; try { const D = path.join(__dirname, '..', '..', 'docs', 'art-orders'); queue = fs.readdirSync(D).filter(f => /\.md$/i.test(f)).sort().map(f => fs.readFileSync(path.join(D, f), 'utf8')).join('\n'); } catch (e) {}
  Object.keys(now).forEach(id => { if (queue.indexOf(id) >= 0) now[id] = now[id].filter(c => c !== 'realpic'); if (!now[id].length) delete now[id]; });
  if (b43 && Object.keys(ex43).length > (Number(b43.frozen) || 0)) bad.push('tests/quality-v43-before.json lists more lessons than its frozen ' + b43.frozen + ': lessons may only come OFF that list');
  const live = Object.keys(now).some(id => now[id].some(c => V43.indexOf(c) >= 0)) ? await liveV43(SCAN, V5) : null;   /* only when there is something to excuse */
  /* 'overused' counts shares over the whole program, and main keeps moving while a test runs: a share that drops on main between this branch's
     merge and the test would blame lessons this pull request never touched. A lesson that uses the same kinds, opening buttons and Who's right? as on main (a new flow, a text fix) is never blamed for it. */
  if (live && live.__sig) { const mine = await pg.evaluate(() => { const o = {}; Object.keys(window.ONE_BITE || {}).forEach(id => { try { const b = ONE_BITE[id], ty = x => x && x.type; o[id] = JSON.stringify([[...new Set((b.learn || []).filter(c => c && c.act).map(c => c.act.type).concat((b.play || []).map(ty)).filter(Boolean))].sort(), !!(b.hook && Array.isArray(b.hook.o) && b.hook.o.length), (b.learn || []).some(c => c && c.who)]); } catch (e) {} }); return o; });
    Object.keys(now).forEach(id => { if (live.__sig[id] != null && live.__sig[id] === mine[id]) now[id] = now[id].filter(c => c !== 'overused'); if (!now[id].length) delete now[id]; }); }
  Object.keys(now).forEach(id => { now[id] = now[id].filter(c => !(V43.indexOf(c) >= 0 && ((ex43[id] && ex43[id].indexOf(c) >= 0) || (live && live[id] && live[id].indexOf(c) >= 0)))); if (!now[id].length) delete now[id]; });
  if (!live) Object.keys(now).forEach(id => { now[id] = now[id].filter(c => V47.indexOf(c) < 0); if (!now[id].length) delete now[id]; });   /* 4.7 rules only when main can be read (they excuse what is live) */
  if (live) out.oks.push('version 4.3 rules: lessons already live on main are excused from the 4.3 rules they already break there (only new or changed lessons are held to them)');
  Object.keys(now).forEach(id => { const was = listed[id];
    if (!was) bad.push(id + ' breaks the quality rules: ' + now[id].join(', ') + ' (a new or fixed lesson must pass every rule; see tests/lib/obquality.js)');
    else { const worse = now[id].filter(c => was.indexOf(c) < 0); if (worse.length) bad.push(id + ' got worse: now also breaks ' + worse.join(', ')); } });
  if (frozen && listSize > frozen) bad.push('tests/quality-baseline.json lists ' + listSize + ' lessons, more than the frozen ' + frozen + ': lessons may only come OFF the list');
  if (process.env.QUALITY_UPDATE) {
    const keep = {}; Object.keys(now).forEach(id => { if (listed[id]) keep[id] = now[id].filter(c => listed[id].indexOf(c) >= 0); if (keep[id] && !keep[id].length) delete keep[id]; });
    const firstTime = !Object.keys(listed).length && !frozen;
    const lessons = firstTime ? now : keep;
    fs.writeFileSync(FILE, JSON.stringify({ note: 'One Bite lessons that do not yet meet the HoS quality standard (tests/lib/obquality.js). This list may only shrink. Fix a lesson, then take it off.', frozen: firstTime ? Object.keys(now).length : Math.min(frozen || 1e9, Object.keys(keep).length), lessons }, null, 1) + '\n');
    out.oks.push('quality list rewritten (' + Object.keys(lessons).length + ' lessons still to fix)');
  }
  bad.forEach(x => out.fails.push('QUALITY GATE: ' + x));
  const fixed = Object.keys(listed).filter(id => !now[id]).length;
  out.counts.qualityLessonsChecked = found.total; out.counts.newShapeLessons = found.nf; out.counts.round2Lessons = found.r2; out.counts.qualityLessonsToFix = Object.keys(now).length;
  if (!bad.length) out.oks.push('Quality gate: ' + found.total + ' lessons with activities checked; ' + (found.total - Object.keys(now).length) + ' meet every rule (' + found.nf + ' in the new shape, ' + found.r2 + ' of them Round 2), ' + Object.keys(now).length + ' on the to-fix list (none new, none worse' + (fixed ? ', ' + fixed + ' fixed since the list was made' : '') + ')');
  return out;
};
