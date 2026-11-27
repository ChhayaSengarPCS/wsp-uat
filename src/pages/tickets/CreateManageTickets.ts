import { Page, Locator, expect } from '@playwright/test'

export class CreateManageTickets {
    readonly page: Page;

    readonly createButton: Locator;
    readonly modelHeading: Locator;
    readonly assetDropdown: Locator;
    readonly equipmentDropdown: Locator;
    readonly ticketTypeDropdown: Locator;
    readonly ticketGroupDropdown: Locator;
    readonly searchBox: Locator;
    readonly priorityDropdown: Locator;
    readonly details: Locator;
    readonly reportedByDropdown: Locator;
    readonly assignedDropdown: Locator;
    readonly severityDropdown: Locator;
    readonly reportedDate: Locator;
    readonly customUserDropdown: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // write locator
        this.createButton = page.locator(`//button[text() = "New Ticket"]`)
        this.modelHeading = page.locator(`//h1[text() = "Generate Ticket"]`)
        //select[@name = "assetId"]
        this.assetDropdown = page.locator(`//label[text() = "Asset"]/following::span[1]`)
        this.equipmentDropdown = page.locator(`//label[text() = "Equipment Location"]/following::textarea[1]`)
        this.ticketTypeDropdown = page.locator(` //label[text() = "Ticket Type"]/following::textarea[1]`)
        this.ticketGroupDropdown = page.locator(`//label[text() = "Ticket Group"]/following::span[1]`)
        this.searchBox = page.locator(`//input[@role="searchbox"]`)
        this.priorityDropdown = page.locator(`//label[text() = "Priority"]/following::span[1]`)
        this.details = page.locator(`//textarea[@name="description"]`)
        this.reportedByDropdown = page.locator(`//label[text() = "Reported By"]/following::span[1]`)
        this.assignedDropdown = page.locator(`//label[text() = "Assigned To"]/following::span[1]`)
        this.severityDropdown = page.locator(`//label[text() = "Severity"]/following::span[1]`)
        this.reportedDate = page.locator(`//input[@name="reportedDate"]`)
        this.customUserDropdown = page.locator(`//label[text() = "Custom user"]/following::span[1]`)
        this.saveButton = page.locator(`//div[contains(@class,'modal') and contains(@class,'show')]//button[@type="submit" and .//span[text()="Save"]]`)






    }


    async clickCreateButton(): Promise<void> {
        expect(this.createButton).toBeVisible();
        await this.createButton.click();
    }

    async verifyModelTille(): Promise<void> {
        await expect(this.modelHeading).toBeVisible({ timeout: 20000 });
    }

    async enterDetails(fullName: string): Promise<void> {
        await this.details.fill(fullName);
    }



    //   async selectReportingManager(value: string): Promise<void> {
    //     if (!value) return;
    //     console.log('Selecting Manager Value Type:', value);
    //     await this.formHelper.selectByLocator("//select[@name='reportingManagerId']", value);
    //   }

    // write method

    async selectAssetDropdown(value: string): Promise<void> {

        console.log('Selecting Asset:', value);

        await this.assetDropdown.waitFor({ state: 'visible' });
        await this.assetDropdown.click();

        // Search box inside dropdown
        const searchbox = this.page.locator('//input[@role="searchbox"]');
        await searchbox.waitFor({ state: 'visible' });
        await searchbox.fill(value);

        // Select option
        const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();;
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();

        console.log('After Selecting asset:', value);

        // Click outside
        await this.page.locator('body').click();
    }




    //   select equipment location
    async selectEquipmentDropdown(value: string): Promise<void> {
        // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
        await this.equipmentDropdown.waitFor({ state: 'visible', timeout: 10000 })
        await this.equipmentDropdown.click();
        await this.page.waitForTimeout(500);
        await this.equipmentDropdown.press('Space');
        await this.page.waitForTimeout(300);
        await this.equipmentDropdown.fill(value);
        await this.page.waitForTimeout(500)
        // await this.page.locator(`xpath=(//span[text()="${value}"])[1]`).click();
        // ✅ Use value instead of locator
        const modal = this.page.locator('div[role="dialog"]');

        const option = modal.locator(`span:has-text("${value}")`).first();
        // const option = this.page.locator(`//span[text()="${value}"]`).first();

        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();
    }


    //  select ticket type
    async selectTicketTypeDropdown(value: string): Promise<void> {
        // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
        await this.ticketTypeDropdown.waitFor({ state: 'visible', timeout: 10000 })
        await this.ticketTypeDropdown.click();
        await this.page.waitForTimeout(500);
        await this.ticketTypeDropdown.press('Space');
        await this.page.waitForTimeout(300);
        await this.ticketTypeDropdown.fill(value);
        await this.page.waitForTimeout(500)
        // await this.page.locator(`xpath=(//span[text()="${value}"])[1]`).click();
        // ✅ Use value instead of locator
        const modal = this.page.locator('div[role="dialog"]');

        const option = modal.locator(`span:has-text("${value}")`).first();
        // const option = this.page.locator(`//span[text()="${value}"]`).first();

        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();
    }


    //   select ticket group
    //   select the equipment type
    async selectTicketGroupDropdown(value: string): Promise<void> {

        console.log('Selecting Ticket Group Dropdown:', value);

        await this.ticketGroupDropdown.waitFor({ state: 'visible' });
        await this.ticketGroupDropdown.click();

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

    //   select the equipment type
    async selectPriorityDropdwon(value: string): Promise<void> {

        console.log('Selecting Ticket Priority Dropdown:', value);

        await this.priorityDropdown.waitFor({ state: 'visible' });
        await this.priorityDropdown.click();

        // Search box inside dropdown
        const searchbox = this.page.locator('//input[@role="searchbox"]');
        await searchbox.waitFor({ state: 'visible' });
        await searchbox.fill(value);

        // Select option
        const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();;
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();

        console.log('After Selecting Ticket Priority Dropdwon:', value);

        // Click outside
        await this.page.locator('body').click();
    }


    //   select assigned to
    //   select the equipment type
    async selectAssignedDropdwon(value: string): Promise<void> {

        console.log('Selecting Ticket Assigned to Dropdown:', value);

        await this.assignedDropdown.waitFor({ state: 'visible' });
        await this.assignedDropdown.click();

        // Search box inside dropdown
        const searchbox = this.page.locator('//input[@role="searchbox"]');
        await searchbox.waitFor({ state: 'visible' });
        await searchbox.fill(value);

        // Select option
        const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();;
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();

        console.log('After Selecting Ticket Type:', value);

        // Click outside
        await this.page.locator('body').click();
    }


    //   select serverity
    //   select the equipment type
    async selectSeverityDropdwon(value: string): Promise<void> {

        console.log('Selecting Ticket Severity to Dropdown:', value);

        await this.severityDropdown.waitFor({ state: 'visible' });
        await this.severityDropdown.click();

        // Search box inside dropdown
        const searchbox = this.page.locator('//input[@role="searchbox"]');
        await searchbox.waitFor({ state: 'visible' });
        await searchbox.fill(value);

        // Select option
        const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();;
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();

        console.log('After Selecting Ticket Severity:', value);

        // Click outside
        await this.page.locator('body').click();
    }

    //   select customuser
    //   select the equipment type
    async selectCustomuserDropdwon(value: string): Promise<void> {

        console.log('Selecting Ticket Custom User to Dropdown:', value);

        await this.customUserDropdown.waitFor({ state: 'visible' });
        await this.customUserDropdown.click();

        // Search box inside dropdown
        const searchbox = this.page.locator('//input[@role="searchbox"]');
        await searchbox.waitFor({ state: 'visible' });
        await searchbox.fill(value);

        // Select option
        const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();;
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();

        console.log('After Selecting Ticket customUserDropdown :', value);

        // Click outside
        await this.page.locator('body').click();
    }


    //   clcik on save buuton
    async clickSaveButton() {
        await this.saveButton.waitFor({ state: 'visible' })
        await this.saveButton.click();
    }

    // toastify 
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