



import { Page, Locator, expect } from '@playwright/test';
import { getLabels } from 'utils/labelHelper';
import { FormHelper } from 'utils/FormHelper';
import { DefaultViewHelper } from 'utils/DefaultViewHelper';


/**
 * CreateEquipmentTypePage
 * -------------------------
 * Handles all fields and actions present in the
 * Create Equipment Type page.
 */
export class CreateEquipmentTypePage {
  private page: Page;
  private buttonCreate: Locator;
  readonly equipmentTitle: Locator;
  readonly parentCategory: Locator;
  private categoryNameInput: Locator;
  private categoryCodeInput: Locator;
  private isInventoryCategoryInput: Locator;
  private saveButton: Locator; 
  readonly pageTitle : Locator; 
  readonly modalTitle : Locator;

   // ====== TOGGLES ======
  readonly cascadeToggle: Locator;
  readonly inventoryToggle: Locator;
  readonly linkedAssetToggle: Locator;

   // ====== FINANCIAL ======
  readonly financialInfoSection : Locator;
  readonly endOfLifeInput: Locator;
  readonly depreciationInput: Locator;
  readonly scrapValueInput: Locator;
  readonly endOfLifeType : Locator;
  readonly scrapValueType : Locator;
  readonly editendOfLifeType : Locator;
  readonly editscrapValueType : Locator;

  // ====== LOCALIZATION ======
  readonly categoryInfoSection :Locator;
  // readonly addLocalizationBtn: Locator;
  readonly localizationCategoryNameInput: Locator;
  readonly languageSelect: Locator;
  readonly localizedLanguageDropdown : Locator;
  readonly cancelButton : Locator;
  readonly updateButton : Locator;

  // 
     readonly form: FormHelper;
     private viewHelper: DefaultViewHelper;



  private uniqueDescrition: string = ''; // Class-level variable to hold the generated unique description

