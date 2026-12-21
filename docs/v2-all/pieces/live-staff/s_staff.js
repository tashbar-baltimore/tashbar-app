const code = c => async p => { for (const d of c) { await p.keyboard.press(d); await p.waitForTimeout(120); } await p.waitForTimeout(2500); };
const room = n => async p => { for (let i = 0; i < n; i++) { await p.mouse.click(1320, 476); await p.waitForTimeout(900); } await p.mouse.click(683, 370); await p.waitForTimeout(2500); };
module.exports = [code('4321'), room(4)];
module.exports.push(async p => {
  await p.fill('#suf', 'Test'); await p.fill('#sul', 'Z'); await p.click('[data-grade="2"]'); await p.fill('#suc', '3907');
  await p.click('[data-subj="MATH"] [data-lv-g="2"]'); await p.waitForTimeout(300);
  const sel = p.locator('[data-subj="MATH"] [data-lv-k]'); const opts = await sel.locator('option').allTextContents(); console.log('MATH OPTS', opts.slice(0, 12).join(' | '));
  const v = await sel.locator('option').evaluateAll(o => (o.find(x => /pv1|999|Place/i.test(x.value + x.textContent)) || o[1]).value); await sel.selectOption(v); console.log('picked', v);
  for (const s of ['WORDS', 'GRAMMAR', 'READING']) await p.click(`[data-subj="${s}"] [data-lv-g="none"]`);
});
module.exports.push(async p => { await p.click('[data-go-sign]'); await p.waitForTimeout(2500); });
