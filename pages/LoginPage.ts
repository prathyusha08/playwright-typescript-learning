import { Page, expect } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    // Navigate to SauceDemo
    async navigate() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    // Enter username
    async enterUsername(username: string) {
        await this.page.locator('#user-name').fill(username);
    }

    // Enter password
    async enterPassword(password: string) {
        await this.page.locator('#password').fill(password);
    }

    // Click Login button
    async clickLogin() {
        await this.page.locator('#login-button').click();
    }

    // Reusable login method
    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    // Verify successful login
    async verifySuccessfulLogin() {
        await expect(this.page).toHaveURL(/inventory.html/);
        await expect(this.page.locator('.title')).toHaveText('Products');
    }

    // Verify login error message
    async verifyErrorMessage(message: string) {
        await expect(this.page.locator('[data-test="error"]'))
            .toContainText(message);
    }

    // Verify password masking
    async verifyPasswordMasking() {
        await expect(this.page.locator('#password'))
            .toHaveAttribute('type', 'password');
    }
}