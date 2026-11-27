import { Page, Locator, expect } from '@playwright/test';

export class LostFoundListPage {
  readonly page: Page;

  // ===== Filters =====
  readonly assetFilterInput: Locator;
  readonly assetFilterColumn: Locator;

  readonly lastLocationFilterInput: Locator;
  readonly remarksFilterInput: Locator;

  // ===== Grid Base =====
  readonly firstRow: Locator;

  // ===== Columns (First Row) =====
  readonly policeReportwasfilledFirstRow: Locator;
  readonly assetFirstRow: Locator;
  readonly lastKnownLocationFirstRow: Locator;
  readonly remarksFirstRow: Locator;
  readonly assetStatusFirstRow: Locator;
  readonly attachFileFirstRow: Locator;
  readonly additionalCCFirstRow: Locator;
  readonly createdByFirstRow: Locator;
  readonly createdDateFirstRow: Locator;
  readonly modifiedByFirstRow: Locator;
  readonly modifiedDateFirstRow: Locator;

  // ====button===============
  readonly ellipsisButton: Locator;
  readonly foundButton: Locator;
  readonly viewButton: Locator;
  readonly editButton: Locator;

  // view form locator
  // ===== Modal Locators =====
  readonly modalTitle: Locator;
  readonly assetValue: Locator;
  readonly remarksValue: Locator;
  readonly assetStatusValue: Locator;
  readonly additionalCCValue: Locator;
  readonly createdByValue: Locator;
  readonly modifiedByValue: Locator;
  readonly createdDateValue: Locator;
  readonly modifiedDateValue: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // ===== Filters =====
    this.assetFilterInput = page.locator('//input[@aria-label="Asset Filter Input"]');
    this.assetFilterColumn = page.locator('(//span[text()="Asset"]/following::div[@col-id])[1]');

    this.lastLocationFilterInput = page.locator('//input[@aria-label="Last Known Location Filter Input"]');
    this.remarksFilterInput = page.locator('//input[@aria-label="Remarks/Comments Filter Input"]');

    // ===== Grid =====
    this.firstRow = page.locator('//div[@role="row" and @row-index="0"]');

    // ===== Columns =====
    // this.assetFirstRow = this.firstRow.locator('.//div[@col-id="107102"]');
    this.policeReportwasfilledFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="107100"]')
    this.assetFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="107102"]');
    this.lastKnownLocationFirstRow = this.page.locator('//div[@role ="row" and @row-index = "0"]//div[@col-id="107098"]');
    this.remarksFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="107099"]');
    this.assetStatusFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="185432"]');
    this.attachFileFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="107101"]');
    this.additionalCCFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="185356"]');
    this.createdByFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="107103"]');
    this.createdDateFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="107105"]');
    this.modifiedByFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="107104"]');
    this.modifiedDateFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="107106"]');

    // Button
    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.foundButton = page.locator('xpath = //a[@aria-label="Found"][1]');
    this.viewButton = page.locator('xpath = //a[@aria-label="View"][1]');
    this.editButton = page.locator('xpath = //a[@aria-label="Edit"][1]')
    // view form Modal Title
    this.modalTitle = page.locator(`xpath=//h1[text()="Lost Found Equipment"]`);
    // this.assetValue = page.locator('//label[normalize-space()="Asset"]/following-sibling::div[2]');
    this.assetValue = this.page.locator('//label[normalize-space()="Asset"]/following-sibling::label');
    this.remarksValue = page.locator('//label[text()="Remarks/Comments"]/following-sibling::label');
    this.assetStatusValue = page.locator('//label[normalize-space()="Asset Status"]/following-sibling::label');

    this.additionalCCValue = page.locator('//label[normalize-space()="Additional CC"]/following-sibling::label');
    // this.createdByValue = page.locator('//label[text()="Created By"]/following-sibling::div');
    this.createdByValue = page.locator('//label[normalize-space()="Created By"]/following-sibling::label');
    // this.modifiedByValue = page.locator('//label[text()="Modified By"]/following-sibling::label');
    this.modifiedByValue = page.locator('//label[normalize-space()="Modified By"]/following-sibling::label');
    this.createdDateValue = page.locator('//label[normalize-space()="Created Date"]/following-sibling::label');
    this.modifiedDateValue = page.locator('//label[normalize-space()="Modified Date"]/following-sibling::label');

    this.cancelButton = page.getByRole('button', { name: 'Cancel/Clear' })
    
  }

  // ===== Navigation =====
  async gotoLostFoundList(): Promise<void> {
    await this.page.goto('https://app-uat.assetinfinity.io/LostFoundEquipment', {
      waitUntil: 'domcontentloaded'
    });

    await this.page.locator('//h3[text()="Lost Found Equipment"]').waitFor({
      state: 'visible',
      timeout: 10000
    });
  }

  async getPoliceReportwasfilledFirstRow(): Promise<string> {
    // return (await this.remarksFirstRow.innerText());
    const police = await this.policeReportwasfilledFirstRow.innerText();
    console.log(`Status Filter in Grid: ${police}`); // Debug log  
    return police;
  }

  async verifyPoliceReportwasfilledFirstRow(expected: string): Promise<void> {
    const actual = await this.getPoliceReportwasfilledFirstRow();
    expect(actual).toContain(expected);
  }



  // ===== Filter Actions =====
  async enterAsset(asset: string): Promise<void> {
    this.page.waitForTimeout(2000);
    await this.assetFilterInput.fill(asset);
    this.page.waitForTimeout(2000);
  }

  async getAsset(): Promise<string> {
    const equipmentText = await this.assetFirstRow.innerText();
    console.log(`Link Equipment (raw): ${equipmentText}`);

    // ✅ Extract text inside ()
    const match = equipmentText.match(/\((.*?)\)/);

    // let extractedValue = match ? match[1] : '';
    const extractedValue = match ? match[1].trim() : '';

    

    // // ✅ Remove "AUTO" if present
    // extractedValue = extractedValue.replace('AUTO', '').trim();

    console.log(`Extracted Asset ID: ${extractedValue}`);
    return extractedValue;
  }

  async verifyAsset(expectedAsset: string): Promise<void> {
    
    const actualEquipment = await this.getAsset();

    expect(actualEquipment).toBe(expectedAsset);
  }

