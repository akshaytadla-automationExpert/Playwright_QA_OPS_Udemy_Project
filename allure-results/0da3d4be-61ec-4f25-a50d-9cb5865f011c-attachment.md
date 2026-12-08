# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: NetworkTest3.spec.js >> Browser Context Playwright Test 3
- Location: tests\NetworkTest3.spec.js:94:6

# Error details

```
TimeoutError: locator.textContent: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('[style*=\'block\']')

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - navigation [ref=f1e5]:
    - link "ProtoCommerce" [ref=f1e6] [cursor=pointer]:
      - /url: "#"
    - list [ref=f1e7]:
      - listitem [ref=f1e8]:
        - link "Home" [ref=f1e9] [cursor=pointer]:
          - /url: /angularpractice
      - listitem [ref=f1e10]:
        - link "Shop" [ref=f1e11] [cursor=pointer]:
          - /url: /angularpractice/shop
  - generic [ref=f1e12]:
    - navigation [ref=f1e13]:
      - generic [ref=f1e14]:
        - link "ProtoCommerce Home" [ref=f1e15] [cursor=pointer]:
          - /url: "#"
        - list [ref=f1e17]:
          - listitem [ref=f1e18]:
            - generic [ref=f1e19] [cursor=pointer]:
              - text: Checkout ( 0 )
              - generic [ref=f1e20]: (current)
    - generic [ref=f1e22]:
      - generic [ref=f1e23]:
        - heading "Shop Name" [level=1] [ref=f1e24]
        - generic [ref=f1e25]:
          - link "Category 1" [ref=f1e26] [cursor=pointer]:
            - /url: "#"
          - link "Category 2" [ref=f1e27] [cursor=pointer]:
            - /url: "#"
          - link "Category 3" [ref=f1e28] [cursor=pointer]:
            - /url: "#"
      - generic [ref=f1e29]:
        - generic [ref=f1e30]:
          - list [ref=f1e31]:
            - listitem [ref=f1e32]
            - listitem [ref=f1e33]
            - listitem [ref=f1e34]
          - listbox [ref=f1e35]:
            - img "First slide" [ref=f1e37]
          - button "Previous" [ref=f1e38] [cursor=pointer]
          - button "Next" [ref=f1e41] [cursor=pointer]
        - generic [ref=f1e44]:
          - generic [ref=f1e46]:
            - link [ref=f1e47] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e48]:
              - heading [level=4] [ref=f1e49]:
                - link "iphone X" [ref=f1e50] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e51]
              - paragraph [ref=f1e52]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e53]:
              - button "Add " [ref=f1e54] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e55]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e57]:
            - link [ref=f1e58] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e59]:
              - heading [level=4] [ref=f1e60]:
                - link "Samsung Note 8" [ref=f1e61] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e62]
              - paragraph [ref=f1e63]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e64]:
              - button "Add " [ref=f1e65] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e66]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e68]:
            - link [ref=f1e69] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e70]:
              - heading [level=4] [ref=f1e71]:
                - link "Nokia Edge" [ref=f1e72] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e73]
              - paragraph [ref=f1e74]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e75]:
              - button "Add " [ref=f1e76] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e77]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e79]:
            - link [ref=f1e80] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e81]:
              - heading [level=4] [ref=f1e82]:
                - link "Blackberry" [ref=f1e83] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e84]
              - paragraph [ref=f1e85]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e86]:
              - button "Add " [ref=f1e87] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e88]: 
              - text: ★ ★ ★ ★ ☆
    - contentinfo [ref=f1e89]:
      - paragraph [ref=f1e91]: Copyright © ProtoCommerce 2018
```

# Test source

