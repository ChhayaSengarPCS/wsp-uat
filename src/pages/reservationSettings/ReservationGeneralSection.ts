import { Page, Locator, expect } from '@playwright/test';
import { getLabels } from '../../utils/labelHelper';
import { FormHelper } from 'utils/FormHelper';

/**
 * ReservationGeneralSection
 * -------------------------
 * Handles all fields and actions present in the
 * "General" section of Reservation Settings page.
 */
export class ReservationGeneralSection {
  private page: Page;
  readonly formHelper: FormHelper;

  

  // Header element to verify page load
  private reservedSettingHeader: Locator;
  // Dropdown to select reserved status
  private reservedStatusDropdown: Locator;
  // Toggle to enable/disable billing for consumables
  private billingConsumablesToggle: Locator;
  // Dropdown to select excluded equipment by status
  private excludeEquipmentByStatusDropdown: Locator;
  // Dropdown to select excluded equipment while reservation
  private excludeEquipmentWhileReservationDropdown: Locator;
  // Dropdown to select excluded assets under conditions  
  private excludeAssetsUnderBelowConditionsDropdown: Locator;

  // 
  readonly pageHeading : Locator;
  

  readonly billingforConsumablesToggle: Locator;
  readonly bookingCancellationHeading: Locator;
  readonly bookingCancellationLocationAllSelect: Locator;
  readonly bookingCancellationAfterDays: Locator;
  readonly setRemindertoCheckInBeforeHeading: Locator;
  readonly setRemindertoCheckInLocationAllSelect: Locator;
  readonly sendReminderforCheckInBeforeHeading: Locator;
  readonly sendReminderforCheckInLocationAllSelect: Locator;
  readonly billingDataConfigurationHeading: Locator;
  readonly billingDataConfigurationLocationAllSelect: Locator;

  // Billing ERP Email To
  readonly billingERPEmailTo: Locator;
  readonly billingSearchBox: Locator;
  readonly billingErpMailPlusIcon: Locator;

  // Ticket heading 

  readonly ticketCreationForPickupLocationToggle : Locator;
  readonly ticketCreationOnBookingAssetHeading: Locator;
  readonly ticketCreationBeforeDays: Locator;
  readonly ticketTypeFirstRow: Locator;
  readonly severityFirstRow : Locator;
  readonly ticketCreationBeforeDaysPlusIcon: Locator;
  readonly ticketCreationBeforeDaysSecondRow : Locator;
  readonly ticketTypeSecondRow : Locator;
  readonly severitySecondRow : Locator;
  readonly isPickupLocationRequiredToggle : Locator;

