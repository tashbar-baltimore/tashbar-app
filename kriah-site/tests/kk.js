// Shared test steps for the front door (public/gate.js) and sign-up (app.js, SIGN-IN-PLAN.md).
// The tests run Chromium with a fake microphone (--use-fake-device-for-media-stream), so his "voice" passes the microphone check. The gate opens when he taps his name (HoS 2026-12-16).
// GATE 12-22 (journey.js): reaching a new land, its gate comes first: the grown-up taps Right and he goes through
async function openGate(p){ if(!(await p.$('.kkgw [data-a="1"]'))) return false; await p.click('.kkgw [data-a="1"]', {force:true}); await p.click('[data-kgw=go]', {force:true}); return true; }
async function toCourt(p, ms){ await p.waitForSelector('.kkdoor, .kkgw', {timeout:ms||20000}); if(await openGate(p)) await p.waitForSelector('.kkdoor', {timeout:ms||20000}); }   // the courtyard (through a new land's gate first)
async function passGate(p, shot){
  await p.waitForSelector('.kkname, .kkdoor, .kkgw', {timeout:20000}); await openGate(p); await p.waitForSelector('.kkname, .kkdoor', {timeout:20000});
  if (await p.$('.kkname:not(.away)')) { if (shot) { await p.waitForTimeout(2600); await shot('gate-name'); } await p.click('.kkname', {force:true}); }
  await p.waitForSelector('.kkdoor', {timeout:25000}); await p.waitForTimeout(300);
  await skipTour(p, shot);
}
// his first time in, the opening tour of the kingdom plays over the courtyard (tour.js): the grown-up's Skip
async function skipTour(p, shot){ try{ await p.waitForSelector('.kktour', {timeout:1500}); }catch(e){ return; }
  if (shot) { await p.waitForTimeout(6000); await shot('tour'); }
  if (await p.$('.kktour [data-t=skip]:not([hidden])')) await p.click('.kktour [data-t=skip]', {force:true}); else await p.keyboard.press('Escape');   /* reduced motion: the tour is over at once and Skip is gone; Escape is its skip key */ await p.waitForSelector('.kktour', {state:'detached', timeout:5000}); }
