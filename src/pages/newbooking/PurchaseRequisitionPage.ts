import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';
import { ProjectSelectionModal } from './ProjectSelectionModal';
import { FormHelper } from 'utils/FormHelper';

/**
 * PurchaseRequisitionPage
 * -----------------------
 * Handles PR creation form
 */
export class PurchaseRequisitionPage {
  readonly page: Page;
  readonly formHelper: FormHelper

  readonly requestTypeDropdown: Locator;
  readonly locationDropdown: Locator;
  readonly requiredDateInput: Locator;
  readonly requiredUntilInput: Locator;
  readonly requestedForDropdown: Locator;
  readonly equipmentTypeDropdown: Locator;
  readonly quantityInput: Locator;
  readonly projectDetailsHeading: Locator;
  readonly IsthisEequipmentBeingUsedOnaProject: Locator;

  readonly projectDropdown: Locator;
  readonly taskDropdown: Locator;
  readonly saveButton: Locator;
  // row locator
  readonly requisitionNumberLabel: Locator;
  readonly descriptionInput: Locator;
  readonly descriptionFilter: Locator;
  readonly descriptionColumnHeader: Locator;
  readonly descriptionInputFilter: Locator;
  readonly requestedForFirstRow: Locator;
  readonly locationFirstRow: Locator;
  readonly descriptionFirstRow: Locator;
  readonly requisitionNoFirstRow: Locator;
  readonly totalAmountFirstRow: Locator;
  readonly statusFirstRow: Locator;
  readonly requestedOnDateFirstRow: Locator;
  readonly IsthisEequipmentBeingUsedOnaProjectFirstRow: Locator;
  readonly createdByFirstRow: Locator;
  readonly createdDateFirstRow: Locator;
  readonly indirectTaskFirstRow: Locator;
  readonly indirectProjectTaskFirstRow: Locator;
  readonly bulkUploadPRLineItemsFirstRow: Locator;
  readonly requiredDateFirstRow: Locator;
  readonly requiedUntilFirstRow: Locator;
  readonly costCentre : Locator;



