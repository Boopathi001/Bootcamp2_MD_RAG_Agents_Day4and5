import { Given, Then, When } from '@cucumber/cucumber';
import { expectEventually } from '../support/assertions';
import { CustomWorld } from '../support/world';

Given('the shopper is on the home page', async function (this: CustomWorld) {
  await this.homePage.openHomePage();
});

When('the shopper selects Home', async function (this: CustomWorld) {
  await this.homePage.goHome();
});

Then('the category menu is headed {string}', async function (this: CustomWorld, heading: string) {
  await expectEventually.poll(() => this.homePage.getCategoryHeading()).toBe(heading);
});

Then('the categories are listed in the expected order', async function (this: CustomWorld) {
  const expected = this.scenarioContext.dataList('categories');
  await expectEventually.poll(() => this.homePage.getCategoryNames()).toEqual(expected);
});

Then('the footer shows the detail {string}', async function (this: CustomWorld, detail: string) {
  await expectEventually.poll(() => this.homePage.getFooterDetails()).toContain(detail);
});

Then('the footer ends with {string}', async function (this: CustomWorld, text: string) {
  await expectEventually.poll(() => this.homePage.getCopyright()).toBe(text);
});
