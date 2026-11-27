import { Page, Locator, expect } from '@playwright/test';
import { getLabels } from 'utils/labelHelper';
import { FormHelper } from 'utils/FormHelper';

/**
 * LostFoundPage
 * -------------------------
 * Handles all fields and actions present in the
 * "Lost Found Equipment" modal.
 */
export class LostFoundEquipmentPage {
  private page: Page;

  
  readonly pageHeading : Locator;
  // Modal Title
  private modalTitle: Locator;

  // Asset dropdown
  private assetDropdown: Locator;
  readonly searchBox: Locator;
  readonly assetValue:Locator;

  // Remarks / Comments textbox
  private remarksInput: Locator;

  // Asset Status radio buttons
  private missingRadio: Locator;
  private stolenRadio: Locator;

  // Additional CC dropdown
  private additionalCC: Locator;

  // Buttons
  private saveButton: Locator;
  private cancelButton: Locator;

  // Found Asset 

  private foundYesButton: Locator;
  readonly form: FormHelper;
  readonly createButton: Locator;


  // ===== Grid =====
  private firstRow: Locator;
  readonly assetFilterInput: Locator;
  readonly assetFirstRow: Locator;
  readonly lastKnowLocationFirstRow: Locator;
  readonly remarksComments: Locator;
  readonly assetStatus: Locator;
  readonly attachFile: Locator;
  readonly additionalCCColumn: Locator;
  readonly createdBy: Locator;
  readonly createdDate: Locator;
  readonly modifiedBy: Locator;
  readonly modifiedDate: Locator;


  constructor(page: Page) {
    this.page = page;
    this.form = new FormHelper(page);

    const labels = getLabels('LostFoundEquipment');
    this.pageHeading = page.locator(`xpath = //h3[text() = "Lost Found Equipment"]`)


    // Modal Title
    this.modalTitle = page.locator(`xpath=//h1[text()="${labels.modalTitle || 'Lost Found Equipment'}"]`);

    // Asset Dropdown
    // this.assetValue = page.locator('//select[@name="assetId"]')
    // Form fields
    this.assetValue = page.locator('label:has-text("Asset")').locator('xpath=following-sibling::div');
    this.remarksInput = page.locator('label:has-text("Remarks/Comments")').locator('xpath=following-sibling::input');
    this.assetDropdown = page.locator(`xpath=//label[text()="Asset"]/following::span[1]`);
    this.searchBox = page.locator(`xpath=//input[@role="searchbox"]`);

    // Remarks Input
    this.remarksInput = page.locator(`xpath=//label[text()="Remarks/Comments"]/following::input[1]`);

    // Radio Buttons
    // this.missingRadio = page.locator(`xpath=//label[text()="Missing"]/preceding-sibling::input[@type="radio"][1]`)
    // this.missingRadio = page.locator(`//div[@class="list-control"]//label[normalize-space()="Missing"]/preceding-sibling::input`)
    this.stolenRadio = page.locator(`xpath=//label[text()="Stolen"]/preceding-sibling::input[@type="radio"]`);
    this.missingRadio = page.getByRole('radio', { name: 'Missing' });

    // Additional CC
    this.additionalCC = page.locator(`xpath=//label[text()="Additional CC"]/following::textarea[1]`);
    //  this.additionalCC = page.locator(`xpath=//label[text()="Additional CC"]/following::span[1]`);
    // Buttons
    this.saveButton = page.getByRole('button', { name: ' Save' });
    this.cancelButton = page.locator(`xpath=//button[@id="GS-cancelBtn"]`);


    // Found 
    this.foundYesButton = page.getByRole('button', { name: 'Yes' });

    // create
    this.createButton = page.locator('//button[text() = "Create"]');

    // ===== Grid =====
    // Asset Filter
    this.assetFilterInput = page.locator('//input[@aria-label="Asset Filter Input"]');

    this.firstRow = page.locator('//div[@role="row" and @row-index="0"]');
   
    this.assetFirstRow = this.firstRow.locator('.//div[@col-id="107102"]');
    this.lastKnowLocationFirstRow = this.firstRow.locator('.//div[@col-id="107098"]');
    this.remarksComments = this.firstRow.locator('.//div[@col-id="107099"]');
    this.assetStatus = this.firstRow.locator('.//div[@col-id="185432"]');
    this.attachFile = this.firstRow.locator('.//div[@col-id="107101"]');
    this.additionalCCColumn = this.firstRow.locator('.//div[@col-id="185356"]');
    this.createdBy = this.firstRow.locator('.//div[@col-id="107103"]');
    this.createdDate = this.firstRow.locator('.//div[@col-id="107105"]');
    this.modifiedBy = this.firstRow.locator('.//div[@col-id="107104"]');
    this.modifiedDate = this.firstRow.locator('.//div[@col-id="107106"]');


  

  }


