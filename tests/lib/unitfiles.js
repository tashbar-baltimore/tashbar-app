/* UNIT FILES MUST LOAD (2026-11-30, raised in #883): a Round 2 unit's lessons live in src/U_<row>.html (src/Units.js). If that file has a
   syntax error, or its name is missing from TL_UNIT_FILES, it never runs: the OLD copies of its lessons load instead, every other check
   passes, and the boys silently get the old lessons. This check fails a unit file whose script does not compile, and a unit file that
   src/Units.js does not name. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = path.join(__dirname, '..', '..', 'src');
module.exports = function () {
  const fails = [], oks = [];
  const units = fs.readFileSync(path.join(SRC, 'Units.js'), 'utf8'), ctx = {};
  vm.runInNewContext(units, ctx);
  const named = new Set(ctx.TL_UNIT_FILES || []), files = fs.readdirSync(SRC).filter(f => /^U_.*\.html$/.test(f));
  files.forEach(f => {
    const name = f.replace(/\.html$/, ''), html = fs.readFileSync(path.join(SRC, f), 'utf8');
    if (!named.has(name)) fails.push('unit files: src/' + f + ' is not named in TL_UNIT_FILES (src/Units.js), so it never loads');
    const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
    if (!scripts.length) fails.push('unit files: src/' + f + ' has no <script> block');
    scripts.forEach((code, i) => { try { new vm.Script(code, { filename: f + ' script ' + (i + 1) }); }
      catch (e) { fails.push('unit files: src/' + f + ' does not load (script ' + (i + 1) + '): ' + String(e.message).slice(0, 160) + ' (its old lessons would show instead)'); } });
  });
  if (!fails.length) oks.push('unit files: all ' + files.length + ' src/U_*.html files compile and are named in src/Units.js');
  return { fails, oks };
};