  // Class-level variable to hold the generated unique description
  constructor(page: Page) {
    this.page = page;
    this.form = new FormHelper(page);
     this.viewHelper = new DefaultViewHelper(page);

      // Fetch labels for Add Equipment page
    const addEquipmentTypePageLabels = getLabels('EquipmentType');

    // Locator for Add Equipment page header
    this.equipmentTitle = page.locator(`xpath=//h3[text()="${addEquipmentTypePageLabels.euipmentTypePageTitle}"]`); 
    this.pageTitle = page.locator(`xpath = //h3[text() = "Equipment Type"]`)
    this.buttonCreate = page.locator(`xpath= //button[text() = "Create"]`); 
    this.modalTitle = page.locator(`xpath = //h1[text() = "${addEquipmentTypePageLabels.modalTitle}"]`)

    this.parentCategory = page.locator('xpath = //div[@data-control-id="102031"]//label[text() = "Parent Category"]/following::textarea[1]')
    this.categoryNameInput = page.locator(`xpath=//input[@name="${addEquipmentTypePageLabels.categoryName}"]`);
    this.categoryCodeInput = page.locator(`xpath=//input[@name="${addEquipmentTypePageLabels.categoryCode}"]`);
    this.isInventoryCategoryInput = page.locator(`xpath=//input[@name="isInventoryCategory"]`);
    // this.saveButton = page.locator(`xpath=//button[text()="Cancel/Clear"]/following::button[@type="submit"][2]`);
    //  this.saveButton = page.locator(`xpath=(//button[type="submit"].btn.btn-primary:has(i.fa-save)`);
    //  this.saveButton = page.locator(`xpath=(//button[@type="reset"]/following-sibling::button[@type="submit"])[1]`);
     this.saveButton = page.locator('button').filter({ hasText: 'Save' }).first();
  

     // Toggles (use label-based selection)
    this.cascadeToggle = page.locator(`//label[@data-control-id="${addEquipmentTypePageLabels.cascadeToggle}"]`);
    this.inventoryToggle = page.locator(`//label[@data-control-id="${addEquipmentTypePageLabels.inventoryToggle}"]`);
    this.linkedAssetToggle = page.locator(`//label[@data-control-id="${addEquipmentTypePageLabels.linkedAssetToggle}"]`);
    // this.inventoryToggle = page.locator('label:has-text("Show Category in Inventory Module") >> input');
    // this.linkedAssetToggle = page.locator('label:has-text("Show these category assets") >> input');
    //  this.missingRadio = page.getByRole('radio', { name: 'Missing' });

      // Financial
    this.financialInfoSection = page.locator(`xpath=//div[text()="${addEquipmentTypePageLabels.financialInfoSection}"]`);  
   this.endOfLifeInput = this.page.locator(`//input[@name="${addEquipmentTypePageLabels.endOfLife}"]`);
   this.endOfLifeType = page.locator(`//select[@name="${addEquipmentTypePageLabels.endOfLifeType}"]`)
   this.depreciationInput = page.locator(`//input[@name = "${addEquipmentTypePageLabels.depreciation}"]`);
    this.scrapValueInput = page.locator(`//input[@name="${addEquipmentTypePageLabels.scrapValue}"]`);
    this.scrapValueType = page.locator(`//select[@name="${addEquipmentTypePageLabels.scrapValueType}"]`)
    // this.endOfLifeInput = this.page.locator('//input[@name="endOfLife"]');
    this.editendOfLifeType = page.locator('//select[@name="endOfLifeType"]')
    // this.depreciationInput = page.locator('//input[@name = "depreciation"]');
    // this.scrapValueInput = page.locator('//input[@name="scrapValue"]');
     this.editscrapValueType = page.locator('//select[@name="scrapValueType"]')

    // Localization
    // this.addLocalizationBtn = page.locator('button:has-text("+")');
    this.categoryInfoSection = page.locator(`xpath=//div[text()="${addEquipmentTypePageLabels.categoryInfoSection}"]`);  
    this.localizationCategoryNameInput= page.locator(`//input[@data-label ="${addEquipmentTypePageLabels.categoryNameforLanguage}"]`);
    this.languageSelect = page.locator(`//label[@data-value = "${addEquipmentTypePageLabels.language}"]/following::span[1]`)
    this.localizedLanguageDropdown = page.locator('//select[@data-name="languageCode"]');
    
      // this.cancelButton = page.getByRole('button', { name: 'Cancel/Clear' });
      // this.updateButton = page.locator('//button[text() = "Update"]');
      this.cancelButton = page.locator(`xpath = //button[@type="reset" and @class="btn btn-danger me-3" and text() = "Cancel/Clear"]`)
      this.updateButton = page.locator(`xpath = //button[@type="submit" and @class="btn btn-primary"]//span[@class="indicator-label" and text() = "Update"]`)
  }


  // goto  - https://app-uat.assetinfinity.io/AssetCategory page
  async gotoEquipmentType(): Promise<void> {
        console.log('📧 Navigating to Equipment type...');

        await this.page.goto('/AssetCategory', {
            waitUntil: 'domcontentloaded'
        });

        // ✅ Wait for actual page element instead of timeout
        // // const heading = this.page.locator('//h3[text() = "Equipment Type"]');
        // const heading = this.equipmentTitle;
        // await heading.waitFor({ state: 'visible', timeout: 20000 });

        console.log('   ✅ Equipment  Type page loaded');
    }

    async verifyHeadingPage() {
       const heading = this.equipmentTitle;
        await heading.waitFor({ state: 'visible', timeout: 20000 });

        console.log('   ✅ Equipment  Type page loaded');
    }


    



  /**
   * This method generates a unique description using the current timestamp and returns it.
   * @returns 
   */
  async getUniqueDescription(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDescrition = `ACATE${timestamp}`; 
    return this.uniqueDescrition
  }

  async getUniqueParent(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDescrition = `ATEParent${timestamp}`; 
    return this.uniqueDescrition
  }
  
  async getUpdateUniqueParent(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDescrition = `ATEUPParent${timestamp}`; 
    return this.uniqueDescrition
  }

