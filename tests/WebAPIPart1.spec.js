const { test, expect, request } = require('@playwright/test');
const APIUtils = require('../utils/APIUtils');
const loginPayload = { userEmail: "demotest@demo.com", userPassword: "Learning@123" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };

let response;
// {userEmail: "demotest@demo.com", userPassword: "Learning@123"}

test.beforeAll(async () => {
   const apiContext = await request.newContext();
   const apiUtils = new APIUtils(apiContext, loginPayload);
   response = await apiUtils.createOrder(orderPayload);
});

//create order is success
test('@API Place the order', async ({ page }) => {

   await page.addInitScript(value => {
      window.localStorage.setItem('token', value);
   }, response.token);
   await page.goto("https://rahulshettyacademy.com/client/");
   const ordersLink = page.locator("button[routerlink*='myorders']");
   await ordersLink.click();
   await page.locator("tbody").waitFor();

   const rows = page.locator("tbody tr");
   const orderIdDetails = page.locator(".col-text");

   const rowCount = await rows.count();

   for (let i = 0; i < rowCount; i++) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (response.orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }

   const orderIdDetailsText = await orderIdDetails.textContent();
   await page.pause();
   console.log(orderIdDetailsText);
   expect(response.orderId.includes(orderIdDetailsText)).toBeTruthy();

   //await page.pause();

});

// Verify if order created is showing in order history page
// Precondition - create order
