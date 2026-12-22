const code = c => async p => { for (const d of c) { await p.keyboard.press(d); await p.waitForTimeout(120); } await p.waitForTimeout(9000); };
module.exports = [code('3907')];
module.exports.push(async p => { await p.locator("[data-go=\"@today\"]:visible").first().click(); await p.waitForTimeout(4000); });
module.exports.push(async p => { await p.waitForTimeout(6000); console.log(await p.evaluate(() => [...document.querySelectorAll('button,a,iframe')].filter(e => e.offsetWidth).map(e => e.tagName + ' ' + JSON.stringify(e.dataset) + ' ' + (e.getAttribute('src') || e.textContent.trim().replace(/\s+/g,' ').slice(0, 60))).join('\n'))); });
