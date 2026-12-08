const { test: base, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const { standardUser } = require('../test-data/users');

const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  // Reuse a logged-in session setup for tests that start on the inventory page.
  authenticatedInventory: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.goto();
    await loginPage.login(standardUser);
    await expect(inventoryPage.heading).toBeVisible();
    await use(inventoryPage);
  },
});

module.exports = { test, expect };
