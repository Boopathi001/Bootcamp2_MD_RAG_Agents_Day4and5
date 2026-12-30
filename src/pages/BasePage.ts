import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async open(path: string): Promise<void> {
    await this.page.goto(path);
  }

  protected async textOf(selector: string): Promise<string> {
    return (await this.page.locator(selector).innerText()).trim();
  }

  protected async textsOf(selector: string): Promise<string[]> {
    const texts = await this.page.locator(selector).allInnerTexts();
    return texts.map((text) => text.trim());
  }

  /** Presses Tab until the element has keyboard focus. */
  protected async tabTo(selector: string, text: string): Promise<void> {
    const target = this.page.locator(selector).filter({ hasText: text });
    await target.waitFor();
    for (let presses = 0; presses < 50; presses += 1) {
      await this.page.keyboard.press('Tab');
      if (await target.evaluate((element) => element === document.activeElement)) {
        return;
      }
    }
    throw new Error(`"${text}" (${selector}) could not be reached with the Tab key.`);
  }
}
