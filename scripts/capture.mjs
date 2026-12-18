// Section-by-section screenshots of every page at 1440 and 390 px, plus console errors.
// Each <section> is scrolled into view with the wheel (so Lenis, ScrollTrigger and reveals
// behave as they do for a person) and captured at viewport size.
// Usage (dev server running): node scripts/capture.mjs [outDir] [baseUrl] [pageFilter]
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const outDir = process.argv[2] ?? 'captures/phase-1'
const baseUrl = process.argv[3] ?? 'http://127.0.0.1:5194'
const only = process.argv[4]
await mkdir(outDir, { recursive: true })

const pages = [
  ['home', '/'],
  ['particulares', '/particulares'],
  ['bai-directo', '/bai-directo'],
  ['transferencias', '/transferencias'],
  ['empresas', '/empresas'],
  ['cambio', '/cambio'],
  ['seguranca', '/seguranca'],
  ['apoio', '/apoio'],
  ['termos', '/termos'],
  ['home-en', '/en'],
].filter(([name]) => !only || only.split(',').includes(name))

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const errors = []

async function wheelTo(page, target, step) {
  for (let guard = 0; guard < 400; guard++) {
    const y = await page.evaluate(() => window.scrollY)
    const delta = target - y
    if (Math.abs(delta) < 4) break
    await page.mouse.wheel(0, Math.sign(delta) * Math.min(step, Math.abs(delta)))
    await page.waitForTimeout(45)
  }
}

for (const vp of [
  { name: '1440', width: 1440, height: 900, mobile: false },
  { name: '390', width: 390, height: 844, mobile: true },
]) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.mobile ? 2 : 1 })
  for (const [name, path] of pages) {
    const page = await context.newPage()
    page.on('console', (m) => m.type() === 'error' && errors.push(`${vp.name} ${name}: ${m.text()}`))
    page.on('pageerror', (e) => errors.push(`${vp.name} ${name}: ${e.message}`))
    await page.goto(`${baseUrl}${path}?nointro&full`, { waitUntil: 'networkidle' })
    await page.waitForFunction(() => window.__sceneReady === true || !document.querySelector('[data-card-stage]'), null, { timeout: 30000 }).catch(() => {})
    await page.mouse.move(vp.width * 0.62, vp.height * 0.42)
    await page.waitForTimeout(1600)
    const tops = await page.evaluate(() => [...document.querySelectorAll('main section, footer')].map((s) => Math.round(s.getBoundingClientRect().top + window.scrollY)))
    let i = 0
    for (const top of tops) {
      await wheelTo(page, Math.max(0, top - (i === 0 ? 0 : 60)), vp.height * 0.5)
      await page.waitForTimeout(1500)
      await page.screenshot({ path: join(outDir, `${vp.name}-${name}-${String(i).padStart(2, '0')}.png`) })
      i++
    }
    await page.close()
  }
  await context.close()
}
await browser.close()
console.log(errors.length ? errors.join('\n') : 'no console errors')
