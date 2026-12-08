const base = require('@playwright/test');
const { APIUtils } = require('./APIUtils.js');
const { request } = require('@playwright/test');
const loginPayload = { userEmail: "demotest@demo.com", userPassword: "Learning@123" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "6af5b9a092a4341c4c1413ed" }] };

exports.customtest = base.test.extend({
    authenticatedPage: async({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client/");

        const emailId = "automation@demo.com";
        const email = page.locator("#userEmail");
        const password = page.locator("#userPassword");
        const loginBtn = page.locator("[value='Login']");

        await email.fill(emailId);
        await password.fill("Demo@123");
        await loginBtn.click();
        await page.waitForLoadState('networkidle');
        await use(page);
        await apiContext.close();
    },
    createOrder: async({}, use) => {
        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload);
        const response = await apiUtils.createOrder(orderPayload);
        await use(response);
        await apiContext.dispose();
    },
    testDataForOrder: {
        productName: 'ADIDAS ORIGINAL',

    }

});