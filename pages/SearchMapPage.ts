/**
 * SearchMapPage
 * ----------------
 * Page Object representing the Search & Map feature of the application.
 *
 * Responsibilities:
 * - Perform group searches by location
 * - Validate search results
 * - Navigate to group details
 *
 */


import { expect, Page } from '@playwright/test';
import { ConsentModal } from './ConsentModal';

export class SearchMapPage {
  private readonly page: Page;
  private readonly consent: ConsentModal;
  private readonly baseUrl: string;

  constructor(page: Page, baseUrl: string) {
    this.page = page;
    this.baseUrl = baseUrl;
    this.consent = new ConsentModal(page);
  }

  // Locators
  private searchInput() {
    return this.page.locator('[type="search"]');
  }

  private searchButton() {
    return this.page.getByRole('button', { name: 'Gruppen suchen' });
  }

  private firstDetailsButton() {
    return this.page.getByRole('link', { name: 'Details' });
  }

  // Actions

  //Opens the Search & Map page and handles consent if shown.
  async open() {
    await this.page.goto(this.baseUrl, { waitUntil: 'domcontentloaded' });
    await this.consent.acceptCookie();
  }

  //Performs a search using the provided city name and clicks on Gruppen suchen
  async searchByCity(city: string) {
    await expect(this.searchInput()).toBeVisible({ timeout: 15000 });
    await this.searchInput().fill(city);
    await expect(this.searchButton()).toBeVisible({ timeout: 15000 });
    await expect(this.searchButton()).toBeEnabled();
    await this.searchButton().click();
  }

  //Verifies that search results have loaded successfully
  //by checking the presence of at least one "Details" link.
  async expectResultsLoaded() {
    await expect(this.firstDetailsButton()).toBeVisible({ timeout: 25000 });
  }

  //Opens the details page of the first search result
  async openFirstResultDetails() {
    await this.expectResultsLoaded();
    await this.firstDetailsButton().click();
  }
}
