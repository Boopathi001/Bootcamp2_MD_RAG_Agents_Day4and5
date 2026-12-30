import { getLocators } from '../utils/locatorReader';
import { BasePage } from './BasePage';

const locators = getLocators('product');

export class ProductPage extends BasePage {
  async openProduct(productPath: string): Promise<void> {
    await this.open(productPath);
    await this.page.locator(locators.name).waitFor();
  }

  async getName(): Promise<string> {
    return this.textOf(locators.name);
  }

  /** The price as shown, for example "$820 *includes tax". */
  async getPriceText(): Promise<string> {
    return this.textOf(locators.price);
  }
}
