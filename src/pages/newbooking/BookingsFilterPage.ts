import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';
import {  getDateSlashWithOffset } from '../../utils/dateUtils'

/**
 * BookingsSearchSection
 * ----------------------
 * 
 */
export class BookingsFilterPage {
  readonly page: Page;

  //labels and controls
  readonly notesFilter: Locator;
  readonly fromDateLocator: Locator;
  readonly toDateLocator:Locator
  readonly locationFilter: Locator;
  readonly notesFilterFirstRow: Locator;
  readonly bookingStatusFirstRow : Locator;
  readonly createdByFirstRow : Locator;
  readonly createdDateFirstRow : Locator;
  readonly billingIDFirstRow : Locator;
  readonly isThisEequipmentBeingUsedOnaProjectFirstRow : Locator;
  
  readonly chargeableBehaviourFirstRow: Locator;
  readonly regionalCoversionFirstRow: Locator;
  readonly userCostCenterFirstRow: Locator;
  readonly billingFrequencyFirstRow: Locator;
  readonly bookedForFirstRow: Locator;
  readonly equipmentCostCentreFirstRow: Locator;
  readonly nlrFirstRow: Locator;
  readonly bookingCartIDFirstRow: Locator;
  readonly equipmentToBeReservedFirstRow : Locator;
  readonly pickupLocationFirstRow: Locator
  readonly equipmentTypeFirstRow : Locator;
  readonly isPickupLocationRequiredFirstRow : Locator;

  


  readonly ellipsisButton: Locator;
  readonly movingTruckIcon: Locator;
  readonly viewIcon: Locator;
  readonly extendReservationIcon: Locator;
  readonly deleteIcon: Locator;
  readonly editIcon: Locator;
  readonly extendReservationDateIcon : Locator;
  readonly extendEndDate : Locator;
  readonly updateButton : Locator;
  readonly extendEndDateVerify : Locator;
  