```ts
  20  | 
  21  |     // css, xpath
  22  |     await userName.fill("rahulshettyacademy");
  23  |     await password.fill("Learning@830$3mK2");
  24  |     await signInBtn.click();
  25  | 
  26  |     // Incorrect username and password validation
  27  |     console.log(await alertMsg.textContent());
  28  |     await expect(alertMsg).toContainText("Incorrect");
  29  | 
  30  |     //type - fill
  31  |     await userName.fill("");
  32  |     await userName.fill("rahulshettyacademy");
  33  |     await signInBtn.click();
  34  | 
  35  |     // Title of 1st product
  36  |     //console.log(await multipleProducts.first().textContent());
  37  |     //await expect(multipleProducts.first()).toContainText("iphone X");
  38  | 
  39  |     // Title of 2nd product
  40  |     //console.log(await multipleProducts.nth(1).textContent());
  41  |     //await expect(multipleProducts.nth(1)).toContainText("Samsung Note 8");
  42  | 
  43  |     const allTitles = await multipleProducts.allTextContents();
  44  |     console.log(allTitles);
  45  | 
  46  | });
  47  | 
  48  | test('Browser Context Playwright Test 2', async ({ browser }) => {
  49  |     // Chrome - plugins / cookies
  50  |     const context = await browser.newContext();
  51  |     const page = await context.newPage();
  52  | 
  53  |     //Aborting Image requests
  54  |     await page.route("**/*.{jpg,png,jpeg}", route => route.abort());
  55  | 
  56  |     const userName = page.locator('#username');
  57  |     const password = page.locator("[type='password']");
  58  |     const signInBtn = page.locator('#signInBtn');
  59  |     const alertMsg = page.locator("[style*='block']");
  60  |     const multipleProducts = page.locator(".card-body a");
  61  | 
  62  | 
  63  |     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  64  |     console.log(await page.title());
  65  | 
  66  |     // css, xpath
  67  |     await userName.fill("rahulshettyacademy");
  68  |     await password.fill("Learning@830$3mK2");
  69  |     await signInBtn.click();
  70  | 
  71  |     // Incorrect username and password validation
  72  |     console.log(await alertMsg.textContent());
  73  |     await expect(alertMsg).toContainText("Incorrect");
  74  | 
  75  |     //type - fill
  76  |     await userName.fill("");
  77  |     await userName.fill("rahulshettyacademy");
  78  |     await signInBtn.click();
  79  | 
  80  |     // Title of 1st product
  81  |     //console.log(await multipleProducts.first().textContent());
  82  |     //await expect(multipleProducts.first()).toContainText("iphone X");
  83  | 
  84  |     // Title of 2nd product
  85  |     //console.log(await multipleProducts.nth(1).textContent());
  86  |     //await expect(multipleProducts.nth(1)).toContainText("Samsung Note 8");
  87  | 
  88  |     const allTitles = await multipleProducts.allTextContents();
  89  |     console.log(allTitles);
  90  | 
  91  | });
  92  | 
  93  | 
  94  | test.only('Browser Context Playwright Test 3', async ({ browser }) => {
  95  |     // Chrome - plugins / cookies
  96  |     const context = await browser.newContext();
  97  |     const page = await context.newPage();
  98  | 
  99  |     //Aborting Image requests
  100 |     //await page.route("**/*.{jpg,png,jpeg}", route => route.abort());
  101 | 
  102 |     const userName = page.locator('#username');
  103 |     const password = page.locator("[type='password']");
  104 |     const signInBtn = page.locator('#signInBtn');
  105 |     const alertMsg = page.locator("[style*='block']");
  106 |     const multipleProducts = page.locator(".card-body a");
  107 | 
  108 |     page.on('request', request => console.log(request.url()));
  109 |     page.on('response', response => console.log(response.url(), response.status()));
  110 | 
  111 |     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  112 |     console.log(await page.title());
  113 | 
  114 |     // css, xpath
  115 |     await userName.fill("rahulshettyacademy");
  116 |     await password.fill("Learning@830$3mK2");
  117 |     await signInBtn.click();
  118 | 
  119 |     // Incorrect username and password validation
> 120 |     console.log(await alertMsg.textContent());
      |                                ^ TimeoutError: locator.textContent: Timeout 10000ms exceeded.
  121 |     await expect(alertMsg).toContainText("Incorrect");
  122 | 
  123 |     //type - fill
  124 |     await userName.fill("");
  125 |     await userName.fill("rahulshettyacademy");
  126 |     await signInBtn.click();
  127 | 
  128 |     // Title of 1st product
  129 |     //console.log(await multipleProducts.first().textContent());
  130 |     //await expect(multipleProducts.first()).toContainText("iphone X");
  131 | 
  132 |     // Title of 2nd product
  133 |     //console.log(await multipleProducts.nth(1).textContent());
  134 |     //await expect(multipleProducts.nth(1)).toContainText("Samsung Note 8");
  135 | 
  136 |     const allTitles = await multipleProducts.allTextContents();
  137 |     console.log(allTitles);
  138 | 
  139 | });
```