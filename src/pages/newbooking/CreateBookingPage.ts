import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';
import { ProjectSelectionModal } from './ProjectSelectionModal';

/**
 * PurchaseRequisitionPage
 * -----------------------
 * Handles PR creation form
 */
export class CreateBookingPage {
  readonly page: Page;

  readonly fromDate: Locator;
  readonly ToDate: Locator;
  readonly notes: Locator;
  readonly projectDropdown: Locator;
  readonly taskDropdown: Locator;
  readonly saveButton: Locator;
  readonly notesInputFilter: Locator;
  readonly isThisEquipmentBeingUsedOnAProject: Locator;
  readonly EquipmentToBeReserved: Locator;
  readonly isPickupLocationRequiredToggle: Locator;
  readonly pickupLocation: Locator;
  readonly locationField : Locator;
  readonly billingFrequencyDropdown: Locator;

  // booking details
  readonly bookingDetailsEquipmentType: Locator;
  readonly bookingEquipmentToBeReserved: Locator;
  readonly bookingDetailsNLR: Locator;
  readonly bookingDetailsEquipmentCostCenter: Locator;
  readonly bookingDetailsCostOfEquipment: Locator;


  // Class-level variable to hold the generated description 
  //private uniqueDesc: string = ''; 
  //private uniqueDesc: string = 'auto_1771511286025'; 


  constructor(page: Page) {
    this.page = page;

    this.fromDate = page.locator('xpath=//input[@name="fromDate"]');
    this.ToDate = page.locator('xpath=//input[@name="toDate"]');
    this.notes = page.locator('xpath=//input[@name="notes"]');
    this.projectDropdown = page.locator('xpath=//input[@data-name="projectPlanId"]/following-sibling::input');
    this.taskDropdown = page.locator('xpath=//select[@data-name="tasksId"]/following-sibling::span/span/span');
    this.saveButton = page.locator('xpath=(//button/span[text()="Save"])[1]');
    this.notesInputFilter = page.locator('xpath=//input[@name="notes"]');
    this.isThisEquipmentBeingUsedOnAProject = page.locator(`xpath = //label[text() = "Is this equipment being used on a project?"]/following::span[1]`)
    this.EquipmentToBeReserved = page.locator(`xpath = //input[@class="reservation-popup-control form-control form-control-solid mb-2 reservation"]`)
    this.isPickupLocationRequiredToggle = page.locator(`xpath = //label[@data-control-id="185455"]`);
    this.pickupLocation = page.locator(`xpath = //label[text() = "Pick Up location"]/following::textarea[1]`);
    this.locationField = page.locator(`xpath = //label[text() = "Location"]/following::textarea[1]`)
    this.billingFrequencyDropdown = page.locator(`xpath = //label[text() = "Billing Frequency"]/following::span[1]`);

    // booking details
    this.bookingDetailsEquipmentType = page.locator(`xpath = //div[@data-validate-input="true"]/following::input[@class="reservation-popup-control form-control form-control-solid mb-2 category"]`);
    this.bookingEquipmentToBeReserved = page.locator(`xpath = (//label[text() = "Equipment To Be Reserved"]/following::input[@class="reservation-popup-control form-control form-control-solid mb-2 reservation"][2])`);
    this.bookingDetailsEquipmentCostCenter = page.locator(`xpath = //div[@data-control-id="107963"]//input[@data-name="assetProjectId"]`);
    this.bookingDetailsCostOfEquipment = page.locator(`xpath = //div[@data-control-id="108286"]//input[@name="dailyCostofAsset"]`);
    this.bookingDetailsNLR = page.locator(`xpath = //div[@data-control-id="186244"]//select[@data-label="NLR"]//following::span[@class="select2-selection select2-selection--single form-select form-select-solid input-main"][1]`);

  }




