import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * OrganizationPage
 * ----------------
 * Represents the "Enter your organization" screen.
 */
export class OrganizationPage extends BasePage {
  readonly organizationInput: Locator;
  readonly nextButton: Locator;

  constructor(page: Page) {
    super(page);

    this.organizationInput = page.locator('xpath=//input[@name="company"]');
    // this.nextButton = page.locator('xpath=//button/span[text()="Next"]');
    this.nextButton = page.locator('xpath=//*[@id="kt_organization_submit"]');
  }

  /**
  * Navigate to application landing page
  * baseURL is already configured in playwright.config.ts
  */
  async goto(): Promise<void> {
    // await this.page.goto('/');   
    // await this.page.waitForLoadState('domcontentloaded');
    await this.page.goto('/', {
      waitUntil: 'networkidle',
      timeout: 180000
    });
  }

  /**
   * Enters organization name and clicks Next
   */
  async submitOrganization(orgName: string): Promise<void> {
    if (!orgName) {
      throw new Error('Organization name is undefined');
    }
    await this.organizationInput.fill(orgName);
    await this.nextButton.click();
  }
}
