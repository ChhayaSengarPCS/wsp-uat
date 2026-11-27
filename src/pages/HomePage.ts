import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HomePage
 * ---------
 * Represents the Dashboard/Home screen.
 */
export class HomePage extends BasePage {
  readonly quickLinks: Locator;

  constructor(page: Page) {
    super(page);

    this.quickLinks = page.locator('xpath=//span[text()="Quick Links"]');
  }

  /**
   * Confirms Quick Links is visible
   */
  async isQuickLinksVisible(): Promise<boolean> {
    return this.quickLinks.isVisible();
  }
}
