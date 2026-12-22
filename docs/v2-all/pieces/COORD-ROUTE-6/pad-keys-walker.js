/* PAD-KEYS check: walks a lesson to its first number pad, then types with the real keyboard. */
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const [pg, vw] = process.argv.slice(2);
  const p = await b.newPage({ viewport: vw === 'ph' ? { width: 390, height: 844 } : { width: 1366, height: 768 } }); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  await p.addInitScript(() => { window.__noHalf = 1; if (window.speechSynthesis) speechSynthesis.speak = () => {}; });
  await p.goto('http://localhost:8796/' + pg + '.html'); await p.waitForTimeout(700);
  let id = ''; const need = process.argv[4]; for (let i = 0; i < 90; i++) { if (await p.$('.padbox') && (!need || await p.$('.keys [data-k="' + need + '"]'))) break; id = await p.evaluate(() => { try { PV.go(); } catch (e) {} return (window.__pv || {}).id; }); await p.waitForTimeout(250); }
  if (!await p.$('.padbox') || (need && !await p.$('.keys [data-k="' + need + '"]'))) { console.log(pg, 'no pad found'); await b.close(); return; }
  const box = () => p.$eval('.padbox', e => e.textContent.trim());
  const keys = await p.$$eval('.keys [data-k]', l => l.map(x => x.dataset.k).join(' ')); const r = [];
  await p.keyboard.press('Enter'); await p.waitForTimeout(250); r.push('Enter on empty: "' + (await p.evaluate(() => (document.querySelector('.st-info, .pv-info, #info') || {}).innerText || '').catch(() => '')).slice(0, 30) + '" box "' + await box() + '"');
  await p.keyboard.type('120'); r.push('typed 120 -> "' + await box() + '"');
  await p.keyboard.press('Backspace'); r.push('Backspace -> "' + await box() + '"');
  await p.keyboard.press('Numpad7'); r.push('Numpad7 -> "' + await box() + '"');
  await p.keyboard.press('Delete'); await p.keyboard.press('Delete'); await p.keyboard.press('Delete'); r.push('Delete x3 -> "' + await box() + '"');
  await p.keyboard.press('-'); await p.keyboard.press('.'); await p.keyboard.type('5'); r.push('- . 5 -> "' + await box() + '"' + (keys.includes('neg') ? ' (pad has minus)' : '') + (keys.includes('dot') ? ' (pad has point)' : ''));
  await p.keyboard.press('Control+1'); r.push('Ctrl+1 -> "' + await box() + '"');
  const n = await p.evaluate(() => { const it = window.__pv; return null; });
  const before = await p.evaluate(() => (window.__pv || {}).id + '|' + STAGE.items + '|' + document.querySelectorAll('.st-ok,.st-shake,.ok,.no').length);
  await p.keyboard.press('Enter'); await p.waitForTimeout(700);
  const after = await p.evaluate(() => (window.__pv || {}).id + '|' + STAGE.items + '|' + document.querySelectorAll('.st-ok,.st-shake,.ok,.no').length);
  r.push('Enter with 5 -> checked: ' + (before !== after ? 'yes' : 'NO') + ' (' + before + ' -> ' + after + ')');
  /* focused pad button + Enter must check once, not twice */
  console.log(pg, vw || 'cb', 'pad keys [' + keys + ']\n  ' + r.join('\n  ') + (errs.length ? '\n  ERRS ' + errs.join(';') : '\n  no page errors'));
  await b.close(); })();
