#!/usr/bin/env node
/* Builds Quiz Showdown as ONE html file (pictures and sounds from the shared art library) that can be emailed and opened with no internet:
   every script and the style sheet are put inside, and every picture, sound and song is put inside as data.
   Use: node tools/quiz-show/build.js [out.html] [game id]   (default: Quiz-Showdown.html in the current folder)
   With a game id (e.g. sign-of-the-beaver) the file opens straight to that game and leaves the lesson list out. */
'use strict';
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '../../v2/app/games/quiz-show');
const out = process.argv[2] || 'Quiz-Showdown.html', only = process.argv[3] || '';
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const safe = js => js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const MIME = {'.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.png':'image/png', '.webp':'image/webp', '.mp3':'audio/mpeg', '.svg':'image/svg+xml'};

/* every library file the game names as /pics/<file> or /sounds/<file> comes from the shared art library (art/), like the 2.0 build */
const ART = path.join(__dirname, '../../art'), assets = {};
for (const f of ['qs.js', 'maker.js', 'credits.js'].concat(fs.readdirSync(path.join(DIR, 'boards')).map(b => 'boards/' + b))) {
  const re = /\/(pics|sounds)\/([a-z0-9][a-z0-9-]*\.[a-z0-9]+)/g, t = read(f); let m;
  while ((m = re.exec(t))) { const key = '/' + m[1] + '/' + m[2], abs = path.join(ART, m[1], m[2]);
    if (assets[key]) continue; if (!fs.existsSync(abs)) { console.error('not in the art library: art/' + m[1] + '/' + m[2]); process.exit(1); }
    assets[key] = 'data:' + MIME[path.extname(abs).toLowerCase()] + ';base64,' + fs.readFileSync(abs).toString('base64'); }
}
let html = read('index.html');
/* fonts the style sheet names (url(../../lib/fonts/x.woff2)) go inside too, so the emailed file looks the same with no internet */
const inlineFonts = css => css.replace(/url\(([^)'"]+\.woff2)\)/g, (m, u) => { const abs = path.join(DIR, u); return fs.existsSync(abs) ? 'url(data:font/woff2;base64,' + fs.readFileSync(abs).toString('base64') + ')' : m; });
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, f) => '<style>\n' + inlineFonts(read(f)) + '\n</style>');
html = html.replace(/<script id="([^"]+)" src="([^"]+)"><\/script>/g, (_, id, f) => `<script id="${id}">\n${safe(read(f))}\n</script>`);
const head = `<script id="qs-assets">window.ASSETS = ${safe(JSON.stringify(assets))};\nwindow.R = p => window.ASSETS[p] || p;</script>\n`;
html = html.replace('<script id="qs-credits">', head + '<script id="qs-credits">');
if (only) {
  /* one game's file: only that game's music pack and the winner song, to keep it small */
  const src = fs.readdirSync(path.join(DIR, 'boards')).map(b => read('boards/' + b)).find(t => t.includes("'" + only + "'")) || '';
  const pack = (/music:\s*'([a-z]+)'/.exec(src) || [])[1] || 'gameshow', keepWin = pack === 'silly' ? 'mus-win-silly' : 'mus-win-epic';
  for (const k of Object.keys(assets)) if (/\/mus-/.test(k) && !k.includes('/mus-' + pack + '-') && !k.includes('/' + keepWin + '.')) {
    html = html.replace(JSON.stringify(k) + ':' + JSON.stringify(assets[k]) + ',', '').replace(',' + JSON.stringify(k) + ':' + JSON.stringify(assets[k]), '');
  }
  html = html.replace(/<script id="qs-bank">[\s\S]*?<\/script>\s*/, '');
  html = html.replace('<script id="qs-main">', () => `<script id="qs-only">window.QS_ONLY = (window.QS_BOARDS || []).find(b => b.id === ${JSON.stringify(only)}); window.QS_JUST_PLAY = true;</script>\n<script id="qs-main">`);
}
fs.writeFileSync(out, html);
console.log(out, (fs.statSync(out).size / 1048576).toFixed(1) + ' MB,', Object.keys(assets).length, 'files inside');