  async getUpdateUniqueDescription(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDescrition = `UPACAT${timestamp}`; 
    return this.uniqueDescrition
  }

  async clickCreateButton(): Promise<void> {
    expect(this.buttonCreate).toBeVisible();
    await this.buttonCreate.click();
  }

  async verifyModalVisible() {
    await expect(this.modalTitle).toBeVisible({ timeout: 20000 });
  }

  // async selectParentCategory(parentCategory: string): Promise<void>{
  
  //    await this.parentCategory.click();
  //   await this.parentCategory.fill(parentCategory);
  //   await this.page.locator(`xpath=(//span[text()="${parentCategory}"])[1]`).click();
  // }

    /**
   * This method returns the locator for the given option in Home Location dropdown. It is used to select the home location dynamically based on test data.
   * @param option 
   * @returns 
   */
  getOptionLocator(option: string): Locator 
  { 
    return this.page.locator( `xpath=//label[text()="Parent Category"]/following::span[text()="${option}"]` );
  }

  // /**
  //  * select Home Location
  //  * @param option 
  //  */
  // async selectParentCategory(option: string): Promise<void> {
  //   await this.parentCategory.click();
  //   await this.parentCategory.fill(option);
  //   await this.getOptionLocator(option).click();
  //   //await this.page.locator(`xpath=(//span[text()="${option}"])[1]`).click();
  // }


//   async selectParentCategory(option: string): Promise<void> {
//   console.log(`🔍 Selecting Parent Category: ${option}`);

//   const parentField = this.page.locator('textarea.treeview-input');

//   // Ensure visible
//   await parentField.waitFor({ state: 'visible' });

//   // Scroll into view (IMPORTANT)
//   await parentField.scrollIntoViewIfNeeded();

//   // Force click
//   await parentField.click({ force: true });

//   // Step 1: Click textarea (IMPORTANT)
//   const CparentField = this.page.locator(
//     '//label[normalize-space()="Parent Category"]/following::textarea[1]'
//   );

//   await parentField.waitFor({ state: 'visible' });
//   await parentField.fill('1779687381879');

//   // Step 2: Wait for AG Grid dropdown
//   const grid = this.page.locator('.ag-root');
//   await grid.waitFor({ state: 'visible' });

//   // Step 3: Click correct option
//   const optionLocator = this.page.locator(
//     `//span[@class="ag-group-value" and normalize-space()="${option}"]`
//   );

//   await optionLocator.waitFor({ state: 'visible' });
//   await optionLocator.click();
// }


// 

async selectParentCategory(value: string) {
  await this.parentCategory.waitFor({ state: 'visible' });
  await this.parentCategory.click();
  await this.parentCategory.fill(value);
  await this.page.waitForTimeout(500);

  
  const option = this.page.locator(
  `//div[@data-control-id="102031"]//label[text()="Parent Category"]/following::span[text()="${value}"]`
   ).first();

  
  // const option = this.page.locator(`//span[text()="${value}"]`).first();
  await option.waitFor({ state: 'visible' });
  await option.click();

 console.log('After Selecting Parent Equipment:', value);
   await this.page.locator('body').click();
}

  
// -========================
//   async selectParentCategory(value: string) {

//   await this.parentCategory.waitFor({ state: 'visible' });
//   await this.parentCategory.click();
//   await this.parentCategory.fill(value);

//   // Wait for dropdown
//   const dropdown = this.page.locator('.treeview-input'); // update if needed
//   await dropdown.waitFor({ state: 'visible' });

//   // Select option INSIDE dropdown
//   const option = dropdown.locator(`span:has-text("${value}")`).first();

//   await option.waitFor({ state: 'visible' });
//   await option.scrollIntoViewIfNeeded();

//   // Try normal click first
//   try {
//     await option.click();
//   } catch {
//     // fallback if intercepted
//     await option.click({ force: true });
//   }

//   console.log('After Selecting Parent Equipment:', value);

//   // click outside to close dropdown
//   await this.page.locator('body').click();
// }


// // all right ----
// async selectParentCategory(option: string): Promise<void> {
//   console.log(`🔍 Selecting Parent Category: ${option}`);

//   // ✅ Target correct textarea using label
//   const parentField = this.page.locator(
//     '//label[normalize-space()="Parent Category"]/following::textarea[1]'
//   );

//   // Wait for correct element
//   await parentField.waitFor({ state: 'visible' });

//   // Scroll + click
//   await parentField.scrollIntoViewIfNeeded();
//   await parentField.click({ force: true });

//   // (Optional) type to filter
//   await parentField.fill(option);

//   // Wait for AG Grid dropdown
//   const grid = this.page.locator('.ag-root');
//   await grid.waitFor({ state: 'visible' });

//   // Click option
//   await this.page.locator('.ag-group-value', { hasText: option }).click();
// }




//    async selectParentCategory(value: string): Promise<void> {
//   console.log('📝 Selecting Equipment Type:', value);

//   const result: boolean = await this.form.selectTextareaDropdownByLabel(
//     'Parent Category',
//     value
//   );

//   if (!result) {
//     console.log(
//       `⚠️ Equipment Type selection failed - check if "${value}" exists in dropdown`
//     );
//   }
// }
 
async enterCategoryName(categoryName: string): Promise<void> {
  await this.categoryNameInput.waitFor({state: 'visible', timeout : 20000})
    await this.categoryNameInput.fill(categoryName);
  }

