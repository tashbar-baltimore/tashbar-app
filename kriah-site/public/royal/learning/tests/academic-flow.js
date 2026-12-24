// Lane B ACADEMIC acceptance in the real page (royal/index.html), made-up readers only, synthetic mic stand-in, nothing recorded.
// A made-up child LEARNS what a chapter teaches (after the teaching he knows this lesson's signs) but keeps his real gaps.
//   novice4    (4, new reader)            1366 keys
//   remedial12 (12, mixes Beis and Kaf)   390 touch
//   sheva13    (13, stops at Sheva)       1366 keys
// Each: quick start (reads, taps, seconds to the first chapter screen), decodable scope on every screen, reading aloud vs taps,
// errors and reteach (a miss -> repair -> one fresh try; a second miss -> "come back", never a loop), mastery only from reading
// aloud, and next day: chazara starts with what he missed. EMULATION ONLY (Playwright Chromium); no Chromebook, no child.
// Run: ROOT=<checkout>/kriah-site/public LABEL=<what> node kriah-site/public/royal/learning/tests/academic-flow.js
const H = require('./rj-helpers.js'), {chromium, srv, open, press, score, step, text, flight} = H, ok = H.ok, info = H.info;
const KEY = 'royal-journey-v1';
// every sign on screen, with the lesson it needs (the engine's own skill ids); signs are read as written
const onScreen = p => p.evaluate(() => { const C = window.KriahCourse, out = [];
  document.querySelectorAll('.rj-on .rj-heb, .rj-sign, .rj-gatesign, .rf-sign, .rj-track .rj-part').forEach(el => { if(!el.offsetParent && !el.closest('.rf-sign')) return;
    const t = (el.dataset.letter || el.dataset.o || el.textContent || '').trim(); if(!/[\u05D0-\u05EA]/.test(t)) return;
    const rowOfLetters = /\s/.test(t) && !/[\u05B0-\u05BB\u05C7]/.test(t);   // a row of named letters: each letter by name
    const ids = rowOfLetters ? t.split(/\s+/).filter(Boolean).flatMap(x => [...C.skillsOf(x, 'name')]) : [...C.skillsOf(t, /\s/.test(t) || /[\u05B0-\u05C7]/.test(t) ? 'read' : 'name')]; out.push({t, need:Math.max(-1, ...ids.map(id => C.teachOf(id))), ids}); });
  return out; });
const nextDay = p => p.evaluate(key => { const D = window.RoyalJourney.state(), r = window.RoyalJourney.reader(), RR = window.RoyalRecords;
  r.events.forEach(e => { e.at = new Date(Date.parse(e.at) - 864e5).toISOString(); }); r.rec = RR.empty(r.key); r.events.forEach(e => RR.add(r.rec, e)); localStorage.setItem(key, JSON.stringify(D)); }, KEY);