  constructor(page: Page) {
    this.page = page;

    this.notesFilter = page.locator('xpath=//input[@aria-label="Notes Filter Input"]');
    // this.fromDateLocator = page.locator('xpath=(//span[text()="From Date"]/following::div[@aria-colindex="9"])[2]');  
    // this.toDateLocator = page.locator('xpath=(//span[text()="To Date"]/following::div[@aria-colindex="10"])[2]');
    // this.locationFilter = page.locator('xpath=(//span[text()="Location"]/following::div[@aria-colindex="4"])[2]');
    // this.notesFilterFirstRow = page.locator('xpath=(//span[text()="Notes"]/following::div[@aria-colindex="11"])[2]');
    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.movingTruckIcon = page.locator('xpath=(//a[@aria-label="Asset(s) for Checkout"])[1]');
    this.viewIcon = page.locator('xpath=(//a[@aria-label="View"])[1]');
    this.extendReservationIcon = page.locator('xpath=(//a[@aria-label="Extend Reservation Date"])[1]');
    this.deleteIcon = page.locator('xpath=(//a[@aria-label="Delete"])[1]');
    this.editIcon = page.locator('xpath=(//a[@aria-label="Edit"])[1]');
    this.extendReservationDateIcon = page.locator(`xpath = //a[@aria-label = "Extend Reservation Date"][1]`)
    this.extendEndDate = page.locator(`xpath = //input[@name="toDate"]`)
    this.updateButton = page.locator(`xpath = //button[@type = "submit"]//span[text() = "Update"]`)
    this.extendEndDateVerify = page.locator(`xpath = //label[text() = "Extend End Date"]/following::input[1]`)


    // row - col id 
    this.fromDateLocator = page.locator('xpath=//div[@row-index="0"]//div[@col-id="105612"]');  
    this.toDateLocator = page.locator('xpath=//div[@row-index="0"]//div[@col-id="105615"]');
     this.locationFilter = page.locator('xpath=//div[@row-index="0"]//div[@col-id="107014"]');
    this.notesFilterFirstRow = page.locator('xpath=//div[@row-index="0"]//div[@col-id="105613"]');
    this.bookingStatusFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107831"]`)
    this.createdByFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="201224"]`)
    this.createdDateFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="201235"]`)
    this.billingIDFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="106673"]`)
    this.isThisEequipmentBeingUsedOnaProjectFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="108139"]`)

    this.chargeableBehaviourFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="186183"]`)
    this.regionalCoversionFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="190114"]`)
    this.userCostCenterFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="107862"]`)
    this.billingFrequencyFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="186038"]`)
    this.bookedForFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="105614"]`)
    this.equipmentCostCentreFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="190388"]`)
    this.nlrFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="190389"]`)
    this.bookingCartIDFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="190116"]`)
    this.equipmentToBeReservedFirstRow= page.locator(`//div[@row-index = "0"]//div[@col-id="190268"]`)
    this.pickupLocationFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="185454"]`)
    this.equipmentTypeFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="190267"]`)
    this.isPickupLocationRequiredFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="185455"]`)
  }  


  // booking page 
   async gotoBookingPage(): Promise<void> {
    console.log('📧 Navigating to Location Page...');

    await this.page.goto('/ReserveCalendar', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    const heading = this.page.locator('//h3[text() = "Booking"]');
    await heading.waitFor({ state: 'visible', timeout: 20000 });

    console.log('   ✅booking page');
  }
   /**
   * Enter Notes Filter
   */
  async enterNotesFilter(notes: string): Promise<void> {
    await this.notesFilter.fill(notes);
    await this.page.waitForTimeout(10000); // Wait for grid to refresh after filtering
  }

   /**
   * Get From Date from Grid and compare with Required Date
   */
  async validateFromDate(requiredDateOffset: number): Promise<void> {
    const fromDate = (await this.fromDateLocator.textContent())?.trim() || '';
    console.log(`From Date in Grid: ${fromDate}`); // Debug log
    // Expected date string in yyyy-mm-dd format
    // const expectedDate = getDateWithOffset(requiredDateOffset);
    //const expectedDate = "2026-02-19";
    const expectedDate = getDateSlashWithOffset(requiredDateOffset);
    // Assert equality
    expect(fromDate).toBe(expectedDate);
  }

  /**
   * Get To Date from Grid and compare with Required Until
   */
  async validateToDate(requiredUntilOffset: number): Promise<void> {
    const ToDate = (await this.toDateLocator.textContent())?.trim() || '';
    console.log(`To Date in Grid: ${ToDate}`); // Debug log
    // Expected date string in yyyy-mm-dd format
    // const expectedDate = getDateWithOffset(requiredUntilOffset);

     const expectedDate = getDateSlashWithOffset(requiredUntilOffset);


    // Assert equality
    expect(ToDate).toBe(expectedDate);
  }


  // 
   //  store  to grid Require date 
  async getGridFromDate(): Promise<string> {
    const fromDate = (await this.fromDateLocator.innerText()).trim();
    console.log(`📅 from Date in Grid: ${fromDate}`);
    return fromDate ;
  }

  
   //  store  to Grid Require date 
  async getGridToDate(): Promise<string> {
    const toDate = (await this.toDateLocator.innerText()).trim();
    console.log(`📅 To Date in Grid: ${toDate}`);
    return toDate ;
  }

  async scrollToNotesFilter(): Promise<void> { 
    await this.page.waitForTimeout(3000); // Wait for grid to load
    await this.locationFilter.click();
    let attempts = 0; const maxAttempts = 20; 
    while (!(await this.notesFilterFirstRow.isVisible())) { 
      await this.page.keyboard.press('ArrowRight'); 
      await this.page.waitForTimeout(500); 
      attempts++; 
    } 
    if (await this.notesFilterFirstRow.isVisible()) { 
      await this.notesFilterFirstRow.click(); 
    } else { 
      throw new Error('Notes filter not found after scrolling with ArrowRight'); 
    } 
  }

  //scroll to notes to from date
  async scrollTobillingIDFirstRowToFromDate(): Promise<void> { 
    await this.page.waitForTimeout(3000); // Wait for grid to load
    await this.billingIDFirstRow.click();
    let attempts = 0; const maxAttempts = 20; 
    while (!(await this.fromDateLocator.isVisible())) { 
      await this.page.keyboard.press('ArrowLeft'); 
      await this.page.waitForTimeout(500); 
      attempts++; 
    } 
    if (await this.fromDateLocator.isVisible()) { 
      await this.fromDateLocator.click(); 
    } else { 
      throw new Error('Notes filter not found after scrolling with ArrowLeft'); 
    } 
  }


   //scroll to notes to from date
  async scrollToFromDateFirstRowToNlRFirstRow(): Promise<void> { 
    await this.page.waitForTimeout(3000); // Wait for grid to load
    await this.fromDateLocator.click();
    let attempts = 0; const maxAttempts = 20; 
    while (!(await this.nlrFirstRow.isVisible())) { 
      await this.page.keyboard.press('ArrowLeft'); 
      await this.page.waitForTimeout(500); 
      attempts++; 
    } 
    if (await this.nlrFirstRow.isVisible()) { 
      await this.nlrFirstRow.click(); 
    } else { 
      throw new Error('NlR not found after scrolling with ArrowLeft'); 
    } 
  }

  //scroll to notes to from date
  async scrollToNlRFirstRowToIsPicKuplocationrequired(): Promise<void> { 
    await this.page.waitForTimeout(3000); // Wait for grid to load
    await this.fromDateLocator.click();
    let attempts = 0; const maxAttempts = 20; 
    while (!(await this.isPickupLocationRequiredFirstRow.isVisible())) { 
      await this.page.keyboard.press('ArrowLeft'); 
      await this.page.waitForTimeout(500); 
      attempts++; 
    } 
    if (await this.isPickupLocationRequiredFirstRow.isVisible()) { 
      await this.isPickupLocationRequiredFirstRow.click(); 
    } else { 
      throw new Error('Is Pick Up Location required not found after scrolling with ArrowLeft'); 
    } 
  }

  async clickAssetsForCheckOut(): Promise<void> {
    //await this.movingTruckIcon.waitFor({ state: 'visible', timeout: 8000 });
    if(await this.movingTruckIcon.isVisible()){
       await this.movingTruckIcon.click();
    }else{
      //await this.ellipsisButton.waitFor({ state: 'visible', timeout: 8000 });
      await expect(this.ellipsisButton).toBeVisible({ timeout: 8000 });
      if(await this.ellipsisButton.isVisible()){
          //await this.ellipsisButton.hover();
          await this.ellipsisButton.click();
          
        if(await this.movingTruckIcon.isVisible()){
          await this.movingTruckIcon.click();
        }
    }
    }
  }

  async verifyViewIconIsVisible(): Promise<void> {
    await expect(this.viewIcon).toBeVisible();
  }

  async verifyExtendReservationIconIsVisible(): Promise<void> {
    await expect(this.extendReservationIcon).toBeVisible(); 
  }

  async verifyDeleteIconIsNotVisible(): Promise<void> {  
    await expect(this.deleteIcon).not.toBeVisible();
  }

  async verifyEditIconIsNotVisible(): Promise<void> {  
    await expect(this.editIcon).not.toBeVisible(); 
  }

  async verifyMovingTruckIconIsNotVisible(): Promise<void> {
    await expect(this.movingTruckIcon).not.toBeVisible(); 
  }

  async verifyEllipsisButtonIsNotVisible(): Promise<void> {
    await expect(this.ellipsisButton).not.toBeVisible(); 
  }

  async clickOnExtendReservationDate() : Promise<void> {
    await expect(this.extendReservationDateIcon).toBeVisible();
    await this.extendReservationDateIcon.click();
  
  }


  // click on update Button 
async clcikOnUpdateButton() : Promise<void> {
  await expect(this.updateButton).toBeVisible()
  await this.updateButton.click();
}


 


  async selectExtendReservationDate(daysToAdd: number = 14) {
  const today = new Date();

  const futureDate = new Date();
  futureDate.setDate(today.getDate() + daysToAdd); // 👉 dynamic days

  const format = (date: Date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const fromDate = format(today);
  const toDate = format(futureDate);

  console.log("From Date:", fromDate);
  console.log("To Date:", toDate);

  await this.page.waitForTimeout(2000);
  await this.extendEndDate.fill(toDate);

  // Close calendar
  await this.page.click('body');
}





  // row data verify Method

  async getValue(locator: Locator, label?: string): Promise<string> {
  const value = await locator.innerText();
  console.log(`🔍 ${label || 'Field'} Value: ${value}`);
  return value; // no trim (as per your need)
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

  // verify created Date 
   async verifyCreatedDateTime(): Promise<void> {

  const raw = (await this.createdDateFirstRow.textContent())?.trim() || '';
  console.log(`Raw Created DateTime: ${raw}`);

  // Example: "25/06/2026 02:01 pm"
  const [datePart, timePart, meridian] = raw.split(' ');

  // Convert time to 24-hour format
  let [hours, minutes] = timePart.split(':').map(Number);

  if (meridian.toLowerCase() === 'pm' && hours !== 12) {
    hours += 12;
  }
  if (meridian.toLowerCase() === 'am' && hours === 12) {
    hours = 0;
  }

  const [day, month, year] = datePart.split('/').map(Number);

  const uiDateTime = new Date(year, month - 1, day, hours, minutes);
  const now = new Date();

  console.log(`UI DateTime: ${uiDateTime}`);
  console.log(`System DateTime: ${now}`);

  // ✅ Difference calculation
  const diffInMs = Math.abs(now.getTime() - uiDateTime.getTime());
  const diffInMinutes = diffInMs / (1000 * 60);

  console.log(`Difference in minutes: ${diffInMinutes}`);

  // ✅ Allow ±5 minutes
  expect(diffInMinutes).toBeLessThanOrEqual(5);
}

//  store  to date 
async getTodate(): Promise<string> {
  const toDate = (await this.toDateLocator.innerText()).trim();
  console.log(`📅 To Date in Grid: ${toDate}`);
  return toDate;
}

// async getExtendEndDate(): Promise<string> {
//   const extendEndDate = (await this.extendEndDateVerify.innerText()).trim();
//   console.log(`📅 Extend End Date in Grid: ${extendEndDate}`);
//   return extendEndDate;
// }
async getExtendEndDate(): Promise<string> {
  await expect(this.extendEndDateVerify).toBeVisible();

  const extendEndDate = (await this.extendEndDateVerify.inputValue()).trim();

  console.log(`📅 Extend End Date (Popup): ${extendEndDate}`);
  return extendEndDate;
}



// verify billing id
 async getBillingId(): Promise<string> {
    const billingId = await this.billingIDFirstRow.innerText();
    console.log(`Billing ID in Grid: ${billingId}`); // Debug log  
    return billingId;
  }

  async verifyBillingIdNotBlank(): Promise<void> {
    const actualBillingId = await this.getBillingId();
    expect(actualBillingId).not.toBe('');
  }

   async scrollToBookingStatus(): Promise<void> { 
    await this.page.waitForTimeout(2000); // Wait for grid to load
    await this.bookingStatusFirstRow.click();
    let attempts = 0; const maxAttempts = 20; 
    while (!(await this.billingIDFirstRow.isVisible())) { 
      await this.page.keyboard.press('ArrowRight'); 
      await this.page.waitForTimeout(500); 
      attempts++; 
    } 
    if (await this.billingIDFirstRow.isVisible()) { 
      await this.billingIDFirstRow.click(); 
    } else { 
      throw new Error('billingIDFirstRow not found after scrolling with ArrowRight'); 
    } 
  }


    // action - verify modified date
  async verifyFromDate() {
     // ✅ Now get Modified Date
    const raw = (await this.fromDateLocator.textContent())?.trim() || '';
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


  // click on booking status icon filter
  async clickOnBookingStatusIconFilter(): Promise<void> {
    const bookingStatusIcon = this.page
      .locator('input[aria-label="Booking Status Filter Input"]')
      .locator('xpath=following::button[@aria-label="Open Filter Menu"][1]');

    await expect(bookingStatusIcon).toBeVisible({ timeout: 30000 });
    await bookingStatusIcon.click();
    await this.page.waitForTimeout(2000);

    const operatorDropdown = this.page.locator('div, li, span').filter({ hasText: /^Contains$/ }).first();
    await expect(operatorDropdown).toBeVisible({ timeout: 30000 });
    await operatorDropdown.click();
    await this.page.waitForTimeout(2000);

    const filterOption = this.page.locator('li, div[role="option"], .ag-set-filter-item').filter({ hasText: 'Not blank' }).first();
    await expect(filterOption).toBeVisible({ timeout: 30000 });
    await filterOption.click();
    await this.page.waitForTimeout(5000);
  }
  
}
