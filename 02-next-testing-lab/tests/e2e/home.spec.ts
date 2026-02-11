import { expect, test } from '@playwright/test';

test('renderiza home', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Next Testing Lab' })).toBeVisible();
  await expect(page.getByText('Projeto para estudar piramide de testes em frontend.')).toBeVisible();
});
