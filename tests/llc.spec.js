const { test, expect } = require('@playwright/test');

test('Playwright Special locators', async ({ page }) => {

   await page.goto("https://rahulshettyacademy.com/angularpractice/");
   await page.getByLabel("Check me out if you Love IceCreams!").click();
   await page.getByLabel("Employed").check();
   await page.getByLabel("Gender").selectOption("Female");

   await page.getByPlaceholder("Password").fill("Demo@123");
   //await page.getByLabel("Password").fill("Demo@123");
   // Here, if input is present inside Label tag, then we can use getByLabel to fill the input field.
   // Also, if input and label are not associated with each other, but in for attribute, id attribute value of button is present.
   // Then also, we can use getByLabel to fill the input field.
   // But, if above two conditions are not satisfied, then we cannot use getByLabel to fill the input field. In that case, we can use getByPlaceholder to fill the input field.

   await page.getByRole("button", { name: "Submit" }).click();
   const successMessageVisible = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

   // Adding expect timeouts in step level
   // 5 second is default expect timeout for Playwright. If we want to increase the timeout, then we can use below code.
   await page.getByText("Success! The Form has been submitted successfully!.").tobevisible({ timeout: 10000 });

   expect(successMessageVisible).toBeTruthy();
   await page.getByRole("link", { name: "Shop" }).click();
   await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button").click();

   // Here, , {name: "Add"} is not used as there is only one button in the card-body. 
   // If there are multiple buttons, then we can use {name: "Add"} to click on the correct button.

});


test('Playwright Test Level test', async ({ page }) => {

   // Priority of Timout 
   // Global > Test Level > Step Level


   // 60 seconds timeout for this test
   test.setTimeout(60000);

   // 60 seconds action timeout for all steps in this test
   page.setDefaultTimeout(60000);

   // Adding expect timeouts in test level
   const slowExpect = expect.configure({ timeout: 9000 });

   await page.goto("https://rahulshettyacademy.com/angularpractice/");
   await page.getByLabel("Check me out if you Love IceCreams!").click();
   await page.getByLabel("Employed").check();
   await page.getByLabel("Gender").selectOption("Female");

   await page.getByPlaceholder("Password").fill("Demo@123");
   //await page.getByLabel("Password").fill("Demo@123");
   // Here, if input is present inside Label tag, then we can use getByLabel to fill the input field.
   // Also, if input and label are not associated with each other, but in for attribute, id attribute value of button is present.
   // Then also, we can use getByLabel to fill the input field.
   // But, if above two conditions are not satisfied, then we cannot use getByLabel to fill the input field. In that case, we can use getByPlaceholder to fill the input field.

   await page.getByRole("button", { name: "Submit" }).click();
   const successMessageVisible = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

   await page.getByText("Success! The Form has been submitted successfully!.").tobevisible();

   slowExpect(successMessageVisible).toBeTruthy();
   await page.getByRole("link", { name: "Shop" }).click();

   await slowExpect(page.locator(".my-4").first()).toHaveText("Shop");


   await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button").click();

   // Here, , {name: "Add"} is not used as there is only one button in the card-body. 
   // If there are multiple buttons, then we can use {name: "Add"} to click on the correct button.

});