const { toProductTestId } = require('../utils/product-test-id');

class InventoryPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async addProductToCart(productName) {
    const buttonTestId = `add-to-cart-${toProductTestId(productName)}`;
    await this.page.locator(`[data-test="${buttonTestId}"]`).click();
  }
}

module.exports = InventoryPage;
