// Copies the web game into www/ for the iOS app, with app-only settings.
// The website (GitHub Pages) keeps using the files at the repo root unchanged.
import {cpSync, rmSync, mkdirSync, writeFileSync} from 'node:fs';

const out = 'www';
rmSync(out, {recursive: true, force: true});
mkdirSync(out);
for (const f of ['index.html', 'items.js', 'story1.js', 'story2.js', 'story3.js', 'story4.js', 'favicon.ico', 'manifest.webmanifest']) {
  cpSync(f, `${out}/${f}`);
}
cpSync('assets', `${out}/assets`, {recursive: true});
cpSync('icons', `${out}/icons`, {recursive: true});

// App pacing: Henry replies at the in-story time (with a notification);
// "Continue now" appears after the player has waited 2 minutes.
writeFileSync(`${out}/config.js`, 'window.CFG={realtime:true,skip:false,skipAfter:120000};\n');
console.log('www/ ready');
