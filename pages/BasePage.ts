/**
 * BasePage
 * ----------
 * Common parent class for all Page Objects.
 * Contains shared navigation and page-level utilities.
 * 
 * Purpose:
 * - Avoid code duplication
 * - Centralize common browser actions
 * - Provide a scalable foundation for new pages
 */

import { Page, expect } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigates to the given path 
  async goto(path: string = '/', baseUrl?: string) {
    const url = baseUrl ? `${baseUrl}${path}` : path;
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  // Ensures DOM is fully loaded before interactions
  async waitForDomReady() {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
