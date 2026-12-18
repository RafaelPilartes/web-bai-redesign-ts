// Records a short tour: first-visit opening, card flip on scroll, card swap (page tint),
// card comparison, and the BAI Directo payment flow. Scrolls with the wheel so Lenis and
// ScrollTrigger behave as they do for a person. Writes WebM and, with ffmpeg, MP4.
// Usage (preview or dev server running): node scripts/record-tour.mjs [outDir] [baseUrl]
import { execFileSync } from 'node:child_process'
import { mkdir, rename } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const outDir = process.argv[2] ?? 'captures/phase-1'
const baseUrl = process.argv[3] ?? 'http://127.0.0.1:5195'
await mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })

async function wheel(page, distance, step = 60, pause = 22) {
  for (let d = 0; d < Math.abs(distance); d += step) {
    await page.mouse.wheel(0, Math.sign(distance) * step)
    await page.waitForTimeout(pause)
  }
}
async function glide(page, from, to, steps = 30) {
  for (let i = 0; i <= steps; i++) {
    await page.mouse.move(from[0] + ((to[0] - from[0]) * i) / steps, from[1] + ((to[1] - from[1]) * i) / steps)
    await page.waitForTimeout(16)
  }
}

for (const vp of [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'mobile-390', width: 390, height: 844 },
]) {
  const mobile = vp.width < 500
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    recordVideo: { dir: outDir, size: { width: vp.width, height: vp.height } },
  })
  const page = await context.newPage()
  await page.goto(`${baseUrl}/?full`, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(3600) // the opening plays on the first visit
  if (!mobile) await glide(page, [900, 400], [1250, 620], 40)
  await page.waitForTimeout(600)
  await wheel(page, mobile ? 1250 : 1150, 50, 26) // the card turns, the cards copy arrives
  await page.waitForTimeout(900)
  for (const name of ['Kamba Visa Pré-Pago', 'Débito Multicaixa', 'FLEX Combustível']) {
    await page.getByRole('button', { name }).first().click()
    await page.waitForTimeout(1500)
  }
  await wheel(page, mobile ? 2600 : 2200, 80, 20)
  await page.waitForTimeout(800)

  await page.goto(`${baseUrl}/particulares?full&nointro#cartoes`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1800)
  await page.locator('fieldset label', { hasText: 'Crédito' }).click()
  await page.waitForTimeout(1100)
  await page.locator('fieldset label', { hasText: 'Todos' }).click()
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: /^Kamba/ }).click()
  await page.waitForTimeout(1300)
  const boxes = page.locator('input[type=checkbox]')
  await boxes.nth(0).check()
  await boxes.nth(2).check()
  await page.waitForTimeout(500)
  await wheel(page, mobile ? 2100 : 1100, 60, 22)
  await page.waitForTimeout(1400)

  await page.goto(`${baseUrl}/bai-directo?full&nointro`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2000)
  await wheel(page, mobile ? 4200 : 4000, 40, 26) // the payment happens step by step
  await page.waitForTimeout(1200)

  const video = page.video()
  await context.close()
  const webm = join(outDir, `tour-${vp.name}.webm`)
  await rename(await video.path(), webm)
  try {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '22', '-movflags', '+faststart', webm.replace('.webm', '.mp4')])
  } catch {
    console.log('ffmpeg not available: kept WebM only')
  }
  console.log('recorded', webm)
}
await browser.close()
