import { Page, Locator, expect } from '@playwright/test';
import { getLabels } from 'utils/labelHelper';
import { FormHelper } from 'utils/FormHelper';
import { getDateWithOffset } from 'utils/dateUtils';
import { DefaultViewHelper } from 'utils/DefaultViewHelper';
// import { getDateWithOffset } from 'utils/dateUtils';


export class RecurringTicketsPage {
  readonly page: Page;
  readonly formHelper: FormHelper;
  readonly defaultViewHelper : DefaultViewHelper
  
  readonly asset: Locator;
  readonly heading: Locator;
  readonly equipmentLocation: Locator;
  readonly ticketType: Locator;
  readonly description: Locator;
  readonly activityDurationDays: Locator;
  readonly startDate: Locator;
  readonly endDate: Locator;
  readonly asperCreationdate : Locator;
  readonly asperCompletiondate : Locator;
  readonly reportedBy : Locator

  readonly cancelButton : Locator;









  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);
     this.defaultViewHelper = new DefaultViewHelper(page);
    // Fetch labels for Add Equipment page

    const addEquipmentPageLabels = getLabels('AddEquipmentPage');
    // Locator for Add Equipment page header
    // this.equipmentTitle = page.locator(`xpath=//h3[text()="${addEquipmentPageLabels.equipmentTitle}"]`); 
    this.heading = page.locator(`xpath = //h3[text() = "Recurring Tickets"][1]`)
    this.asset = page.locator(`xpath = //select[@name = "assetId"]`);
    this.equipmentLocation = page.locator(`xpath = //`)

    // this.vendorDropdown = page.locator('//label[text()="Vendor"]/following::span[1]');
    this.ticketType = page.locator(`//label[text() = "Ticket Type"]/following::span[1]`)
    this.description = page.locator(`//textarea[@name="description"]`)
    this.activityDurationDays = page.locator(`//input[@name="gracePeriodAfter"]`)
    this.startDate = page.locator(`//input[@name="duedate"]`)
    this.endDate = page.locator(`//input[@name="endDate"]`)
    this.asperCreationdate = page.getByLabel('As per Creation date')
    this.asperCompletiondate = page.getByText('As per Completion date')
    this.reportedBy = page.locator(`xpath = //label[text() = "Reported By"]//following::span[1]`)

    this.cancelButton = page.locator(`xpath = //button[@type = "reset" and  @class="btn btn-danger me-3" and text() = "Cancel/Clear"][1]`)



  }

  async gotoRecurringTickets(): Promise<void> {
    console.log('📧 Navigating to Recurring Tickets Page...');

    await this.page.goto('/RecurringTickets', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    const heading = this.page.locator('//h3[text() = "Recurring Tickets"]').first();
    await heading.waitFor({ state: 'visible', timeout: 20000 });

    console.log('   ✅Recurring Tickets loaded');
  }

  





  async selectTextareaDropdownByLabel(
    label: string,
    value: string
  ): Promise<boolean> {
    if (!value) return false;

    try {
      const dropdownInput = this.page
        .locator(`label:has-text("${label}")`)
        .locator('xpath=following::textarea[1]')
        .first();

      await dropdownInput.scrollIntoViewIfNeeded();

      // Step 1: Click textarea to focus it
      await dropdownInput.click();
      await this.page.waitForTimeout(500);

      // Step 2: Try triggering dropdown via keyboard input
      await dropdownInput.press('Space');
      await this.page.waitForTimeout(300);

      // Step 3: Check if dropdown visible, if not try clicking the parent wrapper
      const isVisible = await this.page.locator('#locationTvEl').isVisible();

      if (!isVisible) {
        // Try clicking the parent container div that wraps textarea + dropdown
        const parentWrapper = this.page
          .locator(`label:has-text("${label}")`)
          .locator('xpath=following-sibling::div[1]')
          .first();
        await parentWrapper.click({ force: true });
        await this.page.waitForTimeout(500);
      }

      // Step 4: Check again, if still not visible, dispatch a click event on textarea
      const isVisibleNow = await this.page.locator('#locationTvEl').isVisible();
      if (!isVisibleNow) {
        await dropdownInput.dispatchEvent('click');
        await dropdownInput.dispatchEvent('focus');
        await dropdownInput.dispatchEvent('input');
        await this.page.waitForTimeout(500);
      }

      // Step 5: Wait for dropdown with longer timeout
      await this.page.waitForSelector('#locationTvEl', {
        state: 'visible',
        timeout: 10000
      });

      // Step 6: Clear and type to filter
      await dropdownInput.fill('');
      await dropdownInput.type(value, { delay: 150 });

      // Step 7: Wait for filtered results
      await this.page.waitForTimeout(1500);

      // Step 8: Click the matching ag-row
      const option = this.page
        .locator('#locationTvEl .ag-row')
        .filter({ hasText: value })
        .first();

      await option.waitFor({ state: 'visible', timeout: 5000 });
      await option.click();

      await this.page.waitForTimeout(500);
      return true;

    } catch (e) {
      console.log('Dropdown error:', e);
      return false;
    }
  }

  async selectAsset(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Asset:', value);
    await this.formHelper.selectByLocator("//select[@name = 'assetId']", value);
  }

  // async waitForAutoFillToComplete() {
  //   await this.page.waitForLoadState('networkidle');
  // }

  async selectTicketType(value: string) {
    await this.ticketType.click();
    // Search input (more stable)
    const searchbox = this.page.locator('//input[@aria-label="Search"]').nth(1);
    await searchbox.fill(value);
    // Dynamic option (handles spaces properly)
    const option = this.page.locator(`//li[normalize-space()="${value}"]`);
    // Wait for option to appear
    await option.waitFor({ state: 'visible' });
    // Click option
    await option.click();
  }

  // fill description
  async fillDescription(value: string) {
    await this.description.waitFor({state: 'visible', timeout :20000})
    await this.description.fill(value)
  }

  // Ticket Group
  async selectTicketGroup(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Ticket Group:', value);

    await this.formHelper.selectByLocator("//select[@name='groupId']", value);
    // name="scheduleTypeId"

  }

  // Select Assignee
  async selectAssignee(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting the Assignee value :', value)
    await this.formHelper.selectByLocator("//select[@name = 'Assignee']", value)
  }



  // Select Serverity
  async selectSeverity(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Users Value Type:', value);
    await this.formHelper.selectSelect2ByLabel('Severity', value);
  }
  // Select Priority
  async selectPriority(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Users Value Type:', value);
    await this.formHelper.selectSelect2ByLabel('Priority', value);
  }

  // Select Occurs
  async selectOccurs(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Occurs Users Value Type:', value);
    await this.formHelper.selectSelect2ByLabel('Occurs', value);
  }



  // Create Ticket before
  // Select Occurs
  async selectCreateTicketbefore(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Create Ticket before Value Type:', value);
    await this.formHelper.selectByLocator('//select[@name="daysBefore"]', value);
  }

  async fillActivityDurationDays(value: string): Promise<void> {
    // if(!value) return;
    console.log('Selecting Activity Duration (Days) ', value)
    await this.activityDurationDays.fill(value);
  }

  // reported by 
  async selectReportedBy(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting Reported By:', value);
    await this.formHelper.selectByLocator("//select[@name='reportedBy']", value);
  }

  // Select date - Start 


  // async selectStartDates(): Promise<void> {
  //   const today = getDateWithOffset(0)
  //   await this.startDate.fill(today);

  // }

  // async selectEndDate(): Promise<void> {
  //   const today = new Date();

  //   // Move to next month
  //   const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 30);

  //   // Format: YYYY-MM-DD (adjust if your app uses different format)
  //   const formattedDate = nextMonth.toISOString().split('T')[0];

  //   await this.endDate.fill(formattedDate);
  // }

   private formatDateDDMMYYYY(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  }

  // ✅ Start Date = Today
  async selectStartDates(): Promise<void> {
    const today = new Date();
    const formattedToday = this.formatDateDDMMYYYY(today);

    await this.startDate.fill(formattedToday);

    // 🧠 wait for UI recalculation (important in your app)
    await this.page.waitForTimeout(500);

    console.log('📅 Start Date:', formattedToday);
  }

  // ✅ End Date = Next Month (same day, always > start date)
  async selectEndDate(): Promise<void> {
    const today = new Date();

    const nextMonthDate = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      today.getDate()
    );

    const formattedDate = this.formatDateDDMMYYYY(nextMonthDate);

    await this.endDate.fill(formattedDate);

    console.log('📅 End Date:', formattedDate);
  }




  // Create next ticket on
   async selectCreateNextTicketON(status: 'As per Completion date' | 'As per Creation date') {
    if (status === 'As per Completion date') {
      await this.asperCompletiondate.check();
    } else {
      await this.asperCreationdate.check();
    }
  }

  async clicksave(): Promise<void> {
  // ⚠️ Using index 4 (0-based) for the 5th matching element
  const saveBtn = this.page.locator('button.btn.btn-primary:has-text("Save")').nth(4);
  const loader = this.page.locator('.indicator-progress');

  // Rest of your code...
  await loader.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  await saveBtn.scrollIntoViewIfNeeded();
  await expect(saveBtn).toBeVisible({ timeout: 15000 });
  await expect(saveBtn).toBeEnabled();
  await saveBtn.click();
  console.log('✅ Form saved click successfully');
}

 async save(): Promise<void> {
    console.log('💾 Saving form...');
    await this.formHelper.clickButton('button[type="submit"].btn.btn-primary:has(i.fa-save)');
   
    console.log('    ✅ Form saved successfully');
  }

  async clickOnCancleButton() {
    await this.cancelButton.waitFor({state : 'visible'})
    await this.cancelButton.click();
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



  async verifyErrorToast(message: string): Promise<void> {
    const toast = this.page.locator('#toast-container');
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(message);
    console.log(`✅ Toast verified: ${message}`);
  }




  // await recurringTicketsPage.selectSelect2ByLabel('Ticket Type', 'Calibration Activity');
  // await recurringTicketsPage.selectSelect2ByLabel('Severity', 'High');
  // await recurringTicketsPage.selectSelect2ByLabel('Priority', 'Medium');

  // click on default view 
 
  //  async selectDefaultView(value: string): Promise<void> {
  //   if (!value) return;
  //   console.log('Selecting Default view Value :', value);
  //   await this.formHelper.selectByLocator('//select[@data-value="customViewName"]', value);
  // }

//   async selectDefaultView(value: string): Promise<void> {
//   if (!value) return;

//   const dropdown = this.page.locator('[data-value="customViewName"]');

//   await dropdown.click();

//   const option = this.page.locator(`text=${value}`);

//   await option.waitFor({ state: 'visible' });

//   await option.click();
// }

async selectDefaultView(value: string): Promise<void> {
  if (!value) return;

  await this.page.waitForLoadState('networkidle');

  // Find the option value that matches the text
  const nativeSelect = this.page.locator('select.custom-view-select');
  await nativeSelect.waitFor({ state: 'attached' });

  // Use selectOption on the native select, then trigger Select2's change event
  await nativeSelect.evaluate((el: HTMLSelectElement, val: string) => {
    // Find the option by text
    const option = Array.from(el.options).find(o => o.text.trim() === val);
    if (option) {
      el.value = option.value;
      // Trigger both 'change' and Select2's custom event
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }, value);

  // Small wait to let Select2 UI update
  await this.page.waitForTimeout(300);
}

//   /**
//  * Ensure Default View is selected
//  */
// async ensureDefaultViewSelected(): Promise<boolean> {
//   return await this.defaultViewHelper.ensureDefaultViewSelected();
// }

// /**
//  * Select view by value
//  */
// async selectDefaultView(viewValue: string = '0'): Promise<boolean> {
//   return await this.defaultViewHelper.selectViewByValue(viewValue);
// }

// /**
//  * Get current view name
//  */
// async getCurrentViewName(): Promise<string> {
//   return await this.defaultViewHelper.getCurrentViewName();
// }

// /**
//  * Complete workflow: Check, select, and verify Default View
//  */
// async ensureCorrectView(): Promise<boolean> {
//   return await this.defaultViewHelper.ensureCorrectView();
// }


}