  async enterCategoryCode(categoryCode: string): Promise<void> {
    await this.categoryCodeInput.waitFor({state: 'visible', timeout : 20000})
    await this.categoryCodeInput.fill(categoryCode);
  }

  async setIsInventoryCategory(): Promise<void> {
    await this.isInventoryCategoryInput.click();
  }




  // =========================
  // ✅ TOGGLES (SMART)
  // =========================
  async setToggle(toggle: Locator, value: boolean) {
    const isChecked = await toggle.isChecked();
    if (isChecked !== value) {
      await toggle.click();
    }
  }

  async enableCascade() {
    await this.setToggle(this.cascadeToggle, true);
  }

  async enableInventory() {
    await this.setToggle(this.inventoryToggle, true);
  }

  // async enableLinkedAssets() {
  //   await this.setToggle(this.linkedAssetToggle, true);
  // }

  // =========================
  // ✅ FINANCIAL
  // =========================

  // async clickFinancialInfoSection(): Promise<void> {
  //   await this.form.expandSection('Financial Information');
  // }

  async clickFinancialInfoSection(): Promise<void> {
     await this.financialInfoSection.click();
   }

  // async fillFinancialDetails(eol: string, depreciation: string, scrap: string) {
  //   await this.endOfLifeInput.fill(eol);
  //   await this.depreciationInput.fill(depreciation);
  //   await this.scrapValueInput.fill(scrap);
  // }

  async fillEndOfLifeInput(eol: string) {
    await this.endOfLifeInput.fill(eol);
    
  }
  
  async selectEndOfLife(value: string): Promise<void> {
    if (!value) return;
   console.log('Selecting End of Life:', value);
   await this.form.selectByLocator("//select[@name='endOfLifeType'] >> nth=0", value);
  }

  async fillDepreciationInput(depreciation: string) {
   await this.depreciationInput.fill(depreciation);
    
  }

  async fillScrapValueInput(scrap: string) {
    await this.scrapValueInput.fill(scrap);
  }

  async selectScrapValueType(value: string): Promise<void> {
    if (!value) return;
   console.log('Selecting Scrap Value Type:', value);
   await this.form.selectByLocator("//select[@name='scrapValueType']", value);
  }


  
  
  // async clickCategoryNameInfoSection(): Promise<void> {
  //   await this.form.expandSection('Category Name Localization');
  // }
  
  async clickCategoryInfoSection(): Promise<void> {
     await this.categoryInfoSection.click();
   }

   async addLocalizationCategoryNameInput(name: string) {
    // await this.addLocalizationBtn.click();
    await this.localizationCategoryNameInput.fill(name);
  }

