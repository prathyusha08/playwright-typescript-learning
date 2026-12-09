import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { users } from '../../test-data/users';

test.describe('SauceDemo Login Tests', () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

    // TC_01: Valid Login
    test('TC_01 - Valid Login', async () => {

        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );

        await loginPage.verifySuccessfulLogin();
    });

    // TC_02: Invalid Username
    test('TC_02 - Invalid Username', async () => {

        await loginPage.login(
            users.invalidUsername.username,
            users.invalidUsername.password
        );

        await loginPage.verifyErrorMessage(
            'Username and password do not match'
        );
    });

    // TC_03: Invalid Password
    test('TC_03 - Invalid Password', async () => {

        await loginPage.login(
            users.invalidPassword.username,
            users.invalidPassword.password
        );

        await loginPage.verifyErrorMessage(
            'Username and password do not match'
        );
    });

    // TC_04: Empty Username
    test('TC_04 - Empty Username', async () => {

        await loginPage.login(
            users.emptyUsername.username,
            users.emptyUsername.password
        );

        await loginPage.verifyErrorMessage(
            'Username is required'
        );
    });

    // TC_05: Empty Password
    test('TC_05 - Empty Password', async () => {

        await loginPage.login(
            users.emptyPassword.username,
            users.emptyPassword.password
        );

        await loginPage.verifyErrorMessage(
            'Password is required'
        );
    });

    // TC_06: Both Fields Empty
    test('TC_06 - Both Fields Empty', async () => {

        await loginPage.login(
            users.emptyCredentials.username,
            users.emptyCredentials.password
        );

        await loginPage.verifyErrorMessage(
            'Username is required'
        );
    });

    // TC_07: Locked Out User
    test('TC_07 - Locked Out User', async () => {

        await loginPage.login(
            users.lockedOutUser.username,
            users.lockedOutUser.password
        );

        await loginPage.verifyErrorMessage(
            'Sorry, this user has been locked out'
        );
    });

    // TC_08: Password Masking
    test('TC_08 - Password Masking', async () => {

        await loginPage.enterPassword(
            users.validUser.password
        );

        await loginPage.verifyPasswordMasking();
    });

});