import { HomeLocators } from '../locators/home.locators';
import { ProductLocators } from '../locators/product.locators';

const pages = {
  home: HomeLocators,
  product: ProductLocators,
} as const;

export type PageName = keyof typeof pages;

export function getLocators<K extends PageName>(pageName: K): (typeof pages)[K] {
  const locators = pages[pageName];
  if (!locators) {
    throw new Error(`Unknown page "${pageName}". Known pages: ${Object.keys(pages).join(', ')}.`);
  }
  return locators;
}
