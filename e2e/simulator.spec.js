import { expect, test } from '@playwright/test'
import { button, chip, layer, logEntries, openSimulator, saved, status, stepToEnd } from './helpers.js'

test('opens from the nav and returns to a section', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('banner').getByRole('link', { name: 'How It Works' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'How Web Development Works' })).toBeFocused()
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(0, 0, 0)')
  await page.getByRole('banner').getByRole('link', { name: 'Projects' }).click()
  await expect(page.getByRole('heading', { name: 'My Projects' })).toBeInViewport()
})

test('shows the simulated notice', async ({ page }) => {
  await openSimulator(page)
  await expect(page.getByText('Simulation: nothing is sent or saved')).toBeVisible()
})

test('selected technologies appear in their layers', async ({ page }) => {
  await openSimulator(page)
  await button(page, 'Build a Full-Stack Application').click()
  for (const name of ['React', 'Python', 'FastAPI', 'PostgreSQL']) await chip(page, name).click()
  await expect(layer(page, 'Client / Frontend')).toContainText('React')
  await expect(layer(page, 'API / Backend')).toContainText('FastAPI')
  await expect(layer(page, 'Database')).toContainText('PostgreSQL')
  await expect(layer(page, 'Testing')).toContainText('Nothing selected')
  for (const text of ['HTTP request', 'JSON response', 'Query', 'Result']) {
    await expect(page.getByRole('region', { name: 'Your architecture' })).toContainText(text)
  }
})

test('blocks run and offers a fix', async ({ page }) => {
  await openSimulator(page)
  await chip(page, 'Node.js').click()
  await expect(page.getByText('FastAPI is a Python framework', { exact: false })).toBeVisible()
  await expect(page.getByText('Replaced Python with Node.js', { exact: false })).toBeVisible()
  await expect(button(page, 'Run')).toBeDisabled()
  await expect(button(page, 'Add task')).toBeDisabled()
  await button(page, 'Switch to Python').click()
  await expect(button(page, 'Run')).toBeEnabled()
})

test('suggestions do not block, a missing database does', async ({ page }) => {
  await openSimulator(page)
  await chip(page, 'Playwright').click()
  await expect(page.getByText('1 suggestion')).toBeVisible()
  await expect(button(page, 'Run')).toBeEnabled()
  await chip(page, 'PostgreSQL').click()
  await expect(page.getByText('There is no database', { exact: false })).toBeVisible()
  await expect(button(page, 'Run')).toBeDisabled()
})

