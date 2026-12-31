import { defineConfig, devices } from '@playwright/test'

// Two kinds of test in one runner: `rules` checks the sums and the links with no browser,
// and phone and desktop click through the real built site. `parked` keeps reports that are
// written but not published working.
//
// NOXUS_CHROMIUM points at a browser that is already installed, for machines that can't
// download one.

const executablePath = process.env.NOXUS_CHROMIUM || undefined

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: { baseURL: 'http://localhost:4174', launchOptions: { executablePath } },
  projects: [
    { name: 'rules', testMatch: 'rules.spec.ts' },
    { name: 'parked', testMatch: 'parked.spec.ts', use: { ...devices['Pixel 7'], baseURL: 'http://localhost:4175' } },
    { name: 'phone', testMatch: /(site|toys|isekai|driving).spec.ts/, use: { ...devices['Pixel 7'] } },
    { name: 'desktop', testMatch: /(site|toys|isekai|driving).spec.ts/, use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: [
    { command: 'npx vite preview --port 4174 --strictPort', url: 'http://localhost:4174', reuseExistingServer: false },
    // Parked reports only open in development, so their tests run there.
    { command: 'npx vite --port 4175 --strictPort', url: 'http://localhost:4175', reuseExistingServer: false },
  ],
})
