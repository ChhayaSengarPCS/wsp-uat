import { Page, expect, Locator } from '@playwright/test'

export class TicketPriority {
    readonly page: Page;
    readonly priority: Locator;
    readonly editIcon: Locator;
    readonly updateHeading: Locator;
    readonly pageHeading: Locator;
    readonly filterPriorityInput: Locator;
    readonly assetCategories: Locator;
    readonly assetCategoriesAllIcon: Locator;
    readonly assetLocations: Locator;
    readonly assetLocationAllIcon: Locator;
    readonly ticketType: Locator;
    readonly assetTicketTypeAllIcon: Locator;
    readonly ShowSelectedbyDefault: Locator;
    readonly updateButton: Locator;
    readonly cancelButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.pageHeading = this.page.locator(`xpath = //h3[text()="List of Priorities"]`)
        this.editIcon = this.page.locator(`xpath = //a[@aria-label="Edit"][1]`)
        this.filterPriorityInput = this.page.locator(`xpath = //input[@aria-label="Priority Filter Input"]`)
        this.updateHeading = this.page.locator(`xpath = //h1[text()="Update Priority"]`)
        this.priority = this.page.locator(`xpath = //input[@name="priorityType"]`)
        this.assetCategories = this.page.locator(`xpath = //label[text() ="Asset Categories"]/following::textarea`)
        this.assetCategoriesAllIcon = this.page.locator(`xpath = //div[@data-control-id="100285"]//label[text() ="Asset Categories"]/following::a[@title="Select All"][1]`)
        this.assetLocations = this.page.locator(`xpath = //label[text() ="Asset Locations"]/following::textarea`)
        this.assetLocationAllIcon = this.page.locator(`xpath = //div[@data-control-id="100284"]//label[text() ="Asset Locations"]/following::a[@title="Select All"][1]`)
        this.ticketType = this.page.locator(`xpath = //label[text() ="Ticket Type"]/following::textarea`)
        this.assetTicketTypeAllIcon = this.page.locator(`xpath = //div[@data-control-id="101347"]//label[text() ="Ticket Type"]/following::a[@title="Select All"][1]`)
        this.ShowSelectedbyDefault = this.page.locator(`xpath = //label[@data-control-id="100286"]`)
        this.updateButton = this.page.locator(`xpath = //button[@type= "submit" and @class="btn btn-primary"]//span[text() = "Update"]`)
        this.cancelButton = this.page.locator(`xpath =  //button[@type="reset" and @class="btn btn-danger me-3" and text()="Cancel/Clear"]`)



    }

    //go to priority 
    async gotoPriority() {
        await this.page.goto('/Priority', {
            waitUntil: 'domcontentloaded'
        })

        await this.pageHeading.waitFor({ state: 'visible', timeout: 20000 })
        console.log('   ✅ Ticket Priority List loaded');
    }

    async applyFilter(value: string): Promise<void> {
        await this.filterPriorityInput.waitFor({ state: 'visible', timeout: 2000 });
        await this.filterPriorityInput.fill(value);
    }

    async clickOnEditIcon() {
            await this.editIcon.waitFor({ state: 'visible', timeout: 2000 });
        await this.editIcon.click();
    }

    async verifyTheUpdateHeading() {
        await this.updateHeading.isVisible();
    }

    async selectAllAssetCategoriesIcon() {
           await this.assetCategoriesAllIcon.waitFor({ state: 'visible', timeout: 2000 });
        await this.assetCategoriesAllIcon.click();
    }

     async selectAllAssetLocationsIcon() {
            await this.assetLocationAllIcon.waitFor({ state: 'visible', timeout: 2000 });
        await this.assetLocationAllIcon.click();
    }

     async selectAllTicketTypeTcon() {
          await this.assetTicketTypeAllIcon.waitFor({ state: 'visible', timeout: 2000 });
        await this.assetTicketTypeAllIcon.click();
    }

    //click on cancelbutton
    async clickOnCancelButton() {
     await this.cancelButton.click()
    }

    //click on updatebutton
   async clickOnUpdateButton() {
    await this.updateButton.waitFor({state:'visible', timeout:2000})
    await this.updateButton.click()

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

}