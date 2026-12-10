import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    this.page = page;

    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('.product_sort_container');
    this.inventoryItems = page.locator('.inventory_item');
  }

  // Verify products are displayed
  async verifyProductsDisplayed() {
    await expect(this.inventoryItems.first()).toBeVisible();
    await expect(this.productNames.first()).toBeVisible();
    await expect(this.productPrices.first()).toBeVisible();
  }

  // Get all product names
  async getProductNames(): Promise<string[]> {
    return await this.productNames.allTextContents();
  }

  // Get all product prices
  async getProductPrices(): Promise<number[]> {
    const prices = await this.productPrices.allTextContents();

    return prices.map(price =>
      Number(price.replace('$', '').trim())
    );
  }

  // Sort products
  async sortProducts(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  // Open product details
  async openProduct(productName: string) {
    await this.productNames
    .getByText(productName, { exact: true })
    .click();

  await expect(this.page).toHaveURL(/inventory-item.html/);

  await expect(
    this.page.locator('.inventory_details_name')
  ).toHaveText(productName);
 }

  // Navigate back to products
  async backToProducts() {
    await this.page.locator('#back-to-products').click();
  }

  // Verify inventory page
  async verifyInventoryPage() {
    await expect(this.page).toHaveURL(/inventory.html/);
  }
}