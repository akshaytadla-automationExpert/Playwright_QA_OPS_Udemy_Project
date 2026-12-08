const { test, expect } = require('@playwright/test');


test('Security test request intercept', async ({ page }) => {

    //login and reach orders page
    await page.goto("https://rahulshettyacademy.com/client/");
    const emailId = "automation@demo.com";
    const email = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const loginBtn = page.locator("[value='Login']");
    const ordersLink = page.locator("button[routerlink*='myorders']");

    await email.fill(emailId);
    await password.fill("Demo@123");
    await loginBtn.click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await ordersLink.click();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6af5b85092a4341c4c14117b' }));
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
    //await page.pause();
    

});

