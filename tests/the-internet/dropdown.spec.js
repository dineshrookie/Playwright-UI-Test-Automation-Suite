const { test, expect } = require('@playwright/test');

test('selects and verifies multiple dropdown options', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  const dropdown = page.getByRole('combobox');
  await expect(dropdown).toBeVisible();
  await dropdown.selectOption('1');
  await expect(dropdown).toHaveValue('1');
  await expect(dropdown.locator('option:checked')).toHaveText('Option 1');

  await dropdown.selectOption('2');
  await expect(dropdown).toHaveValue('2');
  await expect(dropdown.locator('option:checked')).toHaveText('Option 2');
});
