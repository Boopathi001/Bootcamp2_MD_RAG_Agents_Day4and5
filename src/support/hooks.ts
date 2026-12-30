import { After, Before, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from '@playwright/test';
import * as path from 'path';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { getScenarioData } from '../utils/testDataReader';
import { config } from './config';
import { ScenarioContext } from './scenarioContext';
import { CustomWorld } from './world';

const browsers = { chromium, firefox, webkit };

// A step can hold several waits, so it gets longer than one Playwright action.
setDefaultTimeout(config.timeout * 2);

Before(async function (this: CustomWorld, { pickle }) {
  const moduleName = path.basename(pickle.uri, '.feature');
  this.scenarioContext = new ScenarioContext(pickle.name, getScenarioData(moduleName, pickle.name));
  this.browser = await browsers[config.browser].launch({ headless: config.headless });
  this.context = await this.browser.newContext({
    baseURL: config.baseUrl,
    viewport: config.viewport,
  });
  this.context.setDefaultTimeout(config.timeout);
  this.page = await this.context.newPage();
  this.homePage = new HomePage(this.page);
  this.productPage = new ProductPage(this.page);
});

After(async function (this: CustomWorld, { pickle, result }) {
  try {
    if (result?.status === Status.FAILED && this.page) {
      const tag = pickle.tags.find((t) => t.name.startsWith('@TC-'))?.name.slice(1) ?? pickle.id;
      const screenshot = await this.page.screenshot({
        path: path.join('reports', 'screenshots', `${tag}-${Date.now()}.png`),
        fullPage: true,
      });
      this.attach(screenshot, 'image/png');
      this.attach(`Page URL: ${this.page.url()}`, 'text/plain');
      this.attach(`Last alert: ${this.scenarioContext.find('lastAlert') ?? 'none'}`, 'text/plain');
    }
  } finally {
    await this.context?.close();
    await this.browser?.close();
  }
});
