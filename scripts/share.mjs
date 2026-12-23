// Makes public/share.png (the picture shown when the site's link is shared) from the hero's own text and photo.
// Run with: npm run share
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
const data = async (path, type) => `data:${type};base64,${(await readFile(path)).toString('base64')}`
const font = async (name, weight) => `@font-face{font-family:${name};font-weight:${weight};src:url(${await data(`node_modules/@fontsource/${name.toLowerCase()}/files/${name.toLowerCase()}-latin-${weight}-normal.woff2`, 'font/woff2')})}`
const html = `<style>${await font('Gabarito', 700)}${await font('Figtree', 500)}${await font('Figtree', 600)}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;position:relative;overflow:hidden;color:#14182B;font-family:Figtree;background-color:#F5F7FB;
background-image:linear-gradient(to right,rgb(20 24 43/.05) 1px,transparent 1px),linear-gradient(rgb(20 24 43/.05) 1px,transparent 1px);background-size:24px 24px}
.text{position:absolute;left:72px;top:188px}
.hi{font-weight:600;font-size:30px;color:#2F4BDE;margin-bottom:18px}
h1{font:700 86px/1 Gabarito;letter-spacing:-.02em;white-space:nowrap}
.arch{position:absolute;right:72px;bottom:0;width:430px;height:500px;border-radius:215px 215px 0 0;background:#2F4BDE}
img{position:absolute;right:72px;bottom:0;width:430px;height:560px;object-fit:cover;object-position:50% 0}
.tag{position:absolute;font-weight:500;font-size:23px;padding:12px 22px;border-radius:10px}
</style><div class="arch"></div><img src="${await data('src/assets/img/me-cutout-lg.webp', 'image/webp')}">
<div class="text"><p class="hi">Hi, I'm Harsh Vardhan Jangid</p><h1>I design it.<br>Then I build it.</h1></div>
<span class="tag" style="right:398px;bottom:118px;background:#FFC94A;transform:rotate(-4deg)">Product Designer</span>
<span class="tag" style="right:40px;bottom:46px;background:#FF8FC0;transform:rotate(4deg)">UI/UX Designer</span>`
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: 'public/share.png' })
await browser.close()
