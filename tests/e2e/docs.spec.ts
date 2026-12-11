import { test, expect } from '@playwright/test';

test('opens component documentation and uses a live example', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Docs', exact: true }).click();
  await expect(page).toHaveURL(/\/docs\/?$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Designed to');
  await page.getByRole('button', { name: /Take action/ }).click();
  await expect(page.getByText('Activated 1 time.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Unavailable' })).toBeDisabled();
  await page.getByRole('link', { name: /Explore cards/ }).click();
  await expect(page).toHaveURL(/#card$/);
});

test('copy controls report clipboard success', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/docs/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Copy example code' }).first().click();
  await expect(page.getByRole('status').first()).toHaveText('Copied');
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('npm run build:ui');
});
test('input examples have labels and connected guidance', async ({ page }) => {
  await page.goto('/docs/', { waitUntil: 'domcontentloaded' });
  const email = page.getByRole('textbox', { name: 'Email address' });
  await expect(email).toHaveAccessibleDescription('We will only use this to reply.');
  await email.fill('hello@example.com');
  await expect(email).toHaveValue('hello@example.com');
  const name = page.getByRole('textbox', { name: 'Name', exact: true });
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toHaveAccessibleDescription('Enter your name.');
});