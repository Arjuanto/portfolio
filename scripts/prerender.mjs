// After `vite build`, write the rendered page into dist/index.html so text shows before any JS runs.
import { readFile, writeFile, rm } from 'node:fs/promises';

const { render } = await import('../dist-ssr/entry-server.js');
const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error('prerender: #root placeholder not found in dist/index.html');
const appHtml = render();
if (!appHtml.includes('<h1')) throw new Error('prerender: rendered HTML has no <h1>, refusing to write');
await writeFile(file, html.replace(marker, `<div id="root">${appHtml}</div>`));
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });
console.log(`prerender: wrote ${appHtml.length} chars of HTML into dist/index.html`);
