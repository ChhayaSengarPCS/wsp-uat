import { Page, Locator, expect } from '@playwright/test';
// import { getLabels } from 'utils/labelHelper';


export class MyNewBookingPage {
  readonly page: Page;
  readonly searchId : Locator;
  readonly calenderDateFirstDate :  Locator;
  readonly calenderDateFirstRow : Locator;
  readonly calender20Date : Locator;
  readonly calender20DateFirstRow : Locator;
  readonly equipmentTypeDropdown : Locator;


  constructor(page: Page) {
    this.page = page;
    this.searchId = page.locator('//input[@id = "searchBarCalendar"]');
    this.calenderDateFirstDate = page.locator('//a[@aria-label="June 1, 2026"][1]')
    this.calenderDateFirstRow = page.locator('//a[@aria-label="June 8, 2026"][1]')
    this.calender20Date = page.locator('//th[@data-date="2026-06-21"]')
    this.calender20DateFirstRow = page.locator('//div[text() = "ChhayaSengar"][1]');
    this.equipmentTypeDropdown = page.locator('//label[text() = "Equipment Type"]/following::textarea[1]')

     
    // Fetch labels for Add Equipment page

    // const addEquipmentPageLabels = getLabels('AddEquipmentPage');
   
  }


  // go to new booking page 
  
  async gotoNewBookingPage(): Promise<void> {
    console.log('📧 Navigating to Availability Calender...');

    await this.page.goto('/AvailabilityCalendar', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    // const heading = this.page.locator('//h1[@class="text-dark fw-bolder fs-3 my-1"]//span[text() = "New Booking"]');
    // await heading.waitFor({ state: 'visible', timeout: 10000 });

    console.log('   ✅Availability Calender page loaded');
  }



// check - select dropdown 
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


  // select equipmenttype
  async selectEquipmentType(value: string): Promise<void> {
    // Step 1: Click to open dropdown
    await this.equipmentTypeDropdown.click();
    await this.equipmentTypeDropdown.fill(value);
    await this.page.waitForTimeout(500)

    // ✅ Step 2: Scope dropdown to THIS field only
    const dropdown = this.equipmentTypeDropdown.locator('xpath=following::div[contains(@class,"treeview")][1]');

    await dropdown.waitFor({ state: 'visible', timeout: 10000 });

    // Step 3: Find row
    const row = dropdown.locator('div[role="row"]', {
      hasText: value
    });

    await row.waitFor({ state: 'visible', timeout: 10000 });

    // Step 4: Click checkbox
    await row.locator('.ag-checkbox-input-wrapper').click();

    // Step 5: Click outside
    await this.page.locator('body').click();
  }








// 
async bookingSearch(value: string) {
  await expect(this.searchId).toBeVisible({ timeout: 10000 });

  // clear first
  await this.searchId.click();
  await this.searchId.fill(value);

  // 👇 simulate real user typing (IMPORTANT)
  // await this.searchId.type(value, { delay: 100 });

  // ❌ remove Enter
  // await this.page.keyboard.press('Enter');

  // 👇 wait for API / UI update
  await this.page.waitForTimeout(2000);
}

// check - //div[text() = "ChhayaSengar"][1]


// take current date - after scroll //a[@aria-label="June 8, 2026"][1]
 async scrollToCalenderDate(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.calenderDateFirstDate.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.calender20Date.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.calender20Date.isVisible()) {
      await this.calender20Date.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }

  // 

      async getValue(locator: Locator): Promise<string> {
        const value = await locator.innerText();
        console.log(`🔍 Value: ${value}`);
        // return value.trim();
        // ❌ No trim — return as it is
        return value;
    }

    //  verify the all filed 
    async verifyField(locator: Locator, expected: string) {
        const actual = await this.getValue(locator);
        console.log(`🔍 Value: ${actual}`);
        expect(actual).toContain(expected);
    }

    async verifythe20Date(expected: string) {
        const actual = await this.getValue(this.calender20DateFirstRow);
        expect(actual).toContain(expected)
    }

 






 

}