test('opens and closes component details', async ({ page }) => {
  await openSimulator(page)
  await button(page, 'About FastAPI').click()
  const dialog = page.getByRole('dialog')
  for (const text of ['What it does', 'Why it is needed', 'If it is removed', 'Works with', 'Alternatives in my stack', 'Express.js']) {
    await expect(dialog).toContainText(text, { ignoreCase: true })
  }
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('adding a task updates the list and log', async ({ page }) => {
  await openSimulator(page)
  await button(page, 'Add task').click()
  await expect(status(page)).toHaveText('Step 1 of 8: Enter task')
  await expect(layer(page, 'Client / Frontend')).toHaveAttribute('data-active', 'true')
  await expect(status(page)).toHaveText('Step 2 of 8: HTTP POST')
  await expect(page.getByTestId('packet')).toHaveCount(1)
  await expect(saved(page)).toHaveCount(0)
  await expect(status(page)).toHaveText('Step 8 of 8: Update screen', { timeout: 20000 })
  await expect(saved(page)).toHaveText(['Buy milk'])
  await expect(logEntries(page)).toHaveCount(8)
  await expect(page.getByTestId('step-area')).toHaveText([
    'Client / Frontend',
    'Client / Frontend → API / Backend',
    'API / Backend',
    'API / Backend → Database',
    'Database',
    'Database → API / Backend',
    'API / Backend → Client / Frontend',
    'Client / Frontend',
  ])
  await expect(page.getByRole('log')).toContainText('INSERT INTO tasks')
  await expect(page.locator('[data-earned]')).toContainText(['First request'])
})

test('demo app can be shown as a desktop, a tablet or a phone', async ({ page }) => {
  await openSimulator(page)
  const device = page.getByTestId('device')
  const panel = page.getByRole('region', { name: 'Task Manager (demo app)' })
  await expect(device).toHaveClass(/is-desktop/)
  for (const name of ['Tablet', 'Phone']) {
    await panel.getByText(name, { exact: true }).click()
    await expect(device).toHaveClass(new RegExp(`is-${name.toLowerCase()}`))
  }
  await stepToEnd(page)
  await expect(saved(page)).toHaveText(['Buy milk'])
})

test('demo app shows loading only while a task is on its way', async ({ page }) => {
  await openSimulator(page)
  const pending = page.getByTestId('pending')
  const step = button(page, 'Step')
  await expect(pending).toHaveCount(0)
  await step.click()
  await expect(pending).toContainText('Buy milk')
  await expect(pending).toContainText('Sending…')
  await step.click()
  await step.click()
  await expect(pending).toContainText('Checking…')
  // Paused, so nothing may be moving inside the app.
  const moving = () =>
    page.getByTestId('device').evaluate((el) => el.getAnimations({ subtree: true }).filter((a) => a.playState === 'running' && a.effect.getTiming().iterations === Infinity).length)
  await expect.poll(moving).toBe(0)
  await button(page, 'Resume').click()
  await expect.poll(moving).toBeGreaterThan(0)
  await expect(pending).toHaveCount(0, { timeout: 15000 })
  await expect(saved(page)).toHaveText(['Buy milk'])
})

test('pause, resume, step and reset', async ({ page }) => {
  await openSimulator(page)
  await button(page, 'Run').click()
  await button(page, 'Pause').click()
  await expect(status(page)).toHaveText('Step 1 of 8: Enter task (paused)')
  await page.waitForTimeout(2200)
  await expect(status(page)).toHaveText('Step 1 of 8: Enter task (paused)')
  await button(page, 'Step').click()
  await expect(status(page)).toHaveText('Step 2 of 8: HTTP POST (paused)')
  await button(page, 'Resume').click()
  await expect(status(page)).toHaveText('Step 3 of 8: Validate', { timeout: 4000 })
  await button(page, 'Reset').click()
  await expect(status(page)).toHaveText('Ready')
  await expect(logEntries(page)).toHaveCount(0)
  await expect(saved(page)).toHaveCount(0)
})

test('same input gives the same log and makes no requests', async ({ page }) => {
  await openSimulator(page)
  await page.waitForLoadState('networkidle')
  const requests = []
  page.on('request', (request) => requests.push(request.url()))
  const logOf = async () => {
    await stepToEnd(page)
    const text = await page.getByRole('log').textContent()
    await button(page, 'Reset').click()
    return text
  }
  const first = await logOf()
  expect(await logOf()).toBe(first)
  expect(requests).toEqual([])
})

test('rejects an empty title', async ({ page }) => {
  await openSimulator(page)
  await page.getByLabel('New task').fill('   ')
  await stepToEnd(page)
  await expect(page.getByRole('log')).toContainText('400 Bad Request')
  await expect(page.getByRole('alert').filter({ hasText: 'Title is required' })).toBeVisible()
  await expect(saved(page)).toHaveCount(0)
})

test('walks the eight lifecycle stages', async ({ page }) => {
  await openSimulator(page)
  const section = page.getByRole('region', { name: 'From idea to running product' })
  const titles = ['Frontend Development', 'Backend Development', 'Database Design', 'API Integration', 'Testing and Quality Assurance', 'Containerization', 'CI/CD', 'Deployment']
  for (const [i, title] of titles.entries()) {
    if (i > 0) await section.getByRole('button', { name: 'Next stage' }).click()
    await expect(section.getByRole('heading', { level: 3 })).toHaveText(title)
    await expect(section).toContainText('What it adds:')
  }
  await expect(section.getByRole('button', { name: 'Next stage' })).toBeDisabled()
})

test('recipes, challenges and badges', async ({ page }) => {
  await openSimulator(page)
  await button(page, 'Vue + Express').click()
  await expect(layer(page, 'API / Backend')).toContainText('Express.js')
  await expect(page.getByText('Example stack')).toBeVisible()
  await button(page, 'Angular + NestJS').click()
  await expect(page.getByText('used at work (Strongwill)', { exact: false })).toBeVisible()

  await button(page, 'Build a Full-Stack Application').click()
  await expect(page.getByText('Not there yet')).toBeVisible()
  for (const name of ['React', 'Python', 'PostgreSQL']) await chip(page, name).click()
  await expect(page.getByText('✓ Challenge complete')).toBeVisible()
  await expect(page.getByText('1 of 7 badges')).toBeVisible()
  await stepToEnd(page)
  await expect(page.getByText('2 of 7 badges')).toBeVisible()

  await button(page, 'Random challenge').click()
  await expect(page.getByText('Not there yet')).toBeVisible()
})
