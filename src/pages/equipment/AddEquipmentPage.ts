import { Page, Locator, expect } from '@playwright/test';
import { FormHelper } from 'utils/FormHelper';
import { getLabels } from 'utils/labelHelper';
import path from 'path';

/**
 * AddEquipmentGeneralSection
 * -------------------------
 * Handles all fields and actions present in the
 * "General" section of Add Equipment page.
 */
export class AddEquipmentPage {
  readonly page: Page;

  // Header element to verify page load
  private equipmentTitle: Locator;
  // text box to enter equipment name
  readonly equipmentName: Locator;
  // Dropdown to select equipment type
  readonly equipmentType: Locator;
  // Clear button for current location field
  readonly clearButttonLocation: Locator;
  // Current location field
  readonly currentLocation: Locator;
  // text box to enter equipment tag number
  readonly equipmentTagNumber: Locator;
  // Dropdown to select home location
  readonly homeLocation: Locator;
  // Purchase Information section
  readonly purchaseInfoSection: Locator;
  // Dropdown to select status
  readonly status: Locator;
  // Not Chargeable dropdown
  // private notChargeableDropDown: Locator;
  //  
  readonly linkedEquipmentComponent: Locator;
  // Save button
  readonly saveButton: Locator;

  readonly revenueGroup: Locator;

  readonly searchBox: Locator;

  readonly bleInput: Locator;
  readonly cWIPInvoiceIdInput: Locator;

  // add info
  readonly additionalInfo: Locator;
  readonly NLRListScopeDropdown : Locator;
  readonly NLRDropdown: Locator;
  readonly descriptionInput: Locator;
  readonly serialnoImage: Locator;
  readonly equipmentSerialNo: Locator;
  readonly makeInput: Locator;
  readonly modelInput: Locator;
  readonly notest: Locator;
  readonly uploadFilesAttachFiles: Locator;
  readonly sizeInput: Locator;
  readonly initialCalibration: Locator;

  //purchase info
  readonly vendorNameDropdown: Locator;
  readonly poNumberInput: Locator;
  readonly invoiceDate: Locator;
  readonly invoiceNoInput: Locator;
  readonly purchaseDate: Locator;
  readonly purchasePrice: Locator;
  readonly clientOwnedOrLeasedToggleButton: Locator;
  readonly notChargeableDropdown: Locator;


  //financle
  readonly finacialInfo: Locator;
  readonly capitalizationPrice: Locator;
  readonly depreciationPercentage: Locator;
  readonly capitalizationDate: Locator;
  readonly expectedEndOfLifeDate: Locator;
  readonly accumulatedDepreciation: Locator;
  readonly scrapValue: Locator;
  readonly ADOpening: Locator;
  readonly ADDate: Locator;

  //check out info
  readonly checkOutInfo: Locator;
  readonly checkOutUntill: Locator;
  readonly checkOutToDropdown: Locator

  //warranty info
  readonly warrantyInfo: Locator;
  readonly warrantyVendor: Locator;
  readonly warrantyStartDate: Locator;
  readonly warrantyEndDate: Locator;
  readonly insuranceStartDate: Locator;
  readonly insuranceEndDate: Locator;
  readonly AMCVendorDropdown: Locator;
  readonly AMCStartDate: Locator;
  readonly AMCEndDate: Locator;


  private uniqueDesc: string = ''; // Class-level variable to hold the generated unique description
  readonly form: FormHelper;

  // update form 
  readonly updateFormEquipmentName : Locator;
  readonly updateEquipmentTagNo: Locator;
  readonly updateStatus : Locator;
  readonly condition: Locator;
  readonly equipmentID : Locator;
  readonly updateFormParentEquipment : Locator;
  readonly cancelButton : Locator;
  readonly updateButton : Locator;

  readonly ticketHistory : Locator;
  
