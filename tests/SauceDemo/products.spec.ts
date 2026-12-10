import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';

test.describe('SauceDemo - Product Listing and Sorting', () => {

  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifySuccessfulLogin();
  });

  // TC01: Verify product listing
  test('TC01 - Verify products are displayed', async () => {
    await productsPage.verifyProductsDisplayed();

    const productNames = await productsPage.getProductNames();

    expect(productNames.length).toBeGreaterThan(0);
  });

  // TC02: Verify product details
  test('TC02 - Verify product details', async ({ page }) => {
    await productsPage.openProduct('Sauce Labs Backpack');

    await expect(page.locator('.inventory_details_name'))
      .toHaveText('Sauce Labs Backpack');

    await expect(page.locator('.inventory_details_price'))
      .toBeVisible();

    await expect(page.locator('.inventory_details_desc'))
      .toBeVisible();
  });

  // TC03: Sort Name A to Z
  test('TC03 - Sort products by Name A to Z', async () => {
    await productsPage.sortProducts('az');

    const names = await productsPage.getProductNames();

    const sortedNames = [...names].sort();

    expect(names).toEqual(sortedNames);
  });

  // TC04: Sort Name Z to A
  test('TC04 - Sort products by Name Z to A', async () => {
    await productsPage.sortProducts('za');

    const names = await productsPage.getProductNames();

    const sortedNames = [...names].sort().reverse();

    expect(names).toEqual(sortedNames);
  });

  // TC05: Sort Price Low to High
  test('TC05 - Sort products by Price Low to High', async () => {
    await productsPage.sortProducts('lohi');

    const prices = await productsPage.getProductPrices();

    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
  });

  // TC06: Sort Price High to Low
  test('TC06 - Sort products by Price High to Low', async () => {
    await productsPage.sortProducts('hilo');

    const prices = await productsPage.getProductPrices();

    const sortedPrices = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(sortedPrices);
  });

  // TC07: Navigate back from product details
  test('TC07 - Navigate back to products page', async () => {
    await productsPage.openProduct('Sauce Labs Backpack');

    await productsPage.backToProducts();

    await productsPage.verifyInventoryPage();
    await productsPage.verifyProductsDisplayed();
  });

  // TC08: Verify unauthorized inventory access
  test('TC08 - Verify inventory page requires login', async ({ browser }) => {

    // New browser context without login session
    const context = await browser.newContext();
    const newPage = await context.newPage();

    try {
      await newPage.goto('https://www.saucedemo.com/inventory.html');

      await expect(newPage.locator('[data-test="error"]'))
        .toContainText('You can only access');
    } finally {
      await context.close();
    }
  });

});