const { test, expect } = require('@playwright/test');
const { customtest } = require('../utils/test-base');

const { POManager } = require('../pageobjects/POManager');
//JSON -> String -> JS Object
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')[0]));

test('Client App Login', async ({ page }) => {

   const poManager = new POManager(page);

   console.log(require('os').cpus().length);

   //js file - Login js - Dashboard js - 
   const loginPage = poManager.getLoginPage();
   await loginPage.goTo();
   await loginPage.validLogin(dataset.username, dataset.password);
   const dashboardPage = poManager.getDashboardPage();
   await dashboardPage.searchProductAddCart(dataset.productName);
   await dashboardPage.navigateToCart();

   const cartPage = poManager.getCartPage();
   await cartPage.verifyProductIsDisplayed(dataset.productName);
   await cartPage.checkoutProduct();

   const ordersReviewPage = poManager.getOrdersReviewPage();
   await ordersReviewPage.searchCountryAndSelect("ind", "India");
   const orderId = await ordersReviewPage.submitAndGetOrderId();
   console.log(orderId);

   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

});
