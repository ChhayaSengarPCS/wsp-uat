import { Page, Locator, expect } from '@playwright/test';
import { FormHelper } from 'utils/FormHelper';
import { getLabels } from 'utils/labelHelper';

/**
 * CreateEquipmentTypePage
 * -------------------------
 * Handles all fields and actions present in the
 * Create Locations page.
 */
export class CreateLocationsPage {
  private page: Page;
  readonly formHelper: FormHelper;
  private buttonCreate: Locator;
  readonly createModelTittle: Locator;
  private locationNameInput: Locator;
  private locationCodeInput: Locator;
  readonly locationDescription: Locator;
  readonly parentLocationNameDropdown: Locator;
  readonly primaryLocationhead: Locator;
  readonly addressLine1: Locator;
  readonly addressLine2: Locator;
  readonly country: Locator;
  readonly region: Locator;
  readonly subregion: Locator;
  readonly city: Locator;
  readonly postCode: Locator;
  readonly alternateLocationHead: Locator;
  readonly isInventoryLocationToggel: Locator;
  //  Additional Info
  readonly costCentre: Locator;
  readonly users: Locator;
  readonly stockReorderemail: Locator;

  //  locationNameLocalization
  readonly locationNameLocalizationInfoSection: Locator;
  readonly localizedLocationName: Locator;
  readonly localizedLocationLanguage: Locator;
  private saveButton: Locator;



  private uniqueDescrition: string = ''; // Class-level variable to hold the generated unique description
  private uniqueChildLocation: string = '';

