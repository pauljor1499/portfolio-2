import { expect, test } from '@playwright/test'
import { button, logEntries, openSimulator, status } from './helpers.js'

// Moves focus with Tab only, then presses a key: no mouse is used.
async function tabTo(page, locator) {
  for (let i = 0; i < 150; i++) {
    await page.keyboard.press('Tab')
    if (await locator.evaluate((element) => element === document.activeElement)) return
  }
  throw new Error(`Tab never reached ${locator}`)
}

test('full flow with the keyboard', async ({ page }) => {
  await openSimulator(page)

  await tabTo(page, button(page, 'Vue + Express'))
  await page.keyboard.press('Enter')
  await expect(button(page, 'Vue + Express')).toHaveAttribute('aria-pressed', 'true')

  await tabTo(page, button(page, 'About Express.js'))
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(button(page, 'About Express.js')).toBeFocused()

  await tabTo(page, page.getByLabel('New task'))
  await page.keyboard.press('Enter')
  await expect(status(page)).toContainText('Step 1 of 8')

  // Pause and Step sit before the form, so go back to them.
  await shiftTabTo(page, button(page, 'Pause'))
  await page.keyboard.press('Enter')
  await expect(status(page)).toContainText('(paused)')
  await shiftTabTo(page, button(page, 'Step'))
  await page.keyboard.press('Enter')
  await expect(logEntries(page)).not.toHaveCount(1)
})

async function shiftTabTo(page, locator) {
  for (let i = 0; i < 150; i++) {
    await page.keyboard.press('Shift+Tab')
    if (await locator.evaluate((element) => element === document.activeElement)) return
  }
  throw new Error(`Shift+Tab never reached ${locator}`)
}
