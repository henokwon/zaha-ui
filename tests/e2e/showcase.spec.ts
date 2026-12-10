import { test, expect } from '@playwright/test';

test('showcase navigation reaches the component collection', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Interfaces');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Components' }).click();
  await expect(page).toHaveURL(/#components$/);
  await expect(page.getByRole('heading', { name: 'Button', exact: true })).toBeVisible();
});

test('navigation can be reached using the keyboard', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Zaha home' })).toBeFocused();
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus');
  await expect(focused).toHaveAttribute('href', /#(philosophy|components)/);
});

test('reduced motion keeps the visual fallback and stops the marquee', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.zaha-sculpture-fallback')).toBeVisible();
  await expect(page.locator('.zaha-sculpture canvas')).toHaveCount(0);
  await expect(page.locator('.zaha-marquee > span')).toHaveCSS('animation-name', 'none');
});