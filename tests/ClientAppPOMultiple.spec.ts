import { test, expect } from '@playwright/test';
import { customTest } from '../utils_ts/test-base';
import { POManager } from '../pageobjects_ts/POManager';

//JSON -> String -> JS Object
const dataset = JSON.parse(JSON.stringify(require('../utils_ts/placeorderTestData.json')));

for (const data of dataset) {
   test(`@Web Client App Login for ${data.productName}`, async ({ page }) => {

      const poManager = new POManager(page);

      //js file - Login js - Dashboard js - 
      const loginPage = poManager.getLoginPage();
      await loginPage.goTo();
      await loginPage.validLogin(data.username, data.password);
      const dashboardPage = poManager.getDashboardPage();
      await dashboardPage.searchProductAddCart(data.productName);
      await dashboardPage.navigateToCart();

      const cartPage = poManager.getCartPage();
      await cartPage.verifyProductIsDisplayed(data.productName);
      await cartPage.checkoutProduct();

      const ordersReviewPage = poManager.getOrdersReviewPage();
      await ordersReviewPage.searchCountryAndSelect("ind", "India");
      let orderId:any;
      orderId = await ordersReviewPage.submitAndGetOrderId();
      console.log(orderId);

      await dashboardPage.navigateToOrders();
      const ordersHistoryPage = poManager.getOrdersHistoryPage();
      await ordersHistoryPage.searchOrderAndSelect(orderId);
      expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

   });
}

customTest('@Web Client App Login Custom Test', async ({ page, testDataFromOrder }) => {

      const poManager = new POManager(page);

      //js file - Login js - Dashboard js - 
      const loginPage = poManager.getLoginPage();
      await loginPage.goTo();
      await loginPage.validLogin(testDataFromOrder.username, testDataFromOrder.password);
      const dashboardPage = poManager.getDashboardPage();
      await dashboardPage.searchProductAddCart(testDataFromOrder.productName);
      await dashboardPage.navigateToCart();

      const cartPage = poManager.getCartPage();
      await cartPage.verifyProductIsDisplayed(testDataFromOrder.productName);
      await cartPage.checkoutProduct();

     

   });

// Test files will run in parallel
// Individual tests in the file will run in sequence
