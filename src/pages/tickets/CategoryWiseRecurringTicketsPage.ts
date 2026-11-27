import { Locator, Page, expect } from "@playwright/test"
import { FormHelper } from "utils/FormHelper";

export class CategoryWiseRecurringTicketsPage {
  readonly page: Page;
  readonly formHelper: FormHelper;
  readonly issueTypeDropdown: Locator;
  readonly equipmentTypeDropdown: Locator;
  readonly equipmentLocationDropdwon: Locator;
  readonly ticketGroupdropdown: Locator;
  readonly assignedToDropdown: Locator;
  readonly priorityDropdown: Locator;
  readonly serverityDropdwon: Locator;
  readonly description: Locator;
  readonly occursDropdwon: Locator;
  readonly ticketScheduleBasedOnDropdoown: Locator;
  readonly uploadFilesButton: Locator;
  readonly createTicketBeforeDropdown: Locator;
  readonly startScheduleAfterDays: Locator;
  readonly activityDurationDays: Locator;

  // Create Next Ticket On Completion
  readonly asPerCreationDateRadioButton: Locator;
  readonly asPerCompletionDateRadioButton: Locator;
  readonly saveButton: Locator;
  private uniqueDesc: string = '';


  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);
    this.issueTypeDropdown = page.locator(`xpath = //label[text() = "Issue Type"]/following::textarea[1]`)
    this.equipmentTypeDropdown = page.locator(`xpath = //label[text() = "Equipment Type"]/following::textarea[1]`)
    this.equipmentLocationDropdwon = page.locator(`xpath = //div[@data-control-id="107220"]//label[text() = "Equipment Location"]/following::textarea[1]`)
    this.ticketGroupdropdown = page.locator(`xpath = //label[text() = "Ticket Group"]/following::span[1]`)
    // this.assignedToDropdown = page.locator(`xpath = //label[text() = "Assigned to"]/following::span[1]`)
    // this.assignedToDropdown = page.locator(`xpath = //label[text()="Assigned to"]/following::span[contains(@class,"select2-selection")][1]`)
    this.assignedToDropdown = page.locator(`xpath = //label[text()="Assigned to"]/following::span[contains(@aria-controls,"select2-assignee-s1-container")]`)
    this.priorityDropdown = page.locator(`xpath = //label[text() = "Priority"]/following::span[1]`)
    this.serverityDropdwon = page.locator(`xpath =//label[text() = "Severity"]/following::span[1] `)
    this.description = page.locator(`xpath = //textarea[@name="description"]`)
    this.occursDropdwon = page.locator(`xpath = //label[text() = "Occurs"]/following::span[1]`)
    this.ticketScheduleBasedOnDropdoown = page.locator(`xpath = //label[text() = "Ticket Schedule Based On"]/following::span[1]`)
    this.createTicketBeforeDropdown = page.locator(`xpath = //label[text()="Create Ticket before"]/following::span[contains(@class,"select2-selection")][1]`)
    this.startScheduleAfterDays = page.locator(`xpath = //input[@name="startScheduleAfter"]`)
    this.activityDurationDays = page.locator(`xpath = //input[@name="gracePeriodAfter"]`)
    // this.asPerCreationDateRadioButton = page.locator(`xpath = //label[text()="As per Creation date"]`)
    // this.asPerCompletionDateRadioButton = page.locator(`xapth = //label[text()="As per Completion date"]`)
    this.asPerCreationDateRadioButton = page.getByLabel('As per Creation date')
    this.asPerCompletionDateRadioButton = page.getByText('As per Completion date')
    // this.saveButton = page.locator(`xpath = //button[@type="submit"  and @class="btn btn-primary" and .//i[@class="fas fa-save me-2"] and .//span[@class="indicator-label" and text()="Save"]]`)
    this.saveButton = page.locator("form[class='form'] button[type='submit']")

    this.uploadFilesButton = page.locator(`xpath = //a[text() = "Attach files"]`)
  }

  // write action 


  /**
   * This method generates a unique description using the current timestamp and returns it.
   * @returns 
   */
  async getUniqueDescription(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDesc = `AUTO${timestamp}`;
    return this.uniqueDesc;
  }



  async gotoCategoryTickets(): Promise<void> {
    console.log('📧 Navigating to Category Ticket List Page...');

    await this.page.goto('/CategoryWiseRecurringTickets', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    const heading = this.page.locator('//h3[text() = "Category Wise Recurring Tickets"]').first();
    await heading.waitFor({ state: 'visible', timeout: 20000 });

    console.log('   ✅Category Wise Ticket List loaded');
  }


  //       // issue type
  async selectIssueTypeDropdown(value: string): Promise<void> {
    // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
    await this.issueTypeDropdown.waitFor({ state: 'visible', timeout: 10000 })
    await this.issueTypeDropdown.click();
    await this.page.waitForTimeout(500);
    await this.issueTypeDropdown.press('Space');
    await this.page.waitForTimeout(300);
    await this.issueTypeDropdown.fill(value);
    await this.page.waitForTimeout(500)
    // await this.page.locator(`xpath=(//span[text()="${value}"])[1]`).click();
    // ✅ Use value instead of locator
    // const modal = this.page.locator('div[role="dialog"]');

    const option = await this.page.locator(`span:has-text("${value}")`).first();
    // const option = this.page.locator(`//span[text()="${value}"]`).first();

    // await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();
    // Click outside
    await this.page.locator('body').click();
  }


  // // equipmentTypeDropdown
  //  async selectEquipmentTypeDropdown(value: string): Promise<void> {

  //     console.log('Selecting Equipment Type Dropdown:', value);

  //     await this.equipmentTypeDropdown.waitFor({ state: 'visible' });
  //     await this.equipmentTypeDropdown.click();

  //     // Search box inside dropdown
  //     const searchbox = this.page.locator('//input[@role="searchbox"]');
  //     await searchbox.waitFor({ state: 'visible' });
  //     await searchbox.fill(value);

  //     // Select option
  //     const option = this.page.locator(`//li[contains(text(),"${value}")]`);
  //     await option.waitFor({ state: 'visible', timeout: 5000 });
  //     await option.click();

  //     console.log('After Selecting Equipment Type Dropdown:', value);

  //     // Click outside
  //     await this.page.locator('body').click();
  // }

  // 

  //   select equipment location
 
  async selectEquipmentTypeDropdown(value: string): Promise<void> {
    // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
    await this.equipmentTypeDropdown.waitFor({ state: 'visible', timeout: 10000 })
    await this.equipmentTypeDropdown.click();
    await this.page.waitForTimeout(500);
    await this.equipmentTypeDropdown.press('Space');
    await this.page.waitForTimeout(300);
    await this.equipmentTypeDropdown.fill(value);
    await this.page.waitForTimeout(500)
    // await this.page.locator(`xpath=(//span[text()="${value}"])[1]`).click();
    // ✅ Use value instead of locator
    // const modal = this.page.locator('div[role="dialog"]');

    const option = await this.page.locator(`span:has-text("${value}")`).first();
    // const option = this.page.locator(`//span[text()="${value}"]`).first();

    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();
    await this.page.locator('body').click();
  }



  //  // equipment Location Dropdown
  //  async selectEquipmentLocationDropdown(value: string): Promise<void> {

  //     console.log('Selecting Equipment Location Dropdown:', value);

  //     await this.equipmentLocationDropdwon.waitFor({ state: 'visible' });
  //     await this.equipmentLocationDropdwon.click();

  //     // Search box inside dropdown
  //     const searchbox = this.page.locator('//input[@role="searchbox"]');
  //     await searchbox.waitFor({ state: 'visible' });
  //     await searchbox.fill(value);

  //     // Select option
  //     const option = this.page.locator(`//li[contains(text(),"${value}")]`);
  //     await option.waitFor({ state: 'visible', timeout: 5000 });
  //     await option.click();

  //     console.log('After Selecting Equipment Location Dropdown:', value);

  //     // Click outside
  //     await this.page.locator('body').click();
  // }


  //   select equipment location


  async selectEquipmentLocationDropdown(value: string): Promise<void> {
    await this.equipmentLocationDropdwon.waitFor({ state: 'visible', timeout: 10000 });
    await this.equipmentLocationDropdwon.scrollIntoViewIfNeeded();
    await this.equipmentLocationDropdwon.click();
    await this.equipmentLocationDropdwon.fill(value);

    const option = this.page.getByText(value, { exact: true }).last();
    await option.waitFor({ state: 'visible', timeout: 10000 });
    await option.click();
    await this.equipmentLocationDropdwon.press('Escape');
  }



  // select Ticket Group Dropdown
  async selectTicketGroupDropdown(value: string): Promise<void> {

    console.log('Selecting Equipment Location Dropdown:', value);

    await this.ticketGroupdropdown.waitFor({ state: 'visible' });
    await this.ticketGroupdropdown.click();

    // Search box inside dropdown
    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible' });
    await searchbox.fill(value);

    // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting Equipment Location Dropdown:', value);

    // Click outside
    await this.page.locator('body').click();
  }


  // // assignedToDropdown
  // async selectAssignedToDropdown(value: string): Promise<void> {

  //   console.log('Selecting Ticket Assigned to Dropdown:', value);

  //   await this.assignedToDropdown.waitFor({ state: 'visible' });
  //   await this.assignedToDropdown.click();

  //   // Search box inside dropdown
  //   const searchbox = this.page.locator('//input[@role="searchbox"]');
  //   await searchbox.waitFor({ state: 'visible' });
  //   await searchbox.fill(value);

  //   // Select option
  //   const option = this.page.locator(`//li[contains(text(),"${value}")]`);
  //   await option.waitFor({ state: 'visible', timeout: 5000 });
  //   await option.click();

  //   console.log('After Selecting Assigned to:', value);

  //   // Click outside
  //   await this.page.locator('body').click();
  // }

  //   // Select Assignee To
  // async selectAssignedToDropdown(value: string): Promise<void> {
  //   if (!value) return;
  //   console.log('Selecting the Assignee value :', value)
  //   await this.formHelper.selectByLocator("//select[@name = 'assignee']", value)
  // }//select[@name="assignee"]


  async selectAssignedToDropdown(value: string): Promise<void> {
    if (!value) return;

    console.log('Selecting Assigned To:', value);

    await this.page.waitForSelector('//select[@name="assignee"]', { state: 'attached' });

    await this.formHelper.selectByLocator('//select[@name="assignee"]', value);

    console.log('Selected Assigned To:', value);
  }

  // priorityDropdown
  async selectPriorityDropdown(value: string): Promise<void> {

    console.log('Selecting Priority To Dropdown:', value);

    await this.priorityDropdown.waitFor({ state: 'visible' });
    await this.priorityDropdown.click();

    // Search box inside dropdown
    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible' });
    await searchbox.fill(value);

    // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting Priority  To Dropdown:', value);

    // Click outside
    await this.page.locator('body').click();
  }

  // serverityDropdwon
  async selectServerityDropdwon(value: string): Promise<void> {

    console.log('Selecting Serverity To Dropdown:', value);

    await this.serverityDropdwon.waitFor({ state: 'visible' });
    await this.serverityDropdwon.click();

    // Search box inside dropdown
    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible' });
    await searchbox.fill(value);

    // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting Priority  To Dropdown:', value);

    // Click outside
    await this.page.locator('body').click();
  }

  // description
  async fillDescription(value: string): Promise<void> {
    await this.description.waitFor({ state: 'visible' });
    await this.description.fill(value);

  }

  // occursDropdwon
  async selectOccursDropdwon(value: string): Promise<void> {

    console.log('Selecting occurs To Dropdown:', value);

    await this.occursDropdwon.waitFor({ state: 'visible' });
    await this.occursDropdwon.click();

    // Search box inside dropdown
    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible' });
    await searchbox.fill(value);

    // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting Occurs To Dropdown:', value);

    // Click outside
    await this.page.locator('body').click();
  }

  // Select Occurs
  async selectOccurs(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Occurs Users Value Type:', value);
    await this.formHelper.selectSelect2ByLabel('Occurs', value);
  }

  // ticketScheduleBasedOnDropdoown
  async selectTicketScheduleBasedOnDropdoown(value: string): Promise<void> {

    console.log('Selecting Ticket Schedule Based On Dropdoown', value);

    await this.ticketScheduleBasedOnDropdoown.waitFor({ state: 'visible' });
    await this.ticketScheduleBasedOnDropdoown.click();

    // Search box inside dropdown
    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible' });
    await searchbox.fill(value);

    // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting Ticket Schedule Based On Dropdoown:', value);

    // Click outside
    await this.page.locator('body').click();
  }

  // createTicketBeforeDropdown
  async selectCreateTicketBeforeDropdown(value: string): Promise<void> {

    console.log('Selecting Create Ticket Before On Dropdoown', value);

    await this.createTicketBeforeDropdown.waitFor({ state: 'visible' });
    await this.createTicketBeforeDropdown.click();

    // Search box inside dropdown
    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible' });
    await searchbox.fill(value);

    // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
    await option.waitFor({ state: 'visible' });
    await option.click();

    console.log('After Selecting Create Ticket Before Dropdown:', value);

    // Click outside
    await this.page.locator('body').click();
  }


  // Create next ticket on
  async selectCreateNextTicketON(status: 'As per Completion date' | 'As per Creation date') {
    if (status === 'As per Completion date') {
      await this.asPerCompletionDateRadioButton.check();
    } else {
      await this.asPerCreationDateRadioButton.check();
    }
  };

  // Create Ticket before
  // Select Occurs
  async selectCreateTicketbefore(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Create Ticket before Value Type:', value);
    await this.formHelper.selectByLocator('//select[@name="daysBefore"]', value);
  }

  async fillStartAfterDays(value: string): Promise<void> {
    // if(!value) return;
    console.log('Selecting Start After Days ', value)
    await this.startScheduleAfterDays.fill(value);
  }


  async fillActivityDurationDays(value: string) {
    const input = this.page.locator('//input[@name="gracePeriodAfter"]');

    await input.waitFor({ state: 'visible' });
    await input.scrollIntoViewIfNeeded();

    try {
      await input.fill(value);
    } catch {
      // fallback if UI blocking
      await input.evaluate((el: HTMLInputElement, val) => el.value = val, value);
    }
  }


  //   clcik on save buuton
  async clickSaveButton(): Promise<void> {
    await this.saveButton.waitFor({ state: 'visible' });
    await expect(this.saveButton).toBeEnabled();
    await this.saveButton.click();
  }


  /**
* Verify toast message after saving
* @param expectedTitle 
* @param expectedMessage 
*/
  async verifyToast(expectedTitle: string, expectedMessage: string): Promise<void> {
    // Locate the toast container
    const toast = this.page.locator('.toast.toast-success');
    await expect(toast).toBeVisible();
    await expect(toast.locator('.toast-title')).toHaveText(expectedTitle);
    await expect(toast.locator('.toast-message')).toHaveText(expectedMessage);
    // Optionally log the message for debugging
    const toastMessage = await toast.locator('.toast-message').textContent();
    console.log('Captured toast message:', toastMessage);
    // Optional: verify that the toast disappears after a few seconds
    await expect(toast).toBeHidden({ timeout: 10000 });
  }


}