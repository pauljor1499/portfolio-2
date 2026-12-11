import { expect, test } from '@playwright/test'

test('experience shows a few roles until asked for more', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#resume')
  const roles = section.getByText('Professional Experience').locator('..').locator('.mantine-Timeline-item')

  await expect(roles).toHaveCount(2)
  await expect(roles.first().locator('li')).toHaveCount(3)

  await section.getByRole('button', { name: 'See more' }).click()
  await expect(roles).toHaveCount(6)
  await expect(roles.first().locator('li')).toHaveCount(7)

  await section.getByRole('button', { name: 'See less' }).click()
  await expect(roles).toHaveCount(2)
  await expect(section.getByText('Professional Experience')).toBeInViewport()
})