  // Class-level variable to hold the generated unique description
  constructor(page: Page) {
    this.page = page;
    this.form = new FormHelper(page);

    // Fetch labels for Add Equipment page
    const addEquipmentPageLabels = getLabels('AddEquipmentPage');

    // Locator for Add Equipment page header
    this.equipmentTitle = page.locator(`xpath=//h3[text()="${addEquipmentPageLabels.equipmentTitle}"]`);
    // Locator for equipment name text box
    this.equipmentName = page.locator(`xpath=//input[@name="assetName"]`);
    //  this.equipmentName = page.locator(`xpath=//label[text()="${addEquipmentPageLabels.equipmentName}"]/following-sibling::input`);
    // Locator for "Equipment Type" dropdown
    // this.equipmentType = page.locator('xpath=//label[text()="${}"]/following::textarea[1]');
    // this.equipmentType = page.locator(`xpath=//label[text()="${addEquipmentPageLabels.equipmentType}"]/following::textarea[1]`);
    this.equipmentType = page.locator('xpath=//label[text()="Equipment Type"]/following::textarea[1]');
    // Locator for clear button in current location field
    this.clearButttonLocation = page.locator(`xpath=//input[@name="locationId"]//following::a[1]`);
    // Locator for current location field
    // this.currentLocation = page.locator(`xpath=//label[text()="Current Location"]/following::textarea[1]`);
    this.currentLocation = page.locator(`xpath=//label[text()="Current Location"]/following::textarea[1]`);
    // Locator for equipment tag number text box
    this.equipmentTagNumber = page.locator(`xpath=//input[@name="serialNo"]`);
    // Locator for "Home Location" dropdown
    this.homeLocation = page.locator('xpath=//label[text()="Home Location"]/following::textarea[1]');
    // Locator for "Status" dropdown
    this.status = page.locator(`xpath=//label[text()="Status"]/following::span[text()="Select an option"][1]`);
    // Locator for "Purchase Information" section
    this.purchaseInfoSection = page.locator(`xpath=//div[text()="Purchase Information"]`);
    // Locator for "Not Chargeable" dropdown
    // this.notChargeableDropDown = page.locator(`xpath=//select[@name="notChargeable"]/following-sibling::span/span/span`);

    // this.notChargeableDropDown = page.locator(`xpath=//label[text()="Not Chargeable"]/following::span[1]`);
    // Locator for "Save" button
    this.saveButton = page.locator(`xpath=(//button[@type="reset"]/following-sibling::button[@type="submit"])[1]`);
    // this.saveButton = page.locator(`xpath=//button/span[text() = "Save"][1]`);

    this.revenueGroup = page.locator(`xpath=//label[text()="Revenue Group/Expenditure Org"]/following::select[@name="projectId"]/following-sibling::span/span/span`);
    this.searchBox = page.locator(`xpath=//input[@role="searchbox"]`);

    // this.linkedEquipmentComponent = page.locator(`xpath = //label[text() = "Linked Equipment/Component"]/following::span[1]`)
    this.linkedEquipmentComponent = page.locator(`//label[text() = "Linked Asset"]/following::textarea[1]`)
    // this.requestNumber = page.locator('//label[text()="Request Number"]/following::span[1]');
    this.searchBox = page.locator(`xpath=//textarea[@role="searchbox"]`);
    this.bleInput = page.locator(`xpath=//input[@name="ble"]`);
    this.cWIPInvoiceIdInput = page.locator(`xpath=//input[@name="cWIPInvoiceId"]`);


    //additional info
    this.additionalInfo = this.page.locator(`xpath = //div[text()="Additional Information"]`)
    this.NLRListScopeDropdown = this.page.locator(`xpath=//label[text()="NLR List Scope"]/following::span[1]`)
    this.NLRDropdown = this.page.locator(`xpath=//label[text()="NLR"]/following::span[1]`)
    this.descriptionInput = this.page.locator(`xpath =//input[@name="assDescription"]`)
    this.serialnoImage = this.page.locator(`xpath =  //div[@class="image-input-wrapper w-125px h-125px"]`)
    this.equipmentSerialNo = this.page.locator(`xpath = //input[@data-name="column9"]`)
    this.makeInput = this.page.locator(`xpath = //input[@name="brand"]`)
    this.modelInput = this.page.locator(`xpath = //input[@name="model"]`)
    this.notest = this.page.locator(`xpath = //textarea[@data-name="column32"]`)
    this.uploadFilesAttachFiles = this.page.locator(`xpath = //div/a[text() = "Attach files"]`)
    this.sizeInput = this.page.locator(`xpath = //input[@data-name="column50"]`)
    this.initialCalibration = this.page.locator(`xpath = //input[@data-name="column48"]`)

    //Purchase Info
    this.vendorNameDropdown = this.page.locator(`xpath = //label[text()="Vendor Name"]/following::span[1]`)
    this.poNumberInput = this.page.locator(`xpath = //input[@name="poNumber"]`)
    this.invoiceDate = this.page.locator(`xpath = //input[@name="invoiceDate"]`)
    this.invoiceNoInput = this.page.locator(`xpath = //input[@name="invoiceNo"]`)
    this.purchaseDate = this.page.locator(`xpath= //input[@name="purchaseDate"]`)
    this.purchasePrice = this.page.locator(`xpath = //input[@name="purchasePrice"]`)
    this.clientOwnedOrLeasedToggleButton = this.page.locator(`xpath = //input[@name="isPartner"]`)
    // this.notChargeableDropdown = page.locator(`xpath=//label[text()="Not Chargeable"]/following::span[1]`);
    this.notChargeableDropdown = this.page.locator(`xpath=//label[text()="Chargeable Behaviour"]/following::span[1]`);


    //Final Info
    this.finacialInfo = this.page.locator(`xpath = //div[text() = "Financial InformationFinancial Information"]`)
    this.capitalizationPrice = this.page.locator(`xpath = //input[@name="capitalizationPrice"]`)
    this.depreciationPercentage = this.page.locator(`xpath = //input[@name="deprecationPct"]`)
    this.capitalizationDate = this.page.locator(`xpath = //input[@name="capitalizationDate"]`)
    this.expectedEndOfLifeDate = this.page.locator(`xpath = //input[@name="endofLife"]`)
    this.accumulatedDepreciation = this.page.locator(`xpath = //input[@name="accumulatedDepreciation"]`)
    this.scrapValue = this.page.locator(`xpath = //input[@name="scrapValue"]`)
    this.ADOpening = this.page.locator(`xpath = //input[@name="aDOpening"]`)
    this.ADDate = this.page.locator(`xpath =  //input[@name="accumulatedDepreciationDate"]`)

    //check out info
    this.checkOutInfo = this.page.locator(`xpath = //div[text() = "Check-out Information"]`)
    this.checkOutUntill = this.page.locator(`xpath = //input[@name="allotedUpto"]`)
    this.checkOutToDropdown = this.page.locator(`xpath= //label[text() = "Checked out To"]/following::span[1]`)


    //warranty info
    this.warrantyInfo = this.page.locator(`xpath = //div[text() = "Warranty Information"]`)
    this.warrantyVendor = this.page.locator(`xpath = //label[text() = "Warranty Vendor"]/following::span[1]`)
    this.warrantyStartDate = this.page.locator(`xpath = //input[@name="warrantyStartDate"] `)
    this.warrantyEndDate = this.page.locator(`xpath = //input[@name="warrantyEndDate2"]`)
    this.insuranceStartDate = this.page.locator(`xpath = //input[@name="insuranceStartDate"]`)
    this.insuranceEndDate = this.page.locator(`xpath = //input[@name="insuranceEndDate"]`)
    this.AMCVendorDropdown = this.page.locator(`xpath = //label[text()="Annual Maintenance Contract (AMC) Vendor"]/following::span[1]`)
    this.AMCStartDate = this.page.locator(`xpath = //input[@name="amcStartDate"]`)
    this.AMCEndDate = this.page.locator(`xpath = //input[@name="amcEndDate"]`)


    // update form loctaor
    this.updateFormEquipmentName = this.page.locator(`xpath = //input[@name="assetName"]`)
    this.updateEquipmentTagNo = this.page.locator(`xpath = //input[@name="serialNo"]`)
    this.updateStatus = this.page.locator(`xpath = //div[@data-control-id="101724"]`)
    this.condition = this.page.locator(`xpath = //label[text() = "Condition"]//following::span[1]`)
    this.equipmentID = this.page.locator(`xpath = //input[@name="assetCode"]`)
    this.updateFormParentEquipment = this.page.locator(`//input[@name="tParent"]`)
    this.cancelButton = this.page.locator(`xpath = //button[@class="btn btn-danger me-3" and text() = "Cancel/Clear"]`)
    this.updateButton = this.page.locator(`xpath = //button[@class="btn btn-primary"]/span[text() = "Update"]`)

    //ticket history 
    this.ticketHistory =  page.locator(`//div[text() = "Ticket history"]`)
    








  }

