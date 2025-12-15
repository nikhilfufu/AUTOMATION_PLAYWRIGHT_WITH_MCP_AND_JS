const { Before, After } = require('@cucumber/cucumber');

Before({ timeout: 60 * 1000 }, async function () {
  await this.init();
});

After(async function () {
  await this.cleanup();
});
