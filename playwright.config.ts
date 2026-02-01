/**
 * Playwright Configuration
 * - Desktop viewport for layout stability
 * - HTML reporter auto-opens after run
 * - Screenshots on failure for debugging
 */

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,

  reporter: [
    ['html', { open: 'always' }]
  ],

  use: {
    headless: false,
    viewport: { width: 1280, height: 800 },
    actionTimeout: 10000,
    baseURL: 'https://gruppenplatz.healthycloud.de/HC_GP_Public_Pages/',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry' 
  },
});
