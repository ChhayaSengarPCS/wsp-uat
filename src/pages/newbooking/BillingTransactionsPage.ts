import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';

/**
 * BookingsSearchSection
 * ----------------------
 * 
 */
export class BillingTransactionsPage {
  readonly page: Page;

  //labels and controls

  readonly equipmentNameFirstRowCell: Locator;
  readonly equipmentNameFilterInput: Locator;
  readonly billingCreatedDateFirstRowCell: Locator;
  readonly billingTransactionUniqueIdFirstRowCell: Locator;
  readonly statusChangeDateFirstRowCell: Locator;
  readonly utilizationDaysFirstRowCell: Locator;
  readonly utilizationDaysSecondRowCell: Locator;
  readonly equipmentRateFirstRowCell: Locator;
  readonly reservedCostPriceFirstRowCell: Locator;
  readonly editIcon: Locator;
  readonly billingstatusFirstRowCell: Locator;


  constructor(page: Page) {
    this.page = page;
   
     this.equipmentNameFilterInput = page.locator('xpath=//input[@aria-label="Equipment Name / Consumable Filter Input"]');

    // this.equipmentNameFirstRowCell = page.locator('xpath=(//span[text()="Equipment Name / Consumable"]/following::div[@aria-colindex="10"])[2]');
    // this.equipmentNameFilterInput = page.locator('xpath=//input[@aria-label="Equipment Name / Consumable Filter Input"]');
    // this.billingCreatedDateFirstRowCell = page.locator('xpath=(//span[text()="Billing Created Date"]/following::div[@aria-colindex="3"])[2]');
    // this.billingTransactionUniqueIdFirstRowCell = page.locator('xpath=(//span[text()="Billing Transaction Unique ID"]/following::div[@aria-colindex="12"])[2]');
    // this.statusChangeDateFirstRowCell = page.locator('xpath=(//span[text()="Status Change Date"]/following::div[@aria-colindex="5"])[2]');
    // this.utilizationDaysFirstRowCell = page.locator('xpath=(//span[text()="Utilization Days / Qty"]/following::div[@aria-colindex="29"])[2]');
    // this.utilizationDaysSecondRowCell = page.locator('xpath=(//span[text()="Utilization Days / Qty"]/following::div[@aria-colindex="29"])[3]');
    // this.equipmentRateFirstRowCell = page.locator('xpath=(//span[text()="Equipment Rate"]/following::div[@aria-colindex="30"])[2]');
    // this.reservedCostPriceFirstRowCell = page.locator('xpath=(//span[text()="Reserved Cost Price"]/following::div[@aria-colindex="13"])[2]');
    // this.editIcon = page.locator('xpath=//a[@aria-label="Edit"]');
    // this.billingstatusFirstRowCell = page.locator('xpath=(//span[text()="Billing Status"]/following::div[@aria-colindex="4"])[2]');   

   

    // row coil-id =======================================
    this.equipmentNameFirstRowCell = page.locator('//div[@row-index="0"]//div[@col-id="106645"]');
    this.billingCreatedDateFirstRowCell = page.locator('//div[@row-index="0"]//div[@col-id="107525"]');
    this.billingTransactionUniqueIdFirstRowCell = page.locator('//div[@row-index="0"]//div[@col-id="106646"]');
    this.statusChangeDateFirstRowCell = page.locator('//div[@row-index="0"]//div[@col-id="107532"]');
    this.utilizationDaysFirstRowCell = page.locator('//div[@row-index="0"]//div[@col-id="107162"]');
    this.utilizationDaysSecondRowCell = page.locator('//div[@row-index="1"]//div[@col-id="107162"]'); // second row
    this.equipmentRateFirstRowCell = page.locator('//div[@row-index="0"]//div[@col-id="107164"]');
    this.reservedCostPriceFirstRowCell = page.locator('//div[@row-index="0"]//div[@col-id="106648"]');
    this.editIcon = page.locator('xpath=//a[@aria-label="Edit"]');
    this.billingstatusFirstRowCell = page.locator('xpath = //div[@row-index="0"]//div[@col-id="107524"]')
  }


