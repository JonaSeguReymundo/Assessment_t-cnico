import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('should allow a user to log in with valid credentials', async ({ page }) => {
    // Get credentials from environment variables
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    // Verify that the environment variables are set
    if (!email || !password) {
      throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD environment variables must be set.');
    }

    // Fill in the login form
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password').fill(password);

    // Click the login button
    await page.getByRole('button', { name: 'Log in' }).click();

    // Verify that the user is redirected to the dashboard
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('should show an error message with invalid credentials', async ({ page }) => {
    // Fill in the login form with invalid credentials
    await page.getByLabel('Email').fill('invalid@example.com');
    await page.getByLabel('Password').fill('invalidpassword');

    // Click the login button
    await page.getByRole('button', { name: 'Log in' }).click();

    // Verify that an error message is displayed
    await expect(page.getByText('Invalid email or password')).toBeVisible();
  });

  test('should persist the user session', async ({ page, context }) => {
    // Get credentials from environment variables
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    // Verify that the environment variables are set
    if (!email || !password) {
      throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD environment variables must be set.');
    }

    // Log in the user
    await page.goto('/login');
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL(/.*dashboard/);

    // Create a new page and verify that the user is still logged in
    const newPage = await context.newPage();
    await newPage.goto('/');
    await expect(newPage).toHaveURL(/.*dashboard/);
  });
});
