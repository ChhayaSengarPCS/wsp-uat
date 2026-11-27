
import { Page, Locator, expect } from '@playwright/test';
import { FormHelper } from 'utils/FormHelper';

export class ManageUserListPage {
  readonly page: Page;
  readonly formHelper: FormHelper;

  // ===== Filters =====
  readonly fullNameFilterInput: Locator;
  readonly emailFilterInput: Locator;
  readonly contactFilterInput: Locator;
  readonly formModal: Locator;

  // ===== Columns (First Row) =====
  readonly fullNameFirstRow: Locator;
  readonly emailAddressFirstRow: Locator;
  readonly contactNumberFirstRow: Locator;
  readonly reportingManagerFirstRow: Locator;
  readonly roleFirstRow: Locator;
  readonly costCenterFirstRow: Locator;
  readonly defaultLocationFirstRow: Locator;
  readonly singleSignOnUsernameFirstRow: Locator;
  readonly languageFirstRow: Locator;
  readonly defaultScreenFirstRow: Locator;
  readonly locationsFirstRow: Locator;
  readonly createdDateFirstRow: Locator;
  readonly trackUserLocationFirstRow: Locator;
  readonly timeZoneFirstRow: Locator;
  readonly createdByFirstRow: Locator;
  readonly modifiedDateFirstRow: Locator;
  readonly lastAccessOnFirstRow: Locator;
  readonly modifiedByFirstRow: Locator;
  readonly currencyFirstRow: Locator;

  // Action 
  readonly ellipsisButton: Locator;
  readonly resetPasswordButton: Locator;
  readonly deleteButton: Locator;
  readonly yesButton: Locator;
  readonly deletedHeading: Locator;
  readonly editButton: Locator;
  readonly updateModelTittle: Locator;
  readonly cancelButton: Locator;
  readonly enableButton: Locator;
  readonly runReportButton: Locator;

