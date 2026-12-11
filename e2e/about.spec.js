import { expect, test } from '@playwright/test'

test('profile photo is square and no wider than its frame', async ({ page }) => {
  await page.goto('/')
  const box = await page.locator('.photo-frame img').boundingBox()
  expect(box.width).toBeLessThanOrEqual(280)
  expect(Math.round(box.height)).toBe(Math.round(box.width))
})
