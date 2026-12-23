// Writes the finished page into dist/index.html, so content shows even if JavaScript is slow or off.
import { readFile, writeFile } from 'node:fs/promises'
const { render, site } = await import('../.ssr/entry-server.js')
const html = await readFile('dist/index.html', 'utf8')
if (!html.includes('<!--app-->')) throw new Error('Placeholder <!--app--> not found in dist/index.html')
await writeFile('dist/index.html', html
  .replace('<!--app-->', () => render())
  // Apps such as WhatsApp and LinkedIn need the full address of the share image.
  .replaceAll('content="/share.png"', `content="${site}/share.png"`)
  .replace('<!--address-->', site ? `<link rel="canonical" href="${site}/" /><meta property="og:url" content="${site}/" />` : ''))
if (!site) console.log('Note: add your website address as "site" in src/config/links.ts before sharing the link, so the share image shows.')
