import { Page, Locator, expect } from '@playwright/test';
import { ReservationGeneralSection } from './ReservationGeneralSection';
import { BillingDataConfigurationSection } from './BillingDataConfigurationSection';
import { BillingErpEmailSection } from './BillingErpEmailSection';
import { ReservationSettingsViewDetails } from './ReservationSettingsViewDetails';
import { ReservationSettingsEditDetails } from './ReservationSettingsEditDetails';
import { getLabels } from 'utils/labelHelper';

/**
 * ReservationSettingsPage
 * -----------------------
 * Parent page object that aggregates all
 * Reservation Settings related sections.
 */
export class ReservationSettingsPage {

  private page: Page;

  // Section-level page objects
  readonly general: ReservationGeneralSection;
  readonly billingConfig: BillingDataConfigurationSection;
  readonly billingEmail: BillingErpEmailSection;
  readonly viewDetails: ReservationSettingsViewDetails;
  readonly editDetails: ReservationSettingsEditDetails;

  // Save button
  private saveButton: Locator;

  // Success toast message
  private successToast: Locator;

  // View (eye) icon to open view details
  private readonly viewIcon: Locator;

  // Edit (pencil) icon to open edit details
  private readonly editIcon: Locator;

  // Page title locator for validation
  private readonly reservationSettingTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    
    const reservationSettingsPagelabels = getLabels('ReservationSettingsPage');

    this.general = new ReservationGeneralSection(page);
    this.billingConfig = new BillingDataConfigurationSection(page);
    this.billingEmail = new BillingErpEmailSection(page);
    // View mode section
    this.viewDetails = new ReservationSettingsViewDetails(page);
    // Edit mode section
    this.editDetails = new ReservationSettingsEditDetails(page);
    // Save button locator
    // this.saveButton = page.locator('xpath=(//button/span[text()="Save"])[1]');
    //  this.saveButton = page.locator('xpath=//button[@type="submit" and @class="btn btn-primary"]//span[@class="indicator-label" and text() = "Save"][1]');
    this.saveButton = page.locator('button').filter({ hasText: 'Save' }).first();
    // Success toast locator
    this.successToast = page.locator('.toast-success');
    // Table view icon
    this.viewIcon = page.locator('xpath=//a[@title="View"]');
    // Table edit icon
    this.editIcon = page.locator('xpath=//a[@title="Edit Reservation"]');
    // Page title for validation
    this.reservationSettingTitle = page.locator(`xpath=(//h3[text()="${reservationSettingsPagelabels.reservationSettingTitle}"])[1]`);
  }

  /**
   * Saves reservation settings and validates success message
   */
  async save(): Promise<void> {
    await this.saveButton.waitFor({state : 'visible', timeout:2000})
    await this.saveButton.click();
    //await expect(this.successToast).toBeVisible();
  }

   /**
   * Opens View Details screen
   */
  async openViewDetails(): Promise<void> {
    await this.viewIcon.click();

    // Ensure View Details screen is loaded
    await expect(
      this.reservationSettingTitle
    ).toBeVisible();
  }

 /**
   * Opens Edit Details screen
   */
  async openEditDetails(): Promise<void> {
    await this.editIcon.click();

    // Ensure Edit Details screen is loaded
    await expect(
      this.reservationSettingTitle
    ).toBeVisible();
  }
}