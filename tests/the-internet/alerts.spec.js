const { test, expect } = require('@playwright/test');

const alertsUrl = 'https://the-internet.herokuapp.com/javascript_alerts';

test.describe('The Internet JavaScript dialogs', () => {
  test('accepts an alert and verifies the page response', async ({ page }) => {
    await page.goto(alertsUrl);
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('I am a JS Alert');
      await dialog.accept();
    });

    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
  });

  test('accepts a confirmation dialog', async ({ page }) => {
    await page.goto(alertsUrl);
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('I am a JS Confirm');
      await dialog.accept();
    });

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Ok');
  });

  test('dismisses a confirmation dialog', async ({ page }) => {
    await page.goto(alertsUrl);
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      await dialog.dismiss();
    });

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
  });

  test('enters text into a prompt and verifies the response', async ({ page }) => {
    await page.goto(alertsUrl);
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('prompt');
      expect(dialog.message()).toBe('I am a JS prompt');
      await dialog.accept('Playwright input');
    });

    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await expect(page.locator('#result')).toHaveText('You entered: Playwright input');
  });
});
