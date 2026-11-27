import { Page, Locator, expect } from '@playwright/test'

export class ManageUserViewPage {
    readonly page: Page;


    // ================= Buttons =================
    readonly ellipsisButton: Locator;
    readonly viewButton: Locator;

    // ================= Modal =================
    readonly viewFormModalTitle: Locator;
    readonly cancelButton: Locator;


    readonly fullNameValue: Locator;
    readonly emailAddressValue: Locator;
    readonly contactNumberValue: Locator;
    readonly reportingManagerValue: Locator;
    readonly roleValue: Locator;
    readonly defaultLocationValue: Locator;
    readonly costCenterValue: Locator;
    readonly singleSignOnUserNameValue: Locator;
    readonly languageValue: Locator;
    readonly defualtScreenValue: Locator;
    readonly locationsValue: Locator;
    readonly createdDateValue: Locator;
    readonly trackUserLocationValue: Locator;
    readonly timeZoneValue: Locator;
    readonly createdByValue: Locator;
    readonly modifiedDateValue: Locator;
    readonly lastAccessOnValue: Locator;
    readonly currencyValue: Locator;
    readonly modifiedByValue: Locator;
   


    // make constructor
    constructor(page: Page) {
        this.page = page;

        // ================= Buttons =================
        this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
        this.viewButton = page.locator('xpath = //a[@aria-label="View"][1]');


        // ================= Modal =================
        this.viewFormModalTitle = page.locator('//h1[text() = " User Details"]');
        this.cancelButton = page.getByRole('button', { name: 'Cancel/Clear' });

        // locators
        this.fullNameValue = page.locator(`//label[normalize-space()="Full Name"]/following-sibling::label`);
        this.emailAddressValue = page.locator(`//label[normalize-space()="Email Address"]/following-sibling::label`);
        this.contactNumberValue = page.locator(`//label[normalize-space()="Contact Number"]/following-sibling::label`);
        this.reportingManagerValue = page.locator(`//label[normalize-space()="Reporting Manager"]/following-sibling::label`);
        this.roleValue = page.locator(`//label[normalize-space()="Role"]/following-sibling::label`);
        this.defaultLocationValue = page.locator(`//label[normalize-space()="Default Location"]/following-sibling::label`);
        this.costCenterValue = page.locator(`//label[normalize-space()="Cost Centre"]/following-sibling::label`);
        this.singleSignOnUserNameValue = page.locator(`//label[normalize-space()="Single Sign-On Username"]/following-sibling::label`);
        this.languageValue = page.locator(`//label[normalize-space()="Language"]/following-sibling::label`);
        this.defualtScreenValue = page.locator(`//label[normalize-space()="Default Screen"]/following-sibling::label`);
        this.locationsValue = page.locator(`//label[normalize-space()="Locations"]/following-sibling::label`);
        // this.trackUserLocationValue = page.locator(`//label[normalize-space()="Track User Location?"]/following-sibling::label`);
        this.trackUserLocationValue = page.locator(`//label[normalize-space()="Track User Location?"]/ancestor::div//label[normalize-space()="Yes"]`);
        this.timeZoneValue = page.locator(`//label[normalize-space()="Time Zone"]/following-sibling::label`);
        this.currencyValue = page.locator(`//label[normalize-space()="Currency"]/following-sibling::label`);

        this.createdDateValue = page.locator('//label[normalize-space()="Created Date"]/following-sibling::label');
        this.createdByValue = page.locator('//label[normalize-space()="Created By"]/following-sibling::label');
        this.modifiedDateValue = page.locator('//label[normalize-space()="Modified Date"]/following-sibling::label');
        this.modifiedByValue = page.locator('//label[normalize-space()="Modified By"]/following-sibling::label');
        this.lastAccessOnValue = page.locator(`//label[normalize-space()="Last Access On"]/following-sibling::label`)
        this.cancelButton = page.locator(`//button[normalize-space()='Cancel/Clear']`)


    }

    // write action
    async clickEllipsis() {
        await this.ellipsisButton.click();
    }

    async clickView() {
        await this.viewButton.click();
    }


    async verifyModalTitle() {
        await this.viewFormModalTitle.waitFor({ state: 'visible', timeout: 2000 })
        await this.viewFormModalTitle.isVisible();
    }


     async clickCancelButton() {
       await this.cancelButton.waitFor({state : 'visible', timeout : 1000});
        await this.cancelButton.click();
    }


    async getValue(locator: Locator): Promise<string> {
        const value = await locator.innerText();
        console.log(`🔍ManageUser View form Value: ${value}`);
        // return value.trim();
        // ❌ No trim — return as it is
        return value;
    }
    // async verifyField(locator: Locator, expected: string) {
    //     await locator.waitFor({ state: 'visible', timeout: 15000 }); // ✅ stability
    //     const actual = await locator.innerText();

    //     console.log(`🔍 Expected: ${expected}`);
    //     console.log(`🔍 Actual: ${actual}`);

    //     expect(actual).toContain(expected);
    // }

       //  verify the all filed 
    async verifyField(locator: Locator, expected: string) {
        const actual = await this.getValue(locator);
        console.log(`🔍ManageUser View form Value: ${actual}`);
        expect(actual).toContain(expected);
    }


    
  // action - verify created date
  async verifyCreatedDate(): Promise<void> {

    // ✅ Now get Created Date
    const raw = (await this.createdDateValue.textContent())?.trim() || '';
    console.log(`Raw Created Date: ${raw}`);

    const uiDate = raw.split(' ')[0];

    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    console.log(`UI Date: ${uiDate}`);
    console.log(`Expected Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }

// action - verify modified date
  async verifyModifiedDate() {
     // ✅ Now get Modified Date
    const raw = (await this.modifiedDateValue.textContent())?.trim() || '';
    console.log(`Raw Created Date: ${raw}`);

    const uiDate = raw.split(' ')[0];

    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    console.log(`UI Date: ${uiDate}`);
    console.log(`Expected Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }



}