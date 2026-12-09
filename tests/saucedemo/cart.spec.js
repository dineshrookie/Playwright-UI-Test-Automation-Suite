const { test, expect } = require('@playwright/test');
const { CartPage } = require('../../pages/CartPage');
const { products } = require('../data/saucedemo');
const { openStandardUserInventory } = require('../helpers/saucedemo');

test.describe('SauceDemo shopping cart', () => {
  test('shows the product listing', async ({ page }) => {
    const inventory = await openStandardUserInventory(page);

    await expect(inventory.inventoryItems).toHaveCount(6);
    await expect(inventory.productCard(products.backpack)).toBeVisible();
  });

  test('adds one product and opens the cart', async ({ page }) => {
    const inventory = await openStandardUserInventory(page);
    await inventory.addProduct(products.backpack);

    await expect(inventory.cartBadge).toHaveText('1');
    await inventory.openCart();

    const cart = new CartPage(page);
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cart.item(products.backpack)).toBeVisible();
  });

  test('adds multiple products and shows the correct item count', async ({ page }) => {
    const inventory = await openStandardUserInventory(page);
    const selectedProducts = [products.backpack, products.bikeLight];
    await inventory.addProducts(selectedProducts);

    await expect(inventory.cartBadge).toHaveText('2');
    await inventory.openCart();

    const cart = new CartPage(page);
    await expect(cart.cartItems).toHaveCount(2);
    expect(await cart.itemNames()).toEqual(expect.arrayContaining(selectedProducts));
  });

  test('removes a product and updates the cart contents', async ({ page }) => {
    const inventory = await openStandardUserInventory(page);
    await inventory.addProducts([products.backpack, products.bikeLight]);
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.removeProduct(products.backpack);

    await expect(cart.cartItems).toHaveCount(1);
    expect(await cart.itemNames()).toEqual([products.bikeLight]);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });
});