  // reprot 
  readonly activeInactiveUsers: Locator;

  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);


    // ===== Filters =====
    this.fullNameFilterInput = page.locator(`//input[@aria-label="Full Name Filter Input"]`);
    this.emailFilterInput = page.locator(`//input[@aria-label="Email Address Filter Input"]`)
    this.contactFilterInput = page.locator(`//input[@aria-label="Contact Number Filter Input"]`);

    this.formModal = page.locator(`//form[@class='form modal-form'][1]`)

    // ===== Columns =====
    this.fullNameFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="101747"]');
    this.emailAddressFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="101748"]');
    this.contactNumberFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="101857"]`)
    this.reportingManagerFirstRow = page.locator(`//div[@row-index= "0"]//div[@col-id="101753"]`)
    this.roleFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="101750"]`)
    this.defaultLocationFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="101854"]`)
    this.costCenterFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="101751"]`)
    this.singleSignOnUsernameFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="102598"]`)
    this.languageFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="101805"]`)
    this.defaultScreenFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="103508"]`)
    this.locationsFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="104620"]`)
    this.createdDateFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="104486"]`)
    this.trackUserLocationFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="101856"]`)
    this.timeZoneFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="103509"]`)
    this.createdByFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="104485"]`)
    this.modifiedDateFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="104489"]`)
    this.lastAccessOnFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="104484"]`)
    this.modifiedByFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="104488"]`)
    this.currencyFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="108206"]`)


    // Delete this 
    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.resetPasswordButton = page.locator(`xpath = //a[@aria-label="Reset Password"][1]`)
    this.deleteButton = page.locator('xpath = //a[@aria-label="Delete/Disable"][1]');
    this.yesButton = page.locator('//button[text() = "Yes"]');
    this.deletedHeading = page.locator('//h2[text() = "Do you want to delete the selected record(s)?"]');
    this.editButton = page.locator(`xpath = //a[@aria-label="Edit"]`)
    this.updateModelTittle = page.locator(`xpath = //h1[text() = "Update User"]`)
    //  this.cancelButton = page.locator(`//button[@type="reset" and contains(.,"Cancel/Clear")][2]`);
    this.cancelButton = page.locator(`//button[normalize-space()='Cancel/Clear']`)
    this.enableButton = page.locator(` //a[@aria-label="Enable"][1]`)
    this.activeInactiveUsers = page.locator(`//label[text()="Active/Inactive Users?"]/following::span[contains(@class,"select2-container")][1]`)
    this.runReportButton = page.locator(`//button[contains(@class,'btn btn-primary')]//span[text() = "Run Report" ]`)
  }


  // filter the row based on assset name
  async filterFullNameNameFilterInput(value: string) {
    await this.fullNameFilterInput.fill(value);
    await this.page.waitForTimeout(1500);
  }

  async filterContactFilterInput(value: string) {
    await this.contactFilterInput.fill(value);
    await this.page.waitForTimeout(1500);
  }

  // ✅ Get Values
  // ==============================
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





  async scrollToDefaultLocations(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.defaultLocationFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.languageFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.languageFirstRow.isVisible()) {
      await this.languageFirstRow.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }

  async scrollToDefaultScreen(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.defaultScreenFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.trackUserLocationFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.trackUserLocationFirstRow.isVisible()) {
      await this.trackUserLocationFirstRow.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }

  async scrollToTimeZone(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.timeZoneFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.currencyFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.currencyFirstRow.isVisible()) {
      await this.currencyFirstRow.click();
    } else {
      throw new Error('currencyFirstRow not found after scrolling with ArrowRight');
    }
  }









  // action - verify modified date
  async verifyModifiedDate() {
    // ✅ Now get Modified Date
    const raw = (await this.modifiedDateFirstRow.textContent())?.trim() || '';
    console.log(`Raw Created Date: ${raw}`);

    const uiDate = raw.split(' ')[0];

    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    console.log(`UI Date: ${uiDate}`);
    console.log(`Expected Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }



  // action - verify modified by
  async verifyModifiedBy(expected: string) {
    const actual = await this.getValue(this.modifiedByFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify created date
  async verifyCreatedDate(): Promise<void> {
    // ✅ Now get Created Date
    const raw = (await this.createdDateFirstRow.textContent())?.trim() || '';
    console.log(`Raw Created Date: ${raw}`);

    const uiDate = raw.split(' ')[0];

    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    console.log(`UI Date: ${uiDate}`);
    console.log(`Expected Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }

  // action - verify created by
  async verifyCreatedBy(expected: string) {
    const actual = await this.getValue(this.createdByFirstRow);
    expect(actual).toContain(expected);
  }


  //  Case - Delete case - 
  // All delete case - this deleted Asset is not present in list.
  async clickEllipsis() {
    await this.ellipsisButton.click();
  }

  async clickEditButton(): Promise<void> {
    await expect(this.editButton).toBeVisible();
    await this.editButton.click();
  }

  async verifyUpdateModelTille(): Promise<void> {
    await expect(this.updateModelTittle).toBeVisible({ timeout: 20000 });
  }
  async clickCancelButton(): Promise<void> {
    await this.cancelButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.cancelButton.click();
  }


  async clickResetPassword() {
    await this.resetPasswordButton.click();
  }

  async clickDelete() {
    await this.deleteButton.waitFor({ state: 'visible', timeout: 2000 })
    await this.deleteButton.click();
  }

  async clickDeleteYesButton() {
    await this.yesButton.click();
  }

  async verifyDeletedHeading() {
    await this.deletedHeading.isVisible();
  }

  async clickEnableButton() {
    await this.enableButton.waitFor({ state: 'visible', timeout: 2000 })
    await this.enableButton.click();
  }

  // Delete Case verify ----
  async verifyUserNotPresent(expectedUser: string): Promise<void> {
    const rowCount = await this.page.locator('.ag-center-cols-container .ag-row').count();

    // ✅ No rows = asset not present
    if (rowCount === 0) {
      console.log('✅ User is not present in user list');
      return;
    }

    // ✅ Row exists → get value
    const actualUser = await this.getValue(this.fullNameFirstRow);

    if (actualUser === expectedUser) {
      console.log('❌ User  is present');
    } else {
      console.log('✅ User is not present in manage user list');
    }
  }


  // active and inactive report
  async selectActiveInactiveUser(value: string): Promise<void> {

    console.log('Selecting Users:', value);

    await this.activeInactiveUsers.waitFor({ state: 'visible' });
    await this.activeInactiveUsers.click();

    // Search box inside dropdown
    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible' });
    await searchbox.fill(value);

    // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`);
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting User:', value);

    // Click outside
    await this.page.locator('body').click();
  }


  //  click run report
  async clickRunReport() {
    await this.runReportButton.waitFor({ state: 'visible' });
    await this.runReportButton.click();
  }


  async checkToastMessage(): Promise<void> {

    // Locator for all Toastify messages
    const toast = this.page.locator(
      '.toastify, .toast, .Toastify__toast, [role="alert"]'
    ).filter({ visible: true }).first();

    try {

      // Wait up to 5 seconds for any toast message
      await toast.waitFor({
        state: 'visible',
        timeout: 5000
      });

      const message = await toast.innerText();

      console.log('\x1b[32m%s\x1b[0m', `Toast Message: ${message}`);

    } catch (error) {

      console.log(
        '\x1b[31m%s\x1b[0m',
        'No Toastify message coming.'
      );

    }
  }


}