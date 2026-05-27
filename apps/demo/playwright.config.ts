import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Directorio donde están tus tests (ya está bien)
  testDir: './tests/e2e',
  
  // Global timeout settings
  timeout: 45000, // 45 seconds per test (incluye hooks y teardown)
  
  // Limit workers to avoid overwhelming the dev server
  workers: process.env.CI ? 1 : 2,
  
  // Retry failed tests
  retries: process.env.CI ? 2 : 0,
  
  // ✅ REPORTER: HTML dentro de tests/e2e/playwright-report
  reporter: [
    ['html', { outputFolder: 'tests/e2e/playwright-report' }],
    ['json', { outputFile: 'tests/e2e/test-results/results.json' }],
    ['junit', { outputFile: 'tests/e2e/test-results/junit.xml' }],
  ],
  
  // ✅ OUTPUT: Traces, screenshots, videos en tests/e2e/test-results
  outputDir: 'tests/e2e/test-results',
  
  // ✅ SNAPSHOTS: Para testing visual en tests/e2e/snapshots
  snapshotDir: 'tests/e2e/snapshots',
  
  // ... resto de tu configuración existente
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120000, // 2 minutes to start the server
    stdout: 'pipe',
    stderr: 'pipe',
  },
});