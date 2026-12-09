const { test, expect } = require('@playwright/test');

const alertsUrl = 'https://the-internet.herokuapp.com/javascript_alerts';

async function clickAndHandleDialog(page, buttonName, expectedDialog) {
  const dialogPromise = page.waitForEvent('dialog', { timeout: 5_000 }).then(async (dialog) => {
    const actualDialog = {
      type: dialog.type(),
      message: dialog.message(),
    };

    if (expectedDialog.dismiss) {
      await dialog.dismiss();
    } else if (expectedDialog.promptResponse === undefined) {
      await dialog.accept();
    } else {
      await dialog.accept(expectedDialog.promptResponse);
    }

    return actualDialog;
  });

  await page.getByRole('button', { name: buttonName }).click();

  const actualDialog = await dialogPromise;
  expect(actualDialog).toEqual({
    type: expectedDialog.type,
    message: expectedDialog.message,
  });
}

test.describe('The Internet JavaScript dialogs', () => {
  test('accepts an alert and verifies the page response', async ({ page }) => {
    await page.goto(alertsUrl);
    await clickAndHandleDialog(page, 'Click for JS Alert', {
      type: 'alert',
      message: 'I am a JS Alert',
    });
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
  });

  test('accepts a confirmation dialog', async ({ page }) => {
    await page.goto(alertsUrl);
    await clickAndHandleDialog(page, 'Click for JS Confirm', {
      type: 'confirm',
      message: 'I am a JS Confirm',
    });
    await expect(page.locator('#result')).toHaveText('You clicked: Ok');
  });

  test('dismisses a confirmation dialog', async ({ page }) => {
    await page.goto(alertsUrl);
    await clickAndHandleDialog(page, 'Click for JS Confirm', {
      type: 'confirm',
      message: 'I am a JS Confirm',
      dismiss: true,
    });
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
  });

  test('enters text into a prompt and verifies the response', async ({ page }) => {
    await page.goto(alertsUrl);
    await clickAndHandleDialog(page, 'Click for JS Prompt', {
      type: 'prompt',
      message: 'I am a JS prompt',
      promptResponse: 'Playwright input',
    });
    await expect(page.locator('#result')).toHaveText('You entered: Playwright input');
  });
});
