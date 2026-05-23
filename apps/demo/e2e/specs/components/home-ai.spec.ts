import { test, expect } from '@playwright/test';
import { gotoWithRetry } from '../../utils/navigation';

test.describe('Home AI Section', () => {
  test('renders AI section and static mock blocks @full', async ({ page }) => {
    const aiRequests: string[] = [];

    page.on('request', (request) => {
      if (/openai|anthropic|\/ai\/|\/generate/i.test(request.url())) {
        aiRequests.push(request.url());
      }
    });

    await gotoWithRetry(page, '/');

    const section = page.locator('#ai');
    await expect(section).toBeVisible();

    await expect(section.getByRole('heading', { name: 'AI-Friendly by Design' })).toBeVisible();
    await expect(section.getByLabel('Prompt mock')).toBeVisible();
    await expect(section.getByLabel('Generated code mock')).toBeVisible();

    expect(aiRequests).toEqual([]);
  });
});
