const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');
const { standardUser, products, customer } = require('../data/saucedemo');

async function startCheckout(page, selectedProducts) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(standardUser.username, standardUser.password);

  const inventory = new InventoryPage(page);
  await inventory.addProducts(selectedProducts);
  await inventory.openCart();

  const cart = new CartPage(page);
  await cart.checkout();
  return new CheckoutPage(page);
}

test.describe('SauceDemo checkout', () => {
  test('validates mandatory customer information', async ({ page }) => {
    const checkout = await startCheckout(page, [products.backpack]);
    await checkout.continueToOverview();

    await expect(checkout.errorMessage).toHaveText('Error: First Name is required');
    await checkout.firstNameInput.fill(customer.firstName);
    await checkout.continueToOverview();
    await expect(checkout.errorMessage).toHaveText('Error: Last Name is required');
    await checkout.lastNameInput.fill(customer.lastName);
    await checkout.continueToOverview();
    await expect(checkout.errorMessage).toHaveText('Error: Postal Code is required');
  });

  test('shows selected products and correct subtotal and total', async ({ page }) => {
    const selectedProducts = [products.backpack, products.bikeLight];
    const checkout = await startCheckout(page, selectedProducts);
    await checkout.fillCustomerInformation(customer);
    await checkout.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(2);
    expect(await checkout.itemNames()).toEqual(expect.arrayContaining(selectedProducts));

    const subtotal = await checkout.amountFrom('subtotal-label');
    const tax = await checkout.amountFrom('tax-label');
    const total = await checkout.amountFrom('total-label');
    expect(subtotal).toBe(39.98);
    expect(total).toBe(subtotal + tax);
  });

  test('completes the demo order and shows confirmation', async ({ page }) => {
    const checkout = await startCheckout(page, [products.backpack]);
    await checkout.fillCustomerInformation(customer);
    await checkout.continueToOverview();
    await checkout.finishOrder();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });
});
