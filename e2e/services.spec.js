import { expect, test } from '@playwright/test'

test('services are listed and lead to contact', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('banner').getByRole('link', { name: 'Services' }).click()
  const section = page.locator('#services')
  await expect(section.getByRole('heading', { level: 3 })).toHaveCount(6)
  await section.getByRole('link', { name: 'Get in touch' }).click()
  await expect(page.getByRole('heading', { name: 'Reach me at' })).toBeInViewport()
})

for (const width of [360, 768, 1280]) {
  test(`services and navbar fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    const widest = await page.locator('#services *').evaluateAll((all) => Math.max(...all.map((el) => el.getBoundingClientRect().right)))
    expect(widest).toBeLessThanOrEqual(width)
    expect((await page.getByRole('banner').boundingBox()).height).toBeLessThan(70)
  })
}