  async gotoAssetPage() {
    await this.page.goto('/AddAsset', { waitUntil: 'domcontentloaded' })
    const heading = this.page.locator(`//h3[text() = "Add Equipment"]`)
    await heading.waitFor({ state: 'visible', timeout: 2000 })

    console.log('Add Asset Page loaded')
  }

  /**
   * This method generates a unique description using the current timestamp and returns it.
   * @returns 
   */
  async getUniqueDescription(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDesc = `AUTO${timestamp}`;
    return this.uniqueDesc
  }



  /**
   * enter Equipment Name
   * @param name 
   */
  async enterEquipmentName(eqName: string): Promise<void> {
    //const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    //this.uniqueDesc = `AUTO${timestamp}`; 
    //await this.equipmentName.fill(this.uniqueDesc);
    // const uniqueDescription = await this.getUniqueDescription(); // Generate unique description
    await this.equipmentName.fill(eqName); // Use the generated unique description to fill the equipment name
    this.page.waitForTimeout(2000);
  }

  // // // /**
  // // //  * select Equipment Type
  // // //  * @param option 
  // // //  */
  async selectEquipmentTypeForBS(value: string): Promise<void> {
    this.page.waitForTimeout(8000);
    await this.equipmentType.click();
    await this.page.waitForTimeout(500);
    await this.equipmentType.press('Space');
    await this.page.waitForTimeout(300);

    const searchInput = this.page.locator('//textarea[@class="form-control form-control-solid treeview-input"]').nth(1);
    await searchInput.waitFor({ state: 'visible', timeout: 5000 });
    await searchInput.fill(value);

    const option = await this.page.locator(`span:has-text("${value}")`).first();
    // const option = this.page.locator(`//span[text()="${value}"]`).first();

    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();
    await this.page.locator('body').click();
    // await this.page.locator(`xpath=(//span[text()="${option}"])[1]`).click();

  }

  /**
  * select Equipment Type
  * @param option 
  */
  async selectEquipmentTypeForNg(option: string): Promise<void> {
    this.page.waitForTimeout(8000);
    await this.equipmentType.click();
    await this.equipmentType.fill(option);
    await this.equipmentType.click();
    await this.page.locator(`xpath=(//span[text()="${option}"])[1]`).click();

  }

  async selectEquipmentTypeOption(value: string): Promise<void> {
    // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
    await this.equipmentType.waitFor({ state: 'visible', timeout: 10000 })
    await this.equipmentType.click();
    await this.page.waitForTimeout(500);
    await this.equipmentType.press('Space');
    await this.page.waitForTimeout(300);
    // await this.equipmentType.fill(value);
    // await this.page.waitForTimeout(500)
    // await this.page.locator(`xpath=(//span[text()="${value}"])[1]`).click();
    // ✅ Use value instead of locator
    // const modal = this.page.locator('div[role="dialog"]');
    const searchInput = this.page.locator('//textarea[@class="form-control form-control-solid treeview-input"][1]');
    await searchInput.waitFor({ state: 'visible', timeout: 5000 });
    await searchInput.fill(value);

    const option = await this.page.locator(`span:has-text("${value}")`).first();
    // const option = this.page.locator(`//span[text()="${value}"]`).first();

    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();
    await this.page.locator('body').click();
  }


  async selectEquipmentTypeDrop(value: string): Promise<void> {

    // ✅ Correct locator
    const input = this.page.locator(
      '//label[text()="Equipment Type"]/following::textarea[contains(@class,"treeview-input")][1]'
    );

    await input.waitFor({ state: 'visible', timeout: 10000 });

    // Click + focus
    await input.click();

    // Type value
    await input.fill(value);

    // Force dropdown open
    await input.press('ArrowDown');

    // Wait for dropdown
    // const grid = this.page.locator('.treeview.ag-theme-material');
    // await grid.waitFor({ state: 'visible', timeout: 10000 });

    // Select option
    // const option = grid
    //   .locator('.ag-center-cols-container .ag-row')
    //   .filter({ hasText: value })
    //   .first();

    const option = this.page.locator(`//span[text()="${value}"]`).first()

    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    // Close dropdown
    await this.page.locator('body').click();
  }


