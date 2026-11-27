import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests',
  timeout: 1800_000, // Exact time = 30 minutes
  expect: {
    timeout: 60_000,
  },
  /**
   * Workers configuration
   * ----------------------
   * Setting workers to 1 ensures:
   * - Tests run sequentially
   * - No parallel execution
   * - Useful for stateful apps
   */
  workers: 1,
  reporter: [
    ['list'],
    ['allure-playwright', { outputFolder: 'allure-results' }]
  ],
  use: {
    headless: false,
    // Deny geolocation by default
    permissions: [],
    viewport: null,   // disables fixed viewport size and uses the browser's default
    baseURL: 'https://app-uat.assetinfinity.io/Asset',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    //...devices['Desktop Chrome'],
    actionTimeout: 240000,   // max time for each action- 4 min
    navigationTimeout: 240000  // max time for navigations - 4 min

  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    /*{
      name: 'edge',
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
      },
    },*/
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
 /*   {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/
  ],
});