const code = c => async p => { for (const d of c) { await p.keyboard.press(d); await p.waitForTimeout(120); } await p.waitForTimeout(2500); };
const room = n => async p => { for (let i = 0; i < n; i++) { await p.mouse.click(1320, 476); await p.waitForTimeout(900); } await p.mouse.click(683, 370); await p.waitForTimeout(3000); };
module.exports = [code('4321'), room(5), async p => { await p.click('[data-boy]'); await p.waitForTimeout(1500); },
 async p => { const s = p.locator('#lvc'); await s.selectOption({ index: 1 }); await p.click('[data-addcls]'); await p.waitForTimeout(1500); }];
