class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  productCard(name) {
    return this.inventoryItems.filter({ hasText: name });
  }

  async addProduct(name) {
    await this.productCard(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async addProducts(names) {
    for (const name of names) {
      await this.addProduct(name);
    }
  }

  async productNames() {
    return this.page.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
    await this.page.waitForURL(/cart\.html/);
  }
}

module.exports = { InventoryPage };