async function adult(p){ await passGate(p); await p.click('.kktop [data-door=grownups]', {force:true}); await p.waitForSelector('#app .panel'); }
// sign-up: from the welcome gate (signed out) or straight from "Who is bringing him?" (signed in)
async function start(p, role, shot){
  await p.waitForSelector('[data-role], .kkdock [data-kk=join]');
  if (await p.$('.kkdock [data-kk=join]')) { if (shot) { await p.waitForTimeout(1200); await shot('0-welcome'); } await p.click('.kkdock [data-kk=join]', {force:true}); await p.waitForSelector('[data-role]'); }
  if (shot) await shot('0a-who');
  await p.click(`[data-role=${role||'parent'}]`);
}
// on a signed-in copy that records: the parent's or guardian's permission to record (a), then the separate, optional training
// question (b), left at "no" unless rec.train; then the microphone check, then the gate (STEP 4, 2026-12-22)
async function mic(p, shot, rec){ rec = rec || {};
  await p.waitForSelector('#micon, #micgo:not([hidden]), [data-rec]');
  if (await p.$('[data-rec]')) { if (shot) await shot('0c1-record'); await p.click(`[data-rec=${rec.record||'yes'}]`);
    if ((rec.record||'yes')==='yes') { await p.waitForSelector('[data-train]'); if (shot) await shot('0c2-train'); await p.click(`[data-train=${rec.train?'yes':'no'}]`); }
    await p.waitForSelector('#micon, #micgo:not([hidden])'); } if (await p.$('#micon:not([hidden])')) await p.click('#micon');
  await p.waitForSelector('#micgo:not([hidden]):not([disabled])', {timeout:15000}); if (shot) await shot('0c-mic');
  await p.click('#micgo');
}
async function named(p, name, shot, rec){
  await p.waitForSelector('#bn'); await p.fill('#bn', name); await p.click('[data-grade="1"]'); if (shot) await shot('0b-name'); await p.click('#addb');
  await mic(p, shot, rec); await p.waitForSelector('[data-start], .kkname, .kkdoor', {timeout:20000});
  if (await p.$('[data-start]')) { if (shot) await shot('0d-start'); await p.click('[data-start=new]'); }   // a new boy: where he starts (just starting: his first lesson)
  await p.waitForSelector('.kkname, .kkdoor', {timeout:20000});
}
// THE ONE SYSTEM placement (the checkup walks the course): he reads all right, the grown-up starts him at the first lesson; ends on the grown-up page
async function place(p){
  await p.waitForSelector('.place .big'); for (let n=0; n<200 && await p.$('.place .big'); n++) await p.click('.place [data-a="1"]');
  await p.waitForSelector('#place0'); await p.click('#place0'); await adult(p);
}
// HOS-1218-7: until today's lesson is done only the gold door opens; a grown-up opens the rest for today (For grown-ups)
async function openDoors(p){
  await p.waitForSelector('.kkdoor', {timeout:25000}); if(!await p.$('.kkshut')) return;
  await p.click('.kktop [data-door=grownups]', {force:true}); await p.click('[data-go=opendoors]');
  await p.waitForSelector('.kkdoor', {timeout:25000}); await p.waitForTimeout(2600);   // the courtyard opens again and the camera flies in (a side door is off the screen until it lands)
}
// HOS-1218-14: a choice on a ring of floating icons is brought to the front first (as a boy turns it), then tapped
async function ringTo(p, sel){ await p.waitForSelector(sel, {timeout:20000}); await p.focus(sel); await p.waitForTimeout(1100); }
// the Warm-up Garden from the courtyard, the way a boy goes: the garden door, then a game's plaque (catch, build, pegs, listen)
async function garden(p, g){
  await openDoors(p); await p.waitForTimeout(2500); /* the camera flies in first */ const wide = (p.viewportSize()||{}).width > 1000;
  await p.waitForSelector('.kkdoors3.cheer', {state:'detached', timeout:15000}).catch(()=>{});   // a rank cheer: the door signs step aside for a while
  await p.click(wide ? '.kkdoor[data-door=garden]' : '.kkdock [data-door=garden]', {force:true});
  await ringTo(p, `.kkring [data-g=${g}]`); await p.click(`.kkring [data-g=${g}]`, {force:true});   // HOS-1218-14: the games float on a ring
}
// SHIP 12-22: the end card's gold button: "Back to the courtyard", or "Run to the Garden!" (the Royal Run, dash.js; play-run.js plays it).
// For a test that only needs the courtyard after a lesson: the run is skipped (the grown-ups' corner can do the same), the Garden's Back is tapped.
async function endLesson(p){ const t=(await p.textContent('.qgo').catch(()=>''))||''; await p.click('.qgo', {force:true});
  if(/Garden/.test(t)){ await p.waitForSelector('.kkrun', {timeout:15000}); await p.evaluate(()=>window.KriahDash.skip()); await p.waitForSelector('.kkgames', {timeout:20000}); await p.waitForTimeout(2500);
    const r=await p.$eval('.kkringback', b=>{ const q=b.getBoundingClientRect(); return [q.left+q.width/2, q.top+q.height/2]; }); await p.mouse.click(r[0], r[1]); await p.waitForSelector('.kkgames', {state:'detached', timeout:20000}); }
  await toCourt(p); }
// GATE 12-22: a Garden game's end: Back goes to the Garden ring (he picks the next game); the ring's own Back goes to the courtyard
async function rewardToCourt(p){ await p.click('.reward [data-go=garden]', {force:true}); await p.waitForSelector('.kkring [data-g]', {timeout:20000}); await p.waitForTimeout(2500);
  const r=await p.$eval('.kkringback', b=>{ const q=b.getBoundingClientRect(); return [q.left+q.width/2, q.top+q.height/2]; }); await p.mouse.click(r[0], r[1]);
  await p.waitForSelector('.kkgames', {state:'detached', timeout:20000}); await toCourt(p); }
const END = /courtyard|Run to the Garden/i;
module.exports = {toCourt, openGate, rewardToCourt, endLesson, END, ringTo, passGate, skipTour, adult, start, mic, named, place, garden, openDoors};