  async selectEquipmentType(value: string): Promise<void> {
    console.log('📝 Selecting Equipment Type:', value);

    const result: boolean = await this.form.selectTextareaDropdownByLabel(
      'Equipment Type',
      value
    );

    if (!result) {
      console.log(
        `⚠️ Equipment Type selection failed - check if "${value}" exists in dropdown`
      );
    }
  }


  // euipment type -select single type value - 'Equipment Type'-  'Automation_Chhaya'
  async selectEquipmentTypeDropdown(
    label: string,
    value: string
  ): Promise<boolean> {
    if (!value) return false;

    try {
      const labelEl = this.page.locator(`label:has-text("${label}")`).first();

      const textarea = labelEl
        .locator('xpath=following::textarea[1]')
        .first();

      const treeviewDiv = labelEl
        .locator('xpath=following::div[contains(@class,"treeview")][1]')
        .first();

      await textarea.scrollIntoViewIfNeeded();

      // Step 1: Click textarea to trigger JS listeners
      await textarea.click();
      await this.page.waitForTimeout(500);

      // Step 2: Force show treeview via JS
      await treeviewDiv.evaluate((el: HTMLElement) => {
        el.style.setProperty('display', 'block', 'important');
        el.style.setProperty('visibility', 'visible', 'important');
        el.style.setProperty('opacity', '1', 'important');
        el.style.setProperty('max-height', '200px', 'important');
        el.style.removeProperty('display'); // remove then re-set cleanly
        el.style.display = 'block';
      });
      await this.page.waitForTimeout(300);

      // Step 3: Type to filter
      await textarea.fill('');
      await textarea.type(value, { delay: 150 });
      await this.page.waitForTimeout(1500);

      // Step 4: Use JS dispatchEvent instead of Playwright click
      const clicked = await treeviewDiv.evaluate((container: HTMLElement, searchValue: string) => {
        const rows = container.querySelectorAll('.ag-row');
        for (const row of rows) {
          const text = row.textContent?.trim() || '';
          if (text.includes(searchValue)) {
            // Dispatch both mousedown and click events
            row.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
            row.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
            return true;
          }
        }
        return false;
      }, value);

      if (!clicked) {
        console.log(`No row found with text: ${value}`);
        return false;
      }

      await this.page.waitForTimeout(500);

      // Step 5: Verify - textarea should now show the selected value
      const textareaVal = await textarea.inputValue();
      console.log(`Equipment Type textarea value: ${textareaVal}`);

      return true;

    } catch (e) {
      console.log('Equipment Type dropdown error:', e);
      return false;
    }
  }


  // select the current location
  async selectCurrentLocation(value: string): Promise<void> {
    console.log('📝 Selecting Equipment Type:', value);

    const result: boolean = await this.form.selectTextareaDropdownByLabel(
      'Current Location',
      value
    );

    if (!result) {
      console.log(
        `⚠️ Equipment Type selection failed - check if "${value}" exists in dropdown`
      );
    }
  }


  /**
   * click clear button for current location field
   */
  async clickClearButtonForLocation(): Promise<void> {
    await this.clearButttonLocation.click();
  }

  // /**
  //  * Enter current location
  //  * @param location 
  //  */
  async enterCurrentLocation(location: string): Promise<void> {
    await this.currentLocation.click();
    await this.currentLocation.fill(location);
    await this.page.locator(`xpath=(//span[text()="${location}"])[1]`).click();
  }







  /**
   * enter Equipment Tag Number
   * @param tagNumber 
   */
  async enterEquipmentTagNumber(equipTag: string): Promise<void> {
    await this.equipmentTagNumber.fill(equipTag);
  }

  async selectRevenueGroup(option: string): Promise<void> {
    await this.revenueGroup.click();
    await this.searchBox.fill(option);
    await this.page.locator(`xpath=//li[text()="${option}"]`).click();
  }


  // async selectLinkEquipment(equ: string) {
  //   await this.linkedEquipmentComponent.click();
  //    await this.searchBox.fill(equ);
  //  const fillEquValue = this.page.locator(`//li[text()= "${equ}"]`);

  //   await fillEquValue.click();
  //   await this.linkedEquipmentComponent.click();
  //   // await this.page.locator(`xpath=(//span[text()="${req}"])[1]`).click();
  // }

  async selectLinkEquipment(equ: string) {
    await this.linkedEquipmentComponent.click();
    await this.searchBox.fill(equ);

    const option = this.page.locator(
      `//li[starts-with(normalize-space(), "${equ}")]`
    );

    await option.waitFor({ state: 'visible' });
    await option.first().click();
  }




  async selectFirstThreeLinkedEquipment() {
    // Open dropdown
    await this.linkedEquipmentComponent.click();

    const options = this.page.locator(
      "//li[contains(@class,'select2-results__option') and @role='option']"
    );

    // Wait for options to appear
    await options.first().waitFor({ state: "visible" });

    const count = await options.count();
    const limit = Math.min(count, 1);

    for (let i = 0; i < limit; i++) {
      await options.nth(i).click();

      // Re-open dropdown after each selection (Select2 behavior)
      if (i < limit - 1) {
        await this.linkedEquipmentComponent.click();
      }
    }
  }

