import { test, expect } from '@playwright/test';

test.describe('Availability Management', () => {
  // Helper function to get a future date string
  const getFutureDate = (daysToAdd: number) => {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);
    return date.toISOString().split('T')[0];
  };

  test('should allow a user to define their availability', async ({ page }) => {
    const startDate = getFutureDate(1);
    const endDate = getFutureDate(3);

    await page.goto('/availability');

    // Use dragTo to select the date range
    const startLocator = page.getByTestId(`date-${startDate}`);
    const endLocator = page.getByTestId(`date-${endDate}`);
    await startLocator.dragTo(endLocator);

    await page.getByRole('button', { name: 'Mark as Available' }).click();

    await expect(page.getByTestId(`date-${startDate}`)).toHaveClass(/available/);
    await expect(page.getByTestId(`date-${endDate}`)).toHaveClass(/available/);
  });

  test('should allow a user to edit their availability', async ({ page }) => {
    const dateToEdit = getFutureDate(5);

    await page.goto('/availability');
    await page.getByTestId(`date-${dateToEdit}`).click();
    await page.getByRole('button', { name: 'Mark as Unavailable' }).click();

    await expect(page.getByTestId(`date-${dateToEdit}`)).toHaveClass(/unavailable/);
  });

  test('should show an error message for conflicting availability', async ({ page }) => {
    const conflictDate = getFutureDate(7);

    // Create a booking for a specific date
    await page.goto('/bookings');
    await page.getByRole('button', { name: 'Create Booking' }).click();
    await page.getByLabel('Date').fill(conflictDate);
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Booking created successfully')).toBeVisible();

    // Attempt to mark the same date as available
    await page.goto('/availability');
    await page.getByTestId(`date-${conflictDate}`).click();
    await page.getByRole('button', { name: 'Mark as Available' }).click();

    await expect(page.getByText('This date conflicts with an existing booking')).toBeVisible();
  });
});
