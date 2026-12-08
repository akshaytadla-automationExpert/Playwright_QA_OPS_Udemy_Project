const { test, expect, request } = require('@playwright/test');
const APIUtils = require('../utils/APIUtils');
const loginPayload = { userEmail: "demotest@demo.com", userPassword: "Learning@123" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
const fakePayloadOrders = { data: [], message: "No Orders" };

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

   await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
      async route => {
         //intercepting response - API Response -> { playwright fake response } -> browser -> render data on UI

         const response = await page.request.fetch(route.request());
         let body = JSON.stringify(fakePayloadOrders);
         route.fulfill(
            {
               response,
               body,

            }
         );

      }

   );

   const ordersLink = page.locator("button[routerlink*='myorders']");
   await ordersLink.click();
   //await page.pause();

   await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
   console.log(await page.locator(".mt-4").textContent());

});

// Verify if order created is showing in order history page
// Precondition - create order
