import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import { InventoryPage } from '../pages/InventoryPage';

import { CartPage } from '../pages/CartPage';

import { CheckoutPage } from '../pages/CheckoutPage';

import checkoutData from '../test-data/checkoutData.json' with {type: 'json'};

test('Verify successful login on Saucedemo', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USERNAME!, process.env.SAUCE_PASSWORD!);

    await expect(inventoryPage.pageTitle).toBeVisible();
    await expect(page).toHaveURL(/inventory\.html/);
});

test('Verify error message on Invalid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USERNAME!, 'wrong_password');

    await expect(loginPage.errorMessage).toContainText('Username and password do not match any user');
    await expect(page).not.toHaveURL(/inventory\.html/);
});

test('Verify error message on locked_out user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('locked_out_user', process.env.SAUCE_PASSWORD!);

    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
});

test('Sort products and add item to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USERNAME!, process.env.SAUCE_PASSWORD!);

    await inventoryPage.lowToHighSort();
    await inventoryPage.firstAddToCart();

    await expect(inventoryPage.cartBadge).toHaveText('1');

});

for (const data of checkoutData) {

    test(data.testName, async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login(process.env.SAUCE_USERNAME!, process.env.SAUCE_PASSWORD!);

        await expect(inventoryPage.pageTitle).toBeVisible();
        await expect(page).toHaveURL(/inventory\.html/);
        console.log('Login Successful');

        await inventoryPage.lowToHighSort();
        await inventoryPage.firstAddToCart();

        await expect(inventoryPage.cartBadge).toHaveText('1');
        console.log('Product added to Cart');

        await inventoryPage.openCart();

        await expect(cartPage.productName).toBeVisible();
        console.log('Now in cartPage');

        await cartPage.doCheckout();
        console.log('Moving to Checkout');

        await checkoutPage.fillDetails(data.firstName, data.lastName, data.postalCode);

        if (data.expectedError === "") {
            await checkoutPage.clickFinish();
            await expect(checkoutPage.confirmationMessage).toBeVisible();
            console.log('Order Successful');
        } else {
            await expect(checkoutPage.errorMessage).toContainText(data.expectedError);
        }
    });
}