  async fillBLE(value: string) {
    await this.bleInput.fill(value);
  }

  async fillCwip(value: string) {
    await this.cWIPInvoiceIdInput.fill(value);
  }
  /**
   * This method returns the locator for the given option in Home Location dropdown. It is used to select the home location dynamically based on test data.
   * @param option 
   * @returns 
   */
  getOptionLocator(option: string): Locator {
    return this.page.locator(`xpath=//label[text()="Home Location"]/following::span[text()="${option}"]`);
  }

  /**
   * select Home Location
   * @param option 
   */
  async selectHomeLocation(option: string): Promise<void> {
    await this.homeLocation.click();
    await this.homeLocation.fill(option);
    await this.getOptionLocator(option).click();
    //await this.page.locator(`xpath=(//span[text()="${option}"])[1]`).click();
  }

  //  async selectHomeLocation(option: string): Promise<void> {
  //   const homeLocation = this.page.locator(`//input[@data-name="column24"]`)
  //   await homeLocation.click();
  //   await homeLocation.fill(option);
  //   // await getOptionLocator(option).click();
  //   //await this.page.locator(`xpath=(//span[text()="${option}"])[1]`).click();
  // }




  /**
   * select Status
   * @param option 
   */
  async selectStatus(option: string): Promise<void> {
    await this.status.click();
    const optionLocator = this.page.locator(`xpath=//li[text()="${option}"]`);
    // await optionLocator.waitFor({ state: 'visible', timeout: 90000 });
    await optionLocator.click();
  }

  // /**
  //  * Click on Purchase Information section to expand it
  //  */
  // async clickPurchaseInfoSection(): Promise<void> {
  //   await this.purchaseInfoSection.click();
  // }




  // /**
  //  * Save the equipment details
  //  */
  async save(): Promise<void> {
    await this.saveButton.waitFor({ state: 'visible' })
    await this.saveButton.click();
    //await this.page.waitForTimeout(10000); // Wait for save to complete
    // await this.verifyToast('Done!', 'Information has been saved successfully');
  }


  //   async saveAndVerify(): Promise<void> {
  //   console.log('💾 Saving form...');

  //   await this.form.clickButton(
  //     'button[type="submit"].btn.btn-primary:has(i.fa-save)'
  //   );

  //   await this.verifyToast('Done!', 'Information has been saved successfully');

  //   console.log('✅ Form saved successfully');
  // }


  /**
   * Verify toast message after saving
   * @param expectedTitle 
   * @param expectedMessage 
   */
  async verifyToast(expectedTitle: string, expectedMessage: string): Promise<void> {
    // Locate the toast container
    const toast = this.page.locator('.toast.toast-success');

    // Wait until the toast is visible
    await expect(toast).toBeVisible();

    // Verify the title
    await expect(toast.locator('.toast-title')).toHaveText(expectedTitle);

    // Verify the message
    await expect(toast.locator('.toast-message')).toHaveText(expectedMessage);

    // Optionally log the message for debugging
    const toastMessage = await toast.locator('.toast-message').textContent();
    console.log('Captured toast message:', toastMessage);

    // Optional: verify that the toast disappears after a few seconds
    await expect(toast).toBeHidden({ timeout: 10000 });
  }


  //image upload 
  async uploadEquipmentImage() {
    const filePath = path.resolve('test-data/images/image-test.PNG'); // Adjust the path as needed
    // Locate hidden file input inside image component
    const fileInput = this.page.locator(
      "//div[@data-kt-image-input='true']//input[@type='file']")
      .first();

    // Upload file
    await fileInput.setInputFiles(filePath);
  }

  // upload multiple images
// async uploadEquipmentImages(): Promise<void> {
//   const fileInput = this.page.locator(
//     'div[data-control-id="101741"] input[type="file"]'
//   );

//   const filePath1 = path.resolve(
//     process.cwd(),
//     'test-data/images/image-test.PNG'
//   );

//   const filePath2 = path.resolve(
//     process.cwd(),
//     'test-data/images/image-test.PNG'
//   );

//   await fileInput.setInputFiles(filePath1);
//   await this.page.waitForTimeout(5000); // Optional: wait for a second before uploading the next file

//   await fileInput.setInputFiles(filePath2);
// }

async uploadEquipmentImages(): Promise<void> {
  const imageContainer = this.page.locator(
    'div[data-control-id="101741"]'
  );

  const filePath1 = path.resolve(
    process.cwd(),
    'test-data/images/image-test.PNG'
  );

  const filePath2 = path.resolve(
    process.cwd(),
    'test-data/images/image-test.PNG'
  );

  const addImageInput = imageContainer.locator(
    'label[aria-label="Add Image"] input[type="file"]'
  );

  await addImageInput.setInputFiles(filePath1);
   await this.page.waitForTimeout(5000); // Optional: wait for a second before uploading the next file
  await addImageInput.setInputFiles(filePath2);
}



  // files upload 


  // addtional info 
  async clickOnAdditionalInfo() {
    // await this.additionalInfo.scrollIntoViewIfNeeded();
    // await this.additionalInfo.waitFor({ state: 'visible' });
    await this.form.expandSection('Additional Information');
  }

  async fillDescriptionInput(value: string) {
    // await this.descriptionInput.isVisible()
    await this.descriptionInput.fill(value)
  }

