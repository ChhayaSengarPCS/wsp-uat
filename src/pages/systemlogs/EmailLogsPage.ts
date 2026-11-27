import { Page, Locator, expect } from '@playwright/test';
import { getLabels } from 'utils/labelHelper';
import { getDateWithOffset } from '../../utils/dateUtils';

export class EmailLogsPage {
  readonly page: Page;

  // readonly emailSubjectFilter: Locator;
  // readonly emailNameFilterColumn : Locator;
  readonly pageHeading: Locator;
  readonly emailSubjectFilterInput: Locator;
  readonly emailSubjectFirstRow: Locator;
  readonly emailToFilterInput: Locator;
  readonly emailToFirstRow: Locator;
  readonly isDeliveredFirstRow: Locator;
  readonly deliveredDateFirstRow: Locator;
  readonly RecordCreationDateFirstRow: Locator;
  readonly errorRemarksFirstRow: Locator;
  readonly emailCCFirstRow: Locator;


  readonly equipmentNameFilter: Locator;
  readonly statusFilterFirstRow: Locator;
  readonly equipmentNameFilterInput: Locator;



  constructor(page: Page) {
    this.page = page;

    // Fetch labels for Add Equipment page

    const addEquipmentPageLabels = getLabels('AddEquipmentPage');

    // this.pageHeading = page.locator('//h3[text()="Email Logs"]');
    // this.emailSubjectFilterInput = page.locator('xpath=//input[@aria-label="Email Subject Filter Input"]');
    // this.emailSubjectFilter = page.locator('xpath = (//span[text() = "Email Subject"]/following::div[@aria-colindex="1"])[2])')
    // this.emailSubjectFilter = page.locator('xpath=(//span[text()="Email Subject"]/following::div[@aria-colindex="1"])[2]');
    // this.emailSubjectFirstRow = page.locator('xpath=(//span[text()="Email Subject"]/following::div[@aria-colindex="1"])[3]/div/span');


    // this.emailToFilterInput = page.locator('xpath = //input[@aria-label = "Email To Filter Input"]');
    //  this.emailNameFilterColumn = page.locator('xpath=(//span[text()="Email To"]/following::div[@aria-colindex="2"])[2]');
    // this.emailToFirstRow = page.locator(`xpath= //div[@role="row" and @row-index="0"]//div[@col-id="102980"]`);
    // this.isDeliveredFirstRow = page.locator('xpath = //span[text() = "Is Delivered"]/following::div[@aria-colindex="3"])[3]/div/span')
    // this.deliveredDateFirstRow = page.locator('xpath = //span[text() = "Delivered Date"]/following::div[@aria-colindex="4"])[3]/div/span')
    // this.deliveredDateFirstRow= page.locator('(//span[text()="Delivered Date"]/following::div[@aria-colindex="4"])[3]//span');
    // this.deliveredDateFirstRow = this.page.locator(
    //   '(//div[@role="row"])[3]//div[@aria-colindex="4"]'
    // );
    // this.RecordCreationDateFirstRow = page.locator('xpath = //span[text() = "Record Creation Date"]/following::div[@aria-colindex="5"])[3]/div/span')

    // =============================================================================================================================
    this.pageHeading = page.locator('//h3[text()="Email Logs"]');
    this.emailSubjectFilterInput = page.locator('xpath=//input[@aria-label="Email Subject Filter Input"]');
    this.emailSubjectFirstRow = page.locator(`xpath=//div[@row-index = "0"]//div[@col-id="100649"]`);
    this.emailToFilterInput = page.locator('xpath = //input[@aria-label = "Email To Filter Input"]');
    this.emailToFirstRow = page.locator(`xpath= //div[@role="row" and @row-index="0"]//div[@col-id="102980"]`)
    this.isDeliveredFirstRow = this.page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="102631"]`)
    this.deliveredDateFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="100651"]');
    this.RecordCreationDateFirstRow = this.page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="100650"]');
    this.errorRemarksFirstRow = this.page.locator(`xpath = //div[@role="row" and @row-index="0"]//div[@col-id="105503"]`)
    this.emailCCFirstRow = page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="102979"]')

    // ====================================================================================================================
    this.equipmentNameFilter = page.locator('xpath=(//span[text()="Equipment Name"]/following::div[@aria-colindex="3"])[2]');
    this.statusFilterFirstRow = page.locator('xpath=(//span[text()="Status"]/following::div[@aria-colindex="10"])[3]/div/span');
    this.equipmentNameFilterInput = page.locator('xpath=//input[@aria-label="Equipment Name Filter Input"]');

  }

  async gotoemail(): Promise<void> {
    console.log('📧 Navigating to Email Logs...');

    await this.page.goto('/EmailLog', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    // const heading = this.page.locator('//h3[text()="Email Logs"]');
    await this.pageHeading.waitFor({ state: 'visible', timeout: 10000 });

    console.log('   ✅ Email Logs page loaded');
  }

  async enterEmailSubject(emailSubject: string): Promise<void> {
    await this.emailSubjectFilterInput.fill(emailSubject);
    this.page.waitForTimeout(2000); // Wait for filter to apply
  }

  async getEmailSubject(): Promise<string> {
    const value = await this.emailSubjectFirstRow.innerText();
    console.log('Email Subject:', value);
    return value;
  }

  // ==============================
  // ✅ Verify Email Subject
  async verifyEmailSubject(expectedEmailSubject: string): Promise<void> {
    const actualEmailSubject = await this.getEmailSubject();
    expect(actualEmailSubject).toContain(expectedEmailSubject);

  }


  // ====Email To
  async enterEmailTo(email: string): Promise<void> {
    await this.emailToFilterInput.fill(email);
    await this.page.waitForTimeout(2000);
  }

  async getEmailTo(): Promise<string> {
    const value = await this.emailToFirstRow.innerText();
    console.log('Email To:', value);
    return value;
  }

  // ==============================
  // ✅ Verify Email To
  async verifyEmailTo(expectedEmail: string): Promise<void> {
    const actualEmail = await this.getEmailTo();
    expect(actualEmail).toContain(expectedEmail);

  }

  // validte is delivered - status - No
   async getIsDelivered(): Promise<string> {
    const value = await this.isDeliveredFirstRow.innerText();
    console.log('IsDelivered:', value);
    return value;
  }

  // ==============================
  // ✅ Verify Email To
  async verifyIsDelivered(expectedIsDelivered: string): Promise<void> {
    const actualIsDelivered = await this.getIsDelivered();
    expect(actualIsDelivered).toContain(expectedIsDelivered);

  }

  // Validate Date 

  async validatedeliveredDate(): Promise<void> {
    const raw = (await this.deliveredDateFirstRow.textContent())?.trim() || '';

    console.log(`Raw UI Date: ${raw}`);

    // Extract only date part (dd/mm/yyyy)
    const uiDate = raw.split(' ')[0];

    // Get current date in same format (dd/mm/yyyy)
    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')
      }/${today.getFullYear()}`;

    console.log(`UI Date: ${uiDate}`);
    console.log(`Current Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }



  async validateRecordCreationDate(): Promise<void> {
    const raw = (await this.RecordCreationDateFirstRow.textContent())?.trim() || '';

    console.log(`Raw UI Date: ${raw}`);

    // Extract only date part (dd/mm/yyyy)
    const uiDate = raw.split(' ')[0];

    // Get current date in same format (dd/mm/yyyy)
    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')
      }/${today.getFullYear()}`;

    console.log(`UI Date: ${uiDate}`);
    console.log(`Current Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }





  async scrollToEmailToFilterInput(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.emailToFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.emailCCFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.emailCCFirstRow.isVisible()) {
      await this.emailCCFirstRow.click();
    } else {
      throw new Error('Status filter not found after scrolling with ArrowRight');
    }
  }


  async getEmailCCFilter(): Promise<string> {
    const statusFilter = await this.emailCCFirstRow.innerText();
    console.log(`emailCC Filter in Grid: ${statusFilter}`); // Debug log  
    return statusFilter;
  }


  async verifyEmailCCFilter(expectedEmailCC: string): Promise<void> {
    const actualEmailCC = await this.getEmailCCFilter();
    expect(actualEmailCC).toBe(expectedEmailCC);
  }






  /**
  * Enter Equipment Name
  */
  async enterEquipmentName(equipmentName: string): Promise<void> {
    await this.equipmentNameFilterInput.fill(equipmentName);
    this.page.waitForTimeout(3000); // Wait for filter to apply
  }


  async scrollToStatusFilter(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.equipmentNameFilter.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.statusFilterFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.statusFilterFirstRow.isVisible()) {
      await this.statusFilterFirstRow.click();
    } else {
      throw new Error('Status filter not found after scrolling with ArrowRight');
    }
  }



  async getStatusFilter(): Promise<string> {
    const statusFilter = await this.statusFilterFirstRow.innerText();
    console.log(`Status Filter in Grid: ${statusFilter}`); // Debug log  
    return statusFilter;
  }

  async verifyStatusFilter(expectedStatus: string): Promise<void> {
    const actualStatus = await this.getStatusFilter();
    expect(actualStatus).toBe(expectedStatus);
  }


  // verify created Date 
  async verifyCreatedDateTime(): Promise<void> {

    const raw = (await this.RecordCreationDateFirstRow.textContent())?.trim() || '';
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




  async verifyCurrentDateTime(
    locator: Locator,
    fieldName: string,
    allowedMinutes = 5
  ): Promise<void> {

    await locator.waitFor({ state: 'visible' });

    const raw = (await locator.textContent())?.trim() || '';
    console.log(`🕒 [${fieldName}] Raw Created DateTime: ${raw}`);

    if (!raw) {
      throw new Error(`❌ [${fieldName}] DateTime text is empty`);
    }

    // Example: "25/06/2026 02:01 pm"
    const [datePart, timePart, meridian] = raw.split(' ');

    let [hours, minutes] = timePart.split(':').map(Number);

    if (meridian?.toLowerCase() === 'pm' && hours !== 12) hours += 12;
    if (meridian?.toLowerCase() === 'am' && hours === 12) hours = 0;

    const [day, month, year] = datePart.split('/').map(Number);

    const uiDateTime = new Date(year, month - 1, day, hours, minutes);
    const now = new Date();

    console.log(`🕒 [${fieldName}] UI DateTime: ${uiDateTime}`);
    console.log(`🕒 [${fieldName}] System DateTime: ${now}`);

    const diffInMinutes =
      Math.abs(now.getTime() - uiDateTime.getTime()) / (1000 * 60);

    console.log(`🕒 [${fieldName}] Difference in minutes: ${diffInMinutes}`);

    expect(diffInMinutes).toBeLessThanOrEqual(allowedMinutes);
  }








}
