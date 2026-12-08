const { test, expect } = require('@playwright/test');

test('Browser Context Playwright Test', async ({ browser }) => {
   // Chrome - plugins / cookies
   const context = await browser.newContext();
   const page = await context.newPage();
   const userName = page.locator('#username');
   const password = page.locator("[type='password']");
   const signInBtn = page.locator('#signInBtn');
   const alertMsg = page.locator("[style*='block']");
   const multipleProducts = page.locator(".card-body a");


   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title());

   // css, xpath
   await userName.fill("rahulshettyacademy");
   await password.fill("Learning@830$3mK2");
   await signInBtn.click();

   // Incorrect username and password validation
   console.log(await alertMsg.textContent());
   await expect(alertMsg).toContainText("Incorrect");

   //type - fill
   await userName.fill("");
   await userName.fill("rahulshettyacademy");
   await signInBtn.click();

   // Title of 1st product
   //console.log(await multipleProducts.first().textContent());
   //await expect(multipleProducts.first()).toContainText("iphone X");

   // Title of 2nd product
   //console.log(await multipleProducts.nth(1).textContent());
   //await expect(multipleProducts.nth(1)).toContainText("Samsung Note 8");

   const allTitles = await multipleProducts.allTextContents();
   console.log(allTitles);

});

test('UI Controls', async ({ page }) => {
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const userName = page.locator('#username');
   const signInBtn = page.locator('#signInBtn');
   const radioBtn = page.locator(".radiotextsty").last();
   const dropdown = page.locator("select.form-control");
   const okayBtn = page.locator("#okayBtn");
   const iAgreeCheckBox = page.locator("#terms");
   const documentLink = page.locator("[href*='documents-request']");

   await dropdown.selectOption("consult");
   await radioBtn.click();
   await okayBtn.click();

   console.log(await radioBtn.isChecked());
   await expect(radioBtn).toBeChecked();

   await iAgreeCheckBox.click();
   await expect(iAgreeCheckBox).toBeChecked();
   await iAgreeCheckBox.uncheck();
   expect(await iAgreeCheckBox.isChecked()).toBeFalsy();

   await expect(documentLink).toHaveAttribute("class", "blinkingTexts");

   await page.pause();

});

test('Child windows handling', async ({ browser }) => {
   const context = await browser.newContext();
   const page = await context.newPage();
   const userName = page.locator('#username');

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const documentLink = page.locator("[href*='documents-request']");

   const [newPage] = await Promise.all(
      [
         context.waitForEvent('page'), // listen to any new page pending, rejected, fulfilled
         documentLink.click(),
      ]) // New page is opened

   const text = await newPage.locator(".red").textContent();
   const arrayText = text.split("@");
   const domain = arrayText[1].split(" ")[0];
   //console.log(domain);
   await userName.fill(domain);
   console.log(await userName.inputValue());

});

// test('Page Playwright Test 1', async({page})=>{
//    await page.goto("https://google.com");
//    // get title - assertion
//    console.log(await page.title());
//    await expect(page).toHaveTitle("Google");


// });

//test.only('Page Playwright Test 2', async({page})=>{
//   await page.goto("https://google.com");
//   // get title - assertion
//   console.log(await page.title());
//   await expect(page).toHaveTitle("Google");
//});


// test('First Playwright Test', async function (){
//    // Playwright code 
//    // step 1 : Open browser
//    // step 2 : Enter Username and Password
//    // step 3 : Click on Login button
// });


test('Page Playwright Test', async ({ browser, page }) => {
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

});