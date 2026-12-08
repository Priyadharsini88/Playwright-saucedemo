const { defineConfig, devices } = require('@playwright/test');
const { baseURL } = require('./config/app-config');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Retry flaky failures in CI, but fail immediately during local development.
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  reporter: process.env.CI ? [['html', { open: 'never' }], ['list']] : 'html',
  use: {
    baseURL,
    // Show the browser locally, but keep CI compatible with display-less runners.
    headless: !!process.env.CI,
    // Keep failure evidence while avoiding extra artifacts for passing tests.
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  // Add browser projects here to expand cross-browser coverage.
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          // Prevent Chrome password-manager prompts from obscuring UI checks.
          args: [
            '--disable-features=PasswordLeakDetection,PasswordCheck,PasswordManagerOnboarding',
            '--password-store=basic',
          ],
        },
      },
    },

    //{
      //name: 'firefox',
      //use: { ...devices['Desktop Firefox'] },
    //},

    //{
     // name: 'webkit',
      //use: { ...devices['Desktop Safari'] },
    //},
  ],
});

