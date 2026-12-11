import { defineConfig } from '@playwright/test'

// Runs against a production build, in the locally installed Chrome (no browser download).
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4173', channel: 'chrome' },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort --open false',
    url: 'http://localhost:4173',
    reuseExistingServer: false,
    timeout: 120000,
  },
})
