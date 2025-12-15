import { test as setup } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  // Get credentials from environment variables
  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;

  // Verify that the environment variables are set
  if (!email || !password) {
    throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD environment variables must be set.');
  }

  // Go to the login page
  await page.goto('/login');

  // Fill in the login form with test credentials
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);

  // Click the login button
  await page.getByRole('button', { name: 'Log in' }).click();

  // Wait for the page to redirect to the dashboard, ensuring a successful login
  await page.waitForURL('**/dashboard');

  // Save the authentication state to the specified file
  await page.context().storageState({ path: authFile });
});
