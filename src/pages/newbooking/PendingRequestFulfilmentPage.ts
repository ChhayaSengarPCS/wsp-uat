import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';

/**
 * BookingsSearchSection
 * ----------------------
 * 
 */
export class PendingRequestFulfilmentPage {
  readonly page: Page;

  //labels and controls
  readonly requisitionNumberInputFilter: Locator;
  readonly equipmentBookingIcon: Locator;
  readonly requestedQuantity: Locator;
  readonly remainingQuantity: Locator;
  readonly requisitionNumberCell: Locator;

  constructor(page: Page) {
    this.page = page;

    this.requisitionNumberInputFilter = page.locator('xpath=//input[@aria-label="Requisition No. Filter Input"]');
    this.equipmentBookingIcon = page.locator('xpath=//a[@aria-label="Equipment Booking"]');
    // this.requestedQuantity = page.locator('xpath=(//span[text()="Requested Quantity"]/following::div[@aria-colindex="13"])[2]/div/span');
    // this.remainingQuantity = page.locator('xpath=(//span[text()="Remaining Qty"]/following::div[@aria-colindex="14"])[2]/div/span');
    // this.requisitionNumberCell = page.locator('xpath=(//span[text()="Requisition No."]/following::div[@aria-colindex="3"])[2]');


    // First row = row-index="0"
    this.requestedQuantity = page.locator('//div[@row-index="0"]//div[@col-id="104472"]');
    this.remainingQuantity = page.locator('//div[@row-index="0"]//div[@col-id="104266"]');
    this.requisitionNumberCell = page.locator('//div[@row-index="0"]//div[@col-id="103841"]');

  }

  /**
  * Enter Requisition Number Filter
  */
  async enterRequisitionNumberFilter(requisitionNumber: string): Promise<void> {
    await this.requisitionNumberInputFilter.fill(requisitionNumber);
    await this.page.waitForTimeout(6000); // Wait for grid to refresh after filtering
  }

  async verifyRequisitionNumberInGrid(requisitionNumber: string): Promise<void> {
    await expect(this.requisitionNumberInputFilter).toHaveValue(requisitionNumber);
  }

  async clickEquipmentBookingIcon(): Promise<void> {
    if (await this.equipmentBookingIcon.isVisible()) {
      await this.equipmentBookingIcon.click();
    }
  }


  async scrollToRequestedQuantityFilter(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.requisitionNumberCell.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.requestedQuantity.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.requestedQuantity.isVisible()) {
      await this.requestedQuantity.click();
    } else {
      throw new Error('Requested Quantity filter not found after scrolling with ArrowRight');
    }
  }



}
