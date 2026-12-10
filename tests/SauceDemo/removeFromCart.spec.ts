import { test } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { CartPage } from '../../pages/CartPage';

test.describe('SauceDemo - Remove from Cart', () => {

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

  // TC01: Remove product from inventory
  test('TC01 - Remove product from inventory', async () => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.verifyCartCount(1);

    await cartPage.removeProductFromInventory(
      'Sauce Labs Backpack'
    );

    await cartPage.verifyCartCount(0);

    await cartPage.verifyAddButtonRestored(
      'Sauce Labs Backpack'
    );
  });

  // TC02: Remove one product from multiple items
  test('TC02 - Remove one product from multiple items', async () => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.addProduct('Sauce Labs Bike Light');

    await cartPage.verifyCartCount(2);

    await cartPage.openCart();

    await cartPage.removeProductFromCart(
      'Sauce Labs Backpack'
    );

    await cartPage.verifyProductNotInCart(
      'Sauce Labs Backpack'
    );

    await cartPage.verifyProductInCart(
      'Sauce Labs Bike Light'
    );

    await cartPage.verifyCartCount(1);

    await cartPage.verifyCartItemsCount(1);
  });

  // TC03: Remove all products
  test('TC03 - Remove all products from cart', async () => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.addProduct('Sauce Labs Bike Light');

    await cartPage.verifyCartCount(2);

    await cartPage.openCart();

    await cartPage.removeProductFromCart(
      'Sauce Labs Backpack'
    );

    await cartPage.removeProductFromCart(
      'Sauce Labs Bike Light'
    );

    await cartPage.verifyCartItemsCount(0);

    await cartPage.verifyCartCount(0);

    await cartPage.verifyProductNotInCart(
      'Sauce Labs Backpack'
    );

    await cartPage.verifyProductNotInCart(
      'Sauce Labs Bike Light'
    );
  });

});