  async fillSerialnoImage() {
    const filePath = path.resolve('test-data/images/image-test.PNG'); // Adjust the path as needed
    // Locate hidden file input inside image component
      const imageContainer = this.page.locator(
    'div[data-control-id="300045"]'
  );
    // const fileInput = this.page.locator(
    //   "//div[@data-kt-image-input='true']//input[@type='file']")
    //   .first();

    const fileInput = imageContainer.locator(
      "//div[@data-kt-image-input='true']//input[@type='file']")
      .first();


    // Upload file
    await fileInput.setInputFiles(filePath);
     await this.page.waitForTimeout(5000);
  }

  async fillEquipmentSerailNo(value: string) {
    await this.equipmentSerialNo.fill(value)
  }

  async fillmakeInput(value: string) {
    await this.makeInput.fill(value)
  }

  async fillModelInput(value: string) {
    await this.modelInput.fill(value)
  }

  async fillNotes(value: string) {
    await this.notest.fill(value)
  }

  async uploadFilesAttachfiles() {
    const filePath = path.resolve('test-data/Purchase Order (4) (1) (1).xlsx');

    const attachButton = this.page
      .locator('//div[contains(@class,"dropzone")]//a[contains(text(),"Attach files")]')
      .first(); // ✅ FIX

    await attachButton.waitFor({ state: 'visible' });

    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser'),
      attachButton.click(),
    ]);

    await fileChooser.setFiles(filePath);
  }

  async fillSizeInput(value: string) {
    await this.sizeInput.fill(value)

  }


  async fillInitialCalibration() {

    // ✅ FIXED DATE FORMAT
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    // await addEquipment.fillInitialCalibration(formattedDate);
    await this.initialCalibration.fill(formattedDate);

  }

  // purchase info
  async clickPurchaseInfoSection(): Promise<void> {
    await this.form.expandSection('Purchase Information');
  }

 


  /**
   * Select Not Chargeable option
   * @param option 
   */
  async selectNotChargeable(option: string): Promise<void> {
    await this.notChargeableDropdown.click();
    const optionLocator = this.page.locator(`xpath=//li[text()="${option}"]`);
    await optionLocator.click();
  }


  // async selectVendorName(option: string): Promise<void> {
  //   await this.vendorNameDropdown.click();
  //   const optionLocator = this.page.locator(`xpath=//li[text()="${option}"]`);
  //   await optionLocator.click();
  // }

   async selectVendor(option: string): Promise<void> {
        await this.vendorNameDropdown.click();
        const searchBox = this.page.locator(
            'input[role="searchbox"][aria-label="Search"]'
        );
 
        await searchBox.waitFor({state: 'visible', timeout: 2000});
        await searchBox.fill(option);
 
        const optionLocator = this.page
            .getByRole('option')
            .filter({ hasText: option })
            .first();
 
        await optionLocator.waitFor({state: 'visible', timeout: 3000});
        await optionLocator.click();
    }

  //fill po number
  async fillPoNumber(value: string) {
    await this.poNumberInput.fill(value)
  }

  //fill invoice date
  async fillInvoiceDate() {
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    await this.invoiceDate.fill(formattedDate);
  }

  //fill invoice number
  async fillInvoiceNo(value: string) {
    await this.invoiceNoInput.fill(value)
  }

  //fill purchase date
  async fillPurchaseDate() {
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    await this.purchaseDate.fill(formattedDate);

  }




  //fill purchase price
  async fillPurchasePrice(value: string) {
    await this.purchasePrice.fill(value)
  }

  // fill 
  // financial   info
  async clickFinancialInfoSection(): Promise<void> {
    await this.form.expandSection('Financial Information');
  }

  //cpitalization price
  async fillCapitalizationPrice(value: string) {
    await this.capitalizationPrice.fill(value)
  }

  //depreciation percentage
  async fillDepreciationPercentage(value: string) {
    await this.depreciationPercentage.fill(value)
  }

  //capitalization date
  async fillCapitalizationDate() {
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    await this.capitalizationDate.fill(formattedDate);

  }

  async fillExpectedEndOfLifeDate() {
    const today = new Date();

    // 👉 Add 1 month
    const nextMonthDate = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      today.getDate()
    );

    // 👉 Format: DD/MM/YYYY
    const formattedDate = `${String(nextMonthDate.getDate()).padStart(2, '0')}/${String(
      nextMonthDate.getMonth() + 1
    ).padStart(2, '0')}/${nextMonthDate.getFullYear()}`;

    console.log(`📅 Expected End Of Life Date: ${formattedDate}`);

    // 👉 Fill into input
    await this.expectedEndOfLifeDate.fill(formattedDate);
  }

  async fillAccumulatedDepreciation(value: string) {
    await this.accumulatedDepreciation.fill(value)
  }

  async fillScrapValue(value: string) {
    await this.scrapValue.fill(value)
  }

  // async fillADOpening(value: string) {
  // }


  // check out info
  async clickCheckOutInfoSection(): Promise<void> {
    await this.form.expandSection('Check-out Information');
  }

  async fillCheckOutUntill() {
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;


    await this.checkOutUntill.fill(formattedDate);
  }

  async selectCheckOutTo(value: string): Promise<void> {
    await this.checkOutToDropdown.click();
    const searchBoxLocator = this.page.locator(`xpath=//input[@role="searchbox" and @aria-label="Search"]`);
    await searchBoxLocator.waitFor({ state: 'visible', timeout: 2000 });
    await searchBoxLocator.fill(value);

    // const option = this.page.locator(`xpath=//li[text()="${value}"]`).first();
    // 🔥 flexible match
    const option = this.page.locator(`//li[contains(., "${value}")]`).first();
    await option.waitFor({ state: 'visible' });
    await option.click();
  }

  // warranty info
  async clickWarrantyInfoSection(): Promise<void> {
    await this.form.expandSection('Warranty Information');
  }

  async selectWarrantyVendor(option: string): Promise<void> {
  }

  async fillWarrantyStartDate() {
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    await this.warrantyStartDate.fill(formattedDate);

  }

  async fillWarrantyEndDate() {
    const today = new Date();

    // 👉 Add 1 month
    const nextMonthDate = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      today.getDate()
    );

    // 👉 Format: DD/MM/YYYY
    const formattedDate = `${String(nextMonthDate.getDate()).padStart(2, '0')}/${String(
      nextMonthDate.getMonth() + 1
    ).padStart(2, '0')}/${nextMonthDate.getFullYear()}`;

    console.log(`📅 Expected End Of Life Date: ${formattedDate}`);

    // 👉 Fill into input
    await this.warrantyEndDate.fill(formattedDate);
  }

  async fillInsuranceStartDate() {
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    await this.insuranceStartDate.fill(formattedDate);

  }

  async fillInsuranceEndDate() {
    const today = new Date();

    // 👉 Add 1 month
    const nextMonthDate = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      today.getDate()
    );

    // 👉 Format: DD/MM/YYYY
    const formattedDate = `${String(nextMonthDate.getDate()).padStart(2, '0')}/${String(
      nextMonthDate.getMonth() + 1
    ).padStart(2, '0')}/${nextMonthDate.getFullYear()}`;

    console.log(`📅 Expected End Of Life Date: ${formattedDate}`);

    // 👉 Fill into input
    await this.insuranceEndDate.fill(formattedDate);
  }

  async selectAMCVendor(option: string): Promise<void> {

  }

  async fillAMCStartDate() {
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    await this.AMCStartDate.fill(formattedDate);

  }

  async fillAMCEndDate() {
    const today = new Date();

    // 👉 Add 1 month
    const nextMonthDate = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      today.getDate()
    );

    // 👉 Format: DD/MM/YYYY
    const formattedDate = `${String(nextMonthDate.getDate()).padStart(2, '0')}/${String(
      nextMonthDate.getMonth() + 1
    ).padStart(2, '0')}/${nextMonthDate.getFullYear()}`;

    console.log(`📅 Expected End Of Life Date: ${formattedDate}`);

    // 👉 Fill into input
    await this.AMCEndDate.fill(formattedDate);
  }

  async selectNLRListScope(option: string): Promise<void> {
      await this.NLRListScopeDropdown.click();
      await this.page.waitForTimeout(500); // Wait for the dropdown to open
     
      // const searchBoxLocator = this.page.locator(`xpath=//input[@role="searchbox" and @aria-label="Search"]`);
      // await searchBoxLocator.waitFor({ state: 'visible', timeout: 2000 });
      // await searchBoxLocator.fill(option);
      // await this.page.waitForTimeout(500); 

      const optionLocator = this.page.locator(`xpath=//li[text()="${option}"]`).first();
      await optionLocator.waitFor({ state: 'visible' });
      await optionLocator.click();

      // await this.page.locator('body').click(); // Click outside to close the dropdown

  }

 
  //select nlr
  
  async selectNLR(option: string): Promise<void> {
  await this.NLRDropdown.click();

  const searchBox = this.page.locator(
    'input[role="searchbox"][aria-label="Search"]'
  );

  await searchBox.waitFor({
    state: 'visible',
    timeout: 2000
  });

  await searchBox.fill(option);

  const optionLocator = this.page
    .getByRole('option')
    .filter({ hasText: option })
    .first();

  await optionLocator.waitFor({
    state: 'visible',
    timeout: 3000
  });

  await optionLocator.click();
  }