  /**
   * This method generates a unique description using the current timestamp and returns it.
   * @returns 
   */
  async getUniqueDescription(): Promise<string> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    const uniqueDesc = `AUTO${timestamp}`;
    console.log('Generated unique description:', uniqueDesc); // Log the generated description for debugging
    return uniqueDesc
  }

  /**
   * Select dates using offsets
   */
  // async selectCurrentDates(): Promise<void> {
  //   const today = getDateWithOffset(0);
  //   const nextWeek = getDateWithOffset(1);
  //   await this.fromDate.fill(today);
  //   await this.ToDate.fill(nextWeek);
  // }

  //  async selectNextWeekDates(): Promise<void> {

  //   const nextWeek = getDateWithOffset(1);

  //   await this.ToDate.fill(nextWeek);
  // }

  async getLocationValue(): Promise<string> {
    return await this.locationField.inputValue();
}

  async clcikEquipmentToBeReserved(value: string): Promise<void> {
    await this.page.waitForTimeout(2000);
    await this.EquipmentToBeReserved.click();
    await this.page.waitForTimeout(10000);

    const searchBox = this.page.locator(`//input[@id="searchBar" and @placeholder="Search..."]`)
    await searchBox.waitFor({ state: 'visible', timeout: 5000 });
    await searchBox.fill(value);
    await this.page.waitForTimeout(3000);

    const firstRow = this.page.locator(`//td[@role="gridcell"]//span[text() = ${value}]`).first();
    await firstRow.waitFor({ state: 'visible', timeout: 5000 });
    await firstRow.click();
    await this.page.waitForTimeout(2000);
  }

  async selectDates() {
    const today = new Date();

    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7); // 👉 next week

    const format = (date: Date) => {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    const fromDate = format(today);
    const toDate = format(nextWeek);

    console.log("from Date:", fromDate);
    console.log("to Date:", toDate);

    await this.fromDate.fill(fromDate);
    await this.page.waitForTimeout(2000);
    await this.ToDate.fill(toDate);

    // Click anywhere on page to close calendar
    await this.page.click('body');
  }

  /**
     * Enter Notes
     */
  async enterNotes(notes: string): Promise<void> {
    await this.notes.fill(notes);
  }

  //  // // verify isThisEquipmentBeingUsedOnAProject 
  async getIsthiEequipmentBeingUsedOnaProject(): Promise<string> {
    const value = await this.isThisEquipmentBeingUsedOnAProject.textContent();
    console.log(`Pre-filled Scrap Is this equipment being used on a project? value: ${value}`)
    return value?.trim() || '';
  }
  async verifyPreFilledIsthiEequipmentBeingUsedOnaProject(expected: string): Promise<void> {
    const actual = await this.getIsthiEequipmentBeingUsedOnaProject();
    expect(actual).toBe(expected);
  }

  /**
   * Select project
   */
  async openProjectSelectionModal(): Promise<ProjectSelectionModal> {
    await this.projectDropdown.click();
    const projectModal = new ProjectSelectionModal(this.page);
    await projectModal.waitForModalToOpen();
    await projectModal.validateModalTitle();
    return projectModal;
  }

  /**
   * Select task
   */
  // async selectTask(strTask: string): Promise<void> {
  //   await this.taskDropdown.click();
  //   // await this.page.locator(`//ul/li[text()="${strTask}"]`).click();
  //   await this.page.locator(`//ul/li[contains(., "${strTask}")]`).first().click();
  // }

  //  async selectTask(strTask: string): Promise<void> {
  //   await this.taskDropdown.click();
  //   // await this.page.locator(`//ul/li[text()="${strTask}"]`).click();
  //    await this.page
  //   .locator(`//li[normalize-space(.)="${strTask}"]`)
  //   .first()
  //   .click();
  // }

  //   async verifyTaskDropdownListFormat(): Promise<void> {

  //     // Open Task dropdown
  //     await this.taskDropdown.click();

  //     // Get visible task options
  //     const options = this.page.locator(
  //         '.select2-results__option:visible'
  //     );

  //     const count = await options.count();

  //     console.log(`Total Task options: ${count}`);

  //     // Format: task name + space + (3 digit number)
  //     const taskPattern = /^.+ \(\d{3}\)$/;

  //     for (let i = 0; i < count; i++) {

  //         const taskValue = (await options.nth(i).textContent())
  //             ?.trim() ?? '';

  //         console.log(`Task ${i + 1}: ${taskValue}`);

  //         expect(
  //             taskValue,
  //             `Invalid task format: "${taskValue}"`
  //         ).toMatch(taskPattern);
  //     }
  // }



  // async verifyTaskDropdownListFormat(): Promise<void> {

  //     // Open Task dropdown
  //     await this.taskDropdown.click();

  //     // Wait for dropdown options to load
  //     await this.page.waitForTimeout(2000);

  //     const options = this.page.locator(
  //         '.select2-results__option:visible'
  //     );

  //     const count = await options.count();

  //     console.log(`Total visible Task options: ${count}`);

  //     // Task format: task name + space + (3 digit number)
  //     const taskPattern = /^.+ \(\d{3}\)$/;

  //     let validTaskCount = 0;

  //     for (let i = 0; i < count; i++) {

  //         const taskValue = (await options.nth(i).textContent())
  //             ?.trim() ?? '';

  //         console.log(`Task option ${i + 1}: "${taskValue}"`);

  //         // Ignore Select2 temporary/loading messages
  //         if (
  //             taskValue === 'Searching…' ||
  //             taskValue === 'Searching...' ||
  //             taskValue === 'Loading...' ||
  //             taskValue === 'Loading…' ||
  //             taskValue === 'No results found'
  //         ) {
  //             console.log(`Skipping non-task option: "${taskValue}"`);
  //             continue;
  //         }

  //         validTaskCount++;

  //         expect(
  //             taskValue,
  //             `Invalid task format: "${taskValue}"`
  //         ).toMatch(taskPattern);

  //         console.log(`✅ Valid task: ${taskValue}`);
  //     }

  //     expect(
  //         validTaskCount,
  //         'No actual task options were found in the dropdown'
  //     ).toBeGreaterThan(0);
  // }


  async verifyTaskDropdownListFormat(): Promise<void> {

    await this.taskDropdown.click();

    await this.page.waitForTimeout(2000);

    const options = this.page.locator(
      '.select2-results__option:visible'
    );

    const count = await options.count();

    console.log(`Total visible Task options: ${count}`);

    // Task format:
    // task name + space + (any number of digits)
    const taskPattern = /^.+ \(\d+\)$/;

    let validTaskCount = 0;

    for (let i = 0; i < count; i++) {

      const taskValue = (await options.nth(i).textContent())
        ?.trim() ?? '';

      console.log(`Task option ${i + 1}: "${taskValue}"`);

      // Ignore Select2 loading messages
      if (
        taskValue === 'Searching…' ||
        taskValue === 'Searching...' ||
        taskValue === 'Loading...' ||
        taskValue === 'Loading…' ||
        taskValue === 'No results found'
      ) {
        console.log(`Skipping non-task option: "${taskValue}"`);
        continue;
      }

      validTaskCount++;

      expect(
        taskValue,
        `Invalid task format: "${taskValue}"`
      ).toMatch(taskPattern);

      console.log(`✅ Valid task: ${taskValue}`);
    }

    expect(
      validTaskCount,
      'No actual task options were found in the dropdown'
    ).toBeGreaterThan(0);
  }


  // verifySelectedTaskValue
  async selectTask(strTask?: string): Promise<void> {
    await this.taskDropdown.click();

    if (strTask) {
      const option = this.page.locator(`//li[normalize-space(.)="${strTask}"]`).first()
      await option.waitFor({ state: 'visible', timeout: 5000 });
      await option.click();
    } else {
      await this.page.locator('li:visible').first().click();
    }
  }

  // verifySelectedTaskValue
  async verifySelectedTaskValue(expectedTaskName: string): Promise<void> {
    // const selectedValue = this.page.locator(
    //     '.modal.show .select2-selection__rendered'
    // );

    // const selectedValue = this.page.locator(
    //   '//div[text() = "Task"]//following::span[@class="select2-selection select2-selection--single form-select form-select-solid input-main select2-selection--clearable"][1]'
    // );
    const selectedValue = this.page.locator('//div[text()="Task"]//following::span[contains(@class,"select2-selection__rendered")][1]');

    await expect(selectedValue).toBeVisible({ timeout: 10000 });
    const actual = ((await selectedValue.textContent()) ?? '').trim().replace(/^×/, '').trim();
    console.log(`Expected Task: ${expectedTaskName}`);
    console.log(`Selected Task: ${actual}`);
    // If expectedTaskName already contains the task code, compare exact value. 
    if (/\(\d+\)$/.test(expectedTaskName.trim())) {
      expect(actual).toBe(expectedTaskName.trim()); return;

    }
    // Otherwise verify: Task Name + numeric code 
    const escapedTaskName = expectedTaskName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const taskPattern = new RegExp(`^${escapedTaskName} \\(\\d+\\)$`);
    expect(actual).toMatch(taskPattern);
  }

  // pickup location
  async selectPickUpLocation(location: string): Promise<void> {
    if (!location) return;

    console.log('Selecting Pick Up Location:', location);
    const input = this.pickupLocation.first();

    await input.waitFor({ state: 'visible', timeout: 10000 });
    await input.click();
    await input.fill('');
    await this.page.waitForTimeout(250);
    await input.press('Space');
    await this.page.waitForTimeout(300);
    await input.fill(location);
    await this.page.waitForTimeout(500);

    const optionMatchers = [
      this.page.locator(`li:has-text("${location}")`),
      this.page.locator(`text=${location}`).filter({ has: this.page.locator('li') }).first(),
      this.page.locator('div[role="option"]').filter({ hasText: location }).first(),
      this.page.locator('.ag-row').filter({ hasText: location }).first(),
      this.page.locator(`//li[contains(normalize-space(.), "${location}")]`).first()
    ];

    let selected = false;

    for (const candidate of optionMatchers) {
      const count = await candidate.count().catch(() => 0);
      if (!count) continue;

      const option = candidate.first();
      const visible = await option.isVisible({ timeout: 1500 }).catch(() => false);
      if (!visible) continue;

      await option.click();
      selected = true;
      break;
    }

    if (!selected) {
      await this.page.keyboard.press('ArrowDown');
      await this.page.keyboard.press('Enter');
    }

    console.log('After Selecting Pick Up Location:', location);
    await this.page.waitForTimeout(500);
  }

  







  async selectBillingFrequency(value: string): Promise<void> {

    console.log('Selecting Users Time zone:', value);
    const billingfre = await this.page.locator(`//label[text() = "Billing Frequency"]/following::span[1]`)
    await billingfre.waitFor({ state: 'visible' });
    await billingfre.click();

    // Search box inside dropdown
    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible' });
    await searchbox.fill(value);

    // Select option
    const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting time zone:', value);

    // Click outside
    await this.page.locator('body').click();
  }

  // =========================
  // ✅ TOGGLES (SMART)
  // =========================
  async setToggle(toggle: Locator, value: boolean) {
    const isChecked = await toggle.isChecked();
    if (isChecked !== value) {
      await toggle.click();
    }
  }

  async enableisPickupLocationRequiredToggle() {
    await this.setToggle(this.isPickupLocationRequiredToggle, true);
  }





  /**
   * Save PR
   */
  async save(): Promise<void> {
    await this.saveButton.click();
    //await this.page.waitForTimeout(10000); // Wait for save to complete
    // await this.verifyToast('Done!', 'Information has been saved successfully');
  }

  async verifyToast(expectedTitle: string, expectedMessage: string): Promise<void> {
    // Locate the toast container
    const toast = this.page.locator('.toast.toast-success');

    // Wait until the toast is visible
    await expect(toast).toBeVisible();

    // Verify the title
    await expect(toast.locator('.toast-title')).toHaveText(expectedTitle);

    // Verify the message
    await expect(toast.locator('.toast-message')).toHaveText(expectedMessage);

    // Optionally log the message for debugging
    const toastMessage = await toast.locator('.toast-message').textContent();
    console.log('Captured toast message:', toastMessage);

    // Optional: verify that the toast disappears after a few seconds
    await expect(toast).toBeHidden({ timeout: 10000 });
  }


  // booking details
   async verifyPreFilledNLRDropdown(expected: string): Promise<void> {
    await expect(this.bookingDetailsNLR).toBeVisible({ timeout: 10000 });

    const actualValue = (await this.bookingDetailsNLR.textContent())
        ?.trim() ?? '';

    // Remove × from expected value
    const expectedValue = expected
        .replace(/^×/, '')
        .trim();

    console.log(`Pre-filled NLR List Scope: ${actualValue}`);
    console.log(`Expected NLR List Scope: ${expectedValue}`);

    expect(actualValue).toBe(expectedValue);
}

