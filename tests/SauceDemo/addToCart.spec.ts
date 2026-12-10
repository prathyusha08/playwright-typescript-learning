import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';

test.describe('SauceDemo - Add to Cart', () => {

  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {

    const loginPage = new LoginPage(page);

    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await loginPage.verifySuccessfulLogin();

  });

  // TC01: Add single product
  test('TC01 - Add single product to cart', async () => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.verifyCartCount(1);

    await cartPage.openCart();

    await cartPage.verifyProductInCart('Sauce Labs Backpack');

    await cartPage.verifyCartItemsCount(1);

  });

  // TC02: Add multiple products
  test('TC02 - Add multiple products to cart', async () => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.addProduct('Sauce Labs Bike Light');

    await cartPage.verifyCartCount(2);

    await cartPage.openCart();

    await cartPage.verifyProductInCart('Sauce Labs Backpack');

    await cartPage.verifyProductInCart('Sauce Labs Bike Light');

    await cartPage.verifyCartItemsCount(2);

  });

  // TC03: Verify added product details
  test('TC03 - Verify product details in cart', async () => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.openCart();

    await cartPage.verifyProductInCart('Sauce Labs Backpack');

    await cartPage.verifyProductPrice(
      'Sauce Labs Backpack',
      '$29.99'
    );

    await cartPage.verifyCartItemsCount(1);

  });

  // TC04: Add product from details page
  test('TC04 - Add product from details page', async () => {

    await productsPage.openProduct('Sauce Labs Backpack');

    await cartPage.addProductFromDetails();

    await cartPage.verifyCartCount(1);

    await cartPage.openCart();

    await cartPage.verifyProductInCart('Sauce Labs Backpack');

  });

  // TC05: Verify duplicate product cannot be added
  test('TC05 - Verify duplicate product cannot be added', async ({ page }) => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.verifyCartCount(1);

    // After adding, the Add to cart button changes to Remove.
    const product = page.locator('.inventory_item')
      .filter({
        has: page.locator('.inventory_item_name', {
          hasText: 'Sauce Labs Backpack'
        })
      });

    await expect(
      product.getByRole('button', { name: 'Remove' })
    ).toBeVisible();

    await expect(
      product.getByRole('button', { name: 'Add to cart' })
    ).toHaveCount(0);

    await cartPage.openCart();

    await cartPage.verifyCartItemsCount(1);

  });

  // TC06: Verify cart persistence during navigation
  test('TC06 - Verify cart persistence during navigation', async () => {

    await cartPage.addProduct('Sauce Labs Backpack');

    await cartPage.verifyCartCount(1);

    await cartPage.openCart();

    await cartPage.verifyProductInCart('Sauce Labs Backpack');

    await cartPage.continueShopping();

    await cartPage.verifyCartCount(1);

    await cartPage.openCart();

    await cartPage.verifyProductInCart('Sauce Labs Backpack');

    await cartPage.verifyCartItemsCount(1);

  });

});
