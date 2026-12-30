import { Given, Then, When } from '@cucumber/cucumber';
import { expectEventually } from '../support/assertions';
import { CustomWorld } from '../support/world';

Given('the shopper is on a product page', async function (this: CustomWorld) {
  await this.productPage.openProduct(this.scenarioContext.dataText('productPath'));
});

When('the shopper opens the product by its name', async function (this: CustomWorld) {
  const product = this.scenarioContext.dataText('product');
  this.scenarioContext.set('cardName', await this.homePage.getCardName(product));
  this.scenarioContext.set('cardPrice', await this.homePage.getCardPrice(product));
  await this.homePage.openProductByName(product);
});

When('the shopper opens the product by its image', async function (this: CustomWorld) {
  await this.homePage.openProductByImage(this.scenarioContext.dataText('product'));
});

Then('the product page for that product is shown', async function (this: CustomWorld) {
  const product = this.scenarioContext.dataText('product');
  await expectEventually.poll(() => this.productPage.getName()).toBe(product);
});

Then('the product page shows the same name and price as the card', async function (this: CustomWorld) {
  const price = this.scenarioContext.get('cardPrice');
  await expectEventually.poll(() => this.productPage.getName()).toBe(this.scenarioContext.get('cardName'));
  expectEventually((await this.productPage.getPriceText()).split(' ')[0]).toBe(price);
});
