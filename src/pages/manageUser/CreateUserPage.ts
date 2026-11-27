import { Page, Locator, expect } from '@playwright/test';
import { addListener } from 'process';
import { FormHelper } from 'utils/FormHelper';
import { getLabels } from 'utils/labelHelper';

/**
 * CreateEquipmentTypePage
 * -------------------------
 * Handles all fields and actions present in the
 * Create Locations page.
 */
export class CreateUserPage {
  private page: Page;
  readonly formHelper: FormHelper;

  // readonly pageHeading : Locator;
  readonly buttonCreate: Locator;
  readonly createModelTittle: Locator;
  readonly fullNameInput: Locator;
  readonly emailAddressInput: Locator;
  readonly contactNumberInput: Locator;
  readonly reportingManagerDropdown: Locator;
  readonly roleDropdown: Locator;
  readonly defaultLocationDropdwon: Locator;
  readonly costCenterDropdown: Locator;
  readonly singleSignOnUserName: Locator;
  readonly languageDropdown: Locator;
  readonly defualtScreenDropdown: Locator;
  readonly locationDropdown: Locator;
  readonly trackUserLocationToggelButton: Locator;
  readonly timeZoneDropdwon: Locator;
  readonly currencyDropdown: Locator;

  readonly saveButton: Locator;



  private uniqueDescrition: string = ''; // Class-level variable to hold the generated unique description

