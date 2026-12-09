const { test, expect } = require('@playwright/test');

const loginUrl = 'https://the-internet.herokuapp.com/login';

test.describe('The Internet login form', () => {
  test('submits valid credentials and opens the secure area', async ({ page }) => {
    await page.goto(loginUrl);
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/secure/);
    await expect(page.getByRole('heading', { name: 'Secure Area', exact: true })).toBeVisible();
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
  });

  test('rejects an incorrect password with an error message', async ({ page }) => {
    await page.goto(loginUrl);
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('not-the-password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  });
});
