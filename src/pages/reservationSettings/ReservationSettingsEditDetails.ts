import { Page, Locator, expect } from '@playwright/test';
import { getLabels } from 'utils/labelHelper';

/**
 * ReservationSettingsEditDetails
 * ------------------------------
 * Represents the "Edit Details" screen
 * displayed after clicking the Edit (pencil) icon
 * from Reservation Settings table.
 */
export class ReservationSettingsEditDetails {

  private readonly page: Page;

  // Value fields shown in view mode
  private readonly reservedStatusValue: Locator;
  private readonly excludeEquipmentStatusValue: Locator;
  private readonly excludeAssetConditionsValue: Locator;
  private readonly billingForConsumablesValue: Locator;

  // Save button
  private readonly UpdateButton: Locator;

  // Success toast message
  private successToast: Locator;

  constructor(page: Page) {
    this.page = page;

    const reservationSettingsPagelabels = getLabels('ReservationSettingsPage');

    // Locator for "Reserved Status" value
    this.reservedStatusValue = page
      .locator(`xpath=//label[text()="${reservationSettingsPagelabels.reservedStatus}"]/following::span[1]/span/span`);

    // Locator for "Exclude Equipment by Status" value
    this.excludeEquipmentStatusValue = page
      .locator(`xpath=//label[text()="${reservationSettingsPagelabels.excludeEquipmentStatus}"]/following::textarea[1]`);

    // Locator for "Exclude Assets Under below Conditions" value
    this.excludeAssetConditionsValue = page
      .locator(`xpath=//label[text()="${reservationSettingsPagelabels.excludeAssetsUnderBelowConditions}"]/following::textarea[1]`);

    // Locator for "Show Billing for consumables" value
    this.billingForConsumablesValue = page
      .locator(`xpath=//input[@name="isBillingConsumable"]`);

    // Locator for Update button
    this.UpdateButton = page.locator('xpath=(//button/span[text()="Update"])[1]');

    // Success toast locator
    this.successToast = page.locator('.toast-success');
  }

  /**
   * Verify reserved status value
   */
  async verifyReservedStatus(expected: string): Promise<void> {
    await expect(this.reservedStatusValue).toHaveText(expected);
  }

  /**
   * Verify excluded equipment types by status
   */
  async verifyExcludeEquipmentStatusTypes(expected: string[]): Promise<void> {
  for (const value of expected) {
    // Locate the <li> chip by its title attribute
    const chip = this.page.locator(`//li[@title="${value}"]`);

    // Assert that the chip is visible
    await expect(chip).toBeVisible();

  }
}


  /**
   * Verify excluded asset conditions
   */
  async verifyExcludeAssetConditions(expected: string[]): Promise<void> {
    for (const value of expected) {
     // Locate the <li> chip by its title attribute
    const chip = this.page.locator(`//li[@title="${value}"]`);

    // Assert that the chip is visible
    await expect(chip).toBeVisible();
    }
  }

  /**
   * Verify billing for consumables (Yes / No)
   */
  async verifyBillingForConsumables(expected: 'Yes' | 'No'): Promise<void> {
    await expect(this.billingForConsumablesValue).toHaveText(expected);
  }

  /**
   * Modifies a value from "Exclude Equipment by Status" dropdown
   * @param option - Visible label of the option to select
   */
  async selectExcludeEquipmentByStatus(options: string[]): Promise<void> {
    await this.excludeEquipmentStatusValue.click();
      // Loop through each condition and select it
    for (const option of options) {
      await this.page.locator(`//li[text()="${option}"]`).click();
    }
    // Close the dropdown
    await this.excludeEquipmentStatusValue.click();
  }

   /**
   * Update reservation settings and validates success message
   */
  async Update(): Promise<void> {
    await this.UpdateButton.click();
    await expect(this.successToast).toBeVisible();
  }


}
