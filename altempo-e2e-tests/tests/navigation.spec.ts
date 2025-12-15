import { test, expect } from '@playwright/test';

test.describe('Main Navigation', () => {
  test('should allow a logged-in user to access key sections', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Profile' }).click();
    await expect(page).toHaveURL(/.*profile/);
    await page.getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/.*services/);
    await page.getByRole('link', { name: 'Availability' }).click();
    await expect(page).toHaveURL(/.*availability/);
  });

  test('should restrict access for logged-out users', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/.*login/);
    await context.close();
  });

  test.describe('with an incomplete profile', () => {
    test.use({ storageState: undefined });

    const createNewUser = async (page: any) => {
      await page.goto('/signup');
      await page.getByLabel('Name').fill('Incomplete Profile User');
      await page.getByLabel('Email').fill(`incomplete-${Date.now()}@example.com`);
      await page.getByLabel('Password').fill('Password123!');
      await page.getByLabel('Confirm Password').fill('Password123!');
      await page.getByRole('button', { name: 'Sign up' }).click();
      await page.waitForURL('**/onboarding');
    };

    test('should restrict access if profile is not complete', async ({ page }) => {
      await createNewUser(page);
      await page.goto('/dashboard');
      await expect(page).toHaveURL(/.*profile-completion/);
    });
  });
});