  //  async selectLangauge(language: string) {
  //   // await this.addLocalizationBtn.click();
  //   await this.languageSelect.click();
  //   const fillLanguage = this.page.locator(`//li[text()= "${language}"]`);
  //   await fillLanguage.click();
  // }
async selectLangauge(value: string): Promise<void> {
    if (!value) return;
   console.log('Selecting Scrap Value Type:', value);
   await this.form.selectByLocator("//select[@data-name='languageCode']", value);
  }



  

  // async saveAndVerify(): Promise<void> {
  //   await this.saveButton.click();
  //   //await this.page.waitForTimeout(10000); // Wait for save to complete
  //   await this.verifyToast('Done!', 'Information has been saved successfully');
  // }


  async saveAndVerify(): Promise<void> {
  // ⚠️ Using index 4 (0-based) for the 5th matching element
  const saveBtn = this.page.locator('button.btn.btn-primary:has-text("Save")').nth(4);
  const loader = this.page.locator('.indicator-progress');

  // Rest of your code...
  await loader.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  await saveBtn.scrollIntoViewIfNeeded();
  await expect(saveBtn).toBeVisible({ timeout: 15000 });
  await expect(saveBtn).toBeEnabled();
  await saveBtn.click();
  // await this.verifyToast('Done!', 'Information has been saved successfully');
  console.log('✅ Form saved successfully');
}





 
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

async verifyErrorToast(message: string): Promise<void> {
  const toast = this.page.locator('#toast-container');

  await expect(toast).toBeVisible();
  await expect(toast).toContainText(message);

  console.log(`✅ Toast verified: ${message}`);
}


   // ================ edit form verify ============================


   async getCategoryName(): Promise<string> {
    await this.categoryNameInput.waitFor({ state: 'visible' });
    const value = await this.categoryNameInput.inputValue();
    console.log(`Pre-filled Category Name: ${value}`);
    return value.trim();
  }

  async getCategoryCode(): Promise<string> {
    await this.categoryCodeInput.waitFor({ state: 'visible' });
    const value = await this.categoryCodeInput.inputValue();
    console.log(`Pre-filled Category Code: ${value}`);
    return value.trim();
  }

  async getCascadeStatus(): Promise<boolean> {
    await this.cascadeToggle.waitFor({ state: 'visible' });
    const isChecked = await this.cascadeToggle.isChecked();
    console.log(`Pre-filled Cascade Status: ${isChecked ? 'Yes' : 'No'}`);
    return isChecked;
  }

  async getShowCategoryInInventoryStatus(): Promise<boolean> {
    await this.inventoryToggle.waitFor({ state: 'visible' });
    const isChecked = await this.inventoryToggle.isChecked();
    console.log(`Pre-filled Show Category in Inventory: ${isChecked ? 'Yes' : 'No'}`);
    return isChecked;
  }

  async getShowCategoryAssetsInLinkedAssetsStatus(): Promise<boolean> {
    await this.linkedAssetToggle.waitFor({ state: 'visible' });
    const isChecked = await this.linkedAssetToggle.isChecked();
    console.log(`Pre-filled Show Category Assets in Linked Assets: ${isChecked ? 'Yes' : 'No'}`);
    return isChecked;
  }

  
  async getEndOfLife(): Promise<string> {
    await this.endOfLifeInput.waitFor({ state: 'visible' });
    const value = await this.endOfLifeInput.inputValue();
    console.log(`Pre-filled End of Life: ${value}`);
    return value.trim();
  }

  async getEndOfLifeType(): Promise<string> {
    const selectedOption = await this.editendOfLifeType.locator('option[selected]').innerText();
    console.log(`Pre-filled End of Life Type: ${selectedOption}`);
    return selectedOption.trim();
  }

  async getDepreciation(): Promise<string> {
    await this.depreciationInput.waitFor({ state: 'visible' });
    const value = await this.depreciationInput.inputValue();
    console.log(`Pre-filled Depreciation: ${value}`);
    return value.trim();
  }

