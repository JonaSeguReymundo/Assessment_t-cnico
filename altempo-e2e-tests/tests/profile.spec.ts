import { test, expect } from '@playwright/test';

test.describe('Profile Management', () => {
  test('should allow a user to complete their basic information', async ({ page }) => {
    await page.goto('/profile');
    // Fill in the profile form
    await page.getByLabel('Full Name').fill('Test Musician');
    await page.getByLabel('Genre').fill('Jazz');
    await page.getByLabel('Location').fill('New York, NY');

    // Click the "Save" button
    await page.getByRole('button', { name: 'Save' }).click();

    // Verify that a success message is displayed
    await expect(page.getByText('Profile updated successfully')).toBeVisible();
  });

  test('should show an error message if required fields are empty', async ({ page }) => {
    // Clear the required fields
    await page.getByLabel('Full Name').clear();
    await page.getByLabel('Genre').clear();

    // Click the "Save" button
    await page.getByRole('button', { name: 'Save' }).click();

    // Verify that error messages are displayed for the required fields
    await expect(page.getByText('Full Name is required')).toBeVisible();
    await expect(page.getByText('Genre is required')).toBeVisible();
  });
});
