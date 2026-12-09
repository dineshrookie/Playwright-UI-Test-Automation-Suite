const path = require('node:path');
const { test, expect } = require('@playwright/test');

test('uploads the sample text fixture', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  const fixturePath = path.join(__dirname, '..', '..', 'fixtures', 'sample-upload.txt');

  await page.locator('#file-upload').setInputFiles(fixturePath);
  await page.getByRole('button', { name: 'Upload' }).click();

  await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
  await expect(page.locator('#uploaded-files')).toHaveText('sample-upload.txt');
});