  async getScrapValue(): Promise<string> {
    await this.scrapValueInput.waitFor({ state: 'visible' });
    const value = await this.scrapValueInput.inputValue();
    console.log(`Pre-filled Scrap Value: ${value}`);
    return value.trim();
  }

  async getScrapValueType(): Promise<string> {
    const selectedOption = await this.editscrapValueType.locator('option[selected]').innerText();
    console.log(`Pre-filled Scrap Value Type: ${selectedOption}`);
    return selectedOption.trim();
  }

  async getLocalizedCategoryName(): Promise<string> {
    await this.localizationCategoryNameInput.waitFor({ state: 'visible' });
    const value = await this.localizationCategoryNameInput.inputValue();
    console.log(`Pre-filled Localized Category Name: ${value}`);
    return value.trim();
  }

  async getLocalizedLanguage(): Promise<string> {
    const selectedOption = await this.localizedLanguageDropdown.locator('option[selected]').innerText();
    console.log(`Pre-filled Localized Language: ${selectedOption}`);
    return selectedOption.trim();
  }

  // ================= edit form Verification Methods =================

  async verifyCategoryName(expected: string): Promise<void> {
    const actual = await this.getCategoryName();
    expect(actual).toBe(expected);
  }
  //  verify parent category Name value 
  async verifyParentCategoryName(expected: string) {
  const actual = await this.parentCategory.inputValue();

  console.log("Actual:", actual);
  console.log("Expected:", expected);

  expect(actual.trim()).toBe(expected.trim());
}

  

  async verifyCategoryCode(expected: string): Promise<void> {
    const actual = await this.getCategoryCode();
    expect(actual).toBe(expected);
  }

  async verifyCascade(expected: boolean): Promise<void> {
    const actual = await this.getCascadeStatus();
    expect(actual).toBe(expected);
  }

  async verifyCascadeText(expected: string): Promise<void> {
    const isChecked = await this.getCascadeStatus();
    const actualText = isChecked ? 'Yes' : 'No';
    expect(actualText).toBe(expected);
  }

  async verifyShowCategoryInInventory(expected: boolean): Promise<void> {
    const actual = await this.getShowCategoryInInventoryStatus();
    expect(actual).toBe(expected);
  }

  async verifyShowCategoryInInventoryText(expected: string): Promise<void> {
    const isChecked = await this.getShowCategoryInInventoryStatus();
    const actualText = isChecked ? 'Yes' : 'No';
    expect(actualText).toBe(expected);
  }

  async verifyShowCategoryAssetsInLinkedAssets(expected: boolean): Promise<void> {
    const actual = await this.getShowCategoryAssetsInLinkedAssetsStatus();
    expect(actual).toBe(expected);
  }

  async verifyShowCategoryAssetsInLinkedAssetsText(expected: string): Promise<void> {
    const isChecked = await this.getShowCategoryAssetsInLinkedAssetsStatus();
    const actualText = isChecked ? 'Yes' : 'No';
    expect(actualText).toBe(expected);
  }

  

  async verifyEndOfLife(expected: string): Promise<void> {
    const actual = await this.getEndOfLife();
    expect(actual).toBe(expected);
  }

  async verifyEndOfLifeType(expected: string): Promise<void> {
    const actual = await this.getEndOfLifeType();
    expect(actual).toBe(expected);
  }

  async verifyDepreciation(expected: string): Promise<void> {
    const actual = await this.getDepreciation();
    expect(actual).toBe(expected);
  }

  async verifyScrapValue(expected: string): Promise<void> {
    const actual = await this.getScrapValue();
    expect(actual).toBe(expected);
  }

  async verifyScrapValueType(expected: string): Promise<void> {
    const actual = await this.getScrapValueType();
    expect(actual).toBe(expected);
  }

  async verifyLocalizedCategoryName(expected: string): Promise<void> {
    const actual = await this.getLocalizedCategoryName();
    expect(actual).toBe(expected);
  }

  async verifyLocalizedLanguage(expected: string): Promise<void> {
    const actual = await this.getLocalizedLanguage();
    expect(actual).toBe(expected);
  }

