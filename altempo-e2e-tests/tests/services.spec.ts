import { test, expect } from '@playwright/test';

test.describe('Services Management', () => {
  const serviceName = `Test Service ${Date.now()}`;

  test.beforeEach(async ({ page }) => {
    await page.goto('/services');
    await page.getByRole('button', { name: 'Create Service' }).click();
    await page.getByLabel('Service Name').fill(serviceName);
    await page.getByLabel('Price').fill('100');
    await page.getByRole('button', { name: 'Create' }).click();
    await expect(page.getByText(serviceName)).toBeVisible();
  });

  test('should allow a user to create a new service', async ({ page }) => {
    await expect(page.getByText(serviceName)).toBeVisible();
  });

  test('should allow a user to edit an existing service', async ({ page }) => {
    const serviceContainer = page.locator('.service-item', { hasText: serviceName });
    await serviceContainer.getByRole('button', { name: 'Edit' }).click();
    await page.getByLabel('Price').fill('200');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('200')).toBeVisible();
  });

  test('should allow a user to delete a service', async ({ page }) => {
    const serviceContainer = page.locator('.service-item', { hasText: serviceName });
    await serviceContainer.getByRole('button', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'Confirm Delete' }).click();
    await expect(page.getByText(serviceName)).not.toBeVisible();
  });
});