//   async verifyAsset(expectedAsset: string): Promise<void> {
//   const actualEquipment = await this.getAsset();

//   const cleanActual = actualEquipment.replace('AUTO', '');
//   const cleanExpected = expectedAsset.replace('AUTO', '');

//   expect(cleanActual).toBe(cleanExpected);
// }

  async getLastknowLocation(): Promise<string> {
    // return (await this.remarksFirstRow.innerText());
    const lastKnownLocation = await this.lastKnownLocationFirstRow.innerText();
    console.log(`last Known Location in Grid: ${lastKnownLocation}`); // Debug log  
    return lastKnownLocation;
  }

  async verifyLastKnowLocation(expected: string): Promise<void> {
    const actual = await this.getLastknowLocation();
    expect(actual).toContain(expected);
  }



  // async enterRemarks(remarks: string): Promise<void> {
  //   await this.remarksFilterInput.fill(remarks);
  //  this.page.waitForTimeout(3000);
  // }

  async getRemarks(): Promise<string> {
    // return (await this.remarksFirstRow.innerText());
    const remarks = await this.remarksFirstRow.innerText();
    console.log(`Remarks in Grid of lost and found: ${remarks}`); // Debug log  
    return remarks;
  }

  async verifyRemarks(expected: string): Promise<void> {
    const actual = await this.getRemarks();
    expect(actual).toContain(expected);
  }

  async getStatus(): Promise<string> {
    const assetStatus = await this.assetStatusFirstRow.innerText();
    console.log(`Status Filter in Grid of lost and found : ${assetStatus}`); // Debug log  
    return assetStatus;
  }

  async verifyStatus(expected: string): Promise<void> {
    const actual = await this.getStatus();
    expect(actual).toBe(expected);
  }


  async getAttachFile(): Promise<string> {
    const attachFile = await this.attachFileFirstRow.innerText();
    console.log(`attachFile in Grid of lost and found: ${attachFile}`); // Debug log  
    return attachFile;
  }

  async verifyAttachFile(expected: string): Promise<void> {
    const actual = await this.getAttachFile();
    expect(actual).toBe(expected);
  }


  // // ===== Date Validation =====
  // async validateCreatedDate(): Promise<void> {
  //   const raw = (await this.createdDateFirstRow.textContent())?.trim() || '';
  //   const uiDate = raw.split(' ')[0];

  //   const today = new Date();
  //   const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
  //     today.getMonth() + 1
  //   ).padStart(2, '0')}/${today.getFullYear()}`;

  //   expect(uiDate).toBe(currentDate);
  // }

  // ===== Horizontal Scroll (AG Grid Fix) =====

  async scrollToStatus(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.assetStatusFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.assetStatusFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.additionalCCFirstRow.isVisible()) {
      await this.additionalCCFirstRow.click();
    } else {
      throw new Error('Status filter not found after scrolling with ArrowRight');
    }
  }
  // async scrollToColumn(targetColumn: Locator): Promise<void> {
  //   let attempts = 0;
  //   const maxAttempts = 20;

  //   while (!(await targetColumn.isVisible()) && attempts < maxAttempts) {
  //     await this.page.keyboard.press('ArrowRight');
  //     await this.page.waitForTimeout(300);
  //     attempts++;
  //   }

  //   if (!(await targetColumn.isVisible())) {
  //     throw new Error('Column not found after scrolling');
  //   }
  // }

  async getAddtionalCC(): Promise<string> {
    const assetAddtionalCC = await this.additionalCCFirstRow.innerText();
    console.log(`Addtional CC in Grid of lost and found: ${assetAddtionalCC}`); // Debug log  
    return assetAddtionalCC;
  }

  async verifyAddtionalCC(expected: string): Promise<void> {
    const actual = await this.getAddtionalCC();
    expect(actual).toBe(expected);
  }

  async getCreatedBy(): Promise<string> {
    const createdBy = await this.createdByFirstRow.innerText();
    console.log(`Addtional CC in Grid of lost and found: ${createdBy}`); // Debug log  
    return createdBy;
  }

  async verifyCreatedBy(expected: string): Promise<void> {
    const actual = await this.getCreatedBy();
    expect(actual).toBe(expected);
  }





  async validateCreatedDate(): Promise<void> {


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


  async getModifiedBy(): Promise<string> {
    const modifiedBy = await this.modifiedByFirstRow.innerText();
    console.log(`Moidified By in Grid: ${modifiedBy}`); // Debug log  
    return modifiedBy;
  }

  async verifyModifiedBy(expected: string): Promise<void> {
    const actual = await this.getModifiedBy();
    expect(actual).toBe(expected);
  }
   
  async getModifiedDate(): Promise<string> {
    const modifiedDate = await this.modifiedDateFirstRow.innerText();
    console.log(`Moidified Date in Grid of lost and found: ${modifiedDate}`); // Debug log  
    return modifiedDate;
  }

  async verifyModifiedDate(expected: string): Promise<void> {
    const actual = await this.getModifiedDate();
    expect(actual).toBe(expected);
  }

  async validateUpdateModifiedDate(): Promise<void> {
    // ✅ Now get Created Date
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


  async clickEllipsisButton(): Promise<void> {
    expect(this.ellipsisButton).toBeVisible();
    await this.ellipsisButton.click();
  }
  async clickFoundButton(): Promise<void> {
    expect(this.foundButton).toBeVisible();
    await this.foundButton.click();
  }

  async clickViewFormButton(): Promise<void> {
    expect(this.viewButton).toBeVisible();
    await this.viewButton.click();
  }

  async clickEditFromButton() : Promise<void> {
     expect(this.editButton).toBeVisible();
    await this.editButton.click();
  }

  /**
 * Verify modal is visible
 */
  async verifyModalVisible() {
    await expect(this.modalTitle).toBeVisible({ timeout: 20000 });
  }

  // view form
  async getViewAsset(): Promise<string> {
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

  async verifyViewAsset(expectedAsset: string): Promise<void> {
    const actual = await this.getViewAsset();
    expect(actual).toBe(expectedAsset);
  }

  async getViewAssetStatus(): Promise<string> {
    const assetStatus = await this.assetStatusValue.innerText();
    console.log(`Status Filter in View Form of lost and found: ${assetStatus}`); // Debug log  
    return assetStatus;
  }

  async verifyViewAssetStatus(expected: string): Promise<void> {
    const actual = await this.getViewAssetStatus();
    expect(actual).toBe(expected);
  }

  async getViewFormAdditionalCC(): Promise<string> {
    const viewadditionalCC = await this.additionalCCValue.innerText();
    console.log(`Status Filter in View Form of lost and found: ${viewadditionalCC}`); // Debug log  
    return viewadditionalCC;
  }

  async verifyViewFormAddtionalCC(expected: string): Promise<void> {
    const actual = await this.getViewFormAdditionalCC();
    expect(actual).toBe(expected);

  }

  async getViewFormCreatedBy(): Promise<string> {
    const viewCreatedBy = await this.createdByValue.innerText();
    console.log(`Status Filter in View Form of lost and found: ${viewCreatedBy}`); // Debug log  
    return viewCreatedBy;
  }

  async verifyViewFormCreatedBy(expected: string): Promise<void> {
    const actual = await this.getViewFormCreatedBy();
    expect(actual).toBe(expected);

  }

  async getViewFormModifiedBy(): Promise<string> {
    const viewModifiedBy = await this.modifiedByValue.innerText();
    console.log(`Status Filter in View Form of lost and found: ${viewModifiedBy}`); // Debug log  
    return viewModifiedBy;
  }

  async verifyViewFormModifiedBy(expected: string): Promise<void> {
    const actual = await this.getViewFormModifiedBy();
    expect(actual).toBe(expected);

  }

  async validateViewCreatedDate(): Promise<void> {


    // ✅ Now get Created Date
    const raw = (await this.createdDateValue.textContent())?.trim() || '';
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


   async validateViewModifiedDate(): Promise<void> {
    // ✅ Now get Created Date
    const raw = (await this.modifiedDateValue.textContent())?.trim() || '';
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

   async clickCancelButton() {
    await this.cancelButton.click();
  }

  // - Click On edit Button - Edit Modal 
  async clickEditFormButton() {
     await this.editButton.click();
  }


 
  

  






}