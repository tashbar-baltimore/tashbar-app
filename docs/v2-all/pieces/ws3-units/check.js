// checks each Level 3 unit the way ws-unit.js and the plain-word rules would (seat WS3)
let s = ''; process.stdin.on('data', c => s += c).on('end', () => {
  const U = JSON.parse(s); let bad = 0; const err = (n, m) => { bad++; console.log('U' + n + ': ' + m); };
  const GROWN = /\b(pattern|strategy|digraph|vowel team|syllable|suffix|prefix|homophone|contraction|plural)\b/i;
  for (const [n, u] of Object.entries(U)) {
    const all = [].concat(...u.groups.map(g => g.words));
    if (all.length !== 10) err(n, 'not 10 words');
    u.groups.forEach(g => { if (g.blank) g.words.forEach(w => { if (!new RegExp(g.blank).test(w)) err(n, w + ' misses blank ' + g.blank); }); });
    all.forEach(w => { if (!u.SENT[w] || !u.SENT[w].includes('___')) err(n, 'no sentence for ' + w); });
    Object.keys(u.CLUE).forEach(w => { if (!all.includes(w)) err(n, 'clue for a word not in the unit: ' + w); });
    if (Object.keys(u.CLUE).length < 5) err(n, 'fewer than 5 clues');
    u.RHY.forEach(r => { if (!all.includes(r[1][0])) err(n, 'rhyme answer not a unit word: ' + r[1][0]); });
    if (u.par.fix.length !== 6) err(n, 'proofread needs 6 fixes');
    u.par.fix.forEach(([b, g]) => { if (b === g) err(n, 'fix is not a fix: ' + b); if (!new RegExp('\\b' + b + '\\b').test(u.par.text)) err(n, 'fix not in text: ' + b); });
    if (!all.includes(u.oops.w)) err(n, 'oops word not in unit');
    const wo = u.who; if (wo.opts[wo.right].say !== wo.say.match(/"([^"]+)"/)[1]) err(n, "Who's right: right answer is not the word");
    const hb = u.hookb; if (hb.opts[hb.right] !== hb.n) err(n, 'hookb right answer is not n');
    if (!u.scene || !u.scene.pic || !u.scene.grows.pieces.length) err(n, 'no scene');
    if (!u.reteach || !u.reteach.teach.length) err(n, 'no reteach');
    u.teach.concat(u.reteach.teach).forEach(t => t.parts.forEach(p => { if (p.length > 6) err(n, 'box part too long: ' + p); }));
    if (!/^I can /.test(u.skill)) err(n, 'skill does not start I can');
    const lines = [u.sortSay, u.sortHint, hb.say, wo.say, u.oops.say].concat(u.groups.map(g => g.tapSay), u.groups.map(g => (g.reTry || '').replace('#', 'word')), u.teach.map(t => t.end));
    u.groups.forEach(g => { if (!g.reTry) err(n, 'group with no reTry: ' + g.bin); });
    lines.forEach(l => { if (GROWN.test(l)) err(n, 'grown-up word in a line: ' + l); });
    lines.concat([u.done.say]).forEach(l => l.split(/[.?!]/).forEach(x => { if (x.trim().split(/\s+/).length > 8) err(n, 'line over 8 words: ' + x.trim()); }));
    Object.values(u.SENT).forEach(l => { if (l.split(/\s+/).length > 8) err(n, 'sentence over 8 words: ' + l); });
  }
  console.log(Object.keys(U).length + ' units, ' + bad + ' problems'); process.exit(bad ? 1 : 0);
});
