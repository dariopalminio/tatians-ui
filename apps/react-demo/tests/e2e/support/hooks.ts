import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from '@playwright/test';
import { PlaywrightWorld } from './world';

// ❌ Incorrecto para ESM
//import { config } from '../utils/config';
// ✅ Correcto para ESM (usa extensión .js, aunque el archivo sea .ts)
import { config } from '../utils/config.js';

const browserTypes = { chromium, firefox, webkit };

// The first launch of Firefox can take longer than the 5 s that Cucumber allows by default.
const LAUNCH_TIMEOUT = 30000;

// ── Global setup (runs once before ALL scenarios) ──────────────────────────
BeforeAll(async function () {
  // WARNING: `this` is NOT a World instance here — no page/browser access
  console.log(`[e2e] Navegador: ${config.browser}`); // once per worker
});

// ── Per-scenario setup (runs before EACH scenario) ─────────────────────────
Before({ timeout: LAUNCH_TIMEOUT }, async function (this: PlaywrightWorld) {
  this.browser = await browserTypes[config.browser].launch({
    headless: config.headless,
    slowMo: config.slowMo,
  });
  this.context = await this.browser.newContext({
    baseURL: config.baseUrl,
    viewport: { width: 1280, height: 720 },
  });
  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(config.timeout);
});

// ── Per-scenario teardown (runs after EACH scenario) ───────────────────────
After(async function (this: PlaywrightWorld, scenario) {
  try {
    if (scenario.result?.status === Status.FAILED && this.page) {
      const screenshot = await this.page.screenshot({ fullPage: true });
      this.attach(screenshot, 'image/png');
    }
  } finally {
    // Closes the page and the context too. Closing them first makes WebKit hang at times.
    await this.browser?.close();
  }
});

// ── Global teardown (runs once after ALL scenarios) ────────────────────────
AfterAll(async function () {
  // WARNING: `this` is NOT a World instance here
});
