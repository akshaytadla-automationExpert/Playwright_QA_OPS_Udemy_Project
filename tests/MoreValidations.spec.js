const { test, expect } = require('@playwright/test')

//test.describe.configure({mode:'parallel'});
//test.describe.configure({mode:'serial'});
test("@Web Popup validations", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com/");
    // await page.goBack();
    // await page.goForward();

    const hideShowTextbox = page.locator("#displayed-text");
    const hideBtn = page.locator("#hide-textbox");
    const showBtn = page.locator("#show-textbox");
    const confirmBtn = page.locator("#confirmbtn");
    const mouseHoverBtn = page.locator("#mousehover");
    const framesPage = page.frameLocator("#courses-iframe");
    const lifetimeAccessLink = framesPage.locator("li a[href*='lifetime-access']:visible");

    await expect(hideShowTextbox).toBeVisible();
    await hideBtn.click();
    await expect(hideShowTextbox).toBeHidden();
    await showBtn.click();
    await expect(hideShowTextbox).toBeVisible();

    //await page.pause();
    page.on('dialog', dialog => dialog.accept());
    await confirmBtn.click();
    await mouseHoverBtn.hover();

    await lifetimeAccessLink.click();

    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);



});

test("@Web Screenshot & Visual comparison", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const hideShowTextbox = page.locator("#displayed-text");    
    const hideBtn = page.locator("#hide-textbox");
    await expect(hideShowTextbox).toBeVisible();
    await hideShowTextbox.screenshot({path:'partialScreenshot.png'});
    await hideBtn.click();
    await page.screenshot({path:'screenshot.png'});
    await expect(hideShowTextbox).toBeHidden();
});

//screenshot - store -> screenshot -> 
test.only("@Web Visual", async ({ page }) => {
    await page.goto("https://www.google.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

});