import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from 'utils/dateUtils';

export class PurchaseOrderPage {
  readonly page: Page;

  // Header / Basic Fields
  readonly vendorDropdown: Locator;
  readonly requestNumber: Locator;
  readonly paymentTermsDropdown: Locator;
  readonly purchaseOrderNumberInput: Locator;
  readonly purchaseOrderDateInput: Locator;
  readonly deliveryDateInput: Locator;
  readonly budgetInput: Locator;
  readonly deliveryLocationDropdown: Locator;

  // Uploads
  readonly uploadFilesButton: Locator;
  readonly uploadPRFilesButton: Locator;

  // Line Items
  readonly addLineItemButton: Locator;
  readonly itemTypeDropdown: Locator;
  readonly assetItemDropdown: Locator;
  readonly quantityInput: Locator;
  readonly unitDropdown: Locator;
  readonly rateInput: Locator;

  // Totals
  readonly totalAmount: Locator;
  readonly grandTotal: Locator;

  // Terms
  readonly termsToggle: Locator;
  readonly descriptionTextarea: Locator;

  // Email / Signatory
  readonly emailRecipientsInput: Locator;
  readonly uploadPdfButton: Locator;
  readonly authorizedSignatoryDropdown: Locator;

  // Toggles
  readonly sendEmailToggle: Locator;
  readonly bulkUploadToggle: Locator;
  readonly saveDraftToggle: Locator;

  // Actions
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly deleteButton:Locator;
  // readonly fillReqValue:Locator;
   private uniqueDesc: string = '';

  constructor(page: Page) {
    this.page = page;

    // Basic fields
    this.vendorDropdown = page.locator('//label[text()="Vendor"]/following::span[1]');
    this.requestNumber = page.locator('//label[text()="Request Number"]/following::span[1]');
  //  this.fillReqValue= 
    // this.requestNumber = page.locator(`xpath=//label[normalize-space()="Request Number"]/following-sibling::select[@name="pRNo"]`)
    this.paymentTermsDropdown = page.locator('//label[text()="Payment Terms"]/following::span[1]');
    this.purchaseOrderNumberInput = page.locator('//input[@name="poNumber"]');
    this.purchaseOrderDateInput = page.locator('//input[@name="poDate"]');
    this.deliveryDateInput = page.locator('//label[text()="Delivery Date"]/following::input[1]');
    this.budgetInput = page.locator('//label[text()="Budget"]/following::input[1]');
    this.deliveryLocationDropdown = page.locator('//label[text()="Delivery Location"]/following::input[1]');

    // Upload
    this.uploadFilesButton = page.locator('//button[text()="Attach files"]');
    this.uploadPRFilesButton = page.locator('(//button[text()="Attach files"])[2]');

    // Line items
    this.addLineItemButton = page.locator('//button[contains(text(),"+")]');
    this.itemTypeDropdown = page.locator('//div[normalize-space()="Line Item Type"])[1]');
    this.assetItemDropdown = page.locator('(//div[normalize-space()="Asset/Item Name"])[1]');
    this.quantityInput = page.locator('(//div[normalize-space()="Quantity"])[1]');
    this.unitDropdown = page.locator('(//div[normalize-space()="Quantity"])[1]');
    //  this.description = page.locator('(//div[normalize-space()="Description"])[1]');
    this.rateInput = page.locator('(//div[normalize-space()="Rate"])[1]')
    // this.priceInput = page.locator('(//input[contains(@placeholder,"price")])[1]');

    // Totals
    this.totalAmount = page.locator('//label[text()="Total"]/following::input[1]');
    this.grandTotal = page.locator('//label[text()="Grand Total"]/following::input[1]');

    // Terms
    // this.termsToggle = page.locator('//label[text()="Terms & Conditions"]/following::input[@type="checkbox"]');
    this.termsToggle = page.locator(' //label[text()="Terms & Conditions"]/parent::div//input[@type="checkbox"]');
    this.descriptionTextarea = page.locator(`xpath=//label[text()="Current Location"]/following::textarea[1]`);
  
    // Email & signatory
    this.emailRecipientsInput = page.locator('//label[contains(text(),"Additional Email")]/following::input[1]');
    this.uploadPdfButton = page.locator('//label[text()="Upload PDF"]/following::button');
    this.authorizedSignatoryDropdown = page.locator('//label[text()="Authorized Signatory"]/following::span[1]');

    // Toggles
    this.sendEmailToggle = page.locator('//label[contains(text(),"Send an email")]/following::input[1]');
    this.bulkUploadToggle = page.locator('//label[contains(text(),"Bulk upload")]/following::input[1]');
    this.saveDraftToggle = page.locator('//label[contains(text(),"Save as draft")]/following::input[1]');

    // Actions
    this.saveButton =page.locator('xpath=(//button/span[text()="Save"])[1]');
    this.cancelButton = page.locator('//button/span[text()="Cancel/Clear"]');
    this.deleteButton = page.locator("(//a[@aria-label='Delete'])[1]");
    
  }

  // ============================
  // ACTION METHODS
  // ============================
   

  /**
   * This method generates a unique description using the current timestamp and returns it.
   * @returns 
   */
  async getUniqueDescription(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDesc = `AUTO${timestamp}`; 
    return this.uniqueDesc
  }

 

  

  async selectRequestNumber(req: string) {
    await this.requestNumber.click();
   const fillReqValue = this.page.locator(`//li[text()= "${req}"]`);

    await fillReqValue.click();
    await this.requestNumber.click();
    // await this.page.locator(`xpath=(//span[text()="${req}"])[1]`).click();
  }

