import { expect } from '@playwright/test'

export async function openSimulator(page) {
  await page.goto('/#how-it-works')
  await expect(page.getByRole('heading', { level: 1, name: 'How Web Development Works' })).toBeVisible()
}

export const status = (page) => page.getByTestId('step-status')
export const chip = (page, name) => page.getByRole('region', { name: 'Technologies' }).getByRole('button', { name, exact: true })
export const layer = (page, name) => page.getByRole('group', { name, exact: true }).and(page.locator('[data-layer]'))
export const saved = (page) => page.getByRole('list', { name: 'Saved tasks' }).getByRole('listitem')
export const logEntries = (page) => page.getByRole('log').getByRole('listitem')
export const button = (page, name) => page.getByRole('button', { name, exact: true })

// Steps through a whole run without waiting for the timer.
export async function stepToEnd(page) {
  await button(page, 'Step').click()
  while (/paused/.test(await status(page).textContent())) await button(page, 'Step').click()
}
