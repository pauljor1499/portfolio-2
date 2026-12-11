import { readdirSync, readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { openSimulator } from './helpers.js'

test('separate chunk, same dependencies, idle is still', async ({ page }) => {
  const dependencies = Object.keys(JSON.parse(readFileSync('package.json', 'utf8')).dependencies)
  expect(dependencies.sort()).toEqual(['@mantine/core', '@mantine/hooks', '@tabler/icons-react', 'react', 'react-dom'])
  expect(readdirSync('dist/assets').some((file) => /^SimulatorView-.*\.js$/.test(file))).toBe(true)

  const scripts = []
  page.on('request', (request) => scripts.push(request.url()))
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  expect(scripts.some((url) => url.includes('SimulatorView'))).toBe(false)

  await openSimulator(page)
  expect(scripts.some((url) => url.includes('SimulatorView'))).toBe(true)
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)).toBe(0)
})
