// Shared test steps for the front door (public/gate.js): pass the Royal Gate, then open the grown-ups' page from the courtyard.
async function passGate(p, shot){
  await p.waitForSelector('.kkcoin, .kkdock');
  for (let i=0; i<4 && await p.$('.kkcoin:not(.spent)'); i++){ await p.click('.kkcoin:not(.spent)', {force:true}); await p.waitForTimeout(80); }
  if (shot) { await p.waitForTimeout(400); await shot('gate-lit'); }
  if (await p.$('.kkcoins, .kkskip, [data-w]')) { await p.waitForSelector('[data-w]', {timeout:8000}); if (shot) { await p.waitForTimeout(600); await shot('gate-who'); } await p.click('[data-w="0"]'); }
  await p.waitForSelector('.kkdock');
}
async function adult(p){ await passGate(p); await p.click('.kktop [data-door=grownups]'); await p.waitForSelector('#app .panel'); }
module.exports = {passGate, adult};
