const { test, expect } = require('@playwright/test');

test('@Webst Client App Login', async ({ page }) => {
   await page.goto("https://rahulshettyacademy.com/client/");
   const emailId = "automation@demo.com";
   const productName = "ZARA COAT 3";
   const productQuantity = 1;
   const email = page.getByPlaceholder("email@example.com");
   const password = page.getByPlaceholder("enter your passsword");
   const loginBtn = page.getByRole('button', { name: "Login" });

   const products = page.locator(".card-body");

   const cart = page.getByRole("listitem").getByRole("button", { name: "Cart" });
   const productOnCart = page.getByText(productName);
   const checkout = page.getByRole("button", { name: "Checkout" });

   const creditCardNumber = page.getByRole("textbox").first();
   const expiryDateMonth = page.getByRole("combobox").first();
   const expiryDateYear = page.getByRole("combobox").nth(1);
   const cvvCode = page.getByRole("textbox").nth(1);
   const nameOnCard = page.getByRole("textbox").nth(2);
   const applyCoupon = page.getByRole("textbox").nth(3);
   const applyCouponBtn = page.getByRole("button", { name: "Apply Coupon" });
   const couponApplied = page.getByText("* Coupon Applied");

   const shippingEmailId = page.getByRole("textbox").nth(4);
   const country = page.getByPlaceholder("Select Country");
   const dropdownOptions = page.locator(".ta-results");

   const placeOrderBtn = page.getByText("Place Order ");

   const thankYouMessage = page.getByText("Thankyou for the order.");
   const orderId = page.locator(".em-spacer-1 .ng-star-inserted");

   const ordersLink = page.getByRole("button", { name: "  ORDERS" });
   const orderIdDetails = page.locator(".col-text");


   await email.fill(emailId);
   await password.fill("Demo@123");
   await loginBtn.click();

   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   await page.locator(".card-body").filter({ hasText: productName }).getByRole("button", { name: "Add To Cart" }).click();

   await cart.click();

   await page.locator("div li").first().waitFor();
   await expect(productOnCart).toBeVisible();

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

   await page.getByRole("button", { name: "India" }).nth(1).click();
   //await dropdownOptions.locator("button").filter({hasText: "India"}).click();

   await placeOrderBtn.click();

   await expect(thankYouMessage).toBeVisible();

   await expect(orderId).toBeVisible();
   const orderIdText = await orderId.textContent();
   const orderIdText1 = orderIdText.split("|")[1].trim();
   console.log(orderIdText1);

   await ordersLink.click();
   await page.locator("tbody").waitFor();

   await page.locator("tbody tr").filter({ hasText: orderIdText1 }).locator("button").first().click();

   await page.locator(".col-text").first().waitFor();

   const orderIdDetailsText = await orderIdDetails.textContent();
   console.log(orderIdDetailsText);
   expect(orderIdText.includes(orderIdDetailsText)).toBeTruthy();



   //await page.pause();

});
