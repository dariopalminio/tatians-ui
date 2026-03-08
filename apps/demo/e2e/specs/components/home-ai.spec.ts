import { test, expect } from '@playwright/test';

test.describe('Home AI Section', () => {
  test('renders static IA-powered generation mock without API calls', async ({ page }) => {
    const aiRequests: string[] = [];

    page.on('request', (request) => {
      if (/openai|anthropic|\/ai\/|\/generate/i.test(request.url())) {
        aiRequests.push(request.url());
      }
    });

    await page.goto('/home');

    await expect(page.getByRole('heading', { name: 'AI-Friendly by Design' })).toBeVisible();
    await expect(page.getByLabel('Prompt mock')).toBeVisible();
    await expect(page.getByLabel('Generated code mock')).toBeVisible();
    await expect(page.getByText('Mock-only visualization. No remote model calls are executed.')).toBeVisible();

    expect(aiRequests).toEqual([]);
  });
});