  // async selectRequestNumbers(requestNumbers: string[]) {
  //   for (const req of requestNumbers) {
  //     // Click to open dropdown
  //     await this.requestNumber.click();
  //     await this.page.waitForTimeout(500);

  //     // Find and fill search input
  //     const searchInput = this.page.locator('textarea.select2-search__field').last();
  //     await searchInput.waitFor({ state: 'visible', timeout: 5000 });

  //     // Type request number
  //     await searchInput.fill(req);
  //     await this.page.waitForTimeout(1500); // Wait for search results

  //     // Select the option - using the exact text match from the visible dropdown
  //     const option = this.page.locator(`//li[contains(@class, "select2-results__option")]//span[contains(text(), "${req}")]`).first();
  //     await option.waitFor({ state: 'visible', timeout: 5000 });
  //     await option.click();

  //     // Small delay between selections
  //     await this.page.waitForTimeout(800);
  //   }
  // }


  //  async selectRequestNumber(req: string) {
  //   await this.requestNumber.click();
  //   // await this.page.locator(`//span[contains(text(),"${req}")]`).click();
  //   await this.page.locator('//textarea[@class="select2-search__field"]').fill(req);

  //   await this.requestNumber.click();
  //    // Click on the matching option
  //   await this.page.locator(`//li[contains(@class, "select2-results__option")]//span[contains(text(),"${req}")]`).click()
  //   // await this.page.locator(`xpath=(//span[text()="${req}"])[1]`).click();

  // }



  async selectVendor(vendor: string) {
    await this.vendorDropdown.click();
     const fillVendorValue = this.page.locator(`//li[text()= "${vendor}"]`);
    //li[text()="Vendor -test-01(vencode-01)"]
     await fillVendorValue.click();
    // await this.page.locator(`//span[text()="${vendor}"]`).click();
  }

  async fillPurchaseOrder(purchaseOrderNumer: string ) {
    await this.purchaseOrderNumberInput.fill(purchaseOrderNumer);
    
  }

  async selectPaymentTerms(term: string) {
    await this.paymentTermsDropdown.click();
     const fillPaymentValue = this.page.locator(`//li[text()="${term}"]`);
     await  fillPaymentValue.click();

  }


  //   async selectDeliveryDate(date: string) {
  //   await this.deliveryDateInput.fill(date);
  //    await this.deliveryDateInput.click();
  //   // await this.page.locator(`//span[text()="${date}"]`).click();
  // }

   /**
     * Select dates using offsets
     */
    async selectDates(): Promise<void> {
      // const today = getDateWithOffset(0);
      const nextWeek = getDateWithOffset(1);
      // await this.fromDate.fill(today);
      await this.deliveryDateInput.fill(nextWeek);
    }

  async selectDeliveryLocation(location: string) {
    await this.deliveryLocationDropdown.click();
     const searchBox = this.page.locator(`xpath=//input[@role="searchbox"]`);
      await searchBox.fill(location);
    const deliveryLocation = this.page.locator(`//li[text()="${location}"]`);
    // await this.page.locator(`//span[text()="${location}"]`).click();
    await deliveryLocation.click();
  }

  async enterBudget(amount: string) {
    await this.budgetInput.fill(amount);
  }

  getPOLineItemField(fieldName: string, rowIndex = 0) {
  return this.page.locator('.sub-form-row').nth(rowIndex).locator(`[data-name="${fieldName}"]`);
}

  async enterRate(rate: number) {
  const rateInput = this.page.locator('(//input[@data-label="Rate"])[1]');
  // (//input[@data-label='Rate'])[1]
  await rateInput.fill(rate.toString());
  }

  // async enterRate2(rate: number) {
  // const rateInput = this.page.locator('[data-name="rate"][2]');
  // await rateInput.fill(rate.toString());
  // }


  async enterPRDescription(desc: string) {
    // await this.descriptionTextarea.click();
    const prDesc = this.page.locator('//textarea[@data-label="Description"][1]')
    await prDesc.fill(desc);
  }

  async enterQuantity(qty: string) {
    await this.quantityInput.fill(qty);
  }

  async toggleTerms(enable: boolean) {
    if (enable) {
      await this.termsToggle.check();
    } else {
      await this.termsToggle.uncheck();         
    }
  }

  async toggleSendEmail(enable: boolean) {
    if (enable) {
      await this.sendEmailToggle.check();
    } else {
      await this.sendEmailToggle.uncheck();
    }
  }

  async toggleSaveDraft(enable: boolean) {
    if (enable) {
      await this.saveDraftToggle.check();
    } else {
      await this.saveDraftToggle.uncheck();
    }
  }

  async save() {
    await this.saveButton.click();
    await this.verifyToast('Done!', 'Information has been saved successfully');
  }

  // ============================
  // VALIDATIONS
  // ============================

  async verifyToast(expectedTitle: string, expectedMessage: string) {
    const toast = this.page.locator('.toast.toast-success');

    await expect(toast).toBeVisible();
    await expect(toast.locator('.toast-title')).toHaveText(expectedTitle);
    await expect(toast.locator('.toast-message')).toHaveText(expectedMessage);

    await expect(toast).toBeHidden({ timeout: 10000 });
  }


  async delete() {
    await this.deleteButton.click();
    await this.verifyToast('Done!', 'Data deleted successfully');
  }

  



}