  // Class-level variable to hold the generated description 
  private uniqueDesc: string = '';
  //private uniqueDesc: string = 'auto_1771511286025'; 




  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);


    this.requestTypeDropdown = page.locator(`xpath = //label[text() = "Request Type"]/following::span[1]`)
    this.requiredDateInput = page.locator('xpath=//input[@name="requiredDate"]');
    this.requiredUntilInput = page.locator('xpath=//input[@name="requestedToDate"]');
    this.requestedForDropdown = page.locator('xpath=//label[text()="Requested For"]/following::span[1]/span/span/span');
    // this.equipmentTypeDropdown = page.locator('xpath=//label[text()="Equipment Type"]/following::textarea[1]');
    this.equipmentTypeDropdown = page.locator('xpath=//div[@data-control-id="106659"]//label[text() = "Equipment Type"]/following::textarea[1]');
    // this.locationDropdown = page.locator(`xpath=//label[text()="Location"]/following::textarea[1]`);
    this.locationDropdown = page.locator(`xpath = //div[@data-control-id="100429"]//label[text() = "Location"]/following::textarea[@autocomplete = "off"][1]`)
    this.descriptionInput = page.locator('xpath=//input[@name="description"]');
    this.quantityInput = page.locator('xpath=(//input[@data-name="quantity"])[2]');
    this.projectDetailsHeading = page.locator(`xpath = //label[text() = "Project Details"]`)
    this.IsthisEequipmentBeingUsedOnaProject = page.locator(`xpath = //label[text()="Is this equipment being used on a project?"]/following::span[1]`)
    this.projectDropdown = page.locator('xpath=//div[text()="Project(s)"]/following::input[3]');
    // this.projectDropdown = page.locator('//input[contains(@data-control-json,"projectPlanId")]/parent::div');
    this.taskDropdown = page.locator('xpath=//div[text()="Task"]/following::span[3]');
    this.saveButton = page.locator('xpath=(//button/span[text()="Save"])[1]');
    // this.requisitionNumberLabel = page.locator('xpath=(//span[text()="Requisition No"]/following::div[@aria-colindex="17"])[2]');
    //  this.requisitionNumberLabel = page.locator('xpath=//div[@row-index = "0"]//div[@col-id="102975"]');
    // this.descriptionFilter = page.locator('xpath=(//span[text()="Description"]/following::div[@aria-colindex="10"])[2]');
    // this.descriptionColumnHeader = page.locator('xpath=//span[text()="Description"]');
    // // this.locationFilter = page.locator('xpath=(//span[text()="Location"]/following::div[@aria-colindex="6"])[2]');
    // this.descriptionInputFilter = page.locator('xpath=//input[@aria-label="Description Filter Input"]');
    // this.descriptionFirstRow = page.locator('xpath=(//span[text()="Description"]/following::div[@aria-colindex="10"])[1]');
    // this.RequisitionFirstRow = page.locator('xpath=(//span[text()="Requisition No"]/following::div[@aria-colindex="17"])[2]');

    this.requiredDateFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="100432"]`);
    this.requiedUntilFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="107065"]`);
    this.requisitionNumberLabel = page.locator('xpath=//div[@row-index = "0"]//div[@col-id="102975"]');
    this.descriptionFilter = page.locator('xpath=//div[@row-index = "0"]//div[@col-id="100431"]');
    this.descriptionColumnHeader = page.locator('xpath=//span[text()="Description"]');
    this.descriptionInputFilter = page.locator('xpath=//input[@aria-label="Description Filter Input"]');
    this.descriptionFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100431"]');
    this.requisitionNoFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102975"]');
    this.totalAmountFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="103417"]')
    this.locationFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100429"]');
    this.statusFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102977"]');
    this.requestedForFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="100430"]`)
    this.requestedOnDateFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="100428"]`)
    this.createdByFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="201236"]`)
    this.IsthisEequipmentBeingUsedOnaProjectFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="107919"]`)
    this.indirectTaskFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="107067"]`)
    this.indirectProjectTaskFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="107067"]`)
    this.createdDateFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="201237"]`)
    this.bulkUploadPRLineItemsFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id="107281"]`)
    this.costCentre = page.locator(`//label[text() = "Cost Centre"]/following::span[1]`)

    // col-id="102977"
  }

  // select request type
  // async selectRequestType(value : string) {
  //   await this.requestTypeDropdown.waitFor({state : 'visible'})
  //   await this.requestTypeDropdown.click();

  //   const searchbox = this.page.locator('//input[@role="searchbox" and @aria-label="Search"]')
  //   await searchbox.isVisible();
  //   await searchbox.fill(value);
  //   await this.page.waitForTimeout(500)
  //   const option = this.page.locator(`//li[text()="${value}"][1]`);
  //   await option.waitFor({ state: 'visible'});
  //   await option.click();

  //   console.log('After Selecting request type:', value);
  //   await this.page.locator('body').click();
  // }


  async selectRequestType(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Scrap Value Type:', value);
    await this.formHelper.selectByLocator('//select[@name="requisitionTypeId"]', value);
  }

   async selectRequestTType(value: string): Promise<void> {
    console.log('Selecting Users CurrencyType:', value);
    const requestTypeDropdown = this.page.locator('//label[text() = "Request Type"]/following::span[1]')
    await requestTypeDropdown.waitFor({ state: 'visible' })
    await requestTypeDropdown.click()
    // await currency.click();
    const searchbox = this.page.locator('//input[@role="searchbox" and @aria-label="Search"]')
    await searchbox.isVisible();
    await searchbox.fill(value);
    await this.page.waitForTimeout(500)
    const option = this.page.locator(`//li[text()="${value}"][1]`);
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    console.log('After Selecting Users requestType:', value);
    await this.page.locator('body').click();

  }

  // verify the request Type this is autofillment
  //   async getPreFilledRequestType(): Promise<string> {
  //   const selectedOption = await this.requestTypeDropdown.locator('option[selected]').innerText();
  //   console.log(`Pre-filled Scrap Request Type value: ${selectedOption}`);
  //   return selectedOption.trim();
  // }

   

  async getPreFilledRequestType(): Promise<string> {
    const value = await this.requestTypeDropdown.textContent();
    console.log(`Pre-filled Scrap Request Type value: ${value}`)
    return value?.trim() || '';
  }

  async verifyPreFilledRequestType(expected: string): Promise<void> {
    const actual = await this.getPreFilledRequestType();
    expect(actual).toBe(expected);
  }

   async getPreFilledCostCentre(): Promise<string> {
    const value = await this.costCentre.textContent();
    console.log(`Pre-filled Scrap Request Type value: ${value}`)
    return value?.trim() || '';
  }

   async verifyPreFilledCostCentre(expected: string): Promise<void> {
    const actual = await this.getPreFilledCostCentre();
    expect(actual).toBe(expected);
  }

  async getIsthiEequipmentBeingUsedOnaProject(): Promise<string> {
    const value = await this.IsthisEequipmentBeingUsedOnaProject.textContent();
    console.log(`Pre-filled Scrap Is this equipment being used on a project? value: ${value}`)
    return value?.trim() || '';
  }
  async verifyPreFilledIsthiEequipmentBeingUsedOnaProject(expected: string): Promise<void> {
    const actual = await this.getIsthiEequipmentBeingUsedOnaProject();
    expect(actual).toBe(expected);
  }




  /**
   * Select dates using offsets
   */
  async selectDates(requiredDateOffset: number, requiredUntilOffset: number): Promise<void> {
    const today = getDateWithOffset(requiredDateOffset);
    const nextWeek = getDateWithOffset(requiredUntilOffset);
    await this.requiredDateInput.fill(today);
    await this.requiredUntilInput.fill(nextWeek);
  }


  // Select Required Date
  async selectRequiredDates() {
    const today = new Date();

    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const format = (date: Date) => {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    const requiredDate = format(today);
    const requiredUntil = format(tomorrow);

    console.log("Required Date:", requiredDate);
    console.log("Required Until:", requiredUntil);

    await this.requiredDateInput.fill(requiredDate);
    await this.requiredUntilInput.fill(requiredUntil);
    // Click anywhere on page to close calendar.
    await this.page.click('body'); // 👈 click outside
  }

  // Select Requird Future Date
  async selectRequiredFutureDates() {
    const today = new Date();

    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1); // 👉 Required Date

    const dayAfterTomorrow = new Date();
    dayAfterTomorrow.setDate(today.getDate() + 2); // 👉 Required Until

    const format = (date: Date) => {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    const requiredDate = format(tomorrow);
    const requiredUntil = format(dayAfterTomorrow);

    console.log("Required Date (Tomorrow):", requiredDate);
    console.log("Required Until (Next Day):", requiredUntil);

    await this.requiredDateInput.fill(requiredDate);
    await this.requiredUntilInput.fill(requiredUntil);

    // Close calendar
    await this.page.click('body');
  }

  // select 
  async getRequiredDateInput(): Promise<string> {
    await expect(this.requiredDateInput).toBeVisible();

    const requiredDateInput = (await this.requiredDateInput.inputValue()).trim();

    console.log(`📅 requiredDateInput Date (Popup): ${requiredDateInput}`);
    return requiredDateInput;
  }


  // get required Until date
  async getRequiredUntilDateInput(): Promise<string> {
    await expect(this.requiredUntilInput).toBeVisible();

    const requiredUntilInput = (await this.requiredUntilInput.inputValue()).trim();

    console.log(`📅 requiredUntilInput (Popup): ${requiredUntilInput}`);
    return requiredUntilInput;
  }




  async selectRequiredUntilDates(requiredUntilOffset: number): Promise<void> {
    console.log('RequiredUntilOffset:', requiredUntilOffset);
    const nextWeek = getDateWithOffset(requiredUntilOffset);
    console.log('Filling Required Until:', nextWeek);
    await this.requiredUntilInput.fill(nextWeek);

    const filledDate = await this.requiredUntilInput.inputValue();
    console.log('Actual UI Date:', filledDate);
  }


  /**
 * Verify requested for email
 */
  async verifyRequestedFor(email: string): Promise<void> {
    // Locate the <span> element whose text contains the email 
    const emailLocator = this.page.locator(`xpath=//span[contains(text(),"${email}")]`);
    //Assert that the element is visible 
    await expect(emailLocator).toBeVisible();
    // console.log(emailLocator)
  }

  /**
   * Select equipment type
   */
  // async selectEquipmentType(type: string): Promise<void> {
  //   await this.equipmentTypeDropdown.click();
  //   await this.equipmentTypeDropdown.fill(type);
  //   await this.page.locator(`//span[text()="${type}"]`).click();
  // }


  async selectEquipmentType(value: string): Promise<void> {
    await this.equipmentTypeDropdown.waitFor({ state: 'visible', timeout: 10000 })
    await this.equipmentTypeDropdown.click();
    const input = this.page.locator('.treeview-input').last();
    await input.click();

    await this.page.waitForTimeout(500);
    await this.equipmentTypeDropdown.press('Space');
    await this.page.waitForTimeout(500);
    await this.equipmentTypeDropdown.fill(value);
    await this.page.waitForTimeout(500);


    // ✅ Wait for dropdown option (NO dialog scope)
    const option = this.page.locator(`span:text-is("${value}")`).first();

    await option.waitFor({ state: 'visible' });
    await option.click();

    console.log('After Selecting equipment type:', value);
    await this.page.locator('body').click();
  }

  //  select location 
  // async selectLocation(location: string): Promise<void> {
  //   await this.locationDropdown.waitFor({state : 'visible', timeout:2000})
  //   await this.locationDropdown.click();
  //   await this.locationDropdown.fill(location);
  //   await this.page.locator(`xpath=(//span[text()="${location}"])[1]`).click();
  // }


  async selectLocation(value: string): Promise<void> {
    // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
    await this.locationDropdown.waitFor({ state: 'visible', timeout: 10000 })
    await this.locationDropdown.click();
    await this.page.waitForTimeout(500);
    await this.locationDropdown.press('Space');
    await this.page.waitForTimeout(300);
    await this.locationDropdown.fill(value);
    await this.page.waitForTimeout(500);


    // ✅ Wait for dropdown option (NO dialog scope)
    const option = this.page.locator(`span:text-is("${value}")`).first();

    await option.waitFor({ state: 'visible' });
    await option.click();

    console.log('After Selecting location:', value);
    await this.page.locator('body').click();
  }


  /**
   * Enter Description
   */
  async enterDescription(): Promise<void> {
    const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    this.uniqueDesc = `auto_${timestamp}`;
    await this.descriptionInput.fill(this.uniqueDesc);
  }



  /**
    * Enter quantity
    */
  async enterQuantity(quantity: string): Promise<void> {
    await this.quantityInput.fill(quantity);
  }

  async enterRemarks(value: string): Promise<void> {
    // const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
    // this.uniqueDesc = `auto_${timestamp}`;
    const remarks = this.page.locator(`//input[@data-name="remarks"]`)
    await remarks.waitFor({ state: 'visible' })
    await remarks.fill(value);
    console.log("remark value", value)
  }

  async verifyProjectDetailsHeading() {
    await this.projectDetailsHeading.scrollIntoViewIfNeeded();
    await expect(this.projectDetailsHeading).toBeVisible();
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
  // async selectTask(value: string): Promise<void> {
  //   await this.taskDropdown.click();
  //   // await this.page.locator(`//ul/li[text()="${strTask}"]`).click();

  //    const searchbox = this.page.locator('//input[@role="searchbox" and @aria-label="Search"]')
  //     await searchbox.isVisible();
  //     await searchbox.fill(value);
  //     await this.page.waitForTimeout(500)
  //     // const option = this.page.locator(`//li[text()="${value}"][1]`);
  //     const option = this.page.locator(`//li[contains(., "${value}")]`).first();

  //     await option.waitFor({ state: 'visible' });
  //     await option.click();

  //     console.log('After Selecting taskDropdown:', value);
  //     await this.page.locator('body').click();
  // }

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

  /**
   * Save PR
   */
  async save(): Promise<void> {
    await this.saveButton.click();
    //await this.page.waitForTimeout(10000); // Wait for save to complete
    //  await this.verifyToast('Done!', 'Information has been saved successfully');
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



  async selectDefaultView(value: string): Promise<void> {
    console.log('Selecting Default view Value Type:', value);
    await this.formHelper.selectDefaultdropdown("//select[@data-value='customViewName'][1]", value);
  }



  async scrollToDescriptionFilter(): Promise<void> {
    await this.locationFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.descriptionFilter.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.descriptionFilter.isVisible()) {
      await this.descriptionFilter.click();
    } else {
      throw new Error('Description filter not found after scrolling with ArrowRight');
    }
  }



  //  store  to grid Require date 
  async getGridRequiredDate(): Promise<string> {
    const requiredDate = (await this.requiredDateFirstRow.innerText()).trim();
    console.log(`📅 To Date in Grid: ${requiredDate}`);
    return requiredDate ;
  }

  
   //  store  to Grid Require date 
  async getGridRequiredUntilDate(): Promise<string> {
    const requiedUntilFirstRow = (await this.requiedUntilFirstRow.innerText()).trim();
    console.log(`📅 To Date in Grid: ${requiedUntilFirstRow}`);
    return requiedUntilFirstRow ;
  }
  /**
   * This would search for booking created in Grid
   * 
   */
  async searchBoookingInGrid(): Promise<void> {
    await this.descriptionInputFilter.click();
    await this.descriptionInputFilter.fill(this.uniqueDesc)
    await this.page.waitForTimeout(5000); // Wait for grid to refresh with filtered results
    // await this.page.click('body');
  }

  /**
 * This would search for booking created in Grid
 * 
 */
  async getUniqueDescription(): Promise<string> {
    return this.uniqueDesc
  }

  async scrollToRequisitionFilter(): Promise<void> {
    await this.descriptionFilter.click();
    await this.descriptionFilter.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.requisitionNoFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.requisitionNoFirstRow.isVisible()) {
      await this.requisitionNoFirstRow.click();
    } else {
      throw new Error('Requisition filter not found after scrolling with ArrowRight');
    }
  }


  // scroll - creadted
  async scrollToIsThisEquipmentBeingUsedOnProject(): Promise<void> {
    await this.totalAmountFirstRow.click();
    // await this.descriptionFilter.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.IsthisEequipmentBeingUsedOnaProjectFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.IsthisEequipmentBeingUsedOnaProjectFirstRow.isVisible()) {
      await this.IsthisEequipmentBeingUsedOnaProjectFirstRow.click();
    } else {
      throw new Error('IsthisEequipmentBeingUsedOnaProjectFirstRow not found after scrolling with ArrowRight');
    }
  }

  /**
   * Validate Status in Grid
   */



  // async getValue(locator: Locator): Promise<string> {
  //   const value = await locator.innerText();
  //   console.log(`🔍 Value: ${value}`);
  //   // return value.trim();
  //   // ❌ No trim — return as it is
  //   return value;
  // }

  // //  verify the all filed 
  // async verifyField(locator: Locator, expected: string) {
  //   const actual = await this.getValue(locator);
  //   console.log(`🔍 Value: ${actual}`);
  //   expect(actual).toContain(expected);
  // }


  async getValue(locator: Locator, label?: string): Promise<string> {
    const value = await locator.innerText();
    console.log(`🔍 ${label || 'Field'} Value: ${value}`);
    return value; // no trim (as per your need)
  }

  async verifyField(locator: Locator, expected: string, label?: string): Promise<void> {
    const actual = await this.getValue(locator, label);

    console.log(`✅ Verifying ${label || 'Field'} | Expected: ${expected} | Actual: ${actual}`);

    expect(actual).toContain(expected);
  }



  async validateStatusInGrid(status: string): Promise<void> {
    const statusLocator = this.page.locator(`xpath=(//span[text()="${status}"])[1]`)
    await expect(statusLocator).toBeVisible();
  }

  /**
   * Get Requisition Number from Grid
   */
  async getRequisitionNumberFromGrid(): Promise<string> {
    return await this.requisitionNumberLabel.textContent() || '';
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


  //  verify requestedOnDateFirstRow 
  async verifyRequestedOnDateTime(): Promise<void> {

    const raw = (await this.requestedOnDateFirstRow.textContent())?.trim() || '';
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



}
