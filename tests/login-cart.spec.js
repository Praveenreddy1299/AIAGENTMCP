const { test, expect } = require('@playwright/test');

test('Login and add a product to cart', async ({ page }) => {
  // Go to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.waitForTimeout(1000);

  // Fill in login credentials (demo credentials from the site)
  await page.fill('#username', 'rahulshettyacademy');
  await page.waitForTimeout(1000);
  await page.fill('#password', 'learning');
  await page.waitForTimeout(1000);
  await page.click('#signInBtn');
  await page.waitForTimeout(1000);

  // Wait for navigation to shop page
  await page.waitForURL('**/angularpractice/shop');
  await page.waitForTimeout(1000);

  // Find the first product and click 'Add'
  const productCards = page.locator('.card.h-100');
  const count = await productCards.count();
  let productName = '';
  if (count > 0) {
    productName = await productCards.nth(0).locator('h4 a').textContent();
    await productCards.nth(0).locator('button').click();
    await page.waitForTimeout(1000);
  }

  // Click on the cart button
  await page.click('a.nav-link.btn.btn-primary');
  await page.waitForTimeout(1000);

  // Verify the cart contains the product
  const cartTable = page.locator('table.table tbody tr');
  const cartCount = await cartTable.count();
  let found = false;
  for (let i = 0; i < cartCount; i++) {
    const product = await cartTable.nth(i).locator('td').first().textContent();
    if (product && productName && product.includes(productName.trim())) {
      found = true;
      break;
    }
  }
  expect(found).toBeTruthy();
});
