class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.errorMessage = page.locator('[data-test="error"]');
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async fillCustomerInformation({ firstName, lastName, postalCode }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToOverview() {
    await this.continueButton.click();
  }

  async itemNames() {
    return this.page.locator('.cart_item .inventory_item_name').allTextContents();
  }

  async amountFrom(label) {
    const text = await this.page.locator(`[data-test="${label}"]`).innerText();
    const amount = text.match(/\$([\d.]+)/);
    if (!amount) {
      throw new Error(`Could not parse a currency amount from: ${text}`);
    }
    return Number(amount[1]);
  }

  async finishOrder() {
    await this.finishButton.click();
  }
}

module.exports = { CheckoutPage };
