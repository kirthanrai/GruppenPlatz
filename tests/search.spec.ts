/**
 * search.spec.ts
 * --------------
 * Smoke-level UI tests for the Search & Map feature.
 *
 * Goal:
 * - Validate the core user journey: Search by city → results appear
 *
 * Notes:
 * - Tests avoid asserting exact result counts because data can change frequently
 * - We assert stable outcomes (e.g., at least one result is shown)
 */
import { test } from '@playwright/test';
import testData from '../testData/testData.json';
import { SearchMapPage } from '../pages/SearchMapPage';

test('Search by city returns results', async ({ page }) => {
  const searchMap = new SearchMapPage(page, testData.baseUrl);

  await searchMap.open();
  await searchMap.searchByCity(testData.cities.valid);
  await searchMap.expectResultsLoaded();
});