  // Class-level variable to hold the generated unique description
  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);
    // Fetch labels for Add Equipment page
    const addmanageUserLabels = getLabels('ManageUser');

    // this.pageHeading = page.locator(`xpath = //h3[text() = ${addmanageUserLabels.pageHeading}]`)
    this.buttonCreate = page.locator(`xpath=//button[text()="Create"]`);

    // this.createModelTittle = page.locator(`xpath = //h1[text() = ${addmanageUserLabels.createModelTittle}`)
    // this.fullNameInput = page.locator(`xpath=//input[@name=${addmanageUserLabels.fullName}]`);
    // this.emailAddressInput = page.locator(`xpath = //input[@name = ${addmanageUserLabels.emailAddress}]`)
    // this.contactNumberInput = page.locator(`xpath= //input[@name=${addmanageUserLabels.contactNumber}]`);
    // this.reportingManagerDropdown = page.locator(`xpath = //select[@name= ${addmanageUserLabels.reportingManagerDropdown}]`)
    // this.roleDropdown = page.locator(`xpath = //select[@name = ${addmanageUserLabels.roleDropdown}]`)
    // this.defaultLocationDropdwon = page.locator(`xpath =//div[@data-control-id="101854"]//label[text() = ${addmanageUserLabels.defaultLocationDropdown}]/following::textarea[@autocomplete = "off"][1]`)
    // this.costCenterDropdown = page.locator(`xpath = //select[@name= ${addmanageUserLabels.costCenterDropdown}]`);
    // this.singleSignOnUserName = page.locator(`xpath = //input[@name = ${addmanageUserLabels.singleSignOnUserName}]`)
    // this.languageDropdown = page.locator(`xpath =//select[@name = ${addmanageUserLabels.languageDropdown}]`)
    // this.defualtScreenDropdown = page.locator(`xpath = //select[@name=${addmanageUserLabels.defualtScreenDropdown}]`);


    // this.locationDropdown = page.locator(`//label[text()=${addmanageUserLabels.locationDropdown}]/following::textarea[1]`);
    // this.trackUserLocationToggelButton = page.locator(`xpath = ${addmanageUserLabels.trackUserLocationToggelButton}`);
    // this.timeZoneDropdwon = page.locator(`xpath =  //label[text()=${addmanageUserLabels.timeZoneDropdwon}]/following::span[contains(@class,"select2-container")][1]`)
    // this.currencyDropdown = page.locator(`xpath = //div[@data-control-id="108206"]//label[text()=${addmanageUserLabels.currencyDropdown}]/following::span[contains(@class,"select2-container")][1]`)



    this.createModelTittle = page.locator(`xpath = //h1[text() = "Add/Modify User"]`)
    this.fullNameInput = page.locator(`xpath=//input[@name="fullName"]`);
    this.emailAddressInput = page.locator(`xpath = //input[@name = "email"]`)
    this.contactNumberInput = page.locator(`xpath= //input[@name="contactNumber"]`);
    this.reportingManagerDropdown = page.locator(`xpath = //select[@name="reportingManagerId"]`)
    this.roleDropdown = page.locator(`xpath = //select[@name = "role"]`)
    this.defaultLocationDropdwon = page.locator(`xpath =//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]`)
    this.costCenterDropdown = page.locator(`xpath = //select[@name="department"]`);
    this.singleSignOnUserName = page.locator(`xpath = //input[@name = "externalUserName"]`)
    this.languageDropdown = page.locator(`xpath =//select[@name = "language"]`)
    this.defualtScreenDropdown = page.locator(`xpath = //select[@name="defaultScreen"]`);
    this.locationDropdown = page.locator(`//label[text()="Locations"]/following::textarea[1]`);
    this.trackUserLocationToggelButton = page.locator(`xpath = //label[@data-control-id="101856"]`);
    this.timeZoneDropdwon = page.locator(`xpath =  //label[text()="Time Zone"]/following::span[contains(@class,"select2-container")][1]`)
    this.currencyDropdown = page.locator(`xpath = //div[@data-control-id="108206"]//label[text()="Currency"]/following::span[contains(@class,"select2-container")][1]`)


    this.saveButton = page.locator(`xpath=//button[@type= "submit"]/following::span[text() = "Save"][5]`);

  }


  //   go to user page
  async goToUSerPage(): Promise<void> {
    console.log(' go to use page ....')
    await this.page.goto('/UserSettings', {
      waitUntil: 'domcontentloaded'
    });

    const heading = this.page.locator(`//h3[text() = "List of users"]`);
    await heading.waitFor({ state: 'visible', timeout: 20000 })
    console.log('User Page loaded..')
  }




  /**
   * This method generates a unique description using the current timestamp and returns it.
   * @returns 
   */
  async getUniqueName(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDescrition = `User${timestamp}`;
    return this.uniqueDescrition
  }

  //  create uniqueEmail
  async getUniqueEmail(): Promise<string> {
    const timestamp = Date.now();
    const email = `user${timestamp}@test.com`;
    return email;
  }

  //  uniqueContactNo
  async getUniqueContactNo(): Promise<string> {
    const random = Math.floor(1000000000 + Math.random() * 9000000000);
    return random.toString(); // 10-digit number
  }


  async clickCreateButton(): Promise<void> {
    expect(this.buttonCreate).toBeVisible();
    await this.buttonCreate.click();
  }

  async verifyModelTille(): Promise<void> {
    await expect(this.createModelTittle).toBeVisible({ timeout: 20000 });
  }

  async enterFullName(fullName: string): Promise<void> {
    await this.fullNameInput.fill(fullName);
  }

  async enterEmail(email: string): Promise<void> {
    await this.emailAddressInput.fill(email);
  }

  async enterContactNo(contactNo: string): Promise<void> {
    await this.contactNumberInput.fill(contactNo)
  }

  async selectReportingManager(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Manager Value Type:', value);
    await this.formHelper.selectByLocator("//select[@name='reportingManagerId']", value);
  }

  async selectRole(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting CostCenter Value Type:', value);
    await this.formHelper.selectByLocator("//select[@name='role']", value);
  }


  //  CA010126-WSP-TRSP-Ontario-Transportation Planning
  async selectCostCenter(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting CostCenter Value Type:', value);
    await this.formHelper.selectByLocator("//select[@name='department']", value);
  }

  //  fill  SingleSignOnUse
  async enterSingleSignOnUser(value: string): Promise<void> {
    await this.singleSignOnUserName.fill(value)
  }


  async selectLangauge(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Scrap Value Type:', value);
    await this.formHelper.selectByLocator('//select[@name="language" and @data-default-value="defaultValue"]', value);
  }

  async selectDefaultScreen(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Users Value Type:', value);
    await this.formHelper.selectByLocator("//select[@name='defaultScreen']", value);
  }



  //  async selectTimeZone(value: string): Promise<void> {
  //   console.log('Selecting Users Time zone:', value);
  //   const  timeZone = this.page.locator('//div[@data-control-id="103509"]//label[text() = "Time Zone"]/following::select[@name="timeZone"]')
  //   await timeZone.waitFor({ state: 'visible' })
  //   await timeZone.click();
  //   const searchbox = this.page.locator('//input[@role="searchbox" and @aria-label="Search"]')
  //   await searchbox.isVisible();
  //   await searchbox.fill(value);
  //   await this.page.waitForTimeout(500)
  //   const option = this.page.locator(`//li[text()="${value}"][1]`);
  //   await option.waitFor({ state: 'visible', timeout: 5000 });
  //   await option.click();

  //   console.log('After Selecting time zone:', value);
  //   await this.page.locator('body').click();

  // }


  async selectTimeZone(value: string): Promise<void> {

    console.log('Selecting Users Time zone:', value);

    await this.timeZoneDropdwon.waitFor({ state: 'visible' });
    await this.timeZoneDropdwon.click();

    // Search box inside dropdown
    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible' });
    await searchbox.fill(value);

    // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`);
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting time zone:', value);

    // Click outside
    await this.page.locator('body').click();
  }



  //  async selectCurrency(value: string): Promise<void> {
  //   if (!value) return;
  //   console.log('Selecting Users Value Type:', value);
  //   await this.formHelper.selectByLocator("//select[@name='currencyId']", value);
  // }

  async selectCurrency(value: string): Promise<void> {
    console.log('Selecting Users CurrencyType:', value);
    // const currency = this.page.locator('//div[@data-control-id="108206"]//label[text() = "Currency"]/following::select[@name="currencyId"]')
    await this.currencyDropdown.waitFor({ state: 'visible' })
    await this.currencyDropdown.click()
    // await currency.click();
    const searchbox = this.page.locator('//input[@role="searchbox" and @aria-label="Search"]')
    await searchbox.isVisible();
    await searchbox.fill(value);
    await this.page.waitForTimeout(500)
    const option = this.page.locator(`//li[text()="${value}"][1]`);
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting Users CurrencyType:', value);
    await this.page.locator('body').click();

  }











  async setTrackUserLocationToggelButton(enable: boolean): Promise<void> {
    const isChecked = await this.trackUserLocationToggelButton.isChecked().catch(() => false);

    if (isChecked !== enable) {
      await this.trackUserLocationToggelButton.click();
    }
  }


  async selectDefaultLocation(value: string): Promise<void> {
    // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
    await this.defaultLocationDropdwon.waitFor({ state: 'visible', timeout: 10000 })
    await this.defaultLocationDropdwon.click();
    await this.page.waitForTimeout(500);
    await this.defaultLocationDropdwon.press('Space');
    await this.page.waitForTimeout(300);
    await this.defaultLocationDropdwon.fill(value);
    await this.page.waitForTimeout(500)
    // await this.page.locator(`xpath=(//span[text()="${value}"])[1]`).click();
    // ✅ Use value instead of locator
    const modal = this.page.locator('div[role="dialog"]');

    const option = modal.locator(`span:has-text("${value}")`).first();
    // const option = this.page.locator(`//span[text()="${value}"]`).first();

    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();
  }


  // async selectLocation(value: string): Promise<void> {

  //   const location = this.page.locator('//div[@data-control-id="104620"]//label[text() = "Locations"]/following::textarea[@autocomplete = "off"]')
  //   await location.waitFor({ state: 'visible', timeout: 10000 })
  //   await location.click();
  //   await this.page.waitForTimeout(500);
  //   await location.press('Space');
  //   await this.page.waitForTimeout(300);
  //   await location.fill(value);
  //   await this.page.waitForTimeout(500)
  //   // await this.page.locator(`xpath=(//span[text()="${value}"])[1]`).click();
  //   // ✅ Use value instead of locator
  //   // const option = this.page.locator(`//span[text()="${value}"]`).first();
  //   // 🔥 IMPORTANT: target only visible dropdown options
  //   const option = this.page.locator(
  //     '.ag-theme-alpine .ag-row .ag-cell',
  //     { hasText: value }
  //   ).first();

  //   await option.waitFor({ state: 'visible', timeout: 5000 });
  //   await option.click();
  //   await this.page.locator('body').click();

  // }


  async selectLocation(value: string): Promise<void> {
    // Step 1: Click to open dropdown
    await this.locationDropdown.click();
    await this.locationDropdown.fill(value);
    await this.page.waitForTimeout(500)

    // ✅ Step 2: Scope dropdown to THIS field only
    const dropdown = this.locationDropdown.locator('xpath=following::div[contains(@class,"treeview")][1]');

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



















  async save(): Promise<void> {
    await this.saveButton.waitFor({ state: 'visible', timeout: 20000 });
    await this.saveButton.click();
  }

  // async save(): Promise<void> {
  //   // ⚠️ Using index 4 (0-based) for the 5th matching element
  //   const saveBtn = this.page.locator('button.btn.btn-primary:has-text("Save")').nth(4);
  //   const loader = this.page.locator('.indicator-progress');

  //   // Rest of your code...
  //   await loader.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => { });
  //   await saveBtn.scrollIntoViewIfNeeded();
  //   await expect(saveBtn).toBeVisible({ timeout: 15000 });
  //   await expect(saveBtn).toBeEnabled();
  //   await saveBtn.click();
  //   console.log('✅ Form saved click successfully');
  // }

  /**
   * Verify toast message after saving
   * @param expectedTitle 
   * @param expectedMessage 
   */
  async verifyToast(expectedTitle: string, expectedMessage: string): Promise<void> {
    // Locate the toast container
    const toast = this.page.locator('.toast.toast-success');
    await expect(toast).toBeVisible();
    await expect(toast.locator('.toast-title')).toHaveText(expectedTitle);
    await expect(toast.locator('.toast-message')).toHaveText(expectedMessage);
    // Optionally log the message for debugging
    const toastMessage = await toast.locator('.toast-message').textContent();
    console.log('Captured toast message:', toastMessage);
    // Optional: verify that the toast disappears after a few seconds
    await expect(toast).toBeHidden({ timeout: 10000 });
  }



  async verifyErrorToast(message: string): Promise<void> {
    const toast = this.page.locator('#toast-container');
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(message);
    console.log(`✅ Toast verified: ${message}`);
  }



  // edit action


  /**
  * This method generates a unique description using the current timestamp and returns it.
  * @returns 
  */
  async getUpdateUniqueName(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDescrition = `UserUpdate${timestamp}`;
    return this.uniqueDescrition
  }

  //  create uniqueEmail
  async getUpdateUniqueEmail(): Promise<string> {
    const timestamp = Date.now();
    const email = `userupdate${timestamp}@test.com`;
    return email;
  }

  //  uniqueContactNo
  async getUpdateUniqueContactNo(): Promise<string> {
    const random = Math.floor(1000000000 + Math.random() * 9000000000);
    return random.toString(); // 10-digit number
  }

  async updateFullName(value: string): Promise<void> {
    await this.fullNameInput.waitFor({ state: 'visible', timeout: 10000 })
    await this.fullNameInput.clear();
    await this.fullNameInput.fill(value);
  }

  async updateEmailName(value: string): Promise<void> {
    await this.emailAddressInput.waitFor({ state: 'visible', timeout: 10000 })
    await this.emailAddressInput.clear();
    await this.emailAddressInput.fill(value);
  }

  async updateContactNumber(value: string): Promise<void> {
    await this.contactNumberInput.waitFor({ state: 'visible', timeout: 10000 })
    await this.contactNumberInput.clear();
    await this.contactNumberInput.fill(value);
  }


  async selectUpdateReportingManager(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Manager Value Type:', value);
    await this.formHelper.selectByLocator("//select[@name='reportingManagerId']", value);
  }

  async selectUpdateRole(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting CostCenter Value Type:', value);
    await this.formHelper.selectByLocator("//select[@name='role']", value);
  }


  //  CA010126-WSP-TRSP-Ontario-Transportation Planning
  async selectUpdateCostCenter(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting CostCenter Value Type:', value);
    await this.formHelper.selectByLocator("//select[@name='department']", value);
  }

  //  fill  SingleSignOnUse
  async enterUpdateSingleSignOnUser(value: string): Promise<void> {
    await this.singleSignOnUserName.clear()
    await this.singleSignOnUserName.fill(value)
  }


  async selectUpdateLangauge(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Scrap Value Type:', value);
    await this.formHelper.selectByLocator('//select[@name="language" and @data-default-value="defaultValue"]', value);
  }

  async selectUpdateDefaultScreen(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Users Value Type:', value);
    await this.formHelper.selectByLocator("//select[@name='defaultScreen']", value);
  }


   async selectUpdateLocation(value: string): Promise<void> {
    // Step 1: Click to open dropdown
    await this.locationDropdown.waitFor({ state: 'visible', timeout: 10000 });
    await this.locationDropdown.click();
    await this.locationDropdown.clear();
    await this.locationDropdown.fill(value);
    await this.page.waitForTimeout(500)

    // ✅ Step 2: Scope dropdown to THIS field only
    const dropdown = this.locationDropdown.locator('xpath=following::div[contains(@class,"treeview")][1]');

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
