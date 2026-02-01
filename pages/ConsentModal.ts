/**
 * ConsentModal
 * -------------
 * Handles the cookie/privacy consent dialog shown on initial page load.
 *
 * Purpose:
 * - Prevent test failures caused by blocking consent overlays
 */

import { Page, expect } from '@playwright/test';

export class ConsentModal {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locators
  acceptAllBtn() {
    return this.page.locator('#accept');
  }

  //Accepts cookie dialog 
  async acceptCookie() {
    const btn = this.acceptAllBtn();

    await btn.waitFor({ state: 'visible', timeout: 10000 }); 
    await expect(btn).toBeEnabled();
    await btn.scrollIntoViewIfNeeded();
    await btn.click({ trial: true });
    await btn.click()
  }
}
