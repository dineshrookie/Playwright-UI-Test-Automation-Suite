const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { standardUser } = require('../data/saucedemo');

async function openStandardUserInventory(page) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(standardUser.username, standardUser.password);
  return new InventoryPage(page);
}

module.exports = { openStandardUserInventory };
