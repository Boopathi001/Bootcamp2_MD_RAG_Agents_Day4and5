import { expect } from '@playwright/test';
import { config } from './config';

/** Playwright expect that waits as long as TIMEOUT allows. */
export const expectEventually = expect.configure({ timeout: config.timeout });
