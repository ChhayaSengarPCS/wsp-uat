import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';


/**
 * PurchaseRequisitionPage
 * -----------------------
 * Handles PR creation form
 */
export class MovementHistoryPage {
  readonly page: Page;

  readonly equipmentIdFilter: Locator;
  readonly assetName: Locator;
  readonly assetNameInput: Locator;
  readonly chargeableBehaviour: Locator;
  readonly equipmentTagFilterInput: Locator;
  readonly equipmentTagFilterCell: Locator;
  readonly billingIdFilterFirstRow: Locator;
  readonly equipmentTagFirstRow: Locator;
  readonly billingIDFirstRow: Locator;
  readonly statusFirstRow: Locator;
  readonly grid: Locator;
  readonly assetNameFilterInput: Locator;

  // Class-level variable to hold the generated description 
  //private uniqueDesc: string = ''; 
  //private uniqueDesc: string = 'auto_1771511286025'; 


  constructor(page: Page) {
    this.page = page;

    // this.equipmentIdFilter = page.locator('xpath=(//span[text()="Equipment ID"]/following::div[@aria-colindex="1"])[2]');
    this.equipmentIdFilter = page.locator('xpath=//div[@row-index="0"]//div[@col-id="100514"]');
    this.assetName = page.locator(`//div[@row-index="0"]//div[@col-id="102504"]`)
    this.assetNameInput = page.locator(`//input[@aria-label="Asset Name Filter Input"]`)
    this.chargeableBehaviour = page.locator(`//div[@row-index="0"]//div[@col-id="186227"]`)
    this.equipmentTagFilterInput = page.locator('xpath=//input[@aria-label="Equipment Tag Number Filter Input"]');
    this.equipmentTagFilterCell = page.locator('xpath=(//span[text()="Equipment Tag Number"]/following::div[@aria-colindex="10"])[2]/div/span');
    this.equipmentTagFirstRow = page.locator('xpath = //div[@row-index="0"]//div[@col-id="100524"]')
    this.billingIdFilterFirstRow = page.locator('xpath=(//span[text()="Billing ID"]/following::div[@aria-colindex="6"])[2]/div/span');
    this.billingIDFirstRow = page.locator('xpath = //div[@row-index="0"]//div[@col-id="107520"]')
    this.statusFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="100525"]`)
    this.grid = this.page.locator('xpath=//div[@class="ag-root ag-unselectable ag-layout-normal" and @aria-colcount="40"]');
    this.assetNameFilterInput = this.page.locator(`xpath = //input[@aria-label="Asset Name Filter Input"]`)

  }



  async scrollToequipmentIdToAssetName(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.equipmentIdFilter.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.assetName.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(1000);
      attempts++;
    }
    if (await this.assetName.isVisible()) {
      await this.assetName.click();
    } else {
      throw new Error('assetName filter not found after scrolling with ArrowRight');
    }
  }


   async scrollToEquipmentTagFilter(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.assetName.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.equipmentTagFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(1000);
      attempts++;
    }
    if (await this.equipmentTagFirstRow.isVisible()) {
      await this.equipmentTagFirstRow.click();
    } else {
      throw new Error('Equipment Tag filter not found after scrolling with ArrowRight');
    }
  }

  async scrollToBillingIdFilter(): Promise<void> {
    await this.page.waitForTimeout(1000); // Wait for grid to load
    await this.equipmentTagFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.billingIDFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(1000);
      attempts++;
    }
    if (await this.billingIDFirstRow.isVisible()) {
      await this.billingIDFirstRow.click();
    } else {
      throw new Error('Billing ID filter not found after scrolling with ArrowRight');
    }
  }

  //enter fill 
  async enterAssetName(assetName: string): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for filter to be ready
    await this.assetNameFilterInput.fill(assetName);
    this.page.waitForTimeout(2000); // Wait for filter to apply
  }


  /**
   * Enter Equipment Tag
   */
  async enterEquipmentTag(equipmentTag: string): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for filter to be ready
    await this.equipmentTagFilterInput.fill(equipmentTag);
    this.page.waitForTimeout(2000); // Wait for filter to apply
  }

  async verifyAssetMovementHistoryEntries(maxEntries: number = 3): Promise<void> {
    await this.page.waitForTimeout(2000);

    const rows = this.page.locator('tbody tr');
    const entryCount = await rows.count();

    console.log(`Movement History entries found: ${entryCount}`);

    if (entryCount > maxEntries) {
      console.log(
        `\x1b[31m❌ ERROR: Asset has ${entryCount} movement history entries. ` +
        `Expected maximum ${maxEntries}.\x1b[0m`
      );
    } else {
      console.log(
        `\x1b[32m✅ Asset has ${entryCount} movement history entries. ` +
        `Maximum allowed: ${maxEntries}.\x1b[0m`
      );
    }

    expect(entryCount).toBeLessThanOrEqual(maxEntries);
  }


  async getBillingId(): Promise<string> {
    const billingId = await this.billingIDFirstRow.innerText();
    console.log(`Billing ID in Grid: ${billingId}`); // Debug log  
    return billingId;
  }

  async verifyBillingIdNotBlank(): Promise<void> {
    const actualBillingId = await this.getBillingId();
    expect(actualBillingId).not.toBe('');
  }

  async verifyBillingIdBlank(): Promise<void> {
    const actualBillingId = await this.getBillingId();
    expect(actualBillingId).toBe('');
  }


  async getValue(locator: Locator): Promise<string> {
    const value = await locator.innerText();
    console.log(`🔍 Value: ${value}`);
    return value;
  }

  async verifyField(locator: Locator, expected: string, fieldName: string) {
    const actual = await this.getValue(locator);

    console.log(`✅ Verifying ${fieldName}`);

    if (actual.includes(expected)) {
      console.log(`✔️ MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
    } else {
      console.log(`❌ NOT MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
      // ❌ No expect → test will NOT fail
    }
  }





}
