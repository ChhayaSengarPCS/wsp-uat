import { Locator, Page, expect } from '@playwright/test'
import { FormHelper } from 'utils/FormHelper';
import { getLabels } from 'utils/labelHelper';

export class ManagerUserEditPage {


  private page: Page;
  readonly formHelper: FormHelper;

  // readonly pageHeading : Locator;
  readonly buttonCreate: Locator;
  readonly createModelTittle: Locator;
  readonly fullNameInput: Locator;
  readonly emailAddressInput: Locator;
  readonly contactNumberInput: Locator;
  readonly reportingManagerDropdown: Locator;
  readonly roleDropdown: Locator;
  readonly defaultLocationDropdwon: Locator;
  readonly costCenterDropdown: Locator;
  readonly singleSignOnUserName: Locator;
  readonly languageDropdown: Locator;
  readonly defualtScreenDropdown: Locator;
  readonly locationDropdown: Locator;
  readonly trackUserLocationToggelButton: Locator;
  readonly timeZoneDropdwon: Locator;
  readonly currencyDropdown: Locator;

  readonly updateButton: Locator;



  private uniqueDescrition: string = ''; // Class-level variable to hold the generated unique description

  // Class-level variable to hold the generated unique description
  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);
    // Fetch labels for Add Equipment page
    const addmanageUserLabels = getLabels('ManageUser');

    // this.pageHeading = page.locator(`xpath = //h3[text() = ${addmanageUserLabels.pageHeading}]`)
    this.buttonCreate = page.locator(`xpath=//button[text()="Create"]`);

    // this.createModelTittle = page.locator(`xpath = //h1[text() = ${addmanageUserLabels.createModelTittle}`)
    // this.fullNameInput = page.locator(`xpath=//input[@name=${addmanageUserLabels.fullName}]`);
    // this.emailAddressInput = page.locator(`xpath = //input[@name = ${addmanageUserLabels.emailAddress}]`)
    // this.contactNumberInput = page.locator(`xpath= //input[@name=${addmanageUserLabels.contactNumber}]`);
    // this.reportingManagerDropdown = page.locator(`xpath = //select[@name= ${addmanageUserLabels.reportingManagerDropdown}]`)
    // this.roleDropdown = page.locator(`xpath = //select[@name = ${addmanageUserLabels.roleDropdown}]`)
    // this.defaultLocationDropdwon = page.locator(`xpath =//div[@data-control-id="101854"]//label[text() = ${addmanageUserLabels.defaultLocationDropdown}]/following::textarea[@autocomplete = "off"][1]`)
    // this.costCenterDropdown = page.locator(`xpath = //select[@name= ${addmanageUserLabels.costCenterDropdown}]`);
    // this.singleSignOnUserName = page.locator(`xpath = //input[@name = ${addmanageUserLabels.singleSignOnUserName}]`)
    // this.languageDropdown = page.locator(`xpath =//select[@name = ${addmanageUserLabels.languageDropdown}]`)
    // this.defualtScreenDropdown = page.locator(`xpath = //select[@name=${addmanageUserLabels.defualtScreenDropdown}]`);


    // this.locationDropdown = page.locator(`//label[text()=${addmanageUserLabels.locationDropdown}]/following::textarea[1]`);
    // this.trackUserLocationToggelButton = page.locator(`xpath = ${addmanageUserLabels.trackUserLocationToggelButton}`);
    // this.timeZoneDropdwon = page.locator(`xpath =  //label[text()=${addmanageUserLabels.timeZoneDropdwon}]/following::span[contains(@class,"select2-container")][1]`)
    // this.currencyDropdown = page.locator(`xpath = //div[@data-control-id="108206"]//label[text()=${addmanageUserLabels.currencyDropdown}]/following::span[contains(@class,"select2-container")][1]`)



    this.createModelTittle = page.locator(`xpath = //h1[text() = "Add/Modify User"]`)
    this.fullNameInput = page.locator(`xpath=//input[@name="fullName"]`);
    this.emailAddressInput = page.locator(`xpath = //input[@name = "email"]`)
    this.contactNumberInput = page.locator(`xpath= //input[@name="contactNumber"]`);
    this.reportingManagerDropdown = page.locator(`xpath = //select[@name="reportingManagerId"]`)
    this.roleDropdown = page.locator(`xpath = //label[text()="Role"]/following::span[contains(@class,"select2-container")][1]`)
    this.defaultLocationDropdwon = page.locator(`xpath =//label[text() = "Default Location"]/following::textarea[1]`)
    this.costCenterDropdown = page.locator(`xpath = //label[text() = "Cost Centre"]/following::span[1]`);
    this.singleSignOnUserName = page.locator(`xpath = //input[@name = "externalUserName"]`)
    this.languageDropdown = page.locator(`xpath =//label[text()="Language"]/following::span[contains(@class,"select2-container")][1]`)
    this.defualtScreenDropdown = page.locator(`xpath = //label[text()="Default Screen"]/following::span[contains(@class,"select2-container")][1]`);
    this.locationDropdown = page.locator(`//label[text()="Locations"]/following::textarea[1]`);
    this.trackUserLocationToggelButton = page.locator(`xpath = //label[@data-control-id="101856"]`);
    this.timeZoneDropdwon = page.locator(`xpath =  //label[text()="Time Zone"]/following::span[contains(@class,"select2-container")][1]`)
    this.currencyDropdown = page.locator(`xpath = //div[@data-control-id="108206"]//label[text()="Currency"]/following::span[contains(@class,"select2-container")][1]`)


    // this.updateButton = page.locator(`xpath=//button[@type= "submit"]/following::span[text() = "Save"][5]`);
    this.updateButton = page.locator(`//form[@class='form modal-form']//button[@type='submit']`);

  }


   async update(): Promise<void> {
    await this.updateButton.waitFor({ state: 'visible', timeout: 20000 });
    await this.updateButton.click();
  }

