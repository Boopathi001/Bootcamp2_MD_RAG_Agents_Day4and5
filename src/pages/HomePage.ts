import { Locator } from '@playwright/test';
import { getLocators } from '../utils/locatorReader';
import { BasePage } from './BasePage';

const locators = getLocators('home');

export class HomePage extends BasePage {
  async openHomePage(): Promise<void> {
    await this.open('/');
    await this.page.locator(locators.productCards).first().waitFor();
  }

  async goHome(): Promise<void> {
    await this.page.locator(locators.homeLink).click();
    await this.page.locator(locators.productCards).first().waitFor();
  }

  async goToNextPage(): Promise<void> {
    await this.clickAndWaitForNewGrid(this.page.locator(locators.nextButton));
  }

  async goToPreviousPage(): Promise<void> {
    await this.clickAndWaitForNewGrid(this.page.locator(locators.previousButton));
  }

  async selectCategoryWithKeyboard(category: string): Promise<void> {
    await this.tabTo(locators.categoryLinks, category);
    await this.waitForNewGrid(() => this.page.keyboard.press('Enter'));
  }

  async selectCategory(category: string): Promise<void> {
    await this.clickAndWaitForNewGrid(
      this.page.locator(locators.categoryLinks).filter({ hasText: category }),
    );
  }

  async openProductByName(productName: string): Promise<void> {
    await this.card(productName).locator(locators.cardName).click();
  }

  async openProductByImage(productName: string): Promise<void> {
    await this.card(productName).locator(locators.cardImage).click();
  }

  async getCardName(productName: string): Promise<string> {
    return (await this.card(productName).locator(locators.cardName).innerText()).trim();
  }

  async getCardPrice(productName: string): Promise<string> {
    return (await this.card(productName).locator(locators.cardPrice).innerText()).trim();
  }

  async getProductNames(): Promise<string[]> {
    return this.textsOf(`${locators.productCards} ${locators.cardName}`);
  }

  async getCategoryHeading(): Promise<string> {
    return this.textOf(locators.categoryMenuHeading);
  }

  async getCategoryNames(): Promise<string[]> {
    return this.textsOf(locators.categoryLinks);
  }

  async isPreviousButtonVisible(): Promise<boolean> {
    return this.page.locator(locators.previousButton).isVisible();
  }

  async isNextButtonVisible(): Promise<boolean> {
    return this.page.locator(locators.nextButton).isVisible();
  }

  async getFooterDetails(): Promise<string[]> {
    return this.textsOf(locators.footerDetails);
  }

  async getCopyright(): Promise<string> {
    return this.textOf(locators.copyright);
  }

  private card(productName: string): Locator {
    const name = this.page.getByRole('link', { name: productName, exact: true });
    return this.page.locator(locators.productCards).filter({ has: name });
  }

  private async clickAndWaitForNewGrid(target: Locator): Promise<void> {
    await this.waitForNewGrid(() => target.click());
  }

  /** The store replaces every card when the grid changes, so wait for the old one to go. */
  private async waitForNewGrid(action: () => Promise<void>): Promise<void> {
    const firstCard = this.page.locator(locators.productCards).first();
    await firstCard.waitFor();
    const oldCard = await firstCard.elementHandle();
    await action();
    await oldCard?.waitForElementState('hidden');
    await firstCard.waitFor();
  }
}
