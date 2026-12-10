import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  // Enter customer information
  async enterCustomerDetails(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {
    await this.page.locator('#first-name').fill(firstName);
    await this.page.locator('#last-name').fill(lastName);
    await this.page.locator('#postal-code').fill(postalCode);
  }

  // Continue checkout
  async clickContinue() {
    await this.page.locator('#continue').click();
  }

  // Verify validation error
  async verifyErrorMessage(message: string) {
    await expect(
      this.page.locator('[data-test="error"]')
    ).toContainText(message);
  }

  // Verify checkout overview
  async verifyCheckoutOverview() {
    await expect(this.page)
      .toHaveURL(/checkout-step-two.html/);

    await expect(this.page.locator('.title'))
      .toHaveText('Checkout: Overview');
  }

  // Verify order summary and total
  async verifyOrderSummary() {
    await expect(
      this.page.locator('.cart_item')
    ).toHaveCount(1);

    const priceText = await this.page
      .locator('.inventory_item_price').innerText();

    const subtotalText = await this.page
      .locator('.summary_subtotal_label').innerText();

    const taxText = await this.page
      .locator('.summary_tax_label').innerText();

    const totalText = await this.page
      .locator('.summary_total_label').innerText();

    const price = Number(priceText.replace('$', ''));
    const subtotal = Number(subtotalText.split('$')[1]);
    const tax = Number(taxText.split('$')[1]);
    const total = Number(totalText.split('$')[1]);

    expect(subtotal).toBe(price);

    // Compare currency values in cents to avoid floating-point errors
    expect(Math.round(total * 100))
      .toBe(Math.round((subtotal + tax) * 100));
  }

  // Finish checkout
  async finishCheckout() {
    await this.page.locator('#finish').click();
  }

  // Verify successful order
  async verifyOrderSuccess() {
    await expect(this.page)
      .toHaveURL(/checkout-complete.html/);

    await expect(
      this.page.locator('.complete-header')
    ).toHaveText('Thank you for your order!');
  }

  // Cancel checkout
  async cancelCheckout() {
    await this.page.locator('#cancel').click();
  }
}