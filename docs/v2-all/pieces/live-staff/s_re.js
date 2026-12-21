const code = c => async p => { for (const d of c) { await p.keyboard.press(d); await p.waitForTimeout(120); } await p.waitForTimeout(9000); };
module.exports = [code('3907')];
module.exports.push(async p => { await p.locator('[data-go="@today"]:visible').first().click(); await p.waitForTimeout(9000); });
