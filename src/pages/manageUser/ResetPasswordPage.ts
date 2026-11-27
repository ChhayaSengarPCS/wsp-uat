import { Page, Locator, expect } from '@playwright/test';
import { FormHelper } from 'utils/FormHelper';
import { getLabels } from 'utils/labelHelper';

/**
 * CreateEquipmentTypePage
 * -------------------------
 * Handles all fields and actions present in the
 * Create Locations page.
 */
export class ResetPasswordPage {
  private page: Page;
  readonly formHelper: FormHelper;
  readonly modelTitle : Locator;
  readonly autoGeneratePasswordRadio : Locator;
  readonly manuallyCreateANewPasswordRadio : Locator;


  readonly password : Locator;
 
  
  readonly updateButton: Locator;



  private uniqueDescrition: string = ''; // Class-level variable to hold the generated unique description

  // Class-level variable to hold the generated unique description
  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);
    // Fetch labels for Add Equipment page
    const addEquipmentTypePageLabels = getLabels('EquipmentType');

    this.modelTitle = page.locator(`xpath = //h1[text() = "Reset Password"]`)
    this.manuallyCreateANewPasswordRadio = page.locator(`xpath = //input[@type = "radio" and @id = "check805"]`)
    this.autoGeneratePasswordRadio = page.locator(`xpath = //input[@type = "radio" and @id = "check170"]`)

     this.password = page.locator(`xpath = //input[@name="userPassword"]`)
    //this.password = page.locator(`xpath = //textarea[@name="emailRecipients"]`)
     this.updateButton = page.locator(`xpath=//button[@type="submit"]/following::span[text() = "Update"]`);

  }


  async verifyModelTitle() {
    await this.modelTitle.waitFor({state : 'visible', timeout : 20000})
  }

  async checkManaullyPassword() {
    const label = this.page.locator('//label[text()="Manually create a new password"]');
    await label.click();
  }

   async selectStatus(status: 'Manually create a new password' | 'Auto-generate password') {
    if (status === 'Manually create a new password') {
      await this.manuallyCreateANewPasswordRadio.check();
    } else {
      await this.autoGeneratePasswordRadio.check();
    }
  } 


  
  //  fill pass
  async fillPassword(value : string) : Promise<void> {
    await this.password.waitFor({state : 'visible', timeout : 20000})
    await this.password.fill(value);
  }

  
 



 

 



 

  



 




 







  async clickUpdate(): Promise<void> {
    await this.updateButton.waitFor({state : 'visible', timeout: 20000});
    await this.updateButton.click();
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




}
