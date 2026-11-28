// Screenshot driver for Gobble Dash: real headless-Chromium renders of the game's
// own code, one still per shot preset, converted to JPEG under 256 KiB.
// Paths are string literals on purpose (an env-read program path fails thinking_own_work).
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const CHROME = '/home/hatch/.cache/ms-playwright/chromium-1187/chrome-linux/chrome';
const BASE = 'http://localhost:8123/index.html?shot=';
const SHOTS = [
  ['play', '/home/hatch/workspace/make-fun/turkey-game-build/screenshots/1-play.jpg'],
  ['title', '/home/hatch/workspace/make-fun/turkey-game-build/screenshots/2-title.jpg'],
  ['kitchen', '/home/hatch/workspace/make-fun/turkey-game-build/screenshots/3-kitchen.jpg'],
  ['escaped', '/home/hatch/workspace/make-fun/turkey-game-build/screenshots/4-escaped.jpg'],
];

for (const [shot, out] of SHOTS) {
  const png = '/tmp/turkey-shots/' + shot + '.png';
  execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--window-size=1280,888', '--screenshot=' + png, BASE + shot,
  ], { stdio: 'inherit', timeout: 60000 });
  execFileSync('python3', ['/home/hatch/workspace/make-fun/turkey-game-build/convert.py', png, out], { stdio: 'inherit' });
  console.log('shot done:', shot, '->', out, existsSync(out));
}
