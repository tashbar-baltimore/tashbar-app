const base = require('./s_boy.js').slice(0, 2), robot = require('./robot.js');
module.exports = base.concat([async p => { await p.waitForTimeout(6000); await p.locator('[data-tgp="V2.g2-math-pv1"]').click(); await p.waitForTimeout(4000);
  const fe = await p.waitForSelector('iframe.lframe'); const fr = await fe.contentFrame(); await fr.waitForTimeout(80000);
  const bad = m => console.log('ROBOT:', m); const r = await robot(fr, 1366, false, bad); console.log('ROBOT DONE', JSON.stringify(r)); await p.waitForTimeout(5000);
  await p.screenshot({ path: 'done.png' }); console.log(await p.evaluate(() => (document.querySelector('.ldone') || {}).innerText || ''));
  await fr.waitForTimeout(1000); console.log('FRAME:', (await fr.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').slice(0, 400)); }]);
