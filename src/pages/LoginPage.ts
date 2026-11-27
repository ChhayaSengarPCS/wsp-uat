import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { getLabels } from 'utils/labelHelper';

/**
 * LoginPage
 * ----------
 * Handles email/password authentication.
 */
export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly loginPageLabels;

  constructor(page: Page) {
    super(page);

    this.loginPageLabels = getLabels('LoginPage');
    // //input[@type = "email" and @name = "email"]
    // //input[@id="passwordField" and @type = "password" and @name = "password"]
    //  singn btn - //*[@id="kt_sign_in_submit"]
    
    this.emailInput = page.locator(`xpath=//label[text()="${this.loginPageLabels.Username}"]/following::input[1][@name="email"]`);
    this.passwordInput = page.locator(`xpath=(//label[text()="${this.loginPageLabels.Password}"]/following::input[@name="password"])[1]`);
    this.signInButton = page.locator(`xpath=(//button/span[text()="${this.loginPageLabels.LoginButton}"])[1]`);
  }

  /**
   * Logs in and waits until user is redirected
   * to dashboard/home page.
   */
  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    //await this.page.locator('xpath=//h1/span[text()="Dashboards"]').waitFor({ state: 'visible', timeout: 60000 });
    // this.page.waitForSelector(`xpath=//h1/span[text()="${this.loginPageLabels.Dashboard}"]`, { state: 'visible', timeout: 60000 });
  }
}
