import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';


/**
 * PurchaseRequisitionPage
 * -----------------------
 * Handles PR creation form
 */
export class SearchAssetCodesRFIDScannerPage {
  readonly page: Page;

  readonly openScanButton: Locator;
  readonly scanLogInput: Locator;
  readonly doneButton: Locator;
  
  // Class-level variable to hold the generated description 
  //private uniqueDesc: string = ''; 
  //private uniqueDesc: string = 'auto_1771511286025'; 


  constructor(page: Page) {
    this.page = page;

    this.openScanButton = page.locator('xpath=//a[@id="open-scan-button"]');
    this.scanLogInput = page.locator('xpath=//textarea[@id="scan-log"]');
    this.doneButton = page.locator('xpath=//a[@id="scan-done-button"]');

  }


  async clickOpenScanButton(): Promise<void> {
    await expect(this.openScanButton).toBeVisible();    
    if(await this.openScanButton.isVisible()){
      await this.openScanButton.click();
    }
  }

  async enterScanLog(equipmentTag: string): Promise<void> {
    await expect(this.scanLogInput).toBeVisible();
    if(await this.scanLogInput.isVisible()){
      await this.scanLogInput.fill(equipmentTag);
    }
  }
 
  async clickDoneButton(): Promise<void> {
    await expect(this.doneButton).toBeVisible();
    if(await this.doneButton.isVisible()){
      await this.doneButton.click();
    }
  }

  

}