  //variable of locator
  readonly automaticallyChangeAssetStatusWhenReservationStartsFirstRow : Locator;
  readonly automaticallyChangeAssetStatusWhenReservationEndsFirstRow : Locator;
  readonly reservedStatusFirstRow : Locator;
  readonly excludeEquipmentTypeWhileReservationFirstRow : Locator;
  readonly excludeEquipmentsbyStatusFirstRow: Locator;
  readonly createdByFirstRow : Locator;
  readonly modifiedByFirstRow : Locator;
  readonly modifiedDateFirstRow : Locator;
  readonly createdDateFirstRow : Locator;
  readonly ExcludeAssetsUnderbelowConditionsFirstRow : Locator;
  readonly ShowBillingforConsumablesFirstRow : Locator;
  readonly ByPassBusinessLogicForSelectedRoleFirstRow : Locator;
  readonly isPickupLocationRequiredFirstRow : Locator;





  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);

    const reservationSettingsPagelabels = getLabels('ReservationSettingsPage');

    console.log('Looking for title:', reservationSettingsPagelabels.reservationSettingTitle);
    this.pageHeading = page.locator('//h3[text() ="Reservation Setting"]')
    // Locator for Reservation Setting header
    this.reservedSettingHeader = page.locator(`xpath=(//h3[text()="${reservationSettingsPagelabels.reservationSettingTitle}"])[1]`);
    console.log('Reservation Settings Header:', this.reservedSettingHeader);
    // Locator for "Reserved Status" dropdown
    this.reservedStatusDropdown = page.locator(`xpath=//label[text()="${reservationSettingsPagelabels.reservedStatus}"]/following::span[1]/span/span`);
    console.log('reservedStatusDropdown:', this.reservedStatusDropdown);
    // Locator for "Show billing for consumables" toggle
    this.billingConsumablesToggle = page.locator('xpath=//input[@name="isBillingConsumable"]');
    // Locator for "Exclude Equipments by Status" dropdown
    this.excludeEquipmentByStatusDropdown = page.locator(`xpath=//label[text()="${reservationSettingsPagelabels.excludeEquipmentStatus}"]/following::textarea[1]`);
    console.log('excludeEquipmentByStatusDropdown:', this.excludeEquipmentByStatusDropdown);
    // Locator for "Exclude Equipment Type while Reservation" dropdown
    this.excludeEquipmentWhileReservationDropdown = page.locator(`xpath=//label[text()="${reservationSettingsPagelabels.excludeEquipmentTypeWhileReservation}"]/following::textarea[1]`);
    console.log('excludeEquipmentWhileReservationDropdown:', this.excludeEquipmentWhileReservationDropdown);
    // Locator for "Exclude Assets Under below Conditions" dropdown
    this.excludeAssetsUnderBelowConditionsDropdown = page.locator(`xpath=//label[text()="${reservationSettingsPagelabels.excludeAssetsUnderBelowConditions}"]/following::textarea[1]`);
    console.log('excludeAssetsUnderBelowConditionsDropdown:', this.excludeAssetsUnderBelowConditionsDropdown);

    this.billingforConsumablesToggle = page.locator(`xpath = //div[@data-control-id="107266"]`)
    this.bookingCancellationHeading = page.locator(`xpath = //div[text() = "Booking Cancellation"]`)
    // this.bookingCancellationLocationAllSelect = page.locator(`xpath = //label[text()="Location"]/following::textarea[1]//a[@aria-label="Select All"][5]`)
    this.bookingCancellationLocationAllSelect = page.locator(`xpath = //div[@data-control-id="107145"]//a[@aria-label="Select All"]`)
    this.bookingCancellationAfterDays = page.locator(`xpath = //div[@data-control-id="201187"]/following::span[1]`);

    // this.bookingCancellationAfterDays = page.locator('//label[text()="Cancellation After Days"]/following::span[1]');

    // Set Reminder to Check-in Before Due date
    this.setRemindertoCheckInBeforeHeading = page.locator(`xpath = //div[text() = "Set Reminder to Check-in Before Due date"]`)
    this.setRemindertoCheckInLocationAllSelect = page.locator(`xpath = //div[@data-control-id="201176"]//a[@aria-label="Select All"]`)

    //Send Reminder for Checkout
    this.sendReminderforCheckInBeforeHeading = page.locator(`xpath = //div[text() = "Send Reminder for Checkout"]`)
    this.sendReminderforCheckInLocationAllSelect = page.locator(`xpath = //div[@data-control-id="201276"]//a[@aria-label="Select All"]`)

    //Billing Data Configuration
    this.billingDataConfigurationHeading = page.locator(`xpath = //div[text() = "Billing Data Configuration"]`)
    this.billingDataConfigurationLocationAllSelect = page.locator(`xpath = //div[@data-control-id="107341"]//a[@aria-label="Select All"]`)


    // Billing ERP Email To
    this.billingERPEmailTo = page.locator(`xpath = //label[text() = "Billing ERP Email To"]/following::span[1] `);
    this.billingSearchBox = page.locator(`xpath=//textarea[@role="searchbox"]`);
    this.billingErpMailPlusIcon = page.locator(`xpath = //a[@onclick="addRemoveRows(event, this, 'add', 'billingErpMail', '107538');"]`)

    //  Ticket Creation on Booking the Asset
    this.ticketCreationOnBookingAssetHeading = page.locator(`xpath = //div[text() = "Ticket Creation on Booking the Asset"]`)
    this.ticketCreationForPickupLocationToggle = page.locator(`xpath = //input[@name="isPickupLocation"]`)
    this.ticketCreationBeforeDays = page.locator(`xpath = //div[@data-control-id="185340"]//input[@data-name="daysBefore"]`)
    this.ticketCreationBeforeDaysPlusIcon = page.locator(`xpath = //a[@onclick="addRemoveRows(event, this, 'add', 'pickupLocation', '185453');"]`)
  //  page.locator(`[data-label="${label}"] + span .select2-selection__rendered`);
    this.ticketTypeFirstRow = page.locator(`xpath = //select[@data-label="Ticket Type"]/following-sibling::span//span[@class="select2-selection__rendered"]`)
    this.severityFirstRow = page.locator(`xpath = //*[@data-label="Severity"]/following-sibling::span//span[@class="select2-selection__rendered"]`)
    
    this.ticketCreationBeforeDaysSecondRow = page.locator(`xpath = //div[@data-control-id="185340"]//input[@data-name="daysBefore"][2]`)
    this.ticketTypeSecondRow = page.locator(`xpath = //select[@data-label="Ticket Type"]/following-sibling::span//span[@class="select2-selection__rendered"][2]`)
    this.severitySecondRow = page.locator(`xpath = //*[@data-label="Severity"]/following-sibling::span//span[@class="select2-selection__rendered"][2]`)
    // this.isPickupLocationRequiredToggle = page.locator(`xpath = //div[@data-control-id="185341"]`)
    this.isPickupLocationRequiredToggle = page.locator('//input[@name="isPickupLocation"]');



    // locator of list- 
    this.automaticallyChangeAssetStatusWhenReservationStartsFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="105648"]`)
    this.automaticallyChangeAssetStatusWhenReservationEndsFirstRow  = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="105647"]`)
    this.reservedStatusFirstRow  = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="106559"]`)
    this.excludeEquipmentTypeWhileReservationFirstRow  = page.locator(`//div[@row-index = "0"]//div[@col-id="201198"]`);
    this.excludeEquipmentsbyStatusFirstRow  = page.locator(`//div[@row-index = "0"]//div[@col-id="200595"]`);
    this.createdByFirstRow  = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="201246"]`)
    this.modifiedByFirstRow  = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="201247"]`)
    this.modifiedDateFirstRow  = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="201249"]`)
    this.createdDateFirstRow  = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="201248"]`)
    this.ExcludeAssetsUnderbelowConditionsFirstRow  = page.locator(`xpath  = //div[@row-index = "0"]//div[@col-id="201288"]`)
    this.ShowBillingforConsumablesFirstRow  = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107266"]`)
    this.ByPassBusinessLogicForSelectedRoleFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="108110"]`)
    this.isPickupLocationRequiredFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="185341"]`)
    




  }

   async gotoReservationSetting(): Promise<void> {
    console.log('📧 Navigating to Reservation Setting Page...');

    await this.page.goto('https://app-uat.assetinfinity.io/ReserveSetting', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    const heading = this.page.locator('//h3[text() = "Reservation Setting"][1]');
    await heading.waitFor({ state: 'visible', timeout: 20000 });

    console.log('   ✅Reservation Setting Load');
  }



  /**
   * Verifies that Reservation Settings page is loaded
   * by checking visibility of a stable element.
   */
  async verifyPageLoaded(): Promise<void> {
    await expect(this.reservedSettingHeader).toBeVisible({ timeout: 60000 });
    //await expect(this.reservedSettingHeader).toBeVisible();
    //await this.page.waitForTimeout(30000);
  }

  async verifyBookingSettingsHeading() : Promise<void>{
    const heading = this.page.locator(`xpath = //h1[@class="text-dark fw-bolder fs-3 my-1"]//span[text() = "Booking Settings"]`)
    await expect(heading).toBeVisible({timeout: 10000})
  }

  /**
   * Selects a value from "Reserved Status" dropdown
   * @param option - Visible label of the option to select
   */
  async selectReservedStatus(option: string): Promise<void> {
    // Wait until the placeholder "Select an option" is visible 
    //await this.page.locator('xpath=(//*[text()="Reserved Status"]/following::span[text()="Select an option"])[1]').waitFor({ state: 'hidden', timeout: 90000 });
    await this.reservedStatusDropdown.click();
    const optionLocator = this.page.locator(`xpath=//li[text()="${option}"]`);
    // await optionLocator.waitFor({ state: 'visible', timeout: 90000 });
    await optionLocator.click();
  }


  /**
   * Selects a value from "Exclude Equipment by Status" dropdown
   * @param option - Visible label of the option to select
   */
  async selectExcludeEquipmentByStatus(options: string[]): Promise<void> {
    await this.excludeEquipmentByStatusDropdown.click();
    // Loop through each condition and select it
    for (const option of options) {
      await this.page.locator(`//li[text()="${option}"]`).click();
    }
    // Close the dropdown
    await this.excludeEquipmentByStatusDropdown.click();
  }

  /**
  * Select multiple values from
  * "Exclude Assets Under Below Conditions" (multi-select dropdown)
  * @param conditions - Array of values from testdata.json
  */
  async selectExcludeAssetUnderBelowConditions(conditions: string[]): Promise<void> {
    // Open the multi-select dropdown
    await this.excludeAssetsUnderBelowConditionsDropdown.click();
    // Loop through each condition and select it
    for (const condition of conditions) {
      await this.page.locator(`//li[text()="${condition}"]`).click();
    }
    // Close the dropdown
    await this.excludeAssetsUnderBelowConditionsDropdown.click();
  }

  /**
  * Select multiple values from
  * "Exclude Assets Under Below Conditions" (multi-select dropdown)
  * @param conditions - Array of values from testdata.json
  */
  async selectExcludeEquipmentTypeReservation(conditions: string[]): Promise<void> {
    // Open the multi-select dropdown
    await this.excludeEquipmentWhileReservationDropdown.click();
    // Loop through each condition and select it
    for (const condition of conditions) {
      await this.page.locator(`xpath=//*[text()="${condition}"]/preceding::input[@type="checkbox"][1]`).click();
    }
    // Close the dropdown
    await this.excludeEquipmentWhileReservationDropdown.click();
  }

  /**
   * Enables billing for consumables if not already enabled
   */
  async enableBillingForConsumables(): Promise<void> {
    if (!(await this.billingConsumablesToggle.isChecked())) {
      await this.billingConsumablesToggle.check();
    }
  }





//  set toggle
  async setToggle(toggle: Locator, value: boolean) {
    const isChecked = await toggle.isChecked();
    if (isChecked !== value) {
      await toggle.click();
    }
  }

  async enableBillingforConsumablesToggle() {
    await this.setToggle(this.billingforConsumablesToggle, true);
  }

  async enableTicketCreationForPickupLocationToggle() {
    await this.setToggle(this.ticketCreationForPickupLocationToggle, true);
  }

  //  async disableIsPickupLocationRequiredToggle() {
  //   // await this.setToggle(this.isPickupLocationRequiredToggle, false);
  //   await expect(this.isPickupLocationRequiredToggle).toBeDisabled();
  // }
  async verifyIsPickupLocationRequiredToggleOff() {
  await expect(this.isPickupLocationRequiredToggle).not.toBeChecked();
  console.log("Checked:", await this.isPickupLocationRequiredToggle.isChecked());
  console.log("Enabled:", await this.isPickupLocationRequiredToggle.isEnabled());
}



  // Booking cancellation 
  async ClickBookingCancellation() {
    await this.bookingCancellationHeading.click()
  }

  async selectBookingCancellationAllLocation() {
    await this.bookingCancellationLocationAllSelect.click();
  }

  // async selectBookingCancellationAfterDays(value: string): Promise<void> {
  //   await this.bookingCancellationAfterDays.waitFor({ state: 'visible' });
  //   await this.bookingCancellationAfterDays.click();

  //   // await this.bookingCancellationAfterDays.fill(''); // clear first
  //   await this.bookingCancellationAfterDays.fill(value);
  // }
  //   async selectBookingCancellationAfterDays(value: string) {
  //   await this.bookingCancellationAfterDays.click();
  //    const fillValue = this.page.locator(`//li[text()= "${value}"]`);
  //   //li[text()="Vendor -test-01(vencode-01)"]
  //    await fillValue.click();
  //   // await this.page.locator(`//span[text()="${vendor}"]`).click();
  // }
  //  // Select
  // async selectCancellationAfterDays(value: string): Promise<void> {
  //   if (!value) return;
  //   console.log('Selecting Users Value Type:', value);
  //   await this.formHelper.selectSelect2ByLabel('Cancellation After Days', value);
  // }

  async selectBookingCancellationAfterDays(value: string): Promise<void> {
    // Step 1: Click dropdown (use label-based relative locator)
    await this.page.locator('//div[text()="Cancellation After Days"]/following::span[contains(@class,"select2-selection")]')
      .first()
      .click();

    // Step 2: Wait for dropdown options
    const option = this.page.locator(`.select2-results__option:has-text("${value}")`);
    await option.waitFor({ state: 'visible' });

    // Step 3: Click option
    await option.click();
  }


  // Set Reminder to check in before due date - all locations - 1 day before
  async ClickSetRemindertoCheckInHeading() {
    await this.setRemindertoCheckInBeforeHeading.click()
  }

  async selectSetRemindertoCheckInAllLocation() {
    await this.setRemindertoCheckInLocationAllSelect.click();
  }

  async selectSetRemindertoCheckInBeforeDays(value: string): Promise<void> {
    // Step 1: Click dropdown (use label-based relative locator)
    await this.page.locator('//div[text()="Reminder Before Days"]/following::span[contains(@class,"select2-selection")]')
      .first()
      .click();

    // Step 2: Wait for dropdown options
    const option = this.page.locator(`.select2-results__option:has-text("${value}")`);
    await option.waitFor({ state: 'visible' });

    // Step 3: Click option
    await option.click();
  }



  // Send Reminder to check out -all locations 1 day before
  async ClickSetRemindertoCheckOutHeading() {
    await this.sendReminderforCheckInBeforeHeading.waitFor({ state: 'visible' });
    await this.sendReminderforCheckInBeforeHeading.click()
  }

  async selectSetRemindertoCheckOutAllLocation() {
    await this.sendReminderforCheckInLocationAllSelect.waitFor({ state: 'visible' });
    await this.sendReminderforCheckInLocationAllSelect.click();
  }

  async selectSetRemindertoCheckOutBeforeDays(value: string): Promise<void> {
    // Step 1: Click dropdown (use label-based relative locator)
    await this.page.locator('//div[text()="Reminder Days"]/following::span[contains(@class,"select2-selection")]')
      .first()
      .click();

    // Step 2: Wait for dropdown options
    const option = this.page.locator(`.select2-results__option:has-text("${value}")`);
    await option.waitFor({ state: 'visible' });

    // Step 3: Click option
    await option.click();
  }


  // billing data configuration-all locations-0 no. of days
  async ClickBillingDataConfigurationHeading() {
    await this.billingDataConfigurationHeading.click()
  }

  async selectBillingDataConfigurationAllLocation() {
    await this.billingDataConfigurationLocationAllSelect.click();
  }

  // Billing sent erp email to location


  async selectbillingERPEmailTo(equ: string) {
    await this.billingERPEmailTo.click();
    await this.billingSearchBox.fill(equ);

    const option = this.page.locator(
      `//li[starts-with(normalize-space(), "${equ}")]`
    );

    await option.waitFor({ state: 'visible' });
    await option.first().click();
  }

  // click on plus icon 
  async clickBillingErpMailPlusIcon() {

    await this.billingErpMailPlusIcon.waitFor({ state: 'visible' });
    await this.billingErpMailPlusIcon.click();

  }

  // check - select dropdown 
  async selectTextareaDropdownByLabel(
    label: string,
    value: string
  ): Promise<boolean> {
    if (!value) return false;

    try {
      const dropdownInput = this.page
        .locator(`label:has-text("${label}")`)
        .locator('xpath=following::textarea[1]')
        .first();

      await dropdownInput.scrollIntoViewIfNeeded();

      // Step 1: Click textarea to focus it
      await dropdownInput.click();
      await this.page.waitForTimeout(500);

      // Step 2: Try triggering dropdown via keyboard input
      await dropdownInput.press('Space');
      await this.page.waitForTimeout(300);

      // Step 3: Check if dropdown visible, if not try clicking the parent wrapper
      const isVisible = await this.page.locator('#locationTvEl').isVisible();

      if (!isVisible) {
        // Try clicking the parent container div that wraps textarea + dropdown
        const parentWrapper = this.page
          .locator(`label:has-text("${label}")`)
          .locator('xpath=following-sibling::div[1]')
          .first();
        await parentWrapper.click({ force: true });
        await this.page.waitForTimeout(500);
      }

      // Step 4: Check again, if still not visible, dispatch a click event on textarea
      const isVisibleNow = await this.page.locator('#locationTvEl').isVisible();
      if (!isVisibleNow) {
        await dropdownInput.dispatchEvent('click');
        await dropdownInput.dispatchEvent('focus');
        await dropdownInput.dispatchEvent('input');
        await this.page.waitForTimeout(500);
      }

      // Step 5: Wait for dropdown with longer timeout
      await this.page.waitForSelector('#locationTvEl', {
        state: 'visible',
        timeout: 10000
      });

      // Step 6: Clear and type to filter
      await dropdownInput.fill('');
      await dropdownInput.type(value, { delay: 150 });

      // Step 7: Wait for filtered results
      await this.page.waitForTimeout(1500);

      // Step 8: Click the matching ag-row
      const option = this.page
        .locator('#locationTvEl .ag-row')
        .filter({ hasText: value })
        .first();

      await option.waitFor({ state: 'visible', timeout: 5000 });
      await option.click();

      await this.page.waitForTimeout(500);
      return true;

    } catch (e) {
      console.log('Dropdown error:', e);
      return false;
    }
  }

  //  click on Ticket Creation on Booking the Asset 
  async clickTicketCreationOnBookingAssetHeading() {

    await this.ticketCreationOnBookingAssetHeading.waitFor({ state: 'visible' });
    await this.ticketCreationOnBookingAssetHeading.click();

  }

  // click 
  async fillTicketCreationDays(value: string): Promise<void> {
    await this.ticketCreationBeforeDays.waitFor({ state: 'visible' })
    await this.ticketCreationBeforeDays.fill(value)
  }

  // click on plus icon 
  async clickticketCreationBeforeDaysPlusIcon() {

    await this.ticketCreationBeforeDaysPlusIcon.waitFor({ state: 'visible' });
    await this.ticketCreationBeforeDaysPlusIcon.click();

  }

 //Verify Ticket Type - Transfer Request
  async verifyTicketType(value : string) {

    await this.ticketTypeFirstRow.waitFor({ state: 'visible' })
    // const ticketType = this.page.locator('[data-label="Ticket Type"] + span .select2-selection__rendered');

    await expect(this.ticketTypeFirstRow).toHaveText(value);
    await expect(this.ticketTypeFirstRow).toHaveAttribute('title', 'Transfer Request');
   

  }

 async verifySeverity(value : string) {
   await this.severityFirstRow.waitFor({ state: 'visible' })
   await expect(this.severityFirstRow).toHaveText(value);
  }

   async verifyTicketTypeSecondRow(value : string) {

    await this.ticketTypeSecondRow.waitFor({ state: 'visible' })
    // const ticketType = this.page.locator('[data-label="Ticket Type"] + span .select2-selection__rendered');

    await expect(this.ticketTypeSecondRow).toHaveText(value);
    await expect(this.ticketTypeSecondRow).toHaveAttribute('title', 'Transfer Request');
   

  }

 async verifySeveritySecondRow(value : string) {
   await this.severitySecondRow.waitFor({ state: 'visible' })
   await expect(this.severitySecondRow).toHaveText(value);
  }


  // //label[text() = "Is Pickup Location Required"]
  



  //  verify row then these method use it
 

  async getValue(locator: Locator): Promise<string> {
    const value = await locator.innerText();
    console.log(`🔍 Value: ${value}`);
    // return value.trim();
    // ❌ No trim — return as it is
    return value;
  }

  //  verify the all filed 
  async verifyField(locator: Locator, expected: string) {
    const actual = await this.getValue(locator);
    console.log(`🔍 Value: ${actual}`);
    expect(actual).toContain(expected);
  }

  // async verifyAsset(expected: string) {
  //   const actual = await this.getValue(this.assetFirstRow);
  //   expect(actual).toContain(expected)
  // }
  

  // verify the list alos of reservesettings

  


  



}