async function run(b, profile, phone){ const W = phone ? 390 : 1366, T = s => `${W} ${profile}: ${s}`, {ctx, p} = await open(b, phone), URL = 'http://localhost:' + srv.address().port + '/royal/index.html';
  await p.goto(URL); await p.evaluate(() => window.RoyalJourney.reset()); await p.waitForSelector('.rj-go'); const t0 = Date.now(), taps0 = 0;
  let taps = 0; const tap = async sel => { taps++; await press(p, phone, sel); }, sc = async r => { taps++; await score(p, phone, r); };
  await tap('.rj-go'); await p.waitForSelector('#rjname'); await p.fill('#rjname', 'Made-up ' + profile); await tap('.rj-go');
  await p.waitForSelector('.rp-card, .rj-meter'); if(await p.$('.rp-card')) await tap((await p.$('.rp-teacher')) ? '.rp-teacher' : '.rp-later');
  await p.waitForSelector('.rj-meter'); await p.evaluate(() => window.__micSet('granted', true)); await tap('.rj-go');
  // placement: the made-up child answers what he knows; a look-alike tap card is answered by tapping
  let reads = 0, tapsPlace = 0;
  for(let n = 0; n < 24; n++){ await p.waitForSelector('.rj-card .rj-big, .rj-strip.on, .rj-sign', {timeout:20000}); if(await p.$('.rj-card .rj-big')) break;
    const it = await p.evaluate(() => window.__rjItem), knows = await p.evaluate(([id, it]) => window.RoyalProfiles[id].answers(it), [profile, it]);
    if(await p.$('.rj-sign:not([disabled])')){ tapsPlace++; const want = knows ? it.answer : (await p.$$eval('.rj-sign', a => a.map(x => x.dataset.o))).find(o => o !== it.answer);
      await tap(`.rj-sign[data-o="${want}"]`); await p.waitForTimeout(700); continue; }
    reads++; await sc(knows); await p.waitForTimeout(150); }
  const pl = await p.evaluate(() => window.RoyalJourney.reader().place); await tap('.rj-go'); await p.waitForSelector('.rj-scene'); const secs = (Date.now() - t0) / 1000;
  info(T(`placed at lesson ${pl.start} after ${reads} reads + ${tapsPlace} taps; ${taps} presses and ${secs.toFixed(1)} s (robot) from START to the first chapter screen; "${String(pl.why).slice(0, 90)}"`));
  ok(reads + tapsPlace <= 16 && taps <= 24, T(`quick start: ${reads + tapsPlace} placement answers (cap 16), ${taps} presses before the chapter`));
  // the chapter: he learns this lesson's signs; gaps stay
  const lesson = pl.start, learner = await p.evaluate(([id, L]) => { const P = window.RoyalProfiles[id]; window.__knows = it => { const C = window.KriahCourse, ids = [...C.skillsOf(it.show, it.kind, it.answer)];
      return ids.length > 0 && ids.every(x => !(P.gaps || []).includes(x) && C.teachOf(x) >= 0 && C.teachOf(x) <= Math.max(L, P.upTo - 1)); }; return true; }, [profile, lesson]);
  const notTaught = [], seen = [], misses = {}, order = []; let loops = 0, slip = profile === 'novice4' ? 1 : 0;   // novice4: one deliberate miss on his first sign read alone (a new reader's first slip)
  const NIK = /[\u05B0-\u05BB\u05C7]/, base = id => String(id).replace(/^[a-z]+:/, '').replace(/#\d+$/, '');   // A's row ids end '#n' (the lit sign's place)
  for(let n = 0; n < 120; n++){ const s = await step(p); if(!s || !s.t) break; const cur = await p.evaluate(() => { const c = window.RoyalJourney.reader().ch; const x = c.steps[c.k]; return {t:x.t, it:x.it || null, review:x.review || null, n:x.n || 0}; });
    seen.push(cur.t + (cur.review ? '(' + cur.review + ')' : '')); if(seen.length > 60) loops++;
    if(s.t === 'end'){ break; }
    if(s.t === 'fly'){ if(await p.$('.rj-flight')){ await p.waitForTimeout(600); (await onScreen(p)).filter(x => x.need > lesson).forEach(x => notTaught.push('fly ' + x.t + ' needs ' + x.need)); await flight(p); } else { await p.waitForSelector('.rj-go'); await tap('.rj-go'); }
      await p.waitForFunction(k => (window.RoyalJourney.step() || {}).k !== k, s.k, {timeout:8000}).catch(() => {}); continue; }
    if(s.t === 'open'){ await p.waitForSelector('.rj-go'); await tap('.rj-go'); await p.waitForTimeout(250); continue; }
    await p.waitForTimeout(250); (await onScreen(p)).filter(x => x.need > lesson).forEach(x => notTaught.push(s.t + ' ' + x.t + ' needs lesson ' + x.need));
    if(s.t === 'pick'){ const a = await p.evaluate(() => { const c = window.RoyalJourney.reader().ch, s = c.steps[c.k], its = s.its.filter(Boolean); return its[(s.n || 0) % its.length].answer; });
      await tap(`.rj-sign[data-o="${a}"]`); await p.waitForTimeout(900); continue; }
    const lit = s.t === 'row' ? await p.$eval('.rj-track .rj-part.now', el => el.textContent.trim()).catch(() => null) : null;   // a row is scored one lit sign at a time
    const asked = lit ? {show:lit, kind:NIK.test(lit) ? 'read' : 'name', answer:lit} : cur.it;
    const aided = ['teach', 'together', 'repair'].includes(s.t); let right = aided ? true : await p.evaluate(it => window.__knows(it), asked);
    if(!aided && right && slip && ['row', 'read'].includes(s.t) && !cur.it.again){ slip = 0; right = false; info(T(`deliberate miss: Not yet on ${asked.show} (${s.t})`)); }
    if(!right){ const k = asked.show; misses[k] = (misses[k] || 0) + 1; }
    if(!aided) order.push({t:s.t, show:asked.show, right});
    await sc(right); await p.waitForTimeout(s.t === 'gate' ? 1900 : 700); }
  ok(!notTaught.length, T(`decodable: every sign shown in lesson ${lesson} uses only what is taught by then` + (notTaught.length ? ' (' + [...new Set(notTaught)].slice(0, 4).join('; ') + ')' : '')));
  ok(!loops, T(`the chapter ends (${seen.length} steps), never loops`));
  const ev = await p.evaluate(() => window.RoyalJourney.reader().events), ch = await p.evaluate(() => window.RoyalJourney.reader().ch);
  for(const [show, n] of Object.entries(misses)){   // the miss is on the sign he read; the repair teaches THAT sign; then a fresh read alone
    const sk = await p.evaluate(x => [...window.KriahCourse.skillsOf(x, /[\u05B0-\u05BB\u05C7]/.test(x) ? 'read' : 'name')], show);
    const iMiss = ev.findIndex(e => e.mode === 'read' && !e.aidUsed && e.result === 'notyet' && sk.includes(e.skillId) && /^(read|again|row|gate):/.test(e.itemId));
    const iRep = ev.findIndex((e, j) => j > iMiss && e.itemId === 'repair:' + show);
    const fresh = ev.filter((e, j) => j > iRep && iRep >= 0 && e.mode === 'read' && !e.aidUsed && /^again:/.test(e.itemId) && sk.includes(e.skillId));
    const recRep = await p.evaluate(ids => ids.map(id => { const s = window.RoyalJourney.reader().rec.skills[id]; return id + ' ' + (s ? s.status + (s.repair ? ', repair next day' : '') : 'none'); }).join('; '), sk);
    info(T(`missed ${show} ${n} time(s): Not yet saved ${iMiss >= 0 ? 'yes (' + ev[iMiss].itemId + ')' : 'NO'}; repair ${iRep >= 0 ? ev[iRep].itemId : 'none'}; fresh read alone after it: ${fresh.map(e => e.itemId + '=' + e.result).join(' ') || 'none'}; records: ${recRep}`));
    ok(iMiss >= 0 && iRep > iMiss && n <= 2 && (n >= 2 || fresh.length > 0), T(`miss -> reteach of the sign itself (repair:${show}) -> ${n >= 2 ? 'second miss: "come back next time", no loop' : 'a fresh read alone (' + (fresh.map(e => e.result).join('/') || 'none') + ')'}`));
    ok(!fresh.length || fresh.every(e => !/^repair:/.test(e.itemId)) , T(`the fresh read after the reteach is unaided and adult-scored, not the repair itself`)); }
  if(!Object.keys(misses).length) info(T('no miss in this chapter (he knew every read)'));
  // mastery only from reading aloud
  const st = await p.evaluate(() => { const r = window.RoyalJourney.reader(), RR = window.RoyalRecords, o = []; Object.keys(r.rec.skills).forEach(id => { const s = r.rec.skills[id]; if(s.status === 'independent' || s.status === 'retained') o.push([id, Object.keys(s.oral.since).length]); }); return o; });
  ok(st.every(([, n]) => n >= 3), T(`"reads it alone" only with 3 different reads heard by the grown-up (${st.map(x => x.join(' ')).join(', ') || 'none yet'})`));
  const inflated = await p.evaluate(() => { const r = window.RoyalJourney.reader(), o = []; Object.keys(r.rec.skills).forEach(id => Object.keys(r.rec.skills[id].oral.since).forEach(k => { if(/#\d+@/.test(k)) o.push(id + ' ' + k); })); return o; });
  ok(!inflated.length, T(`a sign lit in a row counts as that sign, not as a new item per place (${inflated.slice(0, 3).join('; ') || 'no place-keys'})`));
  ok(!ev.some(e => /^(fly|pick|probe):/.test(e.itemId) && e.mode === 'recognize' && e.verifiedBy !== 'none'), T('every tap and flight is recognition with no grown-up verification'));
  // next day: chazara starts with what he missed (a skill that ended on Not yet)
  if(await p.$('.rj-done .rj-go')) await tap('.rj-done .rj-go');
  const missedSkills = await p.evaluate(() => { const r = window.RoyalJourney.reader(), C = window.KriahCourse, L = r.ch.lesson; return Object.keys(r.rec.skills).filter(id => r.rec.skills[id].repair && C.teachOf(id) < L); });
  await nextDay(p); await p.reload(); await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go'); await p.waitForTimeout(300);
  if((await step(p)).t === 'open'){ await press(p, phone, '.rj-go'); await p.waitForTimeout(300); }
  const plan = await p.evaluate(() => { const c = window.RoyalJourney.reader().ch; return c.steps.filter(x => x.review).map(x => ({why:x.review, show:x.it.show, skill:x.it.skill})); });
  info(T(`next day, lesson ${await p.evaluate(() => window.RoyalJourney.reader().ch.lesson)}: chazara ${plan.map(x => x.why + ' ' + x.show).join(', ') || 'none'}; skills left on Not yet: ${missedSkills.join(', ') || 'none'}`));
  ok(!missedSkills.length || (plan[0] && plan[0].why === 'repair' && missedSkills.includes(plan[0].skill)), T('next day: chazara starts with a skill he missed'));
  ok(!p.errs.length, T(`no page errors (${p.errs.length}${p.errs.length ? ': ' + p.errs[0] : ''})`));
  await ctx.close(); }

(async () => { await new Promise(r => srv.listen(0, r)); const b = await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']});
  info(`${process.env.LABEL || '(unlabelled)'}; Chromium ${b.version()} EMULATION; synthetic mic stand-in; no Chromebook, no child, nothing recorded`);
  for(const [id, phone] of [['novice4', false], ['remedial12', true], ['sheva13', false]].filter(x => !process.env.ONLY || process.env.ONLY.split(',').includes(x[0]))) await run(b, id, phone).catch(e => ok(false, `${phone ? 390 : 1366} ${id}: run stopped: ${String(e.message).split('\n')[0]}`));
  await b.close(); srv.close(); const {gaps, errs} = H.stats(); console.log(gaps || errs ? `${gaps} GAP, ${errs} page errors` : 'all ok'); process.exit(gaps || errs ? 1 : 0); })();
