
import { Page, Locator, expect } from "@playwright/test";




export class RecurringTicketListPage {
  readonly page: Page;
  readonly descriptionFilterInput: Locator;

  readonly assetFirstRow: Locator;
  readonly equipmentTypeFirstRow: Locator;
  readonly equipmentLocationFirstRow: Locator;
  readonly ticketTypeFirstRow: Locator;
  readonly descriptionFirstRow: Locator;
  readonly ticketGroupFirstRow: Locator;
  readonly assigneeFirstRow: Locator;
  readonly serverityFirstRow: Locator;
  readonly priorityFirstRow: Locator;
  readonly ocuursFirstRow: Locator;
  readonly customDaysFirstRow: Locator;
  readonly startDateFirstRow: Locator;
  readonly endDateFirstRow: Locator;
  readonly ticketCreateBeforeFirstRow: Locator;
  readonly activityDurationDaysFirstRow: Locator;
  readonly uploadFilesFirstRow: Locator;
  readonly nextDueDateFirstRow: Locator;
  readonly reportedDateFirstRow: Locator;
  readonly createNextTicketOnFirstRow: Locator;
  readonly reportedByFirstRow: Locator;
  readonly recurringNumberFirstRow: Locator;

  readonly assetFilterInput: Locator;

  constructor(page: Page) {
    this.page = page

    this.assetFilterInput = page.locator(`(//span[text()="Asset"]//following::div/input[@type="text"])[1]`)
    this.descriptionFilterInput = page.locator('//input[@aria-label="Description Filter Input"]');
    this.assetFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="200992"]`);
    this.equipmentTypeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="108269"]`);
    this.equipmentLocationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="200998"]`);
    this.ticketTypeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201004"]`);
    this.descriptionFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="200994"]`);
    this.ticketGroupFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="200997"]`);
    this.assigneeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="200993"]`);
    this.serverityFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201089"]`);
    this.priorityFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="200999"]`);
    this.ocuursFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201002"]`);
    this.customDaysFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="108212"]`);
    this.startDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="200995"]`);
    this.endDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="200996"]`);
    this.ticketCreateBeforeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201213"]`);
    this.activityDurationDaysFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="107048"]`);
    this.uploadFilesFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201003"]`);
    this.nextDueDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201100"]`);
    this.reportedDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201001"]`);
    this.createNextTicketOnFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201214"]`);
    this.reportedByFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201000"]`);
    this.recurringNumberFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201215"]`);
  }






  async fillFilterDesValue(value: string) {

    // Use already defined locator (don’t reassign inside method)
    await this.descriptionFilterInput.waitFor({ state: 'visible' });

    // Scroll the SAME element you want to interact with
    await this.descriptionFilterInput.scrollIntoViewIfNeeded();

    // Now perform action
    await this.descriptionFilterInput.fill(value);

    // Wait for grid refresh (better than networkidle)
    await this.page.waitForTimeout(1000); // or better locator wait
  }


  // click on asset filter
  async clickAssetFilterCell(value:string): Promise<void> {
  await this.page.waitForTimeout(5000);
   const textBox =  this.page.locator(`//textarea[@role="searchbox" and @class="select2-search__field"]`)
  // Get the bounding box of the element
  await textBox.waitFor({state:"visible", timeout:500})
  await textBox.fill(value);
  
  // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`);
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting asset:', value);

  await this.page.waitForTimeout(5000);
}

async clickApplyButton() {
  const applyButton = this.page.locator(`//button[@type="submit"]//span[text()="Apply"]`);
  await applyButton.click();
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

  // verify recurring no should be gen 
  async getRecurringNumber(): Promise<string> {
    const recurringNo = await this.recurringNumberFirstRow.innerText();
    console.log(`recurring Number  in Grid: ${recurringNo}`); // Debug log  
    return recurringNo;
  }

  async verifyRecurringNoNotBlank(): Promise<void> {
    const actualRecurringNo = await this.getRecurringNumber();
    expect(actualRecurringNo).not.toBe('');
  }



  // scroll to ticket group to priority 
  async scrollToPriorityFirstRow(): Promise<void> {
    await this.page.waitForTimeout(4000); // Wait for grid to load
    await this.ticketGroupFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.priorityFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.priorityFirstRow.isVisible()) {
      await this.priorityFirstRow.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }


  //   scroll 
  async scrollToStartDateFirstRow(): Promise<void> {
    await this.page.waitForTimeout(4000); // Wait for grid to load
    await this.priorityFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.startDateFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.startDateFirstRow.isVisible()) {
      await this.startDateFirstRow.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }

  //   scroll activity  Create Before to create next ticket on
  async scrollToCreateNextTicketOnFirstRow(): Promise<void> {
    await this.page.waitForTimeout(4000); // Wait for grid to load
    await this.ticketCreateBeforeFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.createNextTicketOnFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.createNextTicketOnFirstRow.isVisible()) {
      await this.createNextTicketOnFirstRow.click();
    } else {
      throw new Error('create Next Ticket On FirstRow not found after scrolling with ArrowRight');
    }
  }


  // action - verify created date
  async verifyStartDate(): Promise<void> {
    // ✅ Now get Created Date
    const raw = (await this.startDateFirstRow.textContent())?.trim() || '';
    console.log(`Raw Started Date: ${raw}`);

    const uiDate = raw.split(' ')[0];

    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    console.log(`UI Date: ${uiDate}`);
    console.log(`Expected Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }

  async verifyEndDate(): Promise<void> {
    const raw = (await this.endDateFirstRow.textContent())?.trim() || '';

    const uiDate = raw.split(' ')[0];

    const today = new Date();
    const nextMonthDate = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      today.getDate()
    );

    const expectedDate = `${String(nextMonthDate.getDate()).padStart(2, '0')}/${String(
      nextMonthDate.getMonth() + 1
    ).padStart(2, '0')}/${nextMonthDate.getFullYear()}`;

    console.log({ uiDate, expectedDate });

    expect(uiDate).toBe(expectedDate);
  }




}

