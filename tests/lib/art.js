/* SHARED ART LIBRARY check (HoS 2026-11-24, art/README.md). No browser needed. Fails when:
   a file in art/ has no catalog row; a catalog row points to a missing file; an item has no source, licence or alt text;
   a picture is over its size limit; the same file is in the library twice. The rules live in tools/art-catalog.js (--check). */
module.exports = function () {
  const C = require('../../tools/art-catalog.js'), out = { fails: [], oks: [] };
  let p; try { p = C.check(); } catch (e) { p = ['the art check crashed: ' + e.message]; }
  p.forEach(x => out.fails.push('art library: ' + x));
  if (!p.length) out.oks.push('art library: ' + C.libraryFiles().length + ' files, every one cataloged with source, licence and alt text, within size limits, no duplicates');
  /* Esti 2026-11-29 ("nothing looks new"): every world picture the boys' app names in YCW_ART (src/ClassMode.html) must be copied to
     the site by the builder (tools/art-use.js). Before this, the sliced backgrounds and icons were left off and boys saw plain colour. */
  try { const fs = require('fs'), path = require('path'), U = require('../../tools/art-use.js');
    const src = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'ClassMode.html'), 'utf8'), m = src.match(/const YCW_ART=\{([\s\S]*?)\};/);
    if (!m) out.fails.push('art on the site: YCW_ART not found in src/ClassMode.html');
    else { const want = []; m[1].replace(/'([a-z0-9-]+)':(\d+)/g, (_, n, k) => { k = +k; if (k > 1) for (let i = 1; i <= k; i++) want.push(n + '-' + i + '.webp'); else want.push(n + '.webp'); });
      const have = U.used(['src', 'packs', 'texts']).pics, miss = want.filter(f => !have.includes(f));
      if (miss.length) out.fails.push('art on the site: ' + miss.length + ' world pictures would be left off the site: ' + miss.slice(0, 8).join(', '));
      else out.oks.push('art on the site: all ' + want.length + ' world pictures are copied to the site'); } }
  catch (e) { out.fails.push('art on the site check crashed: ' + String(e).slice(0, 200)); }
  return out;
};
