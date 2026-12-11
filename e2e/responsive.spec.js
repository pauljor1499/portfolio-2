import { expect, test } from '@playwright/test'
import { button, openSimulator, stepToEnd } from './helpers.js'

for (const width of [360, 768, 1280]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await openSimulator(page)
    const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(await overflow()).toBeLessThanOrEqual(0)
    await stepToEnd(page)
    await button(page, 'Angular + NestJS').click()
    expect(await overflow()).toBeLessThanOrEqual(0)
    // The portfolio navigation still fits with the extra link.
    if (width >= 768) {
      const header = await page.getByRole('banner').boundingBox()
      expect(header.height).toBeLessThan(70)
    }
  })
}
