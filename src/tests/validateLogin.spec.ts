import { test, expect } from '../fixtures/authFixture';

/**
 * Dashboard tests
 * ----------------
 * Tests start already authenticated.
 */
test.describe('Dashboard Tests', () => {

  test('User should land on dashboard after login', async ({ homePage }) => {
    expect(await homePage.isQuickLinksVisible()).toBeTruthy();
  });

});
