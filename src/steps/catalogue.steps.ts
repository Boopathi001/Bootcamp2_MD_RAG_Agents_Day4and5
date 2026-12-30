import { Given, Then, When } from '@cucumber/cucumber';
import { expectEventually } from '../support/assertions';
import { CustomWorld } from '../support/world';

Given('the shopper has noted the products on the page', async function (this: CustomWorld) {
  this.scenarioContext.set('notedProducts', await this.homePage.getProductNames());
});

When('the shopper goes to the next page', async function (this: CustomWorld) {
  await this.homePage.goToNextPage();
});

When('the shopper goes to the previous page', async function (this: CustomWorld) {
  await this.homePage.goToPreviousPage();
});

When('the shopper selects the {string} category', async function (this: CustomWorld, category: string) {
  await this.homePage.selectCategory(category);
});

When('the shopper selects the {string} category with the keyboard', async function (this: CustomWorld, category: string) {
  await this.homePage.selectCategoryWithKeyboard(category);
});

Then('the expected number of products is shown', async function (this: CustomWorld) {
  const count = this.scenarioContext.dataNumber('productCount');
  await expectEventually.poll(() => this.homePage.getProductNames()).toHaveLength(count);
});

Then('none of the noted products are shown', async function (this: CustomWorld) {
  const noted = this.scenarioContext.get('notedProducts');
  const shown = await this.homePage.getProductNames();
  expectEventually(shown.filter((name) => noted.includes(name))).toEqual([]);
});

Then('the noted products are shown again', async function (this: CustomWorld) {
  const noted = this.scenarioContext.get('notedProducts');
  await expectEventually.poll(() => this.homePage.getProductNames()).toEqual(noted);
});

Then('only the expected products are shown', async function (this: CustomWorld) {
  const expected = this.scenarioContext.dataList('products');
  await expectEventually.poll(() => this.homePage.getProductNames()).toEqual(expected);
});

Then('the Previous button is not shown', async function (this: CustomWorld) {
  await expectEventually.poll(() => this.homePage.isPreviousButtonVisible()).toBe(false);
});

Then('the Next button is not shown', async function (this: CustomWorld) {
  await expectEventually.poll(() => this.homePage.isNextButtonVisible()).toBe(false);
});

Then('the Next button is shown', async function (this: CustomWorld) {
  await expectEventually.poll(() => this.homePage.isNextButtonVisible()).toBe(true);
});
