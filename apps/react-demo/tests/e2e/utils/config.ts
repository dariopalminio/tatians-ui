const BROWSERS = ['chromium', 'firefox', 'webkit'] as const;
type BrowserName = (typeof BROWSERS)[number];

function readBrowser(): BrowserName {
  const value = process.env.E2E_BROWSER || 'chromium';
  const browser = BROWSERS.find((name) => name === value);
  if (!browser) {
    throw new Error(`E2E_BROWSER="${value}" no es válido. Usa ${BROWSERS.join(', ')}.`);
  }
  return browser;
}

export const config = {
  browser: readBrowser(),
  baseUrl: process.env.BASE_URL || 'http://localhost:5173',
  headless: process.env.HEADLESS !== 'false',
  slowMo: Number(process.env.SLOWMO) || 0,
  timeout: Number(process.env.TIMEOUT) || 30000,
};
