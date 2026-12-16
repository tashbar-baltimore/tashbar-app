// Shared test steps for the front door (public/gate.js): pass the Royal Gate, then open the grown-ups' page from the courtyard.
async function passGate(p, shot){
  await p.waitForSelector('button.kkcoin, .kkdoor');
  for (let i=0; i<4 && await p.$('button.kkcoin:not(.spent)'); i++){ await p.click('button.kkcoin:not(.spent)', {force:true}); await p.waitForTimeout(120); }
  if (shot) { await p.waitForTimeout(400); await shot('gate-lit'); }
  if (await p.$('.kkcoins, [data-w]')) { await p.waitForSelector('[data-w]', {timeout:12000}); await p.waitForTimeout(900); if (shot) { await p.waitForTimeout(600); await shot('gate-who'); } await p.click('[data-w="0"]'); }
  await p.waitForSelector('.kkdoor'); await p.waitForTimeout(300);
}
async function adult(p){ await passGate(p); await p.click('.kktop [data-door=grownups]', {force:true}); await p.waitForSelector('#app .panel'); }
module.exports = {passGate, adult};
