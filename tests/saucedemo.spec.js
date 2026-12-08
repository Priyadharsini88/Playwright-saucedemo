const { test, expect } = require('../fixtures/test');
const { invalidUser, lockedOutUser, standardUser } = require('../test-data/users');
const { backpack, tshirt, jacket } = require('../test-data/products');

test.describe('SauceDemo login', () => {
  test('login page displays the form', async ({ loginPage }) => {
    await loginPage.goto();

    await expect(loginPage.logo).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });

  test('standard user can log in', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(standardUser);

    await expect(inventoryPage.heading).toHaveText('Products');
  });

  test('invalid credentials show an error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(invalidUser);

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service',
    );
  });

  test('locked-out user cannot log in', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(lockedOutUser);

    await expect(loginPage.errorMessage).toContainText(
      'Sorry, this user has been locked out',
    );
  });
});

test('standard user can add products to the cart', async ({
  authenticatedInventory,
}) => {
  for (const product of [backpack, tshirt, jacket]) {
    await authenticatedInventory.addProductToCart(product);
  }

  await expect(authenticatedInventory.cartBadge).toHaveText('3');
});
