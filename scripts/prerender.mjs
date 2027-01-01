// After `vite build`, write each rendered page into its HTML file in dist/ so text shows before any JS runs.
import { readFile, writeFile, rm } from 'node:fs/promises';

const { pages } = await import('../dist-ssr/entry-server.js');
const marker = '<div id="root"></div>';
for (const [name, render] of Object.entries(pages)) {
  const file = new URL(`../dist/${name}`, import.meta.url);
  const html = await readFile(file, 'utf8');
  if (!html.includes(marker)) throw new Error(`prerender: #root placeholder not found in dist/${name}`);
  const appHtml = render();
  if (!appHtml.includes('<h1')) throw new Error(`prerender: rendered HTML for ${name} has no <h1>, refusing to write`);
  await writeFile(file, html.replace(marker, () => `<div id="root">${appHtml}</div>`));
  console.log(`prerender: wrote ${appHtml.length} chars of HTML into dist/${name}`);
}
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });
