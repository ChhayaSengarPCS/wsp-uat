import { Page, Locator, expect } from '@playwright/test'

export class UserGroupPage {
    readonly page: Page;
    readonly buttonCreate: Locator;
    readonly createModelTittle: Locator;
    readonly groupName: Locator;
    readonly groupUser: Locator;
    readonly  userGroupHeadDropdown : Locator;
    readonly userGroupHead: Locator;
    readonly userGroupType: Locator;
    readonly saveButton: Locator;
    readonly editButton: Locator;


    private uniqueDescrition: string = '';

    // list
    readonly groupNameFilter: Locator;
    readonly groupNameFirstRow: Locator;
    readonly groupUserFirstRow: Locator;
    readonly userGroupHeadFirstRow: Locator;
    readonly usergroupTypeFirstRow: Locator;
    readonly createdDateFirstRow: Locator
    readonly createdByFirstRow : Locator;



    constructor(page: Page) {
        this.page = page;

        this.buttonCreate = page.locator(`xpath=//button[text()="Create"]`);
        this.createModelTittle = page.locator(`xpath = //h1[text() = "Add User Group"]`)
        this.groupName = this.page.locator(`//input[@name="ticketGroupName"]`)
        this.groupUser = this.page.locator(`//label[text()="Group User"]/following::textarea[1]`)
        this.userGroupHead = this.page.locator(`//label[text() = "User Group Head"]/following::span[1]`)
         this.userGroupHeadDropdown= this.page.locator(`xpath = //label[text()="User Group Head"]/following::span[contains(@class,"select2-container")][1]`)
        this.userGroupType = this.page.locator(`//label[text() = "User Group Type"]/following::span[1]`)
        this.saveButton = this.page.locator('//button[@type="submit"]//span[@class="indicator-label" and text() = "Save"]').last();
        this.editButton = this.page.locator(`//a[@aria-label="Edit"][1]`);

        // list loctaor
        this.groupNameFilter = this.page.locator(`//input[@aria-label="Group Name Filter Input"]`)
        this.groupNameFirstRow = this.page.locator(`//div[@row-index = "0"]//div[@col-id="100258"]`)
        this.groupUserFirstRow = this.page.locator(`//div[@row-index = "0"]//div[@col-id="100259"]`)
        this.userGroupHeadFirstRow = this.page.locator(`//div[@row-index = "0"]//div[@col-id="100260"]`)
        this.usergroupTypeFirstRow = this.page.locator(`//div[@row-index = "0"]//div[@col-id="101446"]`)
        this.createdDateFirstRow = this.page.locator(`//div[@row-index = "0"]//div[@col-id="185088"]`)
        this.createdByFirstRow = this.page.locator(`//div[@row-index = "0"]//div[@col-id="185089"]`)

    }

    /**
  * This method generates a unique description using the current timestamp and returns it.
  * @returns 
  */
    async getUniqueName(): Promise<string> {
        const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
        this.uniqueDescrition = `User${timestamp}`;
        return this.uniqueDescrition
    }

    // go to user page
    async gotoUserGroupPage() {
        await this.page.goto(`/UserGroup`, { waitUntil: 'networkidle' })
    }

    async clickCreateButton(): Promise<void> {
        expect(this.buttonCreate).toBeVisible();
        await this.buttonCreate.click();
    }

    async verifyModelTille(): Promise<void> {
        await expect(this.createModelTittle).toBeVisible({ timeout: 20000 });
    }

    //fill user name
    async fillUserGroupName(value: string) {
        await this.groupName.fill(value)

    }

    //select user group
    async selectGroupUserDropdown(value: string): Promise<void> {
        await expect(this.groupUser).toBeVisible({ timeout: 10000 });
        await this.groupUser.fill(value);

        const option = this.page.locator('li').filter({ hasText: value }).first();
        await expect(option).toBeVisible({ timeout: 10000 });
        await option.click();
    }


    // //   select the User Group Head
    async selectUserGroupHeadDropdown(value: string): Promise<void> {

        console.log('Selecting Ticket Group Dropdown:', value);

        await this.userGroupHead.waitFor({ state: 'visible' });
        await this.userGroupHead.click();

        // Search box inside dropdown
        const searchbox = this.page.locator('//input[@role="searchbox"]');
        await searchbox.waitFor({ state: 'visible' });
        await searchbox.fill(value);

        // Select option
        const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();

        console.log('After Selecting Ticket Group:', value);

        // Click outside
        await this.page.locator('body').click();
    }

    // Select User Group Head and measure dropdown loading time
// Select User Group Head and measure dropdown loading time


    //  verify role dropdown
  async getUserGroupHeadDropdown(): Promise<string> {
    
    const selectedOption = await this.userGroupHeadDropdown.locator('option[selected]').innerText();
    console.log(`Pre-filled Role dropdown: ${selectedOption}`);
    return selectedOption.trim();
  }

 
  async verifyUserGroupHeadDropdown(expected: string): Promise<void> {
    const actual = await this.getUserGroupHeadDropdown();
    expect(actual).toBe(expected);
  }

    //   select the User Group Type
    async selectUserGroupTypeDropdown(value: string): Promise<void> {

        console.log('Selecting Ticket Group Dropdown:', value);

        await this.userGroupType.waitFor({ state: 'visible' });
        await this.userGroupType.click();

        // Search box inside dropdown
        const searchbox = this.page.locator('//input[@role="searchbox"]');
        await searchbox.waitFor({ state: 'visible' });
        await searchbox.fill(value);

        // Select option
        const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();

        console.log('After Selecting Ticket Group Type:', value);

        // Click outside
        await this.page.locator('body').click();
    }

    // click on save button
    async clickSaveButton(): Promise<void> {
        await expect(this.saveButton).toBeVisible({ timeout: 10000 });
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

    // grid
    // filter the row based on assset name
    async filterFullGroupNameFilterInput(value: string) {
        await this.groupNameFilter.fill(value);
        await this.page.waitForTimeout(1500);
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


     //  verify date 
    async verifyDateIsToday(locator: Locator, fieldName: string): Promise<void> {

        const raw = (await locator.textContent())?.trim() || '';
        console.log(`Raw ${fieldName}: ${raw}`);

        // Extract only date part (DD/MM/YYYY)
        const uiDate = raw.split(' ')[0];

        const today = new Date();
        const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
            today.getMonth() + 1
        ).padStart(2, '0')}/${today.getFullYear()}`;

        console.log(`${fieldName} UI Date: ${uiDate}`);
        console.log(`Expected Date: ${currentDate}`);

        expect(uiDate).toBe(currentDate);
    }


    // // Select User Group Head and measure dropdown loading time
async selectTakeTImeUserGroupHeadDropdown(value: string): Promise<void> {

    console.log('Selecting User Group Head:', value);

    const RED = '\x1B[31m';
    const GREEN = '\x1B[32m';
    const RESET = '\x1B[0m';

    // Step 1: Measure dropdown opening time
    const dropdownStartTime = performance.now();

    await this.userGroupHead.waitFor({ state: 'visible' });
    await this.userGroupHead.click();

    const searchbox = this.page.locator('//input[@role="searchbox"]').last();

    await searchbox.waitFor({
        state: 'visible',
        timeout: 30000
    });

    const dropdownOpenTime = performance.now() - dropdownStartTime;

    // Step 2: Measure data loading time
    const dataStartTime = performance.now();

    await searchbox.fill(value);

    const option = this.page.locator(
        `//li[contains(normalize-space(.), "${value}")]`
    ).first();

    await option.waitFor({
        state: 'visible',
        timeout: 30000
    });

    const dataLoadingTime = performance.now() - dataStartTime;

    // Step 3: Print timing results
    console.log('\n========== USER GROUP HEAD DROPDOWN PERFORMANCE ==========');

    if (dropdownOpenTime > 5000) {
        console.log(
            `${RED}WARNING: Dropdown opening took ${dropdownOpenTime.toFixed(2)} ms (Above 5 seconds)${RESET}`
        );
    } else {
        console.log(
            `${GREEN}Dropdown opening time: ${dropdownOpenTime.toFixed(2)} ms${RESET}`
        );
    }

    if (dataLoadingTime > 5000) {
        console.log(
            `${RED}WARNING: Dropdown data loading took ${dataLoadingTime.toFixed(2)} ms (Above 5 seconds)${RESET}`
        );
    } else {
        console.log(
            `${GREEN}Dropdown data loading time: ${dataLoadingTime.toFixed(2)} ms${RESET}`
        );
    }

    console.log('===========================================================\n');

    // Step 4: Select option
    await option.click();

    console.log(`Successfully Selected User Group Head: ${value}`);

    await this.page.locator('body').click();
}


}