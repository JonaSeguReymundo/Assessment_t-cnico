import { test, expect } from '@playwright/test';

test.describe('Onboarding Flow', () => {
  // Use a clean slate for each test
  test.use({ storageState: undefined });

  // Helper function to create a new user
  const createNewUser = async (page: any) => {
    await page.goto('/signup');
    await page.getByLabel('Name').fill('Onboarding User');
    await page.getByLabel('Email').fill(`onboarding-user-${Date.now()}@example.com`);
    await page.getByLabel('Password').fill('Password123!');
    await page.getByLabel('Confirm Password').fill('Password123!');
    await page.getByRole('button', { name: 'Sign up' }).click();
    await page.waitForURL('**/onboarding');
  };

  test('should display the correct onboarding steps', async ({ page }) => {
    await createNewUser(page);
    await expect(page.getByText('Step 1: Welcome')).toBeVisible();
    await expect(page.getByText('Step 2: Complete your profile')).toBeVisible();
    await expect(page.getByText('Step 3: Set up your services')).toBeVisible();
  });

  test('should require the user to complete each step before proceeding', async ({ page }) => {
    await createNewUser(page);
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('Please complete this step before proceeding')).toBeVisible();
  });

  test('should restrict navigation until onboarding is complete', async ({ page }) => {
    await createNewUser(page);
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/.*onboarding/);
  });
});
