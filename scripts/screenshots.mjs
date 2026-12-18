// Screenshots for the README: real page loads (with the opening sequence), taken after the
// intro and entrance animations have finished. Usage: node scripts/screenshots.mjs [baseUrl]
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'http://127.0.0.1:5195'
const out = 'docs/screenshots'
await mkdir(out, { recursive: true })

// [file, path, section to scroll to (CSS selector, or null for the top), extra wait in ms]
const SHOTS = [
  ['home-hero', '/', null, 0],
  ['home-cards', '/', '#cartoes', 1200],
  ['home-divider', '/', 'section:has([role=slider])', 2600],
  ['home-kwik', '/', 'section:has(svg[aria-label*="KWiK"])', 2600],
  ['bai-directo', '/bai-directo', 'main section:nth-of-type(2)', 2400],
  ['cambio', '/cambio', 'section:has(table)', 1500],
  ['particulares-cards', '/particulares', '#cartoes', 1500],
  ['seguranca', '/seguranca', null, 0],
]
const VIEWPORTS = [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
]

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
for (const [vpName, viewport] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: vpName === 'mobile' ? 2 : 1 })
  for (const [name, path, target, wait] of SHOTS) {
    const page = await ctx.newPage()
    await page.goto(base + path, { waitUntil: 'networkidle' })
    // Opening sequence plus the hero entrance.
    await page.waitForTimeout(6500)
    if (target) {
      const y = await page.locator(target).first().evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
      // Scroll with the wheel so Lenis and ScrollTrigger behave as they do for a person.
      let cur = 0
      // Smooth scrolling keeps gliding after the wheel stops, so settle and correct.
      const goal = y + (target === '#cartoes' ? 2 : -40)
      while (cur < goal - 4) {
        await page.mouse.wheel(0, Math.min(260, goal - cur))
        await page.waitForTimeout(50)
        cur = await page.evaluate(() => scrollY)
      }
      for (let i = 0; i < 6; i++) {
        await page.waitForTimeout(700)
        const diff = goal - (await page.evaluate(() => scrollY))
        if (Math.abs(diff) < 24) break
        await page.mouse.wheel(0, Math.max(-260, Math.min(260, diff)))
      }
      await page.waitForTimeout(1200 + wait)
    }
    await page.screenshot({ path: `${out}/${vpName}-${name}.jpg`, type: 'jpeg', quality: 82 })
    await page.close()
    console.log(vpName, name)
  }
  await ctx.close()
}
await browser.close()
