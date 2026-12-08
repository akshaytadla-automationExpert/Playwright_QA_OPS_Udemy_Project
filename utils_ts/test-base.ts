import {test as baseTest} from '@playwright/test';

interface TestDataFromOrder{
    username: string;
    password: string;
    productName: string;
}

export const customTest = baseTest.extend<{testDataFromOrder: TestDataFromOrder}>(
    {
        testDataFromOrder: {
            username: "automation@demo.com",
            password: "Demo@123",
            productName: "ZARA COAT 3"
        }
    }
)