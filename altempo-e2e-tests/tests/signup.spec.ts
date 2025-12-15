import { test, expect } from '@playwright/test';

test.describe('Sign-up Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/signup');
  });

  test('should allow a user to sign up with valid credentials', async ({ page }) => {
    // Fill in the sign-up form
    await page.getByLabel('Name').fill('Test User');
    await page.getByLabel('Email').fill(`test-${Date.now()}@example.com`);
    await page.getByLabel('Password').fill('Password123!');
    await page.getByLabel('Confirm Password').fill('Password123!');

    // Click the sign-up button
    await page.getByRole('button', { name: 'Sign up' }).click();

    // Verify that the user is redirected to the onboarding page
    await expect(page).toHaveURL(/.*onboarding/);
  });

  test('should show an error message if the email is already in use', async ({ page }) => {
    // Fill in the sign-up form with an existing email
    await page.getByLabel('Name').fill('Test User');
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Password').fill('Password123!');
    await page.getByLabel('Confirm Password').fill('Password123!');

    // Click the sign-up button
    await page.getByRole('button', { name: 'Sign up' }).click();

    // Verify that an error message is displayed
    await expect(page.getByText('Email already in use')).toBeVisible();
  });

  test('should show an error message if the password is too weak', async ({ page }) => {
    // Fill in the sign-up form with a weak password
    await page.getByLabel('Name').fill('Test User');
    await page.getByLabel('Email').fill(`test-${Date.now()}@example.com`);
    await page.getByLabel('Password').fill('password');
    await page.getByLabel('Confirm Password').fill('password');

    // Click the sign-up button
    await page.getByRole('button', { name: 'Sign up' }).click();

    // Verify that an error message is displayed
    await expect(page.getByText('Password is too weak')).toBeVisible();
  });

  test('should show an error message if the passwords do not match', async ({ page }) => {
    // Fill in the sign-up form with mismatching passwords
    await page.getByLabel('Name').fill('Test User');
    await page.getByLabel('Email').fill(`test-${Date.now()}@example.com`);
    await page.getByLabel('Password').fill('Password123!');
    await page.getByLabel('Confirm Password').fill('Password456!');

    // Click the sign-up button
    await page.getByRole('button', { name: 'Sign up' }).click();

    // Verify that an error message is displayed
    await expect(page.getByText('Passwords do not match')).toBeVisible();
  });

  test('should show an error message if required fields are empty', async ({ page }) => {
    // Click the sign-up button without filling in any fields
    await page.getByRole('button', { name: 'Sign up' }).click();

    // Verify that error messages are displayed for all required fields
    await expect(page.getByText('Name is required')).toBeVisible();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
    await expect(page.getByText('Confirm Password is required')).toBeVisible();
  });
});
