import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { getLabels } from 'utils/labelHelper';

/**
 * LoginMethodPage
 * ----------------
 * Represents the page where user selects:
 * "Login using Asset Infinity Credentials"
 */
export class LoginMethodPage extends BasePage {
  readonly assetInfinityLoginLink: Locator;

  constructor(page: Page) {
    super(page);

    const loginPageLabels = getLabels('LoginPage');
    
    this.assetInfinityLoginLink = page.locator(`xpath=//h5[text()="${loginPageLabels.LoginText}"]`);
  }

  /**
   * Clicks Asset Infinity credentials login
   */
  async chooseAssetInfinityLogin(): Promise<void> {
    await this.assetInfinityLoginLink.click();
  }
}
