/**
 * testFixture.ts
 * ----------------
 * Purpose:
 * - Loads test data ONCE from testdata.json
 * - Exposes it as a Playwright fixture named `data`
 * - Acts as a base fixture for other fixtures (like authFixture)
 *
 * Why this file exists:
 * - Avoids reading JSON in every test
 * - Provides a single source of truth for test data
 * - Makes framework scalable and maintainable
 */

import fs from 'fs';
import path from 'path';
import { test as baseTest } from '@playwright/test';
import { TestData } from '../types/testData.types';

/**
 * Read and parse testdata.json synchronously
 * - Done once when Playwright starts
 * - Ensures fast access during tests
 */
const testData: TestData = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, '../../test-data/testdata.json'),
    'utf-8'
  )
);

/**
 * Extend Playwright's base test
 * -----------------------------
 * Adds a new fixture called `data`
 * This fixture is available in:
 * - authFixture.ts
 * - any test that extends this fixture
 */
export const test = baseTest.extend<{ data: TestData }>({

  /**
   * data fixture
   * ------------
   * Provides test data to tests/fixtures
   */
  data: async ({}, use) => {
    await use(testData);
  },

});

/**
 * Re-export Playwright's expect
 * Allows test files to import:
 *   import { test, expect } from '...'
 */
export { expect } from '@playwright/test';
