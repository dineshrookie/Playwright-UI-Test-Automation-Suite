class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  item(name) {
    return this.cartItems.filter({ hasText: name });
  }

  itemNames() {
    return this.page.locator('.cart_item .inventory_item_name').allTextContents();
  }

  async removeProduct(name) {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout() {
    await this.checkoutButton.click();
    await this.page.waitForURL(/checkout-step-one\.html/);
  }
}

module.exports = { CartPage };
