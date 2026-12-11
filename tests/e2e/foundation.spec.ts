import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

const tokens = readFileSync('packages/zaha-core/tokens.css', 'utf8');
const components = readFileSync('packages/zaha-core/components.css', 'utf8');

test('framework-neutral styles work with plain HTML', async ({ page }) => {
  await page.setContent('<button class="zaha-button zaha-button--solid">Explore</button>');
  await page.addStyleTag({ content: tokens + components });
  const button = page.getByRole('button', { name: 'Explore' });
  await expect(button).toHaveCSS('background-color', 'rgb(198, 255, 91)');
  await expect(button).toHaveCSS('display', 'inline-flex');
});