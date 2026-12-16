// Shared test steps for the front door (public/gate.js) and sign-up (app.js, SIGN-IN-PLAN.md).
// The tests run Chromium with a fake microphone (--use-fake-device-for-media-stream), so his "voice" passes the microphone check. The gate opens when he taps his name (HoS 2026-12-16).
async function passGate(p, shot){
  await p.waitForSelector('.kkname, .kkdoor', {timeout:20000});
  if (await p.$('.kkname:not(.away)')) { if (shot) { await p.waitForTimeout(2600); await shot('gate-name'); } await p.click('.kkname', {force:true}); }
  await p.waitForSelector('.kkdoor', {timeout:25000}); await p.waitForTimeout(300);
}
async function adult(p){ await passGate(p); await p.click('.kktop [data-door=grownups]', {force:true}); await p.waitForSelector('#app .panel'); }
// sign-up: from the welcome gate (signed out) or straight from "Who is bringing him?" (signed in)
async function start(p, role, shot){
  await p.waitForSelector('[data-role], .kkdock [data-kk=join]');
  if (await p.$('.kkdock [data-kk=join]')) { if (shot) { await p.waitForTimeout(1200); await shot('0-welcome'); } await p.click('.kkdock [data-kk=join]', {force:true}); await p.waitForSelector('[data-role]'); }
  if (shot) await shot('0a-who');
  await p.click(`[data-role=${role||'parent'}]`);
}
// the microphone check (and the agreement on a signed-in copy), then the gate
async function mic(p, shot){
  await p.waitForSelector('#micon, #micgo:not([hidden])'); if (await p.$('#micon:not([hidden])')) await p.click('#micon');
  await p.waitForSelector('#micgo:not([hidden]):not([disabled])', {timeout:15000}); if (shot) await shot('0c-mic');
  await p.click('#micgo');
}
async function named(p, name, shot){
  await p.waitForSelector('#bn'); await p.fill('#bn', name); await p.click('[data-grade="1"]'); if (shot) await shot('0b-name'); await p.click('#addb');
  await mic(p, shot); await p.waitForSelector('.kkname, .kkdoor', {timeout:20000});
}
module.exports = {passGate, adult, start, mic, named};
