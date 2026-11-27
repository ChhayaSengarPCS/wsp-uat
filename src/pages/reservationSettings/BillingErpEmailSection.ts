import { Page, Locator } from '@playwright/test';
import { getLabels } from 'utils/labelHelper';

/**
 * BillingErpEmailSection
 * ---------------------
 * Handles selection of Billing ERP Email recipients.
 */
export class BillingErpEmailSection {
  private page: Page;

  // Reference to Billing ERP Email section
  private billingERPEmailToSection: Locator;

  // Dropdown input for Billing ERP Email selection
  private emailDropdown: Locator;

  constructor(page: Page) {
    this.page = page;

    const reservationSettingsPagelabels = getLabels('ReservationSettingsPage');

    // Section for Billing ERP Email To
    this.billingERPEmailToSection = page.locator(`xpath=(//*[text()="${reservationSettingsPagelabels.billingERPEmailToSection}"])[1]`);
    // Input field that opens email dropdown
    this.emailDropdown = page.locator(`xpath=//label[text()="${reservationSettingsPagelabels.emailDropdown}"]/following::textarea[2]`);
  }

  /**
   * Returns locator for an email option by visible text
   */
  private emailOption(email: string): Locator {
    return this.page.locator(`//li[contains(text(),"${email}")]`);
  }

  /**
   * Clicks the Billing ERP Email To section
   */
  async clickBillingERPEmailTo(): Promise<void> {
    if (!await this.emailDropdown.isVisible()) {
      await this.billingERPEmailToSection.click();
    }
  }




  /**
   * Selects one or more billing email IDs
   * @param emails - List of email display names
   */

  async selectEmails(emails: string[]): Promise<void> {
    await this.emailDropdown.click();

    for (const email of emails) {
      await this.emailDropdown.fill(`${email}`);
      await this.emailOption(email).click();
    }

    // Click outside to close dropdown
    await this.page.click('body');
  }


// async selectBillingErpEmailTo(values: string[]): Promise<void> {
//   // Step 1: Click dropdown (open it)
//   const dropdown = this.page.locator(
//     '[data-label="Billing ERP Email To"] + span .select2-selection'
//   );

//   await dropdown.waitFor({ state: 'visible' });
//   await dropdown.click();

//   for (const value of values) {
//     // Step 2: Type in search box
//     const searchBox = this.page.locator(
//       '.select2-container--open textarea.select2-search__field'
//     );

//     await searchBox.waitFor({ state: 'visible' });
//     await searchBox.fill(value);

//     // Step 3: Select option
//     const option = this.page.locator(
//       `.select2-container--open .select2-results__option:has-text("${value}")`
//     ).first();

//     await option.waitFor({ state: 'visible' });
//     await option.click();
//   }

//   // Step 4: Close dropdown (optional)
//   await this.page.keyboard.press('Escape');
// }


async selectBillingErpEmailByRow(rowIndex: number, values: string[]) {
  const dropdown = this.page
    .locator('[data-control-id="107536"] .select2-selection')
    .nth(rowIndex);

  await dropdown.click();

  for (const value of values) {
    const searchBox = this.page.locator('.select2-container--open textarea');
    await searchBox.fill(value);

    await this.page
      .locator(`.select2-results__option:has-text("${value}")`)
      .click();
  }

  // await this.page.keyboard.press('Escape');
  await this.page.click('body'); // trigger blur
}




}
