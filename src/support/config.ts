import * as dotenv from 'dotenv';

dotenv.config({ quiet: true });

export type BrowserName = 'chromium' | 'firefox' | 'webkit';

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required variable ${name}. Copy .env.example to .env and set it.`);
  }
  return value;
}

function positiveNumber(name: string, fallback: number): number {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${name} must be a positive number, got "${process.env[name]}".`);
  }
  return value;
}

function browserName(): BrowserName {
  const value = process.env.BROWSER ?? 'chromium';
  if (value !== 'chromium' && value !== 'firefox' && value !== 'webkit') {
    throw new Error(`BROWSER must be chromium, firefox or webkit, got "${value}".`);
  }
  return value;
}

export const config = {
  baseUrl: required('BASE_URL'),
  browser: browserName(),
  headless: process.env.HEADLESS !== 'false',
  timeout: positiveNumber('TIMEOUT', 30000),
  viewport: {
    width: positiveNumber('VIEWPORT_WIDTH', 1280),
    height: positiveNumber('VIEWPORT_HEIGHT', 900),
  },
} as const;
