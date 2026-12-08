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
  retries: 0,
  workers: 3,

  // Default Timeout for each step in test is 30 seconds
  // Default Timeout for each assertion validation is 5 seconds

  // Time out for each test
  timeout: 30 * 1000,

  // Time out for each expect assertion
  expect: {
    timeout: 5000,
  },

  reporter : 'html',

  use: {
    
    browserName: 'webkit',
    headless: true,
    screenshot: 'on',
    // screenshot: on / off / only-on-failure
    //trace: 'retain-on-failure',
    trace: 'on',
    //trace: 'off'
    
  
    //browserName: 'firefox'
    //browserName: 'webkit'
    //browserName: 'chromium',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */

    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  },

});

module.exports = config;

