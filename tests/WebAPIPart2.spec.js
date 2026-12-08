//Login from UI -> .json
//test browser -> .json, cart, order, orderDetails, orderHistory

const { test, expect } = require('@playwright/test');
let webContext;

test.beforeAll(async ({ browser }) => {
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
    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });
});

test('@API Client App Login', async () => {
    const productName = "ZARA COAT 3";
    const productQuantity = 1;
    const emailId = "automation@demo.com";

    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");

    const products = page.locator(".card-body");
    const cart = page.locator("[routerlink*='cart']");
    const productOnCart = page.locator("h3:has-text('ZARA COAT 3')");
    const checkout = page.locator("text=Checkout");
    const country = page.locator("[placeholder*='Country']");
    const dropdownOptions = page.locator(".ta-results");
    const disabledEmailId = page.locator(".user__name [type='text']").first();
    const placeOrderBtn = page.locator(".action__submit");
    const creditCardNumber = page.locator("div input[type='text']").first();
    const expiryDateMonth = page.locator("select.input").first();
    const expiryDateYear = page.locator("select.input").last();

    //const cvvCode = page.locator("text=CVV Code ").below("input");
    const cvvCode = page.locator("div input[type='text']").nth(1);
    const nameOnCard = page.locator("div input[type='text']").nth(2);
    const applyCoupon = page.locator("[name='coupon']");
    const shippingEmailId = page.locator("div input[type='text']").last();

    const applyCouponBtn = page.locator("[type='submit']");
    const couponApplied = page.locator("p:has-text('* Coupon Applied')");
    const thankYouMessage = page.locator(".hero-primary");
    const orderId = page.locator(".em-spacer-1 .ng-star-inserted");

    const ordersLink = page.locator("button[routerlink*='myorders']");
    const rows = page.locator("tbody tr");

    const orderIdDetails = page.locator(".col-text");



    await page.locator(".card-body b").first().waitFor();

    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await products.count();

    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await cart.click();
    await page.locator("div li").first().waitFor();
    const bool = await productOnCart.isVisible();
    expect(bool).toBeTruthy();

    await checkout.click();
    await creditCardNumber.fill("");
    await creditCardNumber.fill("4542 9931 9292 2293");
    await expiryDateMonth.selectOption("11");
    await expiryDateYear.selectOption("31");
    await cvvCode.fill("492");
    await nameOnCard.fill("Test User");
    await applyCoupon.fill("rahulshettyacademy");
    await applyCouponBtn.click();
    await couponApplied.waitFor();

    await shippingEmailId.fill("");
    await shippingEmailId.fill(emailId);

    await country.pressSequentially("ind", { delay: 150 });
    // OR
    //await country.pressSequentially("ind");

    await dropdownOptions.waitFor();
    const options = dropdownOptions.locator("button");

    const optionCount = await options.count();
    for (let i = 0; i < optionCount; i++) {
        const text = await options.nth(i).textContent();

        // if(text.trim() === "India"){
        // OR
        if (text === " India") {
            await options.nth(i).click();
            break;
        }
    }

    await expect(disabledEmailId).toHaveText(emailId);
    await placeOrderBtn.click();

    await expect(thankYouMessage).toHaveText(" Thankyou for the order. ");
    await expect(orderId).toBeVisible();
    const orderIdText = await orderId.textContent();
    console.log(orderIdText);

    await ordersLink.click();
    await page.locator("tbody").waitFor();
    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderIdText.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIdDetailsText = await orderIdDetails.textContent();
    console.log(orderIdDetailsText);
    expect(orderIdText.includes(orderIdDetailsText)).toBeTruthy();



    //await page.pause();

});

test('@API Test Case 2', async () => {
    const productName = "ZARA COAT 3";
    const productQuantity = 1;
    const emailId = "automation@demo.com";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = page.locator(".card-body");
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
});