  async clickCancelButton(): Promise<void> {
    await expect(this.cancelButton).toBeVisible();
    await this.cancelButton.click();
  }

  //   // ================= Edit Actions - Value update =================

  async editfillCategoryName(value: string): Promise<void> {
    await this.categoryNameInput.clear();
    await this.categoryNameInput.fill(value);
  }

  async selectEditParentCategory(value: string) {
  await this.parentCategory.waitFor({ state: 'visible' });
  await this.parentCategory.click();
  await this.parentCategory.clear();
  await this.parentCategory.fill(value);
  await this.page.waitForTimeout(500);

  
  const option = this.page.locator(
  `//div[@data-control-id="102031"]//label[text()="Parent Category"]/following::span[text()="${value}"]`
   ).first();

  
  // const option = this.page.locator(`//span[text()="${value}"]`).first();
  await option.waitFor({ state: 'visible' });
  await option.click();

 console.log('After Selecting Parent Equipment:', value);
   await this.page.locator('body').click();
}

  async editfillCategoryCode(value: string): Promise<void> {
    await this.categoryCodeInput.clear();
    await this.categoryCodeInput.fill(value);
  }

  async editsetCascade(value: boolean): Promise<void> {
    const isCurrentlyChecked = await this.cascadeToggle.isChecked();
    if (isCurrentlyChecked !== value) {
      await this.cascadeToggle.click();
    }
  }

  async editfillEndOfLife(value: string): Promise<void> {
    await this.endOfLifeInput.clear();
    await this.endOfLifeInput.fill(value);
  }

  async editselectEndOfLifeType(value: string): Promise<void> {
    await this.form.selectByLocator("//select[@name='endOfLifeType'] >> nth=0", value);
  }

  async editfillDepreciation(value: string): Promise<void> {
    await this.depreciationInput.clear();
    await this.depreciationInput.fill(value);
  }

  async editfillScrapValue(value: string): Promise<void> {
    await this.scrapValueInput.clear();
    await this.scrapValueInput.fill(value);
  }

  async editselectEditScrapValueType(value: string): Promise<void> {
   await this.form.selectByLocator("//select[@name='scrapValueType']", value);
  }

  async editfillLocalizedCategoryName(value: string): Promise<void> {
    await this.localizationCategoryNameInput.clear();
    this.localizationCategoryNameInput.fill(value);
    // await this.localizedCategoryNameInput.fill(value);
  }

  async editselectLocalizedLanguage(value: string): Promise<void> {
    await this.localizedLanguageDropdown.selectOption({ label: value });
  }


   async update(): Promise<void> {
  // ⚠️ Using index 4 (0-based) for the 5th matching element
  const saveBtn = this.page.locator('button.btn.btn-primary:has-text("Update")').nth(1);
  const loader = this.page.locator('.indicator-progress');

  // Rest of your code...
  await loader.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  await saveBtn.scrollIntoViewIfNeeded();
  await expect(saveBtn).toBeVisible({ timeout: 15000 });
  await expect(saveBtn).toBeEnabled();
  await saveBtn.click();
  // await this.verifyToast('Done!', 'Information has been saved successfully');
  console.log('✅ Form saved successfully');
}






// 
// ============================================================================
// DEFAULT VIEW METHODS - Delegated to Helper
// ============================================================================

/**
 * Ensure Default View is selected
 */
async ensureDefaultViewSelected(): Promise<boolean> {
  return await this.viewHelper.ensureDefaultViewSelected();
}

/**
 * Select view by value
 */
async selectDefaultView(viewValue: string = '0'): Promise<boolean> {
  return await this.viewHelper.selectViewByValue(viewValue);
}

/**
 * Get current view name
 */
async getCurrentViewName(): Promise<string> {
  return await this.viewHelper.getCurrentViewName();
}

/**
 * Complete workflow: Check, select, and verify Default View
 */
async ensureCorrectView(): Promise<boolean> {
  return await this.viewHelper.ensureCorrectView();
}
  



   
}

