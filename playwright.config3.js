// @ts-check
//import { defineConfig, devices } from '@playwright/test';
const { devices, default: test } = require('@playwright/test');
const { trace } = require('console');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
//export default defineConfig({
const config = ({
  testDir: './tests',
  testMatch: ['*.spec.js'],
  retries: 1,

  // Default Timeout for each step in test is 30 seconds
  // Default Timeout for each assertion validation is 5 seconds

  // Time out for each test
  timeout: 30 * 1000,

  // Time out for each expect assertion
  expect: {
    timeout: 5000,
  },

  reporter: 'html',
  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: false,
        screenshot: 'off',
        video: 'off',
        trace: 'on',
        actionTimeout: 10 * 1000,
        navigationTimeout: 30 * 1000,
        //...devices['iPhone 13'],
        //Permissions: ['geolocation'],
        ingoreHttpsErrors: true,
        //viewport: {width:720, height:720}
      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        video: 'retain-on-failure',
        trace: 'on',
        actionTimeout: 10 * 1000,
        navigationTimeout: 30 * 1000,
        //...devices['Pixel 7'],
        //Permissions: ['geolocation'],
        ingoreHttpsErrors: true,        
        //viewport: {width:720, height:720}
      }
    }

  ]
 

});

module.exports = config;

