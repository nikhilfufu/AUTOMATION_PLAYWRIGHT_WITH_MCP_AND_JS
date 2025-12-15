const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I open Google', async function () {
  await this.page.goto('https://www.google.com');
});

When('I search for {string}', async function (text) {
  await this.page.fill('textarea[name="q"]', text);
  await this.page.keyboard.press('Enter');
});

Then('results should be displayed', async function () {
  await this.page.waitForSelector('#search');
  expect(await this.page.isVisible('#search')).toBe(true);
});
