const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        testDataFromOrder: {
            username: "automation@demo.com",
            password: "Demo@123",
            productName: "ZARA COAT 3"
        }
    }
)