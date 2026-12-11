import { test, expect } from '@playwright/test';

test('shape lab updates the preview and generated CSS', async ({ page }) => {
  await page.goto('/lab/');
  const contour = page.getByRole('slider', { name: /Contour/ });
  const css = page.getByLabel('CSS clip path');
  const initial = await css.inputValue();
  await contour.fill('4');
  await expect(page.getByRole('img', { name: /contour 4.0/ })).toBeVisible();
  await expect(css).not.toHaveValue(initial);
  await expect(css).toHaveValue(/^clip-path: polygon\(/);
});