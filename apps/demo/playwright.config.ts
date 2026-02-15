import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Directorio donde están tus tests (ya está bien)
  testDir: './e2e',
  
  // Global timeout settings
  timeout: 30000, // 30 seconds per test
  
  // Limit workers to avoid overwhelming the dev server
  workers: process.env.CI ? 1 : undefined,
  
  // Retry failed tests
  retries: process.env.CI ? 2 : 0,
  
  // ✅ REPORTER: HTML dentro de e2e/playwright-report
  reporter: [
    ['html', { outputFolder: 'e2e/playwright-report' }],
    ['json', { outputFile: 'e2e/test-results/results.json' }],
    ['junit', { outputFile: 'e2e/test-results/junit.xml' }],
  ],
  
  // ✅ OUTPUT: Traces, screenshots, videos en e2e/test-results
  outputDir: 'e2e/test-results',
  
  // ✅ SNAPSHOTS: Para testing visual en e2e/snapshots
  snapshotDir: 'e2e/snapshots',
  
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
    reuseExistingServer: true, // Always reuse server in dev
    timeout: 120000, // 2 minutes to start the server
    stdout: 'pipe',
    stderr: 'pipe',
  },
});