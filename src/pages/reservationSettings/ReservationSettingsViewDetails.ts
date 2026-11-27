import { Page, Locator, expect } from '@playwright/test';
import { getLabels } from 'utils/labelHelper';

/**
 * ReservationSettingsViewDetails
 * ------------------------------
 * Represents the "View Details" screen
 * displayed after clicking the View (eye) icon
 * from Reservation Settings table.
 */
export class ReservationSettingsViewDetails {

  private readonly page: Page;

  // Value fields shown in view mode
  private readonly reservedStatusValue: Locator;
  private readonly excludeEquipmentStatusValue: Locator;
  private readonly excludeAssetConditionsValue: Locator;
  private readonly billingForConsumablesValue: Locator;

  constructor(page: Page) {
    this.page = page;

    const reservationSettingsPagelabels = getLabels('ReservationSettingsPage');
    
    // Locator for "Reserved Status" value
    this.reservedStatusValue = page
      .locator(`xpath=//label[text()="${reservationSettingsPagelabels.reservedStatus}"]/following::label[1]`);

    // Locator for "Exclude Equipment by Status" value
    this.excludeEquipmentStatusValue = page
      .locator(`xpath=//label[text()="${reservationSettingsPagelabels.excludeEquipmentStatus}"]/following::label[1]`);

    // Locator for "Exclude Assets Under below Conditions" value
    this.excludeAssetConditionsValue = page
      .locator(`xpath=//label[text()="${reservationSettingsPagelabels.excludeAssetsUnderBelowConditions}"]/following::label[1]`);

    // Locator for "Show Billing for consumables" value
    this.billingForConsumablesValue = page
      .locator(`xpath=//label[text()="${reservationSettingsPagelabels.showBillingForConsumables}"]/following::label[1]`);
  }

  /**
   * Verify reserved status value
   */
  async verifyReservedStatus(expected: string): Promise<void> {
    await expect(this.reservedStatusValue).toHaveText(expected);
  }

  /**
   * Verify excluded equipment status
   */
  async verifyExcludeEquipmentStatus(expected: string[]): Promise<void> {
    for (const value of expected) {
      await expect(this.excludeEquipmentStatusValue).toContainText(value);
    }
  }

  /**
   * Verify excluded asset conditions
   */
  async verifyExcludeAssetConditions(expected: string[]): Promise<void> {
    for (const value of expected) {
      await expect(this.excludeAssetConditionsValue).toContainText(value);
    }
  }

  /**
   * Verify billing for consumables (Yes / No)
   */
  async verifyBillingForConsumables(expected: 'Yes' | 'No'): Promise<void> {
    await expect(this.billingForConsumablesValue).toHaveText(expected);
  }
}
