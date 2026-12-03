// Print cv/cv.html to public/Arjuanto.pdf with headless Chrome or Edge (`npm run cv`).
// Set CHROME_PATH if the browser isn't in a standard Windows location.
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('build-cv: no Chrome or Edge found; set CHROME_PATH');

const src = new URL('../cv/cv.html', import.meta.url).href;
const out = fileURLToPath(new URL('../public/Arjuanto.pdf', import.meta.url));
const before = existsSync(out) ? statSync(out).mtimeMs : 0;

execFileSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--allow-file-access-from-files', // lets the page load the font files from node_modules
  '--no-pdf-header-footer',
  '--virtual-time-budget=5000',     // wait for the fonts before printing
  `--print-to-pdf=${out}`,
  src,
], { stdio: 'ignore' });

if (!existsSync(out) || statSync(out).mtimeMs === before) throw new Error('build-cv: PDF was not written');
console.log(`build-cv: wrote ${out}`);