  // Class-level variable to hold the generated unique description
  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);
    // Fetch labels for Add Equipment page
    const addEquipmentTypePageLabels = getLabels('EquipmentType');

    this.buttonCreate = page.locator(`xpath=//button[text()="Create"]`);
    this.createModelTittle = page.locator(`xpath = ////h1[text() = "Locations"][1]`)
    this.locationNameInput = page.locator(`xpath=//input[@name="locationName"]`);
    this.parentLocationNameDropdown = page.locator(`xpath = //div[@data-control-id="101910"]//label[text() = "Parent Location Name"]/following::textarea[@autocomplete = "off"][1]`)
    this.locationCodeInput = page.locator(`xpath=//input[@name="locationCode"]`);
    this.locationDescription = page.locator(`xpath = //input[@name = "locationDescription"]`)
    this.primaryLocationhead = page.locator(`xpath = //select[@name = "primaryLocationhead"]`)
    this.addressLine1 = page.locator(`xpath = //textarea[@data-name="column3"]`)
    this.addressLine2 = page.locator(`xpath = //textarea[@data-name="column7"]`);
    this.country = page.locator(`xpath = //input[@data-name="column4"]`)
    this.region = page.locator(`xpath = //input[@data-name="column8"]`)
    this.subregion = page.locator(`xpath = //input[@data-name="column5"]`);

    this.city = page.locator(`xpath = //input[@data-name="column9"]`);
    this.postCode = page.locator(`xpath = //input[@data-name="column6"]`);
    // this.alternateLocationHead = page.locator(`xpath = //select[@name="alternateLocationHead"]`)
    this.alternateLocationHead = page.locator(`xpath = //label[text() = "Alternate Location Head"]/following::span[1]`)
    this.isInventoryLocationToggel = page.locator(`xpath = //label[@data-control-id="101914"]`);

    // Additional Info
    this.costCentre = page.locator(`xpath = //select[@data-name="departmentId"]`)

    this.users = page.locator(`xpath = //select[@data-name="userId"]`)
    this.stockReorderemail = page.locator(`xpath = //select[@name="stockReorderemail"]`)
    // Location Name Localization
    this.locationNameLocalizationInfoSection = page.locator(`//div[text() = "Location Name Localization"]`)
    this.localizedLocationName = page.locator(`xpath = //input[@data-label="Location Name"]`);
    this.localizedLocationLanguage = page.locator(`xpath = //select[@data-label="Language"]`)

    this.saveButton = page.locator(`xpath=//button[text()="Cancel/Clear"]/following::button[@type="submit"][2]`);

  }


  async gotoLocation(): Promise<void> {
    console.log('📧 Navigating to Location Page...');

    await this.page.goto('/Locations', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    const heading = this.page.locator('//h3[text() = "Locations"]');
    await heading.waitFor({ state: 'visible', timeout: 20000 });

    console.log('   ✅Location page loaded');
  }





  /**
   * This method generates a unique description using the current timestamp and returns it.
   * @returns 
   */
  async getUniqueDescription(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDescrition = `ALT${timestamp}`;
    return this.uniqueDescrition
  }

  /**
   * This method generates a unique Child location using the current timestamp and returns it.
   * @returns 
   */
  async getUniqueChildLocation(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueChildLocation = `AChild${timestamp}`;
    return this.uniqueChildLocation;
  }




  async getUpdateUniqueDescription(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDescrition = `UpdateALT${timestamp}`;
    return this.uniqueDescrition
  }

  async clickCreateButton(): Promise<void> {
    expect(this.buttonCreate).toBeVisible();
    await this.buttonCreate.click();
  }

  async verifyModelTille(): Promise<void> {
    await expect(this.createModelTittle).toBeVisible({ timeout: 20000 });
  }

  async enterLocationName(locationName: string): Promise<void> {
    await this.locationNameInput.waitFor({ state: 'visible', timeout: 10000 })
    await this.locationNameInput.fill(locationName);
  }

  async enterLocationCode(locationCode: string): Promise<void> {
    await this.locationCodeInput.waitFor({ state: 'visible', timeout: 10000 })
    await this.locationCodeInput.fill(locationCode);
  }

  async setIsInventoryLocationToggel(): Promise<void> {
    await this.isInventoryLocationToggel.click();
  }


  async enterDescription(value: string): Promise<void> {
    await this.locationDescription.fill(value);
  }

  // async selectParentLocation(value: string): Promise<void> {
  //   await this.formHelper.selectTextareaDropdownByLabel('Parent Location', value);
  // }


  //  async selectParentLocationNameDropdown(value: string): Promise<void> {
  //   // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
  //   await this.parentLocationNameDropdown.waitFor({ state: 'visible', timeout: 10000 })
  //   await this.parentLocationNameDropdown.click();
  //   await this.page.waitForTimeout(500);
  //   await this.parentLocationNameDropdown.press('Space');
  //   await this.page.waitForTimeout(300);
  //   await this.parentLocationNameDropdown.fill(value);
  //   await this.page.waitForTimeout(500);


  //   // ✅ Wait for dropdown option (NO dialog scope)
  // const option = this.page.locator(`span:text-is("${value}")`).first();

  // await option.waitFor({ state: 'visible'});
  // await option.click();

  // console.log('After Selecting Parent location:', value);
  //   await this.page.locator('body').click();
  // }


  async selectParentLocationNameDropdown(value: string): Promise<void> {

    await this.parentLocationNameDropdown.waitFor({ state: 'visible' });
    await this.parentLocationNameDropdown.click();
    await this.parentLocationNameDropdown.fill(value);
    await this.page.waitForTimeout(500);

    // // Wait for dropdown panel (tree structure)
    // const dropdownPanel = this.page.locator('.treeview-input'); // update if different
    // await dropdownPanel.waitFor({ state: 'visible' });

    // Find option INSIDE dropdown only
    // const option = this.parentLocationNameDropdown.locator(`span:has-text("${value}")`).first();
    //  const option = this.parentLocationNameDropdown.locator(``).first();
    const option = this.page.locator(
      `//div[@data-control-id="101910"]//label[text()="Parent Location Name"]/following::span[text()="${value}"]`
    ).first();

    await option.waitFor({ state: 'visible' });
    // await option.scrollIntoViewIfNeeded();

    // Click safely
    await option.click();

    console.log('After Selecting Parent location:', value);

    // Optional: close dropdown
    // await this.page.keyboard.press('Escape');

    await this.page.locator('body').click();
  }


  async selectEditParentLocationNameDropdown(value: string): Promise<void> {

    await this.parentLocationNameDropdown.waitFor({ state: 'visible' });
    await this.parentLocationNameDropdown.click();
    await this.parentLocationNameDropdown.clear();
    await this.parentLocationNameDropdown.fill(value);
    await this.page.waitForTimeout(500);

    const option = this.page.locator(
      `//div[@data-control-id="101910"]//label[text()="Parent Location Name"]/following::span[text()="${value}"]`
    ).first();

    await option.waitFor({ state: 'visible' });
    // await option.scrollIntoViewIfNeeded();

    // Click safely
    await option.click();

    console.log('After Selecting Parent location:', value);

    // Optional: close dropdown
    // await this.page.keyboard.press('Escape');

    await this.page.locator('body').click();
  }





  async selectPrimaryLocationhead(value: string): Promise<void> {
    await this.formHelper.selectDropdown(this.primaryLocationhead, value)
  }


  async enterAddressLine1(address1: string): Promise<void> {
    await this.addressLine1.fill(address1);
  }

  async enterAddressLine2(address2: string): Promise<void> {
    await this.addressLine2.fill(address2);
  }

  async enterCountry(country: string): Promise<void> {
    await this.country.fill(country);
  }

  async enterRegion(region: string): Promise<void> {
    await this.region.fill(region);
  }

  async enterCity(city: string): Promise<void> {
    await this.city.fill(city);
  }
  async enterSubRegion(region: string): Promise<void> {
    await this.subregion.fill(region);
  }
  async enterPostCode(region: string): Promise<void> {
    await this.postCode.fill(region);
  }

  async selectAlternateLocationHead(value: string) {
    await this.alternateLocationHead.click();
    // Locate search box properly
    // Step 2: Target ONLY opened dropdown
    const dropdown = this.page.locator('.select2-container--open');

    // Step 3: Get search box inside it
    const searchBox = dropdown.locator('textarea[role="searchbox"]');

    await searchBox.waitFor({ state: 'visible' });
    await searchBox.fill(value);

    // Step 4: Select option
    const option = dropdown.locator(`li:has-text("${value}")`).first();

    await option.waitFor({ state: 'visible' });
    await option.click();
  }

  async setInventoryLocationToggel(enable: boolean): Promise<void> {
    const isChecked = await this.isInventoryLocationToggel.isChecked().catch(() => false);

    if (isChecked !== enable) {
      await this.isInventoryLocationToggel.click();
    }
  }

  // Additional Info cost center



  async selectCostCenter(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting CostCenter Value Type:', value);
    await this.formHelper.selectByLocator("//select[@data-name='departmentId']", value);
  }

  async selectUsers(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Users Value Type:', value);
    await this.formHelper.selectByLocator("//select[@data-name='userId']", value);
  }




  // Location Name Localization
  async clicklocationNameLocalizationInfoSection(): Promise<void> {
    await this.locationNameLocalizationInfoSection.click();
  }

  async enterlocalizedLocationName(name: string) {
    // await this.addLocalizationBtn.click();
    await this.localizedLocationName.fill(name);
  }



  async selectLangauge(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Scrap Value Type:', value);
    await this.formHelper.selectByLocator("//select[@data-name='languageCode']", value);
  }




  // async save(): Promise<void> {
  //   await this.saveButton.click();
  //   //await this.page.waitForTimeout(10000); // Wait for save to complete
  //   // await this.verifyToast('Done!', 'Information has been saved successfully');
  // }

  async save(): Promise<void> {
    // ⚠️ Using index 4 (0-based) for the 5th matching element
    const saveBtn = this.page.locator('button.btn.btn-primary:has-text("Save")').nth(4);
    const loader = this.page.locator('.indicator-progress');

    // Rest of your code...
    await loader.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => { });
    await saveBtn.scrollIntoViewIfNeeded();
    await expect(saveBtn).toBeVisible({ timeout: 15000 });
    await expect(saveBtn).toBeEnabled();
    await saveBtn.click();
    console.log('✅ Form saved click successfully');
  }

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



  // async verifyErrorToast(message: string): Promise<void> {
  //   const toast = this.page.locator('#toast-container');
  //   await expect(toast).toBeVisible();
  //   await expect(toast).toContainText(message);
  //   console.log(`✅ Toast verified: ${message}`);
  // }

  async verifyErrorToast(message: string): Promise<void> {
    const toast = this.page.locator('#toast-container');

    await expect(toast).toBeVisible();

    const actualText = await toast.innerText();
    console.log(`🔍 Actual Toast: ${actualText}`);

    if (!actualText.includes(message)) {
      throw new Error(`❌ Expected error toast not found.
Expected: ${message}
Actual: ${actualText}`);
    }

    console.log(`✅ Error Toast Verified`);
  }


  // ================= Combined Verification Method =================



  // ================= Edit Actions =================

  async updateLocationName(value: string): Promise<void> {
    await this.locationNameInput.waitFor({ state: 'visible', timeout: 10000 })
    await this.locationNameInput.clear()
    await this.locationNameInput.fill(value);

  }

  async updateLocationCode(value: string): Promise<void> {
    await this.locationCodeInput.waitFor({ state: 'visible', timeout: 10000 })
    await this.locationCodeInput.clear();
    await this.locationCodeInput.fill(value);
  }

  async updateDescription(value: string): Promise<void> {
    await this.locationDescription.clear();
    await this.locationDescription.fill(value);
  }

  async updateAddressLine1(address1: string): Promise<void> {
    await this.addressLine1.clear();
    await this.addressLine1.fill(address1);
  }

  async updateAddressLine2(address2: string): Promise<void> {
    await this.addressLine2.clear();
    await this.addressLine2.fill(address2);
  }

  async updateCountry(country: string): Promise<void> {
    await this.country.clear();
    await this.country.fill(country);
  }

  async updateRegion(region: string): Promise<void> {
    await this.region.clear();
    await this.region.fill(region);
  }

  async updateCity(city: string): Promise<void> {
    await this.city.clear();
    await this.city.fill(city);
  }
  async updateSubRegion(region: string): Promise<void> {
    await this.subregion.clear();
    await this.subregion.fill(region);
  }
  async updatePostCode(region: string): Promise<void> {
    await this.postCode.clear();
    await this.postCode.fill(region);
  }



  async updatelocalizedLocationName(name: string) {
    await this.localizedLocationName.clear();
    await this.localizedLocationName.fill(name);
  }

  // async selectLocalizedLanguage(value: string): Promise<void> {
  //   await this.localizedLanguageDropdown.selectOption({ label: value });
  // }




}
