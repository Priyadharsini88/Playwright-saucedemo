function toProductTestId(productName) {
  // SauceDemo builds product data-test IDs from lowercase, hyphenated product names.
  return productName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

module.exports = { toProductTestId };