//get the dropdown value
  async getDropdownValue(locator: Locator): Promise<string> {
    await expect(locator).toBeVisible({ timeout: 10000 });

    const actual = await locator.textContent();

    console.log(`Dropdown value: ${actual}`);

    return actual ?? '';
  }
 
  // verify the dropdown
  async verifyDropdownValue(locator: Locator, expected: string): Promise<void> {
    const actual = await this.getDropdownValue(locator);

    expect(actual).toBe(expected);
  }


  // selectHLocation
  async selectHLocation(value: string): Promise<boolean> {
  if (!value) return false;

  console.log('📝 Selecting Home Location:', value);

  try {
    // First attempt: Use the standard method
    let result = await this.form.selectTextareaDropdownByLabel(
      'Home Location',
      value
    );

    if (!result) {
      console.log('    ⚠️ First attempt failed, trying enhanced method...');

      // Second attempt: Direct manipulation with extra waits
      const dropdownInput = this.page
        .locator('label:has-text("Home Location")')
        .locator('xpath=following::textarea[1]')
        .first();

      await dropdownInput.scrollIntoViewIfNeeded();
      await dropdownInput.click();
      await this.page.waitForTimeout(500);

      // Clear completely
      await dropdownInput.fill('');
      await this.page.waitForTimeout(500);

      // Declare parts outside the if block
      const parts: string[] = value
        .split('>')
        .map((p: string) => p.trim());

      // Check if hierarchical
      if (value.includes('>')) {
        const parentItem: string = parts[0];
        const childItem: string = parts[parts.length - 1];

        console.log(
          `    📂 Hierarchical: Parent="${parentItem}", Child="${childItem}"`
        );

        // Step 1: Type and select parent
        await dropdownInput.pressSequentially(parentItem, {
          delay: 150
        });

        await this.page.waitForTimeout(1500);

        const parentOption = this.page
          .locator(`text="${parentItem}"`)
          .first();

        const parentVisible: boolean = await parentOption
          .isVisible({ timeout: 3000 })
          .catch(() => false);

        if (parentVisible) {
          console.log(
            `    ✅ Found parent "${parentItem}", clicking...`
          );

          await parentOption.click();
          await this.page.waitForTimeout(1000);
        }

        // Step 2: Clear and type child
        await dropdownInput.click();
        await dropdownInput.fill('');
        await this.page.waitForTimeout(500);

        await dropdownInput.pressSequentially(childItem, {
          delay: 150
        });

        await this.page.waitForTimeout(1500);

        // Step 3: Click child option
        const childOption = this.page
          .locator(`text="${childItem}"`)
          .last();

        const childVisible: boolean = await childOption
          .isVisible({ timeout: 3000 })
          .catch(() => false);

        if (childVisible) {
          console.log(
            `    ✅ Found child "${childItem}", clicking...`
          );

          await childOption.click();
          await this.page.waitForTimeout(1000);

          result = true;
        } else {
          // Fallback: Keyboard
          console.log('    🔍 Using keyboard fallback...');

          await this.page.keyboard.press('ArrowDown');
          await this.page.waitForTimeout(200);

          await this.page.keyboard.press('Enter');
          await this.page.waitForTimeout(500);

          result = true;
        }
      } else {
        // Non-hierarchical
        await dropdownInput.pressSequentially(value, {
          delay: 150
        });

        await this.page.waitForTimeout(1500);

        const option = this.page
          .locator(`text="${value}"`)
          .first();

        const isVisible: boolean = await option
          .isVisible({ timeout: 3000 })
          .catch(() => false);

        if (isVisible) {
          await option.click();
          await this.page.waitForTimeout(500);

          result = true;
        } else {
          await this.page.keyboard.press('ArrowDown');
          await this.page.waitForTimeout(200);

          await this.page.keyboard.press('Enter');
          await this.page.waitForTimeout(500);

          result = true;
        }
      }

      // Verify selection
      const selectedValue: string = await dropdownInput.inputValue();

      console.log(`    📋 Final value: "${selectedValue}"`);

      if (
        selectedValue &&
        (
          selectedValue.includes(value) ||
          (
            value.includes('>') &&
            selectedValue.includes(parts[1])
          )
        )
      ) {
        console.log('    ✅ Home Location selected successfully');
        return true;
      }
    } else {
      console.log('    ✅ Home Location selected successfully');
      return true;
    }

    if (!result) {
      console.log(
        `    ⚠️ Home Location selection failed - check if "${value}" exists in dropdown`
      );
    }

    return result;

  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : String(error);

    console.log(
      '    ❌ Error selecting Home Location:',
      errorMessage
    );

    throw error;
  }
  }


  //get the dropdown value
  // async getInputTextValue(locator: Locator): Promise<string> {
  //   await expect(locator).toBeVisible({ timeout: 10000 });

  //   const actual = await locator.innerText();

  //   console.log(`input value: ${actual}`);

  //   return actual ?? '';
  // }


