import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.describe('SauceDemo - Checkout', () => {

  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await loginPage.verifySuccessfulLogin();

    await cartPage.addProduct('Sauce Labs Backpack');
    await cartPage.openCart();
    await cartPage.proceedToCheckout();
  });

  // TC01: Successful checkout
  test('TC01 - Complete checkout successfully', async () => {

    await checkoutPage.enterCustomerDetails(
      'Test',
      'User',
      '560001'
    );

    await checkoutPage.clickContinue();

    await checkoutPage.verifyCheckoutOverview();

    await checkoutPage.finishCheckout();

    await checkoutPage.verifyOrderSuccess();
  });

  // TC02: Missing first name
  test('TC02 - Checkout without first name', async () => {

    await checkoutPage.enterCustomerDetails(
      '',
      'User',
      '560001'
    );

    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage(
      'First Name is required'
    );
  });

  // TC03: Missing last name
  test('TC03 - Checkout without last name', async () => {

    await checkoutPage.enterCustomerDetails(
      'Test',
      '',
      '560001'
    );

    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage(
      'Last Name is required'
    );
  });

  // TC04: Missing postal code
  test('TC04 - Checkout without postal code', async () => {

    await checkoutPage.enterCustomerDetails(
      'Test',
      'User',
      ''
    );

    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage(
      'Postal Code is required'
    );
  });

  // TC05: Verify order summary
  test('TC05 - Verify order summary and total', async () => {

    await checkoutPage.enterCustomerDetails(
      'Test',
      'User',
      '560001'
    );

    await checkoutPage.clickContinue();

    await checkoutPage.verifyCheckoutOverview();

    await checkoutPage.verifyOrderSummary();
  });

  // TC06: Cancel checkout
  test('TC06 - Cancel checkout', async ({ page }) => {

    await checkoutPage.cancelCheckout();

    await expect(page).toHaveURL(/cart.html/);

    await cartPage.verifyProductInCart(
      'Sauce Labs Backpack'
    );
  });

});