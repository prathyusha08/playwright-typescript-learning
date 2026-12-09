import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Test folder
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Number of workers
  workers: process.env.CI ? 1 : undefined,

  // Folder for screenshots, videos and traces
  outputDir: 'test-results',

  // Execution reports
  reporter: [
    ['list'],

    ['html', {
      outputFolder: 'playwright-report',
      open: 'never'
    }],

    ['junit', {
      outputFile: 'execution-logs/results.xml'
    }]
  ],

  // Common browser settings
  use: {

    // Capture screenshot for every test
    screenshot: 'on',

    // Record video for every test
    video: 'on',

    // Capture complete execution trace
    trace: 'on',

  },

  // Browser configurations
  projects: [

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

  ],

});