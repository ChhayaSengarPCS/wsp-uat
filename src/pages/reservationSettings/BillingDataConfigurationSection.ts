import { Page, Locator } from '@playwright/test';
import { getLabels } from 'utils/labelHelper';

/**
 * BillingDataConfigurationSection
 * -------------------------------
 * Handles Billing Data Configuration popup/section
 * inside Reservation Settings.
 */
export class BillingDataConfigurationSection {
  private page: Page;

  // Button to open Billing Data Configuration
  private billingConfigButton: Locator;
  // Input field for number of billing days
  private numberOfDaysInput: Locator;
  //Open list of locations
  private locationSelect: Locator;
  readonly billingERPMailLocationSelect : Locator;
  readonly billingERPMailLocationSelectSecond : Locator;
  readonly ticketCreationLocationFirst : Locator;
  readonly selectTicketCreationLocationAllIcon : Locator;
  readonly ticketCreationLocationSecond : Locator;

  constructor(page: Page) {
    this.page = page;

    const reservationSettingsPagelabels = getLabels('ReservationSettingsPage');
    
    // Button that opens billing configuration
    this.billingConfigButton = page.locator(`xpath=//*[text()="${reservationSettingsPagelabels.billingDataConfiguration}"]`);
    // Input for "Number of days"
    this.numberOfDaysInput = page.locator(`xpath=//*[@data-label="${reservationSettingsPagelabels.numberOfDays}"]`);
    // Input for "Number of days"
    this.locationSelect = page.locator(`xpath=//*[text()="${reservationSettingsPagelabels.billingDays}"]/following::textarea[1]`);

    // Input for "Number of days"
    // this.locationSelect = page.locator(`xpath=//*[text()="${reservationSettingsPagelabels.billingERPMail}"]/following::textarea[1]`);
    this.billingERPMailLocationSelect = page.locator(`xpath=//*[text()="Billing ERP Mail"]/following::textarea[1]`);
    this.billingERPMailLocationSelectSecond = page.locator(`xpath=//*[text()="Billing ERP Mail"]/following::textarea[3]`)
    
    // ticket 
    this.ticketCreationLocationFirst = page.locator(`xpath = //*[text()="Pickup Location"]/following::textarea[1]`)
    this.selectTicketCreationLocationAllIcon =page.locator(`xpath = //div[@data-control-id="185342"]//following::a[@title="Select All"][1]`)
    this.ticketCreationLocationSecond = page.locator(`xpath = //*[text()="Pickup Location"]/following::textarea[2]`)

  }

  /**
   * Opens the Billing Data Configuration section
   */
  async openBillingConfiguration(): Promise<void> {
    if (!await this.numberOfDaysInput.isVisible()){
      await this.billingConfigButton.click();
    }
  }

  /**
   * Select Location(s) from
   * "Location" (multi-select text area)
   *
   * @param conditions - Array of values from testdata.json
   */
  async selectLocation(conditions: string[]): Promise<void> {
    // Open the multi-select dropdown
    await this.locationSelect.click();
    // Loop through each condition and select it
    for (const condition of conditions) {
       // Input value to filter options
      await this.locationSelect.fill(`${condition}`);
      await this.page.locator(`xpath=//*[text()="${condition}"]/preceding::input[@type="checkbox"][1]`).click();
    }
    // Close the dropdown
    await this.locationSelect.click();
  }


   /**
   * Select Location(s) from
   * "Location" (multi-select text area)
   *
   * @param conditions - Array of values from testdata.json
   */
  async selectBillingERPEmailToLocation(conditions: string[]): Promise<void> {
    // Open the multi-select dropdown
    await this.billingERPMailLocationSelect.click();
    // Loop through each condition and select it
    for (const condition of conditions) {
       // Input value to filter options
      await this.billingERPMailLocationSelect.fill(`${condition}`);
      await this.page.locator(`xpath=//*[text()="${condition}"]/preceding::input[@type="checkbox"][1]`).click();
    }
    // Close the dropdown
    await this.locationSelect.click();
  }


   /**
   * Select Location(s) from
   * "Location" (multi-select text area)
   *
   * @param conditions - Array of values from testdata.json
   */
  async selectBillingERPEmailToLocationSecond(conditions: string[]): Promise<void> {
    // Open the multi-select dropdown
    await this.billingERPMailLocationSelectSecond.click();
    // Loop through each condition and select it
    for (const condition of conditions) {
       // Input value to filter options
      await this.billingERPMailLocationSelectSecond.fill(`${condition}`);
      await this.page.locator(`xpath=//*[text()="${condition}"]/preceding::input[@type="checkbox"][1]`).click();
    }
    // Close the dropdown
    await this.billingERPMailLocationSelectSecond.click();
    await this.page.click('body'); // trigger blur

  }


  /**
   * Enters billing days
   * @param days - Number of billing days
   */
  async enterNoOfDays(days: string): Promise<void> {
    await this.numberOfDaysInput.click();
    await this.numberOfDaysInput.fill(days);
  }


  // TicketCreation on Booking the Asset
   /**
   * Select Location(s) from
   * "Location" (multi-select text area)
   *
   * @param conditions - Array of values from testdata.json
   */
  async selectTicketCreationLocationFirst(conditions: string[]): Promise<void> {
    // Open the multi-select dropdown
    await this.ticketCreationLocationFirst.click();
    // Loop through each condition and select it
    for (const condition of conditions) {
       // Input value to filter options
      await this.ticketCreationLocationFirst.fill(`${condition}`);
      await this.page.locator(`xpath=//*[text()="${condition}"]/preceding::input[@type="checkbox"][1]`).click();
    }
    // Close the dropdown
    await this.ticketCreationLocationFirst.click();
    await this.page.click('body'); // trigger blur

  }

  


  // TicketCreation on Booking the Asset
   /**
   * Select Location(s) from
   * "Location" (multi-select text area)
   *
   * @param conditions - Array of values from testdata.json
   */
  async selectTicketCreationLocationSecond(conditions: string[]): Promise<void> {
    // Open the multi-select dropdown
    await this.ticketCreationLocationSecond.click();
    // Loop through each condition and select it
    for (const condition of conditions) {
       // Input value to filter options
      await this.ticketCreationLocationSecond.fill(`${condition}`);
      await this.page.locator(`xpath=//*[text()="${condition}"]/preceding::input[@type="checkbox"][1]`).click();
    }
    // Close the dropdown
    await this.ticketCreationLocationSecond.click();
    await this.page.click('body'); // trigger blur

  }


  //
   async selectTicketCreationLocations(value: string): Promise<void> {
    // Step 1: Click to open dropdown
    await this.ticketCreationLocationFirst.click();
    await this.ticketCreationLocationFirst.fill(value);
    await this.page.waitForTimeout(500)

    // ✅ Step 2: Scope dropdown to THIS field only
    const dropdown = this.ticketCreationLocationFirst.locator('xpath=following::div[contains(@class,"treeview")][1]');

    await dropdown.waitFor({ state: 'visible', timeout: 10000 });

    // Step 3: Find row
    const row = dropdown.locator('div[role="row"]', {
      hasText: value
    });

    await row.waitFor({ state: 'visible', timeout: 10000 });

    // Step 4: Click checkbox
    await row.locator('.ag-checkbox-input-wrapper').click();

    // Step 5: Click outside
    await this.page.locator('body').click();
  }




  


}
