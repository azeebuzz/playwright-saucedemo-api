import { test, expect } from '../fixtures/testFixtures';

test('Hybrid API + UI: Verify user via API then complete UI login', async ({ page, apiClient, loginPage, inventoryPage }) => {
    // 1. Backend API check using ApiClient fixture
    const apiResponse = await apiClient.getUser(1);
    expect(apiResponse.status()).toBe(200);
    const userData = await apiResponse.json();
    expect(userData.username).toBe('Bret');

    // 2. Frontend UI verification using Page Object fixtures
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USERNAME!, process.env.SAUCE_PASSWORD!);
    await expect(inventoryPage.pageTitle).toBeVisible();
    await expect(page).toHaveURL(/inventory\.html/);
});

test('Network Mocking: Intercept API request with page.route()', async ({ page }) => {
    // 1. Intercept any request ending with /api/mock-profile and return a mocked JSON payload
    await page.route('**/api/mock-profile', async (route) => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ role: 'Senior QA Automation Engineer', status: 'Active' }),
        });
    });

    // 2. Trigger the request inside the browser context and verify the mocked response
    await page.goto('/');
    const mockedData = await page.evaluate(async () => {
        const res = await fetch('/api/mock-profile');
        return { status: res.status, data: await res.json() };
    });

    expect(mockedData.status).toBe(200);
    expect(mockedData.data.role).toBe('Senior QA Automation Engineer');
});
