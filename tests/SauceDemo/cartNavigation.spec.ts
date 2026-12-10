import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { CartPage } from '../../pages/CartPage';

test.describe('SauceDemo - Cart and Navigation', () => {

  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {

    const loginPage = new LoginPage(page);
    cartPage = new CartPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await loginPage.verifySuccessfulLogin();

  });

  // TC01: Verify empty cart
  test('TC01 - Verify empty cart page', async () => {

    await cartPage.openCart();

    await cartPage.verifyEmptyCart();

  });

  // TC02: Verify Continue Shopping
  test('TC02 - Verify Continue Shopping navigation', async () => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.openCart();

    await cartPage.continueShopping();

    await expect(
      cartPage.page.locator('.title')
    ).toHaveText('Products');

    await cartPage.verifyCartCount(1);

  });

  // TC03: Verify Checkout navigation
  test('TC03 - Verify Checkout navigation', async () => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.openCart();

    await cartPage.proceedToCheckout();

    await cartPage.verifyCheckoutPage();

  });

  // TC04: Verify unauthorized cart access
  test('TC04 - Verify unauthorized cart access', async ({ browser }) => {

    // Create a new context without login session
    const context = await browser.newContext();

    try {
      const newPage = await context.newPage();

      await newPage.goto(
        'https://www.saucedemo.com/cart.html'
      );

      await expect(newPage).toHaveURL(/saucedemo.com\/?/);

      await expect(
        newPage.locator('[data-test="error"]')
      ).toContainText('You can only access');

    } finally {
      await context.close();
    }

  });

});