  async gotoLostFound(): Promise<void> {
    console.log('📧 Navigating to Lost And Found page...');

    await this.page.goto('/LostFoundEquipment', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    // const heading = this.page.locator('//h3[text() = "Lost Found Equipment"]');
    await this.pageHeading.waitFor({ state: 'visible', timeout: 20000 });

    console.log('   ✅Lost Found Equipment page loaded');
  }

  /**
   * Verify modal is visible
   */
  async verifyModalVisible() {
    await expect(this.modalTitle).toBeVisible({ timeout: 20000 });
  }

  /**
   * Select asset from dropdown
   */

  // async selectAsset(assetName: string) {
  //   await this.assetDropdown.click();
  //    const fillLostAssetValue = this.page.locator(`//li[text()= "${assetName}"]`);
  //    await fillLostAssetValue.click();

  // }

  async selectAsset(value: string): Promise<void> {
    if (!value) return;

    console.log('Selecting asset name:', value);

    await this.form.selectByLocator("select[name='assetId']", value);
  }



  //   async selectAsset(equ: string) {
  //   await this.assetDropdown.click();
  //   await this.searchBox.fill(equ);

  //   const option = this.page.locator(
  //     `//li[starts-with(normalize-space(), "${equ}")]`
  //   );

  //   await option.waitFor({ state: 'visible' });
  //   await option.first().click();
  // }


  /**
   * Enter remarks
   */
  async enterRemarks(remarks: string) {
    await this.remarksInput.fill(remarks);
  }

  /**
   * Select asset status
   * 
   * 
   */


  async selectStatus(status: 'Missing' | 'Stolen') {
    if (status === 'Missing') {
      await this.missingRadio.check();
    } else {
      await this.stolenRadio.check();
    }
  }

  /**
   * Select Additional CC
   */
  async selectAdditionalCC(email: string) {
    await this.additionalCC.click();
    const fillAddEmail = this.page.locator(`//li[text() = "${email}"]`);
    await fillAddEmail.click();
    await this.additionalCC.click();


    // await this.page.locator(`xpath=//div[contains(@class,'option') and text()="${email}"]`).click();
  }

  /**
   * Click Save
   */
  async clickSave() {
    await this.saveButton.click();
  }

  /**
   * Click Cancel
   */
  async clickCancel() {
    await this.cancelButton.click();
  }

  /**
   * Click Found Button 
   */
  async clickFoundYesButton() {
    await this.foundYesButton.click();
  }

  // click on create button
  async clickCreateButton() {
    await this.createButton.click();
  }

  // Asset Lost - list edit form 
   // view form
  async getEditAssetValue(): Promise<string> {
    const equipmentText = await this.assetValue.textContent() || '';
    console.log('Asset (raw):', equipmentText);
    const match = equipmentText.match(/\((.*?)\)/);

    let extractedValue = match ? match[1] : '';

    // ✅ Remove "AUTO" if present
    extractedValue = extractedValue.replace('AUTO', '').trim();

    // value = value.replace(/^AUTO/, '').trim();

    console.log('Asset (cleaned):', extractedValue);
    return extractedValue;
  }

  async verifyEditAssetValue(expectedAsset: string): Promise<void> {
    const actual = await this.getEditAssetValue();
    expect(actual).toBe(expectedAsset);
  } 

    async getEditFormRemarks(): Promise<string> {
    await this.page.waitForTimeout(3000)
    const assetStatus = await this.remarksInput.innerText();
    console.log(`remarksInput in Edit Form: ${assetStatus}`); // Debug log  
    return assetStatus;
  }

  async verifyEditFormRemarks(expected: string): Promise<void> {
    const actual = await this.getEditFormRemarks();
    expect(actual).toBe(expected);
  }


  async verifyToast(expectedMessage: string): Promise<void> {
  const toast = this.page.locator('.toast-message').last();

  await expect(toast).toBeVisible();
  await expect(toast).toHaveText(expectedMessage);

  console.log('Toast message:', await toast.textContent());
}




}