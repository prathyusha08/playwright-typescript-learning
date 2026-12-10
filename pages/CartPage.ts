import { Page, Locator, expect } from '@playwright/test';

export class CartPage {

  readonly page: Page;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    this.page = page;

    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartItems = page.locator('.cart_item');
  }

  // ==========================================
  // MODULE 3: ADD TO CART
  // ==========================================

  // Add product from inventory page
  async addProduct(productName: string) {
    const product = this.page.locator('.inventory_item')
      .filter({
        has: this.page.locator('.inventory_item_name', {
          hasText: productName
        })
      });

    await product.getByRole('button', {
      name: 'Add to cart'
    }).click();
  }

  // Add product from product details page
  async addProductFromDetails() {
    await expect(this.page).toHaveURL(/inventory-item.html/);

    await this.page.locator(
      '[data-test="add-to-cart"]'
    ).click();
  }

  // Open shopping cart
  async openCart() {
    await this.cartIcon.click();

    await expect(this.page).toHaveURL(/cart.html/);
  }

  // Verify cart badge count
  async verifyCartCount(count: number) {
    if (count === 0) {
      await expect(this.cartBadge).toHaveCount(0);
    } else {
      await expect(this.cartBadge).toHaveText(String(count));
    }
  }

  // Verify product exists in cart
  async verifyProductInCart(productName: string) {
    await expect(
      this.cartItems.locator('.inventory_item_name')
        .getByText(productName, { exact: true })
    ).toBeVisible();
  }

  // Verify number of cart items
  async verifyCartItemsCount(count: number) {
    await expect(this.cartItems).toHaveCount(count);
  }

  // Verify product price
  async verifyProductPrice(
    productName: string,
    expectedPrice: string
  ) {
    const product = this.cartItems.filter({
      has: this.page.locator('.inventory_item_name', {
        hasText: productName
      })
    });

    await expect(
      product.locator('.inventory_item_price')
    ).toHaveText(expectedPrice);
  }

  // Continue shopping
  async continueShopping() {
    await this.page.locator('#continue-shopping').click();

    await expect(this.page).toHaveURL(/inventory.html/);
  }

  // ==========================================
  // MODULE 4: REMOVE FROM CART
  // ==========================================

  // Remove product from inventory page
  async removeProductFromInventory(productName: string) {
    const product = this.page.locator('.inventory_item')
      .filter({
        has: this.page.locator('.inventory_item_name', {
          hasText: productName
        })
      });

    await product.getByRole('button', {
      name: 'Remove'
    }).click();
  }

  // Remove product from cart page
  async removeProductFromCart(productName: string) {
    const product = this.cartItems.filter({
      has: this.page.locator('.inventory_item_name', {
        hasText: productName
      })
    });

    await product.getByRole('button', {
      name: 'Remove'
    }).click();
  }

  // Verify product is not present in cart
  async verifyProductNotInCart(productName: string) {
    await expect(
      this.cartItems.locator('.inventory_item_name')
        .getByText(productName, { exact: true })
    ).toHaveCount(0);
  }

  // Verify Add to cart button is restored
  async verifyAddButtonRestored(productName: string) {
    const product = this.page.locator('.inventory_item')
      .filter({
        has: this.page.locator('.inventory_item_name', {
          hasText: productName
        })
      });

    await expect(
      product.getByRole('button', {
        name: 'Add to cart'
      })
    ).toBeVisible();
  }

  // ==========================================
  // MODULE 5: CART & NAVIGATION
  // ==========================================

  // Verify empty cart page
  async verifyEmptyCart() {
    await expect(this.page).toHaveURL(/cart.html/);

    await expect(this.cartItems).toHaveCount(0);

    await this.verifyCartCount(0);
  }

  // Navigate from cart to checkout
  async proceedToCheckout() {
    await this.page.locator('#checkout').click();

    await expect(this.page)
      .toHaveURL(/checkout-step-one.html/);
  }

  // Verify checkout information page
  async verifyCheckoutPage() {
    await expect(
      this.page.locator('.title')
    ).toHaveText('Checkout: Your Information');

    await expect(
      this.page.locator('#first-name')
    ).toBeVisible();

    await expect(
      this.page.locator('#last-name')
    ).toBeVisible();

    await expect(
      this.page.locator('#postal-code')
    ).toBeVisible();
  }

}