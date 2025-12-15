import { test, expect } from '@playwright/test';

test.describe('Team Management', () => {
  const teamName = `Test Team ${Date.now()}`;

  test.beforeEach(async ({ page }) => {
    await page.goto('/team');
    await page.getByRole('button', { name: 'Create Team' }).click();
    await page.getByLabel('Team Name').fill(teamName);
    await page.getByLabel('Description').fill('A test team.');
    await page.getByRole('button', { name: 'Create' }).click();
    await expect(page.getByText(teamName)).toBeVisible();
  });

  test('should allow a user to create a new team', async ({ page }) => {
    await expect(page.getByText(teamName)).toBeVisible();
  });

  test('should allow a user to edit an existing team', async ({ page }) => {
    const teamContainer = page.locator('.team-item', { hasText: teamName });
    await teamContainer.getByRole('button', { name: 'Edit' }).click();
    await page.getByLabel('Team Name').fill(`${teamName} Edited`);
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText(`${teamName} Edited`)).toBeVisible();
  });

  test('should allow a user to invite a member to the team', async ({ page }) => {
    const teamContainer = page.locator('.team-item', { hasText: teamName });
    await teamContainer.getByRole('button', { name: 'Invite Member' }).click();
    await page.getByLabel('Email').fill('new-member@example.com');
    await page.getByRole('button', { name: 'Send Invitation' }).click();
    await expect(page.getByText('new-member@example.com - Pending')).toBeVisible();
  });
});
