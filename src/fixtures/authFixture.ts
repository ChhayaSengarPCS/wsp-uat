import { test as baseTest } from './testFixture';
import { Page } from '@playwright/test';

import { OrganizationPage } from '../pages/OrganizationPage';
import { LoginMethodPage } from '../pages/LoginMethodPage';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

/**
 * Define fixture types
 */
type AuthFixtures = {     
  homePage: HomePage;
};

/**
 * Extend testFixture with auth logic
 */
export const test = baseTest.extend<AuthFixtures>({
  homePage: async ({ page, data }, use) => {

    // Step 1: Organization page
    const organizationPage = new OrganizationPage(page);
    await organizationPage.goto();
    await organizationPage.submitOrganization(data.organization.name);
   // await organizationPage.clickNext();

    // Step 2: Login method selection
    const loginMethodPage = new LoginMethodPage(page);
    await loginMethodPage.chooseAssetInfinityLogin();

    // Step 3: Login page
    const loginPage = new LoginPage(page);
    await loginPage.login(
      data.validUser.username,
      data.validUser.password
    );

    // Step 4: HomePage
    const homePage = new HomePage(page);
    await homePage.isQuickLinksVisible();

    // Expose typed HomePage to tests
    await use(homePage);
  },
});

/**
 * Re-export expect
 */
export { expect } from '@playwright/test';
