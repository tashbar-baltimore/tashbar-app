#!/usr/bin/env node
/* Builds Quiz Showdown as ONE html file that can be emailed and opened with no internet:
   every script and the style sheet are put inside, and every picture, sound and song is put inside as data.
   Use: node tools/quiz-show/build.js [out.html]   (default: Quiz-Showdown.html in the current folder) */
'use strict';
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '../../v2/app/games/quiz-show');
const out = process.argv[2] || 'Quiz-Showdown.html';
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const safe = js => js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const MIME = {'.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.png':'image/png', '.webp':'image/webp', '.mp3':'audio/mpeg', '.svg':'image/svg+xml'};

const assets = {};
for (const sub of ['media/pics', 'media/sounds', 'media/music']) {
  for (const f of fs.readdirSync(path.join(DIR, sub)).sort()) {
    const m = MIME[path.extname(f).toLowerCase()]; if (!m) continue;
    assets[sub + '/' + f] = 'data:' + m + ';base64,' + fs.readFileSync(path.join(DIR, sub, f)).toString('base64');
  }
}
let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, f) => '<style>\n' + read(f) + '\n</style>');
html = html.replace(/<script id="([^"]+)" src="([^"]+)"><\/script>/g, (_, id, f) => `<script id="${id}">\n${safe(read(f))}\n</script>`);
const head = `<script id="qs-assets">window.ASSETS = ${safe(JSON.stringify(assets))};\nwindow.R = p => window.ASSETS[p] || p;</script>\n`;
html = html.replace('<script id="qs-credits">', head + '<script id="qs-credits">');
fs.writeFileSync(out, html);
console.log(out, (fs.statSync(out).size / 1048576).toFixed(1) + ' MB,', Object.keys(assets).length, 'files inside');
