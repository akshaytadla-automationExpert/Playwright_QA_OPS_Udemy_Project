const { test, expect } = require('@playwright/test');

test('Browser Context Playwright Test 1', async ({ browser }) => {
    // Chrome - plugins / cookies
    const context = await browser.newContext();
    const page = await context.newPage();

    //Aborting CSS requests
    await page.route("**/*.css", route => route.abort());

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

test('Browser Context Playwright Test 2', async ({ browser }) => {
    // Chrome - plugins / cookies
    const context = await browser.newContext();
    const page = await context.newPage();

    //Aborting Image requests
    await page.route("**/*.{jpg,png,jpeg}", route => route.abort());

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


test.only('Browser Context Playwright Test 3', async ({ browser }) => {
    // Chrome - plugins / cookies
    const context = await browser.newContext();
    const page = await context.newPage();

    //Aborting Image requests
    //await page.route("**/*.{jpg,png,jpeg}", route => route.abort());

    const userName = page.locator('#username');
    const password = page.locator("[type='password']");
    const signInBtn = page.locator('#signInBtn');
    const alertMsg = page.locator("[style*='block']");
    const multipleProducts = page.locator(".card-body a");

    page.on('request', request => console.log(request.url()));
    page.on('response', response => console.log(response.url(), response.status()));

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