async verifyBookingDefaultValues(): Promise<void> {
    const fields = [
        {
            name: 'Equipment Type',
            locator: this.bookingDetailsEquipmentType
        },
        {
            name: 'Equipment To Be Reserved',
            locator: this.bookingEquipmentToBeReserved
        },
        {
            name: 'Equipment Cost Center',
            locator: this.bookingDetailsEquipmentCostCenter
        }
    ];

    for (const field of fields) {
        await expect(field.locator).toBeVisible({ timeout: 30000 });

        const value = await field.locator.inputValue();

        console.log(`${field.name} default value: ${value}`);

        expect(
            value.trim(),
            `${field.name} should be populated by default`
        ).not.toBe('');
    }
}


//verify pre-filled value
async getValue(locator: Locator): Promise<string> {
    const value = await locator.inputValue();
    console.log(`🔍 Value: ${value}`);
    return value.trim();
}

async verifyDefaultValue(locator: Locator, fieldName: string): Promise<void> {
    const actual = await this.getValue(locator);

    console.log(`✅ Verifying ${fieldName}`);

    if (actual !== '') {
        console.log(`✔️ PASSED: ${fieldName} is populated by default | Actual: "${actual}"`);
    } else {
        console.log(`❌ FAILED: ${fieldName} is blank`);
    }

    expect(actual, `${fieldName} should be populated by default`).not.toBe('');
}







}
