import { expect, test } from '@playwright/test'

test('search and sharing basics are in the built page', async ({ page, request }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Paul Jor | Full-Stack Developer in Davao City, Philippines')
  const description = await page.locator('meta[name="description"]').getAttribute('content')
  expect(description.length).toBeLessThanOrEqual(160)
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1)
  const person = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
  expect(person['@type']).toBe('Person')
  await expect(page.getByRole('heading', { level: 1 })).toContainText("Hi, I'm Paul Jor")
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://pauljor.pages.dev/')
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://pauljor.pages.dev/img/og.jpg')
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://pauljor.pages.dev/sitemap.xml')
  expect(await (await request.get('/sitemap.xml')).text()).toContain('<loc>https://pauljor.pages.dev/</loc>')
  expect((await request.get('/img/og.jpg')).headers()['content-type']).toBe('image/jpeg')
})
