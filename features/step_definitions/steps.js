const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager');


Given('a login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions  

    const products = this.page.locator(".card-body");
    //js file - Login js - Dashboard js - 
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username, password);

});

When('Add {string} to cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    const cartPage = this.poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(productName);
    await cartPage.checkoutProduct();
});

When('Enter valid details and Place the Order', async function () {
    // Write code here that turns the phrase above into concrete actions
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.submitAndGetOrderId();
    console.log(this.orderId);
});

Then('Verify order is present in the OrderHistory page', async function () {
    // Write code here that turns the phrase above into concrete actions
    await this.dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});

Given('a login to Ecommerce2 application with {string} and {string}', async function (userNameValue, passwordValue) {
    // Write code here that turns the phrase above into concrete actions
    
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = this.page.locator('#username');
    const password = this.page.locator("[type='password']");
    const signInBtn = this.page.locator('#signInBtn');
    console.log(await this.page.title());

    await userName.fill(userNameValue);
    await password.fill(passwordValue);
    await signInBtn.click();

});

Then('Verify Error message is displayed', async function () {
    // Write code here that turns the phrase above into concrete actions
    // Incorrect username and password validation
    const alertMsg = this.page.locator("[style*='block']");
    console.log(await alertMsg.textContent());
    await expect(alertMsg).toContainText("Incorrect");
});