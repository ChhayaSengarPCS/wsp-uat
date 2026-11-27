import { Page, Locator, expect } from '@playwright/test';
import { FormHelper } from 'utils/FormHelper';

export class DiscardEquipmentPage {
  readonly page: Page;
    readonly form: FormHelper;

  // ==============================
  // 🔹 Locators
  // ==============================
  readonly ellipsisButton: Locator;
  readonly discardButton: Locator;
  readonly discardOrSellButton : Locator;
  readonly modalTitle : Locator;
  readonly equipmentId: Locator;
  readonly equipmentName: Locator;
  readonly soldValue: Locator;
  readonly remarks: Locator;
  readonly netBookValue: Locator;
  readonly priceDifference: Locator;
  readonly capitalizedPrice: Locator;
  readonly location: Locator;

  readonly reasonDropdown: Locator;
  readonly discardDate: Locator;
  readonly vendorName: Locator;
  readonly uploadFiles: Locator;
  readonly finalRemarks: Locator;

  readonly updateBtn: Locator;
  readonly updatePrintBtn: Locator;
  readonly cancelBtn: Locator;

  // ==============================
  // 🔹 Constructor
  // ==============================
  constructor(page: Page) {
    this.page = page;
      this.form = new FormHelper(page);

    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.discardButton = page.locator('xpath=(//a[@aria-label="Discard"])[1]');
    this.discardOrSellButton = page.locator('xpath=(//a[@aria-label="Discard OR Sell"])[1]');
    // Modal Title
    this.modalTitle = page.locator(`xpath=//h1[text()="Asset Disposal Form"]`);
    this.equipmentId = page.locator('input[name="equipmentId"]');
    this.equipmentName = page.locator('input[name="equipmentName"]');
    this.soldValue = page.locator('input[name="soldValue"]');
    this.remarks = page.locator('input[data-name="remark"]');
    
    // this.remarks = page.locator('label:has-text("Remarks")').locator('xpath=following-sibling::input');

    this.netBookValue = page.locator('input[name="netBookValue"]');
    this.priceDifference = page.locator('input[name="priceDifference"]');
    this.capitalizedPrice = page.locator('input[name="capitalizedPrice"]');

    this.location = page.locator('text=Canada'); // adjust if dynamic

    this.reasonDropdown = page.locator('//label[text() = "Reason"]/following::span[1]');
    this.discardDate = page.locator('//input[@name="soldDate"]');
    this.vendorName = page.locator('//label[text() = "Vendor Name"][1]');
    //  this.vendorDropdown = page.locator('//label[text()="Vendor"]/following::span[1]');

    this.uploadFiles = page.locator('input[type="file"]');
    this.finalRemarks = page.locator('textarea[name="finalRemarks"]');

    this.updateBtn = page.locator('button.btn-primary:has-text("Update")').first();;
    this.updatePrintBtn = page.locator('button:has-text("Update & Print")');
    this.cancelBtn = page.getByRole('button', { name: 'Cancel/Clear' });


  }

  // ==============================
  // 🔹 Actions
  // ==============================

   async clickEllipsisButton(): Promise<void> {
    expect(this.ellipsisButton).toBeVisible();
    await this.ellipsisButton.click();
  }

   async clickDiscardButton(): Promise<void> {
    expect(this.discardButton).toBeVisible();
    await this.discardButton.click();
  }

   async clickDiscardOrSellButton(): Promise<void> {
    expect(this.discardOrSellButton).toBeVisible();
    await this.discardOrSellButton.click();
  }

   async verifyModalVisible() {
    await expect(this.modalTitle).toBeVisible({ timeout: 20000 });
  }


  async enterSoldValue(value: string) {
    await this.soldValue.fill(value);
  }

  // async enterRemarks(text: string) {
  //   await this.remarks.fill(text);
  // }


  async enterRemarks(value: string) {
    console.log('fill the remarks :', value)
    await this.form.fillByNameInputclearAfterfill("input[data-name='remark']", value);
  }

 

  // async selectReason(reason: string) {
  //   await this.reasonDropdown.click();
  //   const fillReason= this.page.locator(`//li[text()= "${reason}"]`);
  //   await fillReason.click()
  // }

   async selectReason(value : string) {
  
    console.log(`🔍 Selecting Reason: "${value}"`);
    await this.form.selectByLocator('//select[@name="statusID"]', value);
  }
 


  async enterDiscardDate() {
  const today = new Date();

  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = today.getFullYear();

  const formattedDate = `${day}/${month}/${year}`; // format: DD/MM/YYYY

  await this.discardDate.fill(formattedDate);
}

 

    async selectVendor(vendor: string) {
    await this.vendorName.click();
     const fillVendorValue = this.page.locator(`//li[text()= "${vendor}"]`);
     await fillVendorValue.click();
   
  }

  async uploadFile(filePath: string) {
    await this.uploadFiles.setInputFiles(filePath);
  }

    
    async enterFinalRemarks(value: string) {
    console.log('📝 Filling remarks:', value);
    await this.form.fillByNameWithoutScrollView('remarks', value);
  }

  async clickUpdateBtn() {
    await this.updateBtn.click();
  }

  async clickUpdateAndPrint() {
    await this.updatePrintBtn.click();
  }

  async clickCancel() {
    await this.cancelBtn.click();
  }

  // ==============================
  // 🔹 Validations
  // ==============================

  async verifyEquipmentDetails() {
    await expect(this.equipmentId).toBeVisible();
    await expect(this.equipmentName).toBeVisible();
  }

  async verifyNetBookValue() {
    const value = await this.netBookValue.inputValue();
    expect(value).not.toBe('');
  }

  async verifyPriceDifference() {
    const value = await this.priceDifference.inputValue();
    expect(value).not.toBe('');
  }

  async verifyFormLoaded() {
    await expect(this.page.locator('text=Asset Disposal Form')).toBeVisible();
  }


  
}