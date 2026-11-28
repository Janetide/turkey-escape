// Headless autoplay test driver: loads the game with ?autoplay=1 and prints the
// scripted bot's outcome and the idle player's outcome (dev tooling).
import { execFileSync } from 'node:child_process';

const CHROME = '/home/hatch/.cache/ms-playwright/chromium-1187/chrome-linux/chrome';
const out = execFileSync(CHROME, [
  '--headless=new', '--disable-gpu', '--no-sandbox',
  '--virtual-time-budget=15000',
  '--dump-dom', 'http://localhost:8123/index.html?autoplay=1',
], { encoding: 'utf8', timeout: 90000, maxBuffer: 10 * 1024 * 1024 });
const m = out.match(/<div id="autoplay-result">([^<]*)<\/div>/);
if (!m || !m[1]) {
  console.log('AUTOPLAY RESULT NOT FOUND');
  console.log(out.slice(0, 2000));
  process.exit(1);
}
console.log('AUTOPLAY', m[1]);
