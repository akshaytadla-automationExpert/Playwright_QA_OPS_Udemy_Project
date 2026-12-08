# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MoreValidations.spec.js >> @Web Visual
- Location: tests\MoreValidations.spec.js:51:6

# Error details

```
Error: expect(Buffer).toMatchSnapshot(expected) failed

  4680 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: landing.png

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - link "About" [ref=e4] [cursor=pointer]:
      - /url: https://about.google/?fg=1&utm_source=google-IN&utm_medium=referral&utm_campaign=hp-header
    - link "Store" [ref=e5] [cursor=pointer]:
      - /url: https://store.google.com/IN?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IN
    - generic [ref=e7]:
      - generic [ref=e8]:
        - link "Gmail" [ref=e10] [cursor=pointer]:
          - /url: https://mail.google.com/mail/&ogbl
        - link "Search for Images" [ref=e12] [cursor=pointer]:
          - /url: https://www.google.com/imghp?hl=en&ogbl
          - text: Images
      - button "Google apps" [ref=e15] [cursor=pointer]
      - link "Sign in" [ref=e20] [cursor=pointer]:
        - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/&ec=futura_exp_og_so_72776762_e
  - img "Google" [ref=e23]
  - search [ref=e31]:
    - generic [ref=e33]:
      - generic [ref=e34]:
        - generic [ref=e35]:
          - status [ref=e36]
          - alert [ref=e37]
        - generic [ref=e38]:
          - button "Add files, tools, and select a model" [ref=e44] [cursor=pointer]
          - combobox "Search" [active] [ref=e49]
          - generic [ref=e50]:
            - generic [ref=e51]:
              - button "Search by voice" [ref=e54] [cursor=pointer]
              - button "Search by image" [ref=e59] [cursor=pointer]
            - link "AI Mode" [ref=e62] [cursor=pointer]
      - generic [ref=e70]:
        - button "Google Search" [ref=e71] [cursor=pointer]
        - button "I'm Feeling Lucky" [ref=e72] [cursor=pointer]
  - generic [ref=e73]:
    - link "Explore Android's new scam safety features today" [ref=e82] [cursor=pointer]
    - generic:
      - generic:
        - generic:
          - generic:
            - generic:
              - generic:
                - generic:
                  - generic:
                    - dialog "Choose Chrome, the browser built by Google":
                      - generic [ref=e92]:
                        - generic [ref=e93]:
                          - heading "Choose Chrome, the browser built by Google" [level=2] [ref=e94]
                          - generic [ref=e95]: Try a fast, secure browser with automatic updates
                        - generic [ref=e96]:
                          - button "Do not use Chrome" [ref=e97] [cursor=pointer]
                          - button "Download Chrome" [ref=e100] [cursor=pointer]
                        - generic [ref=e109]:
                          - generic [ref=e110]:
                            - text: By downloading Chrome, you agree to the
                            - link "Google Terms of Service" [ref=e111] [cursor=pointer]:
                              - /url: https://policies.google.com/terms
                            - text: and
                            - link "Chrome and ChromeOS Additional Terms of Service" [ref=e112] [cursor=pointer]:
                              - /url: https://www.google.com/chrome/terms/
                            - text: .
                          - generic [ref=e114]:
                            - checkbox "Help make Google Chrome better by automatically sending usage statistics and crash reports to Google. Learn more about automatic reports." [checked] [ref=e115]
                            - generic [ref=e116]:
                              - text: Help make Google Chrome better by automatically sending usage statistics and crash reports to Google.
                              - link "Learn more about automatic reports" [ref=e117] [cursor=pointer]:
                                - /url: https://support.google.com/chrome/answer/96817
                              - text: .
    - generic [ref=e119]:
      - text: "Google offered in:"
      - link "हिन्दी" [ref=e120] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_KlDm78s_xeDrXudeSe_NVW8KbxU%3D&hl=hi&source=homepage&sa=X&ved=2ahUKEwij38Ca06WYAxVTm68BHeD9FlEQ2ZgBegQIABAn
      - link "বাংলা" [ref=e121] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_KlDm78s_xeDrXudeSe_NVW8KbxU%3D&hl=bn&source=homepage&sa=X&ved=2ahUKEwij38Ca06WYAxVTm68BHeD9FlEQ2ZgBegQIABAo
      - link "తెలుగు" [ref=e122] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_KlDm78s_xeDrXudeSe_NVW8KbxU%3D&hl=te&source=homepage&sa=X&ved=2ahUKEwij38Ca06WYAxVTm68BHeD9FlEQ2ZgBegQIABAp
      - link "मराठी" [ref=e123] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_KlDm78s_xeDrXudeSe_NVW8KbxU%3D&hl=mr&source=homepage&sa=X&ved=2ahUKEwij38Ca06WYAxVTm68BHeD9FlEQ2ZgBegQIABAq
      - link "தமிழ்" [ref=e124] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_KlDm78s_xeDrXudeSe_NVW8KbxU%3D&hl=ta&source=homepage&sa=X&ved=2ahUKEwij38Ca06WYAxVTm68BHeD9FlEQ2ZgBegQIABAr
      - link "ગુજરાતી" [ref=e125] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_KlDm78s_xeDrXudeSe_NVW8KbxU%3D&hl=gu&source=homepage&sa=X&ved=2ahUKEwij38Ca06WYAxVTm68BHeD9FlEQ2ZgBegQIABAs
      - link "ಕನ್ನಡ" [ref=e126] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_KlDm78s_xeDrXudeSe_NVW8KbxU%3D&hl=kn&source=homepage&sa=X&ved=2ahUKEwij38Ca06WYAxVTm68BHeD9FlEQ2ZgBegQIABAt
      - link "മലയാളം" [ref=e127] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_KlDm78s_xeDrXudeSe_NVW8KbxU%3D&hl=ml&source=homepage&sa=X&ved=2ahUKEwij38Ca06WYAxVTm68BHeD9FlEQ2ZgBegQIABAu
      - link "ਪੰਜਾਬੀ" [ref=e128] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_KlDm78s_xeDrXudeSe_NVW8KbxU%3D&hl=pa&source=homepage&sa=X&ved=2ahUKEwij38Ca06WYAxVTm68BHeD9FlEQ2ZgBegQIABAv
  - contentinfo [ref=e130]:
    - generic [ref=e131]: India
    - generic [ref=e132]:
      - generic [ref=e133]:
        - link "Advertising" [ref=e134] [cursor=pointer]:
          - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
        - link "Business" [ref=e135] [cursor=pointer]:
          - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
        - link "How Search works" [ref=e136] [cursor=pointer]:
          - /url: https://google.com/search/howsearchworks/?fg=1
      - generic [ref=e137]:
        - link "Privacy" [ref=e138] [cursor=pointer]:
          - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
        - link "Terms" [ref=e139] [cursor=pointer]:
          - /url: https://policies.google.com/terms?hl=en-IN&fg=1
        - button "Settings" [ref=e143] [cursor=pointer]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test')
  2  | 
  3  | //test.describe.configure({mode:'parallel'});
  4  | //test.describe.configure({mode:'serial'});
  5  | test("@Web Popup validations", async ({ page }) => {
  6  |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  7  |     // await page.goto("https://www.google.com/");
  8  |     // await page.goBack();
  9  |     // await page.goForward();
  10 | 
  11 |     const hideShowTextbox = page.locator("#displayed-text");
  12 |     const hideBtn = page.locator("#hide-textbox");
  13 |     const showBtn = page.locator("#show-textbox");
  14 |     const confirmBtn = page.locator("#confirmbtn");
  15 |     const mouseHoverBtn = page.locator("#mousehover");
  16 |     const framesPage = page.frameLocator("#courses-iframe");
  17 |     const lifetimeAccessLink = framesPage.locator("li a[href*='lifetime-access']:visible");
  18 | 
  19 |     await expect(hideShowTextbox).toBeVisible();
  20 |     await hideBtn.click();
  21 |     await expect(hideShowTextbox).toBeHidden();
  22 |     await showBtn.click();
  23 |     await expect(hideShowTextbox).toBeVisible();
  24 | 
  25 |     //await page.pause();
  26 |     page.on('dialog', dialog => dialog.accept());
  27 |     await confirmBtn.click();
  28 |     await mouseHoverBtn.hover();
  29 | 
  30 |     await lifetimeAccessLink.click();
  31 | 
  32 |     const textCheck = await framesPage.locator(".text h2").textContent();
  33 |     console.log(textCheck.split(" ")[1]);
  34 | 
  35 | 
  36 | 
  37 | });
  38 | 
  39 | test("@Web Screenshot & Visual comparison", async ({ page }) => {
  40 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  41 |     const hideShowTextbox = page.locator("#displayed-text");    
  42 |     const hideBtn = page.locator("#hide-textbox");
  43 |     await expect(hideShowTextbox).toBeVisible();
  44 |     await hideShowTextbox.screenshot({path:'partialScreenshot.png'});
  45 |     await hideBtn.click();
  46 |     await page.screenshot({path:'screenshot.png'});
  47 |     await expect(hideShowTextbox).toBeHidden();
  48 | });
  49 | 
  50 | //screenshot - store -> screenshot -> 
  51 | test.only("@Web Visual", async ({ page }) => {
  52 |     await page.goto("https://www.google.com/");
> 53 |     expect(await page.screenshot()).toMatchSnapshot('landing.png');
     |                                     ^ Error: expect(Buffer).toMatchSnapshot(expected) failed
  54 | 
  55 | });
```