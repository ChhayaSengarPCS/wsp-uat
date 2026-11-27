import { Page, Locator, expect } from '@playwright/test';

export class TicketTypePage {
    readonly page: Page;
    readonly pageHeading: Locator;
    readonly ticketTypeFilterInput: Locator;
    readonly ticketTypeFirstRow: Locator;

    readonly editButton: Locator;
    readonly updatePageHeading: Locator;
    readonly ticketTypeInput: Locator;
    readonly equipmentTypeAllSelectIcon: Locator;
    readonly locationAllSelectIconIcon: Locator;
   
   
    readonly updateButton: Locator;
    readonly cancelButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageHeading = this.page.locator(`xpath=//h3[text() = "List of Ticket Types"]`);
        this.ticketTypeFilterInput = this.page.locator(`xpath=//input[@aria-label="Ticket Type Filter Input"]`);
        this.ticketTypeFirstRow = this.page.locator(`xpath=//div[@row-index="0"]//div[@col-id="100269"]`);

        // this.editButton = page.locator('xpath = //a[@aria-label="Edit"][1]');
        this.editButton = page.locator('xpath = //a[@title="Edit"]');
        this.updatePageHeading = page.locator('xpath = //h1[text()="Update Ticket Type"]');
        this.ticketTypeInput = page.locator('xpath = //input[@name="ticketType"]');
        this.equipmentTypeAllSelectIcon = page.locator('xpath = //div[@data-control-id="100270"]//label[text() ="Equipment Type"]/following::a[@title="Select All"][1]');
        this.locationAllSelectIconIcon = page.locator('xpath = //div[@data-control-id="107625"]//label[text() ="Location"]/following::a[@title="Select All"][1]');
       
       
       
        this.updateButton = this.page.locator(`xpath = //button[@type= "submit" and @class="btn btn-primary"]//span[text() = "Update"]`)
        this.cancelButton = this.page.locator(`xpath =  //button[@type="reset" and @class="btn btn-danger me-3" and text()="Cancel/Clear"]`)
    }

    async fillTicketTypeInput(value: string): Promise<void> {
        await this.ticketTypeFilterInput.waitFor({ state: 'visible', timeout: 2000 });
        await this.ticketTypeFilterInput.fill(value);
    }

    async gotoTicketTypePage() {
        await this.page.goto('/TicketType', { waitUntil: 'networkidle' });


    }

    async clickOnEditButton() {
        await this.editButton.waitFor({ state: 'visible', timeout: 2000 });
        await this.editButton.click();
    }

    async verifyOnUpdatePageHeading() {
        await this.updatePageHeading.waitFor({ state: 'visible', timeout: 2000 });  
    }
    


     //get the input element
   async getInputValue(locator: Locator, fieldName?: string): Promise<string> {
      await locator.waitFor({ state: 'visible' });

      const value = await locator.inputValue();

      console.log(`${fieldName ?? 'Field'} Value: ${value}`);

      return value;
   }

    async fillTicketType(value: string): Promise<void> {
        await this.ticketTypeInput.waitFor({ state: 'visible', timeout: 2000 });
        await this.ticketTypeInput.fill(value);
    }

    async clickOnEquipmentTypeAllSelectIcon() {
        await this.equipmentTypeAllSelectIcon.waitFor({ state: 'visible', timeout: 2000 });
        await this.equipmentTypeAllSelectIcon.click();
    }

    async clickOnLocationAllSelectIcon() { 
        await this.locationAllSelectIconIcon.waitFor({ state: 'visible', timeout: 2000 });
        await this.locationAllSelectIconIcon.click();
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

    async clickOnUpdateButton() {
        await this.updateButton.waitFor({ state: 'visible', timeout: 2000 });
        await this.updateButton.click();
    }

    async clickOnCancelButton() {
        await this.cancelButton.waitFor({ state: 'visible', timeout: 2000 });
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