async logAndVerify(locator: Locator, expected: string) {
  const actual = await locator.inputValue().catch(async () => {
    return (await locator.innerText()).trim();
  });

  console.log(`🔍 Actual: "${actual}" | Expected: "${expected}"`);

  expect(actual).toContain(expected); // or toBe()
}

//   verify reporting manger 
  async getReportingManagerDropdown(): Promise<string> {
    const selectedOption = await this.reportingManagerDropdown.locator('option[selected]').innerText();
    console.log(`Pre-filled Localized Language: ${selectedOption}`);
    return selectedOption.trim();
  }


  // async verifyreportingManagerDropdown(expected: string): Promise<void> {
  //   const actual = await this.getReportingManagerDropdown();
  //   expect(actual).toBe(expected);
  // }


  async verifyreportingManagerDropdown(expected: string): Promise<void> {
  const actual = await this.getReportingManagerDropdown();

  const normalize = (text: string) =>
    text.replace(/\s+/g, ' ')        // remove extra spaces
        .replace(/\s*\(\s*/g, ' (')  // ensure space before (
        .replace(/\s*\)\s*/g, ')')   // clean )
        .trim();

  expect(normalize(actual)).toBe(normalize(expected));
}

  //  verify role dropdown
  async getRoleDropdown(): Promise<string> {
    const selectedOption = await this.roleDropdown.locator('option[selected]').innerText();
    console.log(`Pre-filled Role dropdown: ${selectedOption}`);
    return selectedOption.trim();
  }

 
  async verifyRoleDropdown(expected: string): Promise<void> {
    const actual = await this.getRoleDropdown();
    expect(actual).toBe(expected);
  }

  //  verify role Default location
  async getDefaultLocationDropdown(): Promise<string> {
    const selectedOption = await this.defaultLocationDropdwon.locator('//span[text()="${location}"])[1]').innerText();
    console.log(`Pre-filled  Default location dropdown: ${selectedOption}`);
    return selectedOption.trim();
  }


  async verifyDefaultLocationDropdown(expected: string): Promise<void> {
    const actual = await this.getDefaultLocationDropdown();
    expect(actual).toBe(expected);
  }

// verify cost cnter
  async getCostCentreDropdown(): Promise<string> {
    const selectedOption = await this.costCenterDropdown.locator('option[selected]').innerText();
    console.log(`Pre-filled  Default location dropdown: ${selectedOption}`);
    return selectedOption.trim();
  }


  async verifyCostCentreDropdown(expected: string): Promise<void> {
    const actual = await this.getCostCentreDropdown();
    expect(actual).toBe(expected);
  }




  //  verify laungage

  async getLanguageDropdown(): Promise<string> {
    const selectedOption = await this.languageDropdown.locator('option[selected]').innerText();
    console.log(`Pre-filled Language: ${selectedOption}`);
    return selectedOption.trim();
  }


  async verifyLanguageDropdown(expected: string): Promise<void> {
    const actual = await this.getLanguageDropdown();
    expect(actual).toBe(expected);
  }

  //  toggel
  async getITrackUserLocationToggelButton(): Promise<boolean> {
    await this.trackUserLocationToggelButton.waitFor({ state: 'visible' });
    const isChecked = await this.trackUserLocationToggelButton.isChecked();
    console.log(`Pre-filled trackUserLocationToggelButton : ${isChecked ? 'Yes' : 'No'}`);
    return isChecked;
  }

   async verifTrackUserLocationToggelButton(expected: string): Promise<void> {
    const isChecked = await this.getITrackUserLocationToggelButton();
    const actualText = isChecked ? 'Yes' : 'No';
    expect(actualText).toBe(expected);
  }





}