  async scrollToEquipmentNameFilter(): Promise<void> {
    await this.page.waitForTimeout(8000); // Wait for grid to load
    await this.billingCreatedDateFirstRowCell.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.equipmentNameFirstRowCell.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      // await this.page.waitForTimeout(1000); 
      attempts++;
    }
    if (await this.equipmentNameFirstRowCell.isVisible()) {
      await this.equipmentNameFirstRowCell.click();
    } else {
      throw new Error('Equipment Name filter not found after scrolling with ArrowRight');
    }
  }

  async scrollToStatusChangeDate(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.equipmentNameFirstRowCell.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.statusChangeDateFirstRowCell.isVisible())) {
      await this.page.keyboard.press('ArrowLeft');
      //await this.page.waitForTimeout(1000); 
      attempts++;
    }
    if (await this.statusChangeDateFirstRowCell.isVisible()) {
      await this.statusChangeDateFirstRowCell.click();
    } else {
      throw new Error('Status Rate Change filter not found after scrolling with ArrowRight');
    }
  }

  async scrollToBillingTransactionUniqueId(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.statusChangeDateFirstRowCell.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.billingTransactionUniqueIdFirstRowCell.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      //await this.page.waitForTimeout(1000); 
      attempts++;
    }
    if (await this.billingTransactionUniqueIdFirstRowCell.isVisible()) {
      await this.billingTransactionUniqueIdFirstRowCell.click();
    } else {
      throw new Error('Billing Transaction Unique ID filter not found after scrolling with ArrowRight');
    }
  }

  async scrollToUtilizationDays(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.billingTransactionUniqueIdFirstRowCell.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.utilizationDaysFirstRowCell.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      //await this.page.waitForTimeout(1000); 
      attempts++;
    }
    if (await this.utilizationDaysFirstRowCell.isVisible()) {
      await this.utilizationDaysFirstRowCell.click();
    } else {
      throw new Error('Billing Transaction Unique ID filter not found after scrolling with ArrowRight');
    }
  }

  async scrollToReservedCostPrice(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.utilizationDaysFirstRowCell.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.reservedCostPriceFirstRowCell.isVisible())) {
      await this.page.keyboard.press('ArrowLeft');
      //await this.page.waitForTimeout(1000); 
      attempts++;
    }
    if (await this.reservedCostPriceFirstRowCell.isVisible()) {
      await this.reservedCostPriceFirstRowCell.click();
    } else {
      throw new Error('Billing Transaction Unique ID filter not found after scrolling with ArrowRight');
    }
  }

  async scrollToBillingCreatedDateFromReservedCostPrice(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.reservedCostPriceFirstRowCell.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.billingCreatedDateFirstRowCell.isVisible())) {
      await this.page.keyboard.press('ArrowLeft');
      //await this.page.waitForTimeout(1000); 
      attempts++;
    }
    if (await this.billingCreatedDateFirstRowCell.isVisible()) {
      await this.billingCreatedDateFirstRowCell.click();
    } else {
      throw new Error('Billing Created Date filter not found after scrolling with ArrowRight');
    }
  }

  async scrollToUtilizationDaysFromBillingCreatedDate(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.billingCreatedDateFirstRowCell.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.utilizationDaysFirstRowCell.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      //await this.page.waitForTimeout(1000); 
      attempts++;
    }
    if (await this.utilizationDaysFirstRowCell.isVisible()) {
      await this.utilizationDaysFirstRowCell.click();
    } else {
      throw new Error('Billing Created Date filter not found after scrolling with ArrowRight');
    }
  }

  async verifyStatusChangeDate(): Promise<void> {
    const statusChangeDateText = await this.statusChangeDateFirstRowCell.textContent();
    expect(statusChangeDateText).not.toBeNull();
  }

  async verifyBillingReportisGenerated(equipmentName: string): Promise<void> {
    await this.equipmentNameFilterInput.fill(equipmentName);
    this.page.waitForTimeout(3000); // Wait for filter to apply and results to load
    await expect(this.equipmentNameFirstRowCell).toHaveText(equipmentName);
  }

  async verifyBillingTransactionUniqueId(billingId: string): Promise<void> {
    const billingTransactionUniqueIdText = await this.billingTransactionUniqueIdFirstRowCell.textContent();
    expect(billingTransactionUniqueIdText).toContain(billingId);
  }

  async verifyEditIconVisible(): Promise<void> {
    await expect(this.editIcon).toBeVisible();
  }

  async verifyUtilizationDaysFirstRow(expectedUtilizationDays: string): Promise<void> {
    const utilizationDaysText = await this.utilizationDaysFirstRowCell.textContent();
    expect(utilizationDaysText).toBe(expectedUtilizationDays);
  }

  async verifyUtilizationDaysSecondRow(expectedUtilizationDays: string): Promise<void> {
    const utilizationDaysText = await this.utilizationDaysSecondRowCell.textContent();
    expect(utilizationDaysText).toBe(expectedUtilizationDays);
  }

  async getUtilizationDaysFirstRow(): Promise<string> {
    const utilizationDaysText = await this.utilizationDaysFirstRowCell.textContent();
    return utilizationDaysText || '';
  };

  async getEquipmentRateFirstRow(): Promise<string> {
    const equipmentRateText = await this.equipmentRateFirstRowCell.textContent();
    return equipmentRateText || '';
  }

  async verifyReservedCostPrice(utilizationDaysText: string, equipmentRateText: string): Promise<void> {
    const utilizationDays = parseFloat(utilizationDaysText || '0');
    const equipmentRate = parseFloat(equipmentRateText || '0');
    const expectedReservedCostPriceCalculated = utilizationDays * equipmentRate;
    const reservedCostPriceText = await this.reservedCostPriceFirstRowCell.textContent();
    const actualReservedCostPrice = parseFloat(reservedCostPriceText || '0');
    expect(actualReservedCostPrice).toBe(expectedReservedCostPriceCalculated);
  }

  async verifyBillingCreatedDate(expectedDate: string): Promise<void> {
    const billingCreatedDateText = await this.billingCreatedDateFirstRowCell.textContent();
    const billingCreatedDate = new Date(billingCreatedDateText || '');
    const expectedBillingCreatedDate = new Date(expectedDate);
    expect(billingCreatedDate.toDateString()).toBe(expectedBillingCreatedDate.toDateString());
  }

  async clickEditIcon(): Promise<void> {
    await this.editIcon.click();
  }

  async verifyBillingStatusFirstRow(expectedStatus: string): Promise<void> {
    const billingStatusText = await this.billingstatusFirstRowCell.textContent();
    expect(billingStatusText).toBe(expectedStatus);
  }





  


}
