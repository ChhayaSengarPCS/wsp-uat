import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';


/**
 * PurchaseRequisitionPage
 * -----------------------
 * Handles PR creation form
 */
export class AssetsForCheckOutPage {
  readonly page: Page;

  readonly equipmentIdFilter: Locator;
  readonly equipmentTagInputFilter: Locator;
  readonly equipmentTagFilterInput: Locator;
  readonly rfidScanner: Locator;
  readonly checkOutBookingLink: Locator;
  readonly headingVerify : Locator;
  
  // Class-level variable to hold the generated description 
  //private uniqueDesc: string = ''; 
  //private uniqueDesc: string = 'auto_1771511286025'; 


  constructor(page: Page) {
    this.page = page;

    this.equipmentIdFilter = page.locator('xpath=(//span[text()="Equipment ID"]/following::div[@aria-colindex="4"])[2]');
    this.equipmentTagInputFilter = page.locator('xpath=(//span[text()="Equipment Tag Number"]/following::div[@aria-colindex="10"])[2]/div/span');
    this.equipmentTagFilterInput = page.locator('xpath=//input[@aria-label="Equipment Tag Number Filter Input"]');
    this.rfidScanner = page.locator('xpath=//div[@id="rfid_scanner_button"]/i');
    this.checkOutBookingLink = page.locator('xpath=//a[@aria-label="Check-out Booking"]');
    this.headingVerify = page.locator('xpath =  //h3[text() ="Assets for Check-out" ]')
  }


   async scrollToEquipmentTagFilter(): Promise<void> { 
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.equipmentIdFilter.click();
    let attempts = 0; const maxAttempts = 20; 
    while (!(await this.equipmentTagInputFilter.isVisible())) { 
      await this.page.keyboard.press('ArrowRight'); 
      await this.page.waitForTimeout(500); 
      attempts++; 
    } 
    if (await this.equipmentTagInputFilter.isVisible()) { 
      await this.equipmentTagInputFilter.click(); 
    } else { 
      throw new Error('Equipment tag filter not found after scrolling with ArrowRight'); 
    } 
  }

  async enterEquipmentTagFilter(equipmentTag: string): Promise<void> {
    await this.equipmentTagFilterInput.fill(equipmentTag);
    this.page.waitForTimeout(3000); // Wait for filter to apply
  }
  
  async clickRfidScanner(): Promise<void> {
    await this.rfidScanner.click();
  }
  async verifyHeading() : Promise<void> {
    await expect(this.headingVerify).toBeVisible();
  }
  
  async clickCheckOutBookingLink(): Promise<void> {
    await this.checkOutBookingLink.click();
  }


  async getEquipmentTagNumber(): Promise<string> {
    const equipmentTagNumber = await this.equipmentTagInputFilter.innerText();
    console.log(`Equipment Tag Number in Grid: ${equipmentTagNumber}`); // Debug log  
    return equipmentTagNumber;
  }

 

   

}
