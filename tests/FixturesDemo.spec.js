const { test, expect, request } = require('@playwright/test');
const { customtest } = require('../utils/fixtures.js');

customtest('Fixures Demo', async ({ authenticatedPage, createOrder, testDataForOrder }) => {
    //Login to application create order and verify if the order is created from history page
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/");
    const ordersLink = authenticatedPage.locator("button[routerlink*='myorders']");
    await ordersLink.click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);
    

})