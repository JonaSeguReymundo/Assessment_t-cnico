import { test, expect } from '@playwright/test';

test.describe('Notifications', () => {
  const bookingNotificationText = 'You have a new booking request';

  // Helper function to create a booking and trigger a notification
  const createBooking = async (page: any) => {
    await page.goto('/bookings');
    await page.getByRole('button', { name: 'Create Booking' }).click();
    await page.getByLabel('Date').fill('2025-01-01'); // A future date
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Booking created successfully')).toBeVisible();
  };

  test('should display new system notifications', async ({ page }) => {
    await createBooking(page);
    await page.goto('/notifications');
    await expect(page.getByText(bookingNotificationText)).toBeVisible();
  });

  test('should allow a user to mark a notification as read', async ({ page }) => {
    await createBooking(page);
    await page.goto('/notifications');
    await page.getByText(bookingNotificationText).click();
    await expect(page.getByText(bookingNotificationText)).toHaveClass(/read/);
  });

  test('should persist the read state of a notification', async ({ page }) => {
    await createBooking(page);
    await page.goto('/notifications');
    await page.getByText(bookingNotificationText).click();
    await page.reload();
    await expect(page.getByText(bookingNotificationText)).toHaveClass(/read/);
  });
});