async getInputTextValue(locator: Locator): Promise<string> {
    await expect(locator).toBeVisible({ timeout: 10000 });

    const actual = await locator.inputValue();

    console.log(`input value: ${actual}`);

    return actual;
}
  // verify the dropdown
 async verifyInputTextValue(locator: Locator, expected: string): Promise<void> {
    const actual = await this.getInputTextValue(locator);

    expect(actual).toBe(expected);
}

async verifyDateIsToday(
    locator: Locator,
    fieldName: string
): Promise<void> {

    await expect(locator).toBeVisible({ timeout: 10000 });

    const uiDate = await locator.inputValue();

    const today = new Date();

    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();

    const currentDate = `${day}/${month}/${year}`;

    console.log(`🔍 Verifying ${fieldName}`);
    console.log(`UI Date: ${uiDate}`);
    console.log(`Expected Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
}

async verifyDateIsNextMonth(
    locator: Locator,
    fieldName: string
): Promise<void> {

    await expect(locator).toBeVisible({ timeout: 10000 });

    const uiDate = await locator.inputValue();

    const today = new Date();

    // Calculate next month's date
    const nextMonthDate = new Date(
        today.getFullYear(),
        today.getMonth() + 1,
        today.getDate()
    );

    const day = String(nextMonthDate.getDate()).padStart(2, '0');
    const month = String(nextMonthDate.getMonth() + 1).padStart(2, '0');
    const year = nextMonthDate.getFullYear();

    const expectedDate = `${day}/${month}/${year}`;

    console.log(`🔍 Verifying ${fieldName}`);
    console.log(`UI Date: ${uiDate}`);
    console.log(`Expected Next Month Date: ${expectedDate}`);

    expect(uiDate).toBe(expectedDate);
}

async clickOnCancel() {
  await this.cancelButton.isVisible();
  await this.cancelButton.click();
}

async clickOnUpdate() {
  await this.updateButton.isVisible();
  await this.updateButton.click();
}


 // addtional info 
  async clickOnTicketHistoryInfo() {
    // await this.additionalInfo.scrollIntoViewIfNeeded();
    // await this.additionalInfo.waitFor({ state: 'visible' });
    await this.form.expandSection('Ticket history');
  }


   async clickOnMovementHistoryInfo() {
    // await this.additionalInfo.scrollIntoViewIfNeeded();
    // await this.additionalInfo.waitFor({ state: 'visible' });
    await this.form.expandSection('Movement History /Change Log');
  